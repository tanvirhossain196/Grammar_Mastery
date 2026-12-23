const Guide=(()=>{
 const P=TM_PAGES,S=TM_STORE,{esc}=TM_UI
 const norm=t=>t.normalize('NFC').replace(/\*\*|\s+/g,'').toLowerCase()
 const chapter=['Introduction',...GUIDE.filter(t=>t.title.startsWith('Chapter ')).map(t=>t.title.split(' — ')[1])]
 const part=['Introduction','Foundation','Noun','Noun','Noun','Article','Adjective','Adjective','Verb','Verb','Adverb','Preposition','Preposition','Preposition','Preposition','Practice','Revision','Answers']
 const ref=i=>'topic-'+i, id=i=>'Context-'+i
 const done=i=>!!S.S.guideDone?.[i]
 const label=i=>GUIDE[i].title.replace(/^Chapter \d+ — /,'').replace(/^[^a-zA-Z0-9\u0980-\u09ff]+/u,'')
 const title=i=>(GUIDE[i].chapter?'Ch. '+GUIDE[i].chapter+' · ':'')+label(i)
 const items=GUIDE.map((t,i)=>({...t,i,text:norm([t.title,chapter[t.chapter],...t.sections.flatMap(s=>s.lines.flatMap(l=>l[1]))].join(' '))}))
 const count=()=>items.filter(t=>done(t.i)).length
 const banner=()=>`<a href="#contexts" class="guide-banner card"><span class="guide-icon">Aa</span><span><small>GRAMMAR GUIDE</small><strong>Parts of Speech</strong><span>১৭টি অধ্যায় · ২৫৬টি প্রশ্ন</span></span><span class="sp"></span><b>${count()} / ${items.length} ✓</b><span>→</span></a>`
 const search=P.search
 P.search=q=>[...search(q).slice(0,6),...items.filter(t=>norm(q)&&t.text.includes(norm(q))).sort((a,b)=>Number(norm(b.title).includes(norm(q)))-Number(norm(a.title).includes(norm(q)))).slice(0,6).map(t=>({t:title(t.i),s:'Parts of Speech · p. '+t.page,h:'#'+ref(t.i)}))]
 const home=P.home
 P.home=()=>{
   home()
   const hero=document.querySelector('#main .hero')
   const paths=[['Parts of Speech','contexts',count(),GUIDE.length],['Tense course','learn',S.LESSONS.filter(l=>S.S.done[l.id]).length,S.LESSONS.length],['Vocabulary','vocab',Object.keys(S.S.vocab?.learned||{}).length,TM_VOCAB.data().length]]
   hero.classList.add('study-home')
   const intro=document.createElement('div')
   intro.append(...hero.childNodes);hero.append(intro)
   hero.insertAdjacentHTML('beforeend',`<aside class="journey"><b>Learning overview</b>${paths.map(([label,url,n,max])=>`<a href="#${url}"><span>${label}</span><small>${n} / ${max}</small><i><em style="width:${n*100/max}%"></em></i></a>`).join('')}</aside>`)
   hero.insertAdjacentHTML('afterend',`<nav class="shortcuts" aria-label="Study shortcuts">${[['contexts','Parts of Speech','পদের পরিচয়','Aa'],['learn','Tenses','১২টি টেন্স','12'],['vocab','Vocabulary','শব্দভান্ডার','A–Z'],['practice','Practice','অনুশীলন','✓']].map(([url,name,bn,icon])=>`<a href="#${url}"><i>${icon}</i><span>${name}<small>${bn}</small></span></a>`).join('')}</nav>`)
   const panel=document.querySelector('#account').parentElement.parentElement;panel.classList.add('continue-panel');panel.insertAdjacentHTML('afterend',banner())}
 const learn=P.learn
 P.learn=()=>{learn();document.querySelector('#main a[href="grammar.pdf"]').outerHTML=banner()}
 const progress=P.progress
 P.progress=()=>{progress();document.querySelector('#main h1')?.insertAdjacentHTML('afterend',banner())}
 const categories=[
  ['Article','a · an · the',[5],190],['Noun','Name a person, place or thing',[2,3,4],191],
  ['Adjective','Describe a noun',[6,7],192],['Verb','Actions and states',[8,9],193],
  ['Adverb','How, when and where',[10],194],['Preposition','Place, time and direction',[11,12,13,14],195],
  ['Pronoun','সর্বনাম',[],4],['Conjunction','সংযোজক অব্যয়',[],5],['Interjection','আবেগসূচক অব্যয়',[],6],
  ['Foundation','শব্দের পরিবার',[0,1]],['Practice','মিশ্র অনুশীলনী',[15]],['Revision','Cheat sheet & answers',[16,17]]
 ].map(([name,subtitle,chapters,extra])=>({name,subtitle,slug:name.toLowerCase(),topics:items.filter(t=>chapters.includes(t.chapter)||t.i===extra)}))
 function navigation(group,current){
   const tab=(url,name,active)=>`<a href="#${url}" ${active?'aria-current="page"':''}>${esc(name)}</a>`
   return `<div class="subject-dock"><nav class="subject-row" aria-label="Parts of Speech">${tab('contexts','All',!group)}${categories.map(g=>tab('subject-'+g.slug,g.name,g===group)).join('')}</nav>
   ${group?`<div class="unit-label"><a href="#subject-${group.slug}">${group.name}</a> · ${group.topics.length} topics</div><nav class="unit-row" aria-label="Topics in ${group.name}">${group.topics.map((t,j)=>tab(ref(t.i),(done(t.i)?'✓ ':'')+(j+1)+'. '+label(t.i),current===t.i)).join('')}</nav>`:''}</div>`
 }
 function align(m){
   for(const row of m.querySelectorAll('.subject-dock nav')){
     const wrap=document.createElement('div')
     wrap.className='rail'
     row.before(wrap)
     wrap.append(row)
     for(const dir of [-1,1]){
       const button=document.createElement('button')
       button.type='button'
       button.textContent=dir<0?'‹':'›'
       button.setAttribute('aria-label',(dir<0?'Scroll left · ':'Scroll right · ')+row.getAttribute('aria-label'))
       button.onclick=()=>row.scrollBy({left:dir*row.clientWidth*.8,behavior:'smooth'})
       if(dir<0)wrap.prepend(button);else wrap.append(button)
     }
   }
   for(const a of m.querySelectorAll('.subject-dock [aria-current]')){
     const box=a.parentElement
     if(a.offsetLeft-box.offsetLeft+a.offsetWidth>box.clientWidth)box.scrollLeft=a.getBoundingClientRect().left-box.getBoundingClientRect().left-12
   }
 }
 function library(slug){
  const group=categories.find(c=>c.slug===slug)
  const subset=group?.topics||items
  const m=P.setPage(`${navigation(group)}<section class="hero guide-hero"><span class="chip">Ninja Grammar · Parts of Speech</span><h1>${group?.name||'Parts of Speech'}</h1><p>${group?.subtitle||'উপরে একটি বিভাগ বেছে নিন অথবা নিচে শব্দ, নিয়ম বা উদাহরণ খুঁজুন।'}</p><div class="row"><a class="btn orange" href="#topic-${group?subset[0].i:2}">Start reading →</a><a class="btn ghost-w" href="grammar.pdf#page=${subset[0].page}" target="_blank">Original PDF</a><b>${subset.filter(t=>done(t.i)).length} / ${subset.length} completed</b></div></section>
  <section class="guide-filters"><input id="find-topic" type="search" placeholder="Search topics, rules and examples…" aria-label="Search Parts of Speech"><select id="chapters" aria-label="Chapter"><option value="">All chapters</option>${chapter.map((c,i)=>!subset.some(t=>t.chapter===i)?"":`<option value="${i}">${i||'•'} · ${esc(c)}</option>`).join('')}</select><select id="state" aria-label="Topic status"><option value="">All topics</option><option value="ex">Exercises</option><option value="open">In progress</option><option value="done">Completed</option></select></section><p id="matches" role="status"></p><div id="topics"></div>`)
  const [input,select,state]=m.querySelectorAll('.guide-filters input,.guide-filters select')
  align(m)
  const filterKey='filters-'+(slug||'contexts')
  const memory=JSON.parse(sessionStorage.getItem(filterKey)||'["","",""]')
  ;[input.value,select.value,state.value]=memory
  const draw=()=>{
   sessionStorage.setItem(filterKey,JSON.stringify([input.value,select.value,state.value]))
   const q=norm(input.value)
   const list=subset.filter(t=>(!select.value||t.chapter===+select.value)&&t.text.includes(q)&&(!state.value||(state.value==='ex'?t.ex:state.value==='done'?done(t.i):S.S.pending?.[id(t.i)])))
   m.querySelector('#matches').textContent=list.length+' topics · '+list.filter(t=>done(t.i)).length+' completed'
   m.querySelector('#topics').innerHTML=list.map(t=>{
    const a=S.S.pending?.[id(t.i)],i=t.i
    const line=q&&t.sections.flatMap(s=>s.lines).map(l=>l[1].join(' ')).find(v=>norm(v).includes(q))
    return `<a class="card context-tile" href="#topic-${i}" data-ch="${t.chapter}"><small><i>${String(t.i+1).padStart(2,"0")}</i> ${t.chapter?'CH '+String(t.chapter).padStart(2,'0')+' · ':''}${part[t.chapter]}</small><strong>${esc(label(i))}</strong>${line?`<span class="snippet">${esc(line.replaceAll('**',''))}</span>`:''}<footer><span>p. ${t.page}${t.ex?' · '+t.ex.length+' Q':''}</span><b>${done(i)?'✓ Done':a?'Continue '+a.pct+'%':'Open →'}</b></footer></a>`
   }).join('')||'<p>No matches. Try another word or clear the filters.</p>'
  }
  input.oninput=select.onchange=state.onchange=draw;draw()
 }
 function finish(i){
  if(done(i))return
  ;(S.S.guideDone??={})[i]=Date.now()
  const day=S.dk();S.S.activity[day]=(S.S.activity[day]||0)+1
  Ninja.complete(id(i));S.flush()
 }
 const rich=str=>esc(str).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
 function transcript(blocks,i){
  let table=0
  return blocks.map(([y,c],j)=>{
   if(Array.isArray(c)){
    const [head,...rows]=c
    const n=table++
    return `<div class="table-scroll" tabindex="0"><table class="study-table"><thead><tr>${head.map(v=>`<th>${rich(v)}</th>`).join('')}</tr></thead><tbody>${rows.map((row,z)=>`<tr>${row.map((v,h)=>`<td>${h===row.length-1&&v?`<details data-reveal="${n}-${z}" ${i===199?'':'open'}><summary>${i===199?'Answer':'Show / hide'}</summary>${rich(v)}</details>`:rich(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
   }
   if(i===1&&c.includes('Chapter ')){
    const dest=items.find(t=>t.chapter===Number(c.match(/Chapter (\d+)/)?.[1]))
    if(dest)return `<p><a href="#topic-${dest.i}">${esc(title(dest.i))} →</a></p>`
   }
   if(/^\d+\. /.test(c))return `<p class="prompt-row">${rich(c)}</p>`
   const isHead=c.startsWith('**')&&c.endsWith('**')&&c.length>12
   return `<div class="line ${isHead?'subhead':''} ${j&&y-blocks[j-1][0]>22?'break':''}">${rich(c)}</div>`
  }).join('')
 }
 function topic(i){
  const t=items[i]
  if(!t)return P.notFound()
  const k=id(i),saved=S.S.pending?.[k]
  const group=categories.find(c=>c.topics.includes(t))
  const m=P.setPage(`${navigation(group,i)}<nav class="row topic-nav"><a class="btn ghost sm" href="#contexts">← Parts of Speech</a><span class="sp"></span><select aria-label="Jump to topic">${items.map(x=>`<option value="${x.i}" ${x.i===i?'selected':''}>${x.i+1} · ${esc(title(x.i))}</option>`).join('')}</select></nav>
  <article class="reader"><small>${esc(chapter[t.chapter])} · ${i+1} / 201</small><h1>${esc(label(i))}</h1>
  <div class="row reader-tools"><button id="view-toggle" class="btn ghost sm"></button>${t.ex?`<button class="btn orange sm" id="drill">Practice · ${t.ex.length} questions</button>`:''}<a href="grammar.pdf#page=${t.page}" target="_blank">Original PDF · p. ${t.page}</a></div>
  ${t.sections.map(s=>`<section class="paper card" data-page="${s.page}"><small>PAGE ${s.page}</small><div class="transcript">${transcript(s.blocks,i)}</div><img src="source/${i}-${s.page}.webp" width="${s.width}" height="${s.height}" alt="${esc(label(i))} · original page ${s.page}"></section>`).join('')}
  <label class="note-label">My notes<textarea id="guide-note" placeholder="নিজের উদাহরণ লিখুন…">${esc(S.S.notes[ref(i)]||'')}</textarea></label>
  <div class="row reader-end">${i?`<a href="#topic-${i-1}" class="btn ghost">← Previous</a>`:''}<span class="sp"></span>${done(i)?'<b>✓ Completed</b>':'<button id="finish-topic" class="btn">Mark complete ✓</button>'}${items[i+1]?`<a class="btn ghost" href="#topic-${i+1}">Next →</a>`:''}</div></article>`)
  align(m)
  m.querySelector('select').onchange=e=>location.hash=ref(e.target.value)
  const pages=[...m.querySelectorAll('.paper')],toggle=m.querySelector('#view-toggle')
  let original=saved?.original??([0,8,10,58,71,131,144,154,155,198].includes(i))
  const view=()=>{m.querySelector('.reader').classList.toggle('original',original);toggle.textContent=original?'Read as text':'See original layout'}
  view()
  const range=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight)
  const yOf=e=>e.getBoundingClientRect().top+scrollY
  function restore(a){
   if(!a)return
   const page=pages[a.section]||pages[0]
   const top=a.width===innerWidth?a.y:yOf(page)+a.fraction*page.offsetHeight-100
   scrollTo({top:Math.max(0,top),behavior:'instant'})
  }
  const reveals=[...m.querySelectorAll('details[data-reveal]')]
  reveals.forEach((el,j)=>{if(saved?.reveals?.[j]!=null)el.open=saved.reveals[j]})
  restore(saved)
  let active=true,timer
  function save(){
   clearTimeout(timer)
   if(!active||done(i))return
   const section=Math.max(0,pages.findLastIndex(e=>yOf(e)<=scrollY+100)),page=pages[section]
   Ninja.put(k,{kind:'Parts of Speech',title:title(i),reveals:reveals.map(el=>el.open),pan:pages.map(p=>[...p.querySelectorAll(".table-scroll")].map(e=>e.scrollLeft)),hash:ref(i),section,page:+page.dataset.page,original,width:innerWidth,y:scrollY,fraction:(scrollY+100-yOf(page))/page.offsetHeight,pct:Math.min(99,Math.round(scrollY/range()*100))})
  }
  const queue=()=>{clearTimeout(timer);timer=setTimeout(save,130)}
  addEventListener('scroll',queue);addEventListener('pagehide',save)
  const stop=()=>{save();active=false;removeEventListener('scroll',queue);removeEventListener('pagehide',save)}
  P._cleanup=stop
  toggle.onclick=()=>{original=!original;view();save()}
  m.querySelector('#guide-note').oninput=e=>{S.S.notes[ref(i)]=e.target.value;S.flush()}
  const button=m.querySelector('#finish-topic')
  if(button)button.onclick=()=>{stop();finish(i);location.hash="subject-"+group.slug}
  if(t.ex)m.querySelector('#drill').onclick=()=>{
   stop()
   const qs=t.ex.map(([stem,answer],j)=>({guide:i,index:j,stem:stem.replaceAll('**',''),marked:stem,answer,kind:'free',type:'context',t:-1,prompt:i===12?'Identify the bold word’s part of speech':i===196?'Correct the sentence':label(i)+' · উত্তর লিখুন (শূন্যস্থানে কিছু না বসলে — লিখুন)'}))
   P.launch(title(i),qs,{src:'guide-'+i,back:'#'+ref(i)})
  }
  reveals.forEach(el=>el.ontoggle=save)
  pages.forEach((p,j)=>p.querySelectorAll('.table-scroll').forEach((el,n)=>{el.scrollLeft=saved?.pan?.[j]?.[n]||0;el.onscroll=queue}))
  save()
 }
 function grade(q,v){
  const clean=x=>x.normalize('NFC').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,।…]/g,' ').replace(/\s+/g,' ').trim()
  const ans=q.answer,short=ans.replace(/\s*\(.+\)$/,'').trim()
  const options=[ans,...short.split('/')]
  if(short==='৩')options.push('3','three')
  if(short.endsWith(' Noun'))options.push(short.slice(0,-5))
  if(short.includes('...'))options.push(short.replace('...','/').replace(/\s*\/\s*/,'/'))
  if(short==='—'||!short)options.push('—','-','none','no article','zero article','no preposition')
  if(short==='Pronoun')options.push('object pronoun')
  if(q.guide===196)options.push(short.replace("doesn't","does not").replace('much information','a lot of information'))
  const correct=!!clean(v)&&options.some(x=>clean(x)===clean(v))
  const chapterNum=items[q.guide].chapter
  const rules={
   1:'শব্দটি বাক্যে কী কাজ করছে তা দেখো। নাম হলে Noun, নামের বর্ণনা দিলে Adjective, কাজ বা অবস্থা বোঝালে Verb।',
   2:'নামটি নির্দিষ্ট ব্যক্তি বা স্থানের, দলের, পদার্থের না ধারণার তা দেখো। গোনা যায় এমন বহুবচনে many বা a few, অগণনীয় হলে much বা a little।',
   3:'একবচন ও বহুবচনের রূপ মিলিয়ে নাও। অনিয়মিত বহুবচনে শুধু s যোগ করলে চলে না।',
   4:'মালিকানা, লিঙ্গ ও শব্দের গঠন আলাদা করে দেখো। একবচনের মালিকানায় সাধারণত ’s, s-শেষ বহুবচনে শুধু apostrophe বসে।',
   5:'a/an বাছার সময় প্রথম ধ্বনি শোনো। নির্দিষ্ট কিছু বোঝালে the বসে।',
   6:'Adjective নামের গুণ বা বৈশিষ্ট্য জানায়। একাধিক বর্ণনা থাকলে opinion, size, age, shape, colour, origin, material, purpose ক্রমটি দেখো।',
   7:'দুজনের তুলনায় comparative এবং একটি দলের সবার মধ্যে তুলনায় superlative ব্যবহার করো।',
   8:'Verb-এর পরে সরাসরি object আছে কি না দেখো। Modal-এর পর মূল verb-এর প্রথম রূপ বসে।',
   9:'মূল subject অনুযায়ী verb মেলাও। পরের verb-এর রূপটি আগের verb বা preposition-এর ওপর নির্ভর করে।',
   10:'কাজ কীভাবে, কখন বা কতবার হচ্ছে তা Adverb জানায়। Noun-এর বর্ণনায় Adjective প্রয়োজন।',
   11:'শব্দটি স্থান, দিক বা সম্পর্ক বোঝাচ্ছে কি না দেখো। Preposition-এর পর pronoun হলে object form লাগে।',
   12:'সময়ে নির্দিষ্ট মুহূর্তে at, দিন বা তারিখে on, মাস বা বছরে in বসে। next, last, this ও every-এর আগে সাধারণত এগুলো লাগে না।',
   13:'সময়ের শুরুর বিন্দুর জন্য since, সময়ের দৈর্ঘ্যের জন্য for। গতির দিক ও অবস্থানের পার্থক্যটিও দেখো।',
   14:'মূল শব্দটির সঙ্গে কোন preposition জোড়া হয় তা মিলিয়ে দেখো। কিছু verb সরাসরি object নেয়।'
  }
  const mix={190:5,191:3,192:7,193:9,194:10,195:12}
  const fixes=['He-এর সঙ্গে does not বা doesn’t লাগে।','honest-এর h উচ্চারিত হয় না।','Information অগণনীয়।','টেবিলের উপর বোঝাতে on বসে।','Sings কীভাবে হচ্ছে তা বোঝাতে well লাগে।','Better নিজেই comparative।','Married-এর সঙ্গে to বসে।','Agree নিজেই মূল verb।']
  const rule=q.guide===196?fixes[q.index]:rules[mix[q.guide]||chapterNum]
  const why=rule+' '+chapter[chapterNum]+' · '+q.stem+' → '+ans+' · উত্তরমালা, পৃষ্ঠা ৭৯–৮১'
  return {correct,correctLabel:'Correct',score:+correct,yours:v,answer:ans,why,result:correct?'Correct':'Wrong',cat:correct?null:'context',catBn:'পদ ও ব্যবহার',catEn:'Parts of Speech'}
 }
 return {library,topic,finish,grade,rich}
})()
