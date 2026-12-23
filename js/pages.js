/* Pages part 1: helpers, home, curriculum, lessons, practice runners */
(function(G){
'use strict';
const E=G.TM_ENGINE,D=G.TM_DATA,Q=G.TM_Q,F=G.TM_FOUND,ST=G.TM_STORE,CH=G.TM_CHARTS,UI=G.TM_UI;
const {h,esc,toast,modal,confirmBox,fbHtml,Runner}=UI;const T=E.T,FM=E.FORMULA;
const P={};const GN={present:'Present · বর্তমান',past:'Past · অতীত',future:'Future · ভবিষ্যৎ',found:'Foundation · ভিত্তি'};
const main=()=>document.getElementById('main');
let activeRunner=null;
function setPage(node){if(activeRunner){activeRunner.destroy();activeRunner=null;}const m=main();m.innerHTML='';if(typeof node==='string')m.innerHTML=node;else m.appendChild(node);window.scrollTo(0,0);return m;}
P.setPage=setPage;
const crumbs=(arr)=>{const parent=[...arr].reverse().find(a=>a[1]);const last=arr.length-1;
  return `<nav class="crumbs" aria-label="Breadcrumb">${parent?`<a class="back" href="${parent[1]}">← Back</a>`:''}<ol>${arr.map((a,i)=>`<li>${a[1]&&i<last?`<a href="${a[1]}">${i===0?'🏠 ':''}${esc(a[0])}</a>`:`<span class="cur"${i===last?' aria-current="page"':''}>${esc(a[0])}</span>`}</li>`).join('')}</ol></nav>`;};
P.crumbs=crumbs;
const html=(s)=>{const d=document.createElement('div');d.innerHTML=s;return d;};
function pieces(res){const pc=[];pc.push(`<span class="piece pS">${esc(res.subject)}</span>`);if(res.aux.length)pc.push(`<span class="piece pH">${esc(res.aux.join(' '))}</span>`);pc.push(`<span class="piece pV">${esc(res.main)}</span>`);const o=[res.obj,res.tail].filter(Boolean).join(' ');if(o)pc.push(`<span class="piece pO">${esc(o.replace(/^~/,''))}</span>`);return `<div class="pieces">${pc.join('')}</div>`;}
const mk=(t,pol,ex,s)=>E.makeEx(t,pol||'a',ex,s);
/* formula pieces for cards */
function fpieces(f){return f.split(' + ').map(p=>{const c=/^S$/.test(p)?'pS':/^O/.test(p)?'pO':/V/.test(p)&&!/have|will|be|am|do/.test(p)?'pV':(/not/.test(p)?'pN':'pH');return `<span class="piece ${c}">${esc(p)}</span>`;}).join('');}
/* ---------- generic quiz launcher ---------- */
function launch(title,questions,opts){opts=opts||{};
  const m=setPage(html(`${opts.crumbs?crumbs(opts.crumbs):''}<h2 style="margin-top:0">${esc(title)}</h2><div id="qroot"></div>`));
  const root=m.querySelector('#qroot');
  activeRunner=Runner(root,{questions,mode:'practice',src:opts.src||'practice',title,onFinish:(r)=>{
    root.innerHTML='';const bad=r.qs.filter((q,i)=>r.checked[i]&&!r.checked[i].correct).length;
    const box=h('div',{class:'qwrap'},[h('div',{class:'card',style:'text-align:center'},[h('div',{class:'score',text:r.pct+'%'}),h('p',{class:'en',text:`${Math.round(r.score*10)/10} / ${r.max} marks · ${r.correct} fully correct`}),(r.proof&&(r.proof.understood||r.proof.lucky)?h('p',{class:'muted',text:`🔬 Prove: ${r.proof.understood}টি বুঝে সঠিক · ${r.proof.lucky}টি সম্ভাব্য আন্দাজ`}):null),h('p',{text:r.pct>=80?'🎉 চমৎকার! আপনি পাস স্কোর (৮০%) পেরিয়েছেন।':'আরেকবার চেষ্টা করুন—ভুলগুলো “My Mistakes” পেজে সংরক্ষিত আছে।'}),
      h('div',{class:'row',style:'justify-content:center'},[h('button',{class:'btn',text:'↻ New round',onclick:()=>opts.again&&opts.again()}),h('button',{class:'btn ghost',text:'⬇ Result image',onclick:()=>P.saveResultImage(P.recFromPractice(title,r))}),h('a',{class:'btn ghost',href:opts.back||'#practice',text:'← Back'}),bad?h('a',{class:'btn orange',href:'#mistakes',text:`Review ${bad} mistake(s)`}):null])])]);root.appendChild(box);ST.flush();if(opts.after)opts.after(r);refreshChrome();}});
}
P.launch=launch;
P.recFromPractice=function(title,r){const details=r.qs.map((q,i)=>{const fb=r.checked[i];return {type:q.type,t:q.t,diff:q.diff,prompt:q.prompt,stem:q.stem||'',yours:fb?fb.yours:'(skipped)',answer:fb?fb.answer:'',score:fb?fb.score:0,correct:!!(fb&&fb.correct),partial:!!(fb&&fb.partial),cat:(fb&&fb.cat)||''};});
  return {id:'practice',title,ts:Date.now(),score:Math.round(r.score*100)/100,max:r.max,pct:r.pct,details};};
function refreshChrome(){const st=ST.stats();const e=document.getElementById('top-streak');if(e)e.textContent='🔥 '+st.streak;}
P.refreshChrome=refreshChrome;
/* ---------- HOME ---------- */
P.home=function(){
  const st=ST.stats(),p=ST.S.profile;const goal=ST.S.goal||10;const nextL=ST.LESSONS.find(l=>!ST.S.done[l.id]);
  const tg=T.map((t,i)=>`<div class="tcard ${t.grp}"><b>${esc(t.en)}</b><span>${esc(t.bn)}</span></div>`).join('');
  const learn=[['📘','Learn from zero','PDF-এর ২৬টি অধ্যায়, বিস্তারিত বাংলা ব্যাখ্যাসহ।'],['🧪','Practice 3 ways','Tap, Write অথবা Build—আপনার পছন্দমতো উত্তর দিন।'],['✅','Instant feedback','ভুল হলে কারণ, নিয়ম ও সঠিক উত্তর সঙ্গে সঙ্গে।'],['📝','20-question exams','৩৪টি পরীক্ষা, ১০০ প্রশ্নের Grand Final সহ।'],['✍','Sentence Lab','বাংলা থেকে নিজে ইংরেজি বাক্য তৈরি করো।'],['📊','Real progress','সব পরিসংখ্যান আপনার প্রকৃত কাজ থেকে।']];
  const cur=[['Level 1','Grammar Foundation','10 chapters','found'],['Level 2','Present Tense Mastery','4 tenses','present'],['Level 3','Past Tense Mastery','4 tenses','past'],['Level 4','Future Tense Mastery','4 tenses','future'],['Level 5–7','Comparison · Sentence Making · Mixed','','found'],['Level 8','Final Examination','100 questions','found']];
  setPage(html(`<section class="hero"><span class="chip" style="background:rgba(255,255,255,.18);color:#fff">12 Tenses Masterclass · by MD TANVIR HOSSAIN</span>
  <h1 class="hero-h1">Ninja Grammar Mastery</h1>
  <div class="hero-sub"><span>Master All 12 English Tenses</span> <span>— From Zero to Confident.</span></div>
  <p>শূন্য থেকে শুরু করো। প্রতিটি Tense বুঝে শেখো, নিজে বাক্য বানাও, পরীক্ষা দাও, ভুল শোধরাও—সবই এক জায়গায়, বাংলায় সহজ ব্যাখ্যাসহ।</p>
  <div class="row" style="margin-top:18px"><a class="btn orange" href="#learn">Start Learning ▶</a><a class="btn ghost" style="color:#101B3D" href="#exam-e6">Take a Free Test</a></div>
  </section>
  <h2 style="margin-top:22px">১২টি Tense — ট্যাপ করে শুরু করুন</h2><div class="tgl2">${T.map((t,i)=>`<a class="tc2 ${t.grp}" href="#lesson-t${i}"><b>${esc(t.en)}</b><span>${esc(t.bn)}</span></a>`).join('')}</div>
  <div class="grid g2" style="margin-top:18px"><div class="card"><b>স্বাগতম, ${esc((p&&p.name)||'Learner')}! 👋</b><div class="muted small">Course ${st.completion}% complete · ${st.n} questions answered${st.n?` · accuracy ${st.acc}%`:''}</div><div class="progress" style="margin:10px 0"><i style="width:${st.completion}%"></i></div><div class="row"><a class="btn sm" href="${nextL?'#lesson-'+nextL.id:'#exam-final'}">▶ ${nextL?'Continue: '+esc(nextL.title):'Take the Grand Final'}</a><a class="btn sm ghost" href="#progress">My Progress</a></div></div>
  <div class="card"><b>🎯 Today's goal</b><div class="muted small">${Math.min(st.today,goal)} / ${goal} questions today · 🔥 ${st.streak}-day streak</div><div class="progress" style="margin:10px 0"><i style="width:${Math.min(100,st.today/goal*100)}%"></i></div><div class="row"><a class="btn sm orange" href="#practice">Practice now</a>${ST.S.mistakes.some(x=>!x.fixed)?'<a class="btn sm ghost" href="#mistakes">Fix my mistakes</a>':''}</div></div></div>
  <h2>What you will learn</h2><div class="grid g3">${learn.map(x=>`<div class="card"><div style="font-size:1.8rem">${x[0]}</div><h3 style="margin-top:6px">${esc(x[1])}</h3><p class="muted">${esc(x[2])}</p></div>`).join('')}</div>
  <h2>Learning journey</h2><div class="card"><div class="grid g3">${cur.map(c=>`<div class="g-${c[3]}"><span class="pill">${c[0]}</span><h3 style="margin-top:8px">${esc(c[1])}</h3><div class="muted">${esc(c[2])}</div></div>`).join('')}</div><p class="muted small" style="margin-top:12px">LEARN → UNDERSTAND → PRACTICE → GET FEEDBACK → IMPROVE → EXAM → MASTER. কোনো পাঠ পরীক্ষার স্কোর দিয়ে আটকানো নেই।</p></div>
  <h2>Examination system</h2><div class="grid g2"><div class="card"><h3 style="margin-top:0">34 exams · 20 questions each</h3><p>Foundation, Present/Past/Future, ১২টি আলাদা Tense টেস্ট, Mixed, Translation, Sentence Making, Correction, Helping Verb, Verb Form, Negative/Question, Comparison, Advanced এবং ১০০ প্রশ্নের <b>Grand Final</b>। ৫টি সহজ + ১০টি মাঝারি + ৫টি কঠিন প্রশ্ন।</p><a class="btn sm" href="#exams">See all exams</a></div><div class="card"><h3 style="margin-top:0">Smart mistake tracker</h3><p>প্রতিটি ভুল ধরন অনুযায়ী সংরক্ষিত হয়। সবচেয়ে দুর্বল জায়গা দেখে কোন পাঠ আবার পড়বেন তার সুপারিশ পাবেন।</p><a class="btn sm" href="#mistakes">My Mistakes</a></div></div>
  <h2>About the creator</h2><div class="card"><div class="row"><div class="logo" style="width:56px;height:56px;font-size:1.2rem">MT</div><div><b class="en">MD TANVIR HOSSAIN</b><div class="muted">Creator of “12 Tenses Made Easy” — English Tense Series · Bangla + English Edition. এই প্ল্যাটফর্মের পাঠ্যক্রম তাঁর PDF বই অনুসরণ করে তৈরি।</div></div></div></div>
  <p class="muted small" style="margin-top:24px;text-align:center">12 Tenses Masterclass · Learn Smart. Understand Deeply. Build Correct Sentences. Master All 12 Tenses.<br>Produced by MD TANVIR HOSSAIN</p>`));
};
/* ---------- LEARN (curriculum) ---------- */
P.learn=function(){
  const S=ST.S;const st=ST.stats();
  const lv=Q.LEVELS.map(L=>{const ls=L.lessons.map((id,k)=>Object.assign({sub:L.n+'.'+(k+1)},ST.lessonById(id))).filter(l=>l.id);const dn=ls.filter(l=>S.done[l.id]).length;const g=L.n===2?'present':L.n===3?'past':L.n===4?'future':'found';
    const best=Math.max(0,...S.exams.filter(e=>e.id===L.exam).map(e=>e.pct));
    return `<div class="card lvl g-${g}"><div class="n">${L.n}</div><div><div class="row"><h3 style="margin:0">${esc(L.title)}</h3><span class="muted">${esc(L.bn)}</span><span class="sp"></span>${ls.length?`<span class="chip">${dn}/${ls.length} done</span>`:''}</div>
    ${ls.length?`<div class="progress g" style="margin:8px 0"><i style="width:${dn/ls.length*100}%"></i></div>`:''}
    <div>${ls.map(l=>`<a class="lrow" href="#lesson-${l.id}"><span class="ck ${S.done[l.id]?'on':''}">${S.done[l.id]?'✓':''}</span><span class="num">${l.sub}</span><span class="ltxt">${esc(l.title)}<br><span class="muted small">${esc(l.bn)} · Chapter ${l.n}</span></span>${S.bookmarks[l.id]?'<span style="margin-left:auto">🔖</span>':''}</a>`).join('')}</div>
    <div class="row" style="margin-top:8px"><a class="btn sm purple" href="#exam-${L.exam}">20-question exam · pass ≥ 80%</a>${best?`<span class="chip">Best: ${best}% ${best>=80?'✅':''}</span>`:''}</div></div></div>`;}).join('');
  setPage(html(`${crumbs([['Home','#home'],['Learn']])}<h1>Course Curriculum</h1><p class="muted">PDF-এর মূল ক্রম অনুসরণ করে ২৬টি অধ্যায়। যেকোনো পাঠ যেকোনো সময় খোলা—পরীক্ষার স্কোরে আটকানো নেই।</p><div class="card"><div class="row"><b>Overall completion</b><span class="sp"></span><span class="chip">${st.doneN}/${st.totalL} chapters · ${st.completion}%</span></div><div class="progress" style="margin-top:8px"><i style="width:${st.completion}%"></i></div></div><div class="grid" style="margin-top:16px">${lv}</div>
  <h2>Extra tools</h2><div class="grid g4"><a class="card" href="#revision"><b>Revision Center</b><div class="muted small">দুর্বল অংশ ও সুপারিশ</div></a><a class="card" href="#verbs"><b>Verb Forms Practice</b><div class="muted small">V1 V2 V3 V-ing</div></a><a class="card" href="#lab"><b>Sentence Lab</b><div class="muted small">বাংলা → ইংরেজি</div></a><a class="card" href="#identify"><b>Identify the Tense</b><div class="muted small">Reverse learning</div></a></div>`));
};
/* ---------- LESSON ---------- */
function lessonNav(l){const i=ST.LESSONS.findIndex(x=>x.id===l.id);const pv=ST.LESSONS[i-1],nx=ST.LESSONS[i+1];
  return `<div class="pnav">${pv?`<a class="btn ghost" href="#lesson-${pv.id}">← ${esc(pv.title)}</a>`:'<span></span>'}${nx?`<a class="btn" href="#lesson-${nx.id}">${esc(nx.title)} →</a>`:'<a class="btn green" href="#exam-final">Grand Final Exam →</a>'}</div>`;}
function lessonTools(l){const S=ST.S;return `<div class="card" style="margin-top:22px"><div class="row"><button class="btn ${S.done[l.id]?'ghost':'green'}" id="btn-done">${S.done[l.id]?'✓ Completed (tap to undo)':'Mark chapter complete ✓'}</button><button class="btn ghost" id="btn-bm">${S.bookmarks[l.id]?'🔖 Bookmarked':'🔖 Bookmark'}</button></div>
  <h3>📝 Personal notes</h3><textarea id="notes" placeholder="এই অধ্যায়ের নোট লিখুন…" aria-label="Notes">${esc(S.notes[l.id]||'')}</textarea><div class="muted small">Notes save automatically on this device.</div></div>`;}
function wireTools(l,m){
  m.querySelector('#btn-done').onclick=()=>{ST.S.done[l.id]=!ST.S.done[l.id];ST.save();P.lesson(l.id);toast(ST.S.done[l.id]?'Chapter marked complete ✓':'Marked as not complete');refreshChrome();};
  m.querySelector('#btn-bm').onclick=()=>{ST.S.bookmarks[l.id]=!ST.S.bookmarks[l.id];if(!ST.S.bookmarks[l.id])delete ST.S.bookmarks[l.id];ST.save();P.lesson(l.id);};
  const n=m.querySelector('#notes');n.oninput=()=>{ST.S.notes[l.id]=n.value;ST.save();};
}
const FOUND_TYPES={what:['identify','whytense','chooseformula'],sov:['svo','person','fill'],verbforms:['verbform','fill','mcq'],helping:['helpverb','fill','identify'],be:['helpverb','fill','correct'],have:['helpverb','fill','verbform','correct'],do:['helpverb','toneg','toq','correct'],forms:['toneg','toq','toaff','fill'],master:['chooseformula','matchformula','identify','whytense'],translate:['b2e','e2b','arrange','identify'],comparison:['compare','whytense','identify'],cheat:['matchformula','chooseformula','identify']};
function practicePanel(l,tenses,types){
  const S=ST.S;const rounds=[...Q.ROUNDS,{id:'chapter',title:'Chapter Examination',n:20}];
  return `<div class="card sect"><h2 style="margin-top:0">🧪 Practice this lesson</h2><p class="muted">পড়ে শেষ? এবার অনুশীলন। প্রতিটি ভুলের ব্যাখ্যা সঙ্গে সঙ্গে দেখানো হবে। (পরীক্ষা ছাড়াই পরবর্তী পাঠে যেতে পারবেন।)</p>
  <div class="grid g3">${rounds.map(r=>{const best=Math.max(0,...(S.attempts.filter(a=>a.src==='r:'+l.id+':'+r.id).map(a=>a.sc)));return `<button class="btn ${r.id==='chapter'?'purple':'ghost'}" data-round="${r.id}">${esc(r.title)} · ${r.n} Q</button>`;}).join('')}</div></div>`;}
function wirePractice(l,m,tenses,types){
  m.querySelectorAll('[data-round]').forEach(b=>b.onclick=()=>{const id=b.dataset.round;
    const go=()=>{let qs;if(id==='chapter')qs=Q.buildQuestions({count:20,tenses,types:types&&types.length?types:undefined,mixDiff:!types});else qs=Q.buildRound(id,tenses,types?{types}:{});
      launch(`${l.title} — ${b.textContent.split(' · ')[0]}`,qs,{src:'r:'+l.id+':'+id,back:'#lesson-'+l.id,crumbs:[['Home','#home'],['Learn','#learn'],[l.title,'#lesson-'+l.id],['Practice']],again:go});};go();});}
P.lesson=function(id){
  const l=ST.lessonById(id);if(!l){P.notFound();return;}
  if(l.kind==='tense')return tensePage(l);
  if(id==='practice')return P.exercises(l);
  if(id==='answers')return P.answerKey(l);
  const f=F[id];const g='found';
  const m=setPage(html(`${crumbs([['Home','#home'],['Learn','#learn'],['Chapter '+l.n]])}<div class="g-found"><span class="pill">Chapter ${l.n} · Foundation</span><h1 style="margin-top:8px">${esc(l.title)}</h1><div class="muted" style="font-size:1.15rem">${esc(l.bn)}</div><div class="progress" style="margin:12px 0"><i style="width:${l.n/26*100}%"></i></div></div>
  <div class="card lesson-body">${f.html}</div>${practicePanel(l)}${assistantBox()}${lessonTools(l)}${lessonNav(l)}`));
  decorateFound(id,m);wireTools(l,m);wirePractice(l,m,[0,1,2,4],FOUND_TYPES[id]);P.mountAssistant(m.querySelector('#assistant'),{});
};
function decorateFound(id,m){
  m.querySelectorAll('.verb-table').forEach(el=>{const reg=el.dataset.kind==='regular';const vs=Object.values(E.V).filter(v=>reg?v.v1!==v.v2||false?false:true:v.v1!==v.v2||v.v1!==v.v3);
    const list=reg?Object.values(E.V).filter(v=>v.v2===v.v3&&(v.v2===v.v1+'ed'||v.v2===v.v1+'d'||v.v2===v.v1.replace(/y$/,'ied')||(v.v2.endsWith('ed')))):Object.values(E.V).filter(v=>!(v.v2===v.v3&&v.v2.endsWith('ed')));
    el.innerHTML=`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>V1</th><th>V1+s/es</th><th>V2</th><th>V3</th><th>V-ing</th><th>অর্থ</th></tr></thead><tbody>${list.map(v=>`<tr><td><b>${v.v1}</b></td><td>${v.s}</td><td>${v.v2}</td><td>${v.v3}</td><td>${v.ing}</td><td>${esc(v.bn)}</td></tr>`).join('')}</tbody></table></div>`;});
  const mm=m.querySelector('#master-map');if(mm)mm.innerHTML=`<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>Simple</th><th>Continuous</th><th>Perfect</th><th>Perfect Continuous</th></tr></thead><tbody>${['Present','Past','Future'].map((g,gi)=>`<tr><td><b>${g}</b></td>${[0,1,2,3].map(k=>`<td class="g-${g.toLowerCase()}"><b class="acc">${esc(T[gi*4+k].en)}</b><br><span class="en small">${esc(FM[gi*4+k].a)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const r12=m.querySelector('#read-12');if(r12)r12.innerHTML=`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Tense</th><th>Example</th></tr></thead><tbody>${[...Array(12).keys()].map(t=>{const s=t%2?'I':'I';const r=E.make(t,'a','I','read','a book',['every day','now','~already','for two hours','yesterday','then','before you came','for two hours when you came','tomorrow','this time tomorrow','by tomorrow','for two hours by 6 pm'][t].replace(/^~already$/,'~already'));return `<tr><td>${t+1}</td><td>${esc(T[t].en)}</td><td class="en">${esc(r.text)}</td></tr>`;}).join('')}</tbody></table></div>`;
  const ct=m.querySelector('#cheat-table');if(ct)ct.innerHTML=cheatTable();
}
function cheatTable(){return `<div class="swipe-hint">← পাশে স্ক্রল করুন →</div><div class="tbl-wrap"><table class="tbl wide"><thead><tr><th>#</th><th>Tense</th><th>Positive formula</th><th>Signal words</th><th>Example</th></tr></thead><tbody>${[...Array(12).keys()].map(t=>{const ex=D.EX[t][0];return `<tr class="g-${T[t].grp}"><td>${t+1}</td><td><b class="acc">${esc(T[t].en)}</b><br><span class="small muted">${esc(T[t].bn)}</span></td><td class="en"><b>${esc(FM[t].a)}</b></td><td class="en small">${D.TM[t].signals.slice(0,4).map(s=>esc(s[0])).join(', ')}</td><td class="en">${esc(mk(t,'a',ex).text)}</td></tr>`;}).join('')}</tbody></table></div>`;}
P.cheatTable=cheatTable;
/* ---------- TENSE PAGE ---------- */
const SUBJ9=[['I','I'],['You','you'],['We','we'],['They','they'],['He','he'],['She','she'],['It','it'],['Singular noun (Rahim)','Rahim'],['Plural noun (the boys)','the boys+']];
function mistakesFor(t){
  const out=[];D.PDFMIST[t].forEach(m=>out.push({w:m[0],r:m[1],why:m[2],rule:FM[t].a,pdf:true}));
  const seen=new Set(out.map(x=>x.w));const exs=E.shuffle(D.EX[t]);
  for(const ex of exs){if(out.length>=12)break;const pol=E.pick(['a','a','n','q']);const res=mk(t,pol,ex,ex.bn?ex.s:E.pick(['he','they','she','we','I']));const cs=Q.corrupt(res);if(!cs.length)continue;const c=E.pick(cs);if(seen.has(c.text))continue;seen.add(c.text);
    let why=c.kind==='agree'?`এখানে Subject “${res.subject}”-এর সঙ্গে “${c.right}” বসে, “${c.wrong}” নয়।`:c.kind==='verbform'?`এখানে “${c.right}” (${Q.FORM_BN[res.verbForm]||res.verbForm}) বসবে, “${c.wrong}” নয়।`:`“${c.right}” বাদ পড়েছে—${T[t].en}-এ এটি আবশ্যক।`;
    out.push({w:c.text,r:res.text,why,rule:res.formula});}
  return out;}
P.mistakesFor=mistakesFor;
function tensePage(l){
  const t=l.t,M=D.TM[t],tn=T[t],g=tn.grp,S=ST.S;const exs=D.EX[t];const F4=FM[t];
  const sec=(k,title,body)=>`<section class="sect"><div class="sh"><b class="k">${k}</b><h2>${title}</h2></div>${body}</section>`;
  const first=exs.find(e=>e.pdf&&e.bn)||exs[0];const r1=mk(t,'a',first);
  let H=`${crumbs([['Home','#home'],['Learn','#learn'],[GN[g].split(' ·')[0]],[tn.en]])}<div class="g-${g}"><span class="pill">Chapter ${l.n} · ${GN[g]} · Tense ${t+1}/12</span><h1 style="margin-top:8px">${esc(tn.en)} Tense</h1><div class="muted" style="font-size:1.2rem">${esc(tn.bn)} কাল</div><div class="progress g" style="margin:12px 0"><i style="width:${l.n/26*100}%"></i></div>
  ${sec('A','Introduction · পরিচিতি',`<div class="card"><p><b>বাংলা নাম:</b> ${esc(tn.bn)} কাল</p><p><b>সংজ্ঞা:</b> ${esc(M.def)}</p><p><b>কী প্রকাশ করে?</b> ${esc(M.expresses)}</p><p><b>মূল উদ্দেশ্য:</b> ${esc(M.purpose)}</p><p><b>কখন ব্যবহার করব?</b></p><ul>${M.when.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`)}
  ${sec('B','Understand the concept · ধারণা বুঝি',`<div class="card">${M.concept.map(c=>`<p>${esc(c)}</p>`).join('')}<div class="note tip">🌍 <b>বাস্তব জীবনে:</b> ${esc(M.life)}</div><h3>Timeline</h3>${CH.tenseTimeline(t)}<h3>Step-by-step sentence breakdown</h3><div class="worked"><div class="en"><b>${esc(r1.text)}</b></div><div class="muted">${esc(first.bn)}</div>${pieces(r1)}<ol style="margin:.6em 0 0"><li>সময় ও ধরন: ${esc(tn.en)}</li><li>Subject “${esc(r1.subject)}” → ${esc(Q.PERSON[r1.cls])}</li><li>সূত্র: <span class="en">${esc(F4.a)}</span></li><li>Helping Verb: ${esc(r1.aux.join(' ')||'—')} · Main Verb: ${esc(r1.main)} (${esc(r1.verbForm)})</li></ol></div><h3>Uses · ব্যবহার ও উদাহরণ</h3>${M.uses.map(u=>`<div class="exrow"><span class="en"><b>${esc(u[0])}</b><br>${esc(u[1])}</span><span class="bn">${esc(u[2])}</span></div>`).join('')}</div>`)}
  ${sec('C','Formula · সূত্র',`<div class="grid g2">${[['a','Affirmative (+)'],['n','Negative (−)'],['q','Interrogative (?)'],['nq','Negative-Interrogative (−?)']].map(x=>`<div class="fcard g-${g}"><div class="lab">${x[1]}</div><div class="pieces">${fpieces(F4[x[0]].replace(/ \?$/,'').split(' + ').join(' + '))}${x[0][x[0].length-1]==='q'?'<span class="piece pN">?</span>':''}</div></div>`).join('')}</div><h3>Subject অনুযায়ী পরিবর্তন (verb: write)</h3><div class="swipe-hint">← পাশে স্ক্রল করুন →</div><div class="tbl-wrap"><table class="tbl wide nowrap"><thead><tr><th>Subject</th><th>+</th><th>−</th><th>?</th><th>−?</th></tr></thead><tbody>${SUBJ9.map(s=>`<tr><td><b>${esc(s[0])}</b></td>${['a','n','q','nq'].map(p=>`<td class="en">${esc(E.make(t,p,s[1],'write','a letter','').text)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
  ${sec('D','Sentence breakdown · বাক্য বিশ্লেষণ',exs.filter(e=>e.bn).slice(0,3).map(ex=>{const r=mk(t,'a',ex);return `<div class="card" style="margin-bottom:12px"><div class="en"><b>English:</b> ${esc(r.text)}</div><div><b>Bangla:</b> ${esc(ex.bn)}</div>${pieces(r)}<ul style="margin:.5em 0 0"><li><b>Subject:</b> ${esc(r.subject)}</li><li><b>Helping Verb:</b> ${esc(r.aux.join(' ')||'— (নেই)')}</li><li><b>Main Verb:</b> ${esc(r.main)} — ${esc(r.verbForm)}</li><li><b>Object / বাকি অংশ:</b> ${esc([r.obj,r.tail].filter(Boolean).join(' ').replace(/^~/,'')||'—')}</li><li><b>Tense:</b> ${esc(tn.en)}</li></ul><div class="note tip"><b>কেন এমন?</b> ${esc(Q.whyText(r))}</div></div>`;}).join(''))}
  ${sec('E','Why is this correct? · কেন সঠিক?',(()=>{const ms=mistakesFor(t).slice(0,3);return ms.map(m=>`<div class="mistrow"><div><span class="tag bad">✗</span> Incorrect: <span class="en">${esc(m.w)}</span></div><div><span class="tag good">✓</span> Correct: <span class="en"><b>${esc(m.r)}</b></span></div><div class="why"><b>বাংলা ব্যাখ্যা:</b> ${esc(m.why)}<br><b>Rule:</b> <span class="en">${esc(m.rule)}</span></div></div>`).join('');})())}
  ${sec('F','Signal words · সংকেত শব্দ',`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Word</th><th>বাংলা</th><th>Example</th><th>কীভাবে সাহায্য করে</th></tr></thead><tbody>${M.signals.map(s=>`<tr><td class="en"><b>${esc(s[0])}</b></td><td>${esc(s[1])}</td><td class="en">${esc(s[2])}</td><td>${esc(s[3])}</td></tr>`).join('')}</tbody></table></div><div class="note warn">⚠ Signal word হলো <b>ইঙ্গিত</b>, চূড়ান্ত নিয়ম নয়। আগে বাক্যের অর্থ ও প্রসঙ্গ বোঝো (কাজটি কখন ঘটছে এবং কী অবস্থায়), তারপর signal word দিয়ে যাচাই করো।</div>`)}
  ${sec('G','Common mistakes · সাধারণ ভুল',`<div id="mist-list"></div>`)}
  ${sec('H','Real-life examples · বাস্তব উদাহরণ',`<div class="muted small" style="margin-bottom:8px">“PDF” চিহ্নিত বাক্য মূল বই থেকে; বাকিগুলো সম্পূরক উদাহরণ। ☆ চাপলে প্রিয় তালিকায় যাবে।</div><div class="grid g2">${exs.map(ex=>{const r=mk(t,'a',ex);const fav=S.favs[ex.id];return `<div class="ex-item"><div class="row"><span class="e">${esc(r.text)}</span><span class="src ${ex.pdf?'pdf':''}">${ex.pdf?'PDF':'supplementary'}</span><span class="sp"></span><button class="star ${fav?'on':''}" data-fav="${ex.id}" aria-label="Favourite">${fav?'★':'☆'}</button></div><div class="b">${esc(ex.bn)}</div><details><summary>Breakdown &amp; negative / question</summary>${pieces(r)}<div class="small en" style="margin-top:6px">− ${esc(mk(t,'n',ex).text)}<br>? ${esc(mk(t,'q',ex).text)}</div>${ex.bnN?`<div class="small muted">${esc(ex.bnN)}<br>${esc(ex.bnQ)}</div>`:''}</details></div>`;}).join('')}</div>`)}
  ${sec('I','Ask anything · ব্যাকরণ সহায়ক',assistantBox())}
  ${sec('✎','PDF exercise · নিজে করো (বইয়ের শেষের প্রশ্ন)',`<div class="card" id="pdf-ex"></div>`)}</div>
  ${practicePanel(l)}${lessonTools(l)}${lessonNav(l)}`;
  const m=setPage(html(H));
  const ml=m.querySelector('#mist-list');const ms=mistakesFor(t);ml.innerHTML=`<div class="muted small">${ms.length} common mistakes (PDF ${ms.filter(x=>x.pdf).length} + generated)</div>`+ms.map((x,i)=>`<div class="mistrow"><div><span class="tag bad">✗</span> <span class="en">${esc(x.w)}</span></div><div><span class="tag good">✓</span> <span class="en"><b>${esc(x.r)}</b></span> ${x.pdf?'<span class="src pdf">PDF</span>':''}</div><div class="why"><b>কারণ:</b> ${esc(x.why)} · <b>মনে রাখো:</b> <span class="en">${esc(x.rule)}</span></div></div>`).join('');
  m.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{const id=b.dataset.fav;if(ST.S.favs[id])delete ST.S.favs[id];else ST.S.favs[id]=1;ST.save();b.classList.toggle('on');b.textContent=ST.S.favs[id]?'★':'☆';});
  // PDF exercise
  const pe=m.querySelector('#pdf-ex');pe.innerHTML=F.TM_NOOP||'';pe.appendChild(P.fillExercise(F.constructor?G.TM_CHAPTER_EX[t]:[],t));
  wireTools(l,m);wirePractice(l,m,[t],null);P.mountAssistant(m.querySelector('#assistant'),{t});
}
function assistantBox(){return `<div class="assist" id="assistant"></div>`;}
P.fillExercise=function(items,t){
  const box=h('div');box.appendChild(h('p',{class:'muted small',text:'বইয়ের শেষের “নিজে করো” অংশ। বন্ধনীর Verb ঠিক রূপে লিখুন, তারপর Check চাপুন।'}));
  items.forEach((it,i)=>{const inp=h('input',{type:'text',id:`fx-${t}-${i}`,'aria-label':`Exercise ${i+1}`,autocomplete:'off',spellcheck:'false'});const out=h('div',{class:'small',style:'margin-top:4px'});
    const btn=h('button',{class:'btn sm',text:'Check',onclick:()=>{const v=inp.value;const full=it[0].replace(/___ ?\(([^)]*)\) ?/,'___ ').replace(/___/,'|');
      const ok=P.checkBlank(it[0],v,it[1]);out.innerHTML=ok?`<span style="color:var(--green)">✅ Correct!</span>`:`<span style="color:var(--red)">❌ Answer: <b>${esc(it[1])}</b></span> <span class="muted">— ${esc(T[t].en)}: ${esc(FM[t].a)}</span>`;
      const q={t,type:'fill',prompt:it[0]};ST.record(q,{score:ok?1:0,correct:ok,cat:ok?null:'verbform',yours:v,answer:it[1],why:''},'pdfex');refreshChrome();}});
    box.appendChild(h('div',{style:'margin:10px 0'},[h('div',{class:'en',style:'font-weight:600;margin-bottom:4px',text:`${i+1}. ${it[0]}`}),h('div',{class:'row'},[h('div',{style:'flex:1;min-width:180px'},[inp]),btn]),out]));});
  return box;};
P.checkBlank=function(stem,resp,ans){const n=E.norm;const r=n(resp);if(!r)return false;const alts=[ans];if(/^shall\//.test(ans))alts.push(ans.replace('shall/','will '));
  const parts=ans.split(', ');if(parts.length>1){const rp=r.split(' ');/* two blanks e.g. "Does, like" */ const need=parts.map(n);return need.every(x=>r.includes(x));}
  if(/\bnot\b/.test(ans)){alts.push(ans.replace('do not','don\'t').replace('does not','doesn\'t'));}
  const al=[ans,ans.replace(/ not /,' not '),ans.replace('will not','won\'t'),ans.replace('did not','didn\'t'),ans.replace('do not','don\'t'),ans.replace('has not','hasn\'t'),ans.replace('have not','haven\'t'),ans.replace('had not','hadn\'t'),ans.replace('is not','isn\'t'),ans.replace('are not','aren\'t'),ans.replace('was not','wasn\'t'),ans.replace('were not','weren\'t'),ans.replace(/^shall /,'will '),ans.replace(/^shall (not )?/,'will $1')];
  if(/shall/.test(ans))al.push(ans.replace('shall','will'));if(/^will /.test(ans)&&/\bI\b|\bwe\b/i.test(stem))al.push(ans.replace(/^will/,'shall'));
  return al.map(n).includes(r)||(/shall\/will/.test(ans));};
/* ---------- practice exercises (PDF Ch 25) & answer key (Ch 26) ---------- */
P.exercises=function(l){
  const A=G.TM_PRACTICE;
  const m=setPage(html(`${crumbs([['Home','#home'],['Learn','#learn'],['Chapter 25']])}<div class="g-found"><span class="pill">Chapter 25</span><h1 style="margin-top:8px">Practice Exercises</h1><div class="muted">অনুশীলনী — মূল PDF-এর ৩৪টি প্রশ্ন (5A: ১২টি · 5B: ১২টি · 5C: ১০টি)</div></div>
  <div class="card" style="margin-top:14px"><p>প্রতিটি উত্তর সঙ্গে সঙ্গে যাচাই হয়। উত্তরের ব্যাখ্যা “Answer Key” অধ্যায়েও (Chapter 26) আছে। প্রশ্ন সংখ্যা: <b id="px-n">0</b>/34 সঠিক।</p></div>
  <h2>${esc(A.A.title)}</h2><div id="pxA"></div><h2>${esc(A.B.title)}</h2><div id="pxB"></div><h2>${esc(A.C.title)}</h2><div id="pxC"></div>${lessonTools(l)}${lessonNav(l)}`));
  let right=0;const seen={};const upd=()=>{m.querySelector('#px-n').textContent=right;};
  const rec=(key,ok,t,yours,ans,cat)=>{if(seen[key]!=null)return;seen[key]=ok;if(ok)right++;ST.record({t,type:'b2e',prompt:'PDF exercise'},{score:ok?1:0,correct:ok,cat:ok?null:cat,yours,answer:ans,why:''},'pdfex');upd();refreshChrome();};
  A.A.items.forEach((it,i)=>{const ta=h('textarea',{id:'pa'+i,'aria-label':'Answer '+(i+1),style:'min-height:60px'});const out=h('div',{class:'small'});
    m.querySelector('#pxA').appendChild(h('div',{class:'card',style:'margin:10px 0'},[h('div',{class:'row'},[h('b',{text:`${i+1}.`}),h('span',{style:'font-size:1.15rem',text:it[0]})]),ta,h('div',{class:'row',style:'margin-top:8px'},[h('button',{class:'btn sm',text:'Check',onclick:()=>{const c=E.checkSentence(ta.value,[it[1],...E.contractVariants(it[1])],it[2]);let h2;if(c.correct)h2=`<span style="color:var(--green)">✅ ${E.pick(['Excellent!','Perfect!','Well Done!'])}</span> <span class="en">${esc(it[1])}</span>`;else{h2=`<div style="color:var(--red)">❌ ${c.partial?'Partly correct':'Incorrect'}</div><div class="en"><b>Correct:</b> ${esc(it[1])}</div><div><b>কেন?</b> ${esc(c.issues.map(x=>x.bn).join(' '))} (${esc(T[it[2]].en)} — <span class="en">${esc(FM[it[2]].a)}</span>)</div>`;}out.innerHTML=h2;rec('A'+i,c.correct,it[2],ta.value,it[1],c.issues[0]?c.issues[0].cat:'tense');}}),out])]));});
  A.B.items.forEach((it,i)=>{const sel=h('select',{'aria-label':'Tense '+(i+1)},[h('option',{value:'-1',text:'— choose tense —'}),...T.map((x,k)=>h('option',{value:String(k),text:x.en}))]);const out=h('div',{class:'small'});
    m.querySelector('#pxB').appendChild(h('div',{class:'card',style:'margin:10px 0'},[h('div',{class:'en',style:'font-weight:700;font-size:1.1rem',text:`${i+1}. ${it[0]}`}),h('div',{class:'row',style:'margin-top:8px'},[h('div',{style:'flex:1;min-width:200px'},[sel]),h('button',{class:'btn sm',text:'Check',onclick:()=>{const v=+sel.value;if(v<0){toast('Choose a tense first');return;}const ok=v===it[1];out.innerHTML=ok?`<span style="color:var(--green)">✅ Correct!</span> ${esc(T[it[1]].en)}`:`<span style="color:var(--red)">❌ It is <b>${esc(T[it[1]].en)}</b>.</span> ${esc(D.TM[it[1]].rationale)} <span class="en">(${esc(FM[it[1]].a)})</span>`;rec('B'+i,ok,it[1],T[v].en,T[it[1]].en,'tense');}}),out])]));});
  A.C.items.forEach((it,i)=>{const inp=h('input',{type:'text','aria-label':'Fill '+(i+1),autocomplete:'off',spellcheck:'false'});const out=h('div',{class:'small'});
    m.querySelector('#pxC').appendChild(h('div',{class:'card',style:'margin:10px 0'},[h('div',{class:'en',style:'font-weight:700;font-size:1.1rem',text:`${i+1}. ${it[0]}`}),h('div',{class:'row',style:'margin-top:8px'},[h('div',{style:'flex:1;min-width:200px'},[inp]),h('button',{class:'btn sm',text:'Check',onclick:()=>{const ok=P.checkBlank(it[0],inp.value,it[1]);out.innerHTML=ok?`<span style="color:var(--green)">✅ Correct!</span>`:`<span style="color:var(--red)">❌ Answer: <b>${esc(it[1])}</b></span> — ${esc(T[it[2]].en)}: <span class="en">${esc(FM[it[2]].a)}</span>`;rec('C'+i,ok,it[2],inp.value,it[1],'verbform');}}),out])]));});
  wireTools(l,m);
};
P.answerKey=function(l){
  const A=G.TM_PRACTICE;
  const exp=(t)=>`${T[t].en}: ${D.TM[t].rationale} সূত্র: ${FM[t].a}`;
  const chap=[...Array(12).keys()].map(t=>[T[t].en,G.TM_CHAPTER_EX[t].map((x,i)=>`${i+1}) ${x[1]}`).join(' | ')]);
  const m=setPage(html(`${crumbs([['Home','#home'],['Learn','#learn'],['Chapter 26']])}<div class="g-found"><span class="pill">Chapter 26</span><h1 style="margin-top:8px">Answer Key with Explanations</h1><div class="muted">উত্তরমালা ও ব্যাখ্যা — মূল উত্তর PDF থেকে, ব্যাখ্যা সম্পূরক</div></div>
  <h2>প্রতিটি Tense-এর শেষের অনুশীলন</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tense</th><th>Answers</th></tr></thead><tbody>${chap.map(c=>`<tr><td><b>${esc(c[0])}</b></td><td class="en">${esc(c[1])}</td></tr>`).join('')}</tbody></table></div>
  <h2>5A — বাংলা থেকে ইংরেজি</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>বাংলা</th><th>Answer</th><th>ব্যাখ্যা</th></tr></thead><tbody>${A.A.items.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x[0])}</td><td class="en"><b>${esc(x[1])}</b></td><td class="small">${esc(exp(x[2]))}</td></tr>`).join('')}</tbody></table></div>
  <h2>5B — Tense চেনো</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Sentence</th><th>Tense</th><th>কেন?</th></tr></thead><tbody>${A.B.items.map((x,i)=>`<tr><td>${i+1}</td><td class="en">${esc(x[0])}</td><td><b>${esc(T[x[1]].en)}</b></td><td class="small">${esc(D.TM[x[1]].rationale)}</td></tr>`).join('')}</tbody></table></div>
  <h2>5C — শূন্যস্থান পূরণ</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Question</th><th>Answer</th><th>ব্যাখ্যা</th></tr></thead><tbody>${A.C.items.map((x,i)=>`<tr><td>${i+1}</td><td class="en">${esc(x[0])}</td><td class="en"><b>${esc(x[1])}</b></td><td class="small">${esc(exp(x[2]))}</td></tr>`).join('')}</tbody></table></div>
  <div class="note warn"><b>Source review:</b> মূল উত্তরগুলো আমরা PDF অনুযায়ী রেখেছি এবং ইংরেজি ব্যাকরণ নিয়মের সঙ্গে যাচাই করেছি; কোনো অসঙ্গতি পাওয়া যায়নি। 5C-এর “We ___ (win)” উত্তরে PDF-এ “shall/will win” আছে—দুটোই গ্রহণযোগ্য।</div>${lessonTools(l)}${lessonNav(l)}`));
  wireTools(l,m);
};
G.TM_PAGES=P;
})(window);
