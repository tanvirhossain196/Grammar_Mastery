from test import *
p.set_default_timeout(5000)
go('exams-pos')
p.select_option('.forge [name=count]','5')
p.click('.forge button')
for i in range(5):
 q=ev('Object.values(TM_STORE.S.pending).find(x=>x.questions).questions['+str(i)+']')
 p.locator('.opt').nth((q['answer']+1)%4).click()
 p.click('button:text("Submit & next")' if i<4 else 'button:text("Submit & finish")')
p.wait_for_selector('.score')
go('home')
p.click('.tip9')
p.wait_for_selector('.qhead')
print('retake ok')
