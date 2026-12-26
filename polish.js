/* Design pass: quieter radio button, one bar for the top buttons, tidier player, sleeve, lyrics and panels, and four looks that can be switched off */
(()=>{
const ui=window.shelfUI;if(!ui) return;
const {mk,icon,lookB,sheet}=ui,body=document.body,app=$('app'),bar=$('bar'),head=document.querySelector('header'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.head.append(mk('style',{textContent:`
/* radio: see-through until it is on */
.sleek #bar #rb{background:var(--card);color:var(--ink);box-shadow:0 0 0 1px var(--line),0 8px 20px #0006;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
.sleek #bar #rb svg{color:var(--acc)}
/* top buttons in one bar */
#tb{position:fixed;z-index:5;top:calc(14px + env(safe-area-inset-top));right:12px;display:flex;align-items:center;padding:3px;border-radius:99px;background:var(--card);border:1px solid var(--line);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 8px 24px #0005,inset 0 1px #ffffff14;transition:opacity .6s}
.sleek #tb .top,.sleek #tb #more{position:static;margin:0!important;width:44px;height:42px;border:0;border-radius:99px;background:none;-webkit-backdrop-filter:none;backdrop-filter:none;flex:none}
@media(hover:hover) and (pointer:fine){.sleek #tb button:hover{background:#7f7f7f33}}.sleek #tb button:active,.sleek #tb #more[aria-expanded=true]{background:#7f7f7f40}
.listen #tb,body.asleep #tb{opacity:0;pointer-events:none}
.sleek #cap{right:270px}
@media(max-width:700px){#tb{right:10px}.sleek #cap{right:204px}}
@media(max-width:360px){.sleek #tb .top,.sleek #tb #more{width:39px}.sleek #cap{right:182px}}
@media(orientation:landscape) and (max-height:500px){#tb{right:var(--edge)}}
/* player */
.sleek #bar #rnd{display:none}
/* the back of the sleeve */
.sleek .back .acts .ic2{margin-left:auto;display:inline-flex;align-items:center;justify-content:center;gap:6px}.sleek .back .acts .ic2+.ic2{margin-left:0}
.sleek .back .acts .ic2 svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.sleek .back .acts .mo svg{stroke-width:3.4}
.sleek .back .acts{gap:5px}.sleek .back .acts button{flex:none}@media(min-width:701px) and (min-height:501px){.sleek .back .acts button{padding:6px 10px;font-size:.84rem}.sleek .back .acts .mo{padding:6px 8px}}
.sleek .back .acts .mo[aria-expanded=true]{background:#8884}
.back .extra{display:none;gap:6px;flex-wrap:wrap;margin:0 0 6px;padding:0 0 8px;border-bottom:1px dotted}.back .extra.open{display:flex}
.sleek .back .extra button{padding:7px 12px;font-size:.84rem;white-space:nowrap}
.sleek .back:not(.lyr):not(.notes) .foot{position:static;background:none;padding:14px 0 12px}
@media(max-width:700px),(max-height:500px){.sleek .back .acts .ic2{min-width:34px;padding:5px 7px}.sleek .back .acts .ic2 b{display:none}.sleek .back:not(.lyr):not(.notes) .foot{display:none}.sleek .back .extra button{padding:6px 9px;font-size:.78rem}.sleek .back:not(.notes) .tr:last-of-type{margin-bottom:14px}}
@media(max-width:360px){.sleek .back .acts .ic2{min-width:29px;padding:5px 4px}}
/* lyrics */
.sleek .flip.on .back.lyr{padding:0 16px;background:var(--sleeve);font-size:1.22rem;line-height:1.3;scrollbar-width:none}
.back.lyr::before,.back.lyr::after{content:"";display:block;position:sticky;z-index:1;pointer-events:none;margin-left:-16px;margin-right:-16px}
.back.lyr::before{top:0;height:78px;margin-bottom:-78px;background:linear-gradient(var(--sleeve) 48%,color-mix(in srgb,var(--sleeve) 0%,transparent))}
.back.lyr::after{bottom:0;height:84px;margin-top:-84px;background:linear-gradient(color-mix(in srgb,var(--sleeve) 0%,transparent),var(--sleeve))}
.sleek .back.lyr .close{z-index:2;top:10px;margin:10px 0 0;background:var(--sleeve)}
.sleek .back.lyr h3{display:none}.sleek .back.lyr .close+h3+p{margin-top:64px;clear:both}
.sleek .back.lyr p{max-width:80%;margin:0 auto 18px;transform-origin:50% 50%;transition:opacity .35s,transform .35s cubic-bezier(.2,1,.4,1)}
.sleek .back.lyr p.on{transform:scale(1.24)}.sleek .back.lyr p.plain{max-width:none;font-size:1.1rem;line-height:1.5}.sleek .back.lyr p:last-of-type{margin-bottom:42cqh;margin-bottom:max(120px,20vh)}
@media(min-width:701px) and (min-height:501px){.sleek .flip.on .back.lyr{font-size:1.5rem}.sleek .back.lyr p{margin-bottom:22px}}
@media(orientation:landscape) and (max-height:500px){.sleek .flip.on .back.lyr{font-size:1.02rem}}
/* panels are as tall as what is in them */
.sheet{bottom:auto;max-height:calc(100dvh - 86px - env(safe-area-inset-top) - env(safe-area-inset-bottom))}
@media(min-width:701px) and (max-width:1079px) and (min-height:501px){.sleek .sheet{bottom:auto;max-height:calc(100dvh - 106px - var(--barh,190px) - env(safe-area-inset-top))}}
@media(max-width:700px){.sheet{bottom:8px;height:auto;max-height:62dvh}}
@media(orientation:landscape) and (max-height:500px){.sleek .sheet{bottom:auto;height:auto;max-height:calc(100dvh - 20px)}}
/* switches */
.sleek .sheet label{gap:16px;line-height:1.3}
.sleek .sheet label input[type=checkbox]{appearance:none;-webkit-appearance:none;position:relative;flex:none;width:52px;height:31px;margin:0;padding:0;border:0;border-radius:99px;background:#7f7f7f66;cursor:pointer;transition:background .22s}
.sleek .sheet label input[type=checkbox]::before{content:"";position:absolute;left:3px;top:3px;width:25px;height:25px;border-radius:50%;background:#fff;box-shadow:0 2px 5px #0006;transition:translate .24s cubic-bezier(.3,1.3,.5,1)}
.sleek .sheet label input[type=checkbox]:checked{background:var(--acc)}.sleek .sheet label input[type=checkbox]:checked::before{translate:21px 0}
.sleek .sheet label input[type=checkbox]:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
/* tabs in Change the look */
#lt{display:grid;grid-auto-flow:column;grid-auto-columns:auto;gap:2px;margin:14px 0 2px;padding:3px;border-radius:99px;background:#7f7f7f2b}
#lt button{border:0;background:none;padding:8px 9px;min-height:40px;font-size:.88rem;font-weight:600}#lt [aria-selected=true]{background:var(--acc);color:var(--on)}
.tab h3:first-child{margin-top:14px}
/* search and add */
.sleek #dlg{width:min(860px,100vw);height:min(720px,calc(100dvh - 32px));max-width:100vw;max-height:100dvh;padding:0;border-radius:26px;overflow:hidden}
.sleek #dlg[open]{display:flex;flex-direction:column}
#dlg .dh{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 22px 12px}#dlg .dh h2{margin:0;font-size:1.6rem;letter-spacing:-.02em}
#dlg .dq{position:relative;margin:0 22px 14px}#dlg .dq svg{position:absolute;left:17px;top:50%;translate:0 -50%;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;opacity:.7;pointer-events:none}
.sleek #dlg #q{display:block;width:100%;min-height:50px;padding:0 18px 0 48px;font-size:1.05rem;background:#7f7f7f24}
.sleek #dlg #results{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:6px 22px 20px;grid-template-columns:repeat(auto-fill,minmax(164px,1fr));gap:20px 16px;align-content:start}
#dlg #results img{display:block;aspect-ratio:1;border-radius:5px;box-shadow:0 10px 22px #0006;margin-bottom:8px}#dlg #results b,#dlg #results small{line-height:1.3}#dlg #results small{opacity:.75}#dlg #results>p{grid-column:1/-1}
#dlg #results button:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:5px}
#results:empty::after{content:"Type an album or an artist, then tap a cover to put it on your shelf.";grid-column:1/-1;max-width:30ch;margin:min(9vh,70px) auto;text-align:center;font-size:1.08rem;line-height:1.45;opacity:.75;text-wrap:balance}
#dlg .df{display:flex;flex-wrap:wrap;gap:8px;padding:12px 22px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}#dlg .df button{font-size:.9rem;min-height:42px}
.sleek #dlg #msg{position:absolute;left:50%;top:auto;bottom:calc(76px + env(safe-area-inset-bottom));z-index:3}
@media(max-width:700px){.sleek #dlg{width:100vw;height:100dvh;border:0;border-radius:0;margin:0}#dlg .dh{padding:calc(14px + env(safe-area-inset-top)) 16px 10px}#dlg .dq{margin:0 16px 12px}.sleek #dlg #results{padding:4px 16px 18px;grid-template-columns:1fr 1fr;gap:18px 14px}#dlg .df{padding-left:16px;padding-right:16px;gap:6px}#dlg .df button{flex:1 1 auto;padding:8px 7px;font-size:.76rem;white-space:nowrap}.sleek #dlg #msg{bottom:calc(76px + env(safe-area-inset-bottom))}}
@media(orientation:landscape) and (max-height:500px){.sleek #dlg{width:100vw;height:100dvh;border:0;border-radius:0}#dlg .dh{padding-top:10px;padding-bottom:6px}#dlg .dh h2{font-size:1.2rem}.sleek #dlg #q{min-height:42px}#dlg .dq{margin-bottom:8px}#dlg .df{padding-top:6px;padding-bottom:max(6px,env(safe-area-inset-bottom))}#dlg .df button{min-height:36px;padding:4px 12px}.sleek #dlg #results{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}}
/* dinner party names */
#pick .g{align-items:start}
#pick .g b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow-wrap:anywhere}
/* option: thick wood shelf. The records stand on its top, which shows behind them. */
.o-thick[data-ledge=wood] #plank{height:64px;margin-top:-13px;border-radius:0;box-shadow:0 4px 0 #160b05,0 40px 60px #000c;
background:linear-gradient(#0000 0 14px,#ffe9c9b8 15px 16px,#ffdcae42 17px 21px,#0000 34px,#00000059 58px,#000000a6 64px),linear-gradient(#0000008c 0,#00000026 11px,#0000 14px),radial-gradient(ellipse 25% 95px at 50% 15px,color-mix(in srgb,var(--acc) 62%,#0000),#0000),linear-gradient(#ffd9a84d,#ffd9a81f),url(https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?w=1600&q=75&auto=format) center/cover}
.o-thick[data-ledge=wood] #plank::after{height:150px;top:calc(100% + 4px)}
@media(max-width:700px),(max-height:500px){.o-thick.sleek[data-ledge=wood] #plank{height:48px;margin-top:-10px}}
/* option: shade behind the title */
.o-shade #cap::before{content:"";position:absolute;z-index:-1;left:-60px;top:-70px;width:min(760px,130vw);height:calc(100% + 170px);background:radial-gradient(ellipse 62% 62% at 26% 40%,#000000b8,#00000070 45%,#0000 100%);pointer-events:none}
[data-mood=airy].o-shade #cap::before{background:radial-gradient(ellipse 62% 62% at 26% 40%,#ffffffc9,#ffffff80 45%,#fff0 100%)}
@media(orientation:landscape) and (max-height:500px){.sleek.o-shade #cap::before{left:-24px;top:-60px;width:calc(100% + 48px);height:calc(100% + 110px);background:radial-gradient(closest-side,#00000085,#0000)}}
/* option: bigger record while the player is small */
@media(min-height:501px){body.sleek.o-grow:not(.listen):not([data-ledge=table]):has(#app.mini){--S:min(74vw,56dvh,680px)}}
@media(max-width:700px) and (min-height:501px){body.sleek.o-grow:not(.listen):not([data-ledge=table]):has(#app.mini){--S:min(78vw,50dvh)}}
@media(orientation:portrait){.sleek.o-grow:has(#app.mini) .flip.on .back.face{left:-1%;right:-1%}}
@media(max-width:700px) and (orientation:portrait){.sleek .flip.on .back.face.lyr{top:calc(var(--ft,.22)*-100%);bottom:calc(var(--fb,.22)*-100%)}}
.growing .rec{transition:width .42s cubic-bezier(.3,1.1,.4,1),height .42s cubic-bezier(.3,1.1,.4,1),margin .42s cubic-bezier(.3,1.1,.4,1)}.growing #plank{transition:top .42s cubic-bezier(.3,1.1,.4,1)}
@media(prefers-reduced-motion:reduce){.growing .rec,.growing #plank{transition:none}.sleek .sheet label input[type=checkbox]::before{transition:none}}
`}));

/* ---------- top buttons ---------- */
const tb=mk('div',{id:'tb'});
tb.append(...[...document.querySelectorAll('.top')].sort((a,b)=>parseFloat(b.style.right)-parseFloat(a.style.right)),$('more'));app.append(tb);
new MutationObserver(()=>$('more').setAttribute('aria-expanded',!head.hidden)).observe(head,{attributes:true,attributeFilter:['hidden']});

/* ---------- player: lyrics and up next share the lower row, so both ends weigh the same ---------- */
const right=$('ctl').querySelectorAll('span')[1]||$('ctl').lastElementChild,ends=[...$('ctl').children].filter(x=>x.tagName==='SPAN'),end=ends.at(-1)||right,first=$('mic').parentElement,fold=$('fold');
function place(){
  const wide=innerWidth>700&&innerHeight>500;
  if($('mic').parentElement!==end) end.prepend($('mic'));
  if(wide){if($('qb').parentElement!==end)$('mic').after($('qb'))}
  else if($('qb').parentElement!==first) fold.before($('qb'));
}
place();addEventListener('resize',place);$('mic').addEventListener('click',()=>window.fitBack?.(),true);
const party=[...head.querySelectorAll('button')].find(x=>x.textContent==='Dinner party');
party?.after(mk('button',{textContent:'Surprise me',onclick:()=>{head.hidden=true;$('rnd').click()}}));

/* ---------- the back of the sleeve ---------- */
const DOTS='M5 12h.01M12 12h.01M19 12h.01',TURN='M4 9h11a5 5 0 0 1 0 10h-4M8 5L4 9l4 4';
function tidy(){
  $('recs').querySelectorAll('.back:not(.lyr):not(.notes)').forEach(b=>{
    const acts=b.querySelector('.acts'),foot=b.querySelector('.foot');
    if(!acts||!foot||acts.querySelector('.mo')||!acts.querySelector('.qa')||!foot.querySelector('.ln')) return;
    const [,...rest]=[...acts.children].filter(x=>!x.classList.contains('qa')),rm=rest[0],ln=foot.querySelector('.ln'),[fb,aa]=[...foot.querySelectorAll('button')].filter(x=>x!==ln);
    const more=mk('button',{className:'ic2 mo',innerHTML:icon(DOTS),title:'More'}),box=mk('div',{className:'extra'});
    more.setAttribute('aria-label','More for this album');more.setAttribute('aria-expanded',false);
    more.onclick=()=>more.setAttribute('aria-expanded',box.classList.toggle('open'));
    fb.className='ic2 fb';fb.innerHTML=icon(TURN)+'<b style="font-weight:inherit">Flip back</b>';fb.title='Flip back';fb.setAttribute('aria-label','Flip back');
    aa.textContent='Lettering';box.append(ln,aa,rm);box.onclick=e=>e.stopPropagation();
    acts.append(fb,more);acts.after(box);
  });
}
new MutationObserver(tidy).observe($('recs'),{childList:true,subtree:true});tidy();

/* ---------- search and add ---------- */
const dlg=$('dlg'),glass='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16.200 16.200L21 21"/></svg>',dq=mk('div',{className:'dq',innerHTML:glass}),results=$('results'),msgHome=$('msg').nextSibling;
dlg.setAttribute('aria-label','Add albums');$('q').autofocus=true;$('q').placeholder='Album, artist or Spotify link';dq.append($('q'));$('find').hidden=true;
const df=mk('div',{className:'df'},$('top'),$('copy'),$('paste')),dh=mk('div',{className:'dh'},mk('h2',{textContent:'Add albums'}),$('close'));
dlg.replaceChildren(dh,dq,results,df,$('find'));
/* messages would sit behind an open dialog, so they move into it */
new MutationObserver(()=>{if(dlg.open){if($('msg').parentElement!==dlg)dlg.append($('msg'))}else if($('msg').parentElement===dlg)app.insertBefore($('msg'),msgHome?.parentNode===app?msgHome:null)}).observe(dlg,{attributes:true,attributeFilter:['open']});

/* ---------- options ---------- */
const O={thick:true,depth:true,shade:true,grow:true,...get('polish',{})},redraw=()=>{kick();dispatchEvent(new Event('resize'))};
const apply=()=>{for(const k in O)body.classList.toggle('o-'+k,!!O[k]);window.shelfDepth=!!O.depth};
apply();
const option=(k,text)=>{const c=mk('input',{type:'checkbox',id:'o_'+k,checked:!!O[k],onchange:()=>{O[k]=c.checked;set('polish',O);if(k==='grow'&&app.classList.contains('mini'))grow();apply();redraw()}});return mk('label',{},text,c)};
let growT=0;
function grow(){
  if(still||!O.grow&&!body.classList.contains('o-grow')) return;
  body.classList.add('growing');clearTimeout(growT);growT=setTimeout(()=>{body.classList.remove('growing');dispatchEvent(new Event('resize'))},480);
  const till=performance.now()+470,f=()=>{render();if(performance.now()<till)requestAnimationFrame(f)};f();
}
fold.addEventListener('click',grow,true);

/* ---------- tabs ---------- */
const TAB={Background:0,Color:0,Shelf:1,'Album layout':1,Records:2},names=['Background','Shelf','Records','More'],tabs=names.map(n=>mk('div',{className:'tab'})),row=mk('div',{id:'lt'});
let at=3;
[...lookB.children].forEach(x=>{
  if(x.tagName==='H3')at=TAB[x.textContent]??(/^Rider/.test(x.textContent)?2:3);
  else if(x.tagName==='LABEL')at=3;
  tabs[at].append(x);
});
tabs[1].append(mk('h3',{textContent:'Details'}),option('thick','Thick wood shelf'),option('depth','Records get smaller farther away'));
tabs[3].prepend(option('shade','Shade behind the album title'),option('grow','Bigger album when the player is small'));
row.setAttribute('role','tablist');
const choose=i=>{[...row.children].forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});tabs.forEach((t,j)=>t.hidden=i!==j);set('lookTab',i)};
names.forEach((n,i)=>{const b=mk('button',{textContent:n,id:'lt'+i,onclick:()=>{choose(i);$('looks').scrollTop=0}});b.setAttribute('role','tab');tabs[i].setAttribute('role','tabpanel');tabs[i].setAttribute('aria-labelledby','lt'+i);row.append(b)});
row.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();const i=([...row.children].findIndex(b=>b.tabIndex===0)+d+4)%4;choose(i);row.children[i].focus()});
lookB.append(row,...tabs);choose(Math.max(0,Math.min(3,+get('lookTab',0)||0)));
redraw();
})();
