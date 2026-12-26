const SmartBridge={ocr:null,chat:null}
const Smart=(function SmartCore(){
 const S=TM_STORE,P=TM_PAGES,{esc:e,toast,modal}=TM_UI
 const main=()=>document.querySelector('#main'),$=s=>main().querySelector(s),$$=s=>[...main().querySelectorAll(s)]
 const uid=()=>crypto.getRandomValues(new Uint32Array(3)).join('x'),save=()=>S.flush(),go=k=>location.hash=k
 const link=(k,n,c='ghost')=>`<a class="btn sm ${c}" href="#${e(k)}">${e(n)}</a>`
 const button=(k,n,c='ghost')=>`<button type="button" class="btn sm ${c}" data-do="${e(k)}">${e(n)}</button>`
 const options=(a,v)=>a.map(([k,n])=>`<option value="${e(String(k))}" ${String(k)===String(v)?'selected':''}>${e(n)}</option>`).join('')
 const act=(key,fn)=>$$(`[data-do="${key}"]`).forEach(b=>b.onclick=fn)
 const state=()=>S.S.smart??={nodes:[],read:{},notes:{},stars:{},revision:{},results:[],times:{},schedule:[],chat:[],banks:{},drafts:{},students:[],fixed:{},seed:false}
 const date=t=>new Date(t).toLocaleString('en-GB'),time=s=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')
 const meter=(n,d)=>`<progress value="${n}" max="${d||1}"></progress><small>${n} / ${d} · ${d?Math.round(n/d*100):0}%</small>`
 const nav=[['study','Dashboard'],['subjects','Subjects'],['notebook','Mistakes'],['cards','Flashcards'],['coach','AI Tutor'],['insights','Study time'],['history','Test History']]
 function page(title,body,admin=false){
  P.setPage(`<div class="smart"><div class="sm-head"><div><small>${admin?'CONTENT STUDIO':'SMART STUDY'}</small><h1>${e(title)}</h1></div>${link(admin?'study':'studio',admin?'Student view':'Admin ↗')}</div>${admin?'':`<nav>${nav.map(([k,n])=>link(k,n,k===location.hash.slice(1)?'':'ghost')).join('')}</nav>`}${body}</div>`)
 }
 function seed(){
  const a=state()
  if(a.seed)return
  const add=(id,name,level,parent)=>a.nodes.push({id,name,level,parent})
  ;['Arts / Humanities','Science','Commerce','Common'].forEach((n,i)=>add('g'+i,n,0,''))
  ;['English','Bangla','General Knowledge','Physics','Chemistry','Biology','Mathematics'].forEach((n,i)=>add('s'+i,n,1,i<3?'g3':'g1'))
  BN_CONTENT.forEach(l=>add('bn'+l.id,l.title,2,'s1'))
  TM_ENGINE.T.forEach((t,i)=>add('en'+i,t.en,2,'s0'))
  a.seed=true;save()
 }
 const get=id=>state().nodes.find(n=>n.id===id),kids=id=>state().nodes.filter(n=>n.parent===id)
 function path(id){let n=get(id),p=[];while(n&&p.length<6){p.unshift(n);n=get(n.parent)}return p}
 const subject=id=>path(id)[1]?.name||'—'
 const chapters=()=>state().nodes.filter(n=>n.level===2)
 function questions(id){
  if(!get(id))return []
  let qs=[]
  if(/^bn\d+$/.test(id)){
   const l=BN_CONTENT[+id.slice(2)]
   qs=l.items.map(([stem,right,...rest],j)=>{
    const options=rest.slice(),answer=(j+l.id)%4
    options.splice(answer,0,right)
    return {stem,answer,options,why:BN_DEPTH[l.id].why[j]}
   })
  }else if(/^en\d+$/.test(id)){
   const t=+id.slice(2)
   qs=TM_DATA.EX[t].slice(0,15).map((ex,j)=>{
    const stem=TM_ENGINE.make(t,'a',ex.s,ex.v,ex.o,ex.tail).text
    const answer=(j+t)%4,options=[1,4,8].map(d=>TM_ENGINE.T[(t+d)%12].en)
    options.splice(answer,0,TM_ENGINE.T[t].en)
    return {stem:'Identify the tense · '+stem,answer,options,why:TM_DATA.TM[t].def}
   })
  }
  return [...qs.map((q,j)=>({...q,id:id+'q'+j,no:j+1})),...(state().banks[id]||[]).map(q=>({...q,no:qs.length?'C'+q.no:q.no}))]
 }
 function stats(id){
  const list=questions(id)
  return [list.filter(q=>state().read[q.id]).length,list.length]
 }
 function dashboard(){
  const a=state(),last=a.last||'bn0',daily=StudyTime.line(),results=a.results.slice(0,4),pending=Object.entries(S.S.pending||{}),due=deck().filter(x=>a.revision[x.id]?.due<=S.dk()).length
  const aggregate=chapters().map(c=>stats(c.id)).reduce(([r,t],[n,d])=>[r+n,t+d],[0,0])
  page('Study dashboard',`<section class="card sm-focus"><small>CONTINUE LEARNING</small><h2>${e(get(last)?.name||'Choose a chapter')}</h2>${get(last)?meter(...stats(last)):''}<div class="row">${link(get(last)?'bank-'+last:'subjects','Continue →','orange')}${a.live?link('sitting','Resume test',''):''}${link('routine','Today’s study plan')}</div></section>
  <div class="sm-grid"><section class="card"><h3>Today’s study plan</h3><p>${e(a.planDate===S.dk()&&a.plan||'আজকের পড়ার লক্ষ্য লিখে রাখো।')}</p>${button('plan','Edit plan')} ${link('subjects','All subjects')}</section><section class="card"><h3>Reading progress</h3>${meter(...aggregate)}<p>${due} scheduled revisions due</p>${link('notebook','Mistake Notebook')} ${link('cards','Revise')}</section>
  <section class="card"><h3>Pending lessons & tests</h3>${pending.slice(0,5).map(([key,x])=>link('continue-'+encodeURIComponent(key),x.title)).join(' ')||'Nothing pending'} ${link('home','All saved lessons')}</section>
  <section class="card"><h3>Upcoming tests</h3>${a.schedule.filter(t=>get(t.chapter)&&new Date(t.at).getTime()>=Date.now()).sort((x,y)=>x.at.localeCompare(y.at)).map(t=>`<p>${date(t.at)} · ${link('bank-'+t.chapter,t.name)}</p>`).join('')||'No tests planned'}</section>
  <section class="card"><h3>Recent results</h3>${results.map(r=>`<p>${link('score-'+r.ts,r.title+' · '+r.pct+'%')}</p>`).join('')||'No Smart Study results yet'} ${link('history','All results')}</section>
  <section class="card"><h3>Study history</h3><p>${e(daily)}</p>${link('insights','Activity breakdown')}</section></div>`)
  act('plan',()=>{const v=prompt('Today’s goal',a.plan||'');if(v!==null){a.plan=v;a.planDate=S.dk();save();dashboard()}})
 }
 function subjects(){
  page('Subjects',`<input id="find-bank" placeholder="Search chapters or subjects" aria-label="Search chapters or subjects"><div id="catalog"></div>`)
  const draw=()=>$('#catalog').innerHTML=kids('').map(g=>`<h2>${e(g.name)}</h2>`+kids(g.id).map(s=>{
   const rows=kids(s.id).filter(c=>(s.name+' '+c.name).toLowerCase().includes($('#find-bank').value.toLowerCase()))
   return `<details class="card" ${$('#find-bank').value&&rows.length?'open':''}><summary>${e(s.name)} · ${rows.length} chapters</summary><div class="sm-grid">${rows.map(c=>`<a class="card" href="#bank-${c.id}"><b>${e(c.name)}</b>${meter(...stats(c.id))}</a>`).join('')||'No chapters here yet.'}</div></details>`
  }).join('')).join('')
  $('#find-bank').oninput=draw;draw()
 }
 function materials(id){
  return kids(id).map(n=>`<details class="card"><summary>${e(n.name)}</summary><p class="sm-copy">${e(n.body||'')}</p>${materials(n.id)}</details>`).join('')
 }
 const picked=new Map()
 function read(id,filter='all',scroll=true){
  P._cleanup?.();P._cleanup=null
  const c=get(id),a=state()
  if(!c)return subjects()
  const qs=questions(id),chosen=picked.get(id)||new Set()
  for(const k of chosen)if(!qs.some(q=>q.id===k))chosen.delete(k)
  picked.set(id,chosen)
  a.last=id;c.last=qs.some(q=>q.id===c.last)?c.last:qs[0]?.id;save()
  page(c.name,`<section class="card" data-activity="read" data-ch="${id}"><div class="row">${link('subjects',subject(id))}${qs.length?button('test','Take Test →','orange'):''}${id.startsWith('bn')?link('bangla-'+id.slice(2),'মূল পাঠ'):id.startsWith('en')?link('lesson-t'+id.slice(2),'Lesson'):''}</div><div id="counters"></div><div class="row">${['all','read','unread','bookmarked'].map(k=>button(k,k,k===filter?'':'ghost')).join('')}</div></section>${materials(id)}<div id="reading"></div>`)
  const visible=qs.filter(q=>filter==='all'||(filter==='bookmarked'?a.stars[q.id]:!!a.read[q.id]===(filter==='read')))
  const sync=()=>{const [r,t]=stats(id);$('#counters').innerHTML=`<p>${r} read · ${t-r} unread · ${chosen.size} selected · Last Q${qs.find(q=>q.id===c.last)?.no||'—'}</p>${meter(r,t)}`}
  sync()
  $('#reading').innerHTML=visible.map(q=>`<article data-q="${q.id}" class="card ${a.read[q.id]?'seen':''}"><div class="row"><b>Q${e(String(q.no))} · ${a.read[q.id]?'✓ Read':'Unread'}</b><label><input type="checkbox" ${chosen.has(q.id)?'checked':''}> Select</label></div><h3>${e(q.stem)}</h3>${q.options.map((o,j)=>`<p>${'ABCD'[j]} · ${e(o)}</p>`).join('')}<div class="row">${button('mark',a.read[q.id]?'Undo read':'Mark as read','')}${button('star',a.stars[q.id]?'★ Saved':'☆ Bookmark')}</div><details><summary>Answer & explanation</summary><b>${e(q.options[q.answer])}</b><p>${e(q.why)}</p></details><textarea placeholder="Personal note" aria-label="Personal note">${e(a.notes[q.id]||'')}</textarea></article>`).join('')||'<p class="card">No questions in this view.</p>'
  function visit(k){if(c.last!==k){c.last=k;S.save();sync()}}
  $$('[data-q]').forEach(el=>{
   const k=el.dataset.q
   el.onfocusin=el.onpointerdown=()=>visit(k)
   el.querySelector('input').onchange=ev=>{ev.target.checked?chosen.add(k):chosen.delete(k);sync()}
   el.querySelector('textarea').oninput=ev=>{a.notes[k]=ev.target.value;S.save()}
   for(const [action,obj] of [['mark',a.read],['star',a.stars]])el.querySelector(`[data-do="${action}"]`).onclick=()=>{
    const y=scrollY;obj[k]=obj[k]?0:Date.now();save();read(id,filter,false);scrollTo(0,y)
   }
  })
  for(const k of ['all','read','unread','bookmarked'])act(k,()=>read(id,k,false))
  act('test',()=>setup(id,qs,chosen))
  if(scroll&&c.last&&qs[0]?.id!==c.last)$(`[data-q="${c.last}"]`)?.scrollIntoView({block:'center'})
  const list=$$('[data-q]')
  let moved=false
  const onscroll=()=>{if(moved){const hit=list.find(el=>el.getBoundingClientRect().bottom>innerHeight*.35);if(hit)visit(hit.dataset.q)}}
  const enable=()=>moved=true
  for(const k of ['wheel','touchmove','keydown'])window.addEventListener(k,enable)
  window.addEventListener('scroll',onscroll)
  P._cleanup=()=>{window.removeEventListener('scroll',onscroll);for(const k of ['wheel','touchmove','keydown'])window.removeEventListener(k,enable)}
 }
 function setup(id,qs,chosen){
  const a=state(),sets=[qs,qs.filter(q=>a.read[q.id]),qs.filter(q=>!a.read[q.id]),qs.filter(q=>chosen.has(q.id))]
  const mo=modal(`<h2>Take Test</h2><form class="smart"><label>Question set<select name="pool">${options(sets.map((x,i)=>[i,['All','Read','Unread','Selected'][i]+' · '+x.length]),0)}</select></label><label>Count<input name="qty" required type="number" min="1"></label><label>Minutes · 0 for untimed<input name="mins" type="number" min="0" max="600" value="0" required></label><label>Order<select name="order"><option>Sequential</option><option>Random</option></select></label><label>Deduction per wrong answer<input required name="fee" type="number" min="0" max="1" step="0.01" value="0"></label><div class="row"><button class="btn">Start test</button>${button('cancel','Cancel')}</div></form>`)
  const f=mo.el.querySelector('form'),v=f.elements
  v.pool.onchange=()=>{v.qty.value=v.qty.max=sets[v.pool.value].length;f.querySelector('button').disabled=!+v.qty.value}
  v.pool.onchange();f.querySelector('[data-do]').onclick=mo.close
  f.onsubmit=ev=>{
   ev.preventDefault();let list=sets[v.pool.value].slice()
   if(v.order.value==='Random')for(let i=list.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
   mo.close();start({chapter:id,subject:subject(id),name:get(id).name,questions:list.slice(0,+v.qty.value),mins:+v.mins.value,fee:+v.fee.value})
  }
 }
 function start({chapter,subject,name,questions,mins=0,fee=0}){
  const a=state()
  if(a.live?.mins&&Date.now()>=a.live.start+a.live.mins*60000)return go('sitting')
  if(a.live&&!confirm('Replace the unfinished Smart Study test?'))return
  a.live={chapter,subject,name,questions:JSON.parse(JSON.stringify(questions)),mins,fee,start:Date.now(),i:0,answers:{},flags:{}}
  save();go('sitting')
 }
 function retry(r){start(r)}
 function sitting(){
  const a=state(),t=a.live
  if(!t)return dashboard()
  const qs=t.questions,n=qs.length,elapsed=()=>Math.max(0,Math.floor((Date.now()-t.start)/1000))
  let timer
  function submit(auto){
   if(a.live!==t)return
   const skipped=n-Object.keys(t.answers).length
   if(!auto&&!confirm(`Submit ${n} questions? ${skipped} skipped.`))return
   if(t.mins&&elapsed()>=t.mins*60)auto=true
   clearInterval(timer)
   let score=0,correct=0
   const details=qs.map((q,i)=>{
    const pick=t.answers[i],ok=pick===q.answer,points=ok?1:pick==null?0:-t.fee
    if(ok)correct++
    score+=points
    return {stem:q.stem,yours:q.options[pick]??'Skipped',correct:ok,answer:q.options[q.answer],why:q.why,skipped:pick==null,score:points}
   })
   const r={daily:Report16.snapshot(),...t,smart:true,student:S.S.profile?.name||'Learner',ts:Date.now(),title:t.subject+' · '+t.name,details,max:n,score:+score.toFixed(2),pct:Math.round(score/n*100),seconds:t.mins?Math.min(elapsed(),60*t.mins):elapsed(),correct,skipped,auto}
   a.results.unshift(r);delete a.live;save();go('score-'+r.ts)
  }
  function draw(){
   const q=qs[t.i],count=Object.keys(t.answers).length
   P.setPage(`<div class="smart" data-activity="test" data-ch="${t.chapter}"><div class="card"><div class="row"><b>${e(t.name)}</b><strong id="watch"></strong></div>${meter(count,n)}<p>${count} answered · ${n-count} unanswered · ★ review · ${t.fee} penalty per error</p><div class="sm-jump">${qs.map((_,i)=>`<button class="btn sm ${i===t.i?'orange':t.answers[i]==null?'ghost':''}" data-i="${i}">${t.flags[i]?'★':''}${i+1}${t.answers[i]!=null?'✓':''}</button>`).join('')}</div></div><section class="card"><small>Question ${t.i+1} / ${n}</small><h2>${e(q.stem)}</h2>${q.options.map((o,i)=>`<button data-opt="${i}" class="btn ${t.answers[t.i]===i?'':'ghost'}">${'ABCD'[i]} · ${e(o)}</button>`).join('')}<div class="row">${button('clear','Clear')}${button('flag',t.flags[t.i]?'★ Unmark':'☆ Review')}</div><div class="row">${t.i?button('prev','← Previous'):''}${t.i<n-1?button('next','Next →',''):''}${button('submit','Submit','orange')}</div></section></div>`)
   const jump=i=>{t.i=i;save();draw()}
   $$('[data-i]').forEach(b=>b.onclick=()=>jump(+b.dataset.i))
   $$('[data-opt]').forEach(b=>b.onclick=()=>{if(t.mins&&elapsed()>=t.mins*60)return submit(true);t.answers[t.i]=+b.dataset.opt;jump(t.i)})
   act('prev',()=>jump(t.i-1));act('next',()=>jump(t.i+1))
   act('clear',()=>{if(t.mins&&elapsed()>=t.mins*60)return submit(true);delete t.answers[t.i];jump(t.i)})
   act('flag',()=>{t.flags[t.i]=!t.flags[t.i];jump(t.i)})
   act('submit',()=>submit(false));tick()
   const current=$('[data-i="'+t.i+'"]')
   if(current)current.parentNode.scrollLeft=current.offsetLeft-current.parentNode.offsetLeft-60
  }
  function tick(){const value=t.mins?t.mins*60-elapsed():elapsed();if(t.mins&&value<=0)return submit(true);if($('#watch'))$('#watch').textContent=time(value)}
  timer=setInterval(tick,500);P._cleanup=()=>clearInterval(timer);draw()
 }
 function result(ts){
  const r=state().results.find(x=>x.ts==ts)
  if(!r)return dashboard()
  page('Test report',`<section class="card sm-focus"><small>${e(r.student)} · ${date(r.ts)} ${r.auto?'· Time expired':''}</small><h2>${e(r.title)}</h2><h2>${r.score} / ${r.max} marks</h2><p>${r.correct} correct · ${r.max-r.correct-r.skipped} wrong · ${r.skipped} skipped</p><p>Accuracy (attempted) ${Math.round(100*r.correct/(r.max-r.skipped||1))}% · ${time(r.seconds)} · ${r.fee} penalty per error</p><div class="row">${button('retry','New attempt','orange')}${button('print','Print / PDF')}${button('png','↓ PNG')}</div></section><div class="row">${['All','Correct','Wrong','Skipped'].map(n=>button(n,n)).join('')}</div>`+r.details.map((d,i)=>`<article class="card" data-state="${d.correct?'Correct':d.skipped?'Skipped':'Wrong'}"><small>Q${i+1} · ${d.correct?'✓ Correct':d.skipped?'Skipped':'✕ Wrong'}</small><h3>${e(d.stem)}</h3><p>Your answer · ${e(d.yours)}</p><b>Correct · ${e(d.answer)}</b><p>${e(d.why||'No explanation supplied.')}</p></article>`).join(''))
  act('retry',()=>retry(r));act('print',()=>print());act('png',()=>Report16.save(r))
  for(const n of ['All','Correct','Wrong','Skipped'])act(n,()=>$$('[data-state]').forEach(x=>x.hidden=n!=='All'&&x.dataset.state!==n))
 }

 function context(){
  const ch=$('[data-activity][data-ch]')?.dataset.ch
  if(ch)return subject(ch)+' · '+(get(ch)?.name||ch)
  const h=location.hash.slice(1),test=$('.qhead[data-mode]')&&Object.values(S.S.pending||{}).sort((a,b)=>b.ts-a.ts).find(x=>x.questions)
  if(test)return (test.questions[0].type==='bangla'?'Bangla':test.questions[0].type==='context'?'Parts of Speech':'English')+' · '+test.title
  return ((h.startsWith('bangla')||h.startsWith('book-'))?'Bangla':h==='cards'?'Revision':h.startsWith('topic-')?'Parts of Speech':h.startsWith('vocab-')?'Vocabulary':'English')+' · '+($('h1')?.textContent||h)
 }
 function log(ctx,d,k,ms){
  if(!ctx)return
  const row=((state().times[d]??={})[ctx]??=[0,0,0,0,0]);while(row.length<5)row.push(0);row[k]+=ms
 }
 function analytics(){
  const a=state(),d=S.dk(),week=new Date();week.setDate(week.getDate()-6)
  const fmt=v=>time(Math.floor(v/1000)),sum=v=>v.reduce((x,y)=>x+y,0)
  const groups=[['Today',k=>k===d],['Last 7 days',k=>k>=S.dk(week)&&k<=d],['This month',k=>k.slice(0,7)===d.slice(0,7)],['All',()=>true]]
  const table=obj=>`<div class="sm-table"><table><thead><tr><th>Activity</th><th>Reading</th><th>Practice</th><th>Tests</th><th>Revision</th><th>Idle</th><th>Active</th></tr></thead><tbody>${Object.entries(obj).map(([k,v])=>`<tr><td>${e(k)}</td>${[...Array.from({length:5},(_,i)=>v[i]||0),sum(v.slice(0,4))].map(x=>`<td>${fmt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  const add=(obj,key,v)=>{const arr=obj[key]??=[0,0,0,0,0];v.forEach((x,i)=>arr[i]+=x)}
  const days=S.S.studyMs||{},totals={}
  for(const [n,f] of groups){totals[n]=[0,0,0,0,0];for(const [k,v] of Object.entries(days))if(f(k))add(totals,n,v)}
  page('Study analytics',`<section class="card">${table(totals)}<p>Estimated active time only. Hidden tabs and inactivity beyond five minutes are excluded. This does not prove attention. Subject tracking starts with this update.</p></section><label>Breakdown<select id="range">${options(groups.map(([n],i)=>[i,n]),1)}</select></label><div id="split"></div>${button('print','Print report')} ${link('progress','Full progress')}`)
  const draw=()=>{
   const subs={},chaps={},byDay={},filter=groups[$('#range').value][1]
   for(const d of Object.keys(days).sort().reverse().filter(filter)){
    byDay[d]=days[d]
    for(const [k,v] of Object.entries(a.times[d]||{})){add(subs,k.split(' · ')[0],v);add(chaps,k,v)}
   }
   $('#split').innerHTML=[['Subjects',subs],['Chapters',chaps],['Daily history',byDay]].map(([n,obj])=>`<section class="card"><h3>${n}</h3>${Object.keys(obj).length?table(obj):'No activity yet'}</section>`).join('')
  }
  $('#range').onchange=draw;draw();act('print',()=>print())
 }
 function errors(){
  const rows=[]
  for(const a of [...state().results,...S.S.exams,...(S.S.history||[]).filter(x=>x.answers)]){
   const details=a.details||a.answers.map(([stem,yours,answer,correct],i)=>({stem,yours,answer,correct,why:a.notes?.[i]}))
   details.forEach((d,i)=>{
    if(!d.correct&&!d.skipped){
     const q=a.questions?.[i],subject=a.subject||(q?.type==='bangla'?'Bangla':a.kind==='Word test'?'Vocabulary':'English')
     rows.push({...d,q,a,id:'err'+a.ts+'x'+i,subject,chapter:a.name||a.title})
    }
   })
  }
  return rows.sort((x,y)=>y.a.ts-x.a.ts)
 }
 function notebook(){
  const rows=errors(),a=state()
  page('Mistake Notebook',`<div class="row"><input id="search-error" placeholder="Subject, chapter or question"><select id="status"><option>All</option><option>Pending</option><option>Revised</option><option>Bookmarked</option></select>${link('mistakes','Original notebook')}</div><div id="errors"></div>`)
  const draw=()=>{
   const filter=$('#status').value
   $('#errors').innerHTML=rows.map((r,i)=>{
    const k=r.id
    if(!`${r.subject} ${r.chapter} ${r.stem}`.toLowerCase().includes($('#search-error').value.toLowerCase())||!(filter==='All'||filter==='Bookmarked'&&a.stars[k]||filter===(a.fixed[k]?'Revised':'Pending')))return ''
    return `<article class="card" data-error="${i}"><small>${e(r.subject)} · ${e(r.chapter)} · ${date(r.a.ts)}</small><h3>${e(r.stem||r.prompt||'')}</h3><p>Your answer · ${e(String(r.yours))}</p><b>Correct · ${e(String(r.answer))}</b><p>${e(r.why||'No explanation stored.')}</p><div class="row">${r.q?button('retry','Reattempt',''):''}${button('star',a.stars[k]?'★ Saved':'☆ Bookmark')}${button('fix',a.fixed[k]?'✓ Revised':'Mark revised')}${button('ask','Ask tutor')}</div><textarea aria-label="Note" placeholder="Personal note">${e(a.notes[k]||'')}</textarea></article>`
   }).join('')||'<p>No matching errors.</p>'
   $$('[data-error]').forEach(el=>{
    const r=rows[el.dataset.error],k=r.id
    el.querySelector('textarea').oninput=ev=>{a.notes[k]=ev.target.value;S.save()}
    el.onclick=ev=>{
     const cmd=ev.target.dataset.do
     if(cmd==='ask'){a.ask=`Explain my mistake: ${r.stem} · ${r.yours} → ${r.answer}`;save();go('coach')}
     if(cmd==='retry'){
      if(r.a.smart)return start({...r.a,questions:[r.q],mins:0})
      if(r.a.kind==='Word test')return P.retryWords({...r.a,questions:[r.q]},uid())
      return Tests.exam(r.chapter,[r.q],!!r.a.writeOnly)
     }
     if(cmd==='star'||cmd==='fix'){const obj=cmd==='star'?a.stars:a.fixed;obj[k]=!obj[k];save();draw()}
    }
   })
  }
  $('#search-error').oninput=$('#status').onchange=draw;draw()
 }
 function deck(){
  const cards=TM_VOCAB.data().flatMap(c=>c.words.map(w=>({id:'word:'+w.w+':'+w.bn,front:w.w,back:w.bn+' · '+w.ex,type:'Vocabulary'})))
  TM_ENGINE.T.forEach((t,i)=>cards.unshift({id:'formula'+i,front:t.en,back:TM_ENGINE.FORMULA[i].a+' · '+TM_DATA.TM[i].def,type:'Formula'}))
  for(const r of errors())cards.unshift({id:r.id,front:r.stem||r.prompt,back:r.answer+' · '+(r.why||''),type:'Question'})
  for(const id of new Set([...Object.keys(state().banks),...chapters().filter(c=>/^(bn|en)\d+$/.test(c.id)).map(c=>c.id)])){
   for(const q of questions(id))if(state().revision[q.id]||state().stars[q.id]||state().banks[id]?.some(x=>x.id===q.id))cards.unshift({id:q.id,front:q.stem,back:q.options[q.answer]+' · '+q.why,type:'Question'})
  }
  return [...new Map(cards.map(c=>[c.id,c])).values()]
 }
 function cards(){
  const a=state(),items=deck()
  page('Smart revision',`<div class="row"><select aria-label="Deck" id="stack">${options(['All','Vocabulary','Formula','Question'].map(x=>[x,x]))}</select><select aria-label="Status" id="due">${options(['New','Due Today','Upcoming','Completed'].map(x=>[x,x]))}</select></div><div id="flip" data-activity="practice"></div>`)
  let i=0
  const draw=()=>{
   const rows=items.filter(c=>{
    const v=a.revision[c.id],status=!v?'New':v.done?'Completed':v.due<=S.dk()?'Due Today':'Upcoming'
    return ($('#stack').value==='All'||c.type===$('#stack').value)&&status===$('#due').value
   })
   i=rows.length?i%rows.length:0
   const c=rows[i]
   $('#flip').innerHTML=c?`<section class="sm-flip card"><small>${c.type} · ${i+1}/${rows.length} · ${a.revision[c.id]?.due||'New'}</small><h2>${e(c.front)}</h2><details><summary>Reveal answer</summary><p>${e(c.back)}</p></details><div class="row">${button('know','Know','')}${button('need','Need practice · tomorrow')}${button('again','Review again · today')}${button('next','Next →')}</div></section>`:'<p class="card">No cards in this group. Bookmark reading questions to add them here.</p>'
   if(!c)return
   act('next',()=>{i++;draw()})
   for(const k of ['know','need','again'])act(k,()=>{
    const d=new Date();if(k==='need')d.setDate(d.getDate()+1)
    a.revision[c.id]={done:k==='know',due:k==='know'?null:S.dk(d)}
    if(c.id.startsWith('err'))a.fixed[c.id]=k==='know'
    save();draw()
   })
  }
  $('#stack').onchange=$('#due').onchange=()=>{i=0;draw()};draw()
 }
 function coach(){
  const a=state()
  page('AI Tutor',`<section class="card"><p class="sm-alert">${SmartBridge.chat?'Tutor connected via configured adapter':'AI service not connected. You can save questions here. No messages will be sent.'}</p><div id="messages">${a.chat.map(x=>`<p class="sm-copy"><b>${e(x.kind)}</b> · ${date(x.ts)}<br>${e(x.text)}</p>`).join('')||'No messages yet.'}</div><form id="ask"><label>Help me<select name="kind">${options(['Ask a question','Explain in simple Bangla','Step by step','Examples','Hint','Explain wrong answer','Generate practice questions'].map(n=>[n,n]),a.ask?'Explain wrong answer':'')}</select></label><textarea required name="text" placeholder="Write your question">${e(a.ask||'')}</textarea><button class="btn">${SmartBridge.chat?'Send':'Save draft'}</button></form></section>`)
  $('#ask').onsubmit=async ev=>{
   ev.preventDefault()
   const v=ev.target.elements,x={text:v.text.value.trim(),kind:v.kind.value,ts:Date.now()}
   if(!x.text)return
   delete a.ask
   a.chat.push({...x,kind:(SmartBridge.chat?'You · ':'Draft · ')+x.kind});save()
   if(SmartBridge.chat){
    ev.target.querySelector('button').disabled=true;toast('Waiting for reply…')
    try{const reply=await SmartBridge.chat(x);if(typeof reply!=='string'||!reply)throw Error();a.chat.push({kind:'Tutor',ts:Date.now(),text:reply})}
    catch{a.chat.push({kind:'Error',ts:Date.now(),text:'No reply. Please retry.'})}
    save()
   }
   if(location.hash==='#coach')coach()
  }
 }
 function route(h){
  const [k,id]=h.split('-'),routes={study:dashboard,subjects,bank:read,sitting,score:result,notebook,insights:analytics,coach,cards,studio:Studio.open}
  if(!Object.hasOwn(routes,k))return false
  seed();routes[k](id);return true
 }
 function decorate(h){
  if(['home','progress'].includes(h))($('.suite-nav')||$('h1'))?.insertAdjacentHTML('afterend',`<div class="suite-nav">${link('study','Smart Study →','')}${link('insights','পড়ার প্রমাণ')}${link('subjects','MCQ Reading')}${link('cards','Revision')}${state().live?link('sitting','Resume test','orange'):''}</div>`)
 }
 return {route,decorate,log,context,result,retry,questions,state,save,uid,link,button,page,options,act,get,kids,path,chapters,subject,analytics,$,$$,date,stats}
})()
