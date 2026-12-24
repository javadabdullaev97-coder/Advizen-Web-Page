// YouTube Studio EN upload helpers (v5 reels, no custom cover). Paste into the Studio tab with javascript_tool.
// Flow per reel: await __ytNew() -> upload each chunk <id>.en.part.* to inputs "ccchunk file input" / "ccchunkb file input" / "ccchunkc file input" (one file per call, one input per chunk)
// -> await __ytGo('<id>'). Data JSON (yten-<month>.json) goes once into input "ccdata file input" (several files merge).
{
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => s.replace(/[\s  ]+/g,' ').trim();
const D = () => document.querySelector('ytcp-uploads-dialog');
window.__sleep=sleep;
window.__ytFill = (t, d) => { const b = [...D().querySelectorAll('#textbox[contenteditable="true"]')]; const set = (el, v) => { el.focus(); document.execCommand('selectAll'); document.execCommand('insertText', false, v); el.dispatchEvent(new Event('input', {bubbles:true})); el.blur(); }; set(b[0], t); set(b[1], d); window.getSelection().removeAllRanges(); return [b[0].innerText, b[1].innerText.length]; };
window.__ytAll = async (date) => {
  const dlg = D();
  for (let i = 0; i < 3; i++) { dlg.querySelector('#next-button').click(); await sleep(1500); }
  dlg.querySelector('#second-container-expand-button').click(); await sleep(1000);
  dlg.querySelector('#datepicker-trigger').click(); await sleep(800);
  const dinp = [...document.querySelectorAll('ytcp-date-picker input, tp-yt-paper-dialog input')].find(i => i.offsetParent && /\d{4}/.test(i.value));
  const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
  dinp.focus(); s.call(dinp, date); dinp.dispatchEvent(new Event('input',{bubbles:true})); dinp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true})); await sleep(800);
  document.body.click(); await sleep(300);
  const tinp = [...dlg.querySelectorAll('input')].find(i=>/M$/.test(i.value));
  const fi = () => [...document.querySelectorAll('tp-yt-paper-item')].find(e => norm(e.innerText) === '6:00 PM' && e.offsetParent);
  let it = fi(); if (!it) { tinp.click(); await sleep(700); it = fi(); }
  if (!it) return 'no time item';
  it.click(); await sleep(500);
  const pre = [norm(dlg.querySelector('#datepicker-trigger').innerText), norm(tinp.value)];
  if (pre[0] !== date || pre[1] !== '6:00 PM') return ['mismatch', pre];
  dlg.querySelector('#done-button').click(); await sleep(2500);
  const got = [...document.querySelectorAll('ytcp-button, button, tp-yt-paper-button')].find(b => /^Got it$/.test(norm(b.innerText)) && b.offsetParent);
  if (got) got.click();
  let t = null;
  for (let i=0;i<25 && !t;i++){ await sleep(1000); t=[...document.querySelectorAll('ytcp-video-share-dialog, tp-yt-paper-dialog, ytcp-dialog')].map(d=>norm(d.innerText)).find(x=>/Video (scheduled|published|processing)/.test(x)); }
  [...document.querySelectorAll('ytcp-button, button, tp-yt-paper-button')].filter(b=>['Close','No thanks'].includes(norm(b.innerText)) && b.offsetParent).forEach(b=>b.click());
  await sleep(1200);
  return [pre, t ? t.slice(0,60) : 'no confirmation'];
};
window.__ytLimit = () => /Daily upload limit reached/i.test(document.body.innerText);
const mk=(label)=>{let i=document.querySelector(`input[aria-label="${label}"]`); if(!i){i=document.createElement('input');i.type='file';i.multiple=true;i.setAttribute('aria-label',label);i.style.cssText='position:fixed;left:0;top:0;width:30px;height:20px;opacity:0.01;z-index:99999';document.body.appendChild(i);} return i;};
window.__chunks=[];
for(const k of ['','b','c']){ const ci=mk('ccchunk'+k+' file input'); ci.onchange=()=>{for(const f of ci.files) window.__chunks.push(f);}; }
const di=mk('ccdata file input'); di.onchange=async()=>{window.__J=Object.assign(window.__J||{}, JSON.parse(await di.files[0].text()));};
window.__ytNew=async()=>{ window.__chunks=[]; for(let k=0;k<3;k++){[...document.querySelectorAll('ytcp-button, button, tp-yt-paper-button')].filter(b=>['Close','No thanks','Got it'].includes(norm(b.innerText)) && b.offsetParent).forEach(b=>b.click()); await sleep(600);} const has=()=>D()&&D().querySelector('input[type=file]')&&D().offsetParent; if(!has()){ const c=document.querySelector('#create-icon')||[...document.querySelectorAll('button,ytcp-button')].find(b=>(b.getAttribute('aria-label')||b.innerText||'').trim()==='Create'&&b.offsetParent); c.click(); await sleep(900); const it=[...document.querySelectorAll('tp-yt-paper-item,[role=menuitem],[role=option]')].find(e=>/Upload videos/.test(e.innerText)&&e.offsetParent); if(it) it.click(); await sleep(1800);} return !!has();};
window.__ytGo=async(id)=>{const cs=[...window.__chunks].sort((a,b)=>a.name.localeCompare(b.name)); const names=cs.map(c=>c.name); if(!names.length||!names.every(n=>n.startsWith(id+'.en.part.'))) return ['BADCHUNKS',names]; if(!window.__J||!window.__J[id]) return ['NODATA']; const f=new File(cs,id+'-en-v5.mp4',{type:'video/mp4'}); const inp=D().querySelector('input[type=file]'); const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
 for(let i=0;i<60;i++){ if(window.__ytLimit()) return ['LIMIT']; const d=D(); if(d&&d.querySelectorAll('#textbox[contenteditable="true"]').length>=2) break; await sleep(500);}
 if(window.__ytLimit()) return ['LIMIT'];
 const [t,d,date]=window.__J[id]; const r=window.__ytFill(t,d);
 let link=null; for(let i=0;i<40&&!link;i++){link=[...D().querySelectorAll('a')].map(a=>a.href).filter(h=>/youtu\.be|shorts/.test(h))[0]; if(!link) await sleep(500);}
 await sleep(1500); if(window.__ytLimit()) return ['LIMIT',link];
 const a=await window.__ytAll(date); window.__chunks=[]; return [names.length, f.size, r[0].slice(0,30), (link||'').split('/').pop(), a];};
'en helpers ok, limit='+window.__ytLimit();
}
