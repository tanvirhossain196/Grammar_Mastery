/* UI helpers + quiz Runner (practice mode with submit and prove; exam mode with deferred grading) */
(function(G){
'use strict';
const E=G.TM_ENGINE,Q=G.TM_Q,ST=G.TM_STORE,T=E.T;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function h(tag,attrs,kids){const e=document.createElement(tag);if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k==='text')e.textContent=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
  (kids||[]).forEach(c=>{if(c==null)return;e.appendChild(typeof c==='string'?document.createTextNode(c):c);});return e;}
function toast(msg){const r=document.getElementById('toast-root');const t=h('div',{class:'toast',text:msg});r.appendChild(t);setTimeout(()=>t.remove(),2600);}
function modal(html,opt){opt=opt||{};const root=document.getElementById('modal-root');const bg=h('div',{class:'modal-bg',role:'dialog','aria-modal':'true'});const m=h('div',{class:'modal'+(opt.wide?' wide':''),html});bg.appendChild(m);
  const close=()=>{bg.remove();document.removeEventListener('keydown',kd);};const kd=e=>{if(e.key==='Escape'&&!opt.sticky)close();};document.addEventListener('keydown',kd);
  if(!opt.sticky)bg.addEventListener('mousedown',e=>{if(e.target===bg)close();});root.appendChild(bg);return {el:m,close};}
function confirmBox(msg,yes,no){return new Promise(res=>{const mm=modal(`<p style="font-size:1.05rem">${msg}</p><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-n>${no||'Cancel'}</button><button class="btn" data-y>${yes||'OK'}</button></div>`,{sticky:true});mm.el.querySelector('[data-y]').onclick=()=>{mm.close();res(true);};mm.el.querySelector('[data-n]').onclick=()=>{mm.close();res(false);};});}
function firstSentence(w){const m=String(w).split('। ');return m.length>1?m[0]+'।':w;}
function wrongNote(why,catBn){const w=String(why||'');const lead=/^(ভুল শব্দ|সঠিক অর্থ|আপনার)/.test(w)?firstSentence(w):'';const t=((catBn?'ভুলের ধরন: '+catBn+'।':'')+' '+lead).trim();return t||'নিচের নিয়মটি আরেকবার দেখে নাও।';}
function whyHtml(blocks,fallback,title){
  if(!blocks||!blocks.length)return fallback?`<dt>${title}</dt><dd>${esc(fallback)}</dd>`:'';
  return `<dt>${title}</dt><dd class="why-dd"><div class="why-list">${blocks.map(b=>`<div class="why-b w-${b.k}"><span class="why-ic">${b.icon}</span><div><div class="why-l">${esc(b.label)}</div><div class="why-t">${b.formula&&window.TM_Q?window.TM_Q.fmlHtml(b.text):esc(b.text)}</div></div></div>`).join('')}</div></dd>`;}
const LET='ABCDEFGH';
function fbHtml(fb,q,opts){
  opts=opts||{};const cls=fb.correct?'':(fb.partial?'part':'bad');
  let s=`<div class="fb ${cls}" role="status">`;
  if(fb.correct){s+=`<h4>✅ ${esc(fb.correctLabel)}</h4><dl>`;
    if(fb.matchRows)s+=`<dt>Answer</dt><dd>${fb.matchRows.map(r=>esc(r.l)+' → '+esc(r.right)).join('<br>')}</dd>`;else s+=`<dt>সঠিক উত্তর</dt><dd>${esc(fb.answer)}</dd>`;
    if(fb.bn)s+=`<dt>বাংলা অর্থ</dt><dd>${esc(fb.bn)}</dd>`;
    s+=whyHtml(fb.blocks,fb.why,'কেন সঠিক?');
    s+='</dl>';
  }else{
    s+=`<h4>${fb.partial?'🟡 Partly correct — '+Math.round(fb.score*100)+'% marks':'❌ Incorrect'}</h4><dl>`;
    s+=`<dt>আপনার উত্তর</dt><dd>${esc(fb.yours)}</dd>`;
    if(fb.matchRows)s+=`<dt>সঠিক উত্তর</dt><dd>${fb.matchRows.map(r=>(r.ok?'✓ ':'✗ ')+esc(r.l)+' → '+esc(r.right)).join('<br>')}</dd>`;else s+=`<dt>সঠিক উত্তর</dt><dd><b>${esc(fb.answer)}</b></dd>`;
    s+=``;
    if(fb.bn)s+=`<dt>বাংলা অর্থ</dt><dd>${esc(fb.bn)}</dd>`;
    if(fb.why){s+=`<dt>কেন ভুল হয়েছে?</dt><dd class="why-dd"><div class="why-wrong">${esc(fb.blocks?wrongNote(fb.why,fb.catBn):fb.why)}</div></dd>`;}s+=whyHtml(fb.blocks,'','নিয়ম অনুযায়ী ব্যাখ্যা');
    if(fb.rule&&q.bookId==null)s+=`<dt>প্রযোজ্য নিয়ম</dt><dd class="en"><b>${esc(fb.rule)}</b></dd>`;
    if(fb.remember&&fb.remember.length)s+=`<dt>Remember</dt><dd class="en">${fb.remember.map(esc).join('<br>')}</dd>`;
    if(fb.catBn)s+=`<dt>ভুলের ধরন</dt><dd>${esc(fb.catBn)} <span class="muted small">(${esc(fb.catEn)})</span></dd>`;
    if(fb.tip){const l=ST.lessonById(fb.tip.lesson);if(l)s+=`<dt>পরের পদক্ষেপ</dt><dd>Revise: <a href="#lesson-${l.id}">${esc(l.title)}</a> · <a href="#lesson-t${fb.tip.tense}">${esc(T[fb.tip.tense].en)}</a></dd>`;}
    s+='</dl>';
  }
  if(!fb.correct&&fb.answer&&fb.yours&&q.bookId==null&&!fb.matchRows){
   const parts=v=>String(v).trim().split(/\s+/)
   const a=parts(fb.answer),y=parts(fb.yours)
   let j=0;while(j<a.length&&j<y.length&&a[j].toLowerCase()===y[j].toLowerCase())j++
   if(j<a.length||j<y.length)s+='<div class="explain10"><b>প্রথম অমিল · '+(j+1)+' নম্বর শব্দ</b><div class="pair10"><div>'+esc(y[j]||'শব্দ বাদ গেছে')+'</div><div>'+esc(a[j]||'অতিরিক্ত শব্দ')+'</div></div></div>'
  }
  return s+Textbook.clip(q,true)+'</div>';
}
/* ---------- Runner ---------- */
function Runner(root,cfg){
  const exam=cfg.mode==='exam';const kind=exam?'Exam':'Learn'
  const key=Ninja.key(kind,exam?cfg.examId:cfg.src+'-'+cfg.title)
  const saved=ST.S.pending?.[key]
  if(!exam||cfg.examId.startsWith('custom'))history.replaceState(null,'','#continue-'+encodeURIComponent(key))
  const qs=saved?.questions||cfg.questions,N=qs.length
  const st=saved?.state||cfg.resume||{idx:0,resp:{},flags:{},remaining:0,elapsed:0}
  if(saved){cfg.title=saved.title;cfg.writeOnly=saved.writeOnly}
  const attempt=saved?.attempt||Date.now()+'-'+Math.random()
  const pasteQuestions=[...new Set(st.pasteQuestions||[])]
  const pasteUnknown=!!st.pasteUnknown||!!(st.pasted&&!st.pasteQuestions)
  let submitted=!!st.submitted,pasted=!!st.pasted
  const proofs=st.proofs||{};let idx=st.idx,resp=st.resp,flags=st.flags,checked=st.checked||{},recorded=st.recorded||{},remaining=st.remaining,elapsed=st.elapsed,paused=false,tick=null,done=false,fs=false;
  // Responses are drafts until submitted.
  function modesFor(q){
    if(cfg.writeOnly&&(q.kind==='sentence'||q.kind==='blank'))return ['write'];
    if(q.kind==='sentence'){const m=['write','build'];if(q.tap)m.push('tap');return q.startBuild?['build','write',...(q.tap?['tap']:[])]:m;}
    if(q.kind==='blank'){return q.type==='complete'?['write','build']:['tap','write','build'];}
    return [];}
  function getR(i){return resp[i];}
  function valueOf(i){const q=qs[i],r=resp[i];if(!r)return q.kind==='match'?[]:null;
    if(q.kind==='choice')return r.v;if(q.kind==='match')return r.v||[];
    if(q.kind==='free')return r.v||'';
    if(r.mode==='build')return (r.v||[]).map(ci=>q.cards[ci]).join(' ');
    return r.v==null?'':r.v;}
  function answered(i){const q=qs[i],r=resp[i];if(!r)return false;if(q.kind==='choice')return r.v!=null;if(q.kind==='match')return (r.v||[]).every(x=>x>=0);if(r.mode==='build')return (r.v||[]).length>0;return !!(r.v&&String(r.v).trim());}
  function gradeAt(i){return Q.grade(qs[i],valueOf(i));}
  function startTimer(){stop();tick=setInterval(()=>{if(paused||done)return;elapsed++;if(exam&&elapsed%15===0)persist();},1000);}
  function stop(){if(tick){clearInterval(tick);tick=null;}}
  function fmt(s){s=Math.max(0,s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
  function updTimer(){}
  function snapshot(){return {idx,resp,flags,checked,recorded,remaining,elapsed,submitted,pasted,pasteQuestions,pasteUnknown,proofs}}
  function persist(){
    if(done)return
    Ninja.put(key,{kind,attempt,title:cfg.title,src:cfg.src,back:cfg.back,sourceId:cfg.sourceId,examId:cfg.examId,questions:qs,writeOnly:cfg.writeOnly,state:snapshot(),pct:Math.floor(100*(idx+(checked[idx]?1:0))/N)})
  }
  root.oninput=()=>{if(!done&&!submitted)persist()}
  root.onpaste=e=>{if(!done&&!submitted&&e.target.matches('#ans-in')){if(!pasteQuestions.includes(idx+1)){
    pasteQuestions.push(idx+1);pasted=true;persist()
  }}}
  root.onbeforeinput=e=>{if(e.inputType==='insertFromPaste')root.onpaste(e)}
  function render(){
    root.innerHTML='';const q=qs[idx];const wrap=h('div',{class:'qwrap'});const shell=fs?h('div',{class:'fs-overlay'},[wrap]):null;
    const head=h('div',{class:'qhead'},[h('b',{class:'en',text:`Question ${idx+1} / ${N}`}),h('span',{class:'chip',text:Q.TYPE_LABEL[q.type]||q.type}),h('span',{class:'chip',text:{e:'Easy',m:'Medium',h:'Hard'}[q.diff]}),h('span',{class:'sp'})]);
    if(exam){head.appendChild(h('button',{class:'btn ghost sm',text:fs?'⤢ Exit full screen':'⛶ Full screen',onclick:()=>{fs=!fs;try{if(fs&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});else if(!fs&&document.fullscreenElement)document.exitFullscreen();}catch(e){}render();}}));}
    head.prepend(h('span',{class:'chip',text:exam?'EXAM':'PRACTICE'}));head.dataset.mode=exam?'exam':'practice';wrap.appendChild(head);wrap.appendChild(h('div',{class:'progress'},[h('i',{style:`width:${(idx+(checked[idx]?1:0))/N*100}%`})]));
    
    const box=h('div',{class:'card qbox'});
    box.appendChild(h('div',{class:'qprompt',text:q.prompt}));
    if(q.bookId!=null){box.insertAdjacentHTML('beforeend',Textbook.clip(q));box.querySelector('.paper-clip').onclick=()=>modal(Textbook.clip(q),{wide:true})}
    if(q.marked)box.appendChild(h("div",{class:"qstem",html:Guide.rich(q.marked)}));else if(q.stem)box.appendChild(h('div',{class:'qstem'+(q.stemIsBn?' bnst':''),text:q.stem+(q.type==='b2e'||q.tailClue?'':'')}));
    if(q.type==='b2e'&&!exam&&q.hintTense)box.appendChild(h('div',{class:'muted small',text:'Hint — Tense: '+q.hintTense}));
    if(q.type==='arrange'&&!exam)box.appendChild(h('div',{class:'muted small',text:'Hint — Tense: '+q.hintTense}));
    if(q.type==='e2b'||q.type==='identify'){}
    if(q.type==='identify'&&q.bn&&checked[idx])box.appendChild(h('div',{class:'muted',text:q.bn}));
    const area=h('div');box.appendChild(area);const fbBox=h('div');const pair=h('div',{class:'ng-pair'},[box,fbBox]);wrap.appendChild(pair)
    fbBox.className='card answer-pane'
    fbBox.textContent=(q.generator||q.bookId!=null)&&!exam?'উত্তর জমা দিলে সঠিক উত্তর ও ব্যাখ্যা দেখতে পাবে।':exam?'Answers lock on submission. Review opens after the final question.':'Answer details · Submit, then select Prove It to see the explanation.'

    renderAnswer(q,area,fbBox);
    // controls
    const ctl=h('div',{class:'row',style:'margin-top:16px'});
    box.appendChild(ctl)
    const button=(text,onclick)=>ctl.appendChild(h('button',{class:'btn',text,onclick}))
    if(exam&&q.bookId==null&&!q.generator&&q.type==='bangla'){
      const fb=checked[idx]
      fbBox.textContent='উত্তর বেছে বা লিখে জমা দাও। এখানেই কারণ দেখতে পাবে।'
      if(!fb)button('উত্তর জমা দাও',check)
      else{
        ctl.remove()
        fbBox.setAttribute('role','status')
        fbBox.innerHTML=`<div class="bn-feedback ${fb.correct?'right':'wrong'}"><h3>${fb.correct?'✓ সঠিক উত্তর':'✕ ভুল উত্তর'} · ${fb.score?"১":"০"}/১</h3><p>তোমার উত্তর · ${esc(fb.yours)}</p><b>সঠিক উত্তর · ${esc(fb.answer)}</b><h4>কেন?</h4><p>${esc(fb.why)}</p><details><summary>নিয়ম দেখো · ${esc(fb.rule)}</summary><p>${esc(BN_CONTENT[q.unit].rule)}</p></details></div>`
        fbBox.appendChild(h('button',{class:'btn bn-next',text:idx+1===N?'পুরো ফলাফল দেখো →':'পরের প্রশ্ন →',onclick:()=>{
          if(done||!checked[idx])return
          if(idx+1===N){if(exam)idx++;return finish()}
          submitted=false;idx++;render();window.scrollTo(0,0)
        }}))
      }
    }else if(exam)button(idx+1===N?'Submit & finish':'Submit & next',check)
    else if(checked[idx])button(idx+1===N?'Finish':'Next →',next).disabled=!!proofs[idx]&&!proofs[idx].done
    else if(submitted)button('Prove It',prove)
    else button('Submit answer',check)
    persist()
    root.appendChild(shell||wrap);
    if(!checked[idx]){const fi=root.querySelector('#ans-in');if(fi&&innerWidth>700)setTimeout(()=>fi.focus({preventScroll:true}),30);}
    
    if(checked[idx]&&!(exam&&q.type==="bangla"))showFb(q,fbBox);
    if(!exam&&checked[idx]&&checked[idx].correct)proofPanel(q,fbBox);
  }
  
  function setR(v,mode,rerender){resp[idx]=Object.assign({mode:(resp[idx]&&resp[idx].mode)||mode},{v});if(mode)resp[idx].mode=mode;}
  function renderAnswer(q,area,fbBox){
    const lock=submitted||!!checked[idx];
    if(q.kind==='choice'){
      const tok=q.tokenMode||q.bookId!=null;const box=h('div',{class:'opts'+(tok?' inline':'')});
      q.options.forEach((o,i)=>{const r=resp[idx];const b=h('button',{class:'opt'+(tok?' tok':'')+(r&&r.v===i?' sel':''),onclick:()=>{if(lock)return;setR(i,'tap');render();}},[tok?null:h('span',{class:'l en',text:LET[i]}),h('span',{text:o})]);
        if(lock)b.disabled=true;if(checked[idx]){if(i===q.answer)b.classList.add('ok');else if(r&&r.v===i)b.classList.add('no');b.disabled=true;}box.appendChild(b);});
      area.appendChild(box);return;}
    if(q.kind==='match'){
      const r=resp[idx]||{v:q.pairs.map(()=>-1)};const v=r.v;
      q.pairs.forEach((p,i)=>{const sel=h('select',{'aria-label':'Match '+p.l,disabled:lock,onchange:e=>{const nv=(resp[idx]&&resp[idx].v||q.pairs.map(()=>-1)).slice();nv[i]=+e.target.value;resp[idx]={v:nv};persist();}},[h('option',{value:'-1',text:'— choose —'}),...q.rightOrder.map((ri,k)=>h('option',{value:String(k),text:q.pairs[ri].r,selected:v[i]===k}))]);
        area.appendChild(h('div',{class:'match-row'},[h('div',{class:'en',style:'font-weight:700',text:p.l}),sel]));});return;}
    if(q.kind==='free'){
      if(q.freeLab)area.appendChild(h('select',{'aria-label':'Intended tense',disabled:lock,onchange:e=>{q.t=+e.target.value;persist()}},T.map((t,i)=>h('option',{value:String(i),selected:q.t===i,text:t.en}))))
      const ta=h('textarea',{id:'ans-in',placeholder:q.bnWrite?'বাংলায় লিখুন…':'Write your English sentence here…',disabled:lock,'aria-label':'Your answer',oninput:e=>{resp[idx]={v:e.target.value,mode:'write'};}});ta.value=(resp[idx]&&resp[idx].v)||'';area.appendChild(ta);return;}
    // blank & sentence
    const modes=modesFor(q);let mode=(resp[idx]&&resp[idx].mode)||modes[0];if(!modes.includes(mode))mode=modes[0];
    if(modes.length>1&&!lock){const mb=h('div',{class:'modes',role:'tablist'});const L={tap:'👆 Tap & Select',write:'✍ Write',build:'🧩 Build'};modes.forEach(m=>mb.appendChild(h('button',{class:m===mode?'on':'',text:L[m],role:'tab',onclick:()=>{resp[idx]={mode:m,v:m==='build'?[]:''};render();}})));area.appendChild(mb);}
    if(mode==='tap'){
      const opts=q.kind==='blank'?q.options:q.tap;const box=h('div',{class:'opts'});
      opts.forEach((o,i)=>{const r=resp[idx];const b=h('button',{class:'opt'+(r&&r.mode==='tap'&&r.v===o?' sel':''),onclick:()=>{if(lock)return;resp[idx]={mode:'tap',v:o};render();}},[h('span',{class:'l en',text:LET[i]}),h('span',{text:o})]);
        if(lock)b.disabled=true;if(checked[idx]){const fbk=checked[idx];if(q.kind==='blank'?E.norm(o)===E.norm(q.blankAns):(q.accepted.map(E.norm).includes(E.norm(o))))b.classList.add('ok');else if(r&&r.v===o)b.classList.add('no');b.disabled=true;}box.appendChild(b);});area.appendChild(box);
      resp[idx]=resp[idx]||{mode:'tap',v:null};return;}
    if(mode==='write'){
      const inp=q.kind==='blank'&&q.type!=='complete'?h('input',{type:'text',id:'ans-in',autocomplete:'off',autocapitalize:'off',spellcheck:'false',placeholder:'Type the missing word(s)…',disabled:lock,'aria-label':'Your answer'}):h('textarea',{id:'ans-in',placeholder:q.type==='b2e'?'Type your English sentence… (আপনার ইংরেজি বাক্য লিখুন)':'Type your answer…',disabled:lock,'aria-label':'Your answer',style:'min-height:90px'});
      inp.value=(resp[idx]&&resp[idx].mode==='write'&&resp[idx].v)||'';inp.addEventListener('input',e=>{resp[idx]={mode:'write',v:e.target.value};persist();});
      inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(!submitted)check();}});area.appendChild(inp);resp[idx]=resp[idx]||{mode:'write',v:''};if(!resp[idx].mode)resp[idx].mode='write';return;}
    if(mode==='build'){
      const r=(resp[idx]&&resp[idx].mode==='build'&&resp[idx])||{mode:'build',v:[]};resp[idx]=r;
      const slot=h('div',{class:'slot','aria-label':'Your sentence'});const pool=h('div',{class:'opts inline'});
      const paint=()=>{slot.innerHTML='';pool.innerHTML='';if(!r.v.length)slot.appendChild(h('span',{class:'muted small',text:'Tap the word cards below to build your sentence…'}));
        r.v.forEach((ci,k)=>slot.appendChild(h('button',{class:'cardw in',text:q.cards[ci],'aria-label':'Remove '+q.cards[ci],onclick:()=>{if(lock)return;r.v.splice(k,1);paint();persist();}})));
        q.cards.forEach((c,ci)=>pool.appendChild(h('button',{class:'cardw'+(r.v.includes(ci)?' used':''),text:c,disabled:lock,onclick:()=>{if(lock)return;r.v.push(ci);paint();persist();}})));};
      paint();area.appendChild(slot);area.appendChild(pool);if(!lock)area.appendChild(h('button',{class:'btn ghost sm',style:'margin-top:10px',text:'↺ Clear',onclick:()=>{r.v.length=0;paint();persist();}}));
      if(q.kind==='blank'&&q.type==='fill'){/* single card select */}
    }
  }
  function check(){
    if(done||submitted)return
    if(!answered(idx))return toast('Please answer first · আগে উত্তর দিন')
    if(!exam&&(qs[idx].generator||qs[idx].bookId!=null)){submitted=true;return prove()}
    if(exam&&qs[idx].bookId==null&&!qs[idx].generator&&qs[idx].type==='bangla'){
      checked[idx]=gradeAt(idx)
      submitted=true
      render()
      root.querySelector('.answer-pane').scrollIntoView({block:'nearest'})
      return
    }
    if(exam){
      idx++
      if(idx===N)return finish()
      render();window.scrollTo(0,0)
    }else{submitted=true;render()}
  }
  function prove(){
    if(done||exam||!submitted||checked[idx])return
    const fb=checked[idx]=gradeAt(idx)
    ST.record(qs[idx],fb,cfg.src,cfg.title)
    recorded[idx]=1
    render()
    if(innerWidth<=760)root.querySelector(".answer-pane").scrollIntoView({block:"nearest"})
  }
  function proofPanel(q,box){
    if(!q.res||!Q.proofOf)return;
    if(!q._proof){q._proof=Q.proofOf(q.res);persist()}const pf=q._proof;if(!pf)return;
    const pr=proofs[idx];const el=h('div',{class:'proof'});
    if(!pr&&!el._open){
      const open=h('button',{class:'btn purple',text:'Extra challenge · কেন এটাই সঠিক?',onclick:()=>{proofs[idx]={open:true};render();}});
      if(!(proofs[idx]&&proofs[idx].open)){el.appendChild(open);el.appendChild(h('span',{class:'muted small',text:' ঐচ্ছিক — আন্দাজে নাকি বুঝে সঠিক করেছো, যাচাই করো'}));box.appendChild(el);return;}
    }
    el.appendChild(h('div',{class:'qprompt',text:'🔬 '+pf.prompt}));
    const ob=h('div',{class:'opts'});
    pf.options.forEach((o,i)=>{
      const cls=pr?.done?(i===pf.answer?' right':pr.pick===i?' wrong':''):pr?.pick===i?' sel':''
      ob.appendChild(h('button',{class:'opt'+cls,text:o,disabled:pr?.pick!=null,onclick:()=>{proofs[idx]={open:true,pick:i};render()}}))
    })
    el.appendChild(ob)
    if(pr?.pick!=null&&!pr.done)el.appendChild(h('button',{class:'btn',text:'Prove It',onclick:()=>{
      if(pr.done)return
      pr.done=true;pr.ok=pr.pick===pf.answer
      const stats=ST.S.proof??={ok:0,guess:0}
      stats[pr.ok?'ok':'guess']++
      render()
    }}))
    if(pr&&pr.done)el.appendChild(h('div',{class:'fb '+(pr.ok?'':'bad'),html:pr.ok?'<h4>✅ প্রমাণিত! তুমি বুঝেই উত্তর দিয়েছো।</h4>':'<h4>🍀 উত্তর সঠিক ছিল, কিন্তু কারণ মেলেনি — সম্ভবত আন্দাজ।</h4><div>সঠিক কারণ: <b>'+esc(pf.options[pf.answer])+'</b>। উপরের “নিয়ম অনুযায়ী ব্যাখ্যা” আরেকবার পড়ো।</div>'}));
    box.appendChild(el);
  }
  function showFb(q,box){const fb=checked[idx];if(!fb)return;box.innerHTML=fbHtml(fb,q);
    if(!fb.correct&&q.type==='buildformula'){}
  }
  function next(){
    if(exam||done||!checked[idx])return
    if(idx+1===N){if(exam)idx++;return finish()}
    submitted=false;idx++;render();window.scrollTo(0,0)
  }
  function finish(auto){
    if(done)return;done=true;stop();
    if(exam){
      const details=[];let score=0;
      qs.forEach((q,i)=>{const fb=answered(i)?gradeAt(i):Q.grade(q,q.kind==='match'?[]:(q.kind==='choice'?null:''));if(!answered(i)){fb.yours='(উত্তর দেওয়া হয়নি)';fb.correct=false;fb.score=0;fb.partial=false;fb.result='Unanswered';}
        score+=fb.score;if(!recorded[i])ST.record(q,fb,'exam',cfg.title);details.push({type:q.type,t:q.t,diff:q.diff,prompt:q.prompt,stem:q.stem||'',yours:fb.yours,answer:fb.answer,score:fb.score,correct:!!fb.correct,partial:!!fb.partial,why:fb.why,bn:fb.bn||'',rule:fb.rule||'',cat:fb.cat||'',remember:fb.remember||[],blocks:fb.blocks||null,matchRows:fb.matchRows||null,result:fb.result,tip:fb.tip||null,catBn:fb.catBn||'',catEn:fb.catEn||''});});
      const rec={writeOnly:!!cfg.writeOnly,attempt,questions:qs,state:snapshot(),pasted,pasteQuestions,pasteUnknown,id:cfg.sourceId||cfg.examId,title:cfg.title,ts:Date.now(),score:Math.round(score*100)/100,max:N,pct:Math.round(score/N*1000)/10,seconds:elapsed,details,auto:!!auto};
      ST.S.exams.push(rec);ST.S.paused=null;Ninja.complete(key,rec);ST.save();ST.flush();
      if(fs){try{if(document.fullscreenElement)document.exitFullscreen();}catch(e){}}
      cfg.onFinish&&cfg.onFinish(rec);
    }else{
      let sc=0,cor=0;qs.forEach((q,i)=>{const f=checked[i];if(f){sc+=f.score;if(f.correct)cor++;}});
      history.replaceState(null,"",cfg.back||"#practice")
      const result={pasted,pasteQuestions,pasteUnknown,score:sc,max:qs.length,correct:cor,pct:Math.round(sc/qs.length*100),checked,qs,proof:null}
      Ninja.complete(key,{...result,ts:Date.now(),state:snapshot()})
      cfg.onFinish?.(result)
    }
  }
  function kd(e){
    if(done||submitted||e.repeat||e.target.closest('input,textarea,select,button,.modal-bg'))return
    const q=qs[idx]
    if(q.kind==='choice'&&/^[1-8]$/.test(e.key)&&+e.key<=q.options.length){setR(+e.key-1,'tap');render()}
  }
  document.addEventListener('keydown',kd);
  const fsc=()=>{if(fs&&!document.fullscreenElement&&!done){fs=false;render();}};document.addEventListener('fullscreenchange',fsc);
  render();startTimer();StudyTime.tick();
  return {destroy(){stop();done=true;document.removeEventListener('keydown',kd);document.removeEventListener('fullscreenchange',fsc);},persist};
}
G.TM_UI={whyHtml,wrongNote,h,esc,toast,modal,confirmBox,fbHtml,Runner};
})(window);
