const Importer=(function(){
 const {state,save,uid,link,button,options,act,chapters,subject,$,$$}=Smart,{esc:e,toast}=TM_UI
 let last,lib
 async function storage(key,data){
  const db=await new Promise((resolve,reject)=>{
   const r=indexedDB.open('NinjaStudyDrafts',1)
   r.onupgradeneeded=()=>r.result.createObjectStore('uploads')
   r.onerror=()=>reject(r.error);r.onsuccess=()=>resolve(r.result)
  })
  try{return await new Promise((resolve,reject)=>{
   const tx=db.transaction('uploads',data?'readwrite':'readonly'),s=tx.objectStore('uploads')
   const r=data?s.put(data,key):s.get(key)
   tx.oncomplete=()=>resolve(r.result);tx.onabort=()=>reject(tx.error)
  })}finally{db.close()}
 }
 async function filesToPages(files){
  const rows=[]
  for(const f of files){
   if(f.size>32*1024*1024)throw Error('Max 32 MB per file.')
   if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){
    lib??=await import('./pdf.js')
    lib.GlobalWorkerOptions.workerSrc=new URL('js/pdf-worker.js',document.baseURI).href
    const pdf=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise
    try{
     for(let i=1;i<=pdf.numPages;i++){
      const page=await pdf.getPage(i),v=page.getViewport({scale:1}),view=page.getViewport({scale:Math.min(2,2000/Math.max(v.width,v.height))})
      const c=document.createElement('canvas');c.width=view.width;c.height=view.height
      await page.render({viewport:view,canvasContext:c.getContext('2d')}).promise
      rows.push({name:f.name+' · p.'+i,blob:await new Promise(r=>c.toBlob(r,'image/png'))});page.cleanup()
     }
    }finally{await pdf.destroy()}
   }else{
    if(!/^image\/(webp|png|jpeg|gif|bmp)$/.test(f.type))throw Error('Choose PNG, JPG, WebP, GIF, BMP or PDF.')
    const bmp=await createImageBitmap(f);bmp.close();rows.push({name:f.name,blob:f})
   }
  }
  return rows
 }
 function open(el,k){
  const a=state(),chs=chapters()
  if(!chs.length){el.innerHTML=link('studio-content','Add a chapter');return}
  if(!chs.find(c=>c.id===last))last=chs[0].id
  el.innerHTML=`<div class="row"><label>Chapter<select id="dest">${options(chs.map(c=>[c.id,subject(c.id)+' · '+c.name]),last)}</select></label>${link('bank-'+last,'Reading preview')}</div><div class="sm-import"><div id="sources" class="card"></div><div id="editor" class="card"></div></div>`
  $('#dest').onchange=ev=>{last=ev.target.value;purge();open(el,k)}
  const chapter=last,mode=k==='keys'?'answers':'questions',d=a.drafts[chapter]??={rows:JSON.parse(JSON.stringify(a.banks[chapter]||[])),keys:[]}
  const rows=d.rows,key=(Sync.identity||'local')+'-'+chapter+'-'+mode
  let pages=[],urls=[],zoom=1,active=0,disposed=false,replace=null
  function revoke(){urls.forEach(URL.revokeObjectURL);urls=[]}
  function purge(){disposed=true;revoke()}
  TM_PAGES._cleanup=purge
  const source=$('#sources'),editor=$('#editor')
  source.innerHTML=`<h3>${mode==='answers'?'Answer key':'Question'} sources</h3><div class="row">${link('studio-import','Question mode')}${link('studio-keys','Key image / PDF')}</div><label>Add images or PDFs<input id="files" multiple type="file" accept="image/jpeg,image/png,image/webp,image/bmp,image/gif,application/pdf"></label><div role="status" id="process">Loading draft…</div><div id="pages"></div><div class="row">${button('save','Save upload draft','')}${button('ocr','Submit for processing')}${button('clear','Clear upload draft')}</div><p class="muted small">Source pages are saved only in this browser after Save. ${SmartBridge.ocr?'OCR adapter configured.':'OCR service not connected. Enter questions and answers manually.'}</p>`
  const status=source.querySelector('#process'),input=source.querySelector('input')
  function show(){
   if(disposed)return
   revoke()
   const item=pages[active]
   $('#pages').innerHTML=item?`<select id="pagepick" aria-label="Source page">${options(pages.map((p,i)=>[i,(i+1)+' · '+p.name]),active)}</select><div class="sm-preview"><img alt="Source preview"></div><label>Zoom<input type="range" min="50" max="300" value="${zoom}"></label><div class="row">${['Earlier','Later','Rotate','Crop','Replace','Remove'].map(n=>button(n,n)).join('')}</div>`:'<p>No pages added.</p>'
   if(!item)return
   const img=$('.sm-preview img')
   urls.push(URL.createObjectURL(item.blob));img.src=urls[0];img.style.width=zoom+'%'
   $('#pagepick').onchange=ev=>{active=+ev.target.value;show()}
   $('#pages input').oninput=ev=>img.style.width=(zoom=ev.target.value)+'%'
   act('Remove',()=>{pages.splice(active,1);active=Math.max(0,active-1);show()})
   act('Replace',()=>{replace=active;input.click()})
   for(const op of ['Earlier','Later'])act(op,()=>{
    const i=active+(op==='Earlier'?-1:1)
    if(!pages[i])return
    pages[active]=pages[i];pages[i]=item;active=i;show()
   })
   act('Rotate',()=>transform(item))
   act('Crop',()=>{
    const m=TM_UI.modal(`<form class="smart"><h3>Crop margins · %</h3><img style="max-height:30vh;max-width:100%" src="${img.src}" alt="Crop preview">${['Left','Top','Right','Bottom'].map(n=>`<label>${n}<input required name="${n}" type="number" min="0" max="99" value="0"></label>`).join('')}<button class="btn">Apply crop</button></form>`)
    const form=m.el.querySelector('form')
    form.oninput=()=>{const [l,t,r,b]=[...new FormData(form).values()];form.querySelector('img').style.clipPath=`inset(${t}% ${r}% ${b}% ${l}%)`}
    form.onsubmit=ev=>{
     ev.preventDefault()
     const v=[...new FormData(form).values()].map(Number)
     if(v[0]+v[2]>=100||v[1]+v[3]>=100)return toast('Keep some image area')
     m.close();transform(item,v)
    }
   })
  }
  async function transform(item,v){
   try{
    const bm=await createImageBitmap(item.blob),c=document.createElement('canvas'),w=bm.width,h=bm.height
    if(v){
     const [l,t,r,b]=v
     c.width=Math.max(1,w*(100-l-r)/100);c.height=Math.max(1,h*(100-t-b)/100)
     c.getContext('2d').drawImage(bm,-w*l/100,-h*t/100)
    }else{c.width=h;c.height=w;const x=c.getContext('2d');x.translate(h,0);x.rotate(Math.PI/2);x.drawImage(bm,0,0)}
    bm.close()
    const blob=await new Promise(r=>c.toBlob(r));if(!blob)throw Error()
    item.blob=blob;show();status.textContent='Edited · save draft to keep changes'
   }catch{status.textContent='Could not edit this image.'}
  }
  input.disabled=true
  storage(key).then(data=>{pages=data||[];status.textContent=pages.length+' saved pages';show()}).catch(()=>status.textContent='Local draft storage unavailable').finally(()=>input.disabled=false)
  input.oncancel=()=>replace=null
  input.onchange=async()=>{
   if(!input.files.length)return
   input.disabled=true;status.textContent='Rendering source pages…'
   try{
    const list=await filesToPages(input.files)
    active=replace??pages.length;pages.splice(active,replace==null?0:1,...list);show()
    status.textContent=pages.length+' pages · unsaved'
   }catch(err){status.textContent=err.message}
   finally{replace=null;input.disabled=false;input.value=''}
  }
  act('save',async()=>{try{await storage(key,pages);save();status.textContent='Upload draft saved on this device.'}catch{status.textContent='Could not save. Check device storage.'}})
  act('clear',async()=>{if(confirm('Remove all source pages in this draft?'))try{await storage(key,[]);pages=[];active=0;show();status.textContent='Source draft cleared.'}catch{status.textContent='Could not clear draft.'}})
  act('ocr',async ev=>{
   if(!SmartBridge.ocr)return status.textContent='Pending backend connection · no OCR request sent.'
   if(!pages.length)return status.textContent='Add source files first.'
   const b=ev.currentTarget;b.disabled=true;status.textContent='Processing…'
   try{
    const list=await SmartBridge.ocr({mode,pages})
    if(disposed)return
    if(!Array.isArray(list)||!list.length)throw Error()
    const clean=list.map(r=>({id:uid(),no:String(r.no??''),confidence:Number.isFinite(r.confidence)?Math.min(1,Math.max(0,r.confidence)):null,stem:String(r.stem??''),options:[0,1,2,3].map(i=>String(r.options?.[i]??'')),answer:Number.isInteger(r.answer)&&r.answer>=0&&r.answer<4?r.answer:-1,why:String(r.why??'')}))
    if(mode==='answers'){
     d.keys=clean
     rows.forEach(r=>{const hits=clean.filter(x=>x.no===String(r.no));r.answer=hits.length===1?hits[0].answer:-1;r.confidence=hits[0]?.confidence;r.confirmed=false})
    }else rows.push(...clean)
    save();draw();status.textContent='Draft received · review required.'
   }catch{status.textContent='OCR failed or returned no rows. Check your connection.'}
   finally{b.disabled=false}
  })
  const letters=[[-1,'Missing'],...[0,1,2,3].map(i=>[i,'ABCD'[i]])]
  const conf=r=>r.confidence==null?'Unscored':(r.confidence<.85?'Low confidence · ':'Confidence · ')+Math.round(r.confidence*100)+'%'
  function draw(){
   editor.innerHTML=`<h3>MCQ review · Draft</h3><p>${(a.banks[chapter]||[]).length} confirmed custom questions. Built-in lessons remain unchanged.</p><div class="row">${button('add','+ Question','')}${button('commit','Confirm bank','orange')}</div><p role="status" id="issues"></p><div id="keyrows"></div><div id="qs"></div>`
   function issues(){
    const dup=x=>rows.filter(r=>String(r.no)===String(x.no)).length>1||d.keys.filter(r=>String(r.no)===String(x.no)).length>1
    const problems=[]
    rows.forEach((r,i)=>{
     const warn=[]
     if(!/^[1-9]\d*$/.test(r.no))warn.push('Invalid number')
     if(dup(r))warn.push('Duplicate number or answer')
     if(r.answer<0)warn.push('Missing answer')
     if(!r.stem.trim()||r.options.some(o=>!o.trim())||new Set(r.options.map(x=>x.trim())).size<4)warn.push('Enter a stem and four distinct options')
     if(!r.confirmed)warn.push('Confirm answer')
     if(warn.length)problems.push(i)
     editor.querySelector(`[data-row="${i}"] small`).textContent=warn.join(' · ')||'✓ Reviewed'
    })
    const extra=d.keys.some(r=>!rows.some(q=>String(q.no)===String(r.no)))
    $('#issues').textContent=problems.length+' questions need review.'+(extra?' Unmatched key rows.':'')
    return !problems.length&&!extra
   }
   $('#keyrows').innerHTML=d.keys.map((r,i)=>`<div class="sm-line"><label>Key number<input data-keyno="${i}" type="number" value="${e(String(r.no))}"></label><label>${conf(r)}<select data-keyanswer="${i}">${options(letters,r.answer)}</select></label>${button('drop'+i,'Remove key')}</div>`).join('')
   function mapKeys(){
    for(const r of rows){
     const hits=d.keys.filter(x=>String(x.no)===String(r.no))
     if(hits.length===1){r.answer=hits[0].answer;r.confidence=hits[0].confidence}
     if(hits.length>1)r.answer=-1
     r.confirmed=false
    }
    save();draw()
   }
   d.keys.forEach((r,i)=>{
    act('drop'+i,()=>{d.keys.splice(i,1);mapKeys()})
    editor.querySelector('[data-keyno="'+i+'"]').onchange=ev=>{r.no=ev.target.value;mapKeys()}
    editor.querySelector('[data-keyanswer="'+i+'"]').onchange=ev=>{r.answer=+ev.target.value;mapKeys()}
   })
   $('#qs').innerHTML=rows.map((q,i)=>`<section class="sm-item" data-row="${i}"><div class="row"><label>Q number<input data-field="no" type="number" min="1" value="${e(String(q.no))}"></label>${button('up','↑')}${button('down','↓')}${button('delete','Delete')}</div><label>Question<textarea data-field="stem">${e(q.stem)}</textarea></label>${q.options.map((o,j)=>`<label>${'ABCD'[j]}<input data-opt="${j}" value="${e(o)}"></label>`).join('')}<label>Explanation<textarea data-field="why">${e(q.why)}</textarea></label><label>Correct answer · ${conf(q)}<select data-field="answer">${options(letters,q.answer)}</select></label><label><input type="checkbox" ${q.confirmed?'checked':''}> Confirm answer</label><small></small></section>`).join('')||'<p>Add a question manually or connect an OCR adapter.</p>'
   $$('#qs section').forEach((el,i)=>{
    const r=rows[i],box=el.querySelector('[type=checkbox]')
    el.oninput=ev=>{
     const target=ev.target,{field,opt}=target.dataset
     if(opt!=null)r.options[+opt]=target.value
     if(field)r[field]=field==='answer'?+target.value:target.value
     if(field==='answer'){
      d.keys.forEach((k,j)=>{if(String(k.no)===String(r.no)){k.answer=r.answer;editor.querySelector('[data-keyanswer="'+j+'"]').value=r.answer}})
     }
     if(target!==box)box.checked=false
     r.confirmed=box.checked;TM_STORE.save();issues()
    }
    el.onclick=ev=>{
     const cmd=ev.target.dataset.do
     if(!cmd)return
     if(cmd==='delete'){if(!confirm('Remove draft question?'))return;rows.splice(i,1)}
     else{const j=i+(cmd==='up'?-1:1);if(!rows[j])return;rows[i]=rows[j];rows[j]=r}
     save();draw()
    }
   })
   issues()
   act('add',()=>{rows.push({no:Math.max(0,...rows.map(r=>+r.no||0))+1,id:uid(),stem:'',options:['','','',''],why:'',answer:-1});save();draw();$('#qs section:last-child textarea').focus()})
   act('commit',()=>{
    if(!issues())return toast('Resolve warnings and confirm each answer first.')
    if(!confirm(`Replace the personal custom bank with ${rows.length} questions?`))return
    a.banks[chapter]=JSON.parse(JSON.stringify(rows));save();draw();toast('Saved to your reading page')
   })
  }
  draw()
 }
 return {open}
})()
