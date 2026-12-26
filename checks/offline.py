"""Second visit with no connection at all: the shelf must open from the copy kept on the device"""
import sys,os,threading,http.server,functools;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def ok(n,c,x=''): print('  ok  ' if c else '  BAD ',n,'' if c else x)
async def main():
  srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start();U='http://localhost:%d/'%srv.server_port
  async with async_playwright() as p:
    b=await launch(p);ctx=await b.new_context(viewport={'width':390,'height':740});pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    sh=[{'id':'a%d'%i,'name':'Record %d'%i,'by':'Artist','img':'','uri':''} for i in range(12)]
    await pg.add_init_script("if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem('tok2',JSON.stringify({a:'x',r:'y',x:9e15}));localStorage.setItem('shelf',%s);localStorage.setItem('dropped','true');localStorage.setItem('quality','.15')}"%json.dumps(json.dumps(sh)))
    # a made-up login must never reach the real Spotify
    await pg.add_init_script("{const f=window.fetch;window.fetch=(u,...a)=>/spotify\\.com|lrclib|wiki/.test(String(u?.url||u))?Promise.reject(new TypeError('blocked')):f(u,...a)}")
    await pg.goto(U);await pg.wait_for_timeout(3000);await pg.evaluate("()=>navigator.serviceWorker.ready.then(()=>1)");await pg.wait_for_timeout(2500)
    k=await pg.evaluate("async()=>(await (await caches.open('page-1')).keys()).map(r=>new URL(r.url).pathname)");ok('a copy is kept',len(k)>15 and '/' in k,k)
    srv.shutdown();srv.server_close();await ctx.set_offline(True)
    t=time.time();await pg.goto(U,timeout=15000);await pg.wait_for_function("()=>document.querySelectorAll('#recs>*').length===12",timeout=15000);ok('opens without a connection',True);print('     in %.1f s'%(time.time()-t));await pg.wait_for_timeout(2500)
    ok('new design is there',await pg.evaluate("()=>document.body.classList.contains('sleek')&&!!$('gear')&&!$('app').hidden"));ok('stays signed in',await pg.evaluate("()=>!!localStorage.getItem('tok2')&&$('setup').hidden"));ok('says it is offline',await pg.evaluate("()=>document.body.classList.contains('lost')||/offline|connection/i.test($('msg').textContent)"));ok('no errors',not errs,errs[:3])
    await b.close()
asyncio.run(main())
