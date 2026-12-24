from test import *
go('lesson-t0')
ev("""()=>{let now=Date.now();Date.now=()=>now;window.passTime=s=>{while(s-->0){now+=1000;StudyTime.tick()}};TM_STORE.S.studyMs={[TM_STORE.dk()]:[0,0,0]};StudyTime.tick();passTime(180)}""")
row='TM_STORE.S.studyMs[TM_STORE.dk()]'
assert ev(row)[0]>=179000 and not p.locator('#idle-check').count()
ev('passTime(130)')
print(ev(row),flush=True)
assert ev(row)[4]>=9000
p.screenshot(path='NG-idle.png')
p.click('#idle-check button')
ev('passTime(3)')
assert ev(row)[0]>=302000
go('revision')
ev('passTime(4)')
assert ev(row)[3]>=4000
go('home')
before=ev(row)
ev('passTime(6)')
assert before==ev(row)
go('topic-54')
ev('passTime(5)')
before=ev(row)
ev("""()=>{Object.defineProperty(document,"hidden",{value:true,configurable:true}); document.dispatchEvent(new Event("visibilitychange"));passTime(10)}""")
assert ev(row)==before
ev("""()=>{delete document.hidden;document.dispatchEvent(new Event("visibilitychange"))}""")
go('insights')
assert 'NaN' not in p.inner_text('#main')
print('OK',ev(row))
