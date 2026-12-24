from test import *
p.set_default_timeout(4000)
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
seen=set()
for cat in ['pos','bn','tense']:
 for mode in ['exams','practice']:
  go(mode+'-'+cat)
  p.select_option('.forge [name=chapter]',{'pos':'5','bn':'12','tense':'3'}[cat])
  p.select_option('.forge [name=topic]',index=1)
  p.select_option('.forge [name=count]','5')
  p.select_option('.forge [name=format]','mix')
  p.click('.forge button')
  for i in range(5):
   q=ev('Object.values(TM_STORE.S.pending).find(x=>x.questions).questions['+str(i)+']')
   assert q["stem"] not in seen and len(set(q["options"]))==4
   seen.add(q["stem"])
   if q['kind']=='free':p.fill('#ans-in',q['options'][q['answer']])
   else:p.locator('.opt').nth(q['answer'] if i!=2 else (q['answer']+1)%4).click()
   if mode=='practice':
    p.click('button:text("Submit answer")')
    p.wait_for_selector('.fb')
    p.click('button:text("Next →")' if i<4 else 'button:text("Finish")')
   else:p.click('button:text("Submit & next")' if i<4 else 'button:text("Submit & finish")')
  p.wait_for_selector('.score')
  print(cat,mode,p.inner_text('.score'),errors)
  assert ev('TM_STORE.S.history[0].score')==4
