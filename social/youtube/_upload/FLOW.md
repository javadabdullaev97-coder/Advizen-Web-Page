# Загрузка рилсов в YouTube Studio через Claude in Chrome

Проверено 24.12.2026 на мартовской пачке (RU 14 из 14, EN 10 из 15 до суточного лимита).

1. Аккаунт компании в Chrome — третий по счёту: к адресу Studio добавлять `?authuser=2`, иначе «Oops, you don't have permission».
   RU: `studio.youtube.com/channel/UCrnG1DwhaQd1A0bIoTAy5gg/videos/short`, EN: `.../UCDqj9WguMljmRXiLoIVcdnA/videos/short`.
2. `file_upload` читает только файлы из папки проекта и не больше ~10 МБ за вызов (в `browser_batch` считается сумма всех файлов).
   Поэтому части по 9 МБ лежат в `social/reels/upload/<месяц>/_chunks/` (в git не добавлять):
   `split -b 9m <id>-ru.mp4 <id>.part.` и `split -b 9m <id>-en.mp4 <id>.en.part.`.
   Каждая часть — отдельный вызов `file_upload` в свой input (`ccchunk`, `ccchunkb`, `ccchunkc`), вызовы можно слать одним сообщением.
3. В каждую вкладку один раз вставить хелперы (`ytru_helpers.js` или `yten_helpers.js`) через `javascript_tool`
   и загрузить данные (`ytru-<месяц>.json` / `yten-<месяц>.json`: id → [название, описание, дата «Mar 1, 2027»]) в input `ccdata`.
4. На каждый ролик:
   - RU: `await __ytNew()` → части → обложка `<id>.jpg` в input `cccover` → `await __ytDo('<id>')` (ставит обложку, дату, 18:00, сохраняет).
   - EN: `await __ytNew()` → части → `await __ytGo('<id>')` (без обложки).
   Ответ содержит ID видео и текст «Video processing … will be set to public on …». `['LIMIT']` — суточный лимит, ждать 24 часа.
5. Две вкладки (RU и EN) можно вести параллельно. После пачки перезагрузить список Shorts и сверить ID, даты и статус Scheduled.
6. ID записывать в `social/youtube/<месяц>-upload-log.txt` сразу после каждого ролика.
