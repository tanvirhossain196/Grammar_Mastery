from test import *
print(ev("""()=>{let n=0,fail=[];for(let [cat,bank] of Object.entries(Arena.banks))for(let f of bank)for(let i=0;i<f.size;i++){let q=f.make(i);n++;if(!q.right||new Set([q.right,...q.other]).size!==4||q.marked.includes('undefined')||cat==='tense'&&!q.why.startsWith(q.marked.split(' (')[0].replace('___',q.right))) {fail.push(q);break}}return [n,fail.length,fail.slice(0,1)]}"""),flush=True)
for h in ['lesson-t0','topic-51','bangla-12']:
 go(h)
 p.wait_for_timeout(2200)
 p.click('button:has-text("মনে আছে")',timeout=3000)
 for i in range(3):
  p.locator('#recall .row button').first.click()
  p.locator('#recall > button').click()
 go('insights')
 print(p.inner_text('#main')[:220])
 assert ev('Smart.state().checks[0].questions.length')==3
print(ev('Smart.state().readingLog'))
p.reload()
p.wait_for_selector('#main details')
assert ev('Smart.state().checks.length')==3
p.screenshot(path='Reading-report.png')
