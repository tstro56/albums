"""Lyrics for an album that is not on the shelf: on a computer the cover and the words stand side by side, no rider"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
def ok(n,g,x=''): print(('  ok   ' if g else '  BAD  ')+n,'' if g else x,flush=True)
SEE="""()=>{const g=$('guest'),q=s=>{const r=g.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)},b=($('rb')||$('bar')).getBoundingClientRect();
 return {rider:getComputedStyle(g.querySelector('canvas')).display!=='none',cover:q('.cover'),words:q('.lyr'),radio:Math.round(b.top),w:innerWidth,close:q('.close'),gear:$('gear').getBoundingClientRect().left,on:!!g.querySelector('p.on')}}"""
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for w,h in ((1536,730),(1920,950),(820,700)):
      s=Spot(24);s.i=1;ctx=await b.new_context(viewport={'width':w,'height':h},service_workers='block');pg=await page(b,s,'desktop',shelf=range(10,20),store={'dropped':True,'tips':{}},ctx=ctx,wait=4500);J=pg.evaluate;W=pg.wait_for_timeout
      await J("()=>{window.touched=0;$('mic').click()}");await W(3500);x=await J(SEE);c,l=x['cover'],x['words']
      ok('%d wide: no rider'%w,not x['rider'],x);ok('%d wide: cover and words side by side'%w,abs(c[2]-l[0])<3 and abs((c[2]-c[0])-(c[3]-c[1]))<4 and x['on'],x)
      ok('%d wide: fits above the player'%w,c[0]>=0 and c[1]>=0 and l[2]<=w and c[3]<=x['radio'],x);await pg.screenshot(path=OUT+'/sleeve_%d.png'%w)
      if w==1536:
        s.i=3;s.pos=20000;s.t0=time.time();await W(5500);ok('next song keeps the open sleeve',await J("()=>$('guest')?.matches('.singing.fold')&&$('guest').dataset.album===nowSt.item.album.id"))
      await pg.click('#guest .close');await W(500);ok('%d wide: closes'%w,await J("()=>!$('guest').classList.contains('singing')&&!!$('guest').querySelector('footer').getClientRects().length"));ok('no errors',not pg.errs,pg.errs[:3]);await ctx.close()
    s=Spot(24);s.i=1;pg=await page(b,s,'tablet',shelf=range(10,20),store={'dropped':True,'tips':{}},wait=4500);await pg.evaluate("()=>{window.touched=0;$('mic').click()}");await pg.wait_for_timeout(2500);x=await pg.evaluate(SEE);ok('tablet stays as it was',x['rider'],x)
    await b.close()
asyncio.run(main())
