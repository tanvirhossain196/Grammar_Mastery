const Tests=(function(){
 const P=TM_PAGES,S=TM_STORE,{esc}=TM_UI,main=()=>document.querySelector('#main')
 const all=()=>[...(S.S.smart?.results||[]),...S.S.exams,...(S.S.history||[]).filter(a=>a.max&&a.kind!=='Exam')].sort((a,b)=>b.ts-a.ts)
 const kind=a=>a.smart?"Smart Study":a.questions?.[0]?.type==="bangla"?"বাংলা ব্যাকরণ":a.questions?.[0]?.guide!=null||a.src?.startsWith('guide-')?'Parts of Speech':a.kind==='Word test'?'Vocabulary':a.title?.startsWith('Tense ·')?'Tense':a.details?'Exam':'Practice'
 const btn=(url,t)=>`<a class="btn ghost sm" href="#${url}">${t}</a>`
 const header=(label,title,sub)=>`<section class="hero suite"><span class="chip">${label}</span><h1>${title}</h1><p>${sub}</p></section>`
 const rail=`<nav class="suite-nav">${btn('learn','Tense')}${btn('postests','Parts of Speech tests')}${btn('exams','Exams')}${btn('history','Test History')}</nav>`
 function tenses(){
  const lessons=S.LESSONS.filter(l=>l.kind==='tense')
  P.setPage(header('TENSE COURSE','12 English Tenses',`${lessons.filter(l=>S.S.done[l.id]).length} / 12 completed · পাঠ বেছে নাও অথবা সরাসরি টেস্ট দাও।`)+
    ['Present','Past','Future'].map((g,i)=>`<h2>${g} Tense</h2><div class="suite-grid">${lessons.slice(i*4,i*4+4).map(l=>`<article class="card"><small>${S.S.done[l.id]?'✓ Completed':'LESSON '+String(l.t+1).padStart(2,'0')}</small><h3><a href="#lesson-${l.id}">${esc(l.title)}</a></h3><div class="row">${btn('lesson-'+l.id,'Read')}<button data-tense="${l.t}" class="btn sm">Test →</button></div></article>`).join('')}</div>`).join('')+`<div class="suite-nav">${btn('course','Full course · 26 chapters')}${btn('history','Test History')}</div>`)
  main().querySelectorAll('[data-tense]').forEach(b=>b.onclick=()=>exam('Tense · '+lessons[+b.dataset.tense].title,TM_Q.buildQuestions({count:10,tenses:[+b.dataset.tense],types:['mcq','fill','b2e','identify'],mixDiff:false}),false))
 }
 const topics=['Parts of Speech','Identifying words','Types of noun','Number','Gender & case','Articles','Adjectives','Degrees of comparison','Verb forms','Subject–verb agreement','Adverbs','Prepositions','Time & place','Since, for & direction','Common prepositions','Mixed exercises']
 const extras=[
 ['Pronoun','শূন্যস্থানে সঠিক সর্বনাম বসাও।',["Rina is here. ___ is reading. (She/Her)","Give the book to ___ (I/me).","The red pen is ___ (my/mine).","They made it ___ (themselves/them).","___ is calling? (Who/Whom)"],['She','me','mine','themselves','Who'],['কর্তা হিসেবে she বসে।','to-এর পরে object form me লাগে।','বিশেষ্য ছাড়া মালিকানা বোঝাতে mine লাগে।','নিজেরা করেছে বোঝাতে themselves বসে।','কাজটি কে করছে জিজ্ঞেস করলে who হয়।']],
 ['Conjunction','সঠিক সংযোজক বসাও।',['I was tired, ___ I finished. (but/or)','Tea ___ coffee? (or/because)','I stayed home ___ it rained. (because/or)','Both Ali ___ Rina came. (and/but)','Wait here ___ I return. (until/or)'],['but','or','because','and','until'],['বিপরীত ভাব যুক্ত করে but।','বিকল্প বোঝায় or।','কারণ বোঝায় because।','Both-এর সঙ্গে and বসে।','কোন সময় পর্যন্ত বোঝাতে until বসে।']],
 ['Interjection','বিস্ময়সূচক শব্দটি লেখো।',['Wow! What a view!','Ouch! That hurts.','Hurray! We won!','Alas! The bird is dead.','Oops! I dropped it.'],['Wow','Ouch','Hurray','Alas','Oops'],['বিস্ময়','ব্যথা','আনন্দ','দুঃখ','ভুলের প্রতিক্রিয়া'].map(s=>s+' প্রকাশ করছে।')]]
 function bank(){
   const pools=topics.map(()=>[])
   GUIDE.forEach((t,i)=>t.ex?.forEach(([marked,answer],index)=>{
    const prompt=i===12?'Identify the highlighted word’s part of speech':i===196?'Correct the sentence':topics[t.chapter]+' · উত্তর লিখো। কিছু না বসলে — লেখো।'
    pools[t.chapter].push({marked,answer,prompt,guide:i,index})
   }))
   const sets=topics.slice(1).map((name,i)=>[name,pools[i+1]])
   extras.forEach(([name,prompt,stems,ans,rules])=>sets.push([name,stems.map((marked,index)=>({marked,index,answer:ans[index],explain:rules[index],prompt,guide:12}))]))
   sets.unshift(['All topics',sets.flatMap(a=>a[1])])
   return sets
 }
 function exam(title,questions,writeOnly=true,sourceId){
   Ninja.leave()
   P.resumeExam({title,sourceId,examId:'custom-retry-'+uid(),questions,writeOnly})
 }
 function pos(category){
   const sets=bank()
   P.setPage(header('TOPIC TESTS','Parts of Speech','একটি বিষয় বেছে নাও। সব উত্তর জমা দেওয়ার পর নম্বর ও ব্যাখ্যা দেখবে।')+`<div class="suite-nav"><label>প্রশ্নসংখ্যা <select id="size"><option>5</option><option selected>10</option><option>20</option><option value="999">All</option></select></label>${btn('contexts','Read lessons')}${btn('history','Test History')}</div><div class="suite-grid">${sets.map(([n,qs],i)=>`<article class="card"><small>${qs.length} QUESTIONS</small><h3>${n}</h3><button class="btn sm" data-pos="${i}">Start test →</button></article>`).join('')}</div>`)
   main().querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>{
    const [n,qs]=sets[b.dataset.pos]
    for(let i=qs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[qs[j],qs[i]]=[qs[i],qs[j]]}
    exam('Parts of Speech · '+n,qs.slice(0,+document.querySelector('#size').value).map(q=>({...q,stem:q.marked.replaceAll('**',''),type:'context',kind:'free',diff:'m',t:-1})))
   })
   const size=document.querySelector('#size')
   size.onchange=()=>main().querySelectorAll('[data-pos]').forEach(b=>b.textContent='Start · '+Math.min(+size.value,sets[b.dataset.pos][1].length)+' Q →')
   size.onchange()
   const related={article:[5],noun:[2,3,4],adjective:[6,7],verb:[8,9],adverb:[10],preposition:[11,12,13,14],pronoun:[16],conjunction:[17],interjection:[18],foundation:[1],practice:[15]}[category]
   if(Array.isArray(related)){
     main().querySelectorAll('[data-pos]').forEach(b=>b.closest('article').hidden=!related.includes(+b.dataset.pos))
     main().querySelector('.suite-nav').insertAdjacentHTML('beforeend',btn('postests','All topics'))
   }
 }
 const uid=()=>Date.now()+'-'+Math.random().toString(36).slice(2)
 const date=a=>new Date(a.ts).toLocaleString('en-GB')
 function retry(a){if(a.smart)return Smart.retry(a);
   const qs=JSON.parse(JSON.stringify(a.questions))
   if(a.details)return exam(a.title,qs,a.writeOnly??qs[0].guide!=null,a.id)
   if(a.kind==='Word test')return P.retryWords({...a,questions:qs},uid())
   P.launch(a.title,qs,{src:'retry-'+uid(),back:'#history'})
 }
 function list(filter=''){
   const rows=all()
   const numbers=new Map(),counts=new Map()
   for(const a of [...rows].reverse()){
     const k=kind(a)+'|'+a.title
     counts.set(k,(counts.get(k)||0)+1)
     numbers.set(a,counts.get(k))
   }
   const m=P.setPage(header('MY RESULTS','Test History',`${rows.length} completed · প্রতিবারের নম্বর ও উত্তর আলাদাভাবে রাখা হয়।`)+`<div class="suite-nav"><input type="search" aria-label="Search tests" placeholder="Search tests…"><select aria-label="Type"><option value="">All tests</option><option>বাংলা ব্যাকরণ</option><option>Smart Study</option><option>Exam</option><option>Tense</option><option>Practice</option><option>Parts of Speech</option><option>Vocabulary</option></select></div><div id="attempts"></div>`)
   m.insertAdjacentHTML("afterbegin",'<a class="btn ghost sm" href="#tap-history">Tap & Prove · ফলাফল →</a>')
   const draw=()=>{
    const q=m.querySelector('input').value.trim().toLowerCase(),k=m.querySelector('select').value
    m.querySelector('#attempts').innerHTML=rows.filter(a=>(!k||kind(a)===k)&&(kind(a)+' '+a.title).toLowerCase().includes(q)).map(a=>`<article class="card attempt"><b class="percent" data-pass="${a.pct>=80}">${a.pct}%</b><div><small>${kind(a)} · Attempt #${numbers.get(a)} · ${date(a)}</small><h3>${esc(a.title)}</h3><b>${a.score} / ${a.max} marks</b></div><div class="row">${btn('attempt-'+a.ts,'Review')}<button class="btn ghost sm" data-report16="${a.ts}">↓ PNG</button>${a.questions?.length?`<button class="btn sm" data-retry="${a.ts}">New attempt</button>`:'<small>মূল প্রশ্ন সংরক্ষিত নেই</small>'}</div></article>`).join('')||`<div class="card">কোনো ফল পাওয়া যায়নি। ${btn('exams','Choose a test')}</div>`
    m.querySelectorAll('[data-report16]').forEach(b=>b.onclick=()=>{const a=rows.find(r=>String(r.ts)===b.dataset.report16);Report16.save({...a,mode:a.kind==='Learn'?'Practice':a.kind||kind(a),details:a.details||a.answers?.map(x=>({correct:x[3]}))})})
    m.querySelectorAll('[data-retry]').forEach(b=>b.onclick=()=>retry(rows.find(a=>String(a.ts)===b.dataset.retry)))
   }
   m.querySelector('select').value=filter;m.querySelector('input').oninput=m.querySelector('select').onchange=draw;draw()
 }
 function review(ts){
   const a=all().find(r=>String(r.ts)===ts)
   if(!a)return list();if(a.smart)return Smart.result(ts)
   const data=a.details||a.answers?.map(([stem,yours,answer,correct],i)=>({stem,yours,answer,correct,why:a.notes?.[i]}))||[]
   const m=P.setPage(header(kind(a),esc(a.title),`${date(a)} · ${a.score}/${a.max} marks · ${a.pct}%`)+`<div class="suite-nav">${btn('history','← Test History')}${a.questions?.length?'<button class="btn sm" id="again">New attempt</button>':'<small>পুরোনো রেকর্ডে মূল প্রশ্নসেট নেই।</small>'}${a.details?btn('result-'+ts,'Full result'):''}</div><div class="row">${[['All',data],['Correct',data.filter(d=>d.correct)],['Mistakes',data.filter(d=>!d.correct)]].map(([n,r],i)=>`<button class="btn sm ghost" data-filter="${i}">${n} · ${r.length}</button>`).join('')}</div>`+data.map((d,i)=>{
    const q=a.questions?.[i]
    return `<article class="card answer-row" data-ok="${+!!d.correct}"><b>Q${i+1} · ${d.correct?'✓ Correct':d.partial?'Partly correct':'Incorrect'}${a.pasteQuestions?.includes(i+1)?' · Pasted':''}</b><p>${esc(q?.prompt||d.prompt||'')}</p><h3>${q?.marked?Guide.rich(q.marked):esc(d.stem||'')}</h3>${Textbook.clip(q)}${q?.sub?`<p>${esc(q.sub)}</p>`:''}<div class="pair10"><div><small>আপনার উত্তর</small><b>${esc(String(d.yours??'—'))}</b></div><div><small>সঠিক উত্তর</small><b>${esc(String(d.answer??'—'))}</b></div></div>${d.why?`<section class="explain10"><b>কারণ ও নিয়ম</b><p>${esc(d.why)}</p>${Textbook.clip(q,true)}</section>`:''}</article>`
   }).join(''))
   Report16.add(m.querySelector('.suite-nav'),{...a,details:data,mode:a.kind==='Learn'?'Practice':a.kind||'Exam'});if(m.querySelector('#again'))m.querySelector('#again').onclick=()=>retry(a)
   m.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    m.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('ghost',x!==b))
    m.querySelectorAll('.answer-row').forEach(el=>el.hidden=b.dataset.filter!=='0'&&el.dataset.ok!==(b.dataset.filter==='1'?'1':'0'))
   })
   m.querySelector('[data-filter]').click()
 }
 function decorate(hash){
   const m=main()
   if(['home','progress','lab','contexts'].includes(hash)||/^(subject-|result-|review-|topic-)/.test(hash)){
     const anchor=m.querySelector('.subject-dock,.shortcuts')||m.querySelector('h1,h2')
     if(anchor) (anchor.closest('.hero')||anchor).insertAdjacentHTML('afterend',hash==='home'?'<nav class="suite-nav">'+btn('postests','Parts of Speech tests')+btn('course','Full course')+btn('history','Test History →')+'</nav>':rail)
     if(/^(result|review)-/.test(hash)){
       const a=all().find(r=>String(r.ts)===hash.split('-')[1])
       if(a?.questions?.length){
         const b=document.createElement('button')
         b.className='btn sm';b.textContent='New attempt · same questions'
         b.onclick=()=>retry(a)
         m.querySelector('#rt-img')?.before(b)
       }
     }
   }
   if(hash.startsWith('subject-')||hash.startsWith('topic-')){
     const current=m.querySelector('.subject-row [aria-current]')?.hash.slice(9)
     const link=m.querySelector('.suite-nav a[href="#postests"]')
     if(link&&current&&current!=='revision'){
       link.href='#postests-'+current
       link.textContent=current[0].toUpperCase()+current.slice(1)+' tests →'
     }
   }
   if(['home','exams','practice','progress'].includes(hash))m.querySelector('.suite-nav')?.insertAdjacentHTML('afterbegin','<a class="btn sm" href="#bangla">বাংলা ব্যাকরণ →</a>')
   if(hash==='home')m.querySelector('.study-home>div')?.insertAdjacentHTML('afterbegin','<img src="logo.svg" alt="" width="56" class="brandmark">')
 }
 return {all,retry,exam,list,review,pos,tenses,decorate}
})()
