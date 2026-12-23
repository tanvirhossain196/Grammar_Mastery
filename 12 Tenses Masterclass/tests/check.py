from test import *
print(ev("""()=>{
 const bad=[]
 for(const c of TM_VOCAB.data()){
  if(c.words.length!==40)bad.push(c.id)
 }
 const grade=(stem,a)=>TM_Q.grade({lab:true,type:'b2e',kind:'free',stem,t:0,accepted:['She listens to music every evening.']},a).correct
 const ans='He listens to music every evening.'
 const neutral='সে প্রতি সন্ধ্যায় গান শোনে।'
 const tests=[grade(neutral,ans),grade(neutral,'Every evening, she listens to music.'),!grade('মেয়েটি প্রতি সন্ধ্যায় গান শোনে।',ans),!grade(neutral,'He listen to music every evening.'),!grade(neutral,'He listened to music every evening.'),!grade(neutral,'He listens music every evening.')]
 return [bad,tests]
}"""))
for w in (1366,768,360):
 p.set_viewport_size({'width':w,'height':810})
 for h in ['home','learn','vocab','vocab-ielts2-advanced','vtest-ielts2-advanced','practice','lab','exams','progress','routine','revision','mistakes','about','verbs','profile','lesson-t1','lesson-what','lesson-practice','lesson-answers','exam-e7']:
  go(h)
  if ev('document.documentElement.scrollWidth>innerWidth'):print('overflow',w,h)
 go('practice');p.click('[data-translate=b2e]')
 if p.is_disabled('#ans-in'):p.click('button:text("Next →")')
 p.fill('#ans-in','I read books.')
 p.click('text=Submit answer');p.click('button:text("Prove It")')
 print(w,ev("[document.documentElement.scrollWidth,...Array.from(document.querySelectorAll('.ng-pair>.card'),x=>[x.offsetTop,x.offsetLeft])]"))
print('done')
