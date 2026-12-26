"""Opened from an iPhone Home Screen: notch, home bar, and the iOS 26 fault where the page is told it is shorter than the screen"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
def ok(n,c,x=''): print('  ok  ' if c else '  BAD ',n,'' if c else x)
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for d,ins in (('iphone',{'top':59,'bottom':34}),('iphoneside',{'left':59,'right':59,'bottom':21})):
      for look in ('sleek','classic'):
        s=Spot(24);s.i=1;pg=await page(b,s,d,shelf=range(24),store={'dropped':True,'look':look},wait=800);print(d,look)
        await pg.add_init_script("Object.defineProperty(navigator,'standalone',{value:true,configurable:true});Object.defineProperty(screen,'height',{get:()=>Math.max(innerHeight,innerWidth)+(innerHeight>innerWidth?59:0),configurable:true});Object.defineProperty(screen,'width',{get:()=>Math.min(innerHeight,innerWidth),configurable:true})")
        notch=False
        if ENGINE=='chromium':
          try: c=await pg.context.new_cdp_session(pg);await c.send('Emulation.setSafeAreaInsetsOverride',{'insets':ins});notch=True
          except Exception: pass
        await pg.reload();await pg.wait_for_timeout(5500);J=pg.evaluate
        r=await J("()=>{const b=q=>{const r=$(q).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)};return {bar:b('bar'),more:b('more'),app:b('app'),W:innerWidth,H:innerHeight,doc:document.documentElement.offsetHeight,y:scrollY}}")
        ok('whole player on screen',r['bar'][3]<=r['H'] and r['bar'][0]>=0 and r['bar'][2]<=r['W'],r)
        ok('page fills the screen, no strip',r['app'][3]>=r['H'] and r['doc']>=r['H'],r);ok('page does not scroll',r['y']==0,r)
        if d=='iphone': ok('page asks iPhone for the full height',await J("()=>[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(function f(c){return c.cssRules?.length?[...c.cssRules].some(f):/html\\.hs/.test(c.selectorText||'')&&/100l?vh/.test(c.cssText)})}catch{return false}})&&document.documentElement.classList.contains('hs')"))
        if notch: ok('clear of the notch and home bar',(r['more'][1]>=59 and r['bar'][3]<=r['H']-34) if d=='iphone' else r['bar'][2]<=r['W']-40,r)
        if look=='sleek': ok('moving background shows',await J("()=>{const c=$('sky');return !c||getComputedStyle(document.body).backgroundColor==='rgba(0, 0, 0, 0)'||getComputedStyle(document.documentElement).backgroundColor==='rgba(0, 0, 0, 0)'}"))
        e=[x for x in pg.errs if 'vibrat' not in x];ok('no errors',not e,e[:3]);await pg.context.close()
    await b.close()
asyncio.run(main())
