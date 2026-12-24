const Textbook=(()=>{
 const S=TM_STORE,P=TM_PAGES,e=TM_UI.esc,b=n=>n.toLocaleString('bn-BD')
 const groups=['ভিত্তি · ভাষা, ধ্বনি ও বানান','শব্দ ও শব্দ-গঠন','পদ ও ক্রিয়া','বাক্য','শব্দার্থ ভান্ডার','প্রস্তুতি ও মডেল টেস্ট','উত্তরমালা ও ব্যাখ্যা']
 const rows=`3|ভাষা ও ব্যাকরণ পরিচয়|ধ্বনিতত্ত্ব, শব্দতত্ত্ব, বাক্যতত্ত্ব ও অর্থতত্ত্বের কাজ আলাদা করে দেখো।
5|ধ্বনি, বর্ণ ও বর্ণমালা|ধ্বনি শোনা যায়। বর্ণ তার লিখিত চিহ্ন।
9|বানানের নিয়ম ও শুদ্ধ বানান|সরকারি শব্দে শেষের ই-কারটি লক্ষ করো।
12|শব্দভাণ্ডার|চন্দ্র তৎসম, চাঁদ তদ্ভব। উৎস দেখে শ্রেণি চেনো।
15|উপসর্গ|সু + নাম = সুনাম। শব্দের আগে কী যোগ হলো দেখো।
18|প্রত্যয়|বন্ধু + ত্ব = বন্ধুত্ব। শব্দের শেষ অংশ আলাদা করো।
21|সন্ধি|মহা + উৎসব = মহোৎসব। পাশাপাশি দুটি ধ্বনির পরিবর্তন দেখো।
25|সমাস|মা ও বাবা → মা-বাবা। ব্যাসবাক্য থেকে সম্পর্ক চেনো।
30|পদ প্রকরণ|রিমা ধীরে হাঁটে। ধীরে শব্দটি কাজের ধরন জানায়।
33|বচন, লিঙ্গ ও পুরুষ|আমি থেকে আমরা হলে বচন বদলায়।
36|কারক ও বিভক্তি|কলম দিয়ে লিখি। কাজের উপকরণটি করণ কারক।
39|ক্রিয়া ও কাল|পড়ি, পড়েছি, পড়ব — ক্রিয়ার রূপে সময় চেনো।
42|বাক্য ও বাক্য-প্রকরণ|যদি বৃষ্টি হয় তবে যাব না। শর্তটি আলাদা করো।
44|বাক্য রূপান্তর|সে সৎ → সে অসৎ নয়। অর্থ অক্ষুণ্ণ রাখো।
46|বাক্যশুদ্ধি|সব ফুলগুলো নয়, সব ফুল বা ফুলগুলো লিখো।
48|বিরামচিহ্ন|তুমি কখন আসবে? সরাসরি প্রশ্নের শেষে প্রশ্নচিহ্ন।
50|সাধু ও চলিত ভাষারীতি|করিতেছে থেকে করছে। এক বাক্যে দুই রীতির মিশ্রণ এড়াও।
52|সমার্থক শব্দ|সূর্য, রবি, দিবাকর — অর্থ মিলিয়ে পড়ো।
54|বিপরীত শব্দ|উন্নতি ও অবনতি পরস্পরের বিপরীত।
56|এক কথায় প্রকাশ|যিনি অল্প কথা বলেন → মিতভাষী।
60|বাগধারা ও প্রবাদ|চোখের মণি অর্থ অতি প্রিয় ব্যক্তি।
63|পারিভাষিক শব্দ|Dictionary অর্থ অভিধান। বিষয় অনুযায়ী পরিভাষা দেখো।
65|পরীক্ষার প্রস্তুতি গাইড|বইয়ের ৩০ দিনের পরিকল্পনা অনুসরণ করো।
66|মডেল টেস্ট ১|খাতা বন্ধ করে ৩০টি প্রশ্নের উত্তর দাও।
70|মডেল টেস্ট ২|সময় ধরে চেষ্টা করো। পরে ভুলগুলো মিলিয়ে নাও।
73|মডেল টেস্ট ৩|আগের দুই সেটের ফলের সঙ্গে তুলনা করো।
77|স্কোর বিশ্লেষণ ও শেষ কথা|ভুলের ধরন দেখে পরের লক্ষ্য ঠিক করো।
78|উত্তরমালা|প্রশ্নের ক্রম, উত্তর ও ব্যাখ্যা মিলিয়ে দেখো।`.split('\n').map(x=>x.split('|'))
 const state=()=>S.S.textbook??={done:{},pos:{}}
 const range=i=>[+rows[i][0],+rows[i][0]+PAGE_MAP[i].length-1]
 function library(){
  const s=state(),n=Object.keys(s.done).filter(x=>+x<27).length
  const m=P.setPage(`<section class="hero suite"><small>HSC　 /　 ভর্তি প্রস্তুতি</small><h1>বাংলা ব্যাকরণ</h1><p>২৭ অধ্যায়　·　২৯০টি প্রশ্ন　·　৩টি মডেল টেস্ট</p><div class="row"><a class="btn orange" href="#book-${s.last??0}">${s.last==null?'পড়া শুরু':'চালিয়ে যাও'} →</a><a class="btn ghost-w" href="bangla.pdf" target="_blank">মূল বই ↗</a></div></section><div class="bookbar"><b>${b(n)} / ২৭ সম্পন্ন</b><input id="bookfilter" type="search" placeholder="অধ্যায় বা ধারণা খুঁজুন"><a href="#bnextra">আগের ২৮টি অতিরিক্ত পাঠ →</a></div><nav class="paper-nav">${groups.map((g,i)=>`<button data-part="${i}">${g}</button>`).join('')}</nav>
  ${groups.map((g,k)=>`<section class="bookgroup"><h2>${b(k+1)} · ${g}</h2><div class="suite-grid">${rows.map(([,title,tip],i)=>i>=[0,3,8,12,17,22,27][k]&&i<[3,8,12,17,22,27,28][k]?`<article class="card" data-bi="${i}"><small>${s.done[i]?'✓ সম্পন্ন':i===27?'পরিশিষ্ট':'অধ্যায় '+b(i+1)}</small><h3><a href="#book-${i}">${title}</a></h3><p>${tip}</p><div class="row"><a class="btn" href="#book-${i}">${s.pos[i]?'চালিয়ে যাও':'পড়ুন'} →</a></div></article>`:'').join('')}</div></section>`).join('')}`)
  const filter=m.querySelector('#bookfilter')
  filter.oninput=()=>m.querySelectorAll('.bookgroup').forEach(g=>{
   g.querySelectorAll('[data-bi]').forEach(c=>c.hidden=!(c.textContent+COURSE_TEXT[+c.dataset.bi].join(' ')).toLowerCase().includes(filter.value.toLowerCase().trim()))
   g.hidden=!g.querySelector('[data-bi]:not([hidden])')
  })
  m.querySelectorAll('[data-part]').forEach(x=>x.onclick=()=>{filter.value='';filter.oninput();m.querySelectorAll('.bookgroup')[x.dataset.part].scrollIntoView()})
 }
 function questions(i){
  const units=[0,1,21,4,12,13,14,16,6,10,11,8,19,20,22,23,5,24,24,26,25,27]
  return PDF_ITEMS.flatMap(([c,num,pg,ap,key],id)=>c===i+1?[{bookId:id,topic:rows[i][1],type:'bangla',t:-1,unit:units[i]??0,stem:rows[i][1]+' · প্রশ্ন '+b(num),prompt:'সঠিক বিকল্প বেছে নাও · পৃষ্ঠা '+b(pg),kind:'choice',options:[...'কখগঘ'],answer:'কখগঘ'.indexOf(key),diff:'m',explain:'মূল বইয়ের ব্যাখ্যা · পৃষ্ঠা '+b(ap)}]:[])
 }
 function clip(q,answer=false){
  if(!Number.isInteger(q?.bookId)||!PDF_ITEMS[q.bookId])return ''
  return `<div class="clipbox"><img loading="lazy" class="paper-clip" alt="${answer?'বইয়ের ব্যাখ্যা':'প্রশ্ন ও চারটি বিকল্প'}" src="book/${answer?'a':'q'}${q.bookId}.webp"></div>`
 }
 function read(i){
  if(!rows[i])return P.notFound()
  const s=state(),[first,last]=range(i),[,title]=rows[i],key='pdfbn-'+i,qs=questions(i)
  const [goal,intro,table,worked,trap,quiz,answer]=COURSE_TEXT[i]
  const [sample,walk]=worked.split('~')
  const section=(n,t,body)=>`<section class="nativepart" id="part${n}"><header><span>${b(n)}</span><h2>${t}</h2></header>${body}</section>`
  const data=table.split(';').map(r=>r.split('~'))
  const keys=i===27?rows.slice(0,27).map((r,j)=>{
    const set=questions(j)
    return set.length?`<details class="keygroup"><summary>${b(j+1)} · ${r[1]}</summary><div class="keygrid">${set.map((q,k)=>`<b>${b(k+1)} · ${q.options[q.answer]}</b>`).join('')}</div><a href="#book-${j}">অধ্যায় খুলুন →</a></details>`:''
  }).join(''):''
  s.last=i
  const m=P.setPage(`<article class="bookread native" data-activity="read">
   <div class="row"><a href="#bangla">← বাংলা ব্যাকরণ</a><span class="sp"></span><a href="bangla.pdf#page=${first}" target="_blank">মূল বই · পৃ. ${b(first)}–${b(last)} ↗</a></div>
   <header class="folio"><div><small>HSC　/　${i===27?'পরিশিষ্ট':'অধ্যায় '+b(i+1)}</small><h1>${title}</h1><p>${goal}</p></div>${Desk.pic(title,i,'bn')}</header>
   <nav class="path11">${['ধারণা','ছক','বিশ্লেষণ','যাচাই'].map((t,n)=>`<button data-part="${n+1}">${b(n+1)} · ${t}</button>`).join('')}${qs.length?'<button id="studyset">অনুশীলন · '+b(qs.length)+'</button><button id="testset">পরীক্ষা দিন</button>':''}</nav>
   ${section(1,'মূল ধারণা','<p>'+intro+'</p>')}
   ${section(2,'এক নজরে',`<div class="rules11">${data.map(r=>'<div>'+r.map((t,j)=>j?'<span>'+t+'</span>':'<b>'+t+'</b>').join('')+'</div>').join('')}</div>`)}
   <div class="duo11">${section(3,'উদাহরণ বিশ্লেষণ','<blockquote>'+sample+'</blockquote><p>'+walk+'</p><aside><b>খেয়াল রাখো</b> '+trap+'</aside>')}
   ${section(4,'নিজেকে যাচাই করো','<b>'+quiz+'</b><textarea id="work11" placeholder="নিজের ভাষায় উত্তর লেখো…" aria-label="নিজের উত্তর"></textarea><details><summary>ব্যাখ্যার সঙ্গে মিলিয়ে দেখো</summary><p>'+answer+'</p></details>')}</div>
   ${keys}<div class="row"><button class="btn" id="donepg">${s.done[i]?'সম্পন্ন ✓':'পড়া শেষ ✓'}</button>${i<27?'<a class="btn ghost" href="#book-'+(i+1)+'">পরের অধ্যায় →</a>':''}</div></article>`)
  const el=k=>m.querySelector(k),memo=s.pos[i]??={}
  const note=el('#work11');note.value=memo.note||''
  note.oninput=()=>{memo.note=note.value;S.save()}
  const reveal=el('#part4 details');reveal.open=!!memo.open;reveal.ontoggle=()=>{memo.open=reveal.open;S.save()}
  m.querySelectorAll('[data-part]').forEach(btn=>btn.onclick=()=>el('#part'+btn.dataset.part).scrollIntoView({block:'start'}))
  if(qs.length){
   el('#studyset').onclick=()=>P.launch('বাংলা ব্যাকরণ · '+title,qs,{src:key+'-practice',back:'#book-'+i})
   el('#testset').onclick=()=>Tests.exam('বাংলা ব্যাকরণ · '+title,qs,false)
  }
  const pane=el('.native')
  let timer
  function save(){
   if(!pane.isConnected)return
   memo.scroll=scrollY
   const pct=Math.min(99,Math.round(scrollY*100/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
   if(!s.done[i])Ninja.put(key,{title,hash:'book-'+i,kind:'বাংলা ব্যাকরণ',pct})
   else S.save()
  }
  const queue=()=>{clearTimeout(timer);timer=setTimeout(save,180)}
  addEventListener('scroll',queue);addEventListener('pagehide',save)
  P._cleanup=()=>{clearTimeout(timer);removeEventListener('scroll',queue);removeEventListener('pagehide',save);save()}
  el('#donepg').onclick=()=>{s.done[i]=true;delete S.S.pending[key];s.last=Math.min(i+1,27);S.flush();location.hash='bangla'}
  requestAnimationFrame(()=>{if(pane.isConnected){scrollTo({top:memo.scroll||0,behavior:'instant'});save()}})
 }
 function lookup(v){
   if(!v.trim())return []
   return rows.flatMap((r,i)=>[...r,...COURSE_TEXT[i]].join(' ').toLowerCase().includes(v.trim().toLowerCase())?[{h:'#book-'+i,t:r[1],s:'বাংলা ব্যাকরণ · পৃষ্ঠা '+b(+r[0])}]:[])
 }
 return {read,library,clip,lookup,title:i=>rows[i]?.[1]}
})()
