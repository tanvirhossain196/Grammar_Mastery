from test import *
go('exams')
ev("()=>{TM_PAGES.startCustom([1],'b2e',3)}")
for i in range(3):
 p.fill('#ans-in','They are playing football.')
 if i!=1:
  for j in range(2):p.dispatch_event('#ans-in','paste')
 p.click('button:text("Submit & next")' if i!=2 else 'button:text("Submit & finish")')
p.wait_for_selector('#rt-img')
print(p.inner_text('.paste-report'))
assert ev('TM_STORE.S.exams.at(-1).pasteQuestions')==[1,3]
print(ev('async()=>{const c=await TM_PAGES.examImage(TM_STORE.S.exams.at(-1)); return c.toDataURL().length}'))
