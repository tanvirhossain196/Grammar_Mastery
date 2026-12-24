const Studio=(function(){
 const {state,save,uid,link,button,page,options,act,get,kids,path,chapters,subject,$,$$,date,stats}=Smart,{esc:e,toast,modal}=TM_UI
 const types=['Group','Subject','Chapter','Topic','Subtopic','Learning material']
 const tabs={overview:'Overview',students:'Students',content:'Subject management',bank:'Question bank',import:'OCR import',keys:'Answer keys',plans:'Exam management',reports:'Reports'}
 const title=n=>path(n.id).map(x=>x.name).join(' / ')
 function open(k='overview'){
  if(!Object.hasOwn(tabs,k))k='overview'
  const a=state()
  page('Admin Dashboard',`<p class="sm-alert">Personal workspace · No shared admin access. Changes affect only your study data. Student accounts, permissions and cross-student reports need server support.</p><nav>${Object.entries(tabs).map(([id,t])=>link('studio-'+id,t,k===id?'':'ghost')).join('')}${link('progress','Student progress')}${link('insights','Analytics')}</nav><section id="workspace"></section>`,true)
  const el=$('#workspace')
  if(k==='overview'){
   el.innerHTML=`<div class="suite-grid">${[...types.map((x,i)=>[x,a.nodes.filter(n=>n.level===i).length]),['Confirmed MCQs',Object.values(a.banks).flat().length],['Test results',a.results.length]].map(([n,v])=>`<article class="card"><small>${n}</small><h2>${v}</h2></article>`).join('')}</div><section class="card"><h3>Build a study chapter</h3><p>Choose a group → subject → chapter. Add topics, subtopics and learning material. Review your question bank before making it available to yourself.</p>${link('studio-content','Organize content','')} ${link('studio-import','Import questions')}</section>`
  }else if(k==='content')tree(el,'')
  else if(['import','keys','bank'].includes(k))Importer.open(el,k)
  else if(k==='reports'){
   el.innerHTML=`<section class="card"><h2>${e(TM_STORE.S.profile?.name||'Learner')}</h2>${link('insights','Study analytics')} ${link('progress','Progress & downloads')} ${button('print','Print')}<h3>Reading by chapter</h3>${chapters().map(c=>`<p>${e(subject(c.id)+' · '+c.name)} · ${stats(c.id).join(' / ')} read</p>`).join('')}<h3>Smart Study results</h3>${a.results.map(r=>`<p>${link('score-'+r.ts,r.title)} · ${r.score}/${r.max} · ${date(r.ts)}</p>`).join('')||'No tests completed'}</section>`
   act('print',()=>print())
  }else{
   const plans=k==='plans',list=plans?a.schedule:a.students
   el.innerHTML=`<div class="card"><h2>${tabs[k]}</h2><p>${plans?'Plan a chapter test. Start it manually from the dashboard.':'Private roster only. Use aliases. This does not create accounts or grant access.'}</p>${button('add',plans?'Schedule test':'Add alias','')}${list.map((r,i)=>`<div class="sm-line" data-row="${i}"><div><b>${e(r.name)}</b><p>${plans?e(get(r.chapter)?.name||'Removed chapter')+' · '+date(r.at):e(r.group)}</p></div>${button('edit','Edit')} ${button('delete','Remove')}</div>`).join('')}</div>`
   function edit(i){
    const x=list[i]||{}
    const m=modal(`<form class="smart"><label>${plans?'Test title':'Student alias'}<input name="name" required maxlength="100" value="${e(x.name||'')}"></label>${plans?`<label>Chapter<select required name="chapter">${options(chapters().filter(c=>stats(c.id)[1]).map(c=>[c.id,title(c)]),x.chapter)}</select></label><label>Date and time<input type="datetime-local" name="at" required value="${e(x.at||'')}"></label>`:`<label>Group<input name="group" value="${e(x.group||'')}"></label>`}<button class="btn">Save</button></form>`)
    m.el.querySelector('form').onsubmit=ev=>{ev.preventDefault();list[i]=Object.fromEntries(new FormData(ev.target));save();m.close();open(k)}
   }
   act('add',()=>edit(list.length))
   act('edit',ev=>edit(+ev.target.closest('[data-row]').dataset.row))
   act('delete',ev=>{if(confirm('Remove this entry?')){list.splice(+ev.target.closest('[data-row]').dataset.row,1);save();open(k)}})
  }
 }
 function tree(el,parent){
  const a=state(),trail=path(parent),level=trail.length,children=kids(parent)
  el.innerHTML=`<section class="card"><div class="row">${button('root','Groups')}${trail.map(n=>button(n.id,n.name)).join('')}</div>${parent?`<h2>${e(get(parent).name)}</h2><p class="sm-copy">${e(get(parent).body||'')}</p>`:''}${level<6?button('add','+ '+types[level],''):''} ${level===3?link('bank-'+parent,'Student view')+' '+link('studio-bank','Question bank'):''}
  ${children.map(n=>`<div class="sm-line" data-node="${n.id}"><div>${button('view',n.name)}<small>${types[level]} · ${kids(n.id).length} children</small></div><div class="row">${button('up','↑')}${button('down','↓')}${button('edit','Edit')}${button('remove','Delete')}</div></div>`).join('')||'<p>No children.</p>'}</section>`
  const redraw=()=>tree(el,parent)
  act('root',()=>tree(el,''))
  trail.forEach(n=>act(n.id,()=>tree(el,n.id)))
  function edit(n){
   const m=modal(`<form class="smart"><h3>${types[level]}</h3><label>Name<input required maxlength="130" name="name" value="${e(n?.name||'')}"></label>${level?`<label>Parent<select name="parent">${options(a.nodes.filter(p=>p.level===level-1).map(p=>[p.id,title(p)]),parent)}</select></label>`:''}<label>Text / learning material<textarea rows="6" name="body">${e(n?.body||'')}</textarea></label><button class="btn">Save</button></form>`)
   m.el.querySelector('form').onsubmit=ev=>{
    ev.preventDefault()
    const fields=Object.fromEntries(new FormData(ev.target));fields.name=fields.name.trim()
    if(!fields.name)return toast('Enter a name')
    if(n)Object.assign(n,fields);else a.nodes.push({id:uid(),level,parent,...fields})
    save();m.close();redraw()
   }
  }
  act('add',()=>edit())
  $$('[data-node]').forEach(row=>row.onclick=ev=>{
   const n=get(row.dataset.node),cmd=ev.target.dataset.do
   if(cmd==='view')return tree(el,n.id)
   if(cmd==='edit')return edit(n)
   if(cmd==='remove'){
    const ids=new Set(a.nodes.filter(x=>path(x.id).includes(n)).map(x=>x.id))
    if(!confirm(`Remove ${ids.size} entries including all child materials, drafts and custom questions from your workspace?`))return
    a.nodes=a.nodes.filter(x=>!ids.has(x.id))
    for(const id of ids){delete a.banks[id];delete a.drafts[id]}
    a.schedule=a.schedule.filter(x=>!ids.has(x.chapter))
   }else if(['up','down'].includes(cmd)){
    const other=children[children.indexOf(n)+(cmd==='up'?-1:1)]
    if(!other)return
    const i=a.nodes.indexOf(n),j=a.nodes.indexOf(other);a.nodes[i]=other;a.nodes[j]=n
   }else return
   save();redraw()
  })
 }
 return {open}
})()
