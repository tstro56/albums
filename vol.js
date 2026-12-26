/* Volume on phones and tablets: a speaker button that opens a tall slider. Computers keep the small slider. */
(()=>{
const ui=window.shelfUI;if(!ui||KIND==='Computer') return;
const {mk,icon}=ui,body=document.body,vol=$('vol'),css=document.createElement('style');
css.textContent=`
.sleek #vol{display:none}#vb svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#vb{touch-action:none}#vb.off{opacity:.45}#vb[aria-expanded=true]{background:#ffffff24}
#vp{position:fixed;z-index:8;width:76px;padding:12px 10px 10px;border-radius:26px;background:var(--card);color:var(--ink);border:1px solid var(--line);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);box-shadow:0 18px 50px #0009;text-align:center;visibility:hidden;opacity:0;scale:.86;transform-origin:50% 100%;transition:scale .26s cubic-bezier(.2,1.3,.4,1),opacity .16s,visibility .26s;-webkit-user-select:none;user-select:none;touch-action:none}
#vp.open{visibility:visible;opacity:1;scale:1}
#vp b{display:block;font-size:1.05rem;font-variant-numeric:tabular-nums;margin-bottom:9px}
#vt{position:relative;height:var(--vh,180px);border-radius:18px;overflow:hidden;background:#7f7f7f47;touch-action:none;outline-offset:3px}
#vt i{position:absolute;inset:0;background:var(--acc);transform-origin:50% 100%;transform:scaleY(var(--v,0));transition:transform .18s ease-out}#vt.drag i{transition:none}
@media(prefers-reduced-motion:reduce){#vp,#vt i{transition-duration:1ms}}
@media(max-width:360px){.sleek #bar #ctl{gap:0}.sleek #bar #ctl button:not(#pp){width:36px}.sleek #ctl>span{width:74px}}`;
document.head.append(css);
const HORN='M4 9.500h3.500L12 5.500v13L7.500 14.500H4z',WAVES=['M16 9.500l5 5M21 9.500l-5 5','M15.500 9.500a3.500 3.500 0 0 1 0 5','M15.500 9.500a3.500 3.500 0 0 1 0 5M18 7a7 7 0 0 1 0 10'];
const num=mk('b'),track=mk('div',{id:'vt',tabIndex:0},mk('i')),pop=mk('div',{id:'vp'},num,track),b=mk('button',{id:'vb'});
track.setAttribute('role','slider');track.setAttribute('aria-label','Volume');track.setAttribute('aria-orientation','vertical');track.setAttribute('aria-valuemin',0);track.setAttribute('aria-valuemax',100);
b.setAttribute('aria-label','Volume');b.setAttribute('aria-expanded',false);vol.before(b);body.append(pop);
let v=0,shown='',d=null,sentAt=0,late=0,idle=0,held=0;
const isOpen=()=>pop.classList.contains('open');
function paint(){
  const n=Math.round(v),wave=n<1?0:n<50?1:2,off=!!window.nowSt?.device&&vol.disabled,k=[n,off].join();
  if(k===shown) return;shown=k;
  num.textContent=n;pop.style.setProperty('--v',n/100);track.setAttribute('aria-valuenow',n);
  b.innerHTML=icon(HORN+(off?WAVES[1]:WAVES[wave]));b.classList.toggle('off',off);
}
function send(last){
  clearTimeout(late);
  const wait=sentAt+350-Date.now();
  if(!last&&wait>0){late=setTimeout(send,wait);return}
  sentAt=Date.now();vol.value=Math.round(v);vol.dispatchEvent(new Event('change',{bubbles:true}));
}
const to=(n,last)=>{const was=Math.round(v);v=Math.max(0,Math.min(100,n));paint();if(Math.round(v)!==was||last)send(last)};
const rest=()=>{clearTimeout(idle);idle=setTimeout(()=>d?rest():close(),3500)};
function close(){clearTimeout(idle);pop.classList.remove('open');b.setAttribute('aria-expanded',false)}
function show(){
  if(vol.disabled){
    const n=window.nowSt?.device?.name;
    say(n?'Spotify does not let this page change the volume on '+n+'. Use the volume buttons on it.':'Play something first, then set the volume.');return false;
  }
  v=+vol.value;paint();
  const r=b.getBoundingClientRect(),room=r.top-24-62;
  pop.style.setProperty('--vh',Math.max(96,Math.min(body.classList.contains('pad')?230:190,room))+'px');
  pop.style.left=Math.max(8,Math.min(innerWidth-84,r.left+r.width/2-38))+'px';pop.style.bottom=innerHeight-r.top+10+'px';
  pop.classList.add('open');b.setAttribute('aria-expanded',true);rest();return true;
}
/* The slider moves by as much as the finger does, so touching it never makes a sudden jump. A tap goes to that spot. */
const grab=(e,el)=>{d={id:e.pointerId,y:e.clientY,v,on:false,el};try{el.setPointerCapture(e.pointerId)}catch{}};
track.addEventListener('pointerdown',e=>{if(e.button||d)return;grab(e,track);rest()});
b.addEventListener('pointerdown',e=>{if(e.button||d)return;v=+vol.value;grab(e,b)});
const move=e=>{
  if(!d||e.pointerId!==d.id) return;
  const y=d.y-e.clientY;
  if(!d.on){
    if(Math.abs(y)<6) return;
    if(d.el===b&&!isOpen()&&!show()){held=Date.now();d=null;return}
    d.on=true;d.y-=Math.sign(y)*6;track.classList.add('drag');
  }
  to(d.v+(d.y-e.clientY)/track.offsetHeight*100);rest();
};
const up=e=>{
  const p=d;if(!p||e.pointerId!==p.id) return;
  d=null;track.classList.remove('drag');
  if(p.on){to(v,true);held=Date.now();rest();return}
  if(p.el===track&&e.type==='pointerup'){const r=track.getBoundingClientRect();to((r.bottom-e.clientY)/r.height*100,true);rest()}
};
for(const el of [track,b]){el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
b.addEventListener('click',()=>{if(Date.now()-held<400) return;isOpen()?close():show()});
track.addEventListener('keydown',e=>{const k={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5}[e.key];if(k){e.preventDefault();e.stopPropagation();to(v+k,true);rest()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen())close()});
addEventListener('pointerdown',e=>{if(isOpen()&&!pop.contains(e.target)&&!b.contains(e.target))close()},true);
addEventListener('resize',close);
setInterval(()=>{
  if(!d&&Date.now()-sentAt>400)v=+vol.value;paint();
  if(isOpen()&&(vol.disabled||body.classList.contains('listen')||!b.getClientRects().length))close();
},400);
paint();
})();
