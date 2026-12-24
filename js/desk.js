const Desk=(()=>{
 const e=TM_UI.esc
 const paths=[
 '<circle cx="34" cy="31" r="23" fill="#fff"/><path d="M34 14v17l12 7M12 9l-6 7M55 9l6 7"/><circle cx="34" cy="31" r="3" fill="#ffc445"/>',
 '<path fill="#fff" d="M5 13q16-6 29 3 13-9 29-3v37q-16-6-29 3-13-9-29-3Z"/><path d="M34 16v37M12 23l14 2m-14 8 14 2m16-10 14-2m-14 12 12-2"/>',
 '<path d="M9 42l29-32 13 12-29 32-16 3Z" fill="#ffbf40"/><path d="M9 42l13 12M32 17l13 12M33 55h27M44 44h16"/>',
 '<rect x="11" y="9" width="42" height="45" rx="5" fill="#fff"/><path d="M20 19h22M20 28h15M20 37h8"/><circle cx="49" cy="43" r="14" fill="#ffcc50"/><path d="M42 43l5 5 9-11"/>',
 '<path fill="#fff" d="M8 54V34h12v20m7 0V24h12v30m7 0V13h12v41Z"/><path d="M6 23L23 9l7 4L45 4" stroke="#e49900"/>',
 '<path fill="#fff" d="M9 52V12h48v40z"/><path d="M15 25h33M15 33h28M15 41h17"/><path stroke="#e59c00" d="M20 6v12M45 6v12"/>',
 '<path fill="#fff" d="M5 10h57v35H32L16 56V45H5Z"/><path d="M14 35l7-16 7 16m-11-5h8M36 20h17m-9 0v15"/>',
 '<path d="M6 31l27-23 28 23M13 27v26h40V27" fill="#fff"/><path fill="#ffc246" d="M26 53V34h14v19"/>'
 ]
 function art(i,word=''){
  return '<svg aria-hidden="true" class="inkpic" viewBox="0 0 72 66"><path fill="'+['#cef2e8','#ffedb9','#d7eafa','#fce0d9'][i%4]+'" d="M7 17Q30-5 55 8T64 50Q48 68 21 60T7 17"/><g stroke="#11625f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">'+paths[i%paths.length]+'</g>'+(word?'<rect x="16" y="39" width="56" height="25" rx="7" fill="#075e58"/><text x="44" y="56" font-size="12" font-weight="700" fill="white" text-anchor="middle">'+e(word)+'</text>':'')+'</svg>'
 }
 function pic(t,idx=0,scope=''){
  const name=String(t).toLowerCase()
  if(/present|past|future/.test(name)&&!/participle|adverb|preposition/.test(name)){
   const k=/past/.test(name)?0:/future/.test(name)?2:1,at=[70,180,290][k],cont=/continuous|progressive/.test(name),perfect=/perfect/.test(name)
   const a=perfect?at-50:at-(cont?35:0),z=perfect?at-6:at+(cont?35:0)
   return `<div class="cover timeart period${k}" aria-hidden="true"><svg viewBox="0 0 360 180"><circle cx="180" cy="215" r="175" fill="#fff" opacity=".06"/><path stroke="#ffffff70" d="M180 21v108" stroke-dasharray="4 4"/><path d="M27 94h305l-9-8m9 8-9 8" stroke="white" stroke-width="3" fill="none"/>${[70,180,290].map((v,j)=>`<circle cx="${v}" cy="94" r="5" fill="white"/><text x="${v}" y="146" text-anchor="middle" font-size="18" fill="${j===k?'#ffe593':'#e6fafa'}">${['অতীত','এখন','ভবিষ্যৎ'][j]}</text>`).join('')}<path d="M${a} 94H${z}" stroke="#ffc749" stroke-width="15" stroke-linecap="round" ${cont?'stroke-dasharray="2 18"':''}/><circle cx="${at}" cy="94" r="14" fill="#ffc749" stroke="white" stroke-width="4"/><g transform="translate(${at},49)"><circle r="24" fill="white"/><path d="${perfect?'M-11 0l7 7L11-8':cont?'M-12 0Q-6-16 0 0T12 0':'M0-13V0l10 6'}" stroke="#11575a" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg></div>`
  }
  let i=scope==='bn'?[11,9,10,1,7,7,12,7,11,1,2,3,11,7,10,10,11,14,13,10,11,10,15,15,15,15,15,15][idx]:scope==='pos'?({4:2,5:7,6:8,190:0,191:1,192:4,193:3,194:5,195:6})[idx]??[11,11,0,1,2,0,4,4,3,3,5,6,13,6,6,15,10,15][GUIDE[idx]?.chapter]:null
  if(i==null)i=[[/article/,0],[/pronoun/,2],[/noun|number/,1],[/adverb/,5],[/verb/,3],[/adjective|degree/,4],[/preposition/,6],[/interjection/,8],[/conjunction/,7],[/test|পরীক্ষা/,15],[/বানান/,10],[/ধ্বনি/,9],[/ক্রিয়া/,3],[/সন্ধি/,12],[/বিপরীত/,13],[/সমার্থক/,14]].find(([r])=>r.test(name))?.[1]??11
  return `<div class="cover landscape" aria-hidden="true" style="--x:${i%4*100/3}%;--y:${Math.floor(i/4)*100/3}%"></div>`
 }
 const links=[['learn','Tense',0],['contexts','Parts of Speech',6],['bangla','বাংলা ব্যাকরণ',2],['vocab','Vocabulary',1],['practice','Practice',2],['exams','Exams',3],['history','Test history',5],['insights','পড়ার রিপোর্ট',4]]
 function home(m){
  const old=m.firstElementChild,st=TM_STORE.stats(),s=TM_STORE.S
  const resume=Object.entries(s.pending||{}).sort((a,b)=>b[1].ts-a[1].ts)[0]
  const goal=s.goal||10
  const hub=document.createElement('section');hub.className='hub'
  hub.innerHTML=`<header class="summit"><div><small>NINJA GRAMMAR　 /　 আজকের লক্ষ্য</small><h1>স্বাগতম, ${e(s.profile?.name||'Learner')}</h1>
  <p>${st.today} / ${goal} প্রশ্ন　·　${st.streak} দিনের স্ট্রিক</p>
  <a class="btn orange sm" href="#${resume?'continue-'+encodeURIComponent(resume[0]):'learn'}">${resume?'Continue · '+e(resume[1].title):'পড়া শুরু করো'} →</a></div>
  <svg viewBox="0 0 340 176" aria-hidden="true"><circle cx="224" cy="82" r="62" fill="#ffca52"/><path fill="#65c2ae" d="M0 176L117 69l69 63 62-56 92 68v32Z"/><path fill="#194e50" d="M32 176L179 26l98 111 63-43v82Z"/><path fill="#e0fff5" d="M131 75l48-49 46 52-33-13-12 14-17-21Z"/><path stroke="white" stroke-width="3" d="M179 26V2"/><path fill="#ffbc37" d="M180 2l34 8-34 9Z"/><path d="M0 176Q94 119 177 151T340 121V176Z" fill="#083f41"/><path d="M168 176q78-25 17-45t-6-44" fill="none" stroke="#ffcb62" stroke-width="4" stroke-dasharray="5 5"/></svg></header>
  <nav class="hub-grid">${links.map(([k,n,i])=>`<a href="#${k}">${k==='vocab'?'':art(i)}<b>${n}</b></a>`).join('')}</nav><nav class="hub-tabs"></nav>`
  m.prepend(hub)
  const pending=Object.entries(s.pending||{}).sort((a,b)=>b[1].ts-a[1].ts)
  const results=Tests.all().slice(0,4)
  const stamp=t=>new Date(t).toLocaleString('bn-BD',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})
  const row=([key,a])=>`<div class="drow"><div><b>${e(a.title)}</b><small>${stamp(a.ts)} · ${Math.round(a.pct||0)}%</small></div><a class="go9" href="#continue-${encodeURIComponent(key)}">▷ চালিয়ে যান</a></div>`
  hub.querySelector('.hub-tabs').remove()
  hub.insertAdjacentHTML('beforeend',`<div class="boards"><div><article class="paper9"><header>যেখানে থেমেছিলেন <a href="#history">সব ফলাফল →</a></header>
  ${pending.slice(0,4).map(row).join('')||'<p>পাঠ বা টেস্ট অসমাপ্ত রাখলে এখানে ফিরে আসতে পারবেন।</p>'}
  ${pending.length>4?'<details><summary>আরও '+(pending.length-4)+'টি</summary>'+pending.slice(4).map(row).join('')+'</details>':''}
  <header>সাম্প্রতিক ফলাফল</header>${results.map((a,i)=>`<div class="drow"><div><a href="#${a.smart?'score':'attempt'}-${a.ts}">${e(a.title)}</a><small>${stamp(a.ts)} · ${a.score}/${a.max}</small></div><b>${a.pct}%</b>${a.questions?.length?'<button class="go9" data-repeat="'+i+'">আবার দিন</button>':''}</div>`).join('')||'<a href="#exams">প্রথম পরীক্ষা দিন →</a>'}
  </article><article class="paper9 acct"><header>আমার অ্যাকাউন্ট <a href="#profile">প্রোফাইল →</a></header></article></div>
  <div><article class="paper9 today9"></article>${weak()}</div></div>`)
  hub.querySelectorAll('[data-repeat]').forEach(b=>b.onclick=()=>Tests.retry(results[b.dataset.repeat]))
  const account=hub.querySelector('.acct')
  for(const x of old.querySelectorAll('#account,.continue-panel>details'))account.append(x)
  const timer=old.querySelector('.time-report')
  if(timer)hub.append(timer)
  old.remove()
  const today=TM_STORE.dk(),plan=s.routine,day=plan?.plan?.days.find(x=>x.date===today)
  const tasks=day?.tasks||[],panel=hub.querySelector('.today9')
  function drawDay(){
   const done=tasks.map((t,i)=>!!(plan.checks[today+'#'+i]||t.kind==='learn'&&s.done[t.h?.slice(8)]))
   const count=done.filter(Boolean).length
   panel.innerHTML=`<header>আজকের রুটিন<a href="#routine">${plan?'রুটিন দেখুন':'রুটিন বানান'} →</a></header>
   <div class="fire9"><i>♨</i><b>${st.streak} দিনের স্ট্রিক<small>প্রতিদিন অনুশীলন করুন</small></b></div>
   <div class="week9">${Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-d.getDay()+i);const k=TM_STORE.dk(d);return '<span>'+['র','সো','ম','বু','বৃ','শু','শ'][i]+'<b class="'+(k===today?'now':s.activity[k]?'played':'')+'">'+d.getDate()+'</b></span>'}).join('')}</div>
   ${tasks.map((t,i)=>`<label class="task9"><input type="checkbox" ${done[i]?'checked':''} data-task="${i}"><span>${e(t.t)}</span><small>${t.min} মিনিট</small></label>`).join('')||'<p>'+(day?.rest?'আজ বিশ্রামের দিন।':'আজ কোনো সেশন নেই। সময় ও লক্ষ্য বেছে রুটিন সাজান।')+'</p>'}
   ${tasks.length?'<progress max="'+tasks.length+'" value="'+count+'"></progress> '+count+'/'+tasks.length:''}`
   panel.querySelectorAll('input').forEach(x=>x.onchange=()=>{plan.checks[today+'#'+x.dataset.task]=x.checked;TM_STORE.flush();drawDay()})
  }
  drawDay()
 }
 function weakName(x){
   const k=TM_STORE.mistakeChapter(x)
   return x.guideQuestion?.topic||TM_STORE.lessonById(k)?.title||x.where||x.cat
 }
 function weak(local=false){
  const S=TM_STORE,counts=new Map()
  for(const x of S.S.mistakes.filter(x=>!x.fixed)){
   const name=weakName(x)
   counts.set(name,(counts.get(name)||0)+1)
  }
  const rows=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,4)
  return `<article class="paper9 weak9"><header>আপনার দুর্বল জায়গা${local?'':'<a href="#mistakes">বিস্তারিত →</a>'}</header>${rows.map(([name,n])=>`<div class="drow"><b>${e(name)}</b><i><em style="width:${100*n/rows[0][1]}%"></em></i><small>${n}টি ভুল</small></div>`).join('')||'<p>এখন কোনো অমীমাংসিত ভুল নেই।</p>'}${rows.length?'<a class="tip9" data-weak="'+e(rows[0][0])+'" href="#'+(local?'practice':'mistakes')+'" >আগে '+e(rows[0][0])+' অধ্যায়ের ভুলগুলো অনুশীলন করুন →</a>':''}</article>`
 }
 function render(h){
  const m=document.querySelector('#main')
  const lead=m.querySelector('.guide-hero')
  if(lead){m.prepend(lead);lead.after(m.querySelector('.subject-dock'))}
  if(h.startsWith('topic-')){
   const reader=m.querySelector('.reader'),dock=m.querySelector('.subject-dock'),idx=+h.slice(6)
   if(reader&&dock){
    const head=document.createElement('header');head.className='readerTitle folio'
    const title=reader.querySelector('h1'),name=title.textContent
    const block=document.createElement('div');block.append(reader.querySelector('small'),title);head.append(block);head.insertAdjacentHTML('beforeend',pic(name,idx,'pos'))
    const tools=m.querySelector('.mode-links'),menu=document.createElement('details')
    menu.className='guideMenu';menu.innerHTML='<summary>অধ্যায় ও উপবিষয় বদলান</summary>'
    const picker=m.querySelector('.topic-nav')
    menu.append(dock,picker)
    m.querySelectorAll(':scope>.suite-nav').forEach(el=>menu.append(el))
    if(tools){tools.querySelector('b')?.remove();tools.prepend(menu);m.prepend(head,tools)}
    else m.prepend(head,menu)
    const nav=document.createElement('nav');nav.className='path11'
    let n=0
    for(const section of reader.querySelectorAll('.transcript')){
     const nodes=[...section.children];let card
     for(const x of nodes){
      const label=x.textContent.trim().replace(/^\*\*|\*\*$/g,'')
      if(/^PART \d+$|^Chapter \d+\s*[—:-]/i.test(label)||label===name) {x.remove();continue}
      if(!card||x.matches('.subhead')){
       card=document.createElement('section');card.className='studyBlock'
       const heading=document.createElement('h2'),k=++n
       const title=x.matches('.subhead')?label:x.matches('.table-scroll')?'ছকে বুঝে নাও':x.matches('.prompt-row')?'অনুশীলন':k===1?'মূল ধারণা':'পাঠের পরবর্তী অংশ'
       heading.innerHTML='<span>'+String(k).padStart(2,'0')+'</span>'+e(title)
       card.append(heading);section.append(card)
       const btn=document.createElement('button'),target=card
       btn.textContent=k+' · '+title.slice(0,35)+(title.length>35?'…':'')
       btn.onclick=()=>target.scrollIntoView();nav.append(btn)
       if(x.matches('.subhead')){x.remove();continue}
      }
      if(x.matches('.line')&&/^(Example|উদাহরণ|✓|✗|❌|✅)/.test(label))x.classList.add('marked11')
      card.append(x)
     }
    }
    if(idx===53)reader.querySelector('.studyBlock')?.insertAdjacentHTML('beforeend','<div class="marked11"><b>ছবিটি দেখে বলো</b><p>I see <strong>an apple</strong>, <strong>a book</strong> and <strong>an umbrella</strong>. <strong>The book</strong> is blue.</p>apple ও umbrella উচ্চারণের শুরুতে স্বরধ্বনি, তাই an। book শুরু হয় ব্যঞ্জনধ্বনি দিয়ে, তাই a। পরের বাক্যে আগেই দেখা নির্দিষ্ট বইটির কথা বলছি, তাই the book।</div>')
    if(n>1)reader.prepend(nav)
    const refs=document.createElement('details');refs.className='guideMenu';refs.innerHTML='<summary>মূল বই ও প্রদর্শন</summary>'
    refs.append(reader.querySelector('.reader-tools'));reader.append(refs)
   }
  }
  if(h.startsWith('lesson-')){
   const sections=[...m.querySelectorAll('.sect')]
   if(sections.length){
    const nav=document.createElement('nav');nav.className='paper-nav lesson-route'
    sections.forEach((s,i)=>{const title=s.querySelector('h2')?.textContent;if(!title)return
     const b=document.createElement('button');b.textContent=title.split(' · ')[0];b.onclick=()=>s.scrollIntoView({block:'start'});nav.append(b)})
    sections[0].before(nav)
   }
  }
  m.dataset.view=h.split('-')[0]
  if(h==='home'){
   home(m)
   const st=TM_STORE.stats()
   const bar=m.querySelector('.summit')
   bar.insertAdjacentHTML('beforeend','<div class="goal-meter"><i style="width:'+Math.min(100,100*st.today/(TM_STORE.S.goal||10))+'%"></i></div>')
  }
  const heads={progress:['My Progress','সময়, ফলাফল ও অর্জন একসঙ্গে দেখো।',4],about:['About Ninja Grammar','বাংলায় বুঝে শেখো, নিজের গতিতে এগিয়ে যাও।',1],mistakes:['My Mistakes','ভুলের ধরন বেছে আবার চেষ্টা করো।',3],revision:['Revision Center','নিয়ম মনে করো, উদাহরণ দিয়ে মিলিয়ে নাও।',1],study:['Smart Study','আজকের কাজ আর বাকি পরীক্ষাগুলো দেখে নাও।',5],routine:['Study Planner','তোমার সময় অনুযায়ী পড়ার পরিকল্পনা সাজাও।',5],'exam-identify':['Identify the Tense','ক্রিয়ার গঠন আর সময়ের সংকেত দেখে Tense চেনো।',0]}
  if(heads[h]){
   const [title,desc,i]=heads[h],heading=m.querySelector('h1')
   if(heading){
    const banner=document.createElement('header');banner.className='folio'
    banner.innerHTML='<div><small>NINJA GRAMMAR</small><h1>'+e(h==='routine'&&!m.querySelector('#rt-form')?heading.textContent:title)+'</h1><p>'+desc+'</p></div>'+art(i)
    if(h==='study'){m.querySelector('.sm-head').before(banner);heading.remove()}
    else if(h==='routine'&&m.querySelector('#rt-form'))heading.closest('.rt-hero').replaceWith(banner)
    else heading.replaceWith(banner)
   }
  }
  if(h==='progress'){
   const panel=m.querySelector('.time-report'),wrap=panel.parentElement
   const nav=document.createElement('nav');nav.className='hub-tabs report-nav';panel.before(nav)
   const children=[...wrap.children].slice([...wrap.children].indexOf(panel))
   let tab=0
   for(const x of children){
    if(x.matches('.grid.g2'))tab=1
    if(x.matches('h2')&&/Badges/.test(x.textContent))tab=2
    if(x.matches('h2')&&/Reports/.test(x.textContent))tab=3
    x.dataset.tab=x.matches('.suite-nav,.guide-banner')?3:tab
   }
   ;['সময় ও সারাংশ','বিশ্লেষণ','Badges','রিপোর্ট'].forEach((name,i)=>{
    const b=document.createElement('button');b.textContent=name;nav.append(b)
    b.onclick=()=>{children.forEach(x=>x.hidden=+x.dataset.tab!==i);for(const y of nav.children)y.setAttribute('aria-pressed',String(b===y));window.dispatchEvent(new Event('resize'))}
   });nav.firstChild.click()
  }
  if(h==='mistakes')m.querySelector('.folio')?.insertAdjacentHTML('afterend',weak(true))
  const suggestion=m.querySelector('.tip9')
  if(suggestion)suggestion.onclick=ev=>{
   ev.preventDefault()
   const qs=[]
   for(const x of TM_STORE.S.mistakes.filter(x=>!x.fixed&&weakName(x)===suggestion.dataset.weak).slice(-20)){
    try{
     const q=x.original||x.guideQuestion||TM_Q.gen(x.type,x.t>=0?x.t:0)
     if(q)qs.push({...JSON.parse(JSON.stringify(q)),fromMistake:x.id})
    }catch{}
   }
   if(!qs.length)return TM_UI.toast('এই ভুলের প্রশ্নটি পাওয়া যায়নি।')
   TM_PAGES.launch('Mistake retake · '+suggestion.dataset.weak,qs,{src:'retake-'+Date.now(),back:'#mistakes'})
  }
  if(h==='about'){
   const box=m.querySelector('.card')
   box.classList.add('about-body');Manual.mount(box)
   box.querySelector('h3').textContent='উৎস ও সীমাবদ্ধতা'
   box.before(Object.assign(document.createElement('nav'),{className:'desk-extras',innerHTML:'<a href="#learn">12 Tenses</a><a href="#contexts">Parts of Speech</a><a href="#bangla">বাংলা ব্যাকরণ</a><a href="#study">Smart Study</a>'}))
  }
  if(h==='routine'&&!m.querySelector('.phase')){
   const grid=m.querySelector('.rt-grid')
   if(grid) for(const [i,name] of [[4,'০২　তারিখ ও সময়সূচি'],[0,'০১　লক্ষ্য ও সময়']])grid.children[i].insertAdjacentHTML('beforebegin','<h3 class="phase">'+name+'</h3>')
  }
  if(h==='study'){
   const grid=m.querySelector('.sm-grid')
   grid?.classList.add('desk-study')
   grid?.querySelectorAll('section').forEach((x,i)=>x.insertAdjacentHTML('afterbegin',art([5,4,1,5,3,0][i]||0)))
  }
  if(h==='exam-identify'){
   const card=m.querySelector('#ex-n')?.closest('.card')
   if(card){card.classList.add('identify-box');card.querySelector('.folio')?.after(card.querySelector('.pill'))
    card.querySelector('ul').insertAdjacentHTML('beforebegin','<details class="demo"><summary>নমুনা প্রশ্ন　·　She has just arrived.</summary><b>Present Perfect</b><p>has + arrived (V3) দিয়ে সম্পন্ন কাজের বর্তমান ফল বোঝানো হয়েছে।</p></details>')}
  }
  const arena=m.querySelector('.arena')
  if(arena){
   const ex=h.startsWith('exams')
   arena.classList.add(ex?'exam-room':'practice-room')
   const f=arena.querySelector('.forge')
   f.insertAdjacentHTML('beforebegin','<div class="mode-note">'+(ex?'পরীক্ষা　·　প্রতিটি উত্তর জমা দিলে লক হবে। শেষে নম্বর ও ব্যাখ্যা দেখবে।':'অনুশীলন　·　একটি টপিক বেছে নাও। প্রতি উত্তরের পরেই ব্যাখ্যা দেখবে।')+'</div>')
   if(!ex){
    f.elements.count.value='5';f.elements.count.onchange()
    f.insertAdjacentHTML('beforebegin','<nav class="quick"><b>দ্রুত শুরু · নির্বাচিত অধ্যায়</b><button data-size="5">৫টি MCQ</button><button data-size="10">১০টি মিশ্র প্রশ্ন</button></nav>')
    arena.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{f.elements.count.value=b.dataset.size;f.elements.format.value=b.dataset.size==='5'?'mcq':'mix';f.elements.count.onchange();f.requestSubmit()})
   }
  }
  if(/^(learn|course|revision|postests|lab|bangla|exams|practice)(-|$)/.test(h))m.querySelectorAll('.suite-grid>.card,.g3>.card,.ng-grid>article.card').forEach((x,i)=>{
   const title=x.querySelector('h3,strong,b')?.textContent
   if(title&&!x.querySelector('img,svg'))x.insertAdjacentHTML('afterbegin',pic(title,i,h==='bangla'?'bn':''))
  })
 }
 return {render,pic}
})()
