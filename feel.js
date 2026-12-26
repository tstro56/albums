/* The small things that make a page feel like an app: presses, edges, the notch, long names, and panels you can push away */
(()=>{
const body=document.body,app=$('app'),ui=window.shelfUI,css=document.createElement('style');
css.textContent=`
html,body{-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
.sheet,.back,#grid,#pick .g,header,#dlg,#guest .lyr{overscroll-behavior:contain}
button,a,label,select,[role=button],.sheet .hd,.tr,#cap,#now{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
/* the button answers when the finger lands, not when it leaves */
@media(hover:none),(pointer:coarse){
button{transition:scale .14s ease-out}
button:active:not(#pp):not(.t),.al button:active img{scale:.95}.back .t:active{background:#7f7f7f2e}#bar button:active{opacity:1;background:#ffffff24}
.tr .q,.sheet .hd button,#undo button,.back .acts button,.back .foot button{position:relative}
.tr .q::after,.sheet .hd button::after,#undo button::after,.back .acts button::after,.back .foot button::after,#pill::after{content:"";position:absolute;inset:-7px -3px}
}
#pill{position:relative}
/* clear of the notch and the home bar */
.sheet{padding-bottom:calc(18px + env(safe-area-inset-bottom))}
#grid{padding:max(22px,calc(10px + env(safe-area-inset-top))) max(22px,env(safe-area-inset-right)) max(22px,env(safe-area-inset-bottom)) max(22px,env(safe-area-inset-left))}
@media(max-width:700px),(max-height:500px){#pick .hd2{padding-top:max(20px,calc(8px + env(safe-area-inset-top)))}#pick .hd2,#pick .g,#pick .ft{padding-left:max(18px,env(safe-area-inset-left));padding-right:max(18px,env(safe-area-inset-right))}}
/* long names */
#grid .al b,#grid .al small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}
.back:not(.lyr) .t>:nth-child(2){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;align-self:start}
#title,.back h2{overflow-wrap:anywhere}
/* very large text keeps the songs in view */
.bigtext.sleek .back:not(.lyr) h2{font-size:min(1.3rem,8cqw,30px)}.bigtext.sleek .back>p:not(.txt){font-size:min(.8rem,15px)}.bigtext.sleek .back .acts button,.bigtext.sleek .back .foot button{font-size:min(.88rem,17px)}.bigtext.sleek #bar #now b{font-size:min(1.08rem,24px)}.bigtext.sleek #bar #now span{font-size:min(.88rem,19px)}
.bigtext.sleek .back .acts,.bigtext.sleek .back .foot{flex-wrap:wrap}
@media(max-width:360px){.sleek .back .acts,.sleek .back .foot{flex-wrap:wrap}.sleek .back .acts button,.sleek .back .foot button{padding:5px 9px;font-size:.76rem}}
@media(min-width:1080px){.paneled #msg{left:calc(50% - 182px)}}
/* phone on its side */
@media(orientation:landscape) and (max-height:500px){
.sleek .back>p:not(.txt){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.manyshelves.sleek #cap #pill{position:absolute;right:0;top:0;margin:0!important;max-width:42%;min-height:30px!important}.manyshelves.sleek #cap #title{padding-right:44%}
#pick .hd2{padding-top:12px;padding-bottom:8px;display:flex;gap:14px;align-items:center}#pick .hd2 p{display:none}#pick .hd2 h2{font-size:1.15rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:38%}#pick .hd2 .ln2{flex:1}#pick .ft{padding-top:8px;padding-bottom:max(8px,env(safe-area-inset-bottom))}#pick .ft .main,#pick .ft button{min-height:42px}
}
/* side panels move with a sideways finger; up and down still scrolls them */
.sheet{touch-action:pan-y}@media(max-width:700px) and (orientation:portrait){.sheet .hd{touch-action:none}}
.sheet input[type=range]{touch-action:none}`;
document.head.append(css);
/* the reader has made text much larger in their phone or browser settings */
const big=()=>body.classList.toggle('bigtext',parseFloat(getComputedStyle(document.documentElement).fontSize)>21);big();addEventListener('resize',big);setInterval(big,2000);

/* ---------- push a panel away, the way it came in ---------- */
if(ui){
  let g=null,mute=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const down=()=>innerWidth<=700&&innerHeight>innerWidth;
  addEventListener('pointerdown',e=>{
    const el=e.target.closest?.('.sheet.open');
    if(!el||g||e.pointerType==='mouse'||e.target.closest('input,select,textarea')) return;
    const y=down();if(y&&!e.target.closest('.hd')) return;
    g={el,id:e.pointerId,y,x0:e.clientX,y0:e.clientY,on:false,at:0,track:[[e.timeStamp,y?e.clientY:e.clientX]]};
  },true);
  addEventListener('pointermove',e=>{
    if(!g||e.pointerId!==g.id) return;
    const dx=e.clientX-g.x0,dy=e.clientY-g.y0,along=g.y?dy:dx,cross=g.y?dx:dy;
    if(!g.on){
      if(Math.abs(cross)>8&&Math.abs(cross)>=Math.abs(along)){g=null;return}
      if(Math.abs(along)<8) return;
      g.on=true;const s=Math.sign(along)*8;if(g.y)g.y0+=s;else g.x0+=s;g.el.style.transition='none';try{g.el.setPointerCapture(g.id)}catch{}
    }
    const far=g.y?e.clientY-g.y0:e.clientX-g.x0;g.at=far>0?far:-24*(1-1/(-far/90+1));
    g.el.style.translate=g.y?`0 ${g.at}px`:`${g.at}px 0`;
    g.track.push([e.timeStamp,g.y?e.clientY:e.clientX]);if(g.track.length>10)g.track.shift();
  },true);
  const end=e=>{
    const p=g;if(!p||e.pointerId!==p.id) return;
    g=null;if(!p.on) return;
    mute=Date.now()+350;
    const t=p.track.filter(s=>e.timeStamp-s[0]<100),v=t.length>1?(t.at(-1)[1]-t[0][1])/Math.max(8,t.at(-1)[0]-t[0][0]):0,size=p.y?p.el.offsetHeight:p.el.offsetWidth,away=e.type==='pointerup'&&(v>.45||(p.at>size*.4&&v>-.1));
    /* leaves at the finger's speed, or comes back quickly */
    const ms=calm?1:away?Math.max(120,Math.min(300,(size-p.at)/Math.max(1,v))):260;
    p.el.style.transition=`translate ${ms}ms ${away?'cubic-bezier(.2,.6,.4,1)':'cubic-bezier(.2,1.1,.4,1)'},visibility ${ms}ms`;
    if(away&&p.el.classList.contains('open'))ui.open(null);
    p.el.style.translate='';
    setTimeout(()=>{if(g?.el!==p.el)p.el.style.transition=''},ms+30);
  };
  addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);
  /* the finger may end on a button; that was a push, not a press */
  addEventListener('click',e=>{if(Date.now()<mute&&e.target.closest?.('.sheet')){e.stopImmediatePropagation();e.preventDefault()}},true);
}

/* ---------- the browser's own bar takes the page's color ---------- */
const bar=document.querySelector('meta[name=theme-color]');let was='';
setInterval(()=>{
  if(document.hidden) return;
  const c=body.classList.contains('sleek')?(v=>v[0]==='#'?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):(v.match(/[\d.]+/g)||[]).slice(0,3).map(Number))(getComputedStyle(body).getPropertyValue('--card').trim()):[];
  const to=c.length===3?'rgb('+c.map(Math.round).join(',')+')':'#0d0a09';
  if(to!==was){was=to;bar.content=to}
},1000);
})();
