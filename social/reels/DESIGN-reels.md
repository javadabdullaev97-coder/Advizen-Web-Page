# Advizen reels: design system (based on «Послезавтра»)

The base format is the YouTube channel «Послезавтра» (Nikolai Dubinin): the way it tells a story, the way it is edited, and its visual language. Our reels have no host, so the central object (a figurine, a glass bubble or a photo) takes the host's place in the frame. The expert storytelling rules (`memory: reel-story-method`) sit on top of this format and do not replace it.

## What «Послезавтра» does (from frames of the Dubai, Milan, Berlin and Venezuela videos)

- **The frame is always a scene, never an empty wall.** A real photo or an illustrated place fills the whole frame. A person or object stands in the foreground, and graphics are layered over it.
- **Glass bubble.** The signature element: a translucent sphere with a highlight and a soft shadow. Inside is an object or a flag, with a small round flag badge on the top-right edge. We already have this (`Bubble` in `test3d.tsx`).
- **Flat maps on top of the scene.** Countries are solid fills with no extrusion, and the two sides contrast (blue against red). Routes and points are drawn on a grey map. A city tag is a pin plus a white label on a dark plate («Москва»).
- **Literal pictures.** Gas is a flame and a country is its flag. One object for each claim.
- **Picture-in-picture.** A photo or document sits in a rounded card with a white border, laid over the scene.
- **Term card.** A large white word with a short red bar under it, and a small translation underneath.
- **Editing.** Punch-ins on key words, overlays, hand-drawn arrows, and fast cuts on the beat.

## Our rules

### Typeface: one family, two weights

- **Manrope** only: 800 for headlines and numbers, 600 for labels and captions.
- No italic, no serif, no handwriting (Caveat goes). Never mix families in one reel.

### Type sizes (px on a 1080×1920 frame)

| Role | Size | Weight | Colour |
|---|---|---|---|
| Hero number («£652 млн») | 150 | 800 | white, accent on one part |
| Headline (≤ 2 lines, ≤ 28 characters per line) | 72 | 800 | white |
| Term card | 72 + a 10 px red bar | 800 | white |
| Label under an object, city tag | 34 | 600 | white on a dark plate |

There are no other sizes. Numbers and the key word take the accent colour; everything else is white.

### Colours

- Accent: `#C4213F`, the brand red. Only the key word or number, the term-card bar, and our side on a map.
- Text: `#FFFFFF`. Plates: `rgba(17,17,19,.82)`.
- Maps: land `#3A3C42`, borders `#5A5D64`, highlighted country `#C4213F`, the opposing country `#2F6FDB`, routes as a white dashed line with an accent point at the end.
- Backgrounds: a real scene photo darkened by 35–45% (Wikimedia Commons, CC BY / BY-SA / CC0, credited in the post caption). The studio wall is used only for abstract beats (an explanation of a term).

### Objects and icons

- One family: our 3D figurines and objects (`kit3d`) with a single light from the top-left and the same contact shadow.
- Objects stand in the frame on their own or sit inside a glass bubble. Flags are only round badges on a bubble.
- People are figurines with real faces in our caricature style: realistic eyes, no dot eyes and no faceless toys. Every person in a reel comes from the same style (reference sheet `social/assets/kit3d/sheets/style-ref-faces.jpg`, paste it into Gemini with each new prompt). A figure carries a two-line label the first time it appears.
- A meeting or dialogue is shot over the shoulder: the main figure faces the camera, the other side is seen from behind in the foreground (`inspector-back`), or is left out.
- No flat line icons mixed in with 3D, and no emoji.

### Layout

- Safe zone: text no higher than 220 px from the top, no lower than 420 px from the bottom, and no closer than 120 px to the right edge.
- Headline zone: y 300–560. Main object: centred at y ≈ 960, at least 40% of the width.
- No burned-in subtitles (decided 07.12.2026): the synced headlines already carry the key phrase, and full subtitles only repeat them.
- One main thing per frame, two at most, placed symmetrically. Nothing overlaps.

### Camera (every scene is a "world" larger than the frame)

| Move | When | Parameters |
|---|---|---|
| Slow push-in | the whole scene | scale 1.00 → 1.06, linear |
| Punch-in | on a key word or number | +10% in 5 frames, ease-out, hold |
| Pull-back reveal | to show scale (object → map) | scale 2.4 → 1.0 over 1.2 s, ease-in-out |
| Whip pan | between scenes | 0.25 s, motion blur, sound: whoosh |
| Map zoom | country → city, or city → route | scale and position, 1.0 s, ease-in-out |
| Parallax | always | background 0.6×, object 1×, labels 1.1× |

Each scene has at least one camera move. Something changes on screen every 3–5 s.

### Sound

The voice is used as is. The music bed is one of positive-funky, funky-background or curious-background, played quietly. There is a short sound on every visible action: whoosh for camera moves, pop when an object appears, stamp, tick on counters, crack.

Since 07.12.2026 the effects in `advizen-reels/public/sfx` are recorded sounds from Freesound under CC0, trimmed and level-matched to the old set (sources in `public/sfx/CREDITS.md`). The procedural synth versions are kept in `sfx-src/synth-wav/`. Never use synthesised effects for money, coins or chests: they sound cheap.

## Storytelling (from the descriptions of «Послезавтра» videos)

1. **Paradox opener:** "40 years at the top, billions earned — and he got caught on one word."
2. **A chain of questions:** "How? Why did the tax office ask at all? And most importantly — …"
3. **Rise, then fall:** first the scale of the hero, then the drop.
4. **A number turned into a human comparison.**
5. **A map for scale:** the camera pulls back from the object to the map.
6. **An open question to finish,** then a concrete action (CTA).
