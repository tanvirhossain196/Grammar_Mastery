/* Study Planner — builds a personal routine from the learner's inputs and real progress */
(function(G){
'use strict';
const E=G.TM_ENGINE,Q=G.TM_Q,ST=G.TM_STORE,UI=G.TM_UI,P=G.TM_PAGES;const {esc,toast}=UI;
const T=E.T;
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];const DOWBN=['রবি','সোম','মঙ্গল','বুধ','বৃহঃ','শুক্র','শনি'];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const GOALS={mastery:'সব ১২ Tense পুরোপুরি আয়ত্ত করা',exam:'পরীক্ষা প্রস্তুতি (SSC/HSC/IELTS…)',speaking:'আত্মবিশ্বাসী ইংরেজি বলা',writing:'ইংরেজি লেখা উন্নত করা',job:'চাকরি / ইন্টারভিউ প্রস্তুতি'};
const LEVELS={beginner:'নতুন (Beginner)',middle:'মাঝারি (Intermediate)',adv:'উন্নত (Advanced)'};
const FOCUS={found:'Foundation (ভিত্তি)',present:'Present Tenses',past:'Past Tenses',future:'Future Tenses',lab:'Sentence making',trans:'Translation (বাংলা ↔ English)',fix:'Mistake fixing'};
const STYLES={balanced:'Balanced (সমান ভাগ)',learn:'Learn-first (আগে শেখা)',practice:'Practice-first (বেশি অনুশীলন)',test:'Test-heavy (বেশি পরীক্ষা)'};
const SHARE={balanced:{learn:.4,prac:.35},learn:{learn:.55,prac:.25},practice:{learn:.25,prac:.5},test:{learn:.28,prac:.3}};

function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const iso=(d)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=(s)=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fmtD=(d)=>DOW[d.getDay()]+', '+d.getDate()+' '+MON[d.getMonth()];
const hm=(mins)=>String(Math.floor(mins/60)%24).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');
const tmin=(s)=>{const [a,b]=(s||'19:00').split(':').map(Number);return a*60+(b||0);};
const ampm=(s)=>{const m=tmin(s);const h=Math.floor(m/60)%24;const mm=String(m%60).padStart(2,'0');return ((h%12)||12)+':'+mm+(h<12?' AM':' PM');};

function defaults(){
  const doneN=ST.LESSONS.filter(l=>ST.S.done[l.id]).length;
  return {goal:'mastery',level:doneN>=14?'adv':doneN>=6?'middle':'beginner',days:[6,0,1,2,3],mins:45,time:'19:00',weeks:4,start:iso(new Date()),examDate:'',focus:[],style:'balanced',testDay:3,names:''};
}

/* ---------------- plan builder ---------------- */
function build(inp,seed){
  const S=ST.S,st=ST.stats();
  const doneIds=ST.LESSONS.filter(l=>S.done[l.id]).map(l=>l.id);
  const open=S.mistakes.filter(m=>!m.fixed);
  const rnd=mulberry(hash(JSON.stringify(inp)+'|'+seed+'|'+doneIds.join(',')+'|'+open.length));
  const pick=(a)=>a[Math.floor(rnd()*a.length)];
  // ---- date range
  const start=parse(inp.start||iso(new Date()));
  let totalDays=inp.weeks*7;
  if(inp.examDate){const d=Math.round((parse(inp.examDate)-start)/864e5)+1;if(d>=3)totalDays=Math.min(d,120);}
  // ---- lesson queue (unfinished only)
  const tenseAcc=st.tense.map(x=>x.acc==null?50:x.acc);
  const grpOf=(l)=>l.kind==='tense'?l.grp:'found';
  const core=ST.LESSONS.filter(l=>!S.done[l.id]&&((l.kind==='found'&&l.n<=10)||l.kind==='tense'));
  const tail=ST.LESSONS.filter(l=>!S.done[l.id]&&!core.includes(l));
  let order;
  if(inp.level==='adv'){order=['present','past','future','found'];}
  else if(inp.level==='middle'){order=['present','past','future','found'];}
  else order=['found','present','past','future'];
  if(seed>0&&rnd()<.5){const a=order.indexOf('past'),b=order.indexOf('future');[order[a],order[b]]=[order[b],order[a]];}
  const fgrp=[];if(inp.focus.includes('found'))fgrp.push('found');if(inp.focus.includes('present'))fgrp.push('present');if(inp.focus.includes('past'))fgrp.push('past');if(inp.focus.includes('future'))fgrp.push('future');
  if(fgrp.length)order=[...fgrp.filter(g=>order.includes(g)),...order.filter(g=>!fgrp.includes(g))];
  let queue=[];order.forEach(g=>{let ls=core.filter(l=>grpOf(l)===g);
    if(inp.level==='adv'&&g!=='found')ls=ls.slice().sort((a,b)=>(tenseAcc[a.t]-tenseAcc[b.t])||(a.n-b.n));
    queue.push(...ls);});
  queue.push(...tail);
  const est=(l)=>l.kind==='tense'?18:l.id==='comparison'||l.id==='cheat'?12:l.kind==='found'&&l.n<=10?10:15;
  // ---- rotating skill blocks
  const skills=[];
  skills.push({k:'lab',ic:'✍',t:'Sentence Lab — নিজে বাক্য বানাও',h:'#lab',w:inp.focus.includes('lab')||inp.goal==='writing'?3:1});
  skills.push({k:'id',ic:'🔎',t:'Identify the Tense challenge',h:'#exam-identify',w:inp.goal==='exam'?3:1});
  skills.push({k:'verbs',ic:'🔤',t:'Verb Forms drill (V1 · V2 · V3)',h:'#verbs',w:1+(inp.level==='beginner'?1:0)});
  skills.push({k:'trans',ic:'🔁',t:'Translation practice — বাংলা থেকে English',h:'#exam-e7',w:inp.focus.includes('trans')||inp.goal==='speaking'||inp.goal==='job'?3:1});
  skills.push({k:'rev',ic:'🧠',t:'Quick revision — Formula ও Signal words',h:'#revision',w:1});
  skills.push({k:'gc',ic:'🧹',t:'Grammar correction — ভুল শুদ্ধ করো',h:'#exam-e9',w:inp.goal==='exam'||inp.goal==='writing'?2:1});
  const wheel=[];skills.forEach(s=>{for(let i=0;i<s.w;i++)wheel.push(s);});
  let lastSkill=null,labLevel=Math.min(7,Math.max(1,(S.lab&&S.lab.level)||1));
  const shr=SHARE[inp.style]||SHARE.balanced;
  const M=inp.mins;
  const plan=[];let studyIdx=0,covered=[],openLeft=open.length;
  for(let i=0;i<totalDays;i++){
    const d=new Date(start);d.setDate(start.getDate()+i);const dow=d.getDay();
    const isLast=i===totalDays-1;
    const day={date:iso(d),dow,tasks:[],rest:false,examDay:!!(inp.examDate&&iso(d)===inp.examDate)};
    if(day.examDay){day.tasks.push({ic:'🎯',t:'পরীক্ষার দিন! হালকা revision করে আত্মবিশ্বাসী থাকো',h:'#revision',min:20});plan.push(day);continue;}
    if(!inp.days.includes(dow)&&!isLast){day.rest=true;plan.push(day);continue;}
    let used=0;const add=(ic,t,h,min,kind)=>{day.tasks.push({ic,t,h,min,kind});used+=min;};
    const isTest=dow===inp.testDay&&studyIdx>=3;
    // warm-up
    if(M>=30&&!isTest){
      const w=[];w.push(['⚡','Warm-up: ৫টি মিশ্র প্রশ্ন','#practice']);w.push(['🔎','Warm-up: ৫টি বাক্যের Tense চেনো','#exam-identify']);w.push(['🔤','Warm-up: Verb forms মনে করো','#verbs']);
      if(openLeft>0)w.push(['🛠','Warm-up: আগের একটি ভুল ঠিক করো','#mistakes']);
      const x=pick(w);add(x[0],x[1],x[2],5,'warm');
    }
    if(isTest||isLast){
      const n=M>=75?30:M>=50?20:10;
      const lastT=covered.slice().reverse().find(l=>l.kind==='tense');
      let eid=isLast&&inp.weeks>=4&&!inp.examDate?'final':(lastT?'t'+lastT.t:'e6');
      if(isLast&&inp.weeks<4)eid='e14';
      const ex=Q.examById(eid);
      add('📝',(isLast?'Final review test: ':'Weekly test: ')+(ex?ex.title:'Mixed Tense Test')+` (${eid==='final'?'১০০':n}টি প্রশ্ন — সংখ্যা বেছে নিন)`,'#exam-'+eid,Math.min(Math.max(15,Math.round(M*.5)),60),'test');
      if(openLeft>0&&M-used>=10){const k=Math.min(openLeft,10);add('🛠',`${k}টি ভুল ঠিক করো (Mistake retake)`,'#mistakes',Math.min(15,M-used),'fix');openLeft=Math.max(0,openLeft-k);}
      if(M-used>=10)add('🧠','Test-এর ভুলগুলো review করো ও নোট নাও','#mistakes',M-used,'rev');
      studyIdx++;plan.push(day);continue;
    }
    // learning
    const learnMin=Math.max(10,Math.round(M*shr.learn));
    let lm=0,todayL=[];
    while(queue.length&&lm<learnMin&&todayL.length<3){const l=queue[0];const e=est(l);if(todayL.length&&lm+e>learnMin+6)break;queue.shift();todayL.push(l);lm+=e;}
    if(todayL.length){
      todayL.forEach((l,ix)=>add(l.kind==='tense'?'📘':'📖','Study: '+l.title+(l.bn?' — '+l.bn:''),'#lesson-'+l.id,Math.min(est(l),Math.max(8,learnMin-(ix?0:0))),'learn'));
      covered.push(...todayL);
      const pm=Math.max(5,Math.round(M*shr.prac/5)*5);
      const l0=todayL[todayL.length-1];
      add('🧪','Practice: '+l0.title+' — Quick Check ও Round','#lesson-'+l0.id,pm,'prac');
    }else{
      // everything done: mastery drills on weakest tenses
      const weak=tenseAcc.map((a,t)=>({t,a})).sort((x,y)=>x.a-y.a||(rnd()-.5)).slice(0,4);const w=pick(weak);
      add('🎯','Mastery drill: '+T[w.t].en+' ('+T[w.t].bn+') — ২০টি প্রশ্ন','#exam-t'+w.t,Math.round(M*.45),'prac');
    }
    // skill block
    if(M>=40||studyIdx%2===1){
      let s=pick(wheel);let g=0;while(s===lastSkill&&g++<8)s=pick(wheel);lastSkill=s;
      let ttl=s.t;if(s.k==='lab')ttl='Sentence Lab Level '+Math.min(7,labLevel+Math.floor(studyIdx/3))+' — নিজে বাক্য বানাও';
      add(s.ic,ttl,s.h,Math.min(Math.max(10,Math.round(M*.2)),M-used>=10?M-used:10),'skill');
    }
    // mistake fixing
    if(openLeft>0&&M-used>=10&&(openLeft>15||studyIdx%2===0||inp.focus.includes('fix'))){
      const k=Math.min(openLeft,10);add('🛠',`${k}টি পুরনো ভুল ঠিক করো`,'#mistakes',Math.min(Math.max(10,Math.round(M*.15)),M-used),'fix');openLeft-=k;
    }
    // balance to the minutes the learner chose
    let diff=M-day.tasks.reduce((s,t)=>s+t.min,0);
    if(diff!==0){const target=day.tasks.find(t=>t.kind==='prac')||day.tasks[day.tasks.length-1];if(target)target.min=Math.max(5,target.min+diff);}
    studyIdx++;plan.push(day);
  }
  // ---- clock times
  plan.forEach(d=>{let c=tmin(inp.time);d.tasks.forEach(t=>{t.at=hm(c);c+=t.min;});});
  const study=plan.filter(d=>!d.rest);
  const lessonsPlanned=new Set(plan.flatMap(d=>d.tasks.filter(t=>t.kind==='learn').map(t=>t.h)));
  const mins=study.reduce((s,d)=>s+d.tasks.reduce((x,t)=>x+t.min,0),0);
  return {days:plan,meta:{studyDays:study.length,mins,lessons:lessonsPlanned.size,tests:study.reduce((s,d)=>s+d.tasks.filter(t=>t.kind==='test').length,0),built:Date.now(),doneAtBuild:doneIds.length}};
}

/* ---------------- state ---------------- */
function R(){const S=ST.S;if(!S.routine)S.routine=null;return S.routine;}
function savePlan(inp,seed){const old=ST.S.routine;const plan=build(inp,seed);ST.S.routine={inputs:inp,seed,plan,checks:{}};ST.save();ST.flush&&ST.flush();return ST.S.routine;}
const ckey=(d,i)=>d.date+'#'+i;
function isDoneTask(r,d,i){const t=d.tasks[i];if(r.checks[ckey(d,i)])return true;if(t.kind==='learn'){const id=(t.h||'').replace('#lesson-','');if(ST.S.done[id])return true;}return false;}
function progress(r){let n=0,c=0;r.plan.days.forEach(d=>d.tasks.forEach((t,i)=>{n++;if(isDoneTask(r,d,i))c++;}));return {n,c,pct:n?Math.round(c/n*100):0};}

/* ---------------- views ---------------- */
const html=(s)=>{const d=document.createElement('div');d.innerHTML=s;return d;};
function form(existing){
  const inp=Object.assign(defaults(),existing||{});
  const chip=(name,val,label,on,type)=>`<label class="pchip"><input type="${type||'checkbox'}" name="${name}" value="${val}" ${on?'checked':''}><span>${label}</span></label>`;
  const m=P.setPage(html(`${P.crumbs([['Home','#home'],['Study Planner']])}
  <div class="hero rt-hero"><h1>🗓 Personal Study Planner</h1><p>আপনার লক্ষ্য, সময় ও এখন পর্যন্ত অগ্রগতি অনুযায়ী আলাদা রুটিন তৈরি হবে। একই তথ্য দিলেও “Regenerate” চাপলে ভিন্নভাবে সাজানো রুটিন পাবেন।</p></div>
  <form id="rt-form" class="card rt-form" autocomplete="off">
   <div class="rt-grid">
    <div><label class="fl">🎯 লক্ষ্য</label><select id="f-goal">${Object.entries(GOALS).map(([k,v])=>`<option value="${k}" ${inp.goal===k?'selected':''}>${v}</option>`).join('')}</select></div>
    <div><label class="fl">📈 বর্তমান লেভেল</label><select id="f-level">${Object.entries(LEVELS).map(([k,v])=>`<option value="${k}" ${inp.level===k?'selected':''}>${v}</option>`).join('')}</select></div>
    <div><label class="fl">⏱ প্রতিদিন কত সময়?</label><select id="f-mins">${[20,30,45,60,75,90,120].map(m=>`<option value="${m}" ${inp.mins===m?'selected':''}>${m} মিনিট</option>`).join('')}</select></div>
    <div><label class="fl">⏰ পড়া শুরুর সময়</label><input type="time" id="f-time" value="${inp.time}"></div>
    <div><label class="fl">📅 শুরুর তারিখ</label><input type="date" id="f-start" value="${inp.start}"></div>
    <div><label class="fl">🗓 কত সপ্তাহের প্ল্যান?</label><select id="f-weeks">${[1,2,3,4,6,8,12].map(w=>`<option value="${w}" ${inp.weeks===w?'selected':''}>${w} সপ্তাহ</option>`).join('')}</select></div>
    <div><label class="fl">🏁 পরীক্ষার তারিখ (ঐচ্ছিক)</label><input type="date" id="f-exam" value="${inp.examDate||''}"><div class="muted small">দিলে প্ল্যান ওই তারিখ পর্যন্ত হবে</div></div>
    <div><label class="fl">🧩 শেখার ধরন</label><select id="f-style">${Object.entries(STYLES).map(([k,v])=>`<option value="${k}" ${inp.style===k?'selected':''}>${v}</option>`).join('')}</select></div>
   </div>
   <label class="fl">📆 কোন কোন দিন পড়বেন?</label>
   <div class="pchips" id="f-days">${[6,0,1,2,3,4,5].map(d=>chip('day',d,DOWBN[d]+' ('+DOW[d]+')',inp.days.includes(d))).join('')}</div>
   <label class="fl">🧪 সাপ্তাহিক টেস্টের দিন</label>
   <select id="f-test">${[6,0,1,2,3,4,5].map(d=>`<option value="${d}" ${inp.testDay===d?'selected':''}>${DOWBN[d]} (${DOW[d]})</option>`).join('')}</select>
   <label class="fl">🔎 কোন বিষয়ে বেশি জোর দিতে চান? (একাধিক বাছুন)</label>
   <div class="pchips" id="f-focus">${Object.entries(FOCUS).map(([k,v])=>chip('focus',k,v,inp.focus.includes(k))).join('')}</div>
   <div class="row" style="margin-top:18px"><button class="btn" type="submit">✨ আমার রুটিন তৈরি করো</button>${existing?'<a class="btn ghost" href="#routine">Cancel</a>':''}</div>
   <p class="muted small">রুটিনটি আপনার অগ্রগতি (শেষ করা লেসন, খোলা ভুল, Tense-ভিত্তিক ফলাফল) দেখে তৈরি হয়।</p>
  </form>`));
  const summary=document.createElement('aside');summary.className='plan-preview'
  const f=m.querySelector('#rt-form');f.prepend(summary)
  function preview(){
    const mins=+f.querySelector('#f-mins').value,w=+f.querySelector('#f-weeks').value
    summary.innerHTML='<strong>'+mins+' মিনিট</strong><span>প্রতি সেশন</span><strong>'+w+' সপ্তাহ</strong><span>পরিকল্পনার মেয়াদ</span><strong>'+f.querySelector('#f-time').value+'</strong><span>শুরুর সময়</span>'
  }
  f.addEventListener('input',preview);preview()
  m.querySelector('#rt-form').onsubmit=(e)=>{e.preventDefault();
    const days=[...m.querySelectorAll('#f-days input:checked')].map(x=>+x.value);
    if(!days.length){toast('অন্তত একটি পড়ার দিন বাছুন');return;}
    const v=(id)=>m.querySelector(id).value;
    const o={goal:v('#f-goal'),level:v('#f-level'),days,mins:+v('#f-mins'),time:v('#f-time')||'19:00',weeks:+v('#f-weeks'),start:v('#f-start')||iso(new Date()),examDate:v('#f-exam'),focus:[...m.querySelectorAll('#f-focus input:checked')].map(x=>x.value),style:v('#f-style'),testDay:+v('#f-test')};
    if(o.examDate&&parse(o.examDate)<parse(o.start)){toast('পরীক্ষার তারিখ শুরুর তারিখের পরে হতে হবে');return;}
    savePlan(o,0);toast('✅ রুটিন তৈরি হয়েছে');P.routine();};
}

function weekOf(r,date){const s=parse(r.plan.days[0].date);return Math.floor((parse(date)-s)/864e5/7);}
let viewWeek=null;
P.routine=function(){
  const r=R();if(!r||!r.plan){form();return;}
  const today=iso(new Date());const pr=progress(r);const days=r.plan.days;const weeks=Math.ceil(days.length/7);
  let wk=viewWeek!=null?viewWeek:Math.max(0,Math.min(weeks-1,days.some(d=>d.date===today)?weekOf(r,today):(today<days[0].date?0:weeks-1)));
  viewWeek=wk;
  const inp=r.inputs;const meta=r.plan.meta;
  const todayD=days.find(d=>d.date===today);
  const dayCard=(d)=>{const dt=parse(d.date);const isT=d.date===today;
    if(d.rest)return `<div class="rt-day rest ${isT?'today':''}"><div class="rt-dh"><b>${fmtD(dt)}</b><span class="chip">😌 বিশ্রাম / হালকা পড়া</span></div></div>`;
    const tot=d.tasks.reduce((s,t)=>s+t.min,0);
    return `<div class="rt-day ${isT?'today':''}"><div class="rt-dh"><b>${fmtD(dt)}</b>${isT?'<span class="chip g">আজ</span>':''}<span class="muted small">${ampm(d.tasks[0]?d.tasks[0].at:inp.time)} · ${tot} মিনিট</span></div>
     ${d.tasks.map((t,i)=>{const done=isDoneTask(r,d,i);return `<div class="rt-task k-${t.kind||'x'} ${done?'done':''}"><label class="rt-ck"><input type="checkbox" data-k="${ckey(d,i)}" ${done?'checked':''}><span></span></label><span class="rt-ic">${t.ic}</span><div class="rt-tt"><div>${esc(t.t)}</div><div class="muted small">${t.at} · ${t.min} মিনিট</div></div><a class="btn sm ghost" href="${t.h}">খুলুন →</a></div>`;}).join('')}</div>`;};
  const m=P.setPage(html(`${P.crumbs([['Home','#home'],['Study Planner']])}
  <div class="hero rt-hero"><h1>🗓 আমার স্টাডি রুটিন</h1><p>${esc(GOALS[inp.goal]||'')} · প্রতিদিন ${inp.mins} মিনিট · ${ampm(inp.time)} থেকে · ${inp.days.map(d=>DOWBN[d]).join(', ')}</p>
   <div class="rt-bar"><div style="width:${pr.pct}%"></div></div><div class="small">${pr.c}/${pr.n} টাস্ক সম্পন্ন · ${pr.pct}%</div></div>
  <div class="rt-stats"><div class="card"><b>${meta.studyDays}</b><span>পড়ার দিন</span></div><div class="card"><b>${Math.round(meta.mins/60*10)/10}</b><span>মোট ঘণ্টা</span></div><div class="card"><b>${meta.lessons}</b><span>লেসন</span></div><div class="card"><b>${meta.tests}</b><span>টেস্ট</span></div></div>
  <details class="plan-tools"><summary>রুটিন বদলান ও ডাউনলোড করুন</summary><div class="row rt-actions"><button class="btn" id="rt-regen">🔀 নতুন ধাঁচে সাজাও</button><button class="btn ghost" id="rt-rebuild">🔄 অগ্রগতি দেখে আপডেট</button><button class="btn ghost" id="rt-edit">✏️ তথ্য বদলাও</button><button class="btn ghost" id="rt-img">🖼 এই সপ্তাহের ছবি</button><button class="btn ghost" id="rt-ics">📅 Calendar (.ics)</button><button class="btn ghost" id="rt-del">🗑 মুছে ফেলো</button></div>
  </details><div class="rt-weeks">${[...Array(weeks)].map((_,i)=>`<button class="pchip-b ${i===wk?'on':''}" data-w="${i}">সপ্তাহ ${i+1}</button>`).join('')}</div>
  <div class="rt-list">${days.slice(wk*7,wk*7+7).map(dayCard).join('')}</div>
  <p class="muted small">“নতুন ধাঁচে সাজাও” একই তথ্য থেকে ভিন্ন ক্রম ও ভিন্ন অনুশীলন ব্লক দেয়। “অগ্রগতি দেখে আপডেট” শেষ করা লেসন ও নতুন ভুল ধরে রুটিন নতুন করে হিসাব করে (টিক চিহ্ন রিসেট হয়)।</p>`));
  m.querySelectorAll('.rt-ck input').forEach(c=>c.onchange=()=>{r.checks[c.dataset.k]=c.checked;ST.save();P.routine();});
  m.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{viewWeek=+b.dataset.w;P.routine();});
  m.querySelector('#rt-regen').onclick=()=>{savePlan(inp,r.seed+1);toast('নতুন ধাঁচে রুটিন সাজানো হয়েছে');P.routine();};
  m.querySelector('#rt-rebuild').onclick=()=>{savePlan(inp,r.seed);toast('অগ্রগতি অনুযায়ী আপডেট হয়েছে');P.routine();};
  m.querySelector('#rt-edit').onclick=()=>{form(inp);Desk.render('routine')};
  m.querySelector('#rt-del').onclick=async()=>{if(await UI.confirmBox('রুটিনটি মুছে ফেলবেন?','মুছুন','না')){ST.S.routine=null;ST.save();viewWeek=null;P.routine();}};
  m.querySelector('#rt-ics').onclick=()=>P.routineIcs();
  m.querySelector('#rt-img').onclick=()=>P.routineImage(wk);
};

/* ---------------- downloads ---------------- */
P.routineIcs=async function(){
  const r=R();if(!r)return;const pad=(n)=>String(n).padStart(2,'0');
  const stamp=(dateIso,hhmm)=>dateIso.replace(/-/g,'')+'T'+hhmm.replace(':','')+'00';
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ninja Grammar//Study Planner//EN','CALSCALE:GREGORIAN'];
  r.plan.days.filter(d=>!d.rest&&d.tasks.length).forEach(d=>{
    const first=d.tasks[0].at;const tot=d.tasks.reduce((s,t)=>s+t.min,0);const endM=tmin(first)+tot;
    const desc=d.tasks.map(t=>t.at+' '+t.t.replace(/[,;\n]/g,' ')+' ('+t.min+' min)').join('\\n');
    L.push('BEGIN:VEVENT','UID:tm12-'+d.date+'@masterclass','DTSTAMP:'+stamp(iso(new Date()),'00:00'),'DTSTART:'+stamp(d.date,first),'DTEND:'+stamp(d.date,hm(endM)),'SUMMARY:12 Tenses study session','DESCRIPTION:'+desc,'END:VEVENT');
  });
  L.push('END:VCALENDAR');
  const nm=String((ST.S.profile&&ST.S.profile.name)||'learner').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-')||'learner';
  await P.download(nm+'-study-plan.ics',new Blob([L.join('\r\n')],{type:'text/calendar'}));
};
P.routineImage=async function(wk){
  const r=R();if(!r)return;const days=r.plan.days.slice(wk*7,wk*7+7);const name=(ST.S.profile&&ST.S.profile.name)||'Learner';
  const FF="'Hind Siliguri','Inter',system-ui,sans-serif";const W=1080;
  let lines=0;days.forEach(d=>{lines+=1+(d.rest?1:d.tasks.length);});
  const H=Math.max(1500,230+lines*44+days.length*26+80);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#EDF3F1';x.fillRect(0,0,W,H);
  const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#0B4744');g.addColorStop(1,'#0F766E');x.fillStyle=g;x.fillRect(0,0,W,170);
  x.fillStyle='#fff';x.font='800 44px '+FF;x.fillText('My Study Routine — Week '+(wk+1),40,70);
  x.font='500 26px '+FF;x.fillText(name+' · '+r.inputs.mins+' min/day · '+ampm(r.inputs.time),40,115);
  x.fillStyle='#FBBF24';x.font='600 22px '+FF;x.fillText('Ninja Grammar · Produced by MD TANVIR HOSSAIN',40,150);
  let y=200;
  const clip=(s,max)=>{let t=s;while(x.measureText(t).width>max&&t.length>4)t=t.slice(0,-2);return t===s?s:t+'…';};
  days.forEach(d=>{
    const rows=1+(d.rest?1:d.tasks.length);const hh=rows*44+14;
    x.fillStyle='#fff';x.beginPath();x.roundRect(30,y,W-60,hh,18);x.fill();
    x.fillStyle=d.rest?'#94A3B8':'#F59E0B';x.fillRect(30,y+10,8,hh-20);
    x.fillStyle='#0F4C49';x.font='800 28px '+FF;x.fillText(fmtD(parse(d.date)),56,y+38);
    let yy=y+38+44;
    if(d.rest){x.fillStyle='#64748B';x.font='500 24px '+FF;x.fillText('বিশ্রাম / হালকা পড়া',56,yy-4);}
    else d.tasks.forEach((t,i)=>{x.fillStyle=t.kind==='test'?'#EA580C':'#1F2A44';x.font='500 24px '+FF;x.fillText(clip(t.at+'  '+t.t,W-210),56,yy-4);x.fillStyle='#64748B';x.textAlign='right';x.fillText(t.min+' min',W-56,yy-4);x.textAlign='left';yy+=44;});
    y+=hh+14;
  });
  x.fillStyle='#64748B';x.font='500 20px '+FF;x.fillText('Generated '+new Date().toLocaleDateString(),40,H-28);
  const blob=await new Promise(res=>c.toBlob(res,'image/png'));
  const nm=String(name).replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-')||'learner';
  await P.download(nm+'-study-routine-week'+(wk+1)+'.png',blob);
};
P.routineDownloadItem=()=>{const r=R();return !!r;};

/* ---------------- home widget ---------------- */
const oh=P.home;
P.home=function(){oh.apply(this,arguments);try{
  const r=R();const m=document.getElementById('main');const today=iso(new Date());
  let body='';
  if(!r||!r.plan)body=`<h3 style="margin-top:0">🗓 আপনার স্টাডি রুটিন</h3><p class="muted">সময়, লক্ষ্য ও লেভেল দিলে আপনার জন্য আলাদা রুটিন তৈরি হবে।</p><a class="btn" href="#routine">রুটিন বানাও</a>`;
  else{const d=r.plan.days.find(x=>x.date===today);const pr=progress(r);
    body=`<h3 style="margin-top:0">🗓 আজকের রুটিন</h3>`+(!d?`<p class="muted">আজকের তারিখ প্ল্যানের বাইরে। <a href="#routine">রুটিন দেখুন বা নতুন বানান</a></p>`:d.rest?`<p>😌 আজ বিশ্রামের দিন। চাইলে হালকা revision করুন।</p>`:d.tasks.map((t,i)=>`<a class="lrow" href="${t.h}"><span class="ck ${isDoneTask(r,d,i)?'on':''}">${isDoneTask(r,d,i)?'✓':''}</span><span>${t.ic} ${esc(t.t)}</span><span class="muted small" style="margin-left:auto">${t.at} · ${t.min}m</span></a>`).join(''))+`<div class="row" style="margin-top:10px"><a class="btn sm" href="#routine">পুরো রুটিন (${pr.pct}%)</a></div>`;}
  const card=document.createElement('div');card.className='card rt-home';card.innerHTML=body;
  const anchor=m.querySelector('.hero');if(anchor&&anchor.nextSibling)anchor.parentNode.insertBefore(card,anchor.nextSibling);else m.appendChild(card);
}catch(e){console.error(e);}};
})(window);
