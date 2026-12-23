from test import *
print(ev("""()=>{
 const out=[]
 for(const l of TM_STORE.LESSONS){
  TM_PAGES.lesson(l.id);if(!document.querySelector('#btn-done'))out.push(l.id)
 }
 let n=0
 for(const spec of TM_Q.EXAMS){
   TM_PAGES.exam(spec.id)
   if(!document.querySelector('#ex-go'))out.push(spec.id)
   for(const q of TM_Q.buildExam(spec.id)){
    n++
    try {
      const r=q.kind==='choice'?q.answer:q.kind==='match'?q.pairs.map((_,i)=>q.rightOrder.indexOf(i)):q.kind==='blank'?q.blankAns:q.accepted?.[0]||q.res?.text||'X'
      let f=TM_Q.grade(q,r)
      if(!f.correct&&q.kind!=='free')out.push([q.type,r,f.answer])
    }catch(e){out.push(e.message)}
   }
 }
 return [n,out.slice(0,6)]
}"""))
for kind in ['b2e','e2b']:
 go('home');go('practice');p.click('[data-translate='+kind+']')
 print(kind,p.inner_text('.qstem'))
 p.fill('#ans-in',ev("Object.values(TM_STORE.S.pending).at(-1).questions[0]."+('accepted[0]' if kind=='b2e' else 'bn')))
 p.click('text=Submit answer');p.click('button:text("Prove It")')
 print(p.inner_text('.fb')[:55])
go('lab');p.click('[data-lv=free]');p.fill('#ans-in','I eat rice.');p.click('text=Submit answer');p.click('button:text("Prove It")');print(p.inner_text('.fb')[:80])
go('vocab-normal0-easy');ev('scrollTo(0,900)');p.wait_for_timeout(250);go('home')
p.click('a[href*="Vocabulary-normal0"]')
p.wait_for_timeout(330)
print('scroll',ev('scrollY'));p.click('#v-done');p.wait_for_selector('#vt-go')
p.click('#vt-go')
p.click('.opt >> nth=0')
go('home');p.click('a[href*="Words-"]');print('word resume',p.inner_text('#vt-root')[:50])
go('lesson-t2');p.click('#btn-done');go('home');print('pending',ev('Object.keys(TM_STORE.S.pending)'))
