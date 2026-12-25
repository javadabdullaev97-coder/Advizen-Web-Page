"""Shared helpers: read-only access to YouTube Data and Analytics with the keys of ~/Projects/social-stats."""
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request

KEYS = os.path.expanduser("~/keys/social-stats")
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
REELS = os.path.expanduser("~/Projects/advizen-reels")
CHANNELS = {"ru": "UCrnG1DwhaQd1A0bIoTAy5gg", "en": "UCDqj9WguMljmRXiLoIVcdnA"}


def _get(url, headers=None, data=None):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=headers or {}), timeout=40) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        body = re.sub(r"(key=|AIza)[\w-]+", r"\1***", e.read().decode(errors="replace"))
        raise SystemExit(f"YouTube API HTTP {e.code}: {body[:300]}")


def data_api(path, **params):
    with open(os.path.join(KEYS, "youtube-api.key")) as f:
        params["key"] = f.read().strip()
    return _get(f"https://www.googleapis.com/youtube/v3/{path}?" + urllib.parse.urlencode(params))


def access_token(channel):
    with open(os.path.join(KEYS, "youtube-oauth-client.json")) as f:
        c = json.load(f)
    with open(os.path.join(KEYS, "youtube-oauth", channel + ".json")) as f:
        t = json.load(f)
    body = urllib.parse.urlencode({"client_id": c["client_id"], "client_secret": c["client_secret"],
                                   "refresh_token": t["refresh_token"], "grant_type": "refresh_token"}).encode()
    return _get("https://oauth2.googleapis.com/token", data=body)["access_token"]


def analytics(token, **params):
    return _get("https://youtubeanalytics.googleapis.com/v2/reports?" + urllib.parse.urlencode({"ids": "channel==MINE", **params}),
                headers={"Authorization": "Bearer " + token}).get("rows", [])


def seconds(iso):
    h, m, s = (int(x or 0) for x in re.match(r"P(?:\d+D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso).groups())
    return h * 3600 + m * 60 + s


def uploads(channel, limit, shorts=False):
    """Latest public videos of a channel: id, title, date, seconds, views. shorts=True reads the Shorts tab only."""
    ids, page = [], ""
    while len(ids) < limit:
        r = data_api("playlistItems", part="contentDetails", playlistId=("UUSH" if shorts else "UU") + channel[2:], maxResults=50, pageToken=page)
        ids += [i["contentDetails"]["videoId"] for i in r["items"]]
        page = r.get("nextPageToken", "")
        if not page:
            break
    out = []
    for i in range(0, len(ids[:limit]), 50):
        for v in data_api("videos", part="snippet,contentDetails,statistics", id=",".join(ids[:limit][i:i + 50]))["items"]:
            out.append({"id": v["id"], "title": v["snippet"]["title"], "date": v["snippet"]["publishedAt"][:16],
                        "sec": seconds(v["contentDetails"].get("duration", "PT0S")),
                        "views": int(v["statistics"].get("viewCount", 0))})
    return out
