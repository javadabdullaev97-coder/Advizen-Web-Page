# Библиотека 3D-деталей для роликов

Объёмные детали в едином стиле: глянцевый 3D, мягкий свет слева сверху, палитра графит, тёплый белый, стекло и немного бордового. Все детали сгенерированы в Gemini (новые генерируем на рабочем аккаунте jabdullayev) листами на белом фоне и вырезаны с прозрачным фоном скриптом `tools/cut.py`.

Сначала смотрим `catalog.jpg` и берём то, что уже есть. Новую деталь генерируем, только если подходящей нет. Каждая новая деталь кладётся сюда.

## Состав
- `parts/` — готовые PNG с прозрачным фоном, ими пользуется код ролика (`advizen-reels/public/kit3d`).
- `sheets/` — исходные листы из Gemini.
- `logos/` — логотипы компаний из Wikimedia Commons: TIM, Vodafone, INWIT, «Ростелеком» 2011 года (кириллица, отдельно эмблема) и нынешний, Peugeot, Fiat, Stellantis, PSA, FCA, Novartis.
- `backgrounds/studio-plaster.jpg` — серая штукатурная стена студии. В ролике её затемняют до 45% (`brightness .45`), обесцвечивают и слегка размывают (`saturate .15 blur 3px`).
- `tools/cut.py` — нарезка листа: `ROWS=3 python cut.py лист.jpg папка имя1,имя2,... [решётчатые]`. Для решётчатых деталей (мачты) последним аргументом передаём их имена: тогда вырезаются и белые ячейки внутри.
- `tools/sfx-synth.py` — генератор звуковых эффектов: pop, bubble, tick, type, tink, thud, drop, whoosh, slide, crack, clank, rumble, hiss.
- `tools/sfx-synth2.py` — ещё звуки: hammer (мультяшный молот по железу), stamp, ding, click, coins, scribble, tear, ice, creak, beep.
- `tools/cut2.py` — основной резак с 17.11.2026: сетка ROWS×COLS, фон берётся с углов листа (белый или зелёный хромакей), белые просветы внутри деталей (перила, подлокотники, решётки) вырезаются, зелёная кайма убирается. Для зелёного листа: `TOL=90 HOLE=60`. Белые и бумажные детали генерируем на зелёном (#00FF00), остальные на белом. Глянцевые белые детали (каска, лёд, банка) режем с именем в последнем аргументе, чтобы не пробить блики.
- `tools/cut-grid.py` — нарезка по ровной сетке ROWS×COLS: для деталей, которые распадаются на куски (таблетки рядом с флаконом, ажурная вышка). Ажурные детали с белыми ячейками (кран) режем `cut.py` с именем в последнем аргументе.

## Детали по листам

| Лист | Детали |
|---|---|
| sheet-telecom.jpg | office, phone, mast, antenna-grey, antenna-red, dish |
| mast-large.jpg | mast-large (большая мачта без антенн, на весь экран) |
| sheet-business.jpg | tag, pie, handshake, gavel, scales, envelope, certificate, stock, folder |
| sheet-direction.jpg | signpost, compass, sprout, tower-icon, rocket, puzzle |
| sheet-rostelecom.jpg | landline, router, server, share-cert, contract, bill, holding, ledgers, report (share-cert-blank: тот же сертификат без надписи) |
| sheet-merger.jpg (рабочий аккаунт, 2752×1536) | car, robot-arm, pills, flask, pharma-plant, renew-doc |
| sheet-energy.jpg (рабочий аккаунт) | power-plant, pylon, substation, house-bulb, exchange, sim, banknotes, plaque, scissors |
| sheet-outsourcing.jpg (рабочий аккаунт) | chair-vacation, calendar, office-white, office-dark, desk-boss, weight, folders-stack, bridge, suitcase |
| sheet-hybrid.jpg (рабочий аккаунт) | phev, customs-gate, odometer, fuel-nozzle, charger, receipt, clipboard, battery, fuel-card |
| sheet-dd.jpg (рабочий аккаунт) | package-box, vault, magnifier, flag-red, dataroom, hourglass, card-tax, card-law, card-fin |
| sheet-license.jpg (рабочий аккаунт) | traffic-light, usb-token, license-doc, padlock, pill-bottle, pump-jack, fine-ticket, gov-building, rubber-stamp |
| sheet-pe.jpg (рабочий аккаунт) | crane, foundation, floor-module, ibeam, hammer, pen, contracts, warehouse, hardhat |
| sheet-liquidation.jpg (рабочий аккаунт) | gov-center, envelopes, coin-jar, ice-cube, newspaper, worker, businessman, coin, stopwatch |
| sheet-paper-green.jpg (рабочий аккаунт, зелёный фон) | calendar, card-tax, card-law, card-fin, envelopes, license-doc, fine-ticket, contracts, receipt (заменили версии с белого листа: белая бумага на белом резалась криво) |
| sheet-extra-green.jpg (рабочий аккаунт, зелёный фон) | bridge (вид сбоку), thermometer, first-aid, newspaper, clipboard, tax-letter |
| sheet-narendra-green.jpg (рабочий аккаунт, зелёный фон) | fig-narendra; fig-trio = fig-twins + fig-narendra посередине (собрано скриптом) |
| sheet-faces-meeting-green.jpg (рабочий аккаунт, зелёный фон, 07.12.2026) | fig-inspector, inspector-back (инспектор со спины на стуле), fig-ecclestone-table (Эклстоун сидит за столом), family |
| sheet-faces-people-green.jpg (рабочий аккаунт, зелёный фон, 07.12.2026) | person-man, person-woman, businessman, worker, worker-desk, accountant-woman. Прежние версии с глазами-точками лежат в `parts/_old/` |
| не Gemini: Google Noto Emoji 3D (Apache 2.0) | flag-gb, flag-us, flag-uz, flag-de. Другие страны: github.com/googlefonts/noto-emoji, папка 3D/png/512, файл emoji_u<коды флага>.png |

## Как генерировать новые детали
Первый промпт задаёт стиль, следующие ссылаются на него в том же чате Gemini («3D Icon Sprite Sheet Generation»). Если начинаешь новый чат, вставь стиль целиком:

> Generate an image: a sprite sheet of separate 3D icons in one consistent style, for a premium educational explainer video. Style: polished glossy 3D render like modern 3D app icons, soft studio lighting from the top left, gentle ambient occlusion, rich small realistic details and materials, premium muted palette (graphite, warm white, clear glass, a touch of deep burgundy). Each object fully visible and isolated, NOT overlapping, with wide empty space between objects, arranged in a neat 3 by 3 grid, on a pure flat white background, no ground shadows, no text, no logos, no letters. Objects: 1) … 2) …

Правила:
- Сетка 3×2 или 3×3, объекты не касаются друг друга и краёв: иначе нарезка их склеит.
- Для крупного плана (мачта во весь экран) генерируем одну деталь в вертикальном формате 9:16.
- Сразу после генерации нажимаем «Download full size»: старые чаты Gemini потом не скачиваются.
- Gemini иногда добавляет мелкие надписи (например, «Share Certificate» на сертификате). Если это заметно, перегенерируем.

Логотипы для кейса Джордана (25.12.2026, редакционное использование в разборе спора о знаках): `logos/jumpman.svg` — en.wikipedia.org File:Jumpman_logo.svg; `logos/qiaodan-logo.png`, `qiaodan-silhouette.png`, `qiaodan-wordmark.png` — официальный сайт qiaodan.com (images/logo-red.png), разрезан на силуэт и надпись.

## Люди: только реальные лица
С 07.12.2026 все фигурки людей делаем в одном стиле: карикатура с настоящими глазами, как fig-ecclestone и expat. В новый чат Gemini сначала вставляем `sheets/style-ref-faces.jpg` (cmd+V) и пишем: «Use the attached picture ONLY as the style reference: collectible vinyl figurines in a polished realistic caricature style with real detailed faces, realistic eyes with irises and eyelids… NOT dot eyes, NOT a faceless toy».

## parts-real/ — realistic miniature style (from 10.12.2026)

The owner chose this style after comparing the kit with «Послезавтра». Objects are detailed collectible miniatures with true colours and real materials, not glossy app icons. People are realistic-caricature figurines on small bases. The copies used by the reels live in `advizen-reels/public/kit3d/real/`; call them in code as `name="real/<file>"`.

Sheets (2×3, green, Gemini Images page on the work account), cut with `ROWS=2 COLS=3 TOL=90 HOLE=60 python3 tools/cut2.py`:
- `sheet-audit-a-green.jpg`: share-pack, gov-dome, annual-report, fine-notice (looks like a diploma, prefer fine-notice2), calendar-blank (ring holes cleaned; date drawn in code), alarm-clock.
- `sheet-audit-b-green.jpg`: office-brick, crane-tower (lattice despilled, hook cable drawn), scroll-old, magnifier-brass, stamp-pad (stamp-wood = the stamp alone), bank-classic.
- `sheet-audit-people-green.jpg`: staff-group, roman-reader, roman-listener, fine-notice2, envelope-seal, director-worried.
- `sheet-audit-d-green.jpg`: umbrella-red, stock-board-real, vault-steel, banknotes-stack, gavel-wood, coins-gold.

Prompt base: "highly detailed miniature objects, like premium hand-painted collectible scale models photographed for a magazine, hyper-detailed digital illustration with realistic materials and true natural colours, crisp sharp edges, fine small details, subtle wear, bright natural daylight … NOT plastic, NOT clay, NOT glossy app icons", then the 2×3 grid on #00FF00 with no text.
