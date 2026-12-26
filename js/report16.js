const Report16=(()=>{
 function clock(s){
  if(s==null||!Number.isFinite(+s))return 'সংরক্ষিত নেই'
  return [Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s)%60].map(n=>String(n).padStart(2,'0')).join(':')
 }
 function snapshot(){
  StudyTime.tick()
  const S=TM_STORE
  return Array.from({length:4},(_,i)=>Math.floor((S.S.studyMs?.[S.dk()]?.[i]||0)/1000))
 }
 function create(r){
  const name=r.student||TM_STORE.S.profile?.name||'Learner',ts=r.ts||Date.now()
  const {text,base,footer}=Portrait
  const c=base(r.title||'Ninja Grammar',name+'   ·   '+new Date(ts).toLocaleString('bn-BD'),1660)
  const x=c.getContext('2d')
  function panel(y,h,fill='#fff',left=48,width=984){
   x.fillStyle=fill;x.beginPath();x.roundRect(left,y,width,h,26);x.fill()
  }
  const ink='#0a3739',muted='#486669',teal='#077c70'
  const write=(s,left,y,size=34,color=ink,width=880)=>text(x,String(s),left,y,size,color,width)
  const max=r.max??r.n,percent=r.pct??Math.round(100*r.score/max)
  panel(314,372)
  write(r.mode||r.kind||'Exam',92,380,34,teal)
  write(r.ungraded?'সম্পন্ন পালা':'প্রাপ্ত নম্বর',92,447,32,muted)
  write(r.score+' / '+max,92,547,86,ink,530)
  x.lineWidth=21;x.lineCap='round'
  for(const [p,col] of [[100,'#e1eeea'],[percent,teal]]){
   x.strokeStyle=col;x.beginPath();x.arc(820,492,127,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,Math.min(100,p))/100);x.stroke()
  }
  x.textAlign='center';write(percent+'%',820,509,53,teal,205);x.textAlign='left'
  write('সেশনের সময়   '+clock(r.seconds),92,624,35,teal,565)
  panel(715,350)
  write('ফলাফল বিশ্লেষণ',92,780,38)
  const items=r.details||[],right=r.correct??items.filter(a=>a.correct).length
  const partial=items.filter(a=>a.partial).length,skip=r.skipped??items.filter(a=>a.result==='Unanswered').length
  const rows=r.rows||[['সঠিক',right],['আংশিক সঠিক',partial],['ভুল',Math.max(0,max-right-partial-skip)],['উত্তর দেওয়া হয়নি',skip]]
  rows.forEach(([label,value],i)=>{
   const y=846+i*57
   write(label,95,y,31,muted,660);write(value,793,y,34,teal,195)
  })
  panel(1092,435,'#073f40')
  write('সেদিনের সময়',92,1166,39,'#ffda76')
  write('ফল জমা দেওয়া পর্যন্ত  ·  ঘণ্টা / মিনিট / সেকেন্ড',92,1217,26,'#bde9df')
  ;['পড়াশোনা','প্র্যাকটিস','পরীক্ষা','রিভিশন'].forEach((label,i)=>{
   const y=1292+i*60
   write(label,95,y,32,'#effffb');write(clock(r.daily?.[i]),660,y,34,'white',322)
  })
  footer(x,c.height)
  return c
 }
 async function save(r){
  try{
   await Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,1200))])
   const c=create(r)
   const blob=await new Promise(ok=>c.toBlob(ok,'image/png'))
   if(!blob)throw Error()
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Ninja-Grammar-'+(r.ts||Date.now())+'.png'
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }catch{TM_UI.toast('ছবি তৈরি করা যায়নি। আবার চেষ্টা করুন।')}
 }
 function add(target,r){
  const b=document.createElement('button');b.className='btn sm';b.textContent='↓ সময় ও ফলাফল · PNG'
  b.onclick=()=>save(r);target.append(b)
 }
 return {clock,snapshot,create,save,add}
})()
