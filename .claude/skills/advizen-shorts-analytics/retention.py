#!/usr/bin/env python3
"""Where viewers leave our Shorts, second by second, and what the voice says at that moment.

  python3 retention.py                 # RU channel, every public Short with a curve
  python3 retention.py --lang en
  python3 retention.py --video 8yuiV_YE5-o
  python3 retention.py --out social/youtube/retention/2026-12-26-ru   # also writes .md and .json

Numbers:
  stayed  engaged views / views, close to "stayed to watch" in Studio (the rest swiped away)
          The first frame and the first phrase are judged by this number, not by the curve.
  kept    share of the opening audience still watching at a second. The opening is the first point of the
          curve = 100 %. YouTube counts replays, so the raw curve starts above 100 %, and a part of the early
          fall is people who replayed the Short and left during the second pass.
Limits: a curve has 100 points (0.35-0.7 s each); Analytics lags by up to 2-3 days.
"""
import argparse
import glob
import json
import os
import re
import statistics as st
import subprocess
import sys
import datetime as dt
from concurrent.futures import ThreadPoolExecutor

from yt import CHANNELS, REELS, REPO, access_token, analytics, uploads

MIN_VIEWS = 300   # below this one viewer moves the curve too much
WINDOW = 2.0      # seconds in which a drop is measured
HOOK = 3.0


def upload_ids():
    """video id -> reel id, from the upload logs."""
    m = {}
    for p in glob.glob(os.path.join(REPO, "social/youtube/*upload-log.txt")):
        for lang, rid, vid in re.findall(r"^(ru|en) (\S+) \d\d\.\d\d\S*(?: \d\d:\d\d)? ([\w-]{11})(?= |$)", open(p, encoding="utf-8").read(), re.M):
            m[vid] = (lang, rid)
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "extra-ids.json"), encoding="utf-8") as f:
        m.update({k: tuple(v) for k, v in json.load(f).items()})
    return m


def reel_source(rid):
    for d in ("src/v5/reels", "src/v5/reels/feb", "src/v5/reels/mar", "src/v5/law"):
        p = os.path.join(REELS, d, rid + "5.tsx")
        if os.path.exists(p):
            return p
    return None


def load_words(lang, rid):
    """Words with their time in the finished video (the voice starts at second 0)."""
    short = rid.endswith("-short")
    base = rid[:-6] if short else rid
    if lang == "en":
        path = os.path.join(REELS, "src/ma/en4", base + ".words.json")
    else:
        src = reel_source(base)
        hit = re.search(r'import words from "([^"]+)"', open(src, encoding="utf-8").read()) if src else None
        path = os.path.normpath(os.path.join(os.path.dirname(src), hit.group(1))) if hit else ""
    if not os.path.exists(path):
        return []
    words = [(w["s"], w["e"], w["w"].strip()) for w in json.load(open(path, encoding="utf-8"))]
    if not short:
        return words
    code = open(os.path.join(REELS, f"src/v5/exp/{base}5short.tsx"), encoding="utf-8").read()
    segs = json.loads(re.search(r"SHORT_SEGS[^=]*=\s*(\[\[.*?\]\])", code, re.S).group(1))
    out, at = [], 0.0
    for a, b in segs:
        out += [(s - a + at, e - a + at, w) for s, e, w in words if s >= a - 0.05 and e <= b + 0.3]
        at += b - a
    return out


def real_length(lang, rid, api_sec):
    """Exact length of the uploaded file; YouTube rounds up to a whole second."""
    tail = "-en-v5.mp4" if lang == "en" else "-v5.mp4"
    names = [os.path.join(REELS, "out/exp", rid + ".mp4")] if rid.endswith("-short") else [os.path.join(REELS, "out/v5", rid + tail)]
    for p in names:
        if os.path.exists(p):
            r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                               capture_output=True, text=True).stdout.strip()
            if r and abs(float(r) - api_sec) <= 1.6:
                return float(r)
    return max(1.0, api_sec - 0.5)


def said(words, a, b):
    return " ".join(w for s, e, w in words if e > a and s < b)


def kept_at(curve, t):
    """Linear interpolation on [(second, kept %)]."""
    if t <= curve[0][0]:
        return curve[0][1]
    for (x0, y0), (x1, y1) in zip(curve, curve[1:]):
        if x0 <= t <= x1:
            return y0 + (y1 - y0) * (t - x0) / (x1 - x0)
    return curve[-1][1]


def drops(curve, length):
    """Steepest non-overlapping WINDOW-second falls between the hook and the last 2 seconds."""
    grid = [HOOK + 0.25 * i for i in range(int((length - 2 - WINDOW - HOOK) / 0.25) + 1)]
    cand = sorted(((kept_at(curve, t) - kept_at(curve, t + WINDOW), t) for t in grid), reverse=True)
    usual = st.median(d for d, _ in cand) if cand else 0
    picked = []
    for d, t in cand:
        if d < max(2.0, usual * 1.8) or len(picked) == 3:
            break
        if all(abs(t - p[1]) >= WINDOW * 1.5 for p in picked):
            picked.append((d, t))
    return picked, usual


def analyse(rows, length, words):
    start = rows[0][1]
    curve = [(r[0] * length, 100 * r[1] / start) for r in rows]
    d, usual = drops(curve, length)
    half = next((round(x, 1) for x, y in curve if y < 50), None)
    outro = next((s for s, e, w in words if re.match(r"(Подписывайтесь|Follow|Subscribe)", w) and s > length * 0.5), None)
    out = {"kept_3s": kept_at(curve, 3), "kept_10s": kept_at(curve, 10), "kept_mid": kept_at(curve, length / 2),
           "kept_before_end": kept_at(curve, length - 2), "half_gone_at": half, "usual_drop_2s": usual,
           "drops": [{"at": round(t, 1), "lost": round(x, 1), "said": said(words, t - 0.3, t + WINDOW)} for x, t in d],
           "opening": said(words, 0, HOOK), "curve": [[round(x, 2), round(y, 1)] for x, y in curve]}
    if outro:
        out["outro"] = {"at": round(outro, 1), "kept": kept_at(curve, outro), "length_after": round(length - outro, 1)}
    return out


def report(items, lang, thin, dark):
    f = lambda x: "–" if x is None else f"{x:.0f}"
    med = lambda k: st.median(i[k] for i in items)
    L = [f"# Удержание Shorts, канал {lang.upper()}, {dt.date.today():%d.%m.%Y}", "",
         f"Роликов с кривой: {len(items)}. Медианы: остались смотреть {med('stayed'):.0f} %, на 3-й секунде {med('kept_3s'):.0f} %, "
         f"на 10-й {med('kept_10s'):.0f} %, в середине {med('kept_mid'):.0f} %, за 2 с до конца {med('kept_before_end'):.0f} %.", "",
         "«Остались» = engaged views / views. Остальные доли: от зрителей первой точки кривой, она принята за 100 %.", "",
         "| Ролик | Длина, с | Просмотры | Остались, % | 3 с | 10 с | Середина | До конца | Половина ушла, с |", "|---|---|---|---|---|---|---|---|---|"]
    for i in items:
        L.append(f"| {i['title'][:58].replace('|', '·')} | {i['length']:.0f} | {i['views']} | {f(i['stayed'])} | {f(i['kept_3s'])} | {f(i['kept_10s'])} | "
                 f"{f(i['kept_mid'])} | {f(i['kept_before_end'])} | {f(i['half_gone_at'])} |")
    def lost(i, x, y):
        return kept_at(i["curve"], x) - kept_at(i["curve"], y)
    bands = [(0, 3), (3, 5), (5, 10), (10, 15), (15, 20), (20, 30)]
    L += ["", "## На каких секундах теряем", "", "Медиана по всем роликам, пунктов за одну секунду.", "",
          "| " + " | ".join(f"{x}–{y} с" for x, y in bands) + " |", "|" + "---|" * len(bands),
          "| " + " | ".join(f"{st.median(lost(i, x, y) / (y - x) for i in items):.1f}" for x, y in bands) + " |"]
    L += ["", "## Где уходят и что звучит", "", f"Провал: спад за {WINDOW:.0f} с, который в 1,8 раза и больше сильнее обычного для этого ролика.", ""]
    for i in (x for x in items if x["opening"]):
        L.append(f"**{i['title']}** (`{i['id']}`)")
        L.append(f"- Первые 3 с: «{i['opening']}»")
        L += [f"- {d['at']:.0f}-я секунда, −{d['lost']:.0f} п.: «{d['said'] or 'пауза'}»" for d in i["drops"]] or ["- Резких провалов нет."]
        if i.get("outro"):
            L.append(f"- Концовка с призывом с {i['outro']['at']:.0f}-й секунды: до неё дошли {i['outro']['kept']:.0f} %.")
        L.append("")
    mute = [i["title"][:40] for i in items if not i["opening"]]
    if mute:
        L += ["Без текста озвучки (старый монтаж, его таймингов нет): " + "; ".join(mute) + ".", ""]
    if thin:
        L.append(f"Мало просмотров (< {MIN_VIEWS}), не считались: " + "; ".join(thin) + ".")
    if dark:
        L.append("Кривой пока нет: " + "; ".join(dark) + ".")
    return "\n".join(L) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lang", choices=CHANNELS, default="ru")
    ap.add_argument("--video", help="one video id")
    ap.add_argument("--min-views", type=int, default=MIN_VIEWS)
    ap.add_argument("--out", help="path without extension for .md and .json")
    a = ap.parse_args()
    span = {"startDate": "2026-11-01", "endDate": str(dt.date.today())}
    token, ids = access_token(CHANNELS[a.lang]), upload_ids()
    stats = {r[0]: r[1:] for r in analytics(token, dimensions="video", maxResults=200, sort="-views",
             metrics="views,engagedViews,averageViewDuration,averageViewPercentage", **span)}
    items, thin, dark = [], [], []
    todo = []
    for v in uploads(CHANNELS[a.lang], 200):
        if (a.video and v["id"] != a.video) or v["sec"] > 180:
            continue
        s = stats.get(v["id"])
        if s and (a.video or s[0] >= a.min_views):
            todo.append((v, s))
        else:
            (thin if s else dark).append(v["title"][:40])

    def curve_rows(pair):
        return analytics(token, dimensions="elapsedVideoTimeRatio", metrics="audienceWatchRatio",
                         filters="video==" + pair[0]["id"], **span)

    with ThreadPoolExecutor(4) as pool:
        curves = list(pool.map(curve_rows, todo))
    for (v, s), rows in zip(todo, curves):
        if len(rows) < 50 or not rows[0][1]:
            dark.append(v["title"][:40])
            continue
        rid = ids.get(v["id"], (a.lang, ""))[1]
        length = real_length(a.lang, rid, v["sec"])
        items.append({"id": v["id"], "reel": rid, "title": v["title"], "date": v["date"], "length": length, "views": s[0],
                      "stayed": 100 * s[1] / s[0], "avg_sec": s[2], "avg_pct": s[3],
                      **analyse(rows, length, load_words(a.lang, rid) if rid else [])})
    if not items:
        sys.exit("Нет роликов с кривой удержания.")
    items.sort(key=lambda i: -i["views"])
    text = report(items, a.lang, thin, dark)
    print(text)
    if a.out:
        os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
        open(a.out + ".md", "w", encoding="utf-8").write(text)
        json.dump(items, open(a.out + ".json", "w", encoding="utf-8"), ensure_ascii=False)


if __name__ == "__main__":
    main()
