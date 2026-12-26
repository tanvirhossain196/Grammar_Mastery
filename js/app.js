/* Router, navigation, theme, search, onboarding */
(function(G){
'use strict';
const E=G.TM_ENGINE,ST=G.TM_STORE,UI=G.TM_UI,P=G.TM_PAGES,Q=G.TM_Q;const {h,esc,toast,modal}=UI;
const $=(s)=>document.querySelector(s);
const NAV=[['home','🏠','Home','হোম'],['learn','📘','Tense','কাল'],['contexts','◈','Parts of Speech','পদ পরিচয়'],['bangla','অ','বাংলা ব্যাকরণ','পাঠ ও পরীক্ষা'],['vocab','📚','Vocabulary','শব্দভাণ্ডার'],['speak','🎙','Speaking','কথা বলো'],['tap','◎','Tap & Prove','বাক্য বিশ্লেষণ'],['practice','🧪','Practice','অনুশীলন'],['exams','📝','Exams','পরীক্ষা'],['lab','✍','Sentence Lab','বাক্য গঠন'],['routine','🗓','Study Planner','স্টাডি রুটিন'],['mistakes','🛠','My Mistakes','আমার ভুল'],['history','◴','Test History','পরীক্ষার ইতিহাস'],['progress','📊','Progress','অগ্রগতি'],['about','ℹ','About','পরিচিতি']];
const BOT=['home','learn','practice','exams','progress'];
const section=(hash)=>{const k=(hash||'home').split('-')[0];return {postests:'contexts',attempt:'history',course:'learn',subject:'contexts',topic:'contexts',lesson:'learn',exam:'exams',result:'exams',review:'exams',verbs:'practice',identify:'exams',revision:'learn',vtest:'vocab'}[k]||k;};
function theme(){return ST.S.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');}
function applyTheme(){document.documentElement.setAttribute('data-theme',theme());}
function toggleTheme(){ST.S.theme=theme()==='dark'?'light':'dark';ST.save();applyTheme();}
function chrome(){
  const side=$('#side');
  const link=(k,ic,en,bn)=>`<a href="#${k}" data-nav="${k}" data-tip="${en}" title="${en}"><span class="ic">${ic}</span><span class="lbl">${en}${bn?`<small>${bn}</small>`:''}</span></a>`;
  side.innerHTML=`<div class="side-head"><div class="wordmark"><img src="logo.svg" width="36" alt=""><strong>Ninja <em>Grammar</em></strong></div><button class="side-toggle" id="side-toggle" aria-label="Toggle sidebar" aria-expanded="true"><svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 3v18"/></svg></button></div>`+NAV.map(n=>link(n[0],n[1],n[2],n[3])).join('')+`<div class="sep">Tools</div>`+link('revision','🔁','Revision Center','')+link('verbs','🔤','Verb Forms','')+link('exam-identify','🎯','Identify the Tense','')+link('profile','👤','Profile','')+link('study','◈','Smart Study','ভর্তি প্রস্তুতি')+link('studio','⚙','Admin','কনটেন্ট ও রিপোর্ট');
  document.querySelectorAll('#side a').forEach(a=>{if(a.dataset.nav==='exam-identify')a.dataset.nav='identify';});
  $('#bottom').innerHTML=BOT.map(k=>{const n=NAV.find(x=>x[0]===k);return `<a href="#${k}" data-nav="${k}"><span>${n[1]}</span>${n[2]}</a>`;}).join('');
  $('#side-toggle').onclick=toggleSide;
  const p=ST.S.profile;const av=$('#top-avatar');av.innerHTML=p&&p.photo?`<img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:esc(((p&&p.name)||'L')[0].toUpperCase());
  Design.nav();syncSide();P.refreshChrome();markNav();
}
const mobile=()=>innerWidth<=860;
function syncSide(){const app=$('.app');if(!mobile())app.classList.toggle('collapsed',!!ST.S.rail);else app.classList.remove('collapsed');const open=$('#side').classList.contains('open');const t=$('#side-toggle');if(t)t.setAttribute('aria-expanded',String(mobile()?open:!ST.S.rail));const bd=$('#backdrop');if(bd)bd.classList.toggle('on',mobile()&&open);}
function toggleSide(){if(mobile())$('#side').classList.toggle('open');else{ST.S.rail=!ST.S.rail;ST.save();}syncSide();}
function markNav(){const hid=location.hash.slice(1);const s=hid==='exam-identify'?'identify':section(hid);document.querySelectorAll('[data-nav]').forEach(a=>{const k=a.dataset.nav;a.classList.toggle('on',k===s||k===hid.split('-')[0]&&['revision','verbs','identify','profile'].includes(k)||(k==='identify'&&hid==='exam-identify'));if(k===s||a.classList.contains('on'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
const ROUTES={speak:Skills.speak,tap:Skills.tap,'tap-history':Skills.tap,drills:Skills.drills,home:()=>P.home(),learn:()=>Tests.tenses(),course:()=>P.learn(),history:()=>Tests.list(),postests:()=>Tests.pos(),practice:()=>P.practice(),exams:()=>P.exams(),lab:()=>P.lab(),routine:()=>P.routine(),vocab:()=>P.vocab(),mistakes:()=>P.mistakes(),progress:()=>P.progress(),about:()=>P.about(),revision:()=>P.revision(),verbs:()=>P.verbs(),profile:()=>P.profile(),identify:()=>{location.replace('#exam-identify');}};
function route(){
  let hash=decodeURIComponent(location.hash.slice(1))||'home';
  Ninja.leave();if(P._cleanup){P._cleanup();P._cleanup=null;}
  $('#side').classList.remove('open');syncSide();$('#search-results').style.display='none';
  $('#main').dataset.sec=hash==='exam-identify'?'exams':/^(result|review)-/.test(hash)?'result':/^exam-/.test(hash)?'exams':({revision:'revision',verbs:'verbs',profile:'profile'}[hash]||section(hash));
  const m=hash.match(/^(lesson|exam|result|review)-(.+)$/);
  const vm=hash.match(/^(vocab|vtest)-(.+)$/);
  try{
    if(Arena.enter(hash)||Smart.route(hash)){}else if(hash==='bangla')Textbook.library();else if(/^book-[0-9]+$/.test(hash))Textbook.read(+hash.slice(5));else if(hash==='bnextra')Bangla.home();else if(/^bangla-\d+$/.test(hash))Bangla.lesson(+hash.slice(7));else if(hash==='bnhistory')Tests.list('বাংলা ব্যাকরণ');else if(hash.startsWith('postests-'))Tests.pos(hash.slice(9));else if(hash.startsWith('attempt-'))Tests.review(hash.slice(8));else if(hash==='contexts'||hash.startsWith('subject-'))Guide.library(hash.slice(8));else if(/^topic-\d+$/.test(hash))Guide.topic(+hash.slice(6));else if(hash.startsWith("continue-"))Ninja.resume(hash.slice(9));else if(vm){if(vm[1]==='vocab')P.vocabCat(vm[2]);else P.vocabTest(vm[2]);}
    else if(m){const k=m[1],id=m[2];if(k==='lesson')P.lesson(id);else if(k==='exam')P.exam(id);else P.result(id);}
    else if(ROUTES[hash])ROUTES[hash]();else P.notFound();
  }catch(e){console.error(e);P.setPage(`<div class="card"><h2>Something went wrong</h2><p class="muted">এই পেজটি দেখাতে সমস্যা হয়েছে। হোমে ফিরে যান।</p><a class="btn" href="#home">Home</a></div>`);}
  Ninja.track(hash);Design.page();Tests.decorate(hash);Smart.decorate(hash);Recall.reset(hash);Arena.links(hash);StudyTime.render(hash);Desk.render(hash);
  markNav();$('#main').focus({preventScroll:true});
}
/* search */
function initSearch(){const inp=$('#search-input'),box=$('#search-results');
  const run=()=>{const r=[...Textbook.lookup(inp.value),...P.search(inp.value)];box.hidden=!inp.value.trim();box.style.display=inp.value.trim()?'block':'none';box.innerHTML=r.length?r.map(x=>`<a href="${x.h}"><b>${esc(x.t)}</b><br><span class="muted small">${esc(x.s)}</span></a>`).join(''):`<div style="padding:12px" class="muted">কিছু পাওয়া যায়নি। অন্য শব্দ লিখে দেখুন।</div>`;};
  inp.oninput=run;$('#search-form').onsubmit=(e)=>{e.preventDefault();const r=[...Textbook.lookup(inp.value),...P.search(inp.value)];if(r[0]){location.hash=r[0].h;inp.value='';box.style.display='none';}};
  document.addEventListener('click',(e)=>{if(!e.target.closest('.search'))box.style.display='none';});}
/* onboarding */
function onboarding(){
  const htmlStr=`<h2 style="margin-top:0">স্বাগতম! Ninja Grammar-এ</h2><p class="muted">কয়েকটি তথ্য দিন—অ্যাকাউন্ট লাগবে না। ড্যাশবোর্ডে অ্যাকাউন্ট খুললে অন্য ডিভাইস থেকেও শিখতে পারবেন।</p><label for="ob-name"><b>Full name · নাম</b></label><input id="ob-name" maxlength="40" placeholder="Your name"><label for="ob-goal" style="display:block;margin-top:10px"><b>Learning goal</b></label><select id="ob-goal"><option>Speak confidently</option><option>Pass exams (SSC/HSC/IELTS…)</option><option>Improve writing</option><option>Build grammar foundation</option></select><label for="ob-lvl" style="display:block;margin-top:10px"><b>Starting level</b></label><select id="ob-lvl"><option>Beginner</option><option>Elementary</option><option>Intermediate</option><option>Advanced</option></select><label style="display:block;margin-top:10px"><b>Profile photo (optional)</b></label><input id="ob-photo" type="file" accept="image/*"><div class="row" style="margin-top:16px"><button class="btn" id="ob-go">Start learning ▶</button></div>`;
  const mo=modal(htmlStr,{sticky:true});const body=mo.el;let photo=null;
  if(Sync.online){
    const box=document.createElement('div');body.appendChild(box);Sync.controls(box)
  }
  body.querySelector('#ob-photo').onchange=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');const s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,160,160);photo=c.toDataURL('image/jpeg',.8);};im.src=r.result;};r.readAsDataURL(f);};
  body.querySelector('#ob-go').onclick=()=>{const name=body.querySelector('#ob-name').value.trim();if(!name){toast('অনুগ্রহ করে নাম লিখুন');return;}ST.S.profile={name,goal:body.querySelector('#ob-goal').value,level:body.querySelector('#ob-lvl').value,photo,since:Date.now()};ST.save();ST.flush();mo.close();chrome();route();};
}

/* full screen + install */
function isFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement)||document.body.classList.contains('focus');}
function syncFs(){const b=$('#btn-fs');if(b){b.textContent=isFs()?'🗗':'⛶';b.title=isFs()?'Exit full screen':'Full screen';}}
function toggleFs(){
  const d=document,el=d.documentElement;
  if(d.body.classList.contains('focus')){d.body.classList.remove('focus');syncFs();return;}
  if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return;}
  const rq=el.requestFullscreen||el.webkitRequestFullscreen;
  const focus=()=>{d.body.classList.add('focus');syncFs();toast('Full screen mode — বের হতে ⛶ চাপুন বা Esc');};
  if(!rq){focus();return;}
  try{const r=rq.call(el);if(r&&r.catch)r.catch(focus);}catch(e){focus();}
}
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();deferredInstall=e;});
window.addEventListener('appinstalled',()=>{deferredInstall=null;toast('✅ App installed');});
function installApp(){
  if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.finally(()=>{deferredInstall=null;});return;}
  const ua=navigator.userAgent||'';const ios=/iPhone|iPad|iPod/.test(ua),and=/Android/.test(ua);
  const row=(ic,t,d)=>`<div class="ins-row"><span>${ic}</span><div><b>${t}</b><div class="muted small">${d}</div></div></div>`;
  const mo=modal(`<h2 style="margin-top:0">📲 অ্যাপ হিসেবে ইনস্টল করুন</h2>
   <p class="muted">ফোন, ল্যাপটপ ও ডেক্সটপে ব্রাউজার থেকেই অ্যাপের মতো ব্যবহার করা যায়। ইনস্টল বাটনটি আপনার ব্রাউজার দেয়; এই ভিউতে অটো-প্রম্পট আসেনি, তাই নিচের ধাপ অনুসরণ করুন।</p>
   ${row('1️⃣','প্রথমে পেজটি নিজের ট্যাবে খুলুন','Claude-এর ভিতরের প্রিভিউ নয়, শেয়ার/Open লিংকটি ব্রাউজারের আলাদা ট্যাবে খুলুন। তাহলেই ব্রাউজারের ইনস্টল অপশন কাজ করে।')}
   ${row('🤖','Android (Chrome)'+(and?' — আপনার ডিভাইস':''),'⋮ মেনু → “Install app” বা “Add to Home screen”।')}
   ${row('🍎','iPhone / iPad (Safari)'+(ios?' — আপনার ডিভাইস':''),'Share (⬆) বাটন → “Add to Home Screen” → Add।')}
   ${row('💻','Windows / Mac / Linux (Chrome বা Edge)','ঠিকানা-বারের ডানদিকে ইনস্টল আইকন (⊕ বা 🖥) বা মেনু → “Install Ninja Grammar / Save and share → Install page as app”।')}
   ${row('🖥','Claude ডেক্সটপ অ্যাপ','Claude-এর Mac/Windows/Linux অ্যাপ থাকলে সেখান থেকেও আর্টিফ্যাক্টটি অ্যাপ হিসেবে ইনস্টল করা যায়।')}
   <p class="muted small">অ্যাকাউন্ট দিয়ে একাধিক ডিভাইসে অগ্রগতি সিঙ্ক করুন।</p>
   <div style="text-align:right"><button class="btn" data-x>বুঝেছি</button></div>`,{wide:true});
  mo.el.querySelector('[data-x]').onclick=mo.close;
}
async function boot(){
  await Sync.load();applyTheme();chrome();route();
  if(!ST.S.profile)setTimeout(onboarding,300);
}
let inited=false;
function init(){if(inited){boot();return;}inited=true;history.replaceState(null,'',location.pathname+location.search+'#home');
  $('#btn-theme').onclick=toggleTheme;$('#btn-fs').onclick=toggleFs;$('#btn-install').onclick=installApp;document.addEventListener('fullscreenchange',syncFs);document.addEventListener('webkitfullscreenchange',syncFs);$('#btn-dl').onclick=()=>P.downloadCenter();
  const fx=document.createElement('button');fx.className='focus-exit';fx.textContent='⛶ Exit full screen';fx.onclick=toggleFs;document.body.appendChild(fx);const bd=document.createElement('div');bd.id='backdrop';bd.onclick=()=>{$('#side').classList.remove('open');syncSide();};document.body.appendChild(bd);$('#btn-menu').onclick=toggleSide;window.addEventListener('resize',syncSide);
  window.addEventListener('hashchange',route);document.addEventListener('click',(e)=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(h&&h.length>1&&h===location.hash){e.preventDefault();route();}});initSearch();boot();}
G.TM_APP={init,boot,chrome,toggleTheme};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})(window);
