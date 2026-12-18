# February 2027 reel covers: Gemini prompts (17.12.2026)

Style shared with the December covers (social/reels/covers-v5): cinematic photorealistic poster photo, dark dramatic
moody light, vertical 9:16, the person from the waist up in the lower two thirds, calm dark upper third for our title,
no text, no letters, no logos (we add the logo in Remotion), money only as US dollar bundles.

Hero references (assets-src/v5/refs, from Wikimedia Commons, Wikipedia infobox images):
- huang.jpg — "Jensen_Huang_Stanford_2026-04-30_010_(cropped).jpg"
- altman.jpg — "Meeting_with_Masayoshi_Son_and_Sam_Altman_(February_3,_2025)_(3x4_cropped_on_Altman).jpg"
- durov.jpg — "Pavel_Durov_sitting_portrait_(cropped_2).jpg"
- capone.jpg — "Al_Capone_in_1930_(manually_dusted).jpg"
- musk.jpg — already in refs (Twitter cover); the scene is set in 2000, so younger look.

STYLE = "Cinematic photorealistic poster photo, dark dramatic moody lighting with soft rim light, shallow depth of
field, vertical 9:16, person from the waist up in the lower two thirds of the frame, calm dark empty upper third,
no text, no letters, no logos anywhere; any money only as bundles of US dollar banknotes."

## Cases (real hero, reference photo attached)
- nvidia — the man in the attached photo, in a black leather jacket, holds an open briefcase full of US dollar bundles
  at his chest, looks into the camera with a slight confident smile; dark Tokyo office at night behind, city lights.
  Title «ДЕНЬГИ ОСТАЛИСЬ» + Nvidia logo in the plate.
- altman — the man in the attached photo, grey crewneck sweater, holds an open laptop whose screen shows a grid of four
  video-call faces, his face confused and shocked; dark glass office behind. Title «ПЯТЬ ДНЕЙ» + OpenAI logo.
- durov — the man in the attached photo, dressed all in black, holds a small brown wooden wedge of a pie chart in his
  hand, looks aside, serious; dark evening city behind. No other symbols. Title «ПОСЛЕДНЯЯ ДОЛЯ» + VK logo.
- musk — the man in the attached photo as he looked around 2000 (age 29, shorter hair, dark blazer), in an airliner
  seat by the window, looks at an old silver flip phone in shock, hand at his face; dark cabin, window at night.
  Title «ПОКА ЕГО НЕ БЫЛО» + PayPal logo.
- capone — the man in the attached photo, 1930, fedora hat and dark overcoat, holds a thick old ledger book under his
  arm, smirks; night Chicago street with wet asphalt and gas lamps behind. Title «ПОЙМАЛИ НА НАЛОГАХ».
- dassler (no hero) — two 1940s leather sports shoes stand toe to toe on a split wooden workshop floor, a crack running
  between them, dark workshop, warm lamp light; three plain stripes on the left shoe, one plain curved band on the right
  shoe (we print the real Adidas and Puma marks on them). Title «ДВА БРАТА».

## Terms (ordinary Uzbekistan residents, own face per cover; title white, uppercase, no plate)
- capital — Uzbek man, about 48, short black hair, trimmed grey-flecked beard, navy suit, at a negotiation table with
  his hand on an open briefcase of dollar bundles; across the table a raised palm "stop" of another person (only the
  hand visible). Title «ОДИН ПРОТИВ».
- nabsovet — Russian man, about 45, light-brown hair, clean-shaven, grey suit, stands at a long board table holding a
  small brass desk nameplate in the air, worried look; blurred seated figures at the table. Title «КТО СНИМЕТ ДИРЕКТОРА».
- preempt — Uzbek woman, about 38, dark hair in a low ponytail, beige blazer, half-rising from her cafe table with a
  phone in her hand, staring at the next table where two men pass a document folder. Title «ВАС НЕ СПРОСИЛИ».
- meeting — Azerbaijani man, about 40, thick dark hair, moustache, holding a briefcase, frozen in the doorway of a
  meeting room, surprised and angry; blurred figures at the table raise their hands. Title «СОБРАЛИСЬ БЕЗ ВАС».
- inherit — Uzbek man, about 58, grey hair, glasses, cardigan over a shirt, sits at a desk looking at the door, wary;
  in the doorway a backlit silhouette of a young man with a folder. Title «НАСЛЕДНИК У ДВЕРИ».
- taxaudit — Uzbek woman, about 33, black hair to the shoulders, white blouse, holds up a phone with a notification
  on the screen, looks into the camera with worry; a stack of folders on the desk. Title «ЭТО ЕЩЁ НЕ ПРОВЕРКА».

## Result (17.12.2026)
All 12 generated on the work Gemini account, backgrounds in advizen-reels/public/v5/covers/f-<name>-bg.jpg,
entries "f-<name>" in src/v5/cover5.tsx, rendered covers in social/reels/2027-02/covers/<name>.jpg.
Changes against the plan above:
- nabsovet: the first take turned the brass nameplate into something like a gold bar; regenerated with a black
  office door sign with a blank white strip.
- Case titles set as line + logo plate: «Деньги остались в [NVIDIA]», «Пять дней в [OpenAI]»,
  «Последняя доля в [VK ВКонтакте]», «Сменили, пока летел [PayPal]»; «Поймали на налогах» and
  «Два брата — Adidas и Puma» without a plate (the shoes carry the stripes and the band).
- Term titles shortened to fit two lines: «Один против», «Кто снимет директора», «Вас не спросили»,
  «Собрались без вас», «Наследник у двери», «Это ещё не проверка».
