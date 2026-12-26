"""A slow start: the last file arrives seconds after the music is already known"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
async def main():
  async with async_playwright() as p:
    b=await launch(p);s=Spot(24);s.i=1
    pg=await page(b,s,'tablet',shelf=range(10,20),store={'dropped':True},wait=100);J=pg.evaluate
    async def late(r): await asyncio.sleep(5);await r.fulfill(body=open(ROOT+'/life.js','rb').read(),content_type='text/javascript')
    await pg.route('**/life.js*',late);await pg.goto('https://app.test/',wait_until='commit');await pg.wait_for_timeout(11000)
    x=await J("()=>[!!$('guest'),document.body.classList.contains('gx'),guestGap]");good=x[0] and x[1] and x[2]==1
    print('  ok   shelf shows behind it after a slow start' if good else '  BAD  shelf missing after a slow start %s'%x);print('  ok   no errors' if not [x for x in pg.errs if 'vibrat' not in x] else '  BAD  %s'%pg.errs[:3]);await b.close()
asyncio.run(main())
