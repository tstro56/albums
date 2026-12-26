/* More than one shelf (off until switched on), a picker for records, and dinner party mode */
(()=>{
const ui=window.shelfUI,book=window.shelfBook;if(!ui||!book) return;
const {mk,sheet,open}=ui,body=document.body,head=document.querySelector('header'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const B={on:false,now:'',list:[],stash:{},...get('shelves',{})},keep=()=>set('shelves',B),HOME='Main shelf';
const label=n=>n?book.main+': '+n:book.main,shown=n=>n||HOME,sleep=ms=>new Promise(r=>setTimeout(r,ms));
document.head.append(mk('style',{textContent:`
#pill{display:none}
.manyshelves #pill{display:inline-flex;align-items:center;gap:7px;margin-top:10px;min-height:36px;max-width:100%;padding:0 14px;border-radius:99px;background:var(--card);border:1px solid var(--line);color:var(--ink);font-size:.95rem;font-weight:600;text-shadow:none;pointer-events:auto}
#pill span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#pill svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.listen #pill,.capoff #pill,#app:has(.flip.on) #pill{pointer-events:none}
@media(max-width:700px){#pill{min-height:32px!important;margin-top:7px!important;font-size:.86rem!important}}
.sl{display:grid;gap:8px;margin-top:14px}.sl button{display:grid;grid-template-columns:78px 1fr;gap:12px;align-items:center;text-align:left;padding:9px 12px;border-radius:16px;border:2px solid #0000;background:#7f7f7f1f;min-height:62px}
.sl [aria-pressed=true]{border-color:var(--acc)}.sl b,.sl small{display:block;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sl span{min-width:0}.sl small{opacity:.75}
.sl i{display:block;position:relative;height:42px}.sl i img{position:absolute;top:0;width:42px;height:42px;border-radius:4px;box-shadow:0 3px 8px #0007}.sl i img:nth-child(1){left:0;z-index:3}.sl i img:nth-child(2){left:17px;z-index:2}.sl i img:nth-child(3){left:34px}
#shelves form{display:flex;gap:8px;margin-top:14px}#shelves form input{flex:1;min-width:0;font-size:16px}
#shelves .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#shelves .full{width:100%;min-height:46px;border-radius:14px;margin-top:14px}#shelves .row2 button{min-height:44px;border-radius:14px}
#pick{width:min(920px,100vw);height:min(760px,100%);max-width:100vw;max-height:100%;padding:0;border-radius:26px;overflow:hidden}
#pick[open]{display:flex;flex-direction:column}#pick .hd2{padding:20px 22px 12px}#pick h2{margin:0;font-size:1.6rem;letter-spacing:-.02em}#pick .hd2 p{margin:6px 0 12px;opacity:.8}#pick .ln2{display:flex;gap:8px}#pick .ln2 input{flex:1;min-width:0;font-size:16px;padding:10px 16px;border-radius:99px;background:#7f7f7f24;color:inherit;border:1px solid var(--line)}
#pick .g{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:16px 12px;padding:8px 22px 20px;align-content:start}
#pick .g button{all:unset;cursor:pointer;display:block;min-width:0;position:relative}#pick .g button:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:4px}#pick .g button[hidden]{display:none}
#pick .g img{display:block;width:100%;aspect-ratio:1;border-radius:4px;box-shadow:0 8px 18px #0006;transition:scale .2s}#pick .g b,#pick .g small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.3}#pick .g b{margin-top:7px;font-size:.92rem}#pick .g small{opacity:.72}
#pick .g button::after{content:"";position:absolute;right:7px;top:7px;width:28px;height:28px;border-radius:50%;background:#000a;border:2px solid #fff;box-sizing:border-box}
#pick .g [aria-pressed=true] img{scale:.93;outline:4px solid var(--acc);outline-offset:3px}
#pick .g [aria-pressed=true]::after{background:var(--acc) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 13l4.500 4.500L19 7.500'/%3E%3C/svg%3E") center/16px no-repeat}
#pick .ft{display:flex;gap:10px;padding:14px 22px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}#pick .ft .main{flex:1;min-height:50px;font-weight:700}#pick .ft .main:disabled{opacity:.45}
@media(max-width:700px){#pick{width:100vw;height:100%;border-radius:0}#pick .g{grid-template-columns:repeat(3,1fr)}}`}));

/* every record on every shelf, once */
function all(){
  const m=new Map(shelf.map(a=>[a.id,a]));
  if(B.on)for(const n in B.stash)if(n!==B.now)(B.stash[n].shelf||[]).forEach(a=>{if(!m.has(a.id))m.set(a.id,a)});
  return[...m.values()];
}

/* ---------- choosing records ---------- */
const pick=mk('dialog',{id:'pick'});$('app').append(pick);
function choose({title,hint,chosen,verb,least=0,done}){
  const on=new Set(chosen),plain=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,''),l=all(),go_=mk('button',{className:'main'}),any=mk('button',{});
  const label_=()=>{go_.textContent=verb(on.size);go_.disabled=on.size<least;any.textContent=on.size===l.length?'Pick none':'Pick all'};
  const tiles=l.map(a=>{const i=new Image(),b=mk('button',{onclick:()=>{const v=!on.has(a.id);v?on.add(a.id):on.delete(a.id);b.setAttribute('aria-pressed',v);label_()}},i,mk('b',{textContent:a.name}),mk('small',{textContent:a.by}));i.loading='lazy';i.alt='';i.src=a.img||BLANK;b.setAttribute('aria-pressed',on.has(a.id));b.dataset.id=a.id;return b});
  const f=mk('input',{type:'search',placeholder:'Find a record',enterKeyHint:'done',autocomplete:'off',spellcheck:false,onkeydown:e=>{if(e.key==='Enter'){e.preventDefault();f.blur()}},oninput:()=>{const q=plain(f.value.trim());tiles.forEach((t,i)=>t.hidden=!plain(l[i].name+' '+l[i].by).includes(q))}});f.setAttribute('aria-label','Find a record');
  any.onclick=()=>{const v=on.size!==l.length;l.forEach(a=>v?on.add(a.id):on.delete(a.id));tiles.forEach(t=>t.setAttribute('aria-pressed',v));label_()};
  go_.onclick=()=>{pick.close();done(l.filter(a=>on.has(a.id)))};
  pick.replaceChildren(mk('div',{className:'hd2'},mk('h2',{textContent:title}),mk('p',{textContent:hint}),mk('div',{className:'ln2'},f,any)),mk('div',{className:'g'},...tiles),mk('div',{className:'ft'},mk('button',{textContent:'Cancel',onclick:()=>pick.close()}),go_));
  label_();open(null);head.hidden=true;pick.showModal();pick.querySelector('.ft button').focus({preventScroll:true});
}

/* ---------- shelves ---------- */
const pill=mk('button',{id:'pill',innerHTML:'<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'});$('cap').append(pill);
for(const k of ['pointerdown','pointerup','click'])pill.addEventListener(k,e=>e.stopPropagation());
const [sh,box]=sheet('shelves','Shelves');
pill.addEventListener('click',()=>{paint();open(sh)});
const sw=mk('input',{type:'checkbox',checked:B.on,onchange:run(async()=>{
  B.on=sw.checked;
  if(!B.on&&B.now){const n=B.now;B.on=true;await show('');B.on=false;B.last=n}
  keep();paint();if(B.on)window.shelfSyncNow?.();
})}),about=mk('p',{}),list=mk('div',{className:'sl'}),name=mk('input',{placeholder:'Name a new shelf',enterKeyHint:'done',autocomplete:'off',maxLength:24}),form=mk('form',{},name,mk('button',{textContent:'Add'})),edit=mk('button',{className:'main full',textContent:'Choose its records'}),ren=mk('button',{textContent:'Rename'}),del=mk('button',{textContent:'Remove shelf'}),two=mk('div',{className:'row2'},ren,del),note=mk('p',{textContent:'Swipe up or down on your records to change shelves.'});
name.setAttribute('aria-label','Name a new shelf');about.style.cssText=note.style.cssText='font-size:.92rem;line-height:1.4;opacity:.8';
box.append(mk('label',{},'Use more than one shelf',sw),about,list,form,edit,two,note);
const names=()=>['',...B.list],recordsOf=n=>n===B.now?shelf:B.stash[n]?.shelf||[];
function paint(){
  if(body.classList.contains('manyshelves')!==B.on){body.classList.toggle('manyshelves',B.on);dispatchEvent(new Event('resize'))}pill.firstChild.textContent=shown(B.now);pill.setAttribute('aria-label','Shelf: '+shown(B.now)+'. Tap to change.');
  sw.checked=B.on;[list,form,note].forEach(x=>x.hidden=!B.on);edit.hidden=two.hidden=!B.on||!B.now;form.style.display=B.on?'':'none';two.style.display=two.hidden?'none':'';
  about.textContent=B.on?'':'Make shelves like Chill, Workout or Dinner and swipe between them. Your shelf now stays as it is and becomes the main one.';about.hidden=B.on;
  del.textContent='Remove shelf';delete del.dataset.sure;
  list.replaceChildren(...names().map(n=>{
    const l=recordsOf(n),i=mk('i'),b=mk('button',{onclick:()=>{open(null);show(n)}},i,mk('span',{},mk('b',{textContent:shown(n)}),mk('small',{textContent:n!==B.now&&!B.stash[n]?.shelf?'Not opened here yet':l.length+(l.length===1?' record':' records')})));
    l.slice(0,3).forEach(a=>{const m=new Image();m.alt='';m.src=a.img||BLANK;i.append(m)});b.setAttribute('aria-pressed',n===B.now);return b}));
}
let moving=false;
async function show(n,dir,fresh,hand){
  if(moving||n===B.now||(n&&!B.list.includes(n))) return false;
  moving=true;dir||=names().indexOf(n)>names().indexOf(B.now)?1:-1;
  document.querySelectorAll('.flip.on').forEach(f=>f.classList.remove('on'));window.dropUndo?.();window.touched=Date.now();
  const recs=$('recs'),H=innerHeight,y=hand?.y||0,slide=(a,b,oa,ob,ms,ease)=>calm?null:recs.animate([{transform:`translateY(${a}px)`,opacity:oa},{transform:`translateY(${b}px)`,opacity:ob}],{duration:ms,easing:ease,fill:'both'});
  /* a swipe leaves at the speed of the finger; a tap in the list eases away */
  const end=-dir*H*.6,ms=hand?Math.max(110,Math.min(240,Math.abs(end-y)/Math.max(1.4,hand.v))):220;
  const out=slide(y,end,hand?+recs.style.opacity||1:1,0,ms,hand?'cubic-bezier(.25,.6,.6,1)':'cubic-bezier(.5,0,.9,.4)');pull(0);
  await Promise.all([sleep(calm?0:ms),Promise.race([book.idle().catch(()=>{}),sleep(600)])]);
  B.stash[B.now]={shelf,base:get('shelfBase',null),at:target};
  const t=B.stash[n]||{shelf:fresh||[],base:fresh?[]:null};
  B.now=n;keep();
  const job=book.swap(label(n),t.shelf||[],t.base??null);
  if(shelf.length&&t.at){target=pos=Math.min(t.at,shelf.length-1);kick()}
  $('empty').textContent=shelf.length?'':fresh?'This shelf is empty. Add albums from the ••• menu.':'Getting this shelf';
  paint();out?.cancel();slide(dir*H*.45,0,0,1,400,hand?'cubic-bezier(.2,1.12,.35,1)':'cubic-bezier(.2,.85,.25,1)')?.finished.then(a=>a.cancel()).catch(()=>{});
  moving=false;
  job.finally(()=>{if(B.now===n){$('empty').textContent='This shelf is empty. Add albums from the ••• menu.';if(sh.classList.contains('open'))paint()}});
  return true;
}
const clean=s=>s.replace(/\s+/g,' ').trim().slice(0,24),taken=(n,but)=>[HOME,...B.list].some(x=>x!==but&&x.toLowerCase()===n.toLowerCase());
form.onsubmit=e=>{e.preventDefault();const n=clean(name.value);if(!n)return;if(taken(n)){say('You already have a shelf called '+n);return}
  name.value='';name.blur();
  choose({title:'Records for '+n,hint:'They stay on your other shelves too. You can change this later.',chosen:[],verb:k=>k?'Make shelf with '+k+(k===1?' record':' records'):'Make an empty shelf',done:async l=>{
    B.list.push(n);B.stash[n]={shelf:l.map(a=>({...a})),base:[]};keep();await show(n,1);say(n+' is ready');
  }})};
edit.onclick=()=>choose({title:'Records on '+B.now,hint:'Tap to put a record on or take it off.',chosen:shelf.map(a=>a.id),verb:k=>'Save '+k+(k===1?' record':' records'),done:l=>{
  const want=new Set(l.map(a=>a.id)),had=new Set(shelf.map(a=>a.id)),stay=shelf[target]?.id;shelf=[...shelf.filter(a=>want.has(a.id)),...l.filter(a=>!had.has(a.id)).map(a=>({...a}))];
  set('shelf',shelf);target=pos=Math.max(0,shelf.findIndex(a=>a.id===stay));draw();paint();
}});
let renaming=false;
ren.onclick=()=>{
  if(renaming) return;renaming=true;const i=mk('input',{value:B.now,maxLength:24}),ok=mk('button',{textContent:'Save'}),f=mk('form',{},i,ok);i.setAttribute('aria-label','New name');two.replaceWith(f);i.focus();i.select();
  const back=()=>{renaming=false;f.replaceWith(two);paint()};
  f.onsubmit=async e=>{e.preventDefault();const old=B.now,n=clean(i.value);if(!n||n===old){back();return}if(taken(n,old)){say('You already have a shelf called '+n);return}
    ok.disabled=true;try{await book.rename(label(n));B.list[B.list.indexOf(old)]=n;delete B.stash[old];B.now=n;gone_.add(old);keep()}catch(x){say(x.message)}back()};
};
del.onclick=run(async()=>{
  if(!del.dataset.sure){del.dataset.sure=1;del.textContent='Tap again to remove';setTimeout(()=>{if(del.dataset.sure){delete del.dataset.sure;del.textContent='Remove shelf'}},4000);return}
  const n=B.now;del.disabled=true;
  /* its playlist is only renamed, so the records can still be found in Spotify */
  try{await book.rename('My albums old shelf: '+n)}finally{del.disabled=false}
  gone_.add(n);open(null);await show('',-1);B.list=B.list.filter(x=>x!==n);delete B.stash[n];keep();paint();say(n+' is off the page. Spotify keeps it as "My albums old shelf: '+n+'"');
});
/* shelves made, renamed or removed on another device */
const gone_=new Set();
async function found(l,whole){
  let change=false;for(const g of gone_)if(!l.includes(g))gone_.delete(g);
  for(const n of new Set(l))if(n&&!gone_.has(n)){if(!B.list.includes(n)){B.list.push(n);change=true}(B.seen||={})[n]=1}
  if(whole)for(const n of B.list.slice())if(B.seen?.[n]&&!l.includes(n)){
    if(moving) return;
    if(n===B.now)await show('',-1);
    B.list=B.list.filter(x=>x!==n);delete B.stash[n];delete B.seen[n];change=true;
  }
  if(change||l.length){keep();if(change)paint()}
}
window.shelves={on:()=>B.on,all,found,show,names,now:()=>B.now};

/* swipe up or down on the shelf: the records stay under the finger, then finish at the speed it let go */
let from=null;
const pull=(y,o)=>{const s=$('recs').style;s.transform=y?`translateY(${y}px)`:'';s.opacity=y?o:''};
stage.addEventListener('pointerdown',e=>{
  if(from?.on) return;
  from=!B.on||moving||e.button||e.target.closest('.back,button')||document.querySelector('.flip.on')||(body.dataset.ledge==='table'&&e.target.closest('.front-most'))?null:{id:e.pointerId,x:e.clientX,y:e.clientY,on:false,at:0,track:[[e.timeStamp,e.clientY]]};
},true);
stage.addEventListener('pointermove',e=>{
  const f=from;if(!f||e.pointerId!==f.id) return;
  const dx=e.clientX-f.x,dy=e.clientY-f.y;
  if(!f.on){
    if(Math.abs(dx)>=8&&Math.abs(dx)*1.2>Math.abs(dy)){from=null;return}
    if(Math.abs(dy)<9) return;
    /* count from the edge of the dead zone: no jump, and a flick seen in one update still counts */
    f.on=true;f.y+=Math.sign(dy)*9;clearTimeout(hold);if(drag){drag.moved=99;drag.live=true;if(drag.track)drag.track.length=0}
    $('recs').getAnimations().forEach(a=>a.cancel());
  }
  e.stopImmediatePropagation();
  const y=e.clientY-f.y;f.at=names().length>1?y:Math.sign(y)*60*(1-1/(Math.abs(y)/180+1));
  pull(f.at,Math.max(.25,1-Math.abs(f.at)/(innerHeight*.75)));
  f.track.push([e.timeStamp,e.clientY]);if(f.track.length>10)f.track.shift();
},true);
function letGo(e){
  const f=from;if(!f||e.pointerId!==f.id) return;
  from=null;if(!f.on) return;
  if(drag){drag.v=0;if(drag.track)drag.track.length=0}
  const t=f.track.filter(s=>e.timeStamp-s[0]<100),v=t.length>1?(t.at(-1)[1]-t[0][1])/Math.max(8,t.at(-1)[0]-t[0][0]):0,far=Math.abs(f.at)>innerHeight*.15,quick=Math.abs(v)>.4&&v*f.at>0;
  if(e.type==='pointerup'&&names().length>1&&(quick||(far&&v*f.at>-.05*Math.abs(f.at)))){
    const l=names(),d=f.at<0?1:-1,i=l.indexOf(B.now);show(l[(i+d+l.length)%l.length],d,null,{y:f.at,v:Math.abs(v)});return;
  }
  const o=+$('recs').style.opacity||1,y=f.at;pull(0);
  $('recs').animate([{transform:`translateY(${y}px)`,opacity:o},{transform:'translateY(0)',opacity:1}],{duration:calm?1:280,easing:'cubic-bezier(.2,1.2,.4,1)'});
}
stage.addEventListener('pointerup',letGo,true);stage.addEventListener('pointercancel',letGo,true);
/* another tab moved to a different shelf: follow it, so the two never mix */
addEventListener('storage',e=>{if(e.key!=='shelves')return;let n;try{n=JSON.parse(e.newValue)}catch{return}if(n&&((n.now||'')!==B.now||n.on!==B.on))location.reload()});
if(!B.on)B.now='';
paint();

/* ---------- dinner party ---------- */
const TALKY=/\b(intro|outro|interlude|skit|commentary|spoken|voicemail)\b/i;
const mix=l=>{for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
async function party(albums){
  const on=await pickDevice();if(!on) return;
  say('Mixing your party');
  const crates=[],todo=albums.slice();
  await Promise.all([1,2,3].map(async()=>{for(let a;a=todo.shift();)try{const l=(await tracksOf(a.id)).filter(t=>t.duration_ms>75e3&&!TALKY.test(t.name));if(l.length)crates.push({by:a.by,l:mix(l.map(t=>t.uri))})}catch(e){if(/offline|sign/i.test(e.message))throw e}}));
  if(!crates.length) throw Error('Those records could not load. Try again in a moment.');
  /* never the same record twice in a row, and keep the artists apart where possible */
  const out=[];let before=null;
  while(out.length<100){
    const left=crates.filter(c=>c.l.length);if(!left.length) break;
    let from_=left.filter(c=>c!==before&&c.by!==before?.by);if(!from_.length)from_=left.filter(c=>c!==before);if(!from_.length)from_=left;
    let r=Math.random()*from_.reduce((s,c)=>s+c.l.length,0),c=from_[0];for(const x of from_){r-=x.l.length;if(r<=0){c=x;break}}
    /* when one record holds half of what is left, it has to go now or it would pile up at the end */
    const total=Math.min(100-out.length,left.reduce((s,x)=>s+x.l.length,0)),big=left.reduce((m,x)=>x.l.length>m.l.length?x:m);if(big!==before&&big.l.length*2>=total)c=big;
    out.push(c.l.pop());before=c;
  }
  window.shelfRadio?.stop();window.touched=0;
  await api('/me/player/play?device_id='+on.id,{method:'PUT',body:JSON.stringify({uris:out})});
  say('The party is on: '+out.length+' songs from '+crates.length+(crates.length===1?' record':' records'));setTimeout(()=>window.pollNow?.(),700);
}
const openParty=()=>{const last=new Set(get('party',[]));choose({title:'Dinner party',hint:'Pick the records for tonight. Their songs get mixed so no record plays twice in a row.',chosen:all().filter(a=>last.has(a.id)).map(a=>a.id),least:2,verb:k=>k<2?'Pick at least 2 records':'Start the party with '+k+' records',done:l=>{set('party',l.map(a=>a.id));run(()=>party(l))()}})};
const item=(t,f)=>head.insertBefore(mk('button',{textContent:t,onclick:()=>{head.hidden=true;f()}}),$('look'));
item('Dinner party',()=>all().length>1?openParty():say('Add a few albums first'));
item('Find on my shelf',()=>window.findShelf());
item('Shelves',()=>{paint();open(sh)});
})();
