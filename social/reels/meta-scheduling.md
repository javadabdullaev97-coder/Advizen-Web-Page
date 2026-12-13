# Scheduling reels and carousels in Meta Business Suite

Where: Chrome (Claude in Chrome extension), already signed in.
Destinations: Facebook page Advizen Consulting + Instagram advizen.uz (both preselected).
Never post to the old IG profile, never use Collab.

## Limits

- Meta schedules at most 29 days ahead (and at least 20 minutes ahead).
- The owner wants batches every two weeks, not daily top-ups.
- Facebook allows links in only 2 posts a month. A domain in the caption
  (my.gov.uz, my.soliq.uz, any `x.uz` / `x.com`) counts in FB **and** IG text and
  blocks scheduling with a "Публикуйте больше ссылок с Meta One" popup.
  Never buy Meta One. Rephrase the caption without the domain instead.
- If a popup blocked a submit, the composer keeps the Schedule button disabled:
  reload the composer and start over.

## Files

- Plan: `social/schedule-2027-01.md`; status: `social/meta-2027-01-log.txt`.
- Captions: `social/captions-2027-01/reel-<id>.fb.txt|.ig.txt`, `<slug>.fb.txt|.ig.txt`.
- Reel covers: `public/social/reel-covers/<cover>.jpg`
  (tm→trademark, uzenergo→uzbekenergo, vydelenie→tim, preobrazovanie→kcell, others = id).
- Reel video, pre-split in 9 MB parts (one upload call takes ≤10.4 MB):
  `~/Projects/advizen-reels/out/meta-chunks-jan/<id>.part.aa|ab`.
  Upload each part in its own file_upload call.
- Carousel images: `public/social/<slug>/01.jpg … 08.jpg` (all in one call).

## Reels (18:00)

URL: `https://business.facebook.com/latest/reels_composer?asset_id=613406068534035&business_id=763554468955768`

1. Navigate with force, wait 6 s, run the helper script below. `find` "ccchunk file input; cctext file input".
2. file_upload each `<id>.part.*` into ccchunk (one per call); file_upload both caption files into cctext.
3. `await window.__ccAdd('<id>-v4.mp4', <number of parts>)` then `find` "ccthumb file input".
4. file_upload the cover into ccthumb, wait 2 s, `await window.__ccCap()`, Escape,
   `await window.__ccIg()`, Escape, `await window.__ccNext()`.
5. `window.__ccPos()` gives the date/hour field centres in page px; screen frame = px × 1289/innerWidth
   (on a 1720 px wide window: FB date (347,226), FB hour (506,226), IG date (347,283), IG hour (506,283),
   Schedule (1082,880)).
6. Triple-click FB date, type `dd.mm.yyyy`, Return; click FB hour, type `18`, Tab, `00`. Same for IG.
   Click blank area (1150,700). `window.__ccChk('<d> январь 2027 г.')` must return "dates ok".
7. Click Schedule, wait 14 s. Dialog must say "Видео Reels запланировано … <date>".
8. Next reel without reload: `const r=await window.__ccNew();document.querySelectorAll('input[aria-label=ccthumb]').forEach(i=>{i.setAttribute('aria-label','ccold');i.style.display='none'});r`
   (refs ccchunk/cctext stay the same; ccthumb ref changes each time).

Helper script (reels composer):

```js
if(!window.__ccPatched){const orig=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'&&!this.id.startsWith('cc')){if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}window.__ccInput=this;return;}return orig.call(this)};window.__ccPatched=true;}
window.__ccMute=function(){if(!window.__ccMuted){const _p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){this.muted=true;this.volume=0;return _p.call(this)};setInterval(()=>document.querySelectorAll('video,audio').forEach(v=>{v.muted=true;v.volume=0}),300);window.__ccMuted=true;}document.querySelectorAll('video,audio').forEach(v=>{v.muted=true;v.volume=0});};window.__ccMute();
const mk=(id,x)=>{let c=document.getElementById(id);if(!c){c=document.createElement('input');c.type='file';c.id=id;c.setAttribute('aria-label',id);c.multiple=true;c.style.cssText='position:fixed;top:0;left:'+x+'px;width:10px;height:10px;opacity:0.01;z-index:99999';document.body.appendChild(c);}return c};
window.__ccParts=[];mk('ccchunk',0).onchange=async e=>{for(const f of e.target.files)window.__ccParts.push(new Uint8Array(await f.arrayBuffer()))};
window.__ccT={};mk('cctext',20).onchange=async e=>{for(const f of e.target.files)window.__ccT[f.name.includes('.fb.')?'fb':'ig']=await f.text()};
window.__ccFeed=function(name){const f=new File(window.__ccParts,name,{type:'video/mp4'});const dt=new DataTransfer();dt.items.add(f);const i=window.__ccInput;i.files=dt.files;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));window.__ccParts=[];return f.size};
window.__ccSet=function(txt){const el=[...document.querySelectorAll('[contenteditable=true]')].find(e=>e.offsetParent);el.focus();const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);return new Promise(res=>setTimeout(()=>{const dt=new DataTransfer();dt.setData('text/plain',txt.trim());el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));setTimeout(()=>res(JSON.stringify([el.innerText.length,el.innerText.slice(-50)])),300)},150))};
window.__ccAdd=async(name,n)=>{await new Promise(r=>setTimeout(r,800));if(window.__ccParts.length!==n)throw new Error('parts '+window.__ccParts.length);const b=[...document.querySelectorAll('[role=button],button')].find(x=>x.innerText.trim()=='Добавить видео'&&x.getAttribute('aria-disabled')!='true');b.click();await new Promise(r=>setTimeout(r,1200));const sz=window.__ccFeed(name);await new Promise(r=>setTimeout(r,9000));window.__ccMute();const tab=[...document.querySelectorAll('[role=tab],[role=button]')].find(e=>e.innerText.trim()=='Загрузить изображение');tab.click();await new Promise(r=>setTimeout(r,1000));const cands=[...document.querySelectorAll('a,[role=link],[role=button],span,div')].filter(e=>e.children.length==0&&e.innerText&&e.innerText.trim()=='Загрузить изображение');cands[cands.length-1].click();await new Promise(r=>setTimeout(r,500));window.__ccInput.setAttribute('aria-label','ccthumb');window.__ccInput.style.display='block';return [sz,window.__ccInput.accept,(window.__ccT.fb||'').slice(0,25)]};
window.__ccCap=async()=>{window.__ccInput.style.display='none';window.__ccMute();const sw=[...document.querySelectorAll('[role=switch]')].find(e=>(e.getAttribute('aria-label')||'').includes('Настройте'))||document.querySelector('[role=switch]');if(sw.getAttribute('aria-checked')!=='true'&&!sw.checked)sw.click();await new Promise(r=>setTimeout(r,1000));if(!document.body.innerText.includes('Изменить изображение'))throw new Error('thumb not set');return await window.__ccSet(window.__ccT.fb)};
window.__ccIg=async()=>{[...document.querySelectorAll('[role=tab]')].find(t=>t.innerText.trim()=='Instagram').click();await new Promise(r=>setTimeout(r,800));return await window.__ccSet(window.__ccT.ig)};
window.__ccNext=async()=>{const nx=()=>[...document.querySelectorAll('[role=button],button')].find(b=>b.innerText.trim()=='Далее'&&b.getAttribute('aria-disabled')!='true');nx().click();await new Promise(r=>setTimeout(r,3000));window.__ccMute();nx().click();await new Promise(r=>setTimeout(r,3000));[...document.querySelectorAll('[role=button],button,[role=tab],[role=radio]')].find(b=>b.innerText.trim()=='Запланировать').click();await new Promise(r=>setTimeout(r,1500));window.__ccMute();return 'ok'};
window.__ccChk=(want)=>{const v=[...document.querySelectorAll('input[placeholder="дд.мм.гггг"],[role=spinbutton]')].map(e=>e.value||e.getAttribute('aria-valuenow'));if(JSON.stringify(v)!==JSON.stringify([want,'18','0',want,'18','0']))throw new Error('bad date '+JSON.stringify(v));return 'dates ok'};
window.__ccPos=()=>JSON.stringify([...document.querySelectorAll('input[placeholder="дд.мм.гггг"],[role=spinbutton][aria-label="часы"]')].map(d=>{const r=d.getBoundingClientRect();return [Math.round(r.left+r.width/2),Math.round(r.top+r.height/2)]}))+' vw '+innerWidth;
window.__ccNew=async()=>{const b=[...document.querySelectorAll('[role=dialog] [role=button],[role=dialog] button')].find(x=>x.innerText.trim()=='Готово');b&&b.click();await new Promise(r=>setTimeout(r,3000));history.pushState({},'','/latest/reels_composer?asset_id=613406068534035&business_id=763554468955768');dispatchEvent(new PopStateEvent('popstate',{state:{}}));await new Promise(r=>setTimeout(r,5000));window.__ccParts=[];window.__ccT={};return [location.pathname,document.body.innerText.includes('Добавить видео')]};
'ready'
```

## Carousels (09:00)

URL: `https://business.facebook.com/latest/composer?asset_id=613406068534035&business_id=763554468955768`

1. Navigate with force, wait 6 s, run: the `__ccPatched` patch, `mk`, `__ccT`/cctext and `__ccSet` from the
   script above, then
   `[...document.querySelectorAll('[role=button]')].find(b=>b.innerText.trim()=='Добавить фото/видео').click();await new Promise(r=>setTimeout(r,800));window.__ccInput.setAttribute('aria-label','ccphotos');window.__ccInput.style.display='block'`.
   `find` "ccphotos file input; cctext file input".
2. file_upload all images into ccphotos, both captions into cctext, wait 6 s.
3. Hide ccphotos, turn on the "Настройте публикацию…" switch, `__ccSet(fb)`, Escape,
   Instagram tab, `__ccSet(ig)`, Escape ×2, click (1150,760).
4. Turn on the "Установить дату и время" switch (scrollIntoView). Fields at about
   FB date (189,551), FB hour (316,551), IG date (189,611), IG hour (316,611); Schedule (448,884).
5. Type dates and `09` / `00`, check values `['<d> январь 2027 г.','9','0', same]` and image count
   (`1080 × 1350` occurrences), and that Schedule is not `aria-disabled=true`.
6. Click Schedule, wait 10 s: dialog "Публикация запланирована". Dismiss the promo with
   "Maybe later" (776,582).

After each item, update `social/meta-2027-01-log.txt`.
