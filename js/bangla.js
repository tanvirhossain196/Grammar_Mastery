TM_ENGINE.CAT.bangla="Bangla Grammar";TM_ENGINE.CAT_BN.bangla="বাংলা ব্যাকরণ";
const Bangla=(function(){
 const S=TM_STORE,P=TM_PAGES,L=BN_CONTENT,{esc}=TM_UI
 const state=()=>S.S.bangla??={done:{},step:{}}
 const groups=['ভাষার ভিত্তি','পদ ও বাক্যে ব্যবহার','শব্দ গঠন','বাক্য ও শুদ্ধ প্রয়োগ','শব্দভান্ডার']
 const limits=[0,6,12,18,24,28]
 const num=n=>n.toLocaleString('bn-BD')
 const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const link=(id,s)=>`<a class="btn ghost sm" href="#bangla-${id}">${s}</a>`
 const written=[
 [5,'চলিত রীতিতে লেখো। তাহারা মাঠে গিয়াছিল।','তারা মাঠে গিয়েছিল'],
 [5,'চলিত রীতিতে লেখো। সে বই পড়িতেছে।','সে বই পড়ছে'],
 [22,'ক্রিয়া শুদ্ধ করে পুরো বাক্য লেখো। তিনি বিদ্যালয়ে যায়।','তিনি বিদ্যালয়ে যান'],
 [22,'সব শব্দটি রেখে বাক্য শুদ্ধ করো। সব ছাত্ররা এসেছে।','সব ছাত্র এসেছে'],
 [14,'সন্ধিবিচ্ছেদ করো। বিদ্যালয়','বিদ্যা + আলয়'],
 [15,'সন্ধিবিচ্ছেদ করো। সজ্জন','সৎ + জন'],
 [16,'ব্যাসবাক্য লেখো। নীলপদ্ম','নীল যে পদ্ম'],
 [17,'ব্যাসবাক্য লেখো। রাজপুত্র','রাজার পুত্র'],
 [13,'প্রকৃতি ও প্রত্যয় আলাদা করো। বন্ধুত্ব','বন্ধু + ত্ব'],
 [23,'পরোক্ষ উক্তিতে লেখো। রিনা বলল, “আমি যাব।”','রিনা বলল যে সে যাবে'],
 [21,'শুদ্ধ বানানে লেখো। সরকারী','সরকারি'],
 [26,'এক কথায় প্রকাশ করো। যিনি অল্প কথা বলেন','মিতভাষী']
 ]
 const tips=[
 'আজ একটি ছোট বাক্য লেখো। কে, কী ও কী করে প্রশ্ন তিনটির উত্তর আলাদা করে লেখো।',
 'কার ও বর্ণের পার্থক্য বোঝার জন্য ক, কি, কী, কু লিখে স্বরচিহ্নগুলো দেখো।',
 'শক্ত শব্দে ক্ত খুঁজে বের করো। খাতায় ক্ ও ত আলাদা করে লেখো।',
 'বাক্যে কতটি পদ আছে জানতে প্রত্যেকটি ব্যবহৃত শব্দের নিচে দাগ দাও।',
 'চন্দ্র ও চাঁদ পাশাপাশি লিখে দেখো কোনটিতে সংস্কৃত রূপ বদলেছে।',
 'চলিত রূপ লেখার পর দেখো তাহারা, করিয়াছি বা হইল রয়ে গেছে কি না।',
 'একই নাম দ্বিতীয়বার না লিখে সে, তিনি বা তারা বসিয়ে দেখো।',
 'কেমন মানুষ? উত্তরটি বিশেষণ। কীভাবে হাঁটে? উত্তরটি ক্রিয়াবিশেষণ।',
 'ক্রিয়ার মূল খুঁজতে একই কাজকে তিন কালে বলো। যেমন করি, করলাম, করব।',
 'শব্দটি সম্পর্ক দেখাচ্ছে, দুটি অংশ জুড়ছে, নাকি মনের ভাব প্রকাশ করছে তা দেখো।',
 'আমি, তুমি ও সে বসিয়ে একই ক্রিয়ার তিনটি রূপ লেখো।',
 'কলম দিয়ে লিখি আর কলম কিনি বাক্যে কলম যথাক্রমে উপকরণ ও কর্ম।',
 'উপসর্গ বাদ দিয়ে মূলের অর্থ আর পুরো শব্দের অর্থ পাশাপাশি লেখো।',
 'প্রথমে প্রকৃতি আলাদা করো। তারপর সেটি ধাতু নাকি নামশব্দ তা দেখে প্রত্যয়ের শ্রেণি লেখো।',
 'সন্ধিবিচ্ছেদের সময় আগের অংশের শেষ স্বর আর পরের অংশের প্রথম স্বর চিহ্নিত করো।',
 'মনোযোগ ভাঙলে মনঃ অংশে বিসর্গ ফিরে আসে। শুধু মন লিখলে চলবে না।',
 'দুটি পদকে ও দিয়ে জোড়া যায় কি না দেখো। তারপর কোন অর্থটি প্রধান তা বিচার করো।',
 'শুরুতে সংখ্যা থাকলেই দ্বিগু নয়। দশানন দিয়ে একজন ব্যক্তিকে বোঝায়।',
 'উদ্দেশ্যের সঙ্গে তার বিশেষণও রাখো। ছোট ছেলেটি থেকে শুধু ছেলেটি লিখবে না।',
 'রিমা ও রনি এলো বাক্যে ও দুটি নাম জুড়েছে। দুটি স্বাধীন বাক্য জোড়েনি।',
 'বাচ্য বদলের পরও কাজটি কে করল এবং কখন করল তা মিলিয়ে নাও।',
 'একই প্রশ্ন দুইভাবে পড়ো। খাবারের নাম জানতে কী, আর খাবে কি না জানতে কি।',
 'ভুল অংশটুকু চিহ্নিত করে উত্তরপত্রে পুরো শুদ্ধ বাক্যটি আবার লেখো।',
 'প্রত্যক্ষকে পরোক্ষ করার সময় উদ্ধরণচিহ্ন বাদ দিয়ে বক্তার দৃষ্টিকোণ বদলাও।',
 'শব্দের অর্থ মনে রাখতে একই অর্থের দুটি শব্দ দিয়ে আলাদা দুটি বাক্য লেখো।',
 'বাগধারার অর্থ লিখে তার পরে একটি বাক্যে বাগধারাটি ব্যবহার করো।',
 'যিনি, যা বা যার দিয়ে শুরু হওয়া অংশের সব শর্ত উত্তরে আছে কি না দেখো।',
 'অনুবাদের পর মূল ভাষার বাক্যটি না দেখে বাংলাটি স্বাভাবিক শোনায় কি না পড়ো।'
 ]
 function question(id,j){
  const [stem,right,...rest]=L[id].items[j],options=mix([right,...rest])
  return {type:'bangla',t:-1,unit:id,kind:'choice',diff:['e','m','m','m','h','h'][j],prompt:'সঠিক উত্তর বেছে নাও',stem,options,answer:options.indexOf(right)}
 }
 const writtenWhy=[
  'তাহারা বদলে তারা, আর গিয়াছিল বদলে গিয়েছিল। আগের কাজের অতীত কালটি বজায় থাকে।',
  'পড়িতেছে চলমান কাজ বোঝায়। চলিত রীতিতে পড়ছে লিখতে হয়।',
  'সম্মানসূচক তিনি থাকলে যায় নয়, যান বসে। বিদ্যালয়ে অপরিবর্তিত রাখো।',
  'সব শব্দেই বহুবচন বোঝায়। তাই ছাত্ররা থেকে রা বাদ দিতে হয়।',
  'বিদ্যার শেষ আ এবং আলয়ের প্রথম আ মিলে একটি দীর্ঘ আ হয়েছে।',
  'সৎ-এর শেষ ৎ ও জনের জ মিলে জ্জ হয়। বিচ্ছেদে মূল দুটি অংশ ফেরত দাও।',
  'নীল পদ্মের রং জানায়। কর্মধারয় সমাসের ব্যাসবাক্যে নীল যে পদ্ম লিখবে।',
  'রাজা আর পুত্রের মধ্যে সম্বন্ধ আছে। রাজার শব্দের র ফিরিয়ে দিলেই ব্যাসবাক্য পাওয়া যায়।',
  'বন্ধু শব্দপ্রকৃতি, আর ত্ব তদ্ধিত প্রত্যয়। দুটি অংশের মাঝে + দাও।',
  'উদ্ধরণচিহ্ন সরিয়ে যে বসাও। রিনা নিজের কথা বলেছিল, তাই আমি যাব বদলে সে যাবে হয়েছে।',
  'সরকারি শব্দের শেষে হ্রস্ব ই-কার। দীর্ঘ ঈ-কার দেবে না।',
  'মিত অর্থ পরিমিত। যিনি পরিমিত কথা বলেন তিনি মিতভাষী।'
 ]
 function grade(q,v){
  const w=q.kind==='free',ans=w?q.answer:q.options[q.answer],yours=w?v:q.options[v]
  if(q.bookId!=null)return {correct:v===q.answer,score:+(v===q.answer),correctLabel:'সঠিক',answer:ans,yours:yours||'—',cat:v===q.answer?null:'bangla',catBn:q.stem.split(' · ')[0],catEn:'Bangla',why:q.explain,rule:q.stem,result:v===q.answer?'Correct':'Incorrect'}
  const clean=s=>String(s||'').normalize('NFC').trim().replace(/[।.!]+$/,'').replace(/\s*\+\s*/g,'+').replace(/\s+/g,' ').trim()
  const correct=w?clean(v)===clean(ans):v===q.answer,l=L[q.unit]
  return {correct,score:+correct,yours:yours||'—',answer:ans,cat:correct?null:'bangla',catBn:l.title,catEn:'Bangla',why:(w?writtenWhy[written.findIndex(it=>it[1]===q.stem)]:BN_DEPTH[q.unit].why[l.items.findIndex(it=>it[0]===q.stem&&it[1]===ans)])||l.example,rule:l.title,result:correct?'Correct':'Wrong'}
 }
 const scores=()=>S.S.exams.filter(a=>a.questions?.[0]?.type==='bangla')
 function wrong(){
  const missed=new Map()
  for(const a of scores())a.questions.forEach((q,i)=>a.details[i].correct?missed.delete(q.stem):missed.set(q.stem,q))
  return [...missed.values()]
 }
 function test(k){
  let title,qs=[]
  if(k==='write'){
   title='HSC · সংক্ষিপ্ত লিখিত'
   qs=mix(written.map(([unit,stem,answer])=>({type:'bangla',unit,t:-1,kind:'free',diff:'h',prompt:'নির্দিষ্ট উত্তর লেখো। অংশ ভাঙলে + দাও।',stem,answer})))
  }else if(k==='wrong'){
   title='ভুল থেকে শেখা';qs=wrong()
  }else{
   const unit=L[k],g=k.startsWith('g')?Number(k.slice(1)):-1
   const pool=unit?[unit]:g>=0?L.slice(limits[g],limits[g+1]):L
   title=unit?.title||groups[g]||'ভর্তি প্রস্তুতি · মিশ্র MCQ'
   qs=mix(pool.flatMap(l=>l.items.map((_,j)=>question(l.id,j)))).slice(0,g>=0?Infinity:25)
  }
  if(qs.length)Tests.exam('বাংলা ব্যাকরণ · '+title,qs,false)
 }
 function bind(m){m.querySelectorAll('[data-btest]').forEach(b=>b.onclick=()=>test(b.dataset.btest))}
 const button=(k,s)=>`<button class="btn sm" data-btest="${k}">${s}</button>`
 function home(){
  const st=state(),a=scores(),n=Object.keys(st.done).length,next=L[st.last]&&!st.done[st.last]?L[st.last]:L.find(l=>!st.done[l.id]),bad=wrong()
  const m=P.setPage(`<section class="hero suite"><span class="chip">শুরু থেকে ভর্তি প্রস্তুতি</span><h1>বাংলা ব্যাকরণ</h1><p>${num(n)} / ২৮ পাঠ শেষ · ${num(a.length)} পরীক্ষা দেওয়া হয়েছে</p><a class="btn orange" href="#bangla-${next?.id??0}">${next?st.step[next.id]!=null?'চালিয়ে যাও':'পাঠ শুরু করো':'আবার পড়ো'} → ${next?.title||L[0].title}</a></section>
   <section class="card bn-tools"><h3>নিজেকে যাচাই করো</h3><div class="row">${button('write','HSC · ১২টি লিখিত')}${button('mixed','ভর্তি · ২৫টি MCQ')}${bad.length?button('wrong','ভুলগুলো আবার দাও · '+num(bad.length)):''}<a href="#bnhistory" class="btn ghost sm">ফলাফল ও রিভিউ →</a></div><p class="muted small">প্রতিটি উত্তরের পর ব্যাখ্যা দেখবে। শেষে পুরো পরীক্ষার ফল মিলিয়ে নাও। লিখিত পরীক্ষায় নির্দিষ্ট উত্তর মিলিয়ে নম্বর দেওয়া হয়।</p></section>
   <nav class="suite-nav">${groups.map((g,i)=>`<button class="btn sm ghost" data-jump="${i}">${g}</button>`).join('')}</nav>
   ${groups.map((g,i)=>`<section class="bn-group"><div class="row"><h2>${num(i+1)} · ${g}</h2><span class="sp"></span>${button('g'+i,'ধাপ পরীক্ষা')}</div><div class="suite-grid">${L.slice(limits[i],limits[i+1]).map(l=>{
    const attempts=a.filter(x=>x.title==='বাংলা ব্যাকরণ · '+l.title)
    return `<article class="card"><small>${st.done[l.id]?'✓ পড়া শেষ':'পাঠ '+num(l.id+1)}${attempts.length?' · সেরা '+num(Math.max(...attempts.map(r=>r.pct)))+'%':''}</small><h3><a href="#bangla-${l.id}">${l.title}</a></h3><div class="row">${link(l.id,'পড়ো')}${button(l.id,'৬ প্রশ্ন')}</div></article>`
   }).join('')}</div></section>`).join('')}`)
  bind(m)
  m.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>m.querySelectorAll('.bn-group')[b.dataset.jump].scrollIntoView())
 }
 function lesson(id){
  const l=L[id];if(!l)return home()
  const st=state(),key='bn-'+id
  st.last=id
  const d=BN_DEPTH[id]
  const reveal=j=>`<details><summary>${l.items[j][0]}</summary><b>${l.items[j][1]}</b><p>${d.why[j]}</p></details>`
  function show(step){
   st.step[id]=step
   if(!st.done[id])Ninja.put(key,{hash:'bangla-'+id,title:l.title,kind:'বাংলা ব্যাকরণ',pct:Math.round(step*100/4)})
   S.save()
   const m=P.setPage(`<div class="bn-read"><div class="suite-nav"><a href="#bangla">← বাংলা ব্যাকরণ</a><span class="sp"></span>পাঠ ${num(id+1)} / ২৮</div><article class="card"><h1>${l.title}</h1>
   <div class="bn-steps">${['মূল ধারণা','বিশ্লেষণ','ভুল এড়াই','নিজে করো'].map((t,j)=>`<button class="btn sm ${step===j?'':'ghost'}" aria-pressed="${step===j}" data-step="${j}">${num(j+1)}. ${t}</button>`).join('')}</div>
   <div class="bn-study">
   ${step===0?`<h2>${d.heading}</h2><p>${d.idea}</p><div class="bn-note"><b>মনে রাখো</b><p>${l.rule}</p></div>`:
     step===1?`<h2>উদাহরণ ভেঙে দেখি</h2><div class="bn-note">${l.example}</div><p>${d.walk}</p><h3>পাশাপাশি মিলিয়ে দেখো</h3><dl class="bn-map">${BN_MAP[id].map((s,i)=>i%2?`<dd>${s}</dd>`:`<dt>${s}</dt>`).join('')}</dl><h3>আরেকটি প্রয়োগ</h3>${reveal(3)}`:
     step===2?`<h2>কোথায় ভুল হতে পারে?</h2><div class="bn-note warn">${d.trap}</div><h3>কারণ মিলিয়ে দেখো</h3>${reveal(1)}${reveal(4)}`:
     `<h2>খাতায় চেষ্টা করো</h2><p>${tips[id]}</p><p class="muted small">আগে নিজে উত্তর দাও। তারপর প্রশ্নে চাপ দিয়ে সমাধান দেখো।</p>${[0,2,5].map(reveal).join('')}`}
   </div>
   <div class="row">${step?`<button class="btn ghost sm" data-step="${step-1}">← পেছনে</button>`:''}${step<3?`<button class="btn" data-step="${step+1}">${['উদাহরণ দেখো','ভুল চিনে নাও','চেষ্টা করো'][step]} →</button>`:'<button id="finish-bn" class="btn orange">পড়া শেষ · টেস্ট দাও →</button><button id="bn-done" class="btn ghost">শুধু পড়া শেষ</button>'}</div></article><div class="suite-nav">${id?link(id-1,'← আগের পাঠ'):''}${link((id+1)%L.length,id===27?'প্রথম পাঠ':'পরের পাঠ →')}</div></div>`)
   m.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(+b.dataset.step))
   const finish=()=>{st.done[id]=true;delete S.S.pending?.[key];S.flush()}
   if(step===3){
    m.querySelector('#finish-bn').onclick=()=>{finish();test(String(id))}
    m.querySelector('#bn-done').onclick=()=>{finish();location.hash='bangla'}
   }
  }
  show(st.step[id]||0)
 }
 return {home,lesson,grade,question}
})()
