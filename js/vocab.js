/* Vocabulary: level → category → three-column desktop cards, then tests (meaning · synonym · example) */
(function(G){
'use strict';
const ST=G.TM_STORE,UI=G.TM_UI,P=G.TM_PAGES;const {esc,toast}=UI;
const html=(s)=>{const d=document.createElement('div');d.innerHTML=s;return d;};
const LV=[
 {k:'easy',t:'Easy',bn:'সহজ — নতুনদের জন্য',ic:'🌱',c:'#059669',d:'প্রতিদিনের সবচেয়ে দরকারি শব্দ'},
 {k:'moderate',t:'Moderate',bn:'মাঝারি',ic:'🌿',c:'#2563EB',d:'কাজ, ভ্রমণ, স্বাস্থ্য ও যোগাযোগের শব্দ'},
 {k:'hard',t:'Hard',bn:'কঠিন',ic:'🔥',c:'#EA580C',d:'SSC/HSC/IELTS-এর পড়া ও লেখার শব্দ'},
 {k:'advanced',t:'Advanced',bn:'উন্নত',ic:'🚀',c:'#7C3AED',d:'IELTS 7+ ও আনুষ্ঠানিক লেখার শব্দ'}];
/* Preserve every original card, including different uses of the same word. */
let CATS=null;
function data(){
  if(CATS)return CATS;
  const raw=[...NG_LIBRARY,...Words40,...G.TM_VOCAB_RAW].map(c=>({section:c.section,group:c.group,id:c.id,level:c.level,title:c.title,bn:c.bn,icon:c.icon,words:c.words.map(w=>({w:w[0],bn:w[1],syn:w[2],ex:w[3],pos:w[4]||'n'}))}));
  raw.forEach(c=>c.words.forEach(w=>{w.cat=c.id;w.lv=c.level;}));
  CATS=raw;return CATS;
}
const catById=(id)=>data().find(c=>c.id===id);
const lvOf=(k)=>LV.find(l=>l.k===k);
function V(){const S=ST.S;if(!S.vocab)S.vocab={learned:{},tests:[],weak:{},mark:{}};return S.vocab;}
const best=(id)=>V().tests.filter(t=>t.id===id).reduce((m,t)=>Math.max(m,t.pct),-1);
const shuffle=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a)=>a[Math.floor(Math.random()*a.length)];
const reEsc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const hi=(ex,w)=>esc(ex).replace(new RegExp('\\b('+reEsc(esc(w))+')\\b','i'),'<mark>$1</mark>');
function speak(w){try{const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){toast('এই ব্রাউজারে উচ্চারণ সাপোর্ট নেই');}}

/* ---------------- hub ---------------- */
P.vocab=function(){
  const C=data(),v=V();const total=C.reduce((s,c)=>s+c.words.length,0);const done=C.filter(c=>v.learned[c.id]).length;
  const weakN=Object.keys(v.weak).filter(k=>v.weak[k]>0).length;
  const m=P.setPage(html(`${P.crumbs([['Home','#home'],['Vocabulary']])}
  <div class="hero voc-hero"><h1>📚 Vocabulary Builder</h1><p>লেভেল ও বিষয় অনুযায়ী ${total}টি শব্দ—প্রতিটি কার্ডে বাংলা অর্থ, সবচেয়ে কাছের Synonym ও একটি সহজ উদাহরণ। শেখা শেষে অর্থ, Synonym ও উদাহরণের উপর টেস্ট দিন।</p>
   <div class="rt-bar"><div style="width:${Math.round(done/C.length*100)}%"></div></div><div class="small">${done}/${C.length} বিষয় শেষ · ${Object.keys(v.mark).length} শব্দ মার্ক করা</div>
   <div class="row" style="margin-top:12px;flex-wrap:wrap"><a class="btn orange" href="#vtest-ALL">🎲 সব শব্দের মিশ্র টেস্ট</a>${weakN>=4?`<a class="btn ghost-w" href="#vtest-WEAK">🎯 দুর্বল শব্দ (${weakN})</a>`:''}<a class="btn ghost-w book-url" href="normal.pdf" target="_blank">Original vocabulary book · 82 pages ↗</a></div></div>
  <nav class="row"><button class="btn" data-jump="normal">Normal Vocabulary</button><button class="btn ghost" data-jump="ielts">IELTS Vocabulary</button><button class="btn ghost" data-jump="words40">40 Categories · 1,200</button></nav>
  ${['normal','ielts','words40'].map(section=>{
    const list=C.filter(c=>c.section===section)
    return `<section id="${section}" class="vocab-section" hidden>
    ${section==='words40'?'<p>প্রতি বিভাগে ১৫টি Easy ও ১৫টি Advanced শব্দ। <a href="words40.pdf" target="_blank">মূল বই ↗</a></p>':''}${list.length?'':'<p class="card">এই বিভাগে এখনও কোনো শব্দ নেই।</p>'}
    <div class="ng-grid">${[...new Set(list.map(c=>c.group))].map((name,i)=>`<article class="card"><span class="chip">${section==='ielts'?'IELTS':'Topic '+(i+1)} · ${section==='words40'?15:40} words per level</span><h3>${esc(name)}</h3><div class="row">${list.filter(c=>c.group===name).map(c=>`<a class="btn sm ${c.level==='easy'?'':'ghost'}" href="#vocab-${c.id}">${v.learned[c.id]?'✓ ':''}${lvOf(c.level).t}</a>`).join('')}</div></article>`).join('')}</div></section>`
  }).join('')}
  <details id="oldwords" hidden><summary>আরও শব্দভান্ডার</summary>
  ${LV.map(L=>{const cs=C.filter(c=>!c.section&&c.level===L.k);const n=cs.reduce((s,c)=>s+c.words.length,0);const dn=cs.filter(c=>v.learned[c.id]).length;
   return `<section class="vlevel" style="--lc:${L.c}"><div class="vl-h"><span class="vl-ic">${L.ic}</span><div><h2>${L.t} <small>${L.bn}</small></h2><div class="muted small">${L.d} · ${n} শব্দ · ${dn}/${cs.length} শেষ</div></div><a class="btn sm" href="#vtest-L-${L.k}">📝 ${L.t} টেস্ট</a></div>
   <div class="vcats">${cs.map(c=>{const b=best(c.id);return `<a class="vcat" href="#vocab-${c.id}"><span class="vc-ic">${c.icon}</span><b>${esc(c.title)}</b><span class="bn">${esc(c.bn)}</span><span class="muted small">${c.words.length} শব্দ</span><span class="vc-st">${v.learned[c.id]?'<i class="ok">✓ শেখা শেষ</i>':'<i>শিখুন →</i>'}${b>=0?`<i class="sc">টেস্ট ${b}%</i>`:''}</span></a>`;}).join('')}</div></section>`;}).join('')}`));
  const old=m.querySelector('#oldwords')
  for(const level of m.querySelectorAll('.vlevel'))old.append(level)
  const tabs=m.querySelectorAll('[data-jump]')
  function pick(id){
   sessionStorage.ngShelf=id
   for(const t of tabs){const on=t.dataset.jump===id;t.classList.toggle('ghost',!on);t.setAttribute('aria-pressed',String(on));m.querySelector('#'+t.dataset.jump).hidden=!on}
   old.hidden=id!=='normal'
  }
  tabs.forEach(b=>b.onclick=()=>pick(b.dataset.jump));pick(sessionStorage.ngShelf||'normal')
  return m;
};

/* ---------------- learn a category ---------------- */
P.vocabCat=function(id){
  const c=catById(id);if(!c){P.notFound();return;}const L=lvOf(c.level);const v=V();const C=data();
  const idx=C.indexOf(c);const prev=C[idx-1],next=C[idx+1];
  const card=(w)=>`<article class="wcard" style="--lc:${L.c}"><div class="wc-top"><span class="wc-pos">${{n:'noun',v:'verb',adj:'adj',adv:'adv'}[w.pos]||w.pos}</span><span><button class="wc-b" data-say="${esc(w.w)}" aria-label="Pronounce ${esc(w.w)}">🔊</button><button class="wc-b ${v.mark[w.w]?'on':''}" data-mark="${esc(w.w)}" aria-label="Mark word">${v.mark[w.w]?'★':'☆'}</button></span></div>
    <div class="wc-w">${esc(w.w)}</div><div class="wc-bn">${esc(w.bn)}</div><div class="wc-syn"><span>Synonym</span><b>${esc(w.syn)}</b></div><div class="wc-ex">${hi(w.ex,w.w)}</div></article>`;
  const m=P.setPage(html(`${P.crumbs([['Home','#home'],['Vocabulary','#vocab'],[L.t,'#vocab'],[c.title]])}
  <div class="hero voc-hero" style="--lc:${L.c}"><h1>${c.icon} ${esc(c.title)}</h1><p>${esc(c.bn)} · ${L.ic} ${L.t} · ${c.words.length} শব্দ  ★ দিয়ে কঠিন শব্দ মার্ক করুন, 🔊 দিয়ে উচ্চারণ শুনুন।</p></div>
  <div class="wgrid">${c.words.map(card).join('')}</div>
  <div class="card vfoot"><h3 style="margin-top:0">সব কার্ড দেখা হয়ে গেছে?</h3><div class="row" style="flex-wrap:wrap"><button class="btn" id="v-done">${v.learned[c.id]?'✓ শেখা শেষ (আবার মার্ক করুন)':'✅ শেখা শেষ — মার্ক করো'}</button><a class="btn orange" href="#vtest-${c.id}">📝 এই বিষয়ের টেস্ট দিন</a></div>
   <div class="row" style="margin-top:12px;justify-content:space-between;flex-wrap:wrap">${prev?`<a class="btn ghost" href="#vocab-${prev.id}">← ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="btn ghost" href="#vocab-${next.id}">${esc(next.title)} →</a>`:''}</div></div>`));
  m.addEventListener('click',(e)=>{const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return;}const k=e.target.closest('[data-mark]');if(k){const w=k.dataset.mark;if(v.mark[w])delete v.mark[w];else v.mark[w]=1;ST.save();k.classList.toggle('on',!!v.mark[w]);k.textContent=v.mark[w]?'★':'☆';}});
  m.querySelector('#v-done').onclick=()=>{v.learned[c.id]=Date.now();ST.save();const day=new Date().toISOString().slice(0,10);ST.S.activity[day]=(ST.S.activity[day]||0)+c.words.length;ST.save();toast('🎉 শেখা শেষ! এখন টেস্ট দিন');location.hash='#vtest-'+c.id;};
};

/* ---------------- tests ---------------- */
function poolFor(scope){
  const C=data();
  if(scope==='ALL')return {title:'All Vocabulary — Mixed Test',words:C.flatMap(c=>c.words),back:['Vocabulary','#vocab']};
  if(scope==='WEAK'){const v=V();const ws=C.flatMap(c=>c.words).filter(w=>v.weak[w.w]>0);return {title:'My Weak Words',words:ws,back:['Vocabulary','#vocab']};}
  let m=/^L-(.+)$/.exec(scope);if(m){const L=lvOf(m[1]);if(!L)return null;return {title:L.t+' Level Test',words:C.filter(c=>!c.section&&c.level===L.k).flatMap(c=>c.words),back:['Vocabulary','#vocab'],L};}
  const c=catById(scope);if(!c)return null;return {title:c.title+' — Test',words:c.words,back:[c.title,'#vocab-'+c.id],cat:c};
}
function makeQs(words,n,all,mode){
  const ws=shuffle(words);const out=[];const types=['mean','rev','syn','synrev','blank'];
  const opts=(w,get,k)=>{const same=all.filter(x=>x.w!==w.w&&x.pos===w.pos&&x.cat===w.cat);const near=all.filter(x=>x.w!==w.w&&x.pos===w.pos&&x.lv===w.lv);const any=all.filter(x=>x.w!==w.w);
    const seen=new Set([get(w).toLowerCase()]);const o=[];for(const pool of [shuffle(same),shuffle(near),shuffle(any)]){for(const x of pool){if(x.bn===w.bn||x.syn===w.syn)continue;const t=get(x);const key=t.toLowerCase();if(seen.has(key))continue;if(k==='syn'&&x.syn.toLowerCase()===w.w.toLowerCase())continue;seen.add(key);o.push(t);if(o.length>=3)break;}if(o.length>=3)break;}
    const all4=shuffle([get(w),...o]);return {options:all4,answer:all4.indexOf(get(w))};};
  for(let i=0;i<n;i++){
    const w=ws[i%ws.length];let t=mode||types[(i+Math.floor(i/ws.length)+Math.floor(Math.random()*5))%5];
    if(t==='blank'&&!new RegExp('\\b'+reEsc(w.w)+'\\b','i').test(w.ex))t='mean';
    let q;
    if(t==='mean')q=Object.assign({t,w,prompt:'এই শব্দের সঠিক অর্থ কোনটি?',big:w.w},opts(w,x=>x.bn,'bn'));
    else if(t==='rev')q=Object.assign({t,w,prompt:'এই অর্থের ইংরেজি শব্দ কোনটি?',big:w.bn},opts(w,x=>x.w,'w'));
    else if(t==='syn')q=Object.assign({t,w,prompt:'এই শব্দের সবচেয়ে কাছের Synonym কোনটি?',big:w.w},opts(w,x=>x.syn,'syn'));
    else if(t==='synrev')q=Object.assign({t,w,prompt:`“${w.syn}” — এর সঙ্গে কোন শব্দটি একই অর্থ বহন করে?`,big:w.syn},opts(w,x=>x.w,'w'));
    else q=Object.assign({t,w,prompt:'শূন্যস্থানে কোন শব্দ বসবে?',big:w.ex.replace(new RegExp('\\b'+reEsc(w.w)+'\\b','i'),'_____'),sub:w.bn},opts(w,x=>x.w,'w'));
    out.push(q);
  }
  return out;
}
const TL={mean:'অর্থ',rev:'English শব্দ',syn:'Synonym',synrev:'Same meaning',blank:'Fill in'};
P.vocabTest=function(scope){
  const pool=poolFor(scope);if(!pool){P.notFound();return;}
  const all=data().flatMap(c=>c.words);
  if(pool.words.length<4){P.setPage(html(`${P.crumbs([['Home','#home'],['Vocabulary','#vocab'],['Test']])}<div class="card"><h2>এখনো যথেষ্ট শব্দ নেই</h2><p class="muted">দুর্বল শব্দের টেস্টের জন্য কয়েকটি ভুল উত্তর দরকার। আগে কোনো বিষয়ের টেস্ট দিন।</p><a class="btn" href="#vocab">Vocabulary-তে ফিরুন</a></div>`));return;}
  const maxN=Math.min(50,Math.max(10,pool.words.length));
  const counts=[10,20,30,40,50].filter(n=>n<=Math.max(10,pool.words.length));
  const m=P.setPage(html(`${P.crumbs([['Home','#home'],['Vocabulary','#vocab'],pool.back[1]!=='#vocab'?pool.back:null,['Test']].filter(Boolean))}
  <div class="hero voc-hero"><h1>📝 ${esc(pool.title)}</h1><p>প্রথম চেষ্টার জন্য নম্বর পাবেন। প্রতি উত্তরের সঙ্গে সঙ্গে সঠিক/ভুল দেখাবে। প্রতিবার নতুন প্রশ্ন।</p></div>
  <div class="card"><label>Test type<select id="vt-mode"><option value="mean">English → বাংলা</option><option value="rev">বাংলা → English</option><option value="syn">Synonym Matching</option><option value="">Mixed · includes examples</option></select></label><label class="fl">কতটি প্রশ্ন?</label><div class="pchips" id="vt-n">${counts.map((n,i)=>`<label class="pchip"><input type="radio" name="vn" value="${n}" ${n===(counts.includes(20)?20:counts[0])?'checked':''}><span>${n}</span></label>`).join('')}</div>
  <p class="muted small">${pool.words.length}টি শব্দ থেকে প্রশ্ন হবে।</p><button class="btn" id="vt-go">Start test ▶</button></div>`));
  m.querySelector('#vt-go').onclick=()=>{const n=+m.querySelector('#vt-n input:checked').value;run(pool,all,n,scope,m.querySelector("#vt-mode").value);};
};
P.resumeWords=a=>run(poolFor(a.scope),data().flatMap(c=>c.words),a.qs.length,a.scope,a.mode,a.session)
P.retryWords=(a,session)=>run(poolFor(a.scope),data().flatMap(c=>c.words),a.questions.length,a.scope,a.mode,session,a.questions)
function run(pool,all,n,scope,mode,session,copy){
  const key=Ninja.key('Words',scope+'-'+mode+(session||'')),saved=ST.S.pending?.[key]
  history.replaceState(null,"","#continue-"+encodeURIComponent(key))
  const started16=Date.now(),duration16=()=>Math.floor((Date.now()-started16)/1000)+(saved?.seconds||0)
  const qs=saved?.qs||copy||makeQs(pool.words,n,all,mode),v=V()
  let i=saved?.i||0,log=saved?.log||[],picks=saved?.picks||[]
  const title=pool.title+' · '+(TL[mode]||'Mixed')
  const save=()=>Ninja.put(key,{kind:'Word test',seconds:duration16(),session,title,scope,mode,qs,i,picks,log,pct:Math.floor(i*100/qs.length)})
  const root=P.setPage(html(`${P.crumbs([['Home','#home'],['Vocabulary','#vocab'],pool.back[1]!=='#vocab'?pool.back:null,['Test']].filter(Boolean))}<div id="vt-root"></div>`)).querySelector('#vt-root');
  const show=()=>{
    if(i>=qs.length)return finish();
    const q=qs[i];
    root.innerHTML=`<div class="card vq"><div class="row" style="justify-content:space-between"><b>Q${i+1}/${qs.length}</b><span class="chip">${TL[q.t]}</span></div><div class="rt-bar vt-bar"><div style="width:${i/qs.length*100}%"></div></div>
    <p class="muted" style="margin:10px 0 4px">${esc(q.prompt)}</p><div class="vq-big ${q.t==='blank'?'sent':''}">${esc(q.big)}</div>${q.sub?`<div class="muted">অর্থ: ${esc(q.sub)}</div>`:''}
    <div class="opts">${q.options.map((o,k)=>`<button class="opt" data-k="${k}"><span class="ol">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="vq-fb"></div></div>`;
    const ok=picks.includes(q.answer)
    root.querySelectorAll('.opt').forEach((b,k)=>{
      if(picks.includes(k))b.classList.add(k===q.answer?'right':'wrong')
      b.disabled=ok||picks.includes(k)
      b.onclick=()=>{if(!ok&&!picks.includes(k)){picks.push(k);show()}}
    })
    const w=q.w
    root.querySelector('#vq-fb').innerHTML=(ok?`<div class="fb"><b>${esc(w.w)} · ${esc(w.bn)}</b><p>≈ ${esc(w.syn)}</p>${esc(w.ex)}</div>`:picks.length?'<p>Try again · সঠিক উত্তর বেছে নিন।</p>':'')+`<button class="btn" id="vq-next" ${ok?'':'disabled'}>${i+1===qs.length?'Finish':'Next →'}</button>`
    root.querySelector('#vq-next').onclick=()=>{
      if(!ok||qs[i]!==q)return
      const first=picks.length===1
      log.push({q,ok:first,picks,picked:q.options[picks[0]]})
      v.weak[w.w]=Math.max(0,(v.weak[w.w]||0)+(first?-1:1))
      i++;picks=[];show()
    }
    save()
  }
  const finish=()=>{
    history.replaceState(null,"","#vtest-"+scope)
    const score=log.filter(x=>x.ok).length
    const pct=Math.round(score/qs.length*100);const rec={seconds:duration16(),daily:Report16.snapshot(),mode:'Vocabulary',correct:score,id:scope==='ALL'||scope==='WEAK'?scope:(scope.startsWith('L-')?scope:scope),title,pct,n:qs.length,score,ts:Date.now()};
    v.tests.push(rec);Ninja.complete(key,{...rec,max:qs.length,log});
    const day=new Date().toISOString().slice(0,10);ST.S.activity[day]=(ST.S.activity[day]||0)+qs.length;ST.save();ST.flush&&ST.flush();
    const wrong=log.filter(x=>!x.ok);
    root.innerHTML=`<div class="card" style="text-align:center"><div class="score">${pct}%</div><p><b>${score}/${qs.length}</b> marks · ${score} correct · ${wrong.length} wrong (first try) · Copy-paste not detected · ${pct>=80?'🏆 চমৎকার!':pct>=60?'👍 ভালো, আরও অনুশীলন করুন':'📖 কার্ডগুলো আবার দেখে নতুন টেস্ট দিন'}</p>
     <div class="row" style="justify-content:center;flex-wrap:wrap"><button class="btn" id="vr-new">🔁 নতুন প্রশ্নে আবার</button><button class="btn ghost" id="vr-img">⬇ Result image</button><a class="btn ghost" href="${pool.back[1]}">← ${esc(pool.back[0])}</a></div></div>
     ${wrong.length?`<div class="card"><h3 style="margin-top:0">❌ যে শব্দগুলো ভুল হয়েছে (${wrong.length})</h3><div class="wgrid">${wrong.map(x=>{const w=x.q.w;return `<article class="wcard" style="--lc:#DC2626"><div class="wc-w">${esc(w.w)}</div><div class="wc-bn">${esc(w.bn)}</div><div class="wc-syn"><span>Synonym</span><b>${esc(w.syn)}</b></div><div class="wc-ex">${hi(w.ex,w.w)}</div></article>`;}).join('')}</div></div>`:'<div class="card"><p>🎉 সবগুলো সঠিক!</p></div>'}`;
    root.querySelector('#vr-new').insertAdjacentHTML('beforebegin','<a class="btn ghost" href="#attempt-'+rec.ts+'">Review answers</a><a class="btn ghost" href="#history">Test History</a>')
    root.querySelector('#vr-new').onclick=()=>run(pool,all,n,scope,mode);
    Report16.add(root.querySelector('#vr-img').parentElement,rec);root.querySelector('#vr-img').onclick=()=>image(title,pct,score,qs.length,wrong.map(x=>x.q.w));
  };
  show();
}
async function image(title,pct,score,n,wrong){
  const name=(ST.S.profile&&ST.S.profile.name)||'Learner';const FF="'Hind Siliguri','Inter',system-ui,sans-serif";
  const W=1080,rows=Math.min(wrong.length,14);const H=1500;
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#EDF3F1';x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#0B4744');g.addColorStop(1,'#0F766E');x.fillStyle=g;x.fillRect(0,0,W,190);
  x.fillStyle='#fff';x.font='800 42px '+FF;x.fillText('Vocabulary Test Result',40,70);x.font='500 28px '+FF;x.fillText(name,40,118,990);x.fillStyle='#FBBF24';x.font='600 22px '+FF;x.fillText('Ninja Grammar · Produced by MD TANVIR HOSSAIN',40,160);
  x.fillStyle='#0F4C49';x.font='700 30px '+FF;x.fillText(title,40,250,995);
  x.fillStyle=pct>=80?'#059669':pct>=60?'#D97706':'#DC2626';x.font='800 120px '+FF;x.fillText(pct+'%',40,380);
  x.fillStyle='#334155';x.font='600 30px '+FF;x.fillText(score+' / '+n+' marks · '+score+' correct · '+(n-score)+' wrong · Copy-paste not detected',40,430,995);
  if(wrong.length){x.fillStyle='#DC2626';x.font='700 26px '+FF;x.fillText('Words to revise',40,490);let y=540;x.font='500 24px '+FF;
    wrong.slice(0,14).forEach(w=>{x.fillStyle='#fff';x.beginPath();x.roundRect(30,y-32,W-60,42,10);x.fill();x.fillStyle='#0F4C49';x.font='700 24px '+FF;x.fillText(w.w,48,y-4,270);x.fillStyle='#475569';x.font='500 24px '+FF;x.fillText(w.bn+'  ·  '+w.syn,330,y-4,690);y+=60;});
    if(wrong.length>14){x.fillStyle='#64748B';x.fillText('+ '+(wrong.length-14)+' more',48,y);}}
  Portrait.footer(x,H);const blob=await new Promise(r=>c.toBlob(r,'image/png'));
  const nm=String(name).replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-')||'learner';
  await P.download(nm+'-vocabulary-result.png',blob);
}
G.TM_VOCAB={data,LV};
})(window);