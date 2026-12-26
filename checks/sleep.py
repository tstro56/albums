import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
class Nap(Spot):
    awake=True;plays=None
    async def handle(s,r):
        u=r.request.url;m=r.request.method;p=urlparse(u);path=p.path.replace('/v1','',1)
        s.plays=s.plays if s.plays is not None else []
        if m!='OPTIONS' and path.startswith('/me/player') and not s.awake:
            s.calls.append((time.time(),m,path+('?'+p.query if p.query else '')))
            H2=H
            if m=='GET' and path=='/me/player': return await r.fulfill(status=204,headers=H)
            if path.endswith('devices'): return await r.fulfill(json={'devices':[{'id':'d3','name':'PC','type':'Computer'}] if s.pc else []},headers=H)
            if path.endswith('queue') and m=='GET': return await r.fulfill(json={'currently_playing':None,'queue':[]},headers=H)
            if path.endswith('/play') and 'device_id=d3' in p.query and s.pc: s.awake=True
            else: return await r.fulfill(status=404,json={'error':{'message':'Player command failed: No active device found'}},headers=H)
        if path.endswith('/play') and m=='PUT': s.plays.append((p.query,r.request.post_data))
        return await super().handle(r)
    pc=False
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for d in ('desktop','tablet','iphone'):
      s=Nap(24);s.i=1;pg=await page(b,s,d,shelf=range(24),store={'dropped':True},wait=4500);J=pg.evaluate;W=pg.wait_for_timeout;bad=0
      def ok(n,c,x=''):
          print('  ok  ' if c else '  BAD ',n,'' if c else x)
      print(d);song=await J("$('now').children[0].textContent")
      await J("$('pp').click()");await W(1500);at=await J("Math.round(+$('seek').value)");s.awake=False;await W(7500)
      I="({n:$('now').children[0].textContent,p:Math.round(+$('seek').value),a:!!nowSt?.asleep,pl:!!nowSt?.is_playing,open:document.querySelector('.sheet.open')?.id,note:document.querySelector('#where p').textContent,msg:$('msg').textContent,next:upNext().length})"
      x=await J(I);ok('song stays when the device goes quiet',x['n']==song and x['a'] and abs(x['p']-at)<1500 and x['next']>3,x)
      await J("$('seek').value=61000;$('seek').onchange({target:$('seek')})");await J("$('pp').click()");await W(1500);x=await J(I);ok('play asks for the device by name',x['open']=='where' and 'My phone' in x['note'],x)
      await pg.screenshot(path=OUT+f'/nap_{d}.png')
      s.pc=True;await W(3500);x=await J(I);ok('does not jump to another device by itself',not x['pl'] and x['open']=='where',x)
      s.plays.clear();s.awake=True;s.playing=False;await W(4500);x=await J(I);ok('waking the device carries on by itself',x['pl'] and not x['a'] and x['open'] is None and x['n']==song,x)
      q=s.plays[-1] if s.plays else None;ok('same song, same spot',q and 'd1' in q[0] and '"position_ms":61000' in q[1] and s.cur()['uri'] in q[1],q)
      # reload while asleep
      await W(1500);await J("$('pp').click()");await W(1500);await W(3500);s.awake=False;s.pc=False;await pg.reload();await W(6000);x=await J(I);ok('still there after reopening the page',x['n']==song and x['a'],x)
      await J("$('shuf').click()");await W(300);await J("$('next').click()");await W(1200);x=await J(I);ok('next asks too',x['open']=='where',x);nx=await J("upNext()[0]?.uri");s.plays.clear();s.pc=True;await W(3000)
      await J("[...document.querySelectorAll('.dvs button')].at(-1).click()");await W(1200);q=s.plays[-1] if s.plays else None;ok('next song on the picked device',q and 'd3' in q[0] and nx in q[1],[q,nx]);await W(1800);ok('shuffle sent after waking',any('shuffle?state' in c[2] and c[1]=='PUT' for c in s.calls))
      # closing the sheet cancels
      s.awake=False;s.pc=False;await J("nowSt.is_playing&&$('pp').click()");await W(7500);await J("$('pp').click()");await W(1200);await J("shelfUI.open(null)");await W(800);x=await J(I);ok('closing the panel leaves it paused',x['a'] and not x['pl'],x)
      e=[x for x in pg.errs if 'vibr' not in x];ok('no errors',not e,e[:3]);await pg.context.close()
    await b.close()
asyncio.run(main())
