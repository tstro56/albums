import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
CHK="""(()=>{const bad=[],W=innerWidth,H=innerHeight,r=e=>e.getBoundingClientRect(),v=(e)=>getComputedStyle(e);const b=r($('bar'));
if(b.left<-1||b.right>W+1||b.bottom>H+1||b.top<0)bad.push('player off screen '+[b.left,b.top,b.right,b.bottom].map(Math.round));if(+v($('bar')).opacity<.95)bad.push('player faded');
const L=document.querySelectorAll('.spun,.leaving,#fly,.held').length;if(L)bad.push(L+' leftovers');const G=document.querySelectorAll('#guest');if(G.length>1)bad.push('two guests');if(G[0]&&+v(G[0]).opacity<.95)bad.push('guest invisible');
if(+v($('art')).opacity<.95&&$('art').getAttribute('src'))bad.push('art invisible');if(document.scrollingElement.scrollLeft||document.scrollingElement.scrollTop||$('app').scrollTop||$('app').scrollLeft)bad.push('page scrolled');
const f=document.querySelector('.front-most .front');if(shelf.length&&!G[0]){if(!f)bad.push('no front album');else{const q=r(f);if(q.width<60||q.left<-20||q.right>W+20||q.top<-10)bad.push('front album off '+[q.left,q.top,q.right,q.bottom].map(Math.round));if(+v($('recs')).opacity<.95)bad.push('shelf invisible')}
 if(Math.abs(pos-target)>.01)bad.push('shelf not settled '+pos+'/'+target);if($('title').textContent!==(shelf[target]?.name||''))bad.push('wrong title '+$('title').textContent+' vs '+shelf[target]?.name)}
if($('now').children[0].textContent!==NAME)bad.push('player shows '+$('now').children[0].textContent+' but playing '+NAME);
if($('recs').children.length!==shelf.length)bad.push('shelf count');if(!document.querySelector('#sky'))bad.push('no background');if(shelf.length>1&&!G[0]&&getComputedStyle($('recs')).opacity>.9){const g=i=>$('recs').children[i]?.querySelector('.front').getBoundingClientRect(),m=g(target);for(const k of [-1,1]){const q=g(target+k);if(q&&m){const z=k*((q.left+q.width/2)-(m.left+m.width/2))/m.width;if(z<.25||z>1.8)bad.push('neighbor off '+k+' '+z.toFixed(2))}}}return bad})()"""
async def run(b,dev,seed,steps,faults=True,n=24):
    rnd=random.Random(seed);s=Spot(n);s.store(range(n));pg=await page(b,s,dev,shelf=range(n),wait=3500);touch=dev!='desktop';vp=DEV[dev]['viewport'];W,Hh=vp['width'],vp['height'];log=[];found=[]
    J=pg.evaluate
    await J("$('look').style.display='none';document.querySelector('#shelves input[type=checkbox]').click();0") if 'SHELVES' in sys.argv else await J("$('look').style.display='none'")
    async def tap(x,y):
        if touch: await pg.touchscreen.tap(x,y)
        else: await pg.mouse.click(x,y)
    for k in range(steps):
        a=rnd.choices(['button','stage','swipe','skip','server','fault','key','drag','flip'],[34,12,14,10,6,3 if faults else 0,4,4,6])[0];what=a
        try:
            if a=='button':
                l=await J("(()=>[...document.querySelectorAll('button,select,label,input[type=range]')].map(e=>{const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(!r.width||x<0||y<0||x>innerWidth||y>innerHeight||e.disabled)return 0;const t=document.elementFromPoint(x,y);if(!t||!(e===t||e.contains(t)))return 0;const n=(e.title||e.textContent||e.id).trim().slice(0,30);return /classic|Sign in|ull screen|Copy my|copied|Load a/.test(n)?0:[n,x,y]}).filter(Boolean))()")
                if l: n_,x,y=rnd.choice(l);what='button '+n_;await tap(x,y)
            elif a=='stage': await tap(rnd.uniform(5,W-5),rnd.uniform(5,Hh*.7))
            elif a in('swipe','drag'):
                x,y=rnd.uniform(W*.1,W*.9),rnd.uniform(Hh*.15,Hh*.6);dx=rnd.uniform(-W*.6,W*.6)if a=='swipe' else 0;dy=0 if a=='swipe' else rnd.uniform(50,300)
                await pg.mouse.move(x,y);await pg.mouse.down();
                for i in range(1,5): await pg.mouse.move(x+dx*i/4,y+dy*i/4)
                await pg.mouse.up()
            elif a=='skip':
                for _ in range(rnd.randint(1,5)): await J("d=>$(d).click()",rnd.choice(['next','next','prev']));await pg.wait_for_timeout(rnd.randint(0,200))
            elif a=='server': s.i+=1;s.t0=time.time();s.pos=0
            elif a=='fault': s.fault=rnd.choice(['offline','500','429']);await pg.wait_for_timeout(1500);s.fault=None
            elif a=='key': await pg.keyboard.press(rnd.choice(['ArrowRight','ArrowLeft','Enter','Escape','Tab','Space']))
            elif a=='flip': await J("flip()")
        except Exception as e:
            if 'Timeout' not in str(e): found.append((k,what,'ACTION '+str(e)[:120]))
        log.append(what);await pg.wait_for_timeout(rnd.randint(20,260))
        if pg.errs: found.append((k,log[-4:],pg.errs[:2]));pg.errs.clear()
        if k%30==29:
            await J("document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.body.classList.contains('listen')&&dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");await pg.keyboard.press('Escape')
            await J("$('mic').getAttribute('aria-pressed')==='true'&&!document.body.classList.contains('sidelyr')&&$('mic').click();document.querySelector('.rec .flip.on')?.classList.remove('on')")
            await pg.wait_for_timeout(7500);r=await J(CHK.replace('NAME',json.dumps(s.cur()['name'])))
            if r:
                await pg.wait_for_timeout(4500);r=await J(CHK.replace('NAME',json.dumps(s.cur()['name'])))
            if r: await pg.screenshot(path=OUT+f'/m_{dev}_{seed}_{k}.png');found.append((k,log[-30:],r))
    await pg.wait_for_timeout(3000);nm=await J('shelfBook.label()');srv=next(([t['album']['id'] for t in l['items']] for l in s.lists.values() if l['name']==nm),[]);loc=await J('shelf.map(a=>a.id)')
    if srv!=loc: found.append(('end','saved shelf differs',len(srv),len(loc)))
    if s.badrefresh: found.append('bad refresh')
    await pg.context.close();return found
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for dev in sys.argv[3].split(','):
        rs=await asyncio.gather(*[run(b,dev,sd,int(sys.argv[2])) for sd in range(int(sys.argv[1]),int(sys.argv[1])+2)])
        for i,f in enumerate(rs):
            print(dev,'run',i,'problems:',len(f))
            for x in f[:6]: print('    ',str(x)[-700:])
    await b.close()
asyncio.run(main())
