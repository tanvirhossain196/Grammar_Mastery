from test import *
import time
name='test'+str(int(time.time()))
def sync(p):
 p.wait_for_function("async()=>{let d=await (await fetch('/api',{method:'POST',headers:{'X-Ninja':'1','Content-Type':'application/json'},body:JSON.stringify({op:'load'})})).json();return JSON.stringify(d.state)===JSON.stringify(TM_STORE.S)}",timeout=15000)
def auth(p,op):
 p.click('#account button');p.fill('#user',name);p.fill('#pw','test-phrase')
 p.click('[data-account='+op+']')
 p.wait_for_selector('#account button:text("Log out")')
auth(p,'register')
go('topic-199')
p.fill('#guide-note','আমার নোট')
p.locator('details[data-reveal]').nth(2).locator('summary').click()
ev('scrollTo(0,1250)');p.wait_for_timeout(400);sync(p)
p.reload();p.wait_for_selector('#guide-note')
print('refresh',ev('scrollY'),p.input_value('#guide-note'))
go('home');sync(p)
p.click('#account button');p.click('[data-account=logout]');p.wait_for_selector('#ob-name')
r=page();auth(r,'login');r.click('a[href="#continue-Context-199"]');r.wait_for_selector('#guide-note');r.wait_for_timeout(400)
print('login',r.evaluate('scrollY'),r.input_value('#guide-note'),r.locator('details[open]').count())
assert abs(r.evaluate('scrollY')-1250)<3 and r.locator('details[open]').count()==1
r.click('#finish-topic');r.wait_for_selector('#topics');sync(r)
r.reload();r.wait_for_selector('#topics');assert r.evaluate('TM_STORE.S.guideDone[199]&&!TM_STORE.S.pending["Context-199"]')
print('saved completion')
