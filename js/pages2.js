/* Pages part 2: practice hub, exams, lab, mistakes, revision, progress, reports, profile, search, assistant */
(function(G){
'use strict';
const E=G.TM_ENGINE,D=G.TM_DATA,Q=G.TM_Q,F=G.TM_FOUND,ST=G.TM_STORE,CH=G.TM_CHARTS,UI=G.TM_UI,P=G.TM_PAGES;
const {h,esc,toast,modal,confirmBox,Runner}=UI;const T=E.T,FM=E.FORMULA;
const html=(s)=>{const d=document.createElement('div');d.innerHTML=s;return d;};
const crumbs=P.crumbs;
const col=(g)=>g==='present'?'#2563EB':g==='past'?'#F59E0B':'#10B981';
/* ---------- downloads (capability first, then phone-friendly fallbacks) ---------- */
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
async function dlCap(){try{if(!G.claude||!G.claude.use)return null;return (await Promise.race([G.claude.use('downloads'),sleep(4000).then(()=>null)]))||null;}catch(e){return null;}}
function fallbackSave(filename,blob){return new Promise(resolve=>{
  const url=URL.createObjectURL(blob);const isImg=/^image\//.test(blob.type);
  let canShare=false;try{canShare=!!(navigator.canShare&&navigator.share&&navigator.canShare({files:[new File([blob],filename,{type:blob.type})]}));}catch(e){}
  const mo=modal(`<h3 style="margin-top:0">⬇ ${esc(filename)}</h3>${isImg?`<img src="${url}" alt="Preview" style="width:100%;border-radius:14px;border:1px solid var(--line)">`:`<p class="muted">ফাইলটি তৈরি হয়েছে।</p>`}<div class="row" style="margin-top:12px"><a class="btn" id="fb-dl" href="${url}" download="${esc(filename)}">⬇ Download</a>${canShare?'<button class="btn orange" id="fb-sh">📤 Save / Share</button>':''}<a class="btn ghost" href="${url}" target="_blank" rel="noopener">Open</a><button class="btn ghost" id="fb-x">Close</button></div><p class="muted small" style="margin-top:10px">${isImg?'ডাউনলোড না হলে ছবিটি চেপে ধরে (long-press) “Save image” বেছে নিন।':'ডাউনলোড না হলে “Open” চাপুন, তারপর ব্রাউজারের মেনু থেকে সেভ করুন।'}</p>`);
  const el=mo.el;el.querySelector('#fb-x').onclick=()=>{mo.close();resolve(true);};
  const sh=el.querySelector('#fb-sh');if(sh)sh.onclick=async()=>{try{await navigator.share({files:[new File([blob],filename,{type:blob.type})],title:'12 Tenses Masterclass'});}catch(e){}};
  el.querySelector('#fb-dl').onclick=()=>{setTimeout(()=>toast('Download started — check your downloads'),150);};
});}
P.download=async function(filename,blob){
  const dl=await dlCap();
  if(dl){try{const r=await dl.save({filename,data:blob});if(r&&r.declined){toast('Download cancelled');return false;}toast('Saved: '+filename);return true;}catch(e){}}
  return fallbackSave(filename,blob);};
P.dlAvailable=async function(){return true;};
const who=()=>String((ST.S.profile&&ST.S.profile.name)||'learner').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-')||'learner';
const slug=(t)=>String(t).replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-')||'file';
const toPng=(c)=>new Promise(r=>c.toBlob(r,'image/png'));
P.saveResultImage=async function(rec){try{toast('Creating image…');const c=await P.examImage(rec);await P.download(who()+'-result-'+slug(rec.title)+'-'+rec.pct+'pct.png',await toPng(c));}catch(e){toast('Could not create the image.');}};
const csvEsc=(v)=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
/* ---------- practice hub ---------- */
const MIXTYPES=[['','All question types'],['mcq','MCQ'],['fill','Fill in the blank'],['b2e','Bangla → English'],['correct','Correct the sentence'],['identify','Identify the tense'],['toneg','To Negative'],['toq','To Question'],['arrange','Arrange words'],['whytense','Why this tense?']];
P.practice=function(){
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Practice']])}<h1>Practice Center</h1><p class="muted">১২টি Tense-এর জন্য আলাদা অনুশীলন, নিজের মতো মিশ্র অনুশীলন, এবং Verb Form অনুশীলন। প্রতিবার নতুন প্রশ্ন তৈরি হয়।</p>
  <h2>12-Tense Master Practice</h2><div class="row" style="margin-bottom:10px"><label for="tp-n" style="margin:0"><b>প্রশ্ন সংখ্যা:</b></label><select id="tp-n" style="max-width:200px">${[10,20,30,40,50].map(v=>`<option>${v}</option>`).join('')}</select></div><div class="grid g4">${T.map((t,i)=>`<button class="tcard ${t.grp}" data-tp="${i}" style="text-align:left;cursor:pointer"><b>${esc(t.en)}</b><span>${esc(t.bn)}</span></button>`).join('')}</div>
  <h2>Mixed practice generator</h2><div class="card"><div class="grid g2"><div><label><b>Tenses</b></label><div class="row" id="mx-t">${T.map((t,i)=>`<label class="chip" style="cursor:pointer"><input type="checkbox" value="${i}" checked> ${esc(t.en.replace(' Continuous','').replace(' Perfect',' Pf.'))}</label>`).join('')}</div><div class="row" style="margin-top:6px"><button class="btn sm ghost" id="mx-all">All</button><button class="btn sm ghost" id="mx-pre">Present</button><button class="btn sm ghost" id="mx-pas">Past</button><button class="btn sm ghost" id="mx-fut">Future</button></div></div>
  <div><label for="mx-type"><b>Question type</b></label><select id="mx-type">${MIXTYPES.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select><label for="mx-n" style="margin-top:10px;display:block"><b>Number of questions</b></label><select id="mx-n">${[10,20,30,40,50].map(v=>`<option ${v===20?'selected':''}>${v}</option>`).join('')}</select></div></div><button class="btn" id="mx-go" style="margin-top:12px">Generate practice ▶</button></div>
  <h2>More</h2><div class="grid g3"><a class="card" href="#verbs"><b>🔤 Verb Forms Practice</b><div class="muted small">V1 · V2 · V3 · V-ing</div></a><a class="card" href="#lab"><b>✍ Sentence Making Lab</b><div class="muted small">বাংলা → ইংরেজি, ৭টি লেভেল</div></a><a class="card" href="#exam-identify"><b>🎯 Identify the Tense</b><div class="muted small">২০টি প্রশ্নের চ্যালেঞ্জ</div></a></div>`));
  m.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{const t=+b.dataset.tp;const cnt=+m.querySelector('#tp-n').value||10;const go=()=>P.launch(T[t].en+' — Practice',Q.buildQuestions({count:cnt,tenses:[t],mixDiff:false}),{src:'tp:'+t,back:'#practice',crumbs:[['Home','#home'],['Practice','#practice'],[T[t].en]],again:go});go();});
  const cbs=()=>[...m.querySelectorAll('#mx-t input')];const setT=(f)=>cbs().forEach((c,i)=>c.checked=f(i));
  m.querySelector('#mx-all').onclick=()=>setT(()=>true);m.querySelector('#mx-pre').onclick=()=>setT(i=>i<4);m.querySelector('#mx-pas').onclick=()=>setT(i=>i>=4&&i<8);m.querySelector('#mx-fut').onclick=()=>setT(i=>i>=8);
  m.querySelector('#mx-go').onclick=()=>{const ts=cbs().filter(c=>c.checked).map(c=>+c.value);if(!ts.length){toast('Select at least one tense');return;}const ty=m.querySelector('#mx-type').value;const n=+m.querySelector('#mx-n').value;
    const go=()=>P.launch('Mixed Practice',Q.buildQuestions({count:n,tenses:ts,types:ty?[ty]:undefined,mixDiff:!ty&&n===20}),{src:'mixed',back:'#practice',again:go,crumbs:[['Home','#home'],['Practice','#practice'],['Mixed']]});go();};
};
P.verbs=function(){
  const vs=Object.values(E.V);
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Practice','#practice'],['Verb Forms']])}<h1>Verb Forms Practice</h1><p class="muted">V1, V1+s/es, V2, V3 ও V-ing—নিজে অনুশীলন করো, তারপর পুরো তালিকা ডাউনলোড করো।</p><div class="row"><button class="btn" id="vp-go">Start 20 questions ▶</button><button class="btn ghost" id="vp-csv">⬇ Download verb list (CSV)</button></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl"><thead><tr><th>V1</th><th>V1+s/es</th><th>V2</th><th>V3</th><th>V-ing</th><th>অর্থ</th></tr></thead><tbody>${vs.map(v=>`<tr><td><b>${v.v1}</b></td><td>${v.s}</td><td>${v.v2}</td><td>${v.v3}</td><td>${v.ing}</td><td>${esc(v.bn)}</td></tr>`).join('')}</tbody></table></div>`));
  m.querySelector('#vp-go').onclick=()=>{const go=()=>P.launch('Verb Forms',Q.buildQuestions({count:20,types:['verbform','fill','mcq','correct'],mixDiff:false}),{src:'verbs',back:'#verbs',again:go});go();};
  m.querySelector('#vp-csv').onclick=()=>{const rows=[['V1','V1+s/es','V2','V3','V-ing','Bangla'],...vs.map(v=>[v.v1,v.s,v.v2,v.v3,v.ing,v.bn])];P.download('verb-forms.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));};
};
/* ---------- exams ---------- */
const EXGROUPS=[['Level tests','স্তরভিত্তিক',['e1','e2','e3','e4']],['12 individual tense tests','প্রতিটি Tense আলাদা',T.map((_,i)=>'t'+i)],['Skill tests','দক্ষতাভিত্তিক',['e6','e7','e8','e9','e10','e11','e12','e13','e14','identify']],['Final','চূড়ান্ত',['final']]];
const bestOf=(id)=>{const a=ST.S.exams.filter(e=>e.id===id);return a.length?Math.max(...a.map(e=>e.pct)):null;};
P.exams=function(){
  const pz=ST.S.paused;
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Exams']])}<h1>Examination Center</h1><p class="muted">প্রতিটি পরীক্ষায় ঠিক ২০টি প্রশ্ন (৫ সহজ · ১০ মাঝারি · ৫ কঠিন)। Grand Final-এ ১০০টি। প্রতিবার নতুন প্রশ্ন। পাস মার্ক ৮০%।</p>
  ${pz?`<div class="note warn"><b>Paused exam:</b> ${esc(pz.title)} — <a class="btn sm" href="#exam-${pz.examId}">Resume ▶</a></div>`:''}
  ${EXGROUPS.map(g=>`<h2>${g[0]} <span class="muted" style="font-size:.9rem">· ${g[1]}</span></h2><div class="grid g3">${g[2].map(id=>{const e=Q.examById(id);const b=bestOf(id);const n=ST.S.exams.filter(x=>x.id===id).length;return `<a class="card" href="#exam-${id}" style="display:block"><b>${esc(e.title)}</b><div class="muted small">${esc(e.bn)}</div><p class="small" style="margin:.4em 0">${esc(e.desc)}</p><div class="row"><span class="chip">${e.count||20} Q</span><span class="chip">🔀 New every time</span>${b!=null?`<span class="chip">Best ${b}% ${b>=80?'✅':''}</span><span class="chip">${n} attempt${n>1?'s':''}</span>`:'<span class="chip">Not attempted</span>'}</div></a>`;}).join('')}</div>`).join('')}
  <h2>⚡ Auto exam generator <span class="muted" style="font-size:.9rem">· প্রতিবার নতুন প্রশ্ন</span></h2><div class="card"><p class="muted" style="margin-top:0">নিজের পছন্দমতো Tense ও প্রশ্নের ধরন বেছে নিন—সিস্টেম সঙ্গে সঙ্গে সম্পূর্ণ নতুন একটি পরীক্ষা তৈরি করবে। সময় নির্ধারিত, জমা দেওয়ার পর পূর্ণ ব্যাখ্যাসহ রিভিউ।</p><div class="row" id="cx-t">${T.map((t,i)=>`<label class="chip" style="cursor:pointer"><input type="checkbox" value="${i}" checked> ${esc(t.en)}</label>`).join('')}</div><div class="row" style="margin:8px 0"><button class="btn sm ghost" id="cx-all">All</button><button class="btn sm ghost" id="cx-pre">Present</button><button class="btn sm ghost" id="cx-pas">Past</button><button class="btn sm ghost" id="cx-fut">Future</button></div><div class="grid g3"><div><label for="cx-type">Question type</label><select id="cx-type">${MIXTYPES.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select></div><div><label for="cx-n">Number of questions</label><select id="cx-n"><option>10</option><option selected>20</option><option>30</option><option>40</option><option>50</option></select></div><div style="display:flex;align-items:flex-end"><button class="btn orange" id="cx-go" style="width:100%">Generate new exam ▶</button></div></div></div>
  <h2>Past results</h2>${resultsTable(ST.S.exams.slice().reverse().slice(0,15))}`));
  P._wireGen(m);P._wireImg(m);
};
P._wireGen=function(m){const cb=()=>[...m.querySelectorAll('#cx-t input')];const setT=f=>cb().forEach((c,i)=>c.checked=f(i));
  m.querySelector('#cx-all').onclick=()=>setT(()=>true);m.querySelector('#cx-pre').onclick=()=>setT(i=>i<4);m.querySelector('#cx-pas').onclick=()=>setT(i=>i>=4&&i<8);m.querySelector('#cx-fut').onclick=()=>setT(i=>i>=8);
  m.querySelector('#cx-go').onclick=()=>{const ts=cb().filter(c=>c.checked).map(c=>+c.value);if(!ts.length){toast('Select at least one tense');return;}P.startCustom(ts,m.querySelector('#cx-type').value,+m.querySelector('#cx-n').value);};};
function resultsTable(list){if(!list.length)return '<div class="card muted">এখনো কোনো পরীক্ষা দেওয়া হয়নি।</div>';
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Exam</th><th>Date</th><th>Score</th><th>%</th><th></th></tr></thead><tbody>${list.map(e=>`<tr><td>${esc(e.title)}</td><td class="small">${new Date(e.ts).toLocaleString()}</td><td>${e.score}/${e.max}</td><td><b>${e.pct}%</b> ${e.pct>=80?'✅':''}</td><td><a class="btn sm ghost" href="#review-${e.ts}">Review</a> <button class="btn sm ghost" data-img="${e.ts}">⬇ PNG</button></td></tr>`).join('')}</tbody></table></div>`;}
function runExam(m,c){m.innerHTML='';const wrap=h('div',{id:'qroot'});m.appendChild(wrap);
  window.__runnerHold=Runner(wrap,{questions:c.questions,mode:'exam',title:c.title,src:'exam',examId:c.id,timerSec:c.timerSec,writeOnly:c.writeOnly,resume:c.resume||null,onFinish:(rec)=>{P.refreshChrome();location.hash='#result-'+rec.ts;}});
  P._cleanup=()=>{if(window.__runnerHold){window.__runnerHold.destroy();window.__runnerHold=null;}};}
P.runStandard=function(id,n){const sp=Q.examById(id);if(!sp)return;ST.S.paused=null;try{history.replaceState(null,'','#exam-'+id);}catch(e){}
  const m=P.setPage(html('<div></div>'));const base=sp.count||20;runExam(m,{id,title:sp.title+(n!==base?' ('+n+' Q)':''),questions:Q.buildExam(id,{count:n}),timerSec:0,writeOnly:sp.writeOnly});};
P.startCustom=function(ts,ty,n){const qs=Q.buildQuestions({count:n,tenses:ts,types:ty?[ty]:undefined,mixDiff:!ty&&n===20});
  ST.S.paused=null;const m=P.setPage(html('<div></div>'));runExam(m,{id:'custom',title:'Custom Exam ('+n+' Q)',questions:qs,timerSec:0,writeOnly:false});};
P.exam=function(id){
  if(id==='custom'){const pz=ST.S.paused&&ST.S.paused.examId==='custom'?ST.S.paused:null;if(!pz){location.replace('#exams');return;}
    const m=P.setPage(html('<div></div>'));runExam(m,{id:'custom',title:pz.title,questions:pz.questions,timerSec:pz.timerSec,writeOnly:pz.writeOnly,resume:pz.state});return;}
  const sp=Q.examById(id);if(!sp){P.notFound();return;}
  const pz=ST.S.paused&&ST.S.paused.examId===id?ST.S.paused:null;
  const n=sp.count||20;const mins=n>20?90:30;
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Exams','#exams'],[sp.title]])}<div class="card" style="max-width:720px;margin:auto"><span class="pill">choose 10–${id==='final'?100:50} questions · no timer · pass ≥ 80%</span><h1 style="margin-top:8px">${esc(sp.title)}</h1><div class="muted">${esc(sp.bn)}</div><p>${esc(sp.desc)}</p>
  <ul><li>${n===20?(sp.mixDiff===false?'প্রশ্নের ধরন নির্দিষ্ট; কাঠিন্য মিশ্র।':'৫টি সহজ, ১০টি মাঝারি ও ৫টি কঠিন প্রশ্ন।'):'১০০টি নতুন র‍্যান্ডম প্রশ্ন—সব ধরন ও সব Tense।'}</li><li>কোনো টাইমার নেই—ধীরে ভেবে উত্তর দিন।</li><li>প্রতিটি উত্তর দেওয়ার সঙ্গে সঙ্গে ঠিক/ভুল ও পূর্ণ ব্যাখ্যা দেখাবে; প্রশ্ন-নম্বরের বোতাম সবুজ (ঠিক) বা লাল (ভুল) হবে।</li><li>অগ্রগতি স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়—পরে আবার এসে Resume করতে পারবেন।</li><li>শেষে সম্পূর্ণ Mistake Analysis ও এই টেস্টের নিজস্ব রিপোর্ট ছবি (PNG) পাবেন।</li></ul>
  <label for="ex-n"><b>কয়টি প্রশ্ন? · Number of questions</b></label><select id="ex-n" style="max-width:260px">${(id==='final'?[25,50,75,100]:[10,20,30,40,50]).map(v=>`<option value="${v}" ${v===(id==='final'?100:20)?'selected':''}>${v} questions</option>`).join('')}</select>
  <div class="row" style="margin-top:12px"><button class="btn" id="ex-go">${pz?'Resume exam ▶':'Start exam ▶'}</button>${pz?'<button class="btn ghost" id="ex-new">Start a fresh one</button>':''}<a class="btn ghost" href="#exams">Back</a></div></div><div id="qroot"></div>`));
  const run=(resume)=>{const cnt=+(m.querySelector('#ex-n')||{value:n}).value||n;return runExam(m,{id,title:sp.title+(cnt!==n&&!resume?' ('+cnt+' Q)':''),questions:resume?resume.questions:Q.buildExam(id,{count:cnt}),timerSec:0,writeOnly:sp.writeOnly,resume:resume?resume.state:null});};
  const goBtn=m.querySelector('#ex-go');goBtn.onclick=()=>{ST.S.paused&&!pz&&0;run(pz);};
  const nb=m.querySelector('#ex-new');if(nb)nb.onclick=()=>{ST.S.paused=null;ST.save();run(null);};
  // destroy runner on navigation
  P._cleanup=()=>{if(window.__runnerHold){window.__runnerHold.destroy();window.__runnerHold=null;}};
};
P.result=function(ts,review){
  const rec=ST.S.exams.find(e=>String(e.ts)===String(ts));if(!rec){P.notFound('Result not found (it may have been cleared).');return;}
  const d=rec.details;const sp=Q.examById(rec.id)||{};const pass=rec.pct>=80;
  const dif={e:[0,0],m:[0,0],h:[0,0]};d.forEach(x=>{const k=dif[x.diff]||dif.m;k[0]+=x.score;k[1]++;});
  const tt=[...Array(12)].map(()=>[0,0]);d.forEach(x=>{if(x.t>=0&&x.t<12){tt[x.t][0]+=x.score;tt[x.t][1]++;}});
  const cats={};d.filter(x=>!x.correct&&x.cat).forEach(x=>cats[x.cat]=(cats[x.cat]||0)+1);
  const wrong=d.filter(x=>!x.correct);
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Exams','#exams'],[rec.title]])}<div class="card" style="text-align:center"><span class="pill">${esc(rec.title)}</span><div class="score" style="color:${pass?'var(--green)':'var(--orange)'}">${rec.pct}%</div><h2 style="margin:.2em 0">${rec.score} / ${rec.max} marks</h2><p>${pass?'🎉 অভিনন্দন! আপনি পাস করেছেন (৮০%+)।':'আপনি এখনো ৮০%-এ পৌঁছাননি—নিচের ভুলগুলো দেখে আবার চেষ্টা করুন।'}</p><div class="row" style="justify-content:center"><span class="chip">✅ ${d.filter(x=>x.correct).length} correct</span><span class="chip">◐ ${d.filter(x=>x.partial).length} partial</span><span class="chip">❌ ${wrong.length-d.filter(x=>x.partial).length} wrong</span></div>
  <div class="row" style="justify-content:center;margin-top:12px">${Q.examById(rec.id)?`<select id="rs-n" aria-label="Number of questions" style="width:auto">${(rec.id==='final'?[25,50,75,100]:[10,20,30,40,50]).map(v=>`<option value="${v}" ${v===rec.max?'selected':''}>${v} questions</option>`).join('')}</select><button class="btn" id="rs-new">🔀 New exam ▶</button>`:'<a class="btn" href="#exams">Generate another exam</a>'}<a class="btn ghost" href="#exams">All exams</a><button class="btn orange" id="rt-img">⬇ Download this test result (PNG)</button><a class="btn ghost" href="#mistakes">My Mistakes</a></div></div>
  <div class="grid g2" style="margin-top:16px"><div class="card"><h3 style="margin-top:0">Difficulty</h3>${CH.hbars([['Easy','e','#10B981'],['Medium','m','#2563EB'],['Hard','h','#7C3AED']].map(x=>({l:x[0]+` (${dif[x[1]][1]})`,v:dif[x[1]][1]?Math.round(dif[x[1]][0]/dif[x[1]][1]*100):null,c:x[2]})),{label:'Score by difficulty'})}</div>
  <div class="card"><h3 style="margin-top:0">By tense</h3>${CH.hbars(tt.map((x,i)=>({l:T[i].en,v:x[1]?Math.round(x[0]/x[1]*100):null,c:col(T[i].grp)})).filter(x=>x.v!==null),{label:'Score by tense'})}</div></div>
  ${Object.keys(cats).length?`<div class="card" style="margin-top:16px"><h3 style="margin-top:0">Mistake categories in this exam</h3>${Object.entries(cats).map(([c,n])=>`<span class="chip">${esc(E.CAT_BN[c]||c)} · ${n}</span> `).join('')}</div>`:''}
  ${P._mistakeAnalysis(rec)}
  <h2>Question review · প্রশ্ন পর্যালোচনা</h2><div class="row"><button class="btn sm ghost" id="rv-all">All</button><button class="btn sm ghost" id="rv-wrong">Only mistakes</button></div><div id="rv">${d.map((x,i)=>reviewItem(x,i)).join('')}</div>`));
  const f=(w)=>m.querySelectorAll('#rv .rv').forEach(el=>el.style.display=(w&&el.dataset.ok==='1')?'none':'');
  m.querySelectorAll('[data-sim]').forEach(b=>b.onclick=()=>{const x=d[+b.dataset.sim];try{P.launch('Similar question',[Q.gen(x.type,x.t>=0?x.t:0)],{src:'similar',back:'#result-'+rec.ts});}catch(e){toast('Could not build a similar question');}});
  const rn=m.querySelector('#rs-new');if(rn)rn.onclick=()=>P.runStandard(rec.id,+m.querySelector('#rs-n').value);
  m.querySelector('#rt-img').onclick=async()=>{const b=m.querySelector('#rt-img');b.disabled=true;await P.saveResultImage(rec);b.disabled=false;};
  const rm=m.querySelector('#rt-mine');if(rm)rm.onclick=()=>{const qs=[];d.filter(x=>!x.correct).slice(0,20).forEach(x=>{try{qs.push(Q.gen(x.type,x.t>=0?x.t:0));}catch(e){}});if(!qs.length){toast('Nothing to retake');return;}P.launch('Retake: my mistakes',qs,{src:'retake',back:'#result-'+rec.ts});};
  m.querySelector('#rv-all').onclick=()=>f(false);m.querySelector('#rv-wrong').onclick=()=>f(true);if(wrong.length)f(true);
};
function reviewItem(x,i){const ok=x.correct;const tip=x.tip&&ST.lessonById(x.tip.lesson);
  return `<div class="card rv" data-ok="${ok?1:0}" style="margin:10px 0;border-left:6px solid ${ok?'var(--green)':x.partial?'var(--orange)':'var(--red)'}"><div class="row"><b>Q${i+1}</b><span class="chip">${esc(Q.TYPE_LABEL[x.type]||x.type)}</span>${x.t>=0&&T[x.t]?`<span class="chip">${esc(T[x.t].en)}</span>`:''}<span class="chip">${x.diff==='e'?'Easy':x.diff==='h'?'Hard':'Medium'}</span><span class="sp"></span><b>${Math.round(x.score*100)/100} / 1</b></div>
  <div class="en" style="margin:8px 0"><b>${esc(x.prompt)}</b>${x.stem?`<br>${esc(x.stem)}`:''}</div>
  <dl class="rvdl"><dt>Your Answer</dt><dd class="en">${esc(x.yours)}</dd><dt>Correct Answer</dt><dd class="en"><b>${esc(x.answer)}</b></dd><dt>Result</dt><dd>${ok?'✅ Correct':x.partial?'🟡 Partly correct':'❌ '+esc(x.result||'Incorrect')}</dd>
  ${x.bn?`<dt>বাংলা অর্থ</dt><dd>${esc(x.bn)}</dd>`:''}${ok?UI.whyHtml(x.blocks,x.why,'কেন সঠিক?'):(x.why?`<dt>কেন ভুল হয়েছে?</dt><dd class="why-dd"><div class="why-wrong">${esc(x.blocks?UI.wrongNote(x.why,x.catBn):x.why)}</div></dd>`+UI.whyHtml(x.blocks,'','নিয়ম অনুযায়ী ব্যাখ্যা'):'')}
  ${!ok&&x.rule?`<dt>Grammar Rule</dt><dd class="en"><b>${esc(x.rule)}</b></dd>`:''}${!ok&&x.remember&&x.remember.length?`<dt>Remember</dt><dd class="en">${x.remember.map(esc).join('<br>')}</dd>`:''}
  ${!ok&&x.catBn?`<dt>Mistake Category</dt><dd>${esc(x.catBn)}</dd>`:''}${!ok&&tip?`<dt>Improvement Tip</dt><dd>Revise <a href="#lesson-${tip.id}">${esc(tip.title)}</a>${T[x.tip.tense]?` · <a href="#lesson-t${x.tip.tense}">${esc(T[x.tip.tense].en)}</a>`:''}</dd>`:''}</dl>
  ${ok?'':`<button class="btn sm purple" data-sim="${i}" style="margin-top:8px">Try a similar question ➜</button>`}</div>`;}

P._wireImg=function(m){m.querySelectorAll('[data-img]').forEach(b=>b.onclick=async()=>{const rec=ST.S.exams.find(e=>String(e.ts)===b.dataset.img);if(!rec)return;b.disabled=true;await P.saveResultImage(rec);b.disabled=false;});};
const loadImg=(src)=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
async function drawWho(x,W,y,pr,FF,dark){const img=await loadImg(pr.photo);const cx=W-90,cy=y;x.save();x.beginPath();x.arc(cx,cy,46,0,Math.PI*2);x.closePath();x.fillStyle='#F59E0B';x.fill();x.clip();
  if(img)x.drawImage(img,cx-46,cy-46,92,92);else{x.fillStyle='#3b2600';x.font=`800 44px ${FF}`;x.textAlign='center';x.fillText(((pr.name||'L')[0]).toUpperCase(),cx,cy+15);x.textAlign='left';}x.restore();
  x.strokeStyle='#FBBF24';x.lineWidth=4;x.beginPath();x.arc(cx,cy,46,0,Math.PI*2);x.stroke();
  x.textAlign='right';x.fillStyle='#fff';x.font=`800 26px ${FF}`;x.fillText(String(pr.name||'Learner').slice(0,22),cx-62,cy-2);x.font=`500 16px ${FF}`;x.fillStyle='#e6f2ef';x.fillText('Learner',cx-62,cy+22);x.textAlign='left';}
P.examImage=async function(rec){
  try{await Promise.race([Promise.all([document.fonts.load("700 24px 'Hind Siliguri'"),document.fonts.load("700 24px 'Inter'")]),new Promise(r=>setTimeout(r,1500))]);}catch(e){}
  const S=ST.S,pr=S.profile||{name:'Learner'};const d=rec.details;const FF="'Hind Siliguri','Inter',system-ui,sans-serif";
  const tt=[...Array(12)].map(()=>[0,0]);d.forEach(x=>{if(x.t>=0&&x.t<12){tt[x.t][0]+=x.score;tt[x.t][1]++;}});const tr=tt.map((x,i)=>({i,n:x[1],p:x[1]?Math.round(x[0]/x[1]*100):null})).filter(x=>x.n);
  const cats={};d.filter(x=>!x.correct&&x.cat).forEach(x=>cats[x.cat]=(cats[x.cat]||0)+1);const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const W=1080,H=Math.max(1250,820+tr.length*46+cl.length*44+120);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#EDF3F1';x.fillRect(0,0,W,H);
  let g=x.createLinearGradient(0,0,W,260);g.addColorStop(0,'#0B4744');g.addColorStop(1,'#14867C');x.fillStyle=g;x.fillRect(0,0,W,260);
  x.fillStyle='#F59E0B';x.beginPath();x.roundRect(40,36,64,64,18);x.fill();x.fillStyle='#3b2600';x.font=`800 30px ${FF}`;x.textAlign='center';x.fillText('12',72,80);
  x.textAlign='left';x.fillStyle='#fff';x.font=`800 34px ${FF}`;x.fillText('12 Tenses Masterclass',124,64);x.font=`500 20px ${FF}`;x.fillStyle='#cfe6e3';x.fillText('Test Result Card',124,94);
  await drawWho(x,W,66,pr,FF);x.fillStyle='#fff';x.font=`800 44px ${FF}`;x.fillText(rec.title.slice(0,34),40,180);x.font=`500 22px ${FF}`;x.fillStyle='#cfe6e3';x.fillText(pr.name+'  ·  '+new Date(rec.ts).toLocaleDateString(),40,222);
  const pass=rec.pct>=80;x.fillStyle='#fff';x.beginPath();x.roundRect(40,290,1000,230,26);x.fill();
  x.strokeStyle='#E7F0ED';x.lineWidth=22;x.beginPath();x.arc(190,405,78,0,Math.PI*2);x.stroke();x.strokeStyle=pass?'#10B981':'#F59E0B';x.lineCap='round';x.beginPath();x.arc(190,405,78,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,rec.pct/100));x.stroke();
  x.fillStyle='#12292B';x.textAlign='center';x.font=`800 44px ${FF}`;x.fillText(rec.pct+'%',190,420);x.textAlign='left';
  const stat=(lx,ly,v,l,col)=>{x.fillStyle=col;x.font=`800 54px ${FF}`;x.fillText(String(v),lx,ly);x.fillStyle='#52696B';x.font=`500 22px ${FF}`;x.fillText(l,lx,ly+34);};
  stat(330,400,d.filter(z=>z.correct).length,'Correct','#10B981');stat(520,400,d.filter(z=>z.partial).length,'Partial','#F59E0B');stat(700,400,d.filter(z=>!z.correct&&!z.partial).length,'Wrong','#E5484D');stat(860,400,rec.score+'/'+rec.max,'Marks','#0F766E');
  x.fillStyle=pass?'#10B981':'#F59E0B';x.beginPath();x.roundRect(330,462,420,38,19);x.fill();x.fillStyle='#fff';x.font=`700 20px ${FF}`;x.fillText(pass?'PASSED (80%+)':'NEEDS PRACTICE · 80% to pass',350,488);
  let y=570;x.fillStyle='#12292B';x.font=`800 30px ${FF}`;x.fillText('Performance by tense',40,y);y+=24;
  tr.forEach(r=>{y+=46;x.fillStyle='#12292B';x.font=`600 20px ${FF}`;x.fillText(T[r.i].en,40,y);x.fillStyle='#DAE5E2';x.beginPath();x.roundRect(330,y-20,600,22,11);x.fill();const col=T[r.i].grp==='present'?'#2563EB':T[r.i].grp==='past'?'#F59E0B':'#10B981';x.fillStyle=col;x.beginPath();x.roundRect(330,y-20,Math.max(14,6*r.p),22,11);x.fill();x.fillStyle='#12292B';x.fillText(r.p+'%',945,y);});
  y+=60;x.fillStyle='#12292B';x.font=`800 30px ${FF}`;x.fillText('Mistake analysis',40,y);
  if(!cl.length){y+=46;x.fillStyle='#10B981';x.font=`600 22px ${FF}`;x.fillText('No mistakes in this test — excellent!',40,y);}
  cl.forEach(([k,n])=>{y+=44;x.fillStyle='#12292B';x.font=`600 20px ${FF}`;x.fillText((E.CAT[k]||k).slice(0,34),40,y);x.fillStyle='#DAE5E2';x.beginPath();x.roundRect(430,y-20,500,22,11);x.fill();x.fillStyle='#F59E0B';x.beginPath();x.roundRect(430,y-20,Math.max(14,500*n/Math.max(...cl.map(z=>z[1]))),22,11);x.fill();x.fillStyle='#12292B';x.fillText(String(n),945,y);});
  x.fillStyle='#0F4C49';x.fillRect(0,H-70,W,70);x.fillStyle='#fff';x.font=`500 20px ${FF}`;x.fillText('12 Tenses Masterclass  ·  Produced by MD TANVIR HOSSAIN',40,H-28);
  return c;};
P._mistakeAnalysis=function(rec){
  const d=rec.details;const wrong=d.filter(x=>!x.correct);if(!wrong.length)return `<div class="card" style="margin-top:16px"><h3 style="margin-top:0">🔍 Mistake Analysis</h3><p>🎉 এই টেস্টে কোনো ভুল নেই—দারুণ! আরও কঠিন পরীক্ষা দিয়ে নিজেকে চ্যালেঞ্জ করুন।</p></div>`;
  const cats={};wrong.forEach(x=>{const k=x.cat||'tense';(cats[k]=cats[k]||[]).push(x);});const list=Object.entries(cats).sort((a,b)=>b[1].length-a[1].length);
  const byT={};wrong.forEach(x=>{if(x.t>=0)byT[x.t]=(byT[x.t]||0)+1;});const wt=Object.entries(byT).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="card" style="margin-top:16px"><h3 style="margin-top:0">🔍 Mistake Analysis · ভুলের বিশ্লেষণ</h3><p>মোট ভুল/আংশিক: <b>${wrong.length}</b> / ${d.length}${wt?` · সবচেয়ে বেশি ভুল: <b>${esc(T[wt[0]].en)}</b> (${wt[1]}টি)`:''}</p>
  ${list.map(([k,arr])=>{const l=ST.lessonById(E.CAT_LESSON[k]||'comparison');const pct=Math.round(arr.length/wrong.length*100);return `<div class="mistrow"><div class="row"><b>${esc(E.CAT_BN[k]||k)}</b><span class="chip">${arr.length}টি · ${pct}%</span><span class="sp"></span>${l?`<a class="btn sm ghost" href="#lesson-${l.id}">📖 ${esc(l.title)}</a>`:''}</div><div class="progress" style="margin:6px 0"><i style="width:${pct}%"></i></div>${arr.slice(0,3).map(x=>`<div class="small"><span class="tag bad">✗</span> <span class="en">${esc(x.yours)}</span> → <span class="tag good">✓</span> <span class="en"><b>${esc(x.answer)}</b></span></div>`).join('')}</div>`;}).join('')}
  <div class="row" style="margin-top:10px"><button class="btn orange" id="rt-mine">Retake only my mistakes (${Math.min(wrong.length,20)}) ▶</button></div></div>`;};
P.review=P.result;
/* ---------- Sentence Lab ---------- */
const LAB=[{n:1,title:'Simple Present basics',bn:'সাধারণ বর্তমান — ইতিবাচক',t:[0],pol:['a']},{n:2,title:'Negative & question',bn:'নেতিবাচক ও প্রশ্ন',t:[0,1],pol:['n','q']},{n:3,title:'Past sentences',bn:'অতীত কালের বাক্য',t:[4,5],pol:['a','n','q']},{n:4,title:'Future sentences',bn:'ভবিষ্যৎ কালের বাক্য',t:[8,9],pol:['a','n','q']},{n:5,title:'Perfect tenses',bn:'Perfect Tense',t:[2,6,10],pol:['a','n','q']},{n:6,title:'Perfect Continuous & long sentences',bn:'দীর্ঘ বাক্য (বাংলা → ইংরেজি)',manual:6},{n:7,title:'Mixed — all 12 tenses',bn:'মিশ্র — সব Tense',manual:7}];
function labQ(L){ // generated via b2e + polarity-specific Bangla where available
  if(L.manual){return E.shuffle(G.TM_LAB_MANUAL[L.manual]).slice(0,10).map(x=>({bn:x[0],acc:[x[1],...(x[3]||[])],t:x[2]}));}
  const out=[];let guard=0;while(out.length<10&&guard++<200){const t=E.pick(L.t);const ex=E.pick(D.EX[t].filter(e=>e.bn));const pol=E.pick(L.pol);const bn=pol==='a'?ex.bn:pol==='n'?ex.bnN:ex.bnQ;if(!bn)continue;const r=E.make(t,pol,ex.s,ex.v,ex.o,ex.tail);if(out.some(o=>o.bn===bn))continue;out.push({bn,acc:Q.acceptedFor(r),t,pol});}
  return out;}
P.lab=function(){
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Practice','#practice'],['Sentence Lab']])}<h1>Sentence Making Lab</h1><p class="muted">বাংলা বাক্য দেখো, নিজে ইংরেজি বাক্য লেখো। তোমার বাক্য Tense, Helping Verb, Verb Form ও বানান—সবকিছু যাচাই হবে।</p><div class="grid g3">${LAB.map(L=>`<button class="card" data-lv="${L.n}" style="text-align:left;cursor:pointer"><span class="pill">Level ${L.n}</span><h3 style="margin:.4em 0 0">${esc(L.title)}</h3><div class="muted small">${esc(L.bn)}</div></button>`).join('')}<button class="card g-found" data-lv="free" style="text-align:left;cursor:pointer"><span class="pill">Free writing</span><h3 style="margin:.4em 0 0">Write anything</h3><div class="muted small">নিজের বাক্য লেখো, Tense বেছে নাও</div></button></div>`));
  m.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{b.dataset.lv==='free'?labFree():labLevel(LAB.find(x=>x.n==b.dataset.lv));});
};
function labLevel(L){
  const qs=labQ(L);let i=0,sc=0;const details=[];const m=P.setPage(html(`${crumbs([['Home','#home'],['Sentence Lab','#lab'],['Level '+L.n]])}<h2 style="margin-top:0">Level ${L.n}: ${esc(L.title)}</h2><div id="lab"></div>`));const root=m.querySelector('#lab');
  const show=()=>{if(i>=qs.length){const pct=Math.round(sc/qs.length*100);root.innerHTML=`<div class="card" style="text-align:center"><div class="score">${pct}%</div><p>${sc.toFixed(1)} / ${qs.length}</p><div class="row" style="justify-content:center"><button class="btn" id="again">New set</button><button class="btn ghost" id="limg">⬇ Result image</button><a class="btn ghost" href="#lab">Levels</a></div></div>`;root.querySelector('#again').onclick=()=>labLevel(L);root.querySelector('#limg').onclick=()=>P.saveResultImage({id:'lab',title:'Sentence Lab Level '+L.n,ts:Date.now(),score:Math.round(sc*100)/100,max:qs.length,pct,details});ST.flush();P.refreshChrome();return;}
    const q=qs[i];root.innerHTML=`<div class="card"><div class="row"><span class="chip">${i+1} / ${qs.length}</span><span class="sp"></span></div><div class="qprompt">Translate into English (ইংরেজিতে অনুবাদ করো)</div><div style="font-size:1.35rem;font-weight:600;margin:8px 0">${esc(q.bn)}</div>${q.t!=null?`<div class="muted small">Hint: ${esc(T[q.t].en)} · <span class="en">${esc(FM[q.t].a)}</span></div>`:''}<textarea id="ans" aria-label="Your English sentence" placeholder="Write your sentence…"></textarea><div class="row" style="margin-top:8px"><button class="btn" id="chk">Check</button><button class="btn ghost" id="skp">Skip</button></div><div id="fb"></div></div>`;
    const ta=root.querySelector('#ans');ta.focus();
    const check=()=>{const v=ta.value.trim();if(!v){toast('Write a sentence first');return;}const c=E.checkSentence(v,q.acc,q.t);const fb=root.querySelector('#fb');
      ST.record({t:q.t,type:'b2e',prompt:q.bn},{score:c.score,correct:c.correct,cat:c.correct?null:(c.issues[0]&&c.issues[0].cat)||'tense',yours:v,answer:q.acc[0],bn:q.bn,why:c.issues.map(x=>x.bn).join(' ')},'lab','Sentence Lab · Level '+L.n);sc+=c.score;details.push({type:'b2e',t:q.t==null?-1:q.t,diff:'m',prompt:q.bn,stem:'',yours:v,answer:q.acc[0],score:c.score,correct:c.correct,partial:!!c.partial,cat:c.correct?'':((c.issues[0]&&c.issues[0].cat)||'tense')});
      fb.innerHTML=`<div class="fb ${c.correct?'ok':c.partial?'part':'bad'}"><b>${c.correct?'✅ Correct! '+E.pick(['Excellent!','Perfect!','Well done!']):c.partial?'◐ Partly correct':'❌ Not correct'}</b>${c.correct?'':`<div><b>Your answer:</b> <span class="en">${esc(v)}</span></div><div><b>Correct answer:</b> <span class="en">${esc(q.acc[0])}</span></div>${c.issues.length?`<div><b>কেন ভুল?</b> ${c.issues.map(x=>esc(x.bn)).join('<br>')}</div><div><b>Rule:</b> <span class="en">${esc(c.issues[0].rule||FM[q.t].a)}</span></div>`:''}`}${c.spelling?`<div class="small">Spelling: ${esc(JSON.stringify(c.spelling))}</div>`:''}</div><button class="btn" id="nx" style="margin-top:8px">${i<qs.length-1?'Next →':'Finish'}</button>`;
      root.querySelector('#chk').disabled=true;ta.disabled=true;root.querySelector('#skp').remove();root.querySelector('#nx').onclick=()=>{i++;show();};root.querySelector('#nx').focus();};
    root.querySelector('#chk').onclick=check;root.querySelector('#skp').onclick=()=>{i++;show();};};
  show();
}
function labFree(){
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Sentence Lab','#lab'],['Free writing']])}<h2 style="margin-top:0">Free writing area</h2><p class="muted">যেকোনো ইংরেজি বাক্য লেখো, কোন Tense-এ লিখতে চেয়েছিলে তা বেছে নাও।</p><div class="card"><label for="ft"><b>Intended tense</b></label><select id="ft">${T.map((t,i)=>`<option value="${i}">${esc(t.en)} (${esc(t.bn)})</option>`).join('')}</select><label for="fs" style="display:block;margin-top:10px"><b>Your sentence</b></label><textarea id="fs" placeholder="e.g. She has been working here for two years."></textarea><button class="btn" id="fc" style="margin-top:8px">Analyse ▶</button><div id="fo"></div></div>`));
  m.querySelector('#fc').onclick=()=>{const v=m.querySelector('#fs').value.trim();const t=+m.querySelector('#ft').value;if(!v){toast('Write a sentence first');return;}
    const d=E.detect(v);const iss=P.quickIssues(v,d>=0?d:t);const ok=d===t&&!iss.length;
    m.querySelector('#fo').innerHTML=`<div class="fb ${ok?'ok':'bad'}" style="margin-top:12px"><div><b>Detected tense:</b> ${d>=0&&T[d]?esc(T[d].en):'Could not detect'}</div><div><b>You intended:</b> ${esc(T[t].en)}</div>${d===t?`<div>✅ Tense matches. <span class="en">${esc(FM[t].a)}</span></div>`:`<div>⚠ Tense does not match the one you chose. <span class="en">${esc(FM[t].a)}</span></div>`}${iss.length?`<ul>${iss.map(x=>`<li>${esc(x.bn)}</li>`).join('')}</ul>`:''}<div class="muted small">এটি নিয়মভিত্তিক পরীক্ষা (rule-based)—সব সম্ভাব্য বাক্য ধরতে পারে না; সন্দেহ হলে পাঠটি আবার দেখুন।</div></div>`;
    ST.record({t,type:'writeown',prompt:'free'},{score:ok?1:0,correct:ok,cat:ok?null:'tense',yours:v,answer:'',why:''},'lab','Sentence Lab · Free writing');P.refreshChrome();};
}
/* ---------- My Mistakes (category > chapter > item) ---------- */
const CAT_COL={tense:'#2563EB',aux:'#F59E0B',verbform:'#10B981',agree:'#7C3AED',missaux:'#EA580C',order:'#DB2777',neg:'#DC2626',qform:'#0891B2',sincefor:'#4F46E5',trans:'#0F766E',spell:'#64748B'};
function mistakeGroups(list){const byCh={};list.forEach(m=>{const ch=ST.mistakeChapter(m);((byCh[ch]=byCh[ch]||{})[m.cat]=byCh[ch][m.cat]||[]).push(m);});
  return Object.entries(byCh).map(([ch,cats])=>({ch,l:ST.lessonById(ch),cats,n:Object.values(cats).reduce((a,b)=>a+b.length,0)})).sort((a,b)=>b.n-a.n);}
const short=(t,n)=>{t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t;};
P.mistakes=function(){
  const S=ST.S;if(P._mc==null)P._mc='all';if(P._mh==null)P._mh=false;
  const all=S.mistakes;const open=all.filter(x=>!x.fixed);const fixedN=all.length-open.length;
  const cats={};(P._mh?all:open).forEach(x=>cats[x.cat]=(cats[x.cat]||0)+1);const top=Object.entries(cats).sort((a,b)=>b[1]-a[1])[0];
  const chs=new Set(open.map(x=>ST.mistakeChapter(x)));
  const m=P.setPage(html(`${crumbs([['Home','#home'],['My Mistakes']])}<h1>My Mistakes · আমার ভুলগুলো</h1><p class="muted">যেখানেই ভুল হোক—অনুশীলন, পরীক্ষা বা Sentence Lab—এখানে জমা থাকে। আগে ধরন (Category) বাছুন, তারপর দেখুন কোন Chapter-এ কোন ভুল হয়েছে।</p>
  <div class="grid g4"><div class="stat"><b>${open.length}</b><span>Open mistakes</span></div><div class="stat"><b>${fixedN}</b><span>Fixed (history)</span></div><div class="stat"><b>${chs.size}</b><span>Chapters affected</span></div><div class="stat"><b style="font-size:1.15rem">${top?esc(E.CAT[top[0]]||top[0]):'—'}</b><span>Most common type</span></div></div>
  <h2>1 · Category বাছুন</h2><div class="cat-chips" id="mcats"></div>
  <div class="row" style="margin:12px 0"><button class="btn orange" id="rt-all">Retake these mistakes ▶</button><button class="btn" id="m-img">⬇ Download image</button><button class="btn ghost" id="m-csv">⬇ CSV</button><label class="chip" style="cursor:pointer"><input type="checkbox" id="m-hist" ${P._mh?'checked':''}> Show fixed history</label><button class="btn ghost sm" id="mclear">Clear fixed</button></div>
  <h2>2 · Chapter অনুযায়ী ভুল</h2><div id="ml"></div>`));
  const filtered=()=>all.filter(x=>(P._mh||!x.fixed)&&(P._mc==='all'||x.cat===P._mc));
  const drawCats=()=>{const base=(P._mh?all:open);m.querySelector('#mcats').innerHTML=`<button class="cchip ${P._mc==='all'?'on':''}" data-c="all">All <b>${base.length}</b></button>`+Object.keys(E.CAT).map(c=>`<button class="cchip ${P._mc===c?'on':''}" data-c="${c}" style="--c:${CAT_COL[c]||'#0F766E'}">${esc(E.CAT[c])} <b>${cats[c]||0}</b></button>`).join('');
    m.querySelectorAll('.cchip').forEach(b=>b.onclick=()=>{P._mc=b.dataset.c;drawCats();draw();});};
  const draw=()=>{const L=filtered();const box=m.querySelector('#ml');
    if(!L.length){box.innerHTML=`<div class="card empty"><div class="big">${open.length?'🔎':'🎉'}</div><p>${open.length?'এই ধরনে কোনো ভুল নেই।':'কোনো খোলা ভুল নেই—দারুণ! অনুশীলন চালিয়ে যান।'}</p></div>`;return;}
    box.innerHTML=mistakeGroups(L).map((g,gi)=>{const lt=g.l;return `<details class="mch" ${gi<1?'open':''}><summary><span class="num">${lt?(lt.kind==='tense'?'T'+(lt.t+1):'Ch '+lt.n):'?'}</span><span class="ltxt"><b>${esc(lt?lt.title:g.ch)}</b><br><span class="muted small">${Object.entries(g.cats).map(([c,a])=>esc(E.CAT[c]||c)+' '+a.length).join(' · ')}</span></span><span class="chip">${g.n} ভুল</span></summary>
      ${Object.entries(g.cats).sort((a,b)=>b[1].length-a[1].length).map(([c,arr])=>`<div class="mcat" style="--c:${CAT_COL[c]||'#0F766E'}"><div class="mcat-h"><b>${esc(E.CAT_BN[c]||c)}</b><span class="muted small">${esc(E.CAT[c]||'')}</span><span class="chip">${arr.length}</span></div>${arr.slice().reverse().slice(0,25).map(x=>`<div class="mitem${x.fixed?' isfix':''}"><div class="en mq">${esc(short(x.stem||x.prompt,110))}</div><div><span class="tag bad">✗</span> <span class="en">${esc(short(x.yours,120))}</span></div><div><span class="tag good">✓</span> <span class="en"><b>${esc(short(x.answer,120))}</b></span></div>${x.why?`<details><summary>কেন ভুল?</summary><div class="small">${esc(x.why)}</div>${x.rule?`<div class="small en"><b>Rule:</b> ${esc(x.rule)}</div>`:''}</details>`:''}<div class="muted small">📍 ${esc(x.where||'Practice')} · ${new Date(x.ts).toLocaleDateString()}${x.fixed?' · ✅ fixed':''}</div></div>`).join('')}${arr.length>25?`<div class="muted small">+${arr.length-25} আরও…</div>`:''}</div>`).join('')}
      <div class="row" style="margin-top:8px">${lt?`<a class="btn sm ghost" href="#lesson-${lt.id}">📖 Review this chapter</a>`:''}</div></details>`;}).join('');};
  drawCats();draw();
  m.querySelector('#m-hist').onchange=(e)=>{P._mh=e.target.checked;P.mistakes();};
  m.querySelector('#mclear').onclick=()=>{ST.S.mistakes=ST.S.mistakes.filter(x=>!x.fixed);ST.save();toast('Cleared fixed mistakes');P.mistakes();};
  m.querySelector('#rt-all').onclick=()=>{const src=filtered().filter(x=>!x.fixed).slice(-20);const qs=[];src.forEach(x=>{try{const q=Q.gen(x.type,x.t>=0?x.t:0);q.fromMistake=x.id;qs.push(q);}catch(e){}});if(!qs.length){toast('Nothing to retake');return;}P.launch('Mistake retake',qs,{src:'retake',back:'#mistakes',again:()=>P.mistakes()});};
  m.querySelector('#m-img').onclick=async()=>{const b=m.querySelector('#m-img');const L=filtered();if(!L.length){toast('No mistakes to export');return;}b.disabled=true;try{toast('Creating image…');const c=await P.mistakesImage(L,P._mc==='all'?'All categories':(E.CAT[P._mc]||P._mc));await P.download(who()+'-my-mistakes-'+(P._mc||'all')+'.png',await toPng(c));}catch(e){toast('Could not create the image.');}b.disabled=false;};
  m.querySelector('#m-csv').onclick=()=>{const L=filtered();if(!L.length){toast('No mistakes to export');return;}const rows=[['Chapter','Category','Question','Your answer','Correct answer','Where','Date','Fixed'],...L.map(x=>{const l=ST.lessonById(ST.mistakeChapter(x));return [l?l.title:'',E.CAT[x.cat]||x.cat,x.stem||x.prompt,x.yours,x.answer,x.where||'',new Date(x.ts).toISOString().slice(0,10),x.fixed?'yes':'no'];})];P.download(who()+'-my-mistakes.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));};
};
P.mistakesImage=async function(list,label){
  try{await Promise.race([Promise.all([document.fonts.load("700 24px 'Hind Siliguri'"),document.fonts.load("700 24px 'Inter'")]),new Promise(r=>setTimeout(r,1500))]);}catch(e){}
  const FF="'Hind Siliguri','Inter',system-ui,sans-serif";const pr=ST.S.profile||{name:'Learner'};const groups=mistakeGroups(list);const SHOW=groups.slice(0,10);const W=1080;
  const PER=4;let H=300;SHOW.forEach(g=>{H+=64;Object.values(g.cats).forEach(arr=>{H+=46+Math.min(PER,arr.length)*40+(arr.length>PER?32:0);});H+=18;});if(groups.length>SHOW.length)H+=50;H+=90;
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#EDF3F1';x.fillRect(0,0,W,H);let g=x.createLinearGradient(0,0,W,240);g.addColorStop(0,'#B91C1C');g.addColorStop(1,'#F59E0B');x.fillStyle=g;x.fillRect(0,0,W,240);
  x.fillStyle='#fff';x.beginPath();x.roundRect(40,34,64,64,18);x.fill();x.fillStyle='#B91C1C';x.font=`800 30px ${FF}`;x.textAlign='center';x.fillText('12',72,78);x.textAlign='left';
  x.fillStyle='#fff';x.font=`800 34px ${FF}`;x.fillText('12 Tenses Masterclass',124,62);x.font=`500 20px ${FF}`;x.fillText('My Mistakes Report · '+label,124,92);
  await drawWho(x,W,66,pr,FF);x.font=`800 46px ${FF}`;x.fillText(list.length+' mistakes in '+groups.length+' chapter'+(groups.length>1?'s':''),40,176);x.font=`500 22px ${FF}`;x.fillText(pr.name+'  ·  '+new Date().toLocaleDateString(),40,214);
  let y=270;
  const fit=(t,w)=>{t=String(t);while(x.measureText(t).width>w&&t.length>4)t=t.slice(0,-2);return t;};
  SHOW.forEach(gr=>{const lt=gr.l;x.fillStyle='#0F4C49';x.beginPath();x.roundRect(40,y,1000,52,16);x.fill();x.fillStyle='#fff';x.font=`800 24px ${FF}`;x.fillText(fit((lt?(lt.kind==='tense'?'Tense '+(lt.t+1)+' · ':'Ch '+lt.n+' · ')+lt.title:gr.ch),780),58,y+34);x.fillStyle='#F59E0B';x.beginPath();x.roundRect(900,y+9,124,34,17);x.fill();x.fillStyle='#2b1c00';x.font=`800 20px ${FF}`;x.textAlign='center';x.fillText(gr.n+' mistakes',962,y+33);x.textAlign='left';y+=64;
    Object.entries(gr.cats).sort((a,b)=>b[1].length-a[1].length).forEach(([cat,arr])=>{const col=CAT_COL[cat]||'#0F766E';x.fillStyle=col;x.beginPath();x.roundRect(40,y,10,34,5);x.fill();x.fillStyle='#12292B';x.font=`700 22px ${FF}`;x.fillText((E.CAT[cat]||cat)+'  ('+arr.length+')',64,y+26);y+=46;
      arr.slice(0,PER).forEach(m=>{x.font=`500 20px ${FF}`;x.fillStyle='#E5484D';x.fillText('✗',64,y+22);x.fillStyle='#12292B';x.fillText(fit(m.yours,380),90,y+22);x.fillStyle='#10B981';x.fillText('✓',500,y+22);x.fillStyle='#0B4744';x.font=`700 20px ${FF}`;x.fillText(fit(m.answer,500),526,y+22);y+=40;});
      if(arr.length>PER){x.fillStyle='#52696B';x.font=`500 18px ${FF}`;x.fillText('+'+(arr.length-PER)+' more…',64,y+18);y+=32;}});y+=18;});
  if(groups.length>SHOW.length){x.fillStyle='#52696B';x.font=`600 22px ${FF}`;x.fillText('+ '+(groups.length-SHOW.length)+' more chapters',40,y+24);}
  x.fillStyle='#0F4C49';x.fillRect(0,H-70,W,70);x.fillStyle='#fff';x.font=`500 20px ${FF}`;x.fillText('12 Tenses Masterclass  ·  Produced by MD TANVIR HOSSAIN',40,H-28);
  return c;};
/* ---------- Download Center (top-bar ⬇) ---------- */
P.downloadCenter=function(){
  const S=ST.S,st=ST.stats();const last=S.exams[S.exams.length-1];const nm=((S.profile&&S.profile.name)||'learner');const open=S.mistakes.filter(x=>!x.fixed);
  const items=[
    ['📊','Full progress report (image)','আপনার সম্পূর্ণ অগ্রগতি—PNG',true,async()=>{const c=await CH.reportCard();await P.download(slug(nm)+'-12-tenses-progress.png',await toPng(c));}],
    ['📄','Detailed report (PDF)','পরীক্ষার ইতিহাস, Tense-wise ফলাফল, সুপারিশ',true,async()=>{await P.download(slug(nm)+'-12-tenses-report.pdf',await CH.reportPdf());}],
    ['🧾','Latest test result (image)',last?esc(last.title)+' · '+last.pct+'%':'এখনো কোনো টেস্ট দেওয়া হয়নি',!!last,async()=>{await P.saveResultImage(last);}],
    ['🛠','My mistakes by chapter (image)',open.length?open.length+'টি খোলা ভুল—Chapter ও Category অনুযায়ী':'কোনো খোলা ভুল নেই',open.length>0,async()=>{const c=await P.mistakesImage(open,'All categories');await P.download(who()+'-my-mistakes-by-chapter.png',await toPng(c));}],
    ['🏆','Achievement card',st.courseDone?'কোর্স সম্পন্ন—আপনার কার্ড':'সব ২৬ অধ্যায় + Grand Final ≥ ৮০% হলে আনলক হয়',st.courseDone,async()=>{const c=await CH.achievementCard();await P.download(slug(nm)+'-12-tenses-achievement.png',await toPng(c));}],
    ['🗓','Study routine (image)',S.routine?'এই সপ্তাহের রুটিন—PNG':'আগে Study Planner-এ রুটিন বানান',!!S.routine,async()=>{await P.routineImage(0);}],
    ['📅','Study routine calendar (.ics)',S.routine?'Google/Phone Calendar-এ যোগ করুন':'আগে Study Planner-এ রুটিন বানান',!!S.routine,async()=>{await P.routineIcs();}],
    ['🔤','Verb forms list (CSV)','V1 · V1+s · V2 · V3 · V-ing',true,async()=>{const vs=Object.values(E.V);const rows=[['V1','V1+s/es','V2','V3','V-ing','Bangla'],...vs.map(v=>[v.v1,v.s,v.v2,v.v3,v.ing,v.bn])];await P.download('verb-forms.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));}],
    ['📋','12 tenses cheat sheet (CSV)','সূত্র, signal words, উদাহরণ',true,async()=>{const rows=[['#','Tense','Bangla','Positive','Negative','Question','Signals'],...T.map((t,i)=>[i+1,t.en,t.bn,FM[i].a,FM[i].n,FM[i].q,D.TM[i].signals.slice(0,5).map(s=>s[0]).join('; ')])];await P.download('tenses-cheat-sheet.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));}],
    ['🗂','Exam history (CSV)',S.exams.length+'টি টেস্ট',S.exams.length>0,async()=>{const rows=[['Exam','Date','Score','Max','Percent'],...S.exams.map(e=>[e.title,new Date(e.ts).toISOString(),e.score,e.max,e.pct])];await P.download('exam-history.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));}]];
  const mo=modal(`<h3 style="margin-top:0">⬇ Download Center</h3><p class="muted small" style="margin-top:0">ফোন বা কম্পিউটার—যেকোনো ব্রাউজারে কাজ করে। সরাসরি সেভ না হলে প্রিভিউ থেকে Download / Share বেছে নিন।</p><div class="dlist">${items.map((it,i)=>`<button class="dl-item" data-i="${i}" ${it[3]?'':'disabled'}><span class="ic">${it[0]}</span><span><b>${it[1]}</b><br><span class="muted small">${it[2]}</span></span></button>`).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" id="dl-close">Close</button></div>`);
  mo.el.querySelector('#dl-close').onclick=mo.close;
  mo.el.querySelectorAll('.dl-item').forEach(b=>b.onclick=async()=>{const it=items[+b.dataset.i];b.disabled=true;mo.close();try{toast('Preparing…');await it[4]();}catch(e){toast('Could not create the file.');}});
};
/* ---------- Revision & common mistakes library ---------- */
P.revision=function(){
  const rec=ST.recommend();
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Revision']])}<h1>Revision Center</h1>
  <div class="card"><h3 style="margin-top:0">আপনার জন্য সুপারিশ</h3>${rec.length?rec.map(r=>{const l=ST.lessonById(r.lesson);return `<div class="lrow"><span>📖</span><span><a href="#lesson-${l.id}"><b>${esc(l.title)}</b></a><br><span class="muted small">${esc(r.why)}</span></span></div>`;}).join(''):'<p class="muted">কিছু অনুশীলন বা পরীক্ষা দিলে এখানে আপনার প্রকৃত ভুলের ভিত্তিতে সুপারিশ আসবে।</p>'}</div>
  <h2>Quick revision cards</h2><div class="grid g3">${T.map((t,i)=>`<a class="card g-${t.grp}" href="#lesson-t${i}"><b>${esc(t.en)}</b><div class="muted small">${esc(t.bn)}</div><div class="en" style="margin-top:6px"><b>${esc(FM[i].a)}</b></div></a>`).join('')}</div>
  <h2>Common Mistakes Library (PDF)</h2>${T.map((t,i)=>`<details class="card" style="margin:8px 0"><summary><b>${esc(t.en)}</b> · ${D.PDFMIST[i].length} mistakes</summary>${D.PDFMIST[i].map(x=>`<div class="mistrow"><div><span class="tag bad">✗</span> <span class="en">${esc(x[0])}</span></div><div><span class="tag good">✓</span> <span class="en"><b>${esc(x[1])}</b></span></div><div class="why">${esc(x[2])}</div></div>`).join('')}</details>`).join('')}
  <h2>Cheat sheet</h2>${P.cheatTable()}<div class="row" style="margin-top:10px"><button class="btn ghost" id="cs-dl">⬇ Download cheat sheet (CSV)</button></div>`));
  m.querySelector('#cs-dl').onclick=()=>{const rows=[['#','Tense','Bangla','Positive','Negative','Question','Signals'],...T.map((t,i)=>[i+1,t.en,t.bn,FM[i].a,FM[i].n,FM[i].q,D.TM[i].signals.slice(0,5).map(s=>s[0]).join('; ')])];P.download('tenses-cheat-sheet.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));};
};
/* ---------- Progress ---------- */
P.progress=function(){
  const st=ST.stats(),S=ST.S,bd=ST.badges();const lvl=ST.levelName(st);
  const empty=!st.n&&!st.doneN;
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Progress']])}<h1>My Progress</h1><div class="grid g4"><div class="stat"><b>${st.completion}%</b><span>Course complete</span></div><div class="stat"><b>${st.n?st.acc+'%':'—'}</b><span>Accuracy (${st.n} Q)</span></div><div class="stat"><b>🔥 ${st.streak}</b><span>Day streak</span></div><div class="stat"><b>${lvl}</b><span>Level</span></div><div class="stat"><b>${st.doneN}/${st.totalL}</b><span>Chapters</span></div><div class="stat"><b>${st.exams}</b><span>Exams taken</span></div><div class="stat"><b>${st.exams?st.best+'%':'—'}</b><span>Best exam</span></div><div class="stat"><b>${st.exams?st.avg+'%':'—'}</b><span>Average exam</span></div></div>
  ${empty?'<div class="note tip" style="margin-top:14px">এখনো কোনো কাজ হয়নি—একটি পাঠ শেষ করুন বা অনুশীলন করুন, এখানে আপনার প্রকৃত তথ্য দেখা যাবে। কোনো সংখ্যা বানানো নয়।</div>':''}
  <div class="grid g2" style="margin-top:16px"><div class="card"><h3 style="margin-top:0">1 · Accuracy by tense</h3>${st.tense.some(x=>x.n)?CH.hbars(st.tense.map(x=>({l:T[x.t].en,v:x.acc,c:col(T[x.t].grp)})),{label:'Accuracy by tense'}):'<p class="muted">অনুশীলনের পর দেখা যাবে।</p>'}</div>
  <div class="card"><h3 style="margin-top:0">2 · Last 7 days (questions answered)</h3>${CH.bars(st.week.map(w=>({l:w.label,v:w.n,c:'#2563EB'})),{max:Math.max(10,...st.week.map(w=>w.n)),label:'Weekly activity',unit:''})}</div>
  <div class="card"><h3 style="margin-top:0">3 · Exam scores (recent)</h3>${S.exams.length?CH.bars(S.exams.slice(-8).map((e,i)=>({l:'#'+(S.exams.length-Math.min(8,S.exams.length)+i+1),v:Math.round(e.pct),c:e.pct>=80?'#10B981':'#F59E0B'})),{max:100,label:'Exam scores',unit:''}):'<p class="muted">কোনো পরীক্ষা দেওয়া হয়নি।</p>'}</div>
  <div class="card"><h3 style="margin-top:0">4 · Mistake categories</h3>${Object.keys(st.cats).length?CH.hbars(Object.entries(st.cats).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([c,n])=>({l:(E.CAT[c]||c),v:n,c:'#F59E0B'})),{max:Math.max(...Object.values(st.cats)),label:'Mistake categories'}):'<p class="muted">কোনো ভুল রেকর্ড নেই।</p>'}</div>
  <div class="card"><h3 style="margin-top:0">5 · Course completion</h3><div style="display:flex;justify-content:center">${CH.donut(st.completion,'Completion','#7C3AED')}</div><p class="muted small" style="text-align:center">${st.doneN} of ${st.totalL} chapters marked complete</p></div>
  <div class="card"><h3 style="margin-top:0">Strongest / weakest</h3><p>Strongest: <b>${st.strong?esc(T[st.strong.t].en)+' ('+st.strong.acc+'%)':'— (প্রতিটি Tense-এ কমপক্ষে ৩টি উত্তর লাগবে)'}</b></p><p>Weakest: <b>${st.weak?esc(T[st.weak.t].en)+' ('+st.weak.acc+'%)':'—'}</b></p>${st.topCat?`<p>Most common mistake: <b>${esc(E.CAT_BN[st.topCat[0]]||st.topCat[0])}</b> (${st.topCat[1]})</p>`:''}<a class="btn sm" href="#revision">Revision suggestions</a></div></div>
  <h2>Badges</h2><div class="grid g4">${bd.map(b=>`<div class="card badge ${b.got?'got':'lock'}" style="text-align:center;opacity:${b.got?1:.5}"><div style="font-size:2rem">${b.ic}</div><b>${esc(b.t)}</b><div class="muted small">${esc(b.d)}</div><div class="small">${b.got?'✅ Earned':'🔒 Locked'}</div></div>`).join('')}</div>
  <h2>Reports &amp; downloads</h2><div class="card"><p class="muted">রিপোর্টে শুধু আপনার প্রকৃত তথ্য থাকে। Achievement card কেবল পুরো কোর্স (২৬টি অধ্যায় + Grand Final ≥ ৮০%) শেষ করলেই পাওয়া যায়।</p><div class="row"><button class="btn" id="dl-png">⬇ Report card (PNG)</button><button class="btn" id="dl-pdf">⬇ Detailed report (PDF)</button><button class="btn ghost" id="dl-csv">⬇ Exam history (CSV)</button><button class="btn ${st.courseDone?'orange':'ghost'}" id="dl-ach" ${st.courseDone?'':'disabled'}>🏆 Achievement card${st.courseDone?'':' (locked)'}</button></div><div id="dl-note" class="muted small" style="margin-top:8px"></div></div>`));
  const busy=(b,f)=>async()=>{if(!(await P.dlAvailable())){toast('Downloads are not available in this view.');return;}b.disabled=true;try{await f();}catch(e){toast('Could not create the file.');}b.disabled=false;};
  const nm=((S.profile&&S.profile.name)||'learner').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-')||'learner';
  const toBlob=(c,type)=>new Promise(r=>c.toBlob(r,type||'image/png'));
  const b1=m.querySelector('#dl-png');b1.onclick=busy(b1,async()=>{const c=await CH.reportCard();await P.download(`${nm}-12-tenses-report.png`,await toBlob(c));});
  const b2=m.querySelector('#dl-pdf');b2.onclick=busy(b2,async()=>{const b=await CH.reportPdf();await P.download(`${nm}-12-tenses-report.pdf`,b);});
  const b3=m.querySelector('#dl-csv');b3.onclick=busy(b3,async()=>{const rows=[['Exam','Date','Score','Max','Percent'],...S.exams.map(e=>[e.title,new Date(e.ts).toISOString(),e.score,e.max,e.pct])];await P.download('exam-history.csv',new Blob(['\ufeff'+rows.map(r=>r.map(csvEsc).join(',')).join('\r\n')],{type:'text/csv'}));});
  const b4=m.querySelector('#dl-ach');if(st.courseDone)b4.onclick=busy(b4,async()=>{const c=await CH.achievementCard();await P.download(`${nm}-12-tenses-achievement.png`,await toBlob(c));});
};
/* ---------- Profile / About ---------- */
P.profile=function(){
  const S=ST.S,p=S.profile||{name:'',goal:10,level:'Beginner'};
  const m=P.setPage(html(`${crumbs([['Home','#home'],['Profile']])}<h1>Profile &amp; Settings</h1><div class="card"><div class="row"><div class="avatar" style="width:72px;height:72px">${p.photo?`<img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:esc((p.name||'L')[0].toUpperCase())}</div><div><label for="pf-photo" class="btn sm ghost" style="cursor:pointer">Choose photo</label><input id="pf-photo" type="file" accept="image/*" style="display:none"><button class="btn sm ghost" id="pf-rm">Remove</button></div></div>
  <label for="pf-name" style="display:block;margin-top:12px"><b>Name</b></label><input id="pf-name" value="${esc(p.name||'')}" maxlength="40"><label for="pf-goal" style="display:block;margin-top:10px"><b>Daily goal (questions)</b></label><select id="pf-goal">${[5,10,20,30,50].map(n=>`<option ${n==(S.goal||10)?'selected':''}>${n}</option>`).join('')}</select><label for="pf-lvl" style="display:block;margin-top:10px"><b>Starting level</b></label><select id="pf-lvl">${['Beginner','Elementary','Intermediate','Advanced'].map(n=>`<option ${n===p.level?'selected':''}>${n}</option>`).join('')}</select><div class="row" style="margin-top:14px"><button class="btn" id="pf-save">Save</button><button class="btn ghost" id="pf-theme">Toggle dark mode</button></div></div>
  <div class="note warn" style="margin-top:16px"><b>Where is my data?</b> আপনার অগ্রগতি শুধু এই ব্রাউজারে (localStorage) জমা থাকে—কোনো অ্যাকাউন্ট বা ক্লাউড সিঙ্ক নেই। অন্য ডিভাইসে বা ব্রাউজার ডেটা মুছলে তা পাওয়া যাবে না।${ST.ok?'':' <b>এই মুহূর্তে storage অনুপলব্ধ—তাই অগ্রগতি শুধু এই ট্যাব খোলা থাকা পর্যন্ত থাকবে।</b>'}</div>
  <div class="card" style="margin-top:16px"><h3 style="margin-top:0;color:var(--red)">Reset all progress</h3><p class="muted">সব অগ্রগতি, নোট, বুকমার্ক ও ফলাফল মুছে যাবে। এটি ফেরত আনা যায় না।</p><button class="btn red" id="pf-reset">Reset…</button></div>`));
  m.querySelector('#pf-photo').onchange=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');const s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,160,160);S.profile=Object.assign(S.profile||{name:'Learner'},{photo:c.toDataURL('image/jpeg',.8)});ST.save();P.profile();G.TM_APP&&G.TM_APP.chrome();};im.src=r.result;};r.readAsDataURL(f);};
  m.querySelector('#pf-rm').onclick=()=>{if(S.profile){delete S.profile.photo;ST.save();P.profile();G.TM_APP&&G.TM_APP.chrome();}};
  m.querySelector('#pf-save').onclick=()=>{S.profile=Object.assign(S.profile||{},{name:m.querySelector('#pf-name').value.trim()||'Learner',level:m.querySelector('#pf-lvl').value});S.goal=+m.querySelector('#pf-goal').value;ST.save();toast('Saved ✓');G.TM_APP&&G.TM_APP.chrome();};
  m.querySelector('#pf-theme').onclick=()=>G.TM_APP.toggleTheme();
  m.querySelector('#pf-reset').onclick=async()=>{if(await confirmBox('Reset <b>all</b> progress, notes, bookmarks and results? This cannot be undone.','Yes, reset everything','Cancel')){ST.reset();toast('All progress reset');location.hash='#home';setTimeout(()=>G.TM_APP.boot(),50);}};
};
P.about=function(){P.setPage(html(`${crumbs([['Home','#home'],['About']])}<h1>About 12 Tenses Masterclass</h1><div class="card"><p><b>12 Tenses Masterclass</b> — Produced by <b>MD TANVIR HOSSAIN</b>.</p><p>পাঠ্যক্রম ও উদাহরণ <i>“12 Tenses Made Easy”</i> (English Tense Series · Bangla + English Edition) বইয়ের কাঠামো অনুসরণ করে তৈরি। “PDF” চিহ্নিত উদাহরণ ও উত্তর মূল বই থেকে; “supplementary” চিহ্নিত অংশ এই প্ল্যাটফর্মের অতিরিক্ত।</p><h3>সীমাবদ্ধতা (সৎভাবে)</h3><ul><li>বাংলা ব্যাখ্যাগুলো PDF-এর উদাহরণ অনুযায়ী নতুন করে লেখা—হুবহু কপি নয়।</li><li>Negative/Question-এর বাংলা অনুবাদ সব উদাহরণে নেই; কিছু জায়গায় শুধু ইতিবাচক বাক্যের অনুবাদ দেখানো হয়।</li><li>“Ask Anything” সহায়কটি নিয়মভিত্তিক (rule-based), AI নয়। সব প্রশ্নের উত্তর দিতে পারে না।</li><li>অগ্রগতি শুধু এই ব্রাউজারে সংরক্ষিত—কোনো অ্যাকাউন্ট বা ক্লাউড সিঙ্ক নেই।</li><li>বাক্য পরীক্ষক সাধারণ বাক্য ভালো বোঝে; অত্যন্ত জটিল বা অস্বাভাবিক বাক্যে ভুল করতে পারে।</li></ul><p class="muted">Learn Smart. Understand Deeply. Build Correct Sentences. Master All 12 Tenses.</p></div>`));};
P.notFound=function(msg){P.setPage(html(`<div class="card" style="text-align:center;margin-top:40px"><h2>Page not found</h2><p class="muted">${esc(msg||'এই পেজটি পাওয়া যায়নি।')}</p><a class="btn" href="#home">Go home</a></div>`));};
P.quickIssues=function(text,d){let iss=[];try{if(d>=0)iss=E.diagnose(text,null,d)||[];}catch(e){}
  if(d===0){const w=E.norm(text).split(' ');const th=['he','she','it'].includes(w[0]),pl=['i','you','we','they'].includes(w[0]);const vs=Object.values(E.V);
    const v=w.slice(1).find(x=>vs.some(o=>o.v1===x||o.s===x));if(v){const o=vs.find(o=>o.v1===v||o.s===v);
      if(th&&v===o.v1&&o.v1!==o.s&&!iss.some(i=>i.cat==='agree'))iss.push({cat:'agree',bn:`${w[0]} হলো third-person singular—Simple Present-এ Verb-এর সঙ্গে s/es লাগে: “${o.s}”, “${v}” নয়।`,rule:'He/She/It + V1+s/es'});
      if(pl&&v===o.s&&o.v1!==o.s&&!iss.some(i=>i.cat==='agree'))iss.push({cat:'agree',bn:`${w[0]}-এর সঙ্গে Verb-এর মূল রূপ বসে: “${o.v1}”, “${v}” নয়।`,rule:'I/You/We/They + V1'});}}
  return iss;};
/* ---------- Ask anything (rule-based) ---------- */
P.answerQ=function(text,ctx){
  const q=E.norm(text);if(!q)return null;const words=q.split(' ');
  let best=null,bs=0;F.TM_KB&&0;(G.TM_KB||[]).forEach(e=>{let s=0;e.k.forEach(k=>{if(q.includes(E.norm(k)))s+=2+k.length/10;});if(s>bs){bs=s;best=e;}});
  if(best&&bs>=2)return best.a+(best.ex&&best.ex.length?`<div class="small en" style="margin-top:6px">${best.ex.map(esc).join('<br>')}</div>`:'');
  // tense name lookup
  for(let i=0;i<12;i++){const n=E.norm(T[i].en);if(q.includes(n)&&!(i%4===0&&q.includes(n+' '))&&true){const M=D.TM[i];return `<b>${esc(T[i].en)} (${esc(T[i].bn)})</b><br>${esc(M.def)}<br><b>Formula:</b> <span class="en">${esc(FM[i].a)}</span><br><a href="#lesson-t${i}">→ পুরো পাঠ</a>`;}}
  // sentence analysis
  if(words.length>=3&&/[a-z]/.test(q)){const d=E.detect(text);if(d>=0&&d<12){const iss=P.quickIssues(text,d);return `<b>Detected tense:</b> ${esc(T[d].en)} (${esc(T[d].bn)})<br><b>Formula:</b> <span class="en">${esc(FM[d].a)}</span>${iss.length?`<br><b>সম্ভাব্য ভুল:</b> ${iss.map(x=>esc(x.bn)).join(' · ')}`:'<br>✅ সাধারণ ব্যাকরণ-নিয়মে বাক্যটি ঠিক মনে হচ্ছে।'}<br><a href="#lesson-t${d}">→ ${esc(T[d].en)} পাঠ</a>`;}}
  return null;};
P.mountAssistant=function(el,ctx){if(!el)return;
  el.innerHTML=`<h3 style="margin-top:0">💬 Ask anything · ব্যাকরণ সহায়ক</h3><p class="muted small">এটি <b>নিয়মভিত্তিক সহায়ক</b> (AI নয়)। Tense-এর নাম, “have নাকি has?”, “since বনাম for” ইত্যাদি লিখুন—অথবা একটি ইংরেজি বাক্য লিখে Tense জেনে নিন।</p><div class="row"><input type="text" class="as-in" aria-label="Your grammar question" placeholder="e.g. when to use has? / He has been working here" style="flex:1;min-width:200px"><button class="btn as-go">Ask</button></div><div class="as-out" style="margin-top:10px"></div><div class="row" style="margin-top:8px">${['Has or have?','Since vs for','Present Perfect','She has been working here'].map(s=>`<button class="chip as-s" type="button">${esc(s)}</button>`).join('')}</div>`;
  const inp=el.querySelector('.as-in'),out=el.querySelector('.as-out');
  const go=()=>{const a=P.answerQ(inp.value,ctx);out.innerHTML=a?`<div class="note tip">${a}</div>`:`<div class="note warn">এই প্রশ্নের উত্তর আমার নিয়মভিত্তিক জ্ঞানভাণ্ডারে নেই। অন্যভাবে লিখে দেখুন, অথবা <a href="#lesson-comparison">Comparison</a> ও <a href="#revision">Revision</a> পেজ দেখুন। (এখানে কোনো AI সংযুক্ত নেই।)</div>`;};
  el.querySelector('.as-go').onclick=go;inp.onkeydown=(e)=>{if(e.key==='Enter')go();};el.querySelectorAll('.as-s').forEach(b=>b.onclick=()=>{inp.value=b.textContent;go();});};
/* ---------- Search ---------- */
P.search=function(q){q=E.norm(q);if(!q)return [];const out=[];
  ST.LESSONS.forEach(l=>{const hay=E.norm(l.title+' '+l.bn+' '+(l.kind==='tense'?D.TM[l.t].def:''));if(hay.includes(q))out.push({t:l.title,s:'Chapter '+l.n+' · '+l.bn,h:'#lesson-'+l.id});});
  T.forEach((t,i)=>D.TM[i].signals.forEach(s=>{if(E.norm(s[0]).includes(q)||E.norm(s[1]).includes(q))out.push({t:'Signal word: '+s[0],s:t.en+' · '+s[1],h:'#lesson-t'+i});}));
  Q.EXAMS.forEach(e=>{if(E.norm(e.title+' '+e.bn).includes(q))out.push({t:e.title,s:'Exam',h:'#exam-'+e.id});});
  return out.slice(0,12);};
})(window);
