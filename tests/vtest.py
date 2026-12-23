from test import *
print(ev("""async()=>{
 for(const c of NG_LIBRARY){
  await new Promise(resolve=>setTimeout(resolve,30))
  TM_PAGES.vocabCat(c.id)
  if(document.querySelectorAll('.wcard').length!==40)throw Error(c.id)
  for(const mode of ['mean','rev','syn']){
   TM_PAGES.vocabTest(c.id)
   document.querySelector('#vt-mode').value=mode
   document.querySelector('[value="10"][name=vn]').click()
   document.querySelector('#vt-go').click()
   const next=()=>document.querySelector('#vq-next')
   for(let i=0;i<10;i++){
     const a=Object.values(TM_STORE.S.pending)[0]
     const q=a.qs[i]
     if(!next().disabled||q.t!==mode||q.options.length!==4)throw Error('questions')
     const pick=k=>document.querySelectorAll('.opt')[k].click()
     if(!i){
      pick((q.answer+1)%4)
      if(!document.querySelector('.opt.wrong')||!next().disabled)throw Error('wrong')
     }
     pick(q.answer)
     if(!document.querySelector('.opt.right')||next().disabled)throw Error('right')
     next().click()
   }
   if(TM_STORE.S.history[0].score!==9||Object.keys(TM_STORE.S.pending).length)throw Error('score')
  }
 }
 return TM_STORE.S.history.length
}"""))
ev('()=>TM_PAGES.download=(nm,blob)=>window.png=blob.size')
p.click('#vr-img');p.wait_for_function('window.png>10000')
print('png',ev('window.png'))
