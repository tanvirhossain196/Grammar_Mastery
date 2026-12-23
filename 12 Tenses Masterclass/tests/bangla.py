from test import *
p.set_default_timeout(4000)
assert ev("""()=>BN_CONTENT.length===28&&BN_CONTENT.every(l=>l.items.length===6&&l.items.every((v,j)=>{
const q=Bangla.question(l.id,j),r=TM_Q.grade(q,q.answer)
return q.options.length===4&&new Set(q.options).size===4&&r.correct&&r.why===BN_DEPTH[l.id].why[j]&&!!r.why&&!TM_Q.grade(q,(q.answer+1)%4).correct}))""")
p.set_viewport_size({'width':390,'height':845})
for i in range(28):
 go('bangla-'+str(i))
 for j in range(4):
  ev('j=>document.querySelector("[data-step=\\""+j+"\\"]").click()',j)
  assert ev("document.documentElement.scrollWidth<=390&&!document.querySelector('.bn-study').innerText.includes('undefined')")
go('bangla-11')
p.click('[data-step="1"]')
p.reload()
p.wait_for_selector('.bn-note')
assert 'উদাহরণ' in p.inner_text('.bn-study')
p.click('[data-step="3"]')
p.click('#finish-bn')
for i in range(6):
 correct=ev("Object.values(TM_STORE.S.pending).find(x=>x.kind==='Exam').questions["+str(i)+"].answer")
 p.locator('.opt').nth((correct+i%2)%4).click()
 p.click('text=উত্তর জমা দাও')
 p.wait_for_selector('.bn-feedback')
 if i==1:
  p.reload()
  p.wait_for_selector('.bn-feedback')
 assert p.locator('.opt:enabled').count()==0
 assert p.locator('.bn-feedback.right').count()==1-i%2
 p.click('.bn-next')
p.wait_for_selector('#rt-img')
print(p.locator('#rv .rv:visible').count())
assert p.locator('#rv .rv:visible').count()==6
assert ev('TM_STORE.S.exams.at(-1).score')==3
go('bangla')
p.click('[data-btest=wrong]')
assert '3' in p.inner_text('.qhead')
go('bnhistory')
p.click('[data-retry]')
assert '6' in p.inner_text('.qhead')
go('bangla')
p.click('[data-btest=write]')
for i in range(12):
 q=ev("Object.values(TM_STORE.S.pending).find(x=>x.questions?.length===12).questions["+str(i)+"]")
 p.fill('#ans-in',q['answer'])
 p.click('text=উত্তর জমা দাও')
 p.click('.bn-next')
p.wait_for_selector('#rt-img')
assert ev('TM_STORE.S.exams.at(-1).score')==12
print('PASSED')
