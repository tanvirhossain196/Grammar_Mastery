// Fetch only the versioned document. Never interrupt an activity or unsaved sync.
(()=>{
 if(!/^https?:$/.test(location.protocol))return
 const current=document.querySelector('meta[name=ng-build]').content
 let checking=false,waiting=false
 const safe=()=>!document.hidden&&['','#home'].includes(location.hash)&&TM_STORE.S.profile&&
  !Sync.pending&&!document.querySelector('.modal-bg,.qhead,dialog[open],#qroot,.lab14,.lab12,#side.open')&&
  !document.activeElement?.matches('input,select,textarea,[contenteditable=true]')
 async function check(){
  if(checking||document.hidden||!navigator.onLine)return
  checking=true
  try{
   const r=await fetch('./index.html',{cache:'no-store',signal:AbortSignal.timeout(10000)})
   if(!r.ok)return
   const build=(await r.text()).match(/<meta name="ng-build" content="([\w.-]+)">/)?.[1]
   waiting=!!build&&current!==build
   const banner=document.getElementById('upgrade15')
   if(!waiting){banner?.remove();return}
   if(!banner){
    const a=document.createElement('div');a.id='upgrade15';a.role='status'
    a.textContent='নতুন সংস্করণ প্রস্তুত। কাজ শেষ করে হোমে ফিরলে আপডেট হবে।'
    document.body.append(a);setTimeout(()=>a.remove(),6500)
   }
   if(!safe())return
   TM_STORE.flush()
   setTimeout(()=>{if(waiting&&safe())location.reload()},1200)
  }catch{}finally{checking=false}
 }
 setInterval(check,90000)
 document.addEventListener('visibilitychange',check)
 addEventListener('online',check)
 addEventListener('hashchange',()=>{if(waiting||location.hash==='#home')setTimeout(check,500)})
})()
