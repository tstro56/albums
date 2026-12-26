import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
NB="""(()=>{const W=innerWidth,out=[],g=i=>$('recs').children[i]?.querySelector('.front').getBoundingClientRect(),m=g(target),S=m.width;
for(const k of [-1,1]){const r=g(target+k);if(!r)continue;const el=$('recs').children[target+k],gap=k*((r.left+r.width/2)-(m.left+m.width/2))/S;if(el.hidden||gap<.3||gap>1.6)out.push([target,k,el.hidden,+gap.toFixed(2)])}return out})()"""
async def main():
  async with async_playwright() as p:
    b=await launch(p);tot=0
    for d in DEV:
      for led in ('float','wood'):
        s=Spot(24);pg=await page(b,s,d,ROOT,shelf=range(24),store={'dropped':True,'ledge':led},wait=4500);J=pg.evaluate
        await J("window.touched=Date.now()+9e6;document.querySelector('#guest')&&document.querySelectorAll('#guest footer button')[1].click()");bad=[]
        for t in (0,3,7,8,9,14,23,11):
          await J('t=>go(t)',t);await pg.wait_for_timeout(1300);bad+=await J(NB)
        u=[await J("t=>{pos=target=t;kick();return 0}",t) or await pg.wait_for_timeout(300) or await J("[Math.round(unit()),$('recs').children[target].offsetWidth]") for t in (2,15)]
        n=len(bad);tot+=n;print(d,led,'bad spots',n,bad[:3],'swipe size',u);await pg.context.close()
    print('  ok   neighbors' if not tot else '  BAD  neighbors missing at %d spots'%tot);await b.close()
asyncio.run(main())
