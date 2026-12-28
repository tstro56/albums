"""Computers that cannot draw the moving background (no graphics chip, or a very weak one): the page must stay usable"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
bad=0
def say(good,what,more=''):
    global bad;bad+=not good;print(('  ok   ' if good else '  BAD  ')+what+('' if good else '  %s'%(more,)),flush=True)
# a stand-in for a graphics chip: honest about being a real one, and as slow as asked
CHIP="""(()=>{const ms=%d,o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,a){if(!/webgl/.test(t))return o.call(this,t,a);const g=o.call(this,t,{...a,failIfMajorPerformanceCaveat:false});if(!g)return g;
 const p=g.getParameter.bind(g);g.getParameter=x=>x===37446||x===7937?'Pretend chip':p(x);g.drawArrays=()=>{window.draws=(window.draws||0)+1;const e=performance.now()+ms;while(performance.now()<e);};return g}})()"""
SEE="()=>({sky:!!document.getElementById('sky'),draws:window.draws||0,app:!document.getElementById('app').hidden,bg:document.getElementById('bg').style.background.includes('gradient'),lite:document.body.classList.contains('lite')})"
async def open_(b,chip=None,store={},ctx=None,wait=2500):
    ctx=ctx or await b.new_context(**DEV['desktop'],service_workers='block')
    if chip is not None: await ctx.add_init_script(CHIP%chip)
    return await page(b,Spot(24),'desktop',shelf=range(10),store={'quality':0,**store},ctx=ctx,wait=wait)
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    pg=await open_(b);x=await pg.evaluate(SEE)
    say(not x['sky'] and x['app'] and x['bg'],'no graphics chip: plain colors instead of the moving background',x)
    n=await pg.evaluate("()=>new Promise(ok=>{let n=0,s=performance.now();const f=()=>{n++;performance.now()-s>3000?ok(n/3):requestAnimationFrame(f)};f()})");say(n>30,'no graphics chip: the page runs smoothly',n)
    t0=await pg.evaluate('target');await pg.keyboard.press('Tab');await pg.evaluate("()=>stage.focus()");await pg.keyboard.press('ArrowRight');await pg.wait_for_timeout(900);say(await pg.evaluate('target')!=t0,'no graphics chip: the shelf still moves')
    await pg.screenshot(path=OUT+'/weak.png');say(not pg.errs,'no graphics chip: no errors',pg.errs[:3]);await pg.context.close()
    pg=await open_(b,600,wait=6000);x=await pg.evaluate(SEE);d=x['draws'];await pg.wait_for_timeout(2500);y=await pg.evaluate(SEE)
    say(not y['sky'] and y['draws']==d and d<=6 and y['bg'],'very slow chip: gives up on the moving background within seconds',[x,y])
    ctx=pg.context;await pg.reload();await pg.wait_for_timeout(2500);x=await pg.evaluate(SEE);say(x['draws']==0 and x['app'],'very slow chip: remembers it next time',x);await ctx.close()
    pg=await open_(b,1,wait=5000);x=await pg.evaluate(SEE);say(x['sky'] and not x['lite'] and x['draws']>30,'good chip: keeps the moving background',x)
    await pg.reload();await pg.wait_for_timeout(2500);x=await pg.evaluate(SEE);say(x['sky'],'good chip: still there after opening again',x);await pg.context.close()
    # the browser was closed by force while the background was starting
    pg=await open_(b,1,store={'skytry':1});x=await pg.evaluate(SEE);say(not x['sky'] and x['app'],'froze last time: opens without the moving background',x);await b.close()
  print('problems: %d'%bad)
asyncio.run(main())
