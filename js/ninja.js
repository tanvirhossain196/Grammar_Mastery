const Ninja=(()=>{
 const ST=TM_STORE,P=TM_PAGES,{esc}=TM_UI
 const main=()=>document.querySelector('#main')
 const key=(kind,id)=>kind+'-'+encodeURIComponent(id)
 function put(k,item){
   ;(ST.S.pending??={})[k]={...item,ts:Date.now()}
   ST.flush()
 }
 function complete(k,r={}){
   const a=ST.S.pending?.[k]
   if(!a)return
   const entry={seconds:r.seconds,daily:r.daily,kind:a.kind,title:a.title,ts:r.ts||Date.now(),score:r.score,max:r.max,pct:r.pct,pasted:r.pasted,pasteQuestions:r.pasteQuestions,pasteUnknown:r.pasteUnknown}
   if(a.kind==='Learn'||a.kind==='Word test'){
     entry.questions=a.questions||a.qs
     entry.scope=a.scope;entry.mode=a.mode;entry.src=a.src
     if(a.kind==='Learn')entry.notes=entry.questions.map((q,i)=>r.checked[i]?.why||'')
   }
   if(a.kind==='Learn')entry.answers=r.qs.map((q,i)=>[q.stem||q.prompt,r.checked[i].yours,r.checked[i].answer,r.checked[i].correct])
   if(a.kind==='Word test')entry.answers=r.log.map(x=>[x.q.big,x.picked,x.q.options[x.q.answer],x.ok])
   ;(ST.S.history??=[]).unshift(entry)
   delete ST.S.pending[k];if(a.kind==="Learn"&&a.src?.startsWith("guide-"))Guide.finish(+a.src.slice(6));ST.flush()
 }
 let stop
 function leave(){stop?.();stop=null}
 function track(hash){
   if(hash==='progress'){
     const block=document.createElement('div')
     block.className='ng-grid'
     block.innerHTML=['Learn','Exam','Word test'].map(kind=>{
       const rows=(ST.S.history||[]).filter(h=>h.kind===kind&&h.max)
       return `<article class="card"><span class="chip">${kind==='Learn'?'Practice':kind}</span><h3>${rows.length} completed</h3>${rows.reduce((a,r)=>a+r.score,0)} / ${rows.reduce((a,r)=>a+r.max,0)} marks</article>`
     }).join('')
     main().querySelector('h1')?.after(block)
   }
   if(hash==='profile')Sync.controls(main().appendChild(document.createElement('div')))
   if(!/^(lesson|vocab)-/.test(hash)||main().querySelector('#qroot'))return
   const grammar=hash.startsWith('lesson-'),id=hash.slice(hash.indexOf('-')+1)
   const btn=main().querySelector(grammar?'#btn-done':'#v-done')
   if(!btn)return
   const kind=grammar?'Grammar':'Vocabulary',k=key(kind,id)
   if(grammar?ST.S.done[id]:ST.S.vocab.learned[id])return
   const item=ST.S.pending?.[k]||{kind,title:ST.lessonById(grammar?id:'')?.title||main().querySelector('h1').textContent,hash,pct:0,y:0}
   const fields=Array.from(main().querySelectorAll('input:not([type=file]),textarea,select'))
   fields.forEach((el,i)=>{if(item.values?.[i]!=null)el.value=item.values[i]})
   const range=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight)
   scrollTo({top:item.width===innerWidth?item.y:item.position*range()||0,behavior:'instant'})
   let timer
   function save(){
     clearTimeout(timer)
     if(!btn.isConnected)return
     const position=scrollY/range()
     put(k,{...item,width:innerWidth,y:scrollY,position,pct:Math.min(99,Math.round(position*100)),values:fields.map(el=>el.value)})
   }
   const queue=()=>{clearTimeout(timer);timer=setTimeout(save,100)}
   stop=()=>{save();removeEventListener('scroll',queue);removeEventListener('pagehide',save);main().removeEventListener('input',save)}
   addEventListener('scroll',queue);addEventListener('pagehide',save);main().addEventListener('input',save)
   btn.addEventListener('click',()=>{leave();complete(k)},true)
   save()
 }
 function resume(k){
   const a=ST.S.pending?.[k]
   if(!a)return location.replace('#home')
   if(a.hash)return location.replace('#'+a.hash)
   if(a.kind==='Exam')return P.resumeExam(a)
   if(a.kind==='Word test')return P.resumeWords(a)
   P.launch(a.title,a.questions,{src:a.src,back:a.back||'#home',again:a.questions?.[0]?.generator?()=>Arena.launch(a.questions[0].generator):undefined})
 }
 const home=P.home
 P.home=function(){
   home()
   const open=Object.entries(ST.S.pending||{}).sort((a,b)=>b[1].ts-a[1].ts)
   const history=ST.S.history||[]
   const panel=document.createElement('section')
   panel.innerHTML=`<div class="row"><h2>Continue Learning</h2><div class="sp"></div><div class="row" id="account"></div></div>
   <div class="ng-grid">${open.map(([k,a])=>`<article class="card"><span class="chip">${esc(a.kind==='Grammar context'?'Parts of Speech':a.kind==='Learn'?'Practice':a.kind)}</span><h3>${esc(a.title)}</h3><div class="progress"><i style="width:${a.pct}%"></i></div><p class="small">${a.pct}% · ${a.page?'p. '+a.page+' · ':''}${new Date(a.ts).toLocaleString()}</p><a class="btn" href="#continue-${encodeURIComponent(k)}">Continue →</a></article>`).join('')}</div>
   ${open.length?'':'<p class="muted">Your unfinished lessons and tests will appear here.</p>'}
   <details><summary>Learning History · ${history.length}</summary><div class="ng-grid">${history.map(a=>`<article class="card"><span class="chip">${esc(a.kind==='Grammar context'?'Parts of Speech':a.kind==='Learn'?'Practice':a.kind)}</span><h3>${esc(a.title)}</h3>${a.max?a.score+'/'+a.max+' marks · ':''}${new Date(a.ts).toLocaleString()}${a.answers?`<details><summary>Review answers</summary><small>${PasteReport.summary(a)}</small>${a.answers.map(([prompt,yours,right,ok],j)=>`<p><b>Q${j+1} ${a.pasteQuestions?.includes(j+1)?"· Pasted · ":""}${ok?'✓':'✗'} ${esc(prompt)}</b><br>${esc(yours)}${ok?'':'<br>Correct · '+esc(right)}</p>`).join('')}</details>`:''}${a.kind==='Exam'?`<small>${PasteReport.summary(a)}</small><p><a href="#result-${a.ts}">Review answers →</a></p>`:''}</article>`).join('')}</div></details>`
   main().querySelector('.hero').after(panel)
   Sync.controls(panel.querySelector('#account'))
 }
 const learn=P.learn
 P.learn=function(){
   learn()
   main().querySelectorAll('.lvl .lrow').forEach(a=>{a.parentNode.classList.add('ng-grid');a.classList.add('card')})
   main().querySelector('h1').insertAdjacentHTML('afterend','<a class="btn ghost" target="_blank" href="grammar.pdf">Parts of Speech · 81-page guide ↗</a>')
 }
 return {key,put,complete,track,leave,resume}
})()
