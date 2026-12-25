---
name: advizen-shorts-analytics
description: Two read-only reports for Advizen's YouTube Shorts. (1) Retention - at which second viewers leave and what the voice says there. (2) Outliers - Shorts of other channels that beat their own median, as a source of topics. Use when the owner asks why a reel stalls, where viewers drop off, which hook works, what to film next, or what works for competitors.
---

# Advizen Shorts analytics

Run from this folder. Python 3 standard library only; `ffprobe` is used for exact lengths.

```bash
python3 retention.py --lang ru --out ../../../social/youtube/analytics/$(date +%F)-retention-ru
python3 outliers.py --out ../../../social/youtube/analytics/$(date +%F)-outliers
```

`--help` on each script lists the other options. `social/youtube/analytics/` is in `.gitignore`: the repository is public and the reports hold private channel statistics. Never commit them.

## Reading the retention report

- "Остались" is engaged views / views. It is close to "Stayed to watch" in Studio, not identical.
- The curve starts at 100 % = its first point. YouTube counts replays, so part of the early fall is a second pass.
- Early points of the curve move together with "Остались" (rank correlation 0.7 on 21 reels, 26.12.2026), so the fall at 5-10 s probably includes people who swiped away. Do not read it as "the hook worked, the next line failed".
- Compare a reel with the medians of the same report. Below 300 views the curve is noise.
- A drop next to a phrase shows where people left, not why. Turn it into a test: change one thing in the next reel, compare.
- Views and retention are weakly linked on this channel so far. Do not promise views from better retention.

## Reading the outliers report

- The multiple compares a Short with its own channel, so a small channel can lead.
- Take the question or the mechanism, not the text or footage. Every claim is then checked by our own rules (legislation, verified facts only).
- `×` above 50 on a news channel is usually news, not a repeatable format.
- Channels live in `channels.json`; add one by its `UC…` id. Topic words live in `TOPICS` in `outliers.py`.

## Data

- Keys and tokens belong to `~/Projects/social-stats` (read-only scopes). Never print them, never change that project.
- `extra-ids.json` maps reels that are not in `social/youtube/*upload-log.txt` to their reel id. `<id>-short` means the short re-cut from `advizen-reels/src/v5/exp`.
- Reels published before v5 have no matching word timings; the report lists them without phrases.

## Credit

The two ideas (retention cliffs matched to the transcript, views divided by the channel median) come from `Jakeschincariol/youtube-agent-skill`, MIT. The code here is our own.
