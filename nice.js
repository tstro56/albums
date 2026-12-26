/* The playing song in the track list, undo after removing, a roomier tablet player, panels that leave the player free, PC shortcuts */
(()=>{
const app=$('app'),bar=$('bar'),body=document.body,css=document.createElement('style');
if(KIND==='Tablet') body.classList.add('pad');
css.textContent=`.back .t.on{font-weight:700}
.back .t.now small:first-child{font-size:0;opacity:1;display:flex;align-items:flex-end;gap:2px;height:13px;align-self:center}
.back .t.now small:first-child::before,.back .t.now small:first-child::after,.back .t.now small:first-child i{content:"";width:3px;height:100%;border-radius:2px;background:currentColor;transform-origin:bottom;animation:eq .9s ease-in-out infinite alternate}
.back .t.now small:first-child::before{animation-duration:.7s}.back .t.now small:first-child::after{animation-duration:1.1s}
.back .t.now.resting small:first-child *,.back .t.now.resting small:first-child::before,.back .t.now.resting small:first-child::after{animation:none;transform:scaleY(.45)}
@keyframes eq{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
#undo{position:fixed;z-index:6;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;max-width:min(440px,calc(100vw - 24px));padding:7px 7px 7px 18px;border-radius:99px;background:#17110eF2;color:#fff8ee;border:1px solid #ffffff2e;box-shadow:0 14px 40px #000a}
#undo[hidden]{display:none}#undo span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#undo button{flex:none;min-height:42px;padding:0 20px;border:0;border-radius:99px;background:#fff8ee;color:#17110e;font-weight:700}
.sleek #dev,.sleek #ref{display:none}.sleek #stage:focus-visible{outline:none}.sheet label input{flex:none}
@media(min-width:701px) and (min-height:501px){
.pad.sleek #bar:not(.min){width:min(664px,calc(100vw - 24px));padding:14px 20px 12px}.pad.sleek #bar:not(.min):not(.air){padding-top:30px}
.pad.sleek #bar:not(.min) #art{width:66px;height:66px}
.pad.sleek #bar:not(.min) #now b{font-size:1.2rem}.pad.sleek #bar:not(.min) #now span{font-size:.95rem;opacity:.8}
.pad.sleek #bar:not(.min) #times small{font-size:.86rem;opacity:.8}
.pad.sleek #bar:not(.min) button:not(#pp):not(#dv):not(#rb button):not(#dj button){width:48px;height:48px}.pad.sleek #bar:not(.min) #pp{width:62px;height:62px}
.pad.sleek #bar:not(.min) button:not(#rb button) svg{width:23px;height:23px}
.pad.sleek #ctl>span{width:212px}.pad.sleek #dv span{font-size:.94rem}
.pad.sleek:not(.listen) #app:not(.mini) #stage{bottom:196px}.pad.sleek:not(.listen) #app:not(.mini) #guest{top:calc(50% - 98px)}
.pad.sleek:not(.listen):has(#bar.air:not(.min)) #app #stage{bottom:228px}.pad.sleek:not(.listen):has(#bar.air:not(.min)) #app #guest{top:calc(50% - 114px)}
.pad.sleek #recs:has(.flip.on){translate:var(--sx) calc(var(--sy) - 20px)}
.pad.sleek #guest footer{top:calc(100% + 20px)}
.pad.sleek #bar.min{width:min(460px,94vw)}.pad.sleek #bar.min #now b{font-size:1.1rem}
}
@media(min-width:1080px) and (min-height:501px){.sleek #bar{transition:opacity .6s,translate .45s cubic-bezier(.2,1.05,.4,1)}.sleek.paneled:not(.listen) #bar{translate:-182px 0}}
@media(min-width:701px) and (max-width:1079px) and (min-height:501px){.sleek .sheet{bottom:calc(var(--barh,190px) + 34px)}}
#keys .ks{display:grid;grid-template-columns:auto 1fr;gap:11px 16px;align-items:center;margin-top:16px}#keys kbd{justify-self:start;font:600 .86rem/1 Inter,system-ui,sans-serif;padding:7px 10px;border-radius:8px;background:#7f7f7f33;border:1px solid var(--line);white-space:nowrap}
@media(prefers-reduced-motion:reduce){.back .t.now small:first-child *,.back .t.now small:first-child::before,.back .t.now small:first-child::after{animation:none!important}}`;
document.head.append(css);

/* ---------- the song that is playing ---------- */
let wasOpen=null;
function markSong(){
  const rec=$('recs').children[target],back=rec?.querySelector('.back:not(.lyr)'),open=!!rec?.querySelector('.flip.on');
  if(!open||!back){wasOpen=null;return}
  const t=window.nowSt?.item,here=t&&t.album?.id===shelf[target]?.id,rows=[...back.querySelectorAll('.t')];
  if(!rows.length||Date.now()-(window.songTap||0)<3500) return;
  const hit=here?rows.find(r=>r.dataset.uri===t.uri)||rows.find(r=>r.children[1].textContent===t.name):null;
  rows.forEach(r=>{
    const on=r===hit,n=r.children[0];
    if(r.classList.contains('now')!==on){r.classList.toggle('now',on);if(on)n.append(document.createElement('i'));else n.querySelector('i')?.remove()}
    r.classList.toggle('on',on);r.classList.toggle('resting',on&&!window.nowSt.is_playing);
    if(on)r.setAttribute('aria-current','true');else r.removeAttribute('aria-current');
  });
  /* when the sleeve is turned over, bring that song into view once */
  if(wasOpen!==back){
    wasOpen=back;
    if(hit){const foot=back.querySelector('.foot'),top=(hit.closest('.tr')||hit),y=top.offsetTop-back.scrollTop,room=back.clientHeight-(foot?.offsetHeight||0);
      if(y<0||y+top.offsetHeight>room)back.scrollTo({top:top.offsetTop-room*.45,behavior:'smooth'})}
  }
}
setInterval(()=>{if(!app.hidden&&!document.hidden)markSong()},350);

/* ---------- undo ---------- */
const bin=document.createElement('div'),what=document.createElement('span'),undo=document.createElement('button');
bin.id='undo';bin.hidden=true;bin.setAttribute('role','status');undo.textContent='Undo';bin.append(what,undo);app.append(bin);
let gone=[],binT=0;
let back=null;
const shut=()=>{clearTimeout(binT);bin.hidden=true;gone=[];back=null;if(bin.parentElement!==app)app.append(bin)};
function seat(){
  const b=bar.getBoundingClientRect(),rb=$('rb'),r=rb?.offsetWidth?rb.getBoundingClientRect().top:b.top;
  bin.style.maxWidth=Math.min(440,Math.max(240,b.width||440))+'px';bin.style.bottom=innerHeight-Math.min(b.top,r)+12+'px';bin.style.left=(b.width?b.left+b.width/2:innerWidth/2)+'px';
}
/* undo for anything else, such as moving an album */
window.offerBack=(text,f)=>{
  shut();back=f;what.textContent=text;const g=$('grid');if(g?.open)g.append(bin);
  bin.hidden=false;seat();clearTimeout(binT);binT=setTimeout(shut,10000);
};
$('grid')?.addEventListener('close',()=>{if(bin.parentElement!==app){app.append(bin);if(!bin.hidden)seat()}});
window.offerUndo=(a,at)=>{
  if(back)shut();
  gone.push([a,at]);what.textContent=gone.length>1?'Removed '+gone.length+' albums':'Removed '+a.name;
  bin.hidden=false;seat();clearTimeout(binT);binT=setTimeout(shut,10000);
};
undo.onclick=()=>{
  if(back){const f=back;shut();f();return}
  const l=gone.slice().reverse();shut();let to=null;
  l.forEach(([a,at])=>{if(!shelf.some(x=>x.id===a.id)){shelf.splice(Math.min(at,shelf.length),0,a);to=a.id}});
  if(!to) return;
  set('shelf',shelf);target=shelf.findIndex(x=>x.id===to);window.touched=Date.now();draw();go(target);say('It is back on your shelf');
};
window.dropUndo=shut;
addEventListener('resize',()=>{if(!bin.hidden)seat()});

/* ---------- room for the player under a panel ---------- */
new ResizeObserver(()=>{if(bar.offsetHeight)body.style.setProperty('--barh',bar.offsetHeight+'px');if(!bin.hidden)seat()}).observe(bar);

/* ---------- PC keyboard ---------- */
if(KIND!=='Computer') return;
const press=id=>{const b=$(id);if(b&&!b.disabled)b.click()},titled=t=>document.querySelector('.top[title="'+t+'"]')?.click();
const louder=d=>{const v=$('vol');if(v.disabled||!window.nowSt?.device)return;v.value=Math.max(0,Math.min(100,+v.value+d));v.dispatchEvent(new Event('change'));say('Volume '+v.value+'%')};
const shelfKey=k=>stage.dispatchEvent(new KeyboardEvent('keydown',{key:k}));
const DO={' ':()=>press('pp'),'/':()=>{window.shelfUI?.open(null);$('open').click();setTimeout(()=>$('q').select(),30)},l:()=>press('mic'),q:()=>press('qb'),d:()=>titled('Display mode'),f:()=>{window.shelfUI?.open(null);window.findShelf?.()},ArrowUp:()=>louder(5),ArrowDown:()=>louder(-5)};
let keys=null;
if(window.shelfUI){
  const {mk,sheet,open}=shelfUI,[s,b]=sheet('keys','Keyboard shortcuts'),g=mk('div',{className:'ks'});keys=()=>open(s);
  [['Space','Play or pause'],['← →','Flip through your shelf'],['Shift + ← →','Skip a song back or forward'],['↑ ↓','Volume'],['Enter','Turn the album over'],['L','Lyrics'],['Q','Up next'],['F','Find on your shelf'],['/','Search and add albums'],['D','Display mode'],['Esc','Close'],['?','Show this list']].forEach(([k,t])=>g.append(mk('kbd',{textContent:k}),mk('span',{textContent:t})));
  b.append(g);const m=mk('button',{textContent:'Keyboard shortcuts',onclick:()=>{document.querySelector('header').hidden=true;keys()}});document.querySelector('header').insertBefore(m,$('look'));
}
addEventListener('keydown',e=>{
  if(app.hidden||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||document.querySelector('dialog[open]')||body.classList.contains('story')) return;
  const t=e.target,field=t.closest?.('input,select,textarea,[contenteditable]');
  if(field&&!(field.type==='range'&&!field.matches(':focus-visible'))) return;
  const k=e.key.length===1?e.key.toLowerCase():e.key,btn=t.closest?.('button,a,[role=button]');
  /* a button reached with Tab keeps Space and Enter; one that was only clicked does not */
  if((k===' '||k==='Enter')&&btn){if(btn.matches(':focus-visible')&&!btn.dataset.clicked)return;btn.blur()}
  let f=null;
  if(e.shiftKey&&(k==='ArrowRight'||k==='ArrowLeft')) f=()=>press(k==='ArrowRight'?'next':'prev');
  else if(k==='?') f=keys;
  else if(e.shiftKey) return;
  else if(DO[k]) f=DO[k];
  else if((k==='ArrowLeft'||k==='ArrowRight'||k==='Enter')&&!body.classList.contains('listen')){if(stage.contains(t)&&!btn)return;f=()=>shelfKey(k)}
  if(!f) return;
  if(e.repeat&&!/^Arrow/.test(k)){e.preventDefault();return}
  e.preventDefault();e.stopPropagation();f();
},true);
/* remember which buttons were clicked with the mouse, since a key press afterwards makes them look focused by Tab */
addEventListener('pointerdown',e=>{const b=e.target.closest?.('button,a,[role=button]');if(b)b.dataset.clicked='1'},true);
addEventListener('focusin',e=>{if(e.target.dataset&&e.target.matches(':focus-visible'))delete e.target.dataset.clicked},true);
})();
