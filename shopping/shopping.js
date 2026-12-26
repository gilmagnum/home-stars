/* רשימת קניות — חלק מכוכבי הבית.
   נשמרת בטבלה hs_families ברשומה נפרדת, שהקוד שלה נגזר מקוד המשפחה (SHA-256),
   כך שנתוני המשימות לא נוגעים בה, וקישור לרשימה לא חושף את קוד המשפחה. */
{
const $=i=>document.getElementById(i),C=window.HS_CONFIG||{};
const CATS=[
['veg','פירות וירקות','#2f7a35','עגבניה,עגבניות,עגבנייה,עגבניות שרי,מלפפון,מלפפונים,גמבה,פלפל,פלפלים,גזר,בצל,שום,תפוח,תפוחים,תפוח אדמה,תפוחי אדמה,בטטה,בטטות,חסה,כרוב,כרובית,ברוקולי,קישוא,קישואים,חציל,חצילים,פטריות,אבוקדו,לימון,לימונים,בננה,בננות,תפוז,תפוזים,קלמנטינה,קלמנטינות,ענבים,אבטיח,מלון,אגס,אגסים,תות,תותים,אפרסק,אפרסקים,מנגו,פטרוזיליה,כוסברה,שמיר,נענע,סלק,תרד,צנונית,פירות,ירקות'],
['bread','לחם ומאפים','#75592c','לחם,לחמניות,לחמניה,לחמנייה,פיתה,פיתות,חלה,חלות,באגט,טורטיה,טורטיות,בייגל,עוגה,קרואסון,קרואסונים'],
['dairy','מוצרי חלב וביצים','#1f5fae','חלב,חלב סויה,ביצים,גבינה,גבינות,קוטג,יוגורט,יוגורטים,שמנת,חמאה,מעדן,מעדנים,מוצרלה,פרמזן,לבנה,שוקו,משקה סויה,משקה שקדים'],
['meat','בשר ודגים','#5b4bb5','עוף,חזה עוף,חזה,שניצל,שניצלים,בשר,בשר טחון,סטייק,הודו,כרעיים,שוקיים,כנפיים,דג,דגים,סלמון,נקניק,נקניקיות,פסטרמה,קבב,המבורגר,המבורגרים'],
['frozen','קפואים','#28757f','קפוא,קפואים,קפואה,שניצל קפוא,פיצה קפואה,אפונה קפואה,גלידה,ארטיקים,קרטיבים,פיצה,מלאווח,גחנון,ציפס'],
['pantry','מזווה ושימורים','#2b6f9e','אורז,פסטה,פתיתים,קוסקוס,קמח,סוכר,מלח,שמן,שמן זית,חומץ,טונה,תירס,קטשופ,מיונז,חרדל,טחינה,חומוס,עדשים,שעועית,קינואה,תבלין,תבלינים,פפריקה,כמון,קורנפלקס,דגני בוקר,גרנולה,דבש,ריבה,שוקולד,ממרח שוקולד,רסק,רסק עגבניות,שימורים,זיתים,חמוצים,פירורי לחם,חמאת בוטנים,פלפל שחור,אבקת מרק,שיבולת שועל,שמרים,אבקת אפיה,סוכר וניל'],
['snack','חטיפים ומתוקים','#9a6200','במבה,ביסלי,חטיף,חטיפים,עוגיות,וופלים,סוכריות,מסטיק,קרקרים,בייגלה,פופקורן,אגוזים,שקדים,גרעינים,צימוקים,דוריטוס,תפוציפס,פריכיות'],
['drink','משקאות','#0d6b80','מים,מים מינרליים,סודה,קולה,מיץ,מיץ תפוזים,מיץ ענבים,מיץ תפוחים,בירה,יין,קפה,קפסולות קפה,תה,פטל,נס קפה,משקה אנרגיה'],
['home','ניקיון ולבית','#0F2A5F','נייר,נייר טואלט,נייר אפיה,נייר כסף,מגבות נייר,אקונומיקה,סבון כלים,נוזל כלים,נוזל רצפות,אבקת כביסה,מרכך,מרכך כביסה,גל כביסה,קפסולות כביסה,טבליות למדיח,שקיות,שקיות זבל,שקיות אשפה,ספוג,ספוגים,סקוטש,מגבונים,מפיות,סוללות,נורה,נורות,נרות,ניילון נצמד,תרסיס'],
['care','טיפוח ותינוקות','#8a3f9e','שמפו,מרכך שיער,משחת שיניים,מברשת שיניים,מברשות שיניים,דאודורנט,סבון,סבון ידיים,סבון גוף,קרם,קרם הגנה,תחבושות,חיתולים,מטרנה,סימילאק,מוצץ,פלסטרים,סכיני גילוח,צמר גפן'],
['other','שונות','#5d6478','']];
const IDS=CATS.map(c=>c[0]);
const norm=s=>String(s).replace(/['"׳״`]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
const KW=CATS.flatMap(c=>c[3].split(',').filter(Boolean).map(w=>[w,c[0]])).sort((a,b)=>b[0].length-a[0].length);
const DEF='חלב,לחם,ביצים,עגבניות,מלפפונים,בננות,קוטג׳,גבינה צהובה,חזה עוף,אורז,פסטה,נייר טואלט'.split(',');
const UN='ק״ג|ק"ג|קג|קילו|גרם|ג׳|ליטר|מ״ל|חבילות|חבילה|יחידות|יח׳|שקיות|שקית|בקבוקים|בקבוק|קופסאות|קופסה|ארגז|מארז|מארזים';
const R1=new RegExp(`^(\\d+(?:\\.\\d+)?(?:\\s*(?:${UN})(?=\\s))?)\\s+(.+)$`),R2=new RegExp(`^(.+?)\\s+[x×]?(\\d+(?:\\.\\d+)?(?:\\s*(?:${UN}))?)$`);
const parse=s=>{s=s.trim();let m=s.match(R1);if(m)return{qty:m[1],name:m[2].trim()};m=/%/.test(s)?null:s.match(R2);return m?{qty:m[2],name:m[1].trim()}:{qty:'',name:s}};
const key=n=>{let a=5381,b=52711;for(const c of norm(n)){const x=c.charCodeAt(0);a=(a*33^x)>>>0;b=(b*31+x)>>>0}return 'k'+a.toString(36)+b.toString(36)};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

let S={v:1,items:{},staples:{}},code=null,tab='list',editing=null,undoFn=null,tt;
const live=m=>Object.entries(m).filter(([,x])=>x&&!x.del&&typeof x.name==='string'&&x.name);
const items=()=>live(S.items),fixed=()=>live(S.staples).filter(([,s])=>s.pin);
const guess=n=>{const s=S.staples[key(n)];if(s?.cat)return s.cat;const t=` ${norm(n)} `;return KW.find(([w])=>t.includes(` ${w} `))?.[1]||'other'};
const catOf=x=>IDS.includes(x.cat)?x.cat:'other';

// ---- שמירה וסנכרון ----
// לכל רשומה חותמת u; החדשה מנצחת. מחיקה נשמרת כסימון del כדי שלא תחזור ממכשיר אחר.
function put(kind,id,patch){const o=S[kind][id];S[kind][id]={...o,...patch,u:Math.max(Date.now(),(o?.u||0)+1)};save();clearTimeout(put.t);put.t=setTimeout(sync,300)}
function save(){if(code)ls.set('hs:shop:'+code,JSON.stringify(S))}
function absorb(r){let changed=false;for(const k of ['items','staples'])for(const [id,x] of Object.entries(r?.[k]||{}))if(x&&typeof x==='object'&&(x.u||0)>(S[k][id]?.u||0)){S[k][id]=x;changed=true}return changed}
const ahead=r=>['items','staples'].some(k=>Object.entries(S[k]).some(([id,x])=>(x.u||0)>(r?.[k]?.[id]?.u||0)));
function rpc(fn,body){return fetch(C.supabaseUrl.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:C.supabaseKey,Authorization:'Bearer '+C.supabaseKey,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(async r=>{if(!r.ok)throw Error('HTTP '+r.status);const t=await r.text();return t?JSON.parse(t):null})}
let busy=false,again=false;
async function sync(){if(!code)return;if(busy){again=true;return}busy=true;
 try{const r=await rpc('hs_get',{p_code:code});if(absorb(r)){save();render()}
  if(ahead(r))await rpc('hs_put',{p_code:code,p_data:S});$('sync').textContent='מסונכרן'}
 catch{$('sync').textContent='אין חיבור, נשמר במכשיר'}
 busy=false;if(again){again=false;sync()}}
setInterval(()=>{if(document.visibilityState==='visible')sync()},5000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});addEventListener('online',sync);

function toast(msg,undo){$('tm').textContent=msg;undoFn=undo||null;$('undo').hidden=!undo;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,undo?7000:3500)}

// ---- פעולות ----
const uid=()=>'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const split=t=>t.split(/[,\n]/).filter(x=>x.trim()).map(x=>parse(x.slice(0,100)));
function addOne(name,qty,note){const hit=items().find(([,i])=>norm(i.name)===norm(name)),s=S.staples[key(name)],bare=/^\d+(\.\d+)?$/;
 if(!hit){put('items',uid(),{name,qty:qty||(s?.pin&&s.qty)||'',note:note||(s?.pin&&s.note)||'',cat:guess(name),done:false,del:false,at:Date.now()});return true}
 const [id,o]=hit;if(o.done){put('items',id,{done:false,qty:qty||'',at:Date.now()});return true}
 const a=o.qty||'1',b=qty||'1';if(qty&&bare.test(a)&&bare.test(b)){put('items',id,{qty:String(+a+ +b)});return true}
 return false}
function add(text){const p=split(text),ok=p.filter(x=>addOne(x.name,x.qty));
 if(p.length)toast(ok.length>1?`נוספו ${ok.length} מוצרים`:ok.length?`${ok[0].name} ברשימה`:'כבר ברשימה');render()}
function pin(name,d={}){const k=key(name),s=S.staples[k];put('staples',k,{name,cat:d.cat||guess(name),qty:d.qty??s?.qty??'',note:d.note??s?.note??'',n:s?.n||0,pin:true,del:false})}
const missing=()=>{const have=new Set(items().map(([,i])=>norm(i.name)));return fixed().filter(([,s])=>!have.has(norm(s.name)))};
function addAll(){const m=missing(),before=new Set(items().map(x=>x[0]));m.forEach(([,s])=>addOne(s.name,s.qty,s.note));const made=items().filter(([id])=>!before.has(id));
 render();toast(`נוספו ${m.length} קבועים`,()=>made.forEach(([id])=>put('items',id,{del:true})))}

// ---- תצוגה ----
function row([id,x],mode,have){const li=el('li'),t=el('button','t'),s=el('span','',x.name);
 if(mode==='fixed'){const on=have.has(norm(x.name));t.dataset.fix=id;if(on)t.classList.add('on');if(x.note)s.append(el('small','',x.note));t.append(s);if(x.qty)t.append(el('b','',x.qty));t.append(el('em','',on?'ברשימה':'הוספה לרשימה'))}
 else{t.dataset.id=id;t.setAttribute('aria-pressed',!!x.done);t.append(el('i'),s);if(x.note)s.append(el('small','',x.note));if(x.qty)t.append(el('b','',x.qty))}
 const e=el('button','e','עריכה');e.dataset.edit=id;e.setAttribute('aria-label','עריכת '+x.name);li.append(t,e);return li}
function sec(n,color,rows,cls,mode,have){const s=el('section',cls),h=el('h2','',n),u=el('ul');h.style.background=color;u.append(...rows.map(r=>row(r,mode,have)));s.append(h,u);return s}
const groups=rows=>CATS.map(([id,n,c])=>[n,c,rows.filter(([,x])=>catOf(x)===id)]).filter(g=>g[2].length);
const btn=(txt,cls,fn)=>{const b=el('button',cls,txt);b.onclick=fn;return b};
function chips(label,names,all){$('quick').hidden=!names.length;$('ql').textContent=label;$('chips').replaceChildren(...(all?[btn('הוספת כל הקבועים','all',addAll)]:[]),...names.map(n=>{const b=el('button','',n);b.dataset.chip=n;return b}))}
function render(){if(!code)return;
 const f=document.activeElement?.dataset||{},all=items().sort((a,b)=>(a[1].at||0)-(b[1].at||0)),open=all.filter(([,i])=>!i.done),done=all.filter(([,i])=>i.done);
 const have=new Set(all.map(([,i])=>norm(i.name))),q=norm($('q').value.split(',').pop()).replace(/^\d+\s*/,'');
 for(const b of document.querySelectorAll('[data-tab]'))b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
 $('title').textContent=tab==='list'?'רשימת קניות':'הקבועים שלנו';
 $('q').placeholder=tab==='list'?'2 חלב, לחם, עגבניות':'להוסיף קבוע: 2 חלב, ביצים';
 const names=live(S.staples).sort((a,b)=>(!!b[1].pin-!!a[1].pin)||(b[1].n||0)-(a[1].n||0)).map(([,s])=>s.name),uniq=a=>{const s=new Set();return a.filter(n=>!s.has(norm(n))&&s.add(norm(n)))};
 if(tab==='list'){
  $('stat').textContent=all.length?(open.length?`נשארו ${open.length} מתוך ${all.length}`:'הכול בעגלה'):'הרשימה ריקה';
  const free=uniq([...names,...DEF]).filter(n=>!have.has(norm(n))),miss=missing().map(([,s])=>s.name);
  if(q)chips('אולי התכוונתם:',free.filter(n=>norm(n).includes(q)).slice(0,6));
  else if(miss.length)chips('קבועים שעוד לא ברשימה:',miss.slice(0,12),miss.length>1);
  else chips(all.length?'הוספה מהירה:':'כתבו למעלה מה חסר, או התחילו מכאן:',free.slice(0,8));
  $('list').replaceChildren(...groups(open).map(g=>sec(...g)));
  $('cart').replaceChildren(...(done.length?[sec('בעגלה','',done,'done')]:[]));
  $('acts').replaceChildren(...(done.length?[btn('סיימנו, ניקוי העגלה','p',finish)]:[]),...(open.length?[btn('העתקה לוואטסאפ','',copy)]:[]),btn('קישור לשיתוף הרשימה','',share));
 }else{
  const fx=fixed(),miss=missing().length,fk=new Set(fx.map(([,s])=>norm(s.name)));
  $('stat').textContent=fx.length?`${fx.length} מוצרים, ${miss} לא ברשימה`:'';
  const often=live(S.staples).filter(([,s])=>!s.pin&&(s.n||0)>=3).map(([,s])=>s.name);
  if(q)chips('אולי התכוונתם:',uniq([...names,...DEF]).filter(n=>!fk.has(norm(n))&&norm(n).includes(q)).slice(0,6));
  else if(often.length)chips('קניתם לפחות 3 פעמים. לחיצה הופכת לקבוע:',often.slice(0,10));
  else chips(fx.length?'עוד רעיונות:':'לחצו על מה שאתם קונים כמעט תמיד:',DEF.filter(n=>!fk.has(norm(n))).slice(0,fx.length?5:12));
  $('list').replaceChildren(...groups(fx.sort((a,b)=>a[1].name.localeCompare(b[1].name,'he'))).map(g=>sec(...g,'','fixed',have)));
  $('cart').replaceChildren(...(fx.length?[]:[el('p','empty','הקבועים נשמרים כאן תמיד, גם אחרי שמנקים את העגלה. לפני קנייה מוסיפים את כולם לרשימה בלחיצה.')]));
  $('acts').replaceChildren(...(miss?[btn(`הוספת ${miss} קבועים לרשימה`,'p',addAll)]:[]));
 }
 for(const k of ['id','edit','fix'])if(f[k])[...document.querySelectorAll(`[data-${k}]`)].find(b=>b.dataset[k]===f[k])?.focus({preventScroll:true})}
function finish(){const d=items().filter(([,i])=>i.done);
 for(const [id,i] of d){const k=key(i.name),s=S.staples[k];put('staples',k,{name:s?.name||i.name,cat:i.cat,n:(s?.n||0)+1,pin:!!s?.pin,del:false});put('items',id,{del:true})}
 render();toast(`העגלה נוקתה (${d.length})`,()=>d.forEach(([id,i])=>{const k=key(i.name);put('items',id,{del:false});put('staples',k,{n:Math.max(0,(S.staples[k].n||1)-1)})}))}
async function clip(t,ok){try{await navigator.clipboard.writeText(t);toast(ok)}catch{toast('ההעתקה נחסמה בדפדפן הזה')}}
function copy(){const o=items().filter(([,i])=>!i.done);clip('רשימת קניות\n'+groups(o).map(([n,,r])=>`\n*${n}*\n`+r.map(([,i])=>`- ${i.name}${i.qty?` (${i.qty})`:''}${i.note?', '+i.note:''}`).join('\n')).join('\n'),'הרשימה הועתקה, אפשר להדביק בוואטסאפ')}
function share(){clip(location.origin+location.pathname+'#s='+code,'הקישור הועתק. מי שמחזיק בו יכול לערוך את הרשימה')}

function openEdit(id){const kind=tab==='fixed'?'staples':'items',x=S[kind][id];if(!x)return;editing=[kind,id];
 $('dt').textContent=kind==='items'?'עריכת מוצר':'עריכת קבוע';$('del').textContent=kind==='items'?'מחיקה':'הסרה מהקבועים';
 $('en').value=x.name;$('eq').value=x.qty||'';$('et').value=x.note||'';$('ec').value=catOf(x);$('pl').hidden=kind!=='items';$('ep').checked=!!S.staples[key(x.name)]?.pin;$('dlg').showModal()}
$('ec').append(...CATS.map(([id,n])=>{const o=el('option','',n);o.value=id;return o}));
$('x').onclick=()=>$('dlg').close();
$('ef').onsubmit=e=>{e.preventDefault();const [kind,id]=editing,old=S[kind][id],name=$('en').value.trim();if(!name)return;
 const d={qty:$('eq').value.trim(),note:$('et').value.trim(),cat:$('ec').value},k=key(name);
 if(kind==='items'){put('items',id,{name,...d});const was=!!S.staples[k]?.pin,want=$('ep').checked;
  if(want&&!was)pin(name,d);else if(was&&!want)put('staples',k,{pin:false});
  if(d.cat!==old.cat)put('staples',k,{name:S.staples[k]?.name||name,n:S.staples[k]?.n||0,pin:want,cat:d.cat,del:false})}
 else{if(k!==id)put('staples',id,{pin:false});pin(name,d)}
 $('dlg').close();render()};
$('del').onclick=()=>{const [kind,id]=editing,n=S[kind][id].name;$('dlg').close();
 if(kind==='items'){put(kind,id,{del:true});toast(`${n} נמחק`,()=>put(kind,id,{del:false}))}else{put(kind,id,{pin:false});toast(`${n} הוסר מהקבועים`,()=>put(kind,id,{pin:true}))}render()};
$('undo').onclick=()=>{undoFn?.();undoFn=null;$('toast').hidden=true;render()};
function submit(v){if(!v.trim())return;if(tab==='list')add(v);else{const p=split(v);p.forEach(x=>pin(x.name,x.qty?{qty:x.qty}:{}));toast(p.length>1?`נוספו ${p.length} קבועים`:`${p[0]?.name} נשמר בקבועים`);render()}}
$('form').onsubmit=e=>{e.preventDefault();const v=$('q').value;$('q').value='';submit(v);$('q').focus()};
$('q').oninput=render;
$('q').onpaste=e=>{const t=e.clipboardData?.getData('text')||'';if(t.includes('\n')){e.preventDefault();const q=$('q');q.setRangeText(t.split(/\r?\n/).map(s=>s.replace(/^[\s\-•*]+/,'').trim()).filter(Boolean).join(', '),q.selectionStart,q.selectionEnd,'end');render()}};
$('chips').onclick=e=>{const n=e.target.dataset.chip;if(!n)return;const p=$('q').value.split(',');p.pop();$('q').value=p.length?p.join(',')+', ':'';submit(n)};
document.querySelector('main').addEventListener('click',e=>{const t=e.target.closest('[data-id]'),d=e.target.closest('[data-edit]'),x=e.target.closest('[data-fix]');
 if(t){put('items',t.dataset.id,{done:!S.items[t.dataset.id].done});render()}
 if(d)openEdit(d.dataset.edit);
 if(x){const s=S.staples[x.dataset.fix],h=items().some(([,i])=>norm(i.name)===norm(s.name));if(h)toast('כבר ברשימה');else{addOne(s.name,s.qty,s.note);toast(`${s.name} ברשימה`);render()}}});
$('nav').onclick=e=>{const t=e.target.dataset.tab;if(t){tab=t;$('q').value='';render();scrollTo(0,0)}};

// ---- חיבור ----
async function derive(c){const b=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('home-stars-shopping:'+c)));return 'SHOP-'+[...b.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function open(c){code=c;ls.set('hs:shopcode',c);S={v:1,items:{},staples:{}};try{absorb(JSON.parse(ls.get('hs:shop:'+c)||'null'))}catch{}
 const old=Date.now()-90*864e5;for(const [id,x] of Object.entries(S.items))if(x.del&&x.u<old)S.items[id]={del:true,u:x.u};
 $('join').hidden=true;$('view').hidden=$('addbar').hidden=$('nav').hidden=false;render();sync()}
$('join').onsubmit=async e=>{e.preventDefault();const c=$('fc').value.toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/(.{4})(?=.)/g,'$1-');
 if(c.length!==19)return toast('קוד משפחה צריך 16 תווים');
 try{(await rpc('hs_get',{p_code:c}))?open(await derive(c)):toast('לא נמצאה משפחה עם הקוד הזה')}catch{toast('אין חיבור לשרת, נסו שוב')}};
// מכשיר שמחובר כילד נכנס רק אם הורה אישר לו (members[id].shop בכוכבי הבית)
function kidLocked(){try{const k=JSON.parse(ls.get('hs:state')).members[ls.get('hs:me')];return k?.role==='kid'&&!k.shop}catch{return false}}
(async()=>{if(kidLocked()){$('locked').hidden=false;return}
 const m=location.hash.match(/^#s=(SHOP-[0-9a-f]{32})$/),fam=ls.get('hs:code');
 if(m){history.replaceState(null,'',location.pathname);return open(m[1])}
 if(fam&&fam!=='local')return open(await derive(fam));
 const s=ls.get('hs:shopcode');if(s)return open(s);$('join').hidden=false})();
}
