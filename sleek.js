(()=>{
const head=document.querySelector('header'),body=document.body,mk=(tag,props,...kids)=>{const x=Object.assign(document.createElement(tag),props);x.append(...kids);return x};
const classic=get('look','sleek')==='classic';
head.append(mk('button',{id:'look',textContent:classic?'Switch to the new design':'Switch to classic design',onclick:()=>{set('look',classic?'sleek':'classic');location.reload()}}));
if(classic) return;
body.classList.add('sleek');
const U='https://images.unsplash.com/photo-',Q='&q=75&auto=format';
const WOOD='url('+U+'1576092762791-dd9e2220abd1?w=1600'+Q+')';
document.head.append(mk('style',{textContent:`
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');
body.sleek{--S:min(66vw,43dvh,480px);--ink:#fff8ee;--acc:#ffc46b;--on:#1d1206;--card:#1c120ddd;--line:#ffffff24;--sx:0px;--sy:0px;font-family:'Bricolage Grotesque',system-ui,sans-serif;background:#0d0a09;transition:color .8s}
.sleek #photo,.sleek #glow,.sleek #fx,.sleek #scene,.sleek #niche{display:none}
body.sleek #app{position:fixed;inset:0;height:auto;overflow:hidden;overflow:clip;contain:layout paint}
#sky{position:fixed;inset:0;width:100%;height:100%}
.sleek button,.sleek select,.sleek input{border-color:var(--line)}
.sleek .main,.sleek #guest footer .main{background:var(--acc);border-color:var(--acc);color:var(--on)}
.sleek select option{background:#211713;color:#fff}
.sleek #stage{bottom:174px;overflow:visible}.sleek #app.mini #stage{bottom:60px}
#recs{position:absolute;inset:0;perspective:1300px;pointer-events:none}.sleek .rec{pointer-events:auto}
.sleek #recs,.sleek #guest{translate:var(--sx) var(--sy)}.sleek #plank{translate:0 var(--sy)}
.sleek #recs,.sleek #plank,.sleek #guest{transition:translate .8s cubic-bezier(.3,1.2,.4,1)}
.sleek .face{border-radius:3px;box-shadow:0 2px 3px #0007,0 26px 44px -10px #000c}
.sleek .rec.playing.front-most .disc{transform:translateZ(-3px) translateX(32%)}
.sleek #cap{top:calc(20px + env(safe-area-inset-top));left:28px;right:300px;padding:0;text-align:left;text-shadow:0 2px 18px #0009;visibility:visible!important}
.sleek #title{font:800 clamp(1.5rem,3.6vw,2.9rem)/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em;text-wrap:balance}
.sleek #by{margin-top:8px;font-size:1.1rem;opacity:.9}
.sleek #more,.top{position:fixed;top:calc(14px + env(safe-area-inset-top));z-index:5;width:46px;height:46px;padding:0;border-radius:50%;background:var(--card);opacity:1;display:grid;place-items:center;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.top svg,.sheet .ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sleek header,.sheet,.sleek dialog{background:var(--card);color:var(--ink);border:1px solid var(--line);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px)}
.sleek header{border-radius:22px;width:240px;box-shadow:0 18px 50px #0008}
.sleek #msg{z-index:9}
.sleek #bar{width:min(600px,calc(100vw - 20px));padding:14px 18px 12px;border-radius:28px;background:var(--card);border-color:var(--line);box-shadow:0 20px 50px #0009,inset 0 1px #ffffff1f}
.sleek #bar button{width:44px;height:44px;border-radius:50%}
.sleek #bar #pp{width:58px;height:58px;background:var(--acc);color:var(--on);box-shadow:0 8px 22px color-mix(in srgb,var(--acc) 45%,#0000)}
.sleek #bar #pp:active{scale:.92}
.sleek #bar button[aria-pressed=true]{color:var(--acc);background:color-mix(in srgb,var(--acc) 18%,#0000)}
.sleek #bar #art{width:56px;height:56px;border-radius:8px}
.sleek #now b{font-size:1.08rem}.sleek #now span{font-size:.88rem;opacity:.75}
.sleek #ctl{gap:12px}.sleek #ctl>span{width:140px;align-items:center;gap:6px}.sleek #ctl>span:first-child{justify-content:flex-end}.sleek #ctl>span:last-child{justify-content:flex-start}
.sleek #bar.min{width:min(420px,94vw);padding:6px 12px 6px 6px;border-radius:99px}.sleek #bar.min #art{width:44px;height:44px;border-radius:50%}
.sleek #bar.min #qb,.sleek #bar.min #mic{display:none}
#plank{transition:opacity .4s}
[data-ledge=wood] #plank{height:30px;background:linear-gradient(#ffe6c08c 0,#ffd9a83d 9px,#0000 10px,#0000 60%,#0007),${WOOD} center/cover;box-shadow:0 3px 0 #1d0f07,0 34px 60px #000c}
[data-ledge=wood] #plank::after{content:"";position:absolute;left:0;right:0;top:100%;height:120px;background:radial-gradient(ellipse 60% 100% at 50% 0,color-mix(in srgb,var(--acc) 42%,#0000),#0000 72%)}
[data-ledge=glass] #plank{height:14px;background:linear-gradient(#ffffffd9,#ffffff38 3px,#ffffff1c 9px,color-mix(in srgb,var(--acc) 80%,#fff));box-shadow:0 0 34px 2px color-mix(in srgb,var(--acc) 70%,#0000),0 0 90px 10px color-mix(in srgb,var(--acc) 34%,#0000)}
[data-ledge=float] #plank{opacity:0}
[data-ledge=milk] #plank{height:84px;background:none;box-shadow:none}
[data-ledge=milk] #plank::before{content:"";position:absolute;inset:0;--c:color-mix(in srgb,var(--acc) 78%,#6b4310);background:linear-gradient(#ffffff8c 0 2px,#ffffff1f 3px 8px,#0000 9px 76px,#0005),linear-gradient(var(--c),var(--c));-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='324' height='84'%3E%3Cpath fill-rule='evenodd' d='M0 6Q0 0 6 0H314Q320 0 320 6V84H0ZM126 15a8 8 0 0 0 0 16h68a8 8 0 0 0 0-16ZM16 8l7.500 7l-7.500 7l-7.500-7ZM34 8l7.500 7l-7.500 7l-7.500-7ZM52 8l7.500 7l-7.500 7l-7.500-7ZM70 8l7.500 7l-7.500 7l-7.500-7ZM88 8l7.500 7l-7.500 7l-7.500-7ZM106 8l7.500 7l-7.500 7l-7.500-7ZM214 8l7.500 7l-7.500 7l-7.500-7ZM232 8l7.500 7l-7.500 7l-7.500-7ZM250 8l7.500 7l-7.500 7l-7.500-7ZM268 8l7.500 7l-7.500 7l-7.500-7ZM286 8l7.500 7l-7.500 7l-7.500-7ZM304 8l7.500 7l-7.500 7l-7.500-7ZM25 19l7.500 7l-7.500 7l-7.500-7ZM43 19l7.500 7l-7.500 7l-7.500-7ZM61 19l7.500 7l-7.500 7l-7.500-7ZM79 19l7.500 7l-7.500 7l-7.500-7ZM97 19l7.500 7l-7.500 7l-7.500-7ZM223 19l7.500 7l-7.500 7l-7.500-7ZM241 19l7.500 7l-7.500 7l-7.500-7ZM259 19l7.500 7l-7.500 7l-7.500-7ZM277 19l7.500 7l-7.500 7l-7.500-7ZM295 19l7.500 7l-7.500 7l-7.500-7ZM16 30l7.500 7l-7.500 7l-7.500-7ZM34 30l7.500 7l-7.500 7l-7.500-7ZM52 30l7.500 7l-7.500 7l-7.500-7ZM70 30l7.500 7l-7.500 7l-7.500-7ZM88 30l7.500 7l-7.500 7l-7.500-7ZM106 30l7.500 7l-7.500 7l-7.500-7ZM214 30l7.500 7l-7.500 7l-7.500-7ZM232 30l7.500 7l-7.500 7l-7.500-7ZM250 30l7.500 7l-7.500 7l-7.500-7ZM268 30l7.500 7l-7.500 7l-7.500-7ZM286 30l7.500 7l-7.500 7l-7.500-7ZM304 30l7.500 7l-7.500 7l-7.500-7ZM25 41l7.500 7l-7.500 7l-7.500-7ZM43 41l7.500 7l-7.500 7l-7.500-7ZM61 41l7.500 7l-7.500 7l-7.500-7ZM79 41l7.500 7l-7.500 7l-7.500-7ZM97 41l7.500 7l-7.500 7l-7.500-7ZM115 41l7.500 7l-7.500 7l-7.500-7ZM133 41l7.500 7l-7.500 7l-7.500-7ZM151 41l7.500 7l-7.500 7l-7.500-7ZM169 41l7.500 7l-7.500 7l-7.500-7ZM187 41l7.500 7l-7.500 7l-7.500-7ZM205 41l7.500 7l-7.500 7l-7.500-7ZM223 41l7.500 7l-7.500 7l-7.500-7ZM241 41l7.500 7l-7.500 7l-7.500-7ZM259 41l7.500 7l-7.500 7l-7.500-7ZM277 41l7.500 7l-7.500 7l-7.500-7ZM295 41l7.500 7l-7.500 7l-7.500-7ZM16 52l7.500 7l-7.500 7l-7.500-7ZM34 52l7.500 7l-7.500 7l-7.500-7ZM52 52l7.500 7l-7.500 7l-7.500-7ZM70 52l7.500 7l-7.500 7l-7.500-7ZM88 52l7.500 7l-7.500 7l-7.500-7ZM106 52l7.500 7l-7.500 7l-7.500-7ZM124 52l7.500 7l-7.500 7l-7.500-7ZM142 52l7.500 7l-7.500 7l-7.500-7ZM160 52l7.500 7l-7.500 7l-7.500-7ZM178 52l7.500 7l-7.500 7l-7.500-7ZM196 52l7.500 7l-7.500 7l-7.500-7ZM214 52l7.500 7l-7.500 7l-7.500-7ZM232 52l7.500 7l-7.500 7l-7.500-7ZM250 52l7.500 7l-7.500 7l-7.500-7ZM268 52l7.500 7l-7.500 7l-7.500-7ZM286 52l7.500 7l-7.500 7l-7.500-7ZM304 52l7.500 7l-7.500 7l-7.500-7ZM25 63l7.500 7l-7.500 7l-7.500-7ZM43 63l7.500 7l-7.500 7l-7.500-7ZM61 63l7.500 7l-7.500 7l-7.500-7ZM79 63l7.500 7l-7.500 7l-7.500-7ZM97 63l7.500 7l-7.500 7l-7.500-7ZM115 63l7.500 7l-7.500 7l-7.500-7ZM133 63l7.500 7l-7.500 7l-7.500-7ZM151 63l7.500 7l-7.500 7l-7.500-7ZM169 63l7.500 7l-7.500 7l-7.500-7ZM187 63l7.500 7l-7.500 7l-7.500-7ZM205 63l7.500 7l-7.500 7l-7.500-7ZM223 63l7.500 7l-7.500 7l-7.500-7ZM241 63l7.500 7l-7.500 7l-7.500-7ZM259 63l7.500 7l-7.500 7l-7.500-7ZM277 63l7.500 7l-7.500 7l-7.500-7ZM295 63l7.500 7l-7.500 7l-7.500-7Z'/%3E%3C/svg%3E") 50% 0/324px 84px repeat-x;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='324' height='84'%3E%3Cpath fill-rule='evenodd' d='M0 6Q0 0 6 0H314Q320 0 320 6V84H0ZM126 15a8 8 0 0 0 0 16h68a8 8 0 0 0 0-16ZM16 8l7.500 7l-7.500 7l-7.500-7ZM34 8l7.500 7l-7.500 7l-7.500-7ZM52 8l7.500 7l-7.500 7l-7.500-7ZM70 8l7.500 7l-7.500 7l-7.500-7ZM88 8l7.500 7l-7.500 7l-7.500-7ZM106 8l7.500 7l-7.500 7l-7.500-7ZM214 8l7.500 7l-7.500 7l-7.500-7ZM232 8l7.500 7l-7.500 7l-7.500-7ZM250 8l7.500 7l-7.500 7l-7.500-7ZM268 8l7.500 7l-7.500 7l-7.500-7ZM286 8l7.500 7l-7.500 7l-7.500-7ZM304 8l7.500 7l-7.500 7l-7.500-7ZM25 19l7.500 7l-7.500 7l-7.500-7ZM43 19l7.500 7l-7.500 7l-7.500-7ZM61 19l7.500 7l-7.500 7l-7.500-7ZM79 19l7.500 7l-7.500 7l-7.500-7ZM97 19l7.500 7l-7.500 7l-7.500-7ZM223 19l7.500 7l-7.500 7l-7.500-7ZM241 19l7.500 7l-7.500 7l-7.500-7ZM259 19l7.500 7l-7.500 7l-7.500-7ZM277 19l7.500 7l-7.500 7l-7.500-7ZM295 19l7.500 7l-7.500 7l-7.500-7ZM16 30l7.500 7l-7.500 7l-7.500-7ZM34 30l7.500 7l-7.500 7l-7.500-7ZM52 30l7.500 7l-7.500 7l-7.500-7ZM70 30l7.500 7l-7.500 7l-7.500-7ZM88 30l7.500 7l-7.500 7l-7.500-7ZM106 30l7.500 7l-7.500 7l-7.500-7ZM214 30l7.500 7l-7.500 7l-7.500-7ZM232 30l7.500 7l-7.500 7l-7.500-7ZM250 30l7.500 7l-7.500 7l-7.500-7ZM268 30l7.500 7l-7.500 7l-7.500-7ZM286 30l7.500 7l-7.500 7l-7.500-7ZM304 30l7.500 7l-7.500 7l-7.500-7ZM25 41l7.500 7l-7.500 7l-7.500-7ZM43 41l7.500 7l-7.500 7l-7.500-7ZM61 41l7.500 7l-7.500 7l-7.500-7ZM79 41l7.500 7l-7.500 7l-7.500-7ZM97 41l7.500 7l-7.500 7l-7.500-7ZM115 41l7.500 7l-7.500 7l-7.500-7ZM133 41l7.500 7l-7.500 7l-7.500-7ZM151 41l7.500 7l-7.500 7l-7.500-7ZM169 41l7.500 7l-7.500 7l-7.500-7ZM187 41l7.500 7l-7.500 7l-7.500-7ZM205 41l7.500 7l-7.500 7l-7.500-7ZM223 41l7.500 7l-7.500 7l-7.500-7ZM241 41l7.500 7l-7.500 7l-7.500-7ZM259 41l7.500 7l-7.500 7l-7.500-7ZM277 41l7.500 7l-7.500 7l-7.500-7ZM295 41l7.500 7l-7.500 7l-7.500-7ZM16 52l7.500 7l-7.500 7l-7.500-7ZM34 52l7.500 7l-7.500 7l-7.500-7ZM52 52l7.500 7l-7.500 7l-7.500-7ZM70 52l7.500 7l-7.500 7l-7.500-7ZM88 52l7.500 7l-7.500 7l-7.500-7ZM106 52l7.500 7l-7.500 7l-7.500-7ZM124 52l7.500 7l-7.500 7l-7.500-7ZM142 52l7.500 7l-7.500 7l-7.500-7ZM160 52l7.500 7l-7.500 7l-7.500-7ZM178 52l7.500 7l-7.500 7l-7.500-7ZM196 52l7.500 7l-7.500 7l-7.500-7ZM214 52l7.500 7l-7.500 7l-7.500-7ZM232 52l7.500 7l-7.500 7l-7.500-7ZM250 52l7.500 7l-7.500 7l-7.500-7ZM268 52l7.500 7l-7.500 7l-7.500-7ZM286 52l7.500 7l-7.500 7l-7.500-7ZM304 52l7.500 7l-7.500 7l-7.500-7ZM25 63l7.500 7l-7.500 7l-7.500-7ZM43 63l7.500 7l-7.500 7l-7.500-7ZM61 63l7.500 7l-7.500 7l-7.500-7ZM79 63l7.500 7l-7.500 7l-7.500-7ZM97 63l7.500 7l-7.500 7l-7.500-7ZM115 63l7.500 7l-7.500 7l-7.500-7ZM133 63l7.500 7l-7.500 7l-7.500-7ZM151 63l7.500 7l-7.500 7l-7.500-7ZM169 63l7.500 7l-7.500 7l-7.500-7ZM187 63l7.500 7l-7.500 7l-7.500-7ZM205 63l7.500 7l-7.500 7l-7.500-7ZM223 63l7.500 7l-7.500 7l-7.500-7ZM241 63l7.500 7l-7.500 7l-7.500-7ZM259 63l7.500 7l-7.500 7l-7.500-7ZM277 63l7.500 7l-7.500 7l-7.500-7ZM295 63l7.500 7l-7.500 7l-7.500-7Z'/%3E%3C/svg%3E") 50% 0/324px 84px repeat-x}
[data-ledge=milk] #plank::after{content:"";position:absolute;z-index:-1;left:0;right:0;top:4px;height:78px;background:linear-gradient(#000b,#0008);box-shadow:0 24px 44px #000a}
[data-ledge=wall] #plank{height:24px;background:linear-gradient(#fff 0 5px,#b9b0a2 6px,#e2dacd 9px,#fffdf8 10px 20px,#d9d1c5);box-shadow:0 1px 0 #8c8377,0 16px 20px -4px #0009,0 44px 60px -6px #0007}
[data-ledge=wall] #plank::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:calc(var(--S)*1.35);background:radial-gradient(ellipse 34% 88% at 50% 0,color-mix(in srgb,var(--acc) 34%,#fff6)  ,#0000 72%);opacity:.6}
[data-ledge=case] #plank{height:26px;background:linear-gradient(#ffe6c07a 0 2px,#0000 9px,#0005),${WOOD} center/cover;box-shadow:0 2px 0 #1d0f07,0 6px 26px 2px color-mix(in srgb,var(--acc) 60%,#0000),0 40px 60px #000b}
[data-ledge=case] #plank::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:calc(var(--S)*1.13);background:linear-gradient(#fff3d9 0 3px,#ffd890b0 4px,#ffbf6a4d 16%,#ff9f4a14 40%,#0000 60%,#0009),repeating-linear-gradient(90deg,#0000 0 calc(var(--S)*1.9),#0009 calc(var(--S)*1.9) calc(var(--S)*1.9 + 3px),#fff1 calc(var(--S)*1.9 + 4px) calc(var(--S)*1.9 + 6px)),linear-gradient(#1d0f07b0,#120905c4),${WOOD} center/cover;box-shadow:inset 0 0 70px #000a}
[data-ledge=case] #plank::after{content:"";position:absolute;left:0;right:0;bottom:calc(100% + var(--S)*1.13);height:20px;background:linear-gradient(#ffe6c055,#0000 6px,#0006),${WOOD} center/cover;box-shadow:0 -14px 40px #0008}
[data-ledge=table] #plank{height:100vh;background:linear-gradient(#ffe6c066 0,#0000 5px,#0005 40px,#000b 60%),${WOOD} center top/cover;box-shadow:0 -10px 40px #0007}
.mirror{display:none;position:absolute;left:0;right:0;top:calc(100% + 13px);height:42%;transform:scaleY(-1);background-size:100% auto;background-position:bottom;opacity:.42;-webkit-mask:linear-gradient(#0000 20%,#000);mask:linear-gradient(#0000 20%,#000)}
[data-ledge=glass] .mirror{display:block}[data-ledge=glass] .rec:has(.flip.on) .mirror,[data-ledge=glass] .as-spine .mirror{display:none}
[data-ledge=float] .rec::after{content:"";pointer-events:none;position:absolute;left:8%;right:8%;top:107%;height:9%;background:radial-gradient(closest-side,#000b,#0000)}
[data-ledge=float] .rec{animation:bob 5s ease-in-out infinite alternate}[data-ledge=float] .rec:has(.flip.on){animation:none!important;translate:0 0}[data-ledge=float] .rec:has(.flip.on)::after{opacity:0;transition:none}[data-ledge=float] .rec::after{transition:opacity .3s .45s}[data-ledge=float] .rec:nth-child(2n){animation-duration:6.3s;animation-delay:-2s}
@keyframes bob{from{translate:0 4px}to{translate:0 -10px}}
#deck{position:absolute;width:calc(var(--S)*1.3);aspect-ratio:1.28;left:calc(50% + 21vw);top:calc(50% + var(--S)*.5);transform:translate(-50%,-62%) perspective(1100px) rotateX(46deg);opacity:0;visibility:hidden;translate:60vw 0;transition:translate .9s cubic-bezier(.2,1.1,.4,1),opacity .4s,visibility .9s;pointer-events:none}
[data-ledge=table] #deck{opacity:1;visibility:visible;translate:0 0}
.tall #deck{left:50%;top:calc(50% + var(--S)*.5 + var(--sy));transform:translate(-50%,-6%) perspective(1100px) rotateX(46deg)}
#app:has(.flip.on) #deck,#app:has(.flip.on) #cap{opacity:0}
body.tall:has(.flip.on){--sy:0px!important}
@media(min-width:801px){.sleek .flip.on .back.face{left:-12%;right:-12%;top:-12%;bottom:-17%}}
.pl{position:absolute;inset:0;border-radius:5%;background:linear-gradient(120deg,#ffffff30,#0000 40%,#0006),${WOOD} center/cover;box-shadow:0 14px 0 #24140b,0 16px 0 #0008,0 50px 60px #000d}
.pt{position:absolute;left:5.5%;top:5%;height:90%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#0000 0 95%,#d8d8d8 96% 98%,#777),repeating-conic-gradient(#222 0 1deg,#c9c9c9 1deg 2deg)}
.vin{position:absolute;inset:4.5%;border-radius:50%;background:conic-gradient(from 20deg,#0000,#ffffff3d 30deg,#0000 65deg,#0000 180deg,#ffffff3d 212deg,#0000 250deg),repeating-radial-gradient(circle,#0b0b0b 0 1.5px,#242424 2.5px 3px);transition:scale .5s,opacity .5s}
.vin.off{scale:.86;opacity:0}
.lab{position:absolute;inset:33%;border-radius:50%;background:radial-gradient(circle,#ddd 0 5%,#0000 6%),radial-gradient(circle,#0000 60%,#0003 61% 63%,#0000 64%),var(--acc);color:var(--on);animation:spin 1.8s linear infinite paused;display:grid;place-items:start center;padding-top:14%;font:800 calc(var(--S)*.022)/1 'Bricolage Grotesque',sans-serif;text-align:center;overflow:hidden}
.on .lab{animation-play-state:running}
.arm{position:absolute;left:83%;top:12%;width:6%;height:64%;transform-origin:50% 9%;rotate:var(--arm,0deg);transition:rotate 1s cubic-bezier(.4,0,.2,1)}
.arm::before{content:"";position:absolute;left:40%;top:4%;width:20%;height:90%;border-radius:9px;background:linear-gradient(90deg,#fff,#999);box-shadow:8px 10px 8px #0008}
.arm::after{content:"";position:absolute;left:18%;bottom:0;width:64%;height:13%;border-radius:4px;background:#e9e9ea;box-shadow:0 0 0 2px #333}
.arm i{position:absolute;left:-40%;top:2%;width:180%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,#8d8d8d 20% 45%,#3b3b3b 47%);box-shadow:0 6px 12px #0009}
.sleek #guest{background:none;box-shadow:0 30px 60px #000c;border-radius:4px;transform:translate(-50%,-50%);left:50%;top:calc(50% - 87px);width:var(--S);height:var(--S);animation:land .7s cubic-bezier(.2,1.4,.4,1)}
.sleek #app.mini #guest{top:calc(50% - 30px)}
@keyframes land{from{opacity:0;transform:translate(-50%,-78%) rotate(-4deg)}}
.sleek #guest canvas,.sleek #guest .cover{border-radius:4px}.sleek #guest canvas{background:#111315}
.sleek #guest:not(.singing) header{display:none}
.sleek #guest footer{top:calc(100% + 40px);left:-20vw;right:-20vw;z-index:2}.sleek #guest footer button{padding:11px 18px;background:var(--card)}
.sleek #guest footer .main{background:var(--acc)}
.sheet{position:fixed;z-index:7;right:14px;top:calc(72px + env(safe-area-inset-top));bottom:14px;width:min(350px,calc(100vw - 28px));border-radius:26px;padding:18px;overflow:auto;box-shadow:0 24px 70px #000a;translate:calc(100% + 30px) 0;visibility:hidden;transition:translate .45s cubic-bezier(.2,1.1,.4,1),visibility .45s;scrollbar-width:thin}
.sheet.open{translate:0 0;visibility:visible}
.sheet h2{margin:0;font-size:1.45rem;letter-spacing:-.02em}.sheet h3{margin:20px 0 8px;font-size:1rem;font-weight:600}
.sheet .hd{display:flex;justify-content:space-between;align-items:center}.sheet>select{width:100%;border-radius:14px;min-height:44px}
.opts{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.opts button{border-radius:14px;padding:8px;text-align:left;font-size:.9rem;background:#7f7f7f1f;border:2px solid #0000}
.opts i{display:block;height:58px;border-radius:9px;margin-bottom:6px;background-size:cover;background-position:center}
.opts [aria-pressed=true]{border-color:var(--acc)}
.sheet label{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:44px;margin-top:14px}.sheet label input{width:24px;height:24px;accent-color:var(--acc)}
.sg{display:grid;grid-template-columns:46px 1fr auto;gap:10px;align-items:center;margin:9px 0;line-height:1.2}.sg img{width:46px;height:46px;border-radius:5px}
.sg b,.sg small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sg div{min-width:0}.sg small{opacity:.72}
.sg button{padding:8px 13px}#qf{display:flex;gap:8px;margin-top:12px}#qf input{flex:1;min-width:0}
.tr{display:grid;grid-template-columns:1fr 40px;align-items:center;border-bottom:1px dotted}.tr .t{border:0!important}
.tr .q{width:36px;height:36px;padding:0;border:0;background:none;font-size:1.25rem;line-height:1}@media(hover:hover) and (pointer:fine){.tr .q:hover{background:#8883}}
.sleek .back .acts button{padding:6px 11px;font-size:.88rem;white-space:nowrap}
#grid{width:100vw;height:100%;max-width:100vw;max-height:100%;margin:0;border:0;border-radius:0;padding:22px;user-select:none;-webkit-user-select:none}
#grid h2{margin:2px 0;font-size:1.8rem;letter-spacing:-.02em}#grid p{margin:0 0 20px;opacity:.8}#grid .x{float:right}#gq{display:block;width:min(420px,100%);font-size:16px;padding:12px 18px;border-radius:99px;margin:-6px 0 20px;background:#7f7f7f24;color:inherit;border:1px solid var(--line)}#gq[hidden],#grid .al[hidden]{display:none}
#grid .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:22px 16px}
#grid .al{cursor:grab;-webkit-touch-callout:none}#grid .al.gone{opacity:.25}
#grid .al button{all:unset;cursor:inherit;display:block;width:100%}#grid .al button:focus-visible{outline:3px solid var(--acc)}
#grid img{width:100%;aspect-ratio:1;border-radius:4px;pointer-events:none;box-shadow:0 10px 22px #0006}#grid b,#grid small{display:block;line-height:1.3}#grid small{opacity:.75}
.held{position:fixed!important;z-index:99;pointer-events:none;rotate:3deg;scale:1.08;margin:0}
#amb{position:fixed;left:0;right:0;bottom:calc(5vh + env(safe-area-inset-bottom));text-align:center;opacity:0;pointer-events:none;transition:opacity 1s;text-shadow:0 2px 20px #000b;padding:0 20px}
#amb b{display:block;font:800 clamp(1.5rem,4vw,3rem)/1.05 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em}#amb span{font-size:1.15rem}
.listen{--S:min(72vw,56dvh,720px)!important}.listen #amb{opacity:1}
.sleek #bar,.sleek #cap,.top,.sleek #more{transition:opacity .6s,translate .6s}
.listen #bar{opacity:0;pointer-events:none;translate:0 40px}.listen #cap,.listen .top,.listen #more{opacity:0;pointer-events:none}.listen header,.listen #guest footer{display:none!important}
.listen #stage{bottom:70px!important;animation:drift2 240s linear infinite}
.sleek.listen #guest{top:calc(50% - 35px)}
@keyframes drift2{25%{translate:9px 5px}50%{translate:-4px 9px}75%{translate:-9px -5px}}
body[data-mood=airy]{--card:#fffaf2e0;--line:#00000026;--ink:#1c1a22}
[data-mood=airy] #cap,[data-mood=airy] #amb{text-shadow:0 1px 18px #fffc}
[data-mood=neon] #bar,[data-mood=neon] .sheet{box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 60%,#0000),0 0 44px color-mix(in srgb,var(--acc) 30%,#0000)}
.sleek #bar input{accent-color:var(--acc)}
#fsm{display:none}
@media(max-width:700px){
#fs{display:none}#fsm{display:block}
.sleek #stage{bottom:166px}.sleek #cap{top:calc(16px + env(safe-area-inset-top));left:16px;right:236px}.sleek #title,.sleek #by{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.sleek #title{font-size:1.15rem;line-height:1.08}.sleek #by{-webkit-line-clamp:1;margin-top:3px;font-size:.88rem}
body.sleek{--S:min(66vw,38dvh)}.sleek #guest{top:calc(50% - 83px)}
.sleek #bar button{width:40px;height:40px}.sleek #ctl{gap:4px}.sleek #ctl>span{width:86px;gap:0}.sleek #vol{width:44px}.sleek #bar{padding:12px}
.sheet{top:auto;left:8px;right:8px;bottom:8px;width:auto;height:56dvh;translate:0 calc(100% + 30px)}
.sleek #guest footer{gap:5px}.sleek .back .acts{gap:5px}.sleek .back .acts button{padding:6px 8px;font-size:.76rem}.sleek #guest footer button{padding:9px 10px;font-size:.86rem}}
@media(prefers-reduced-motion:reduce){.sleek .rec,.lab,.listen #stage{animation:none!important}}
`}));

const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- moving background ---------- */
const PHOTOS={room:'1696814543693-31fcf942ccb7',cafe:'1600093463592-8e36ae95ef56',rain:'1548232979-6c557ee14752'};
const SCENES={color:0,room:1,cafe:1,lake:2,rain:3,ocean:4,smoke:5,city:6,stars:7};
let sky=null,gl=null;
const FS=`precision highp float;
uniform vec2 R,F,IA,IB;uniform float T,M,KA,KB,G,X,P,L;uniform vec3 C0,C1,C2,C3;uniform sampler2D A,B;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f4(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 ramp(float l){return l<.4?mix(C0,C1,l/.4):l<.75?mix(C1,C2,(l-.4)/.35):mix(C2,C3,(l-.75)/.25);}
vec3 silk(vec2 u){vec2 p=(u-.5)*vec2(R.x/R.y,1.)*1.5;float t=T*.045;
 vec2 q=vec2(f4(p+t),f4(p+vec2(5.2,1.3)-t)),r=vec2(f4(p+2.4*q+vec2(1.7,9.2)+t),f4(p+2.4*q+vec2(8.3,2.8)-t*1.2));
 float f=f4(p+2.6*r);vec3 c=mix(C0,C1,smoothstep(.2,.55,f));c=mix(c,C2,smoothstep(.42,.72,r.x));c=mix(c,C3,smoothstep(.5,.78,q.y)*.75);
 float w=.5+.5*sin(f*22.+r.y*9.);return c*(.66+.5*w)+C3*pow(w,7.)*.16;}
float ridge(float x,float s,float a){return (f4(vec2(x*s,s*3.1))-.45)*a+(n(vec2(x*s*9.,s))-.5)*a*.09;}
vec3 land(vec2 u,float x){
 float hz=.40;vec3 deep=C0*.8,c=mix(C2,C1,smoothstep(hz,.8,u.y));c=mix(c,C0,smoothstep(.62,1.15,u.y)*.75);
 vec2 s=vec2((x-.72*R.x/R.y),u.y-.70);float d=length(s);
 float cl=f4(vec2(x*1.3+T*.012,u.y*5.));c=mix(c,C3,smoothstep(.48,.78,cl)*.6*smoothstep(1.05,.5,u.y));
 c+=C3*(.55*exp(-d*4.5)+smoothstep(.058,.05,d)*.8);
 for(int i=0;i<4;i++){float k=float(i),y=hz+.245-.062*k+ridge(x+k*3.7+T*.0012*(k+1.),1.5+k*.8,.34-.05*k);
  if(i==3)y+=(1.-abs(fract(x*34.)-.5)*2.)*.02*(.4+n(vec2(floor(x*34.),2.)))+.01;
  float m=smoothstep(y+.003,y-.003,u.y);vec3 g=mix(mix(C2,C1,.5),deep,.3+.23*k);
  float fog=smoothstep(y-.17,hz-.02,u.y)*(.35+.65*f4(vec2(x*2.2-T*.03*(1.+k*.3),u.y*7.+k*4.)));
  g=mix(g,mix(C3,C2,.45),clamp((1.-smoothstep(hz,y,u.y))*.75*fog+.0,0.,.8));c=mix(c,g,m);}
 return c;}
vec3 lake(vec2 u){float hz=.40,x=u.x*R.x/R.y;if(u.y>hz)return land(u,x);
 float d=(hz-u.y)/hz,w=n(vec2(x*7./(d+.15),(u.y*70./(d+.25))-T*.55))-.5,w2=n(vec2(x*22./(d+.2),u.y*180./(d+.4)+T*.9))-.5;
 vec2 v=vec2(u.x+w*.03*d,2.*hz-u.y+abs(w)*.09*d+.004);vec3 c=land(v,x+w*.05*d+w2*.02*d);
 c=mix(c*.8,C0,.12+d*.35);return c+C3*smoothstep(.33,.5,w2+w*.35)*.35*exp(-abs(x-.72*R.x/R.y)*3.2);}
vec3 pic(sampler2D S,vec2 I,vec2 u,float rainy){float a=R.x/R.y,b=I.x/max(I.y,1.);vec2 v=u-.5;v*=.94;
 v+=vec2(sin(T*.05),cos(T*.041))*.012;if(a>b)v.y*=b/a;else v.x*=a/b;v+=.5;
 vec3 o=texture2D(S,v).rgb;float gr=smoothstep(.0,.12,o.g-max(o.r,o.b));v+=gr*vec2(sin(T*.9+u.y*14.),cos(T*.7+u.x*11.))*.0025;o=texture2D(S,v).rgb;
 float l=dot(o,vec3(.3,.59,.11));vec3 c=mix(o,ramp(clamp(l*1.1,0.,1.)),G)*X;
 float fl=.8+.2*n(vec2(T*2.2,3.))+.12*sin(T*.8);
 if(rainy<.5){c+=C3*smoothstep(.62,.95,l)*.28*fl;
  float ray=smoothstep(.35,.75,n(vec2((u.x*1.1+u.y*.75)*6.-T*.05,1.)))*smoothstep(1.15,.1,u.x+ (1.-u.y)*.75);c+=mix(C3,vec3(1),.3)*ray*.13;
  c+=C2*exp(-length((u-vec2(.5,.06))*vec2(1.6,1.9))*2.6)*.6*fl;}
 else{for(int i=0;i<3;i++){float k=float(i)+1.;vec2 g=vec2((u.x*a+u.y*.08)*26.*k,u.y*(1.5+k*.4)+T*(.9+.3*k));float id=h(vec2(floor(g.x),k));float y=fract(g.y+id*7.);
  c+=C3*smoothstep(.10,.0,abs(fract(g.x)-.5))*smoothstep(.78,1.,y)*smoothstep(1.,.985,y)*.32/k;}
  c+=C2*.12*(.5+.5*sin(T*.3));}
 return c;}
vec3 ocean(vec2 u){float a=R.x/R.y,x=(u.x-.5)*a,hz=.55;vec2 sp=vec2(x-.30*a,u.y-hz-.13);float d=length(sp);
 vec3 s=mix(mix(C2,C3,.45),mix(C1,C2,.35),smoothstep(hz,.86,u.y));s=mix(s,mix(C0,C1,.35),smoothstep(.72,1.12,u.y));
 float cl=f4(vec2(x*1.5+T*.012,u.y*6.5));s=mix(s,C3,smoothstep(.46,.78,cl)*.45*smoothstep(1.05,.6,u.y));s+=C3*(.5*exp(-d*4.6)+smoothstep(.052,.045,d)*.7);
 if(u.y>hz)return s;
 float y=(hz-u.y)/hz,z=1./(y*.92+.075);vec2 p=vec2(x*z*.95,z*1.25);float near=smoothstep(.02,.35,y);
 float sw=sin(p.y*2.1+T*.62+n(p*.4+3.)*4.5),sw2=sin(p.y*4.6+p.x*.8+T*.95+n(p*.8)*5.);
 vec2 g=p*vec2(1.5,2.6)+vec2(T*.10,T*.50);float h1=f4(g),h2=f4(g+vec2(.05,.34));
 float sl=(h1-h2)*2.6+(sw*.30+sw2*.14)*near;
 vec3 c=mix(mix(C2,C1,.45),mix(C1,C0,.62),smoothstep(0.,.55,y));c=mix(c,C0*.75,smoothstep(.45,1.,y)*.7);
 c*=1.+sl*.42;c=mix(c,mix(C2,C3,.55),clamp(sl*.75-.12,0.,.6));
 float gl=smoothstep(.60,.80,n(p*vec2(4.,8.)+vec2(T*.5,T*1.5))+sl*.18);c+=C3*gl*exp(-abs(sp.x)*(3.4-1.6*y))*(.75-.3*y);
 float fo=smoothstep(.60,.74,h1+.10*sw)*smoothstep(.35,.62,f4(p*7.+T*.2))*near;c=mix(c,mix(C3,vec3(1),.35),fo*.42);
 return mix(c,mix(C2,C3,.5),exp(-y*26.)*.55);}
vec3 smoke(vec2 u){float a=R.x/R.y,t=T*.05;vec2 p=(u-.5)*vec2(a,1.)*vec2(1.5,.95);p.y-=t*1.5;p.x+=(f4(p*vec2(.8,.6)+vec2(3.,t))-.5)*1.5;
 vec2 w=vec2(f4(p*1.2+vec2(0.,-t)),f4(p*1.2+vec2(5.2,t)));float s=f4(p*1.7+w*2.9),v=f4(p*2.6-w*2.2+vec2(9.,-t));
 float f=pow(1.-abs(2.*s-1.),5.),e=pow(1.-abs(2.*v-1.),7.),b=smoothstep(.28,.8,w.x);
 vec3 c=mix(C0*.55,C0,b*.7);c=mix(c,mix(C1,C2,smoothstep(.2,.8,w.y)),f*b*.95);c+=mix(C2,C3,.6)*e*b*.42;c+=C3*pow(f*b,2.5)*.22;
 return c+C2*exp(-length((u-vec2(.5,-.05))*vec2(1.3,1.7))*2.6)*.35;}
vec3 city(vec2 u){float a=R.x/R.y,x=(u.x-.5)*a;vec3 hz=mix(C2,C1,.45),c=mix(hz,C0*.55,smoothstep(.18,.95,u.y));c+=C2*exp(-abs(u.y-.30)*5.)*.35;c=mix(c,mix(C1,C2,.4),smoothstep(.5,.8,f4(vec2(x*1.3+T*.01,u.y*4.)))*.22);
 for(int i=0;i<3;i++){float k=float(i),gx=x*(24.-k*5.5)+k*17.3+T*.006*(k+1.),id=floor(gx),fx=fract(gx),hh=h(vec2(id,k+2.)),top=.43+.27*hh*hh-k*.085+.03*step(.7,h(vec2(id,k+9.)))*step(abs(fx-.5),.12);
  float in_=step(u.y,top)*step(.03,fx);vec3 b=mix(hz*.62,C0*.30,.42+.29*k);b=mix(b,hz,smoothstep(.40,.05,u.y)*(.34-.09*k));
  vec2 g=vec2(fx*(4.+floor(hh*3.)),u.y*(112.-24.*k)),q=floor(g),m=fract(g);float r=h(q+vec2(id*7.1,k*31.)),on=step(.60,r)*step(.18,m.x)*step(m.x,.82)*step(.25,m.y)*step(m.y,.75);
  on*=step(.16,fract(r*37.+T*.010*(.3+r)))*step(u.y,top-.012);b+=mix(C3,C2,fract(r*13.))*on*(.34+.18*k);c=mix(c,b,in_);}
 for(int i=0;i<12;i++){float k=float(i),q=h(vec2(k,5.));vec2 p=vec2(fract(h(vec2(k,6.))+T*.006*(q>.5?1.:-1.)*(.4+q))*1.2-.1,.05+.30*h(vec2(k,7.)));float d=length((u-p)*vec2(a,1.)),rr=.018+.045*h(vec2(k,8.));
  c+=mix(C3,C2,h(vec2(k,9.)))*(smoothstep(rr,rr*.86,d)*.16+smoothstep(rr*1.04,rr*.96,d)*smoothstep(rr*.80,rr*.95,d)*.14)*(.75+.25*sin(T*.4+k));}
 return c;}
vec3 stars(vec2 u){float a=R.x/R.y;vec2 p=(u-.5)*vec2(a,1.),o=vec2(.15,-.75);float an=T*.0035,cs=cos(an),sn=sin(an);vec2 v=mat2(cs,-sn,sn,cs)*(p-o)+o;
 vec3 c=mix(mix(C0,C1,.55),C0*.42,smoothstep(-.05,.85,u.y));vec2 q=mat2(.80,-.60,.60,.80)*v;float w=f4(q*vec2(1.6,2.8)+4.),dust=f4(q*vec2(3.,5.5)+11.);
 float b=exp(-pow(abs(q.y*3.1+(w-.5)*1.3),2.));c+=mix(mix(C1,C2,.6),C3,smoothstep(.45,.85,w))*b*(.18+.62*smoothstep(.30,.72,dust))*.62;
 c+=C2*exp(-u.y*5.)*.30;
 for(int i=0;i<3;i++){float k=float(i),s=11.+k*13.;vec2 g=v*s+k*7.7,id=floor(g);float r=h(id+k*3.);vec2 j=vec2(h(id+1.3),h(id+4.7))*.7+.15;float d=length(fract(g)-j),br=step(.45-.25*b*step(.5,k),r)*(.25+.75*pow(h(id+8.1),4.));
  float tw=.65+.35*sin(T*(.6+2.*r)+r*40.);c+=mix(vec3(1),C3,.45)*br*tw*(smoothstep(.085-.012*k,.0,d)+.25*exp(-d*13.)*step(.8,br))*(1.-.2*k);}
 float e=floor(T/13.),tt=fract(T/13.)*13.;if(tt<1.1){vec2 st=vec2((h(vec2(e,1.))-.5)*a*.9,.12+.3*h(vec2(e,2.))),dr=normalize(vec2(h(vec2(e,3.))>.5?1.:-1.,-.42));vec2 z=p-st-dr*tt*.62;float al=dot(z,-dr),pr=length(z+dr*al);
  c+=mix(vec3(1),C3,.4)*smoothstep(.0035,.0,pr)*step(0.,al)*smoothstep(.20,.0,al)*sin(tt/1.1*3.1416);}
 for(int i=0;i<2;i++){float k=float(i),y=.17-.07*k+ridge(u.x*a+k*5.+2.,1.6+k,.26-.08*k);c=mix(c,mix(C0*.5,C1*.45,.35-.3*k),smoothstep(y+.003,y-.003,u.y));}
 return c;}
vec3 sc(float k,vec2 u,bool b){if(k<.5)return silk(u);if(k>3.5){if(k<4.5)return ocean(u);if(k<5.5)return smoke(u);if(k<6.5)return city(u);return stars(u);}if(k>1.5&&k<2.5)return lake(u);float r=k>2.5?1.:0.;if(b)return pic(B,IB,u,r);return pic(A,IA,u,r);}
void main(){vec2 u=gl_FragCoord.xy/R;float a=R.x/R.y;vec3 c;
 if(M>=1.)c=sc(KB,u,true);else{vec3 o=sc(KA,u,false),w=sc(KB,u,true);
  if(KB<.5){float d=length((u-F)*vec2(a,1.))+(f4(u*vec2(a,1.)*4.+T*.2)-.5)*.5,r=M*M*(a+.9);float m=smoothstep(r,r-.12,d);c=mix(o,w,m)+C3*exp(-abs(d-r+.05)*22.)*(1.-M)*.9;}
  else if(KB<1.5){float l=dot(w,vec3(.33)),z=smoothstep(.35,1.,M);float fk=M>.35&&M<.62?step(.45,n(vec2(M*70.,1.))):1.;c=mix(o*(1.-smoothstep(0.,.33,M)),w,smoothstep(1.-z*1.25,1.12-z*1.25,l*1.4+.08*z+z*z)*fk*step(.34,M));}
  else{float g=f4(vec2(u.x*a*2.2+M*2.4,u.y*3.-M*.6)),e=sin(M*3.1416);float m=smoothstep(.0,.35,M*1.5-.25-u.x*.35+g*.35-.1);c=mix(o,w,clamp(m,0.,1.));c=mix(c,mix(C3,vec3(1),.35)*(L>.5?1.:.85),clamp(smoothstep(.15,.85,g*1.3+e*.45-.35)*e*1.1,0.,.86));}}
 float d=length((u-F)*vec2(a,1.));c+=C2*exp(-d*d*7.)*(.10+.16*P*(.85+.15*sin(T*1.1)))*(L>.5?.3:1.);
 for(int i=0;i<16;i++){float k=float(i);vec2 p=vec2(h(vec2(k,1.)),fract(h(vec2(k,2.))+T*(.006+.01*h(vec2(k,3.)))));p.x+=sin(T*.2+k)*.03;float r=.004+.02*pow(h(vec2(k,4.)),3.);
  c+=C3*smoothstep(r,r*.35,length((u-p)*vec2(a,1.)))*(.10+.12*sin(T*.7+k*2.))*(L>.5?1.4:1.);}
 if(L<.5)c*=1.-.42*pow(length((u-.5)*vec2(1.05,1.1)),2.2);
 c+=(h(gl_FragCoord.xy+fract(T))-.5)/160.;gl_FragColor=vec4(c,1.);}`;
let U1=null,tex={},scene=get('bg2','color');if(!(scene in SCENES))scene='color';
let from=scene,mix=1,cur=null,goal=null,pulse=0;
const lum=c=>.2126*c[0]+.7152*c[1]+.0722*c[2],lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const toHsl=([r,g,b])=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;let H=0;if(d)H=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[H*60,d?d/(1-Math.abs(2*l-1)):0,l]};
const hsl=(H,s,l)=>{H=((H%360)+360)%360;const f=k=>{k=(k+H/30)%12;return l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]};
const rgb=c=>'rgb('+c.map(x=>Math.round(Math.max(0,Math.min(1,x))*255))+')';
/* A computer without a working graphics chip draws this on its processor, and that can lock up the whole browser.
   Those get still colors instead: known by name, by being far too slow, or because the page froze while starting last time. */
const WEAK=6048e5,chosen=get('quality',0);
let shots=0,strikes=0,sharp=0;
const started=()=>localStorage.removeItem('skytry');
function giveUp(remember){
  if(remember)set('weak',Date.now());started();
  const x=gl;U1=null;gl=null;sky?.remove();body.classList.add('lite');x?.getExtension('WEBGL_lose_context')?.loseContext();
}
const byHand=g=>{const e=g.getExtension('WEBGL_debug_renderer_info');return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)))};
addEventListener('pagehide',started);document.addEventListener('visibilitychange',()=>{if(document.hidden)started()});
function openSky(){
  if(!chosen){
    if(get('skytry',0)){giveUp(true);return}
    if(Date.now()-get('weak',0)<WEAK){giveUp();return}
    set("skytry",1);shots=0;
  }
  sky=mk('canvas',{id:'sky'});$('bg').append(sky);gl=sky.getContext('webgl',{antialias:false,alpha:false,failIfMajorPerformanceCaveat:!chosen});tex={};
  if(!chosen&&(!gl||byHand(gl))){giveUp();return}
  if(gl)try{
    const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(p,'p'),2,gl.FLOAT,false,0,0);
    const u={};'R F IA IB T M KA KB G X P L C0 C1 C2 C3 A B'.split(' ').forEach(k=>u[k]=gl.getUniformLocation(p,k));gl.uniform1i(u.A,0);gl.uniform1i(u.B,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);U1=u;
  }catch(e){console.warn('background',e.message);U1=null}
  if(!U1){sky.remove();return}
  /* phones drop the drawing surface when memory is short: show plain colors, then open a new one */
  const me=sky;me.addEventListener('webglcontextlost',()=>{
    if(me!==sky||!U1) return;
    U1=null;me.remove();recolor();losses++;
    const back=()=>{if(document.hidden){setTimeout(back,1500);return}openSky();if(U1){$('bg').style.background='';mix=1;from=scene;firstPhoto()}else if(losses++<12)setTimeout(back,5000)};
    if(losses<12)setTimeout(back,Math.min(30000,800*losses));
  });
}
let losses=0;
function firstPhoto(){if(PHOTOS[scene]){const want=scene;scene=from='color';load(want).then(()=>{if(scene==='color'&&get('bg2','color')===want){scene=want;mix=0}}).catch(()=>{setTimeout(()=>{if(get('bg2','color')===want&&scene==='color'){scene=want;firstPhoto()}},20000)})}}
openSky();
function load(k){
  if(!PHOTOS[k]||tex[k]) return tex[k]||Promise.resolve();
  return tex[k]=new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{
    if(!U1){delete tex[k];return ok()}
    const x=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);
    [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]].forEach(([a,b])=>gl.texParameteri(gl.TEXTURE_2D,a,b));
    tex[k].t=x;tex[k].s=[i.width,i.height];ok()};i.onerror=()=>{delete tex[k];no(Error('That background could not load. Check your connection.'))};i.src=U+PHOTOS[k]+'?w=1600'+Q});
}
const GRADE={album:[.38,.72],amber:[.34,.74],neon:[.68,.5],airy:[.22,1.12]};
let late=0,lates=0,grade=GRADE.album.slice(),t0=0,lastF=0,slow=0,count=0,q=get('quality',0)||.7;
function paintSky(now){
  requestAnimationFrame(paintSky);
  if(!U1||!goal||document.hidden||now-lastF<(window.gliding?64:31)) return;
  const gap=now-lastF;lastF=now;if(window.gliding)slow=count=0;
  if(gap<400&&!window.gliding&&!get('quality',0)&&mix>=1){slow+=gap;if(++count===40){if(slow/40>52&&q>.36)q*=.78;slow=count=0}}
  if(!chosen){
    if(++shots===25)started();
    /* about a second and a half of very slow pictures: draw it much smaller; if that does not help, stop drawing it */
    if(!window.gliding&&gap<5000){late+=gap;if(++lates>=3&&late>1500){
      const each=late/lates;late=lates=0;
      if(each>(mix<1?250:120)){if(strikes++){giveUp(true);recolor();return}sharp=q;q=Math.min(q,.36)}
      else if(strikes){strikes=0;if(each<45&&sharp){q=sharp;sharp=0}}
    }}else late=lates=0;
  }
  const w=Math.round(innerWidth*q),hh=Math.round(innerHeight*q);
  if(sky.width!==w||sky.height!==hh){sky.width=w;sky.height=hh;gl.viewport(0,0,w,hh)}
  if(!still)t0+=Math.min(gap,100)/1000;
  const k=still?1:.07;cur=cur?cur.map((c,i)=>lerp(c,goal[i],k)):goal;grade=lerp(grade,GRADE[mood],k);
  if(mix<1)mix=still?1:Math.min(1,mix+Math.min(gap,60)/(scene==='color'?1500:2200));
  pulse+=((playing?1:0)-pulse)*.04;
  const bind=(slot,name,size)=>{const x=tex[name];gl.activeTexture(slot);if(x?.t)gl.bindTexture(gl.TEXTURE_2D,x.t);gl.uniform2f(size,...(x?.s||[1,1]))};
  bind(gl.TEXTURE0,from,U1.IA);bind(gl.TEXTURE1,scene,U1.IB);
  const r=stage.getBoundingClientRect();
  gl.uniform2f(U1.R,w,hh);gl.uniform2f(U1.F,r.width?(r.left+r.width/2+shift.x)/innerWidth:.5,1-(r.top+r.height/2+shift.y)/innerHeight);
  gl.uniform1f(U1.T,t0+20);gl.uniform1f(U1.M,mix);gl.uniform1f(U1.KA,SCENES[from]);gl.uniform1f(U1.KB,SCENES[scene]);
  gl.uniform1f(U1.G,grade[0]);gl.uniform1f(U1.X,grade[1]);gl.uniform1f(U1.P,pulse);gl.uniform1f(U1.L,mood==='airy'?1:0);
  cur.forEach((c,i)=>gl.uniform3f(U1['C'+i],...c));gl.drawArrays(gl.TRIANGLES,0,3);
}
requestAnimationFrame(paintSky);

/* ---------- colors from the album ---------- */
let mood=get('mood','album');if(!GRADE[mood])mood='album';
let pal=[[.1,.07,.06],[.42,.2,.12],[.82,.48,.2],[1,.84,.6]],palKey='';
const pals={};
function sample(url){
  if(pals[url]) return Promise.resolve(pals[url]);
  return new Promise(ok=>{const i=new Image();i.crossOrigin='anonymous';i.onerror=()=>ok(null);i.onload=()=>{try{
    const c=document.createElement('canvas');c.width=c.height=36;const x=c.getContext('2d');x.drawImage(i,0,0,36,36);const d=x.getImageData(0,0,36,36).data,b={};
    for(let k=0;k<d.length;k+=4){const m=b[(d[k]>>5)+'.'+(d[k+1]>>5)+'.'+(d[k+2]>>5)]||=[0,0,0,0];m[0]+=d[k];m[1]+=d[k+1];m[2]+=d[k+2];m[3]++}
    const all=Object.values(b).map(m=>{const c=m.slice(0,3).map(v=>v/m[3]/255),z=Math.max(...c)-Math.min(...c);return{c,w:Math.sqrt(m[3])*(.25+z*1.6)}}).sort((m,n)=>n.w-m.w),out=[];
    for(const m of all){if(out.every(o=>Math.hypot(...o.map((v,j)=>v-m.c[j]))>.24))out.push(m.c);if(out.length===4)break}
    while(out.length<4){const l=toHsl(out[0]||[.4,.3,.25]);out.push(hsl(l[0]+out.length*14,Math.min(1,l[1]*1.05),[0,.62,.2,.8][out.length]))}
    ok(pals[url]=out.sort((m,n)=>lum(m)-lum(n)))}catch{ok(null)}};i.src=url.startsWith('data:')?url:url+'?c'});
}
function recolor(){
  const s=pal.map(toHsl),vivid=s.slice().sort((a,b)=>b[1]*(1-Math.abs(b[2]-.5))-a[1]*(1-Math.abs(a[2]-.5)))[0],grey=vivid[1]<.14,H=grey?32:vivid[0];let acc;
  if(mood==='amber'){goal=[[.09,.045,.025],[.40,.18,.07],[.83,.46,.15],[1,.82,.54]].map((c,i)=>lerp(c,pal[i],.14));acc=[1,.75,.4]}
  else if(mood==='neon'){const N=grey?310:[325,285,190,150,12].sort((a,b)=>Math.min(Math.abs(a-H),360-Math.abs(a-H))-Math.min(Math.abs(b-H),360-Math.abs(b-H)))[0];goal=[[.022,.016,.06],hsl(N+38,.8,.2),hsl(N,1,.54),hsl(N+165,1,.7)];acc=hsl(N,1,.68)}
  else if(mood==='airy'){goal=[hsl(H,grey?.2:.24,.6),grey?hsl(34,.3,.78):hsl(s[1][0],Math.min(.34,s[1][1]),.78),grey?hsl(38,.5,.88):hsl(s[2][0],Math.min(.6,s[2][1]),.88),[1,.985,.95]];acc=hsl(H,grey?.5:.65,.36)}
  else if(grey){goal=[[.075,.05,.035],[.25,.15,.095],[.60,.39,.23],[.93,.81,.64]].map((c,i)=>lerp(c,pal[i],.16));acc=[.97,.76,.49]}
  else{goal=[hsl(s[0][0],Math.min(1,s[0][1]*1.1),Math.min(.13,s[0][2])),hsl(s[1][0],Math.min(1,s[1][1]*1.25),Math.max(.2,Math.min(.38,s[1][2]))),hsl(H,Math.min(1,vivid[1]*1.25),Math.max(.44,Math.min(.6,vivid[2]))),hsl(s[3][0],Math.min(1,s[3][1]*1.1),Math.max(.7,Math.min(.86,s[3][2])))];acc=hsl(H,Math.max(.6,vivid[1]),.7)}
  const st=body.style;st.setProperty('--acc',rgb(acc));st.setProperty('--on',lum(acc)>.36?'#171008':'#ffffff');
  if(mood!=='airy'){const k=lerp(goal[0],goal[1],.3).map(v=>v*.75);st.setProperty('--card',rgb(k).replace('rgb','rgba').replace(')',',.84)'))}else st.removeProperty('--card');
  body.dataset.mood=mood;
  if(!U1){const c=goal.map(rgb),soft=(i,a)=>c[i].replace('rgb','rgba').replace(')',','+a+')');
    $('bg').style.background=!body.classList.contains('lite')?'linear-gradient('+c.join(',')+')':PHOTOS[scene]?'linear-gradient('+soft(0,.45)+','+soft(0,.6)+'),url('+U+PHOTOS[scene]+'?w=1600'+Q+') center/cover '+c[0]
      :'radial-gradient(ellipse 60% 70% at 22% 18%,'+soft(2,.55)+',#0000),radial-gradient(ellipse 55% 75% at 84% 34%,'+soft(1,.95)+',#0000),radial-gradient(ellipse 70% 45% at 52% 104%,'+soft(2,.4)+',#0000),linear-gradient('+c[1]+','+c[0]+')'}
}
recolor();

/* ---------- shelves and layout ---------- */
let ledge=get('ledge','wood');body.dataset.ledge=ledge;
const lab=mk('div',{className:'lab'}),vin=mk('div',{className:'vin'},lab),arm=mk('div',{className:'arm'},mk('i')),deck=mk('div',{id:'deck'},mk('div',{className:'pl'}),mk('div',{className:'pt'},vin),arm);
stage.append(deck);
const shift={x:0,y:0};
function layout(){
  const S=recSize(),wide=innerWidth>innerHeight*1.05&&innerHeight>500,table=ledge==='table';
  body.classList.toggle('tall',!wide);
  shift.x=table&&wide?-innerWidth*.17:0;shift.y=table&&!wide?-Math.max(0,Math.min(S*.3,innerHeight<=innerWidth?S:stage.clientHeight/2-S*.57-(body.classList.contains('manyshelves')?120:74))):0;
  body.style.setProperty('--sx',shift.x+'px');body.style.setProperty('--sy',shift.y+'px');kick();
}
addEventListener('resize',layout);
new ResizeObserver(()=>layout()).observe(stage);
let hopAt=0;
const hop=d=>{const t=(performance.now()-hopAt)/1000-Math.min(d,5)*.045;if(t<0||t>.85)return 0;return t<.52?4*(t/.52)*(1-t/.52)*.17:4*((t-.52)/.33)*(1-(t-.52)/.33)*.035};
function bounce(){
  if(still) return;
  hopAt=performance.now();setTimeout(tick,520);
  const f=()=>{render();if(performance.now()-hopAt<1200)requestAnimationFrame(f)};f();
}
const before=render;
render=function(){
  const S=recSize(),plain=get2('style')==='flip',table=ledge==='table'&&!body.classList.contains('tall');
  if(!plain) before();
  [...$('recs').children].forEach((el,i)=>{
    const d=i-pos-(window.guestGap&&i<=window.guestAt?window.guestGap:0),A=Math.abs(d);if(plain&&A>7&&el.hidden)return;const up=hop(A)*S;
    if(!plain){el.style.translate=up?'0 '+-up+'px':'';return}
    const a=Math.min(A,1),g=Math.sign(d),far=Math.max(0,A-1),deep=window.shelfDepth?Math.min(far,6):0,size=(1-a*.38)*(1-deep*.075),x=g*(a*S*.9+(far-deep*deep*.036)*S*.52),arc=Math.sin(Math.min(1,a)*Math.PI)*S*.07;
    el.style.translate='';
    el.style.transform=`translate3d(${x}px,${S*(1-size)/2-arc-up}px,${(1-a)*30}px) rotateY(${-g*a*20}deg) scale(${size})`;
    el.style.zIndex=KIND==='Computer'?1000-Math.round(A*10):1000-Math.round(A)*2-(d>0);el.classList.remove('as-spine');
    el.style.opacity=table&&d>0?Math.max(0,1-d*1.6):'';el.hidden=A>7||(table&&d>.8);
  });
};
let styleNow=get('style','flip');const get2=()=>styleNow;
const drawn=draw;
draw=function(){
  drawn();
  [...$('recs').children].forEach((r,i)=>{const m=mk('span',{className:'mirror'});m.style.backgroundImage='url("'+(shelf[i].img||BLANK)+'")';r.append(m)});
  layout();
};

/* ---------- top buttons and sheets ---------- */
const sheets=[];
/* panels wait off screen; nothing may scroll the page over to them */
$('app').addEventListener('scroll',()=>{$('app').scrollLeft=$('app').scrollTop=0});stage.addEventListener('scroll',()=>{stage.scrollLeft=stage.scrollTop=0});
function sheet(id,name){
  const box=mk('div'),s=mk('aside',{id,className:'sheet'},mk('div',{className:'hd'},mk('h2',{textContent:name}),mk('button',{textContent:'Close',onclick:()=>open(null)})),box);
  s.setAttribute('aria-label',name);s.inert=true;$('app').append(s);sheets.push(s);return[s,box];
}
function open(s){sheets.forEach(x=>x.inert=!x.classList.toggle('open',x===s&&!x.classList.contains('open')));body.classList.toggle('paneled',sheets.some(x=>x.classList.contains('open')));if(s)head.hidden=true}
const top=(label,d,right,fn)=>{const b=mk('button',{className:'top',title:label,innerHTML:icon(d),onclick:fn});b.setAttribute('aria-label',label);b.style.right=right+'px';$('app').append(b)};
stage.addEventListener('pointerdown',()=>open(null));
$('more').addEventListener('click',()=>open(null));

const [lookS,lookB]=sheet('looks','Change the look');
function choices(title,list,now,pickFn){
  const g=mk('div',{className:'opts'});g.dataset.k=title;
  list.forEach(([v,name,bg])=>{const i=mk('i');i.style.background=bg;if(bg.startsWith('url'))i.style.backgroundSize='cover';
    const b=mk('button',{onclick:()=>{[...g.children].forEach(x=>x.setAttribute('aria-pressed',x===b));pickFn(v)}},i,name);b.dataset.v=v;b.setAttribute('aria-pressed',v===now);g.append(b)});
  lookB.append(mk('h3',{textContent:title}),g);
}
const thumb=k=>'url('+U+PHOTOS[k]+'?w=300'+Q+') center/cover';
choices('Background',[['color','Living color','radial-gradient(circle at 25% 30%,#ff8a5c,#0000 55%),radial-gradient(circle at 80% 70%,#5b6bff,#0000 60%),#a03a86'],['room','Living room',thumb('room')],['cafe','Coffee shop',thumb('cafe')],['lake','Mountain lake','linear-gradient(#5b7fb5,#ffc58f 48%,#38506e 50%,#1b2c42)'],['rain','Rainy night',thumb('rain')],['ocean','Ocean waves','radial-gradient(circle at 74% 36%,#fff3cf 0 7%,#ffcf8a88 8%,#0000 34%),linear-gradient(#ff9d6e,#ffd49a 52%,#2f7f93 54%,#0f3450)'],['smoke','Drifting smoke','radial-gradient(ellipse 30% 90% at 35% 80%,#d6b6ff99,#0000 70%),radial-gradient(ellipse 26% 80% at 64% 40%,#7d8cff99,#0000 70%),#120d22'],['city','City lights','radial-gradient(circle at 22% 78%,#ffcf7acc 0 6%,#0000 7%),radial-gradient(circle at 68% 84%,#ff8f6bbb 0 8%,#0000 9%),repeating-linear-gradient(90deg,#141a33 0 13px,#0000 13px 21px,#1c2446 21px 31px) 0 100%/100% 62% no-repeat,linear-gradient(#131a3a,#5a4a86)'],['stars','Starry sky','radial-gradient(circle at 20% 30%,#fff 0 1.5%,#0000 2%),radial-gradient(circle at 60% 18%,#fff 0 1.2%,#0000 2%),radial-gradient(circle at 82% 48%,#fff 0 1.6%,#0000 2%),radial-gradient(circle at 40% 62%,#fff 0 1%,#0000 2%),linear-gradient(120deg,#0000 35%,#b9a6ff55 50%,#0000 65%),linear-gradient(#0a0e2a,#2b2a5e)']],scene,async v=>{
  if(v===scene) return;
  try{await load(v)}catch(e){say(e.message);return}
  from=scene;scene=v;set('bg2',v);mix=0;if(!U1)recolor();setTimeout(bounce,still?0:650);
});
choices('Color',[['album','From the album','linear-gradient(100deg,#e4572e,#f3a712 40%,#29335c 75%,#669bbc)'],['amber','Warm amber','linear-gradient(100deg,#3a1a0a,#b5651d,#ffd08a)'],['neon','Neon night','linear-gradient(100deg,#0a0618,#ff2bd6 55%,#22e6ff)'],['airy','Bright and airy','linear-gradient(100deg,#bfe0ee,#fff6e6,#ffd9cf)']],mood,v=>{mood=v;set('mood',v);recolor();bounce()});
choices('Shelf',[['wood','Wood shelf','linear-gradient(#0000 60%,#c98d52 61% 74%,#5b3318 75% 80%,#0000 81%),#7f7f7f33'],['glass','Lit glass','linear-gradient(#0000 62%,#fff 63% 67%,#8fd3ff 68%,#0000 95%),#7f7f7f33'],['float','Floating','radial-gradient(ellipse 34% 9% at 50% 84%,#000a,#0000),linear-gradient(90deg,#0000 38%,#ffb36b 38% 62%,#0000 62%) 0 9px/100% 26px no-repeat,#7f7f7f33'],['milk','Milk crate','linear-gradient(#0000 48%,#e9b04a 49% 54%,#0000 55%),radial-gradient(circle,#0000 34%,#e9b04a 37%) 50% 100%/14px 14px,#7f7f7f33'],['wall','Wall ledge','linear-gradient(#0000 60%,#fff 61% 65%,#d9d2c7 66% 74%,#0006 75%,#0000 95%),#8a8378'],['case','Lit cabinet','linear-gradient(#5b3a22 0 9%,#ffdf9e 10% 13%,#0000 45%),linear-gradient(#0000 76%,#6b4529 77% 88%,#0000 89%),#3a2616'],['table','Record player','radial-gradient(circle at 50% 50%,#ffb36b 0 9px,#111 10px 25px,#0000 26px),linear-gradient(#8a5730,#5b3318)']],ledge,v=>{
  if(v===ledge) return;
  ledge=v;set('ledge',v);body.dataset.ledge=v;layout();bounce();
  if(!still)$('plank').animate([{transform:'translateY(70px)',opacity:0},{transform:'translateY(-7px)',opacity:v==='float'?0:1,offset:.7},{transform:'none'}],{duration:620,easing:'ease-out'});
});
choices('Records',[['match','Color of the album','conic-gradient(from 20deg,#ffffff66,#0000 30deg,#0000 180deg,#ffffff66 210deg,#0000 240deg),radial-gradient(circle at 50% 50%,#1a1a1a 0 4px,#f6e3c1 5px 15px,#e4572e 16px 25px,#0000 26px),#7f7f7f33'],['black','Classic black','radial-gradient(circle at 50% 50%,#eee 0 3px,#e4572e 4px 14px,#111 15px 25px,#0000 26px),#7f7f7f33']],get('vinyl','match'),v=>{set('vinyl',v);body.dataset.vinyl=v;window.paintVinyl?.()});body.dataset.vinyl=get('vinyl','match');
const riders=mk('select',{onchange:e=>set('rider',e.target.value)});
[['mix','Surprise me each time'],['dirt','Dirt bike'],['road','Road bike'],['surf','Surfer'],['ski','Skier']].forEach(([v,n])=>riders.append(new Option(n,v)));riders.value=get('rider','mix');riders.setAttribute('aria-label','Rider');
const pick=[...head.querySelectorAll('select')].find(x=>x.querySelector('[value=crate]'));
if(pick){pick.querySelector('[value=flip]').textContent='Side by side';pick.addEventListener('change',()=>{styleNow=pick.value;bounce()})}
const auto=mk('input',{type:'checkbox',checked:get('auto',true),onchange:()=>{set('auto',auto.checked);wake()}});
lookB.append(mk('h3',{textContent:'Album layout'}),pick||'',mk('h3',{textContent:'Rider for albums not on your shelf'}),riders,mk('label',{},'Turn into a display after a minute',auto));
lookB.querySelectorAll('select').forEach(x=>x.style.cssText='width:100%;border-radius:14px;min-height:44px');
top('Change the look','M12 3a9 9 0 1 0 0 18c1.7 0 2-1.200 1.500-2.300c-.700-1.700.300-2.700 2-2.700h2.500a3 3 0 0 0 3-3c0-5.500-4-10-9-10M7.500 11h0M10.500 7.500h0M15 8h0',68,()=>open(lookS));

/* ---------- queue ---------- */
const [qS,qB]=sheet('queue','Up next');
const qi=mk('input',{placeholder:'Find a song to add',enterKeyHint:'search',autocomplete:'off',spellcheck:false}),qf=mk('form',{id:'qf'},qi,mk('button',{textContent:'Search'})),qr=mk('div'),ql=mk('div');
qi.setAttribute('aria-label','Find a song to add');qB.append(qf,qr,ql);
const song=(t,extra)=>{const i=new Image();i.src=(t.album?.images?.length?t.album.images:t.images||[]).at(-1)?.url||BLANK;i.alt='';return mk('div',{className:'sg'},i,mk('div',{},mk('b',{textContent:t.name}),mk('small',{textContent:(t.artists||[]).map(x=>x.name).join(', ')||t.show?.name||''})),extra||'')};
const enqueue=uri=>api('/me/player/queue?uri='+encodeURIComponent(uri),{method:'POST'});
async function fillQueue(){
  try{
    const r=await api('/me/player/queue'),l=r?.queue||[];
    ql.replaceChildren(...(r?.currently_playing?[mk('h3',{textContent:'Playing now'}),song(r.currently_playing)]:[]),mk('h3',{textContent:'Next'}),...(l.length?l.slice(0,20).map(t=>song(t)):[mk('p',{textContent:'Nothing is lined up. Search above, or flip an album and tap + beside a song.'})]));
  }catch(e){ql.replaceChildren(mk('p',{textContent:'The queue could not load. '+e.message}))}
}
let qT=0,qN=0;
qi.oninput=()=>{clearTimeout(qT);qN++;qT=setTimeout(()=>qi.value.trim().length===1||songs(),qi.value.trim()?350:0)};
qf.onsubmit=e=>{e.preventDefault();clearTimeout(qT);songs()};
async function songs(){const n=++qN;try{
  const v=qi.value.trim();if(!v){qr.replaceChildren();return}
  const l=(await api('/search?type=track&limit=6&q='+encodeURIComponent(v))).tracks.items;if(n!==qN) return;
  qr.replaceChildren(...(l.length?l.map(t=>{const b=mk('button',{textContent:'Add'});b.setAttribute('aria-label','Add '+t.name+' to the queue');b.onclick=run(async()=>{await enqueue(t.uri);b.textContent='Added';b.disabled=true;setTimeout(fillQueue,700)});return song(t,b)}):[mk('p',{textContent:'No songs found. Try the artist name too.'})]));
}catch(e){if(n===qN)qr.replaceChildren(mk('p',{textContent:e.message}))}}
const qb=mk('button',{id:'qb',title:'Up next',innerHTML:icon('M4 6h16M4 12h10M4 18h10M18 11v7M14.500 14.500h7'),onclick:()=>{open(qS);if(qS.classList.contains('open'))fillQueue()}});qb.setAttribute('aria-label','Up next');
$('mic').before(qb);
const sides=$('ctl').querySelectorAll('span');sides[1].prepend($('rnd'));$('jump').hidden=true;
Object.assign($('art'),{tabIndex:0,title:'Go to this album',alt:'Go to the album that is playing',onclick:()=>{open(null);$('jump').click()},onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('art').click()}}});$('art').setAttribute('role','button');$('art').style.cursor='pointer';
new MutationObserver(()=>{
  $('recs').querySelectorAll('.back:not(.lyr)').forEach(b=>{
    const rec=b.closest('.rec'),a=shelf[[...$('recs').children].indexOf(rec)],acts=b.querySelector('.acts');if(!a) return;
    if(acts&&!acts.querySelector('.qa')){const x=mk('button',{className:'qa',textContent:'Queue album'});x.onclick=run(async()=>{x.disabled=true;try{for(const t of await tracksOf(a.id))await enqueue(t.uri);say('Queued '+a.name);setTimeout(()=>say(''),2500)}finally{x.disabled=false}});acts.children[0]?.after(x)}
    b.querySelectorAll('.t').forEach((t,i)=>{
      if(t.parentElement.className==='tr') return;
      const w=mk('div',{className:'tr'}),p=mk('button',{className:'q',textContent:'+',title:'Add to queue'});p.setAttribute('aria-label','Add '+t.children[1].textContent+' to the queue');
      p.onclick=run(async()=>{const s=cache[a.id][i];await enqueue(s.uri);p.textContent='✓';say('Added '+s.name+' to the queue');setTimeout(()=>{p.textContent='+';say('')},2500)});
      t.before(w);w.append(t,p);
    });
  });
}).observe($('recs'),{childList:true,subtree:true});

/* ---------- tap once to flip ---------- */
tapped=function(d){
  const r=$('recs').children[target],f=r?.querySelector('.flip');
  if(f?.classList.contains('on')&&d.el!==r){f.classList.remove('on');go(target);return}
  if(d.el&&d.el!==r){go([...$('recs').children].indexOf(d.el));return}
  if(d.el)flip();
  go(target);
};
stage.addEventListener('click',e=>{const b=e.target.closest('.back');if(b&&!b.classList.contains('lyr')&&!e.target.closest('button,.tr'))flip()});

/* ---------- all records, drag to reorder ---------- */
const grid=mk('dialog',{id:'grid'});$('app').append(grid);
const plain=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’.]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
window.findShelf=()=>{if(!shelf.length){say('Your shelf is empty');return}document.querySelector('.top[title="All records"]').click();$('gq')?.focus()};
let held=null,skip=false;
top('All records','M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',122,()=>{
  open(null);
  const list=mk('div',{className:'g'},...shelf.map((a,i)=>{const t=tile(a,()=>{if(skip){skip=false;return}grid.close();window.touched=Date.now();go(shelf.indexOf(a))});t.dataset.id=a.id;return t}));
  const none=mk('p',{textContent:'Nothing on this shelf matches.',hidden:true}),seek=mk('input',{type:'search',id:'gq',placeholder:'Find on this shelf',enterKeyHint:'go',spellcheck:false,autocomplete:'off',oninput:()=>{
    const q=plain(seek.value).split(' ').filter(Boolean);let n=0;
    [...list.children].forEach((x,i)=>{const a=shelf[i],hit=q.every(w=>plain(a.name+' '+a.by).split(' ').some(p=>p.startsWith(w))||plain(a.name+' '+a.by).includes(w));x.hidden=!hit;n+=hit});none.hidden=!!n;
  },onkeydown:e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('.al:not([hidden]) button')?.click()}}});
  seek.setAttribute('aria-label','Find on this shelf');seek.hidden=shelf.length<2;
  grid.replaceChildren(mk('button',{className:'x',textContent:'Close',onclick:()=>grid.close()}),mk('h2',{textContent:shelf.length+(shelf.length===1?' record':' records')}),mk('p',{textContent:'Tap one to go to it. Hold and drag to rearrange your shelf.'}),seek,none,list);
  grid.showModal();
});
function lift(e,x){
  const r=x.getBoundingClientRect(),c=x.cloneNode(true);c.classList.add('held');Object.assign(c.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px'});
  grid.append(c);x.classList.add('gone');held={x,c,x0:e.clientX,y0:e.clientY,cx:e.clientX,cy:e.clientY};navigator.vibrate?.(15);requestAnimationFrame(edge);
}
/* near the top or bottom the list keeps moving while the finger rests there */
let edgeAt=0,part=0;
function edge(now){
  if(!held){edgeAt=part=0;return}
  /* measured by time, so a busy tablet scrolls as fast as a quick one */
  const beat=edgeAt?Math.min(6,(now-edgeAt)/16.7):1;edgeAt=now;
  const y=held.cy,v=y<100?-(100-y)/7:y>innerHeight-100?(y-innerHeight+100)/7:0;
  if(v){const t=grid.scrollTop;part+=v*beat;const go_=Math.trunc(part);part-=go_;grid.scrollTop+=go_;if(grid.scrollTop!==t)around(held.cx,held.cy)}
  requestAnimationFrame(edge);
}
let press=null;
grid.addEventListener('pointerdown',e=>{const x=e.target.closest('.g .al');skip=false;if(!x||e.button||$('gq')?.value.trim())return;press={x,e,t:e.pointerType==='mouse'?0:setTimeout(()=>{if(press){lift(press.e,x);press=null}},260)}});
addEventListener('pointermove',e=>{
  if(press){const m=Math.hypot(e.clientX-press.e.clientX,e.clientY-press.e.clientY);if(m>7){if(press.t){clearTimeout(press.t);press=null}else{lift(press.e,press.x);press=null}}else if(press.t)press.e=e}
  if(!held) return;
  held.cx=e.clientX;held.cy=e.clientY;held.c.style.translate=e.clientX-held.x0+'px '+(e.clientY-held.y0)+'px';
  around(e.clientX,e.clientY);
});
function around(cx,cy){
  const o=document.elementFromPoint(cx,cy)?.closest('.g .al');if(!o||o===held.x||o.moving) return;
  const all=[...o.parentElement.children],old=new Map(all.map(k=>[k,k.getBoundingClientRect()]));
  if(all.indexOf(held.x)<all.indexOf(o))o.after(held.x);else o.before(held.x);
  all.forEach(k=>{const a=old.get(k),b=k.getBoundingClientRect();if(k!==held.x&&(a.left!==b.left||a.top!==b.top)){k.moving=true;setTimeout(()=>k.moving=false,170);k.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}],{duration:200,easing:'ease-out'})}});
}
const drop=()=>{
  if(press){clearTimeout(press.t);press=null}
  if(!held) return;
  const ids=[...grid.querySelectorAll('.g .al')].map(x=>x.dataset.id),now=shelf[target]?.id;
  const {c,x}=held;held=null;
  const a=c.getBoundingClientRect(),b=x.getBoundingClientRect(),t=c.style.translate.split(' ').map(parseFloat),dx=(t[0]||0)+b.left+b.width/2-a.left-a.width/2,dy=(t[1]||0)+b.top+b.height/2-a.top-a.height/2;
  c.animate([{translate:c.style.translate||'0px 0px'},{translate:dx+'px '+dy+'px',rotate:'0deg',scale:1}],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:230,easing:'cubic-bezier(.2,1.15,.4,1)',fill:'forwards'}).finished.catch(()=>{}).then(()=>{c.remove();x.classList.remove('gone')});
  skip=true;setTimeout(()=>skip=false,60);
  const old=shelf.map(a=>a.id);if(ids.join()===old.join()) return;
  const order=(l,k)=>{const n=a=>{const i=l.indexOf(a.id);return i<0?1e6:i};shelf.sort((a,b)=>n(a)-n(b));set('shelf',shelf);target=pos=Math.max(0,shelf.findIndex(a=>a.id===k));last=-1;draw()};
  order(ids,now);window.onRearrange?.();
  window.offerBack?.('Moved '+(shelf.find(a=>a.id===x.dataset.id)?.name||'an album'),()=>{
    order(old,shelf[target]?.id);const g=grid.querySelector('.g');if(g)old.forEach(id=>{const t=[...g.children].find(c=>c.dataset.id===id);if(t)g.append(t)});
  });
};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
grid.addEventListener('touchmove',e=>{if(held)e.preventDefault()},{passive:false});
grid.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- display mode ---------- */
const amb=mk('div',{id:'amb'},mk('b'),mk('span'));$('app').append(amb);
let lock=null,asking=0,active=Date.now(),full=false;
async function wake(){
  const want=!document.hidden&&(body.classList.contains('listen')||(auto.checked&&!!playing));
  try{if(want&&!lock){if(!navigator.wakeLock||Date.now()<asking)return;asking=Date.now()+30000;lock=await navigator.wakeLock.request('screen');asking=0;lock?.addEventListener('release',()=>lock=null)}else if(!want&&lock){const l=lock;lock=null;await l.release()}}catch{lock=null}
}
function listen(v,big){
  if(v===body.classList.contains('listen')) return;
  body.classList.toggle('listen',v);open(null);head.hidden=true;
  if(v&&big&&!document.fullscreenElement){full=true;document.documentElement.requestFullscreen?.()?.catch(()=>{})}
  if(!v&&full){full=false;if(document.fullscreenElement)document.exitFullscreen()}
  wake();setTimeout(layout,60);setTimeout(layout,700);
}
top('Display mode','M3 5h18v11H3zM8 20h8M12 16v4',176,()=>listen(true,true));
const OUT='M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',IN='M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5';
if(document.fullscreenEnabled&&!matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches){
  const flip=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>say('This browser would not go full screen'));
  top('Full screen',OUT,230,flip);
  const b=document.querySelector('.top[title="Full screen"]'),m=mk('button',{textContent:'Full screen',onclick:()=>{head.hidden=true;flip()}});b.id='fs';m.id='fsm';head.insertBefore(m,$('look'));
  addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement,t=on?'Leave full screen':'Full screen';b.innerHTML=icon(on?IN:OUT);b.title=(m.querySelector('span')||m).textContent=t;b.setAttribute('aria-label',t);setTimeout(layout,150)});
}
addEventListener('pointerdown',e=>{active=Date.now();if(body.classList.contains('listen')){e.stopPropagation();e.preventDefault();listen(false)}},true);
['pointermove','keydown','wheel'].forEach(k=>addEventListener(k,()=>active=Date.now(),{passive:true}));
addEventListener('keydown',e=>{if(e.key==='Escape'){listen(false);open(null)}});
addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full)listen(false)});
document.addEventListener('visibilitychange',()=>{active=Date.now();wake()});

/* ---------- keep everything in step with the album on show ---------- */
let was='',wasSong='';
setInterval(()=>{
  if($('app').hidden) return;
  const g=document.querySelector('#guest'),a=shelf[Math.max(0,Math.min(shelf.length-1,Math.round(pos)))],img=window.skyCover||(g?g.querySelector('.cover').getAttribute('src'):a?.img);
  if(img&&img!==palKey&&!window.gliding){palKey=img;sample(img).then(p=>{if(p&&palKey===img){pal=p;recolor()}})}
  const t=$('now').children[0].textContent,b=$('now').children[1].textContent;
  if(g){$('title').textContent=t;$('by').textContent=b}
  else if(was==='g'){$('title').textContent=a?.name||'';$('by').textContent=a?.by||''}
  was=g?'g':'';
  amb.children[0].textContent=t;amb.children[1].textContent=b;
  deck.classList.toggle('on',!!playing);
  const s=$('seek');deck.style.setProperty('--arm',playing?23+22*Math.min(1,window.sideAt?.(+s.value)??s.value/(+s.max||1))+'deg':'0deg');
  if(t!==wasSong){wasSong=t;const how=window.sideTurn?.()||'swap',name=()=>lab.textContent=t.slice(0,18);if(how==='swap'){vin.classList.add('off');setTimeout(()=>{name();vin.classList.remove('off')},500)}else setTimeout(name,how==='turn'?600:0);if(qS.classList.contains('open'))setTimeout(fillQueue,500)}
  wake();
  if(auto.checked&&playing&&Date.now()-active>60000&&!document.querySelector('dialog[open],.sheet.open,.flip.on')&&!body.classList.contains('listen'))listen(true,false);
},300);
firstPhoto();
window.shelfUI={mk,icon,sheet,open,lookB,sample,toHsl,hsl,rgb,lum,silk:on=>{const v=on?'color':get('bg2','color');if(v!==scene&&v in SCENES){from=scene;scene=v;mix=0}}};
draw();
})();
