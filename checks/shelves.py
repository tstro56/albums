import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock import *
from PIL import Image
def ok(n,g,x=''): print('  ok  ' if g else '  BAD ',n,'' if g else x)
ID=lambda s,l:[s.album(i)['id'] for i in l]
def remote(s,n): 
    l=[p for p in s.lists.values() if p['name']==n];return [t['album']['id'] for t in l[0]['items']] if l else None
TOG="document.querySelector('#shelves input[type=checkbox]')"
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    s=Spot(20);s.store(range(20));a=await page(b,s,'tablet',shelf=range(20),store={'dropped':True},wait=5000);J=a.evaluate;W=a.wait_for_timeout
    await J("window.touched=Date.now()+9e6;document.querySelector('#guest')&&document.querySelectorAll('#guest footer button')[1].click()")
    M='My albums shelf';all20=ID(s,range(20))
    ok('off by default',await J("!document.body.classList.contains('manyshelves')&&!document.querySelector('#pill').offsetWidth"))
    await J("[...document.querySelectorAll('header button')].find(b=>b.textContent=='Shelves').click()");await W(700);await a.screenshot(path=OUT+'/v_off.png');await J(TOG+".click()");await W(500)
    ok('switch on shows the name',await J("document.querySelector('#pill').offsetWidth>0"))
    await J("(f=>{f.querySelector('input').value='Chill';f.requestSubmit()})(document.querySelector('#shelves form'))");await W(700)
    for i in (3,5,8): await J("i=>document.querySelectorAll('#pick .g button')[i].click()",i)
    await a.screenshot(path=OUT+'/v_pick.png');await J("document.querySelector('#pick .main').click()");await W(3500);await a.screenshot(path=OUT+'/v_chill.png')
    ok('new shelf has its records',await J("shelf.map(a=>a.id)")==ID(s,(3,5,8)) and await J("$('pill').textContent.trim()")=='Chill',await J("shelf.length"))
    ok('saved as its own playlist',remote(s,M+': Chill')==ID(s,(3,5,8)),remote(s,M+': Chill'));ok('main shelf untouched',remote(s,M)==all20)
    async def swipe(dy,x=640,y=420):
      await a.mouse.move(x,y);await a.mouse.down()
      for k in range(1,7): await a.mouse.move(x+k,y+dy*k/6);await W(12)
      await a.mouse.up();await W(2300)
    await swipe(-160);ok('swipe up changes shelf',await J("$('pill').textContent.trim()")=='Main shelf' and await J("shelf.map(a=>a.id)")==all20,await J("$('pill').textContent"));ok('swipe did not flip a record',not await J("!!document.querySelector('.flip.on')"))
    await swipe(160);ok('swipe down goes back',await J("$('pill').textContent.trim()")=='Chill')
    await J("shelf.length&&add({id:'%s',name:'X',by:'y',img:'https://i.scdn.co/c3',uri:'spotify:track:t15_0'})"%ID(s,[15])[0]);await W(150)
    # swap while saving, on a slow line
    s.lat=.5;await J("shelves.show('')");await W(6000);s.lat=.03
    ok('change shelf in the middle of saving: main safe',remote(s,M)==all20 and await J("shelf.map(a=>a.id)")==all20)
    await J("shelves.show('Chill')");await W(4000);ok('and the added record arrived',remote(s,M+': Chill')==ID(s,(3,5,8,15)),remote(s,M+': Chill'))
    # hammer
    import random;rnd=random.Random(4)
    for k in range(40):
      await J("n=>shelves.show(n)",rnd.choice(['','Chill']));await W(rnd.choice([10,120,500]))
      if k%9==4: s.fault='offline'
      if k%9==6: s.fault=None
    s.fault=None;await W(7000);ok('40 fast changes with Wi-Fi drops: nothing mixed',remote(s,M)==all20 and remote(s,M+': Chill')==ID(s,(3,5,8,15)),[len(remote(s,M)),len(remote(s,M+': Chill'))])
    await J("shelves.show('Chill')");await W(2500);await a.reload();await W(5500);ok('stays on that shelf after a reload',await J("shelf.length")==4 and await J("$('pill').textContent.trim()")=='Chill' and remote(s,M)==all20)
    await J("window.touched=Date.now()+9e6")
    # second device
    c=await page(b,s,'iphone',shelf=range(20),store={'dropped':True},wait=5000);await c.evaluate("window.touched=Date.now()+9e6;document.querySelector('#guest')&&document.querySelectorAll('#guest footer button')[1].click()");ok('other device stays single until switched on',await c.evaluate("!document.querySelector('#pill').offsetWidth&&shelf.length==20"))
    await c.evaluate(TOG+".click()");await c.wait_for_timeout(2500);ok('other device finds the shelf',await c.evaluate("shelves.names().join()")==',Chill',await c.evaluate("shelves.names().join()"))
    await c.evaluate("shelves.show('Chill')");await c.wait_for_timeout(3000);ok('with its records',await c.evaluate("shelf.length")==4);await c.screenshot(path=OUT+'/v_phone.png')
    await c.evaluate("add({id:'%s',name:'Y',by:'y',img:'https://i.scdn.co/c4',uri:'spotify:track:t16_0'})"%ID(s,[16])[0]);await c.wait_for_timeout(2000);await J("shelfSyncNow()");await W(3500);ok('record added on one shows on the other',await J("shelf.length")==5,await J("shelf.length"))
    await J("[...document.querySelectorAll('header button')].find(b=>b.textContent=='Shelves').click()");await W(700);await a.screenshot(path=OUT+'/v_sheet.png')
    await J("[...document.querySelectorAll('#shelves button')].find(b=>b.textContent=='Rename').click()");await J("(f=>{f.querySelector('input').value='Sunday';f.requestSubmit()})(document.querySelectorAll('#shelves form')[1])");await W(2500)
    ok('rename',remote(s,M+': Sunday') is not None and await J("$('pill').textContent.trim()")=='Sunday' and remote(s,M+': Chill') is None);await c.evaluate("shelfSyncNow()");await c.wait_for_timeout(4500)
    ok('rename reaches the other device',await c.evaluate("shelves.names().join()")==',Sunday' and await c.evaluate("shelf.length")==20,[await c.evaluate("shelves.names().join()"),await c.evaluate("shelf.length")])
    d="[...document.querySelectorAll('#shelves button')].find(b=>/Remove|Tap again/.test(b.textContent)).click()"
    await J(d);await W(200);ok('remove asks twice',await J("shelves.names().length")==2);await J(d);await W(4000);ok('removed, main shown, still in Spotify',await J("shelves.names().join()")=='' and await J("shelf.map(a=>a.id)")==all20 and len(remote(s,'My albums old shelf: Sunday') or [])==5,[await J("shelves.names()"),await J("shelf.length")])
    await J(TOG+".click()");await W(800);ok('switch off',await J("!document.querySelector('#pill').offsetWidth&&shelf.length==20") and remote(s,M)==all20)
    print('   ',[e for e in a.errs+c.errs if 'vibr' not in e][:4])
    # find
    await J("$('more').click();[...document.querySelectorAll('header button')].find(b=>b.textContent=='Find on my shelf').click()");await W(400);await a.keyboard.type('record 13',delay=20);await W(200);n=await J("document.querySelectorAll('#grid .al:not([hidden])').length");await a.screenshot(path=OUT+'/v_find.png');await a.keyboard.press('Enter');await W(1800);ok('find flips to the record',n==1 and await J("target")==13 and not await J("$('grid').open"),[n,await J("target")])
    # party
    sent=[]
    async def spy(r):
      if r.request.method=='PUT' and '/me/player/play' in r.request.url and r.request.post_data: sent.append(json.loads(r.request.post_data))
      await r.fallback()
    await a.route('**/me/player/play**',spy)
    await J("[...document.querySelectorAll('header button')].find(b=>b.textContent=='Dinner party').click()");await W(400);ok('party needs two records',await J("document.querySelector('#pick .main').disabled"))
    for i in (1,2,4,7): await J("i=>document.querySelectorAll('#pick .g button')[i].click()",i)
    await J("document.querySelector('#pick .main').click()");await W(2500);u=sent[-1]['uris'] if sent else [];al=[x.split('_')[0] for x in u];ok('party mixes with no record twice in a row',len(u)==48 and len(set(u))==48 and all(x!=y for x,y in zip(al,al[1:])),[len(u),al[:9]])
    # radio finds and mood
    await J("window.shelfRadio&&0");ok('moods shown',await J("document.querySelectorAll('.moods button').length")==4);await J("document.querySelector('.moods [data-v=mellow]').click()")
    r=await J("(()=>{const R=shelfRadio;R.pools.easy={at:Date.now(),done:{},c:{}};const add=(n,g)=>R.pools.easy.c[n]={n,m:'m'+n,by:['Q'],u:900,g};for(let i=0;i<30;i++){add('soft'+i,'indie folk|slowcore');add('loud'+i,'hardcore punk|noise rock');add('none'+i,'-')}R.pools.medium=R.pools.easy;const c=R.line({known:{},seeds:[{n:'Q',w:3}]}).slice(0,40).map(x=>x.n);return [c.filter(x=>/^soft/.test(x)).length,c.filter(x=>/^loud|^none/.test(x)).length,c.length]})()");ok('mellow keeps soft, drops loud',r[0]>10 and r[1]==0,r)
    await J("document.querySelector('#radio').scrollTop=0;document.querySelector('#rs').click()");await W(700);await a.screenshot(path=OUT+'/v_radio.png')
    print('   ',[e for e in a.errs if 'vibr' not in e][:4]);await a.context.close();await c.context.close()
    s=Spot(20);s.store(range(20));a=await page(b,s,'iphone',shelf=range(20),store={'dropped':True,'radioFb':{'up':{'zed':{'n':'Zed','at':1}},'down':{},'seed':{},'ref':{'zed':'spotify:track:t31_0'}},'radioNow':{'at':time.time()*1000,'list':[{'uri':s.cur()['uri'],'name':s.cur()['name'],'artist':s.cur()['artists'][0]['name'],'by':['Q'],'text':'hi','say':'hi','m':'x'}]}},wait=6000)
    await a.evaluate("document.querySelector('#ry').click()");await a.wait_for_timeout(11000);x=[t['uri'] for p in s.lists.values() if p['name']=='My radio finds' for t in p['items']];ok('thumbs land in the playlist, past ones too',set(x)=={'spotify:track:t31_0',s.cur()['uri']} and len(x)==2,x)
    ok('button to play them','2 songs' in await a.evaluate("[...document.querySelectorAll('#radio .full')].map(b=>b.textContent).join()"),await a.evaluate("[...document.querySelectorAll('#radio .full')].map(b=>b.textContent).join()"));print('   ',a.errs[:3]);await b.close()
asyncio.run(main())
