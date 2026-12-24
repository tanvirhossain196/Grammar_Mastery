/* Persistent learner state (localStorage, guest mode) + statistics. All numbers come from real activity. */
(function(G){
'use strict';
const E=G.TM_ENGINE,D=G.TM_DATA,Q=G.TM_Q,F=G.TM_FOUND;
const KEY='tm12_state_v1';
const blank=()=>({v:1,profile:null,theme:null,done:{},bookmarks:{},favs:{},notes:{},attempts:[],mistakes:[],exams:[],activity:{},goal:10,paused:null,badgesSeen:{},created:Date.now()});
let S=blank();let ok=true;
function load(){try{const r=localStorage.getItem(KEY);if(r){const p=JSON.parse(r);S=Object.assign(blank(),p);}}catch(e){ok=false;}return S;}
let timer=null;
function save(){clearTimeout(timer);timer=setTimeout(flush,150);}
function flush(){try{const json=JSON.stringify(S);if(Sync.online)Sync.save(json);else localStorage.setItem(KEY,json);}catch(e){if(ok)window.TM_UI?.toast('Storage full · নতুন ফল সেভ হয়নি। রিপোর্ট ডাউনলোড করে রাখুন।');ok=false;}}
const dk=(d)=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
/* lessons */
const LESSONS=[];
['what','sov','verbforms','helping','be','have','do','forms','master','translate'].forEach((id,i)=>LESSONS.push({id,n:i+1,title:F[id].title,bn:F[id].bn,kind:'found',grp:'found'}));
for(let t=0;t<12;t++)LESSONS.push({id:'t'+t,n:11+t,title:E.T[t].en+' Tense',bn:E.T[t].bn+' কাল',kind:'tense',t,grp:E.T[t].grp});
LESSONS.push({id:'comparison',n:23,title:F.comparison.title,bn:F.comparison.bn,kind:'found',grp:'found'},{id:'cheat',n:24,title:F.cheat.title,bn:F.cheat.bn,kind:'found',grp:'found'},
 {id:'practice',n:25,title:'Practice Exercises',bn:'অনুশীলনী (৩৪টি প্রশ্ন)',kind:'page',grp:'found'},{id:'answers',n:26,title:'Answer Key with Explanations',bn:'উত্তরমালা ও ব্যাখ্যা',kind:'page',grp:'found'});
const lessonById=id=>LESSONS.find(l=>l.id===id);
const FOUND_TYPE={person:'sov',svo:'sov'};
function chapterOf(q,src,cat){
  let m=/^r:([a-z0-9]+):/.exec(src||'');if(m&&lessonById(m[1]))return m[1];
  m=/^tp:(\d+)/.exec(src||'');if(m)return 't'+m[1];
  if(FOUND_TYPE[q.type])return FOUND_TYPE[q.type];
  if(q.t>=0&&q.t<12)return 't'+q.t;
  return E.CAT_LESSON[cat]||'comparison';}
const WHERE={lab:'Sentence Lab',pdfex:'Practice Exercises (PDF)',retake:'Mistake retake',mixed:'Mixed practice',verbs:'Verb Forms practice',similar:'Similar question',exam:'Exam',practice:'Practice'};
function whereOf(src,label){if(label)return label;if(/^r:/.test(src||''))return 'Lesson practice';if(/^tp:/.test(src||''))return 'Tense practice';return WHERE[src]||'Practice';}
function mistakeChapter(m){if(m.guideQuestion?.bookId!=null)return "book-"+(PDF_ITEMS[m.guideQuestion.bookId][0]-1);if(m.guideQuestion?.type==="bangla")return "bangla-"+m.guideQuestion.unit;if(m.guideQuestion)return "topic-"+m.guideQuestion.guide;return m.ch&&lessonById(m.ch)?m.ch:chapterOf(m,m.src,m.cat);}
function record(q,fb,src,label){
  const sc=fb.score||0;const day=dk();
  S.attempts.push({ts:Date.now(),t:q.t,type:q.type,sc,cat:fb.correct?null:fb.cat,src:src||'practice'});
  if(S.attempts.length>6000)S.attempts=S.attempts.slice(-5000);
  S.activity[day]=(S.activity[day]||0)+1;
  if(sc<1){
    const cat=fb.cat||'tense';
    S.mistakes.push({original:q.guide==null&&q.type!=="bangla"?JSON.parse(JSON.stringify(q)):undefined,guideQuestion:q.type==="bangla"||q.guide!=null?q:undefined,id:Date.now()+''+Math.floor(Math.random()*999),ts:Date.now(),t:q.t,type:q.type,cat,ch:chapterOf(q,src,cat),src:src||'practice',where:whereOf(src,label),yours:String(fb.yours||'').slice(0,240),answer:String(fb.answer||'').slice(0,240),prompt:q.prompt,stem:q.stem||'',bn:fb.bn||'',why:String(fb.why||'').slice(0,500),rule:fb.rule||'',fixed:false});
    if(S.mistakes.length>1600)S.mistakes=S.mistakes.slice(-1500);
  } else if(q.fromMistake){const m=S.mistakes.find(x=>x.id===q.fromMistake);if(m)m.fixed=true;}
  save();
}
function stats(){
  const a=S.attempts;const n=a.length;const sum=a.reduce((s,x)=>s+x.sc,0);const correct=a.filter(x=>x.sc>=1).length;
  const per=[...Array(12)].map(()=>({n:0,s:0}));a.forEach(x=>{if(x.t>=0&&x.t<12){per[x.t].n++;per[x.t].s+=x.sc;}});
  const tense=per.map((p,i)=>({t:i,n:p.n,acc:p.n?Math.round(p.s/p.n*100):null}));
  const withData=tense.filter(x=>x.n>=3);const strong=withData.length?withData.reduce((m,x)=>x.acc>m.acc?x:m):null;const weak=withData.length?withData.reduce((m,x)=>x.acc<m.acc?x:m):null;
  const ex=S.exams;const pcts=ex.map(e=>e.pct);
  const doneN=LESSONS.filter(l=>S.done[l.id]).length;
  const cats={};S.mistakes.forEach(m=>{cats[m.cat]=(cats[m.cat]||0)+1;});
  const topCat=Object.entries(cats).sort((x,y)=>y[1]-x[1])[0];
  // streak
  let streak=0;const d=new Date();if(!S.activity[dk(d)])d.setDate(d.getDate()-1);while(S.activity[dk(d)]){streak++;d.setDate(d.getDate()-1);}
  const week=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);week.push({d:x,label:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][x.getDay()],n:S.activity[dk(x)]||0});}
  const finalBest=Math.max(0,...ex.filter(e=>e.id==='final').map(e=>e.pct));
  return {n,correct,wrong:n-correct,acc:n?Math.round(sum/n*100):0,tense,strong,weak,exams:ex.length,best:pcts.length?Math.max(...pcts):0,avg:pcts.length?Math.round(pcts.reduce((x,y)=>x+y,0)/pcts.length):0,
    doneN,totalL:LESSONS.length,completion:Math.round(doneN/LESSONS.length*100),cats,topCat,streak,week,today:S.activity[dk()]||0,marks:ex.reduce((s,e)=>s+e.score,0),maxMarks:ex.reduce((s,e)=>s+e.max,0),finalBest,
    courseDone:doneN===LESSONS.length&&finalBest>=80};
}
function levelName(st){const c=st.completion,a=st.acc;if(!st.n&&!c)return 'Beginner';if(c>=100&&a>=80)return 'Master';if(c>=70&&a>=70)return 'Advanced';if(c>=35||(st.n>=50&&a>=60))return 'Intermediate';if(c>=10||st.n>=15)return 'Elementary';return 'Beginner';}
const BADGES=[
 {id:'first',ic:'🌱',t:'First Step',d:'Complete your first lesson',f:(s)=>s.doneN>=1},
 {id:'five',ic:'📚',t:'Bookworm',d:'Complete 5 lessons',f:(s)=>s.doneN>=5},
 {id:'present',ic:'🔵',t:'Present Master',d:'Complete all 4 present-tense lessons',f:()=>[0,1,2,3].every(t=>S.done['t'+t])},
 {id:'past',ic:'🟠',t:'Past Master',d:'Complete all 4 past-tense lessons',f:()=>[4,5,6,7].every(t=>S.done['t'+t])},
 {id:'future',ic:'🟢',t:'Future Master',d:'Complete all 4 future-tense lessons',f:()=>[8,9,10,11].every(t=>S.done['t'+t])},
 {id:'q100',ic:'💯',t:'Century',d:'Answer 100 questions',f:(s)=>s.n>=100},
 {id:'q500',ic:'🚀',t:'Question Crusher',d:'Answer 500 questions',f:(s)=>s.n>=500},
 {id:'exam1',ic:'📝',t:'Test Taker',d:'Finish your first exam',f:(s)=>s.exams>=1},
 {id:'p80',ic:'🏅',t:'80% Club',d:'Score 80% or more in an exam',f:(s)=>s.best>=80},
 {id:'perfect',ic:'🌟',t:'Perfect Score',d:'Score 100% in an exam',f:(s)=>s.best>=100},
 {id:'s3',ic:'🔥',t:'3-Day Streak',d:'Learn 3 days in a row',f:(s)=>s.streak>=3},
 {id:'s7',ic:'⚡',t:'7-Day Streak',d:'Learn 7 days in a row',f:(s)=>s.streak>=7},
 {id:'fixer',ic:'🛠',t:'Mistake Fixer',d:'Correct 10 previous mistakes',f:()=>S.mistakes.filter(m=>m.fixed).length>=10},
 {id:'final',ic:'🎓',t:'Grand Finalist',d:'Score 80%+ in the Grand Final Examination',f:(s)=>s.finalBest>=80},
 {id:'course',ic:'🏆',t:'Course Complete',d:'All 26 chapters done and Grand Final ≥ 80%',f:(s)=>s.courseDone}];
function badges(){const st=stats();return BADGES.map(b=>Object.assign({},b,{got:!!b.f(st)}));}
/* recommendations from real mistakes */
function recommend(){
  const st=stats();const out=[];
  Object.entries(st.cats).sort((a,b)=>b[1]-a[1]).slice(0,3).forEach(([c,n])=>{const l=E.CAT_LESSON[c];out.push({lesson:l,why:`${E.CAT_BN[c]} — ${n}টি ভুল`});});
  if(st.weak&&st.weak.acc<80)out.push({lesson:'t'+st.weak.t,why:`সবচেয়ে দুর্বল Tense: ${E.T[st.weak.t].en} (${st.weak.acc}%)`});
  const seen=new Set();return out.filter(o=>o.lesson&&lessonById(o.lesson)&&!seen.has(o.lesson)&&seen.add(o.lesson));
}
G.TM_STORE={chapterOf,mistakeChapter,get S(){return S;},set S(v){S=v;},load,save,flush,dk,LESSONS,lessonById,record,stats,levelName,badges,recommend,reset(){S=blank();flush();},get ok(){return ok;}};
})(window);
