from playwright.sync_api import sync_playwright
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
def page():
 p=b.new_page()
 p.route('https://**',lambda r:r.abort())
 p.on('pageerror',lambda e:print('ERROR',e.stack[:500]))
 p.on('console',lambda m:print('ERR',m.text[:200]) if m.type=='error' and 'resource' not in m.text else None)
 p.set_default_timeout(15000)
 p.goto('http://127.0.0.1:8080')
 p.wait_for_selector('#ob-name')
 p.fill('#ob-name','Test')
 p.click('#ob-go')
 return p
p=page()
ev=p.evaluate
def go(h):
 ev('h=>location.hash=h',h)
 p.wait_for_timeout(65)
 if 'Something went wrong' in p.inner_text('#main'):print('bad',h)
if __name__=='__main__':
 print(p.inner_text('#main')[:390])
 print(ev('NG_LIBRARY.map(c=>new Set(c.words.map(w=>w[0])).size)'))
 for w in (1366,768,360):
  p.set_viewport_size({'width':w,'height':850})
  for h in ['home','learn','vocab','vocab-normal0-easy','vtest-normal0-easy','practice','lab','exams','progress','routine','revision','mistakes','about','verbs','profile','lesson-t1','lesson-what','lesson-practice','lesson-answers','exam-e7']:
   go(h)
   if ev('document.documentElement.scrollWidth>innerWidth'):print('overflow',w,h,ev('document.documentElement.scrollWidth'))
 print(ev('Object.keys(TM_STORE.S.pending)'))
 print(ev("TM_Q.grade({type:'b2e',kind:'free',lab:true,t:0,stem:'সে প্রতি সন্ধ্যায় গান শোনে।',accepted:['She listens to music every evening.']},'He listens to music every evening.')"))
