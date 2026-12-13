# English reels for YouTube @AdvizenConsulting

23 English versions of the Russian reels, made on 18.11.2026: the same frames, English voice (AI Studio, Enzo) and English on-screen text.

- Videos: `<id>.mp4` in this folder (53–91 s, 1080×1920).
- Covers: `covers/<id>.png`.
- Scripts: `scripts-en.md`.
- YouTube titles and descriptions: `../../youtube/manifest-en.json`.

| id | Reel |
|---|---|
| escrow | Escrow |
| license | Licence, permit or notification |
| prisoedinenie | Acquisition: Rostelecom |
| pe | Permanent establishment |
| sliyanie | Merger: Novartis and Stellantis |
| dd | Due diligence |
| razdelenie | Division: Uzbekenergo |
| liquidation | Voluntary liquidation |
| outsourcing | Outsourcing |
| vydelenie | Spin-off: TIM and INWIT |
| case-image | Messi, Ronaldo, Ancelotti |
| preobrazovanie | Conversion: Kcell |
| case-days | Shakira and 183 days |
| residency | Tax residency |
| case-apple | Apple and Ireland |
| kik | CFC |
| case-wink | Winklevoss vs Zuckerberg |
| audit | Mandatory audit |
| case-saverin | Saverin and Facebook |
| royalty | Royalties |
| case-eccl | Ecclestone and the trust |
| address | Legal address |
| murabaha | Murabaha |

**How they are built** (in `~/Projects/advizen-reels`):
- The psreel reels read their configs from `src/ma/psterms-en*.tsx` and are registered in `src/Root.tsx` as `en-<id>`.
- The six hand-built reels (escrow and five M&A) take `lang="en"` and are registered in `src/RootEnD.tsx` / `src/RootEnE.tsx`.
- Voices are in `public/ma/en/`, and word timings in `src/ma/en/`.
- Shared scene text is translated in `src/ma/i18n.ts`. In English mode, any leftover Russian text stops the render.

Not uploaded yet.
