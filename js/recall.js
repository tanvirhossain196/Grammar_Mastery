const Recall=(()=>{
 const e=TM_UI.esc,S=TM_STORE
 let current,tracked
 function sync(){tracked=current}
 function log(day,mode,ms){
  if(!tracked||mode!==0||tracked.owner!==S.S)return
  const {h,title}=tracked,rows=Smart.state().readingLog??={}
  const r=rows[day+'_'+h]??={day,title,h,ms:0}
  r.ms+=ms
 }
 function attach(bar,cat,ch,title,h){
  if(!Arena.banks[cat].some(f=>f.ch===ch))return
  current={h,title,owner:S.S}
  const start=document.createElement('button'),box=document.createElement('section')
  start.className='btn sm orange';start.textContent='মনে আছে? ৩ প্রশ্ন'
  box.id='recall';box.className='card';box.hidden=true
  bar.append(start);bar.after(box)
  start.onclick=()=>{
   const qs=Arena.generate({cat,ch,topic:'*',count:3,format:'mcq'})
   box.hidden=false
   if(!qs.length){box.textContent='এই অধ্যায়ে নতুন প্রশ্ন শেষ। Practice থেকে আবার অনুশীলন করো।';return}
   start.disabled=true;box.dataset.running='yes'
   const rec={day:S.dk(),h,title,ts:Date.now(),questions:[],total:qs.length}
   ;(Smart.state().checks??=[]).unshift(rec)
   function draw(i){
    const q=qs[i]
    if(!q){
     delete box.dataset.running;start.disabled=false
     box.innerHTML='<h3>সঠিক '+rec.questions.filter(x=>x.ok).length+' / '+qs.length+'</h3><a class="btn sm" href="#insights">পড়ার রিপোর্ট দেখো →</a>'
     rec.seconds=Math.floor((Date.now()-rec.ts)/1000);rec.daily=Report16.snapshot();Smart.save();Report16.add(box,{...rec,mode:"Quick practice",correct:rec.questions.filter(x=>x.ok).length,score:rec.questions.filter(x=>x.ok).length,max:qs.length})
     return
    }
    box.innerHTML='<small>'+e(title)+' · '+(i+1)+' / '+qs.length+'</small><p>বই না দেখে চেষ্টা করো। প্রথম উত্তর রিপোর্টে থাকবে।</p><b>'+e(q.prompt)+'</b><h3>'+e(q.marked).replace(/\*\*(.*?)\*\*/g,'<mark>$1</mark>')+'</h3><div class="row">'+q.options.map(x=>'<button class="btn ghost">'+e(x)+'</button>').join('')+'</div>'
    box.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
     if(rec.questions.length!==i)return
     const ok=j===q.answer
     rec.questions.push({stem:q.stem,answer:q.options[q.answer],given:q.options[j],ok})
     Smart.save()
     box.querySelectorAll('button').forEach(x=>x.disabled=true)
     box.insertAdjacentHTML('beforeend','<p><b>'+(ok?'সঠিক':'সঠিক উত্তর — '+e(q.options[q.answer]))+'</b> · '+e(q.explain)+'</p><button class="btn">'+(i+1===qs.length?'ফলাফল':'পরের প্রশ্ন →')+'</button>')
     box.lastElementChild.onclick=()=>draw(i+1)
    })
   }
   Smart.save();draw(0)
  }
 }
 function reset(h){
  current=null
  if(h!=='insights')return
  const a=Smart.state(),rows={...a.readingLog}
  for(const c of a.checks||[])rows[c.day+'_'+c.h]??={...c,ms:0}
  const html=Object.values(rows).sort((x,y)=>y.day.localeCompare(x.day)).map(r=>{
   const tries=(a.checks||[]).filter(x=>x.h===r.h&&x.day===r.day).reverse()
   return '<article class="card"><small>'+e(r.day)+' · সক্রিয় পাঠ '+Math.floor(r.ms/60000)+' মিনিট '+Math.floor(r.ms/1000)%60+' সেকেন্ড</small><h3>'+e(r.title)+'</h3>'+(tries.map((c,i)=>'<details><summary>'+(i?'চেষ্টা '+(i+1):'দিনের প্রথম চেষ্টা')+' · '+new Date(c.ts).toLocaleTimeString()+' · সঠিক '+c.questions.filter(x=>x.ok).length+'/'+c.total+(c.questions.length<c.total?' · অসম্পূর্ণ':'')+'</summary>'+c.questions.map(q=>'<p>'+e(q.stem)+'<br>'+ (q.ok?'✓ ':'✗ ')+e(q.given)+' · উত্তর '+e(q.answer)+'</p>').join('')+'</details>').join('')||'কুইজ দেওয়া হয়নি')+'</article>'
  }).join('')
  document.querySelector('#main .sm-head')?.insertAdjacentHTML('afterend','<section class="card"><h2>পড়া ও মনে রাখার রিপোর্ট</h2><p>সময় আনুমানিক। অন্য ট্যাব বা ৫ মিনিট নিষ্ক্রিয় থাকলে গণনা থামে। অধ্যায়ের ৩ প্রশ্নে প্রথম চেষ্টা দেখো। পরের দিন নতুন প্রশ্নে আবার মিলিয়ে দেখো। শুধু সময় বা নম্বর মনোযোগের নিশ্চয়তা দেয় না।</p>'+(html||'পাঠ শুরু করলে এখানে সময় ও ছোট কুইজের ফল দেখাবে।')+'</section>')
 }
 return {sync,log,attach,reset}
})()
