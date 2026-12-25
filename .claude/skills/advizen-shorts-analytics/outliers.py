#!/usr/bin/env python3
"""Shorts that beat their own channel: which topics travel further than the channel's audience.

  python3 outliers.py                      # channels.json, last 100 Shorts of each, business/law topics only
  python3 outliers.py --all-topics
  python3 outliers.py --last 200 --min 5
  python3 outliers.py --own ru             # the same score for our own channel
  python3 outliers.py --out social/youtube/outliers/2026-12-26

multiple = views / median views of the same channel's Shorts in the sample. A big channel gets no advantage.
Shorts younger than 3 days are left out: they are still collecting views.
Costs about 4 quota units per channel (10 000 a day, shared with ~/Projects/social-stats).
"""
import argparse
import datetime as dt
import json
import os
import re
import statistics as st
from concurrent.futures import ThreadPoolExecutor

from yt import CHANNELS, uploads

HERE = os.path.dirname(os.path.abspath(__file__))
MIN_SAMPLE = 8
TOPICS = {
    "налоги": r"налог|ндс|фнс|\btax|\birs\b|deduct|write.?off",
    "суд и закон": r"\bсуд|закон|адвокат|юрист|\bиск|штраф|тюрьм|арест|уголов|\bлегальн|\blaw|\bsu(?:e|ed|ing)\b|court|legal|illegal|lawyer|\bjail|arrest|police|\brights?\b",
    "договор и партнёры": r"договор|контракт|подпис[аь]|партн[её]р|\bдоля|\bдоли|учредител|contract|\bsign(?:ed|ing)?\b|partner|\bnda\b",
    "истории компаний": r"компани|корпорац|бренд|основател|миллиардер|apple|google|mcdonald|макдональд|\bcoca|nike|\btesla|маск|\bmusk|company|companies|brand|founder|billionaire",
    "деньги и банк": r"банк|кредит|\bдолг|деньг|млн|млрд|миллион|миллиард|зарплат|инфляц|bank|loan|debt|money|million|billion|salary",
    "страны": r"узбекистан|казахстан|россия|росси[ию]|дуба|оаэ|кита|европ|\bсша|country|countries|dubai|china",
}


def topics(title):
    return [k for k, rx in TOPICS.items() if re.search(rx, title, re.I)]


def score(ch, last):
    cutoff = str(dt.date.today() - dt.timedelta(days=3))
    vids = [v for v in uploads(ch["id"], last, shorts=True) if v["date"] < cutoff]
    if len(vids) < MIN_SAMPLE:
        return {**ch, "n": len(vids), "median": None, "videos": []}
    med = st.median(v["views"] for v in vids) or 1
    for v in vids:
        v.update(channel=ch["name"], x=v["views"] / med, topics=topics(v["title"]), url="https://youtube.com/shorts/" + v["id"])
    return {**ch, "n": len(vids), "median": med, "oldest": min(v["date"] for v in vids)[:10], "videos": vids}


def num(n):
    return f"{n/1e6:.1f} млн" if n >= 1e6 else f"{n/1e3:.0f} тыс." if n >= 1e4 else f"{n:.0f}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--last", type=int, default=100)
    ap.add_argument("--min", type=float, default=3.0)
    ap.add_argument("--per-channel", type=int, default=5)
    ap.add_argument("--all-topics", action="store_true")
    ap.add_argument("--own", choices=CHANNELS)
    ap.add_argument("--out", help="path without extension for .md and .json")
    a = ap.parse_args()
    chans = [{"name": "Advizen " + a.own.upper(), "id": CHANNELS[a.own]}] if a.own else json.load(open(os.path.join(HERE, "channels.json"), encoding="utf-8"))
    with ThreadPoolExecutor(4) as pool:
        res = list(pool.map(lambda c: score(c, a.last), chans))
    L = [f"# Шортсы, обогнавшие свой канал, {dt.date.today():%d.%m.%Y}", "",
         f"Множитель = просмотры / медиана того же канала. Порог ×{a.min:g}. Ролики моложе 3 дней не считаются.", "",
         "| Канал | Шортсов | С даты | Медиана |", "|---|---|---|---|"]
    for r in res:
        L.append(f"| {r['name']} | {r['n']} | {r.get('oldest', '–')} | {num(r['median']) if r['median'] else 'мало данных'} |")
    top = []
    for r in res:
        hits = [v for v in r["videos"] if v["x"] >= a.min and (a.all_topics or a.own or v["topics"])]
        top += sorted(hits, key=lambda v: -v["x"])[:99 if a.own else a.per_channel]
    top.sort(key=lambda v: -v["x"])
    L += ["", "| × | Просмотры | Канал | Название | Тема | Дата |", "|---|---|---|---|---|---|"]
    for v in top:
        title = re.sub(r"\s*#\S+", "", v["title"]).replace("|", "·").strip()[:90] or v["title"][:90]
        L.append(f"| {v['x']:.1f} | {num(v['views'])} | {v['channel']} | [{title}]({v['url']}) | {', '.join(v['topics'])} | {v['date'][:10]} |")
    text = "\n".join(L) + "\n"
    print(text)
    if a.out:
        os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
        open(a.out + ".md", "w", encoding="utf-8").write(text)
        json.dump(top, open(a.out + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
