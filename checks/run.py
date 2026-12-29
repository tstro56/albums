#!/usr/bin/env python3
"""Runs the checks and says plainly whether the page may go live.
   python3 checks/run.py          everything
   python3 checks/run.py quick    files, home screen and looks only
   ENGINE=webkit python3 checks/run.py safari    the ones that also run in Safari's engine"""
import subprocess,sys,os,re,time,glob,html.parser
from concurrent.futures import ThreadPoolExecutor
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.environ.get('SITE',os.path.dirname(HERE))
QUICK=[['homescreen'],['looks','tablet,iphone,small'],['looks','tabletup,iphoneside,desktop']]
FULL=QUICK+[['connection'],['features'],['shelves'],['neighbors'],['fingers'],['volume'],['sleep'],['design'],['life','iphone,tablet'],['life','iphoneside,small,laptop'],['slowstart'],['sleeve'],['offline'],['random_taps','71','40','tablet,iphone','SHELVES'],['random_taps','72','40','iphoneside,desktop','SHELVES']]
SAFARI=[['homescreen'],['looks','iphone,small'],['looks','iphoneside'],['design','iphone,iphoneside'],['life','iphone'],['life','iphoneside']]
WRONG=re.compile(r'^\s*(BAD|BUG|FAIL)\b|Traceback|MOCK |problems: [1-9]',re.M)

def files():
    """mistakes that need no browser"""
    bad=[];page=open(ROOT+'/index.html').read();used=re.findall(r'<script src="([\w.-]+\.js)(?:\?v=(\d+))?"',page)
    for f in glob.glob(ROOT+'/*.js'):
        r=subprocess.run(['node','--check',f],capture_output=True,text=True)
        if r.returncode: bad.append(os.path.basename(f)+' has a typing mistake: '+r.stderr.strip()[:200])
        if os.path.basename(f) not in [u[0] for u in used]+['sw.js']: bad.append(os.path.basename(f)+' is never loaded')
    for f,_ in used:
        if not os.path.exists(ROOT+'/'+f): bad.append(f+' is loaded but missing')
    git=lambda *a:subprocess.run(['git','-C',ROOT,*a],capture_output=True,text=True)
    base=os.environ.get('LIVE','origin/main');old=git('show',base+':index.html')
    if old.returncode==0:
        was=dict(re.findall(r'<script src="([\w.-]+\.js)\?v=(\d+)"',old.stdout))
        for f,v in used:
            live=git('show',base+':'+f)
            if live.returncode==0 and live.stdout!=open(ROOT+'/'+f).read() and was.get(f)==v: bad.append(f+' changed but its ?v= number did not, so devices would keep the old copy')
    return bad

def one(job):
    t=time.time();out=''
    for turn in (1,2):  # slow machines can upset the finger timing, so a failure gets one more try on its own
        try: r=subprocess.run([sys.executable,HERE+'/'+job[0]+'.py',*job[1:]],capture_output=True,text=True,timeout=900,cwd=HERE);out=r.stdout+r.stderr;good=r.returncode==0 and not WRONG.search(out) and ('ok' in out or 'problems: 0' in out)
        except subprocess.TimeoutExpired as e: out=str(e.stdout or '')+'\ntook too long';good=False
        if good: break
        if turn==1: first=out
    n=len(re.findall(r'^\s*ok\b|problems: 0',out,re.M))
    return job,good,n,out,time.time()-t,turn

def main():
    kind=sys.argv[1] if len(sys.argv)>1 else 'full';jobs={'quick':QUICK,'safari':SAFARI}.get(kind,FULL);only=sys.argv[2:]
    if only: jobs=[j for j in FULL if j[0] in only]
    print('Checking',ROOT,'in',os.environ.get('ENGINE','chromium'),flush=True);bad=files();fail=len(bad)
    print(('  PASS' if not bad else '  STOP')+'  files');[print('         '+b) for b in bad]
    total=0
    with ThreadPoolExecutor(int(os.environ.get('WORKERS',max(1,(os.cpu_count() or 2)//2+(os.cpu_count()==2))))) as ex:
        for job,good,n,out,sec,turn in ex.map(one,jobs):
            total+=n;fail+=not good;print(f"  {'PASS' if good else 'STOP'}  {' '.join(job)}  ({n} checks, {sec:.0f} s{', second try' if turn==2 else ''})",flush=True)
            if not good:
                L=out.splitlines();hits=[x for x in L if WRONG.search(x)] or L[-6:]
                for x in hits[:12]: print('         '+x.strip()[:420])
                if 'Traceback' in out: print('         '+'\n         '.join(L[-3:]))
    print(('\nOK TO GO LIVE: ' if not fail else '\nDO NOT PUBLISH: ')+f'{total} checks passed'+(f', {fail} group(s) found a problem' if fail else ''));sys.exit(1 if fail else 0)
main()
