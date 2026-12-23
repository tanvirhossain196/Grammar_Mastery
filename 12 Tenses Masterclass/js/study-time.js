const StudyTime=(()=>{
 const ST=TM_STORE, names=['পড়াশোনা','প্র্যাকটিস','পরীক্ষা'], idle=120000
 let last=Date.now(), active=last, mode=-1, saved=last, owner=ST.S
 const days=()=>ST.S.studyMs||{}
 const fmt=ms=>{
   const s=Math.floor(ms/1000)
   return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')
 }
 function sum(keys){
   return names.map((_,i)=>keys.reduce((s,k)=>s+(days()[k]?.[i]||0),0))
 }
 function detect(){
   if(!ST.S.profile||document.hidden||!document.hasFocus())return -1
   const m=document.querySelector('#main')
   const q=m.querySelector('.qhead[data-mode]')
   if(q)return q.dataset.mode==='exam'?2:1
   if(m.querySelector('.vq-big'))return 1
   return m.querySelector('.bn-read,.reader,#btn-done,#v-done')?0:-1
 }
 function tick(flush=false){
   const now=Date.now(), next=detect()
   if(owner!==ST.S){owner=ST.S;mode=-1}
   if(mode>=0&&now-last<6000){
     const end=Math.min(now,active+idle)
     while(last<end){
       const d=new Date(last),key=ST.dk(d)
       const until=Math.min(end,d.setHours(24,0,0,0))
       const row=((ST.S.studyMs??={})[key]??=[0,0,0])
       row[mode]+=until-last
       last=until
     }
     if(flush||mode!==next||now-saved>=15000){ST.flush();saved=now}
   }
   mode=next;last=now
   const main=document.querySelector('#main')
   let clock=main.querySelector('#study-clock')
   if(mode<0){clock?.remove();return}
   if(!clock){
     clock=document.createElement('div');clock.id='study-clock'
     main.prepend(clock)
   }
   clock.textContent=(now-active>=idle?'বিরতি · ':'আজ · ')+names[mode]+'  '+fmt(sum([ST.dk()])[mode])
 }
 function wake(){tick();active=Date.now()}
 for(const e of ['keydown','pointerdown','scroll','input','touchstart'])document.addEventListener(e,()=>{
   if(Date.now()-active>=idle)wake()
   else active=Date.now()
 },{passive:true,capture:true})
 addEventListener('focus',wake)
 addEventListener('blur',()=>{tick(true);mode=-1})
 addEventListener('pagehide',()=>{tick(true);mode=-1})
 document.addEventListener('visibilitychange',()=>document.hidden?tick(true):wake())
 setInterval(()=>tick(),1000)
 const cards=row=>'<div class="time-grid">'+row.map((v,i)=>'<div>'+names[i]+'<b>'+fmt(v)+'</b></div>').join('')+'</div>'
 function render(hash){
   tick(true)
   if(!['home','progress'].includes(hash))return
   const home=hash==='home',main=document.querySelector('#main')
   const box=document.createElement('section')
   box.className='card time-report'
   const keys=Object.keys(days()).sort().reverse()
   const week=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return ST.dk(d)})
   box.innerHTML='<div class="row"><strong>আজকের সময়</strong><span class="sp"></span>'+(home?'<a href="#progress">সময় রিপোর্ট →</a>':'<select aria-label="রিপোর্টের সময়"><option>আজ</option><option>গত ৭ দিন</option><option>সব দিন</option></select>')+'</div><div class="time-summary"></div><small>ঘণ্টা : মিনিট : সেকেন্ড</small>'
   function fill(){
     const idx=box.querySelector('select')?.selectedIndex||0
     const period=[[ST.dk()],week,keys][idx],row=sum(period)
     box.querySelector('strong').textContent=['আজকের সময়','গত ৭ দিনের সময়','সর্বমোট সময়'][idx]
     box.querySelector('.time-summary').innerHTML=cards(row)+(home?'':'<b>মোট সময় · '+fmt(row.reduce((a,b)=>a+Math.floor(b/1000)*1000,0))+'</b> ')
   }
   fill()
   const btn=document.createElement('button')
   btn.className='btn sm';btn.textContent='↓ ছবি (PNG)'
   btn.onclick=()=>image(box.querySelector('select')?.selectedIndex||0)
   if(!home){
     box.querySelector('select').onchange=fill
     box.insertAdjacentHTML('beforeend','<p class="muted small">পাঠ, শব্দের কার্ড ও Parts of Speech পড়ার সময় আলাদা রাখা হয়। শব্দের কুইজ প্র্যাকটিসে যোগ হয়। অন্য ট্যাবে গেলে বা ২ মিনিট নিষ্ক্রিয় থাকলে গণনা থামে।</p><details open><summary>দিনভিত্তিক রিপোর্ট</summary><div class="daily-time"><table><thead><tr><th>তারিখ</th>'+names.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+Array.from(new Set([ST.dk(),...keys])).map(k=>'<tr><td>'+TM_UI.esc(k)+'</td>'+sum([k]).map(v=>'<td>'+fmt(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details><button class="btn sm ghost">↓ CSV রিপোর্ট</button>')
     box.querySelector('button').onclick=()=>{
       const rows=['Date,Reading (HH:MM:SS),Practice (HH:MM:SS),Exam (HH:MM:SS)',...Array.from(new Set([ST.dk(),...keys])).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).map(k=>[k,...sum([k]).map(fmt)].join(','))]
       const a=document.createElement('a')
       a.href=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv'}))
       a.download='Ninja-Time-'+ST.dk()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
     }
   }
   box.append(' ',btn)
   main.querySelector(home?'.shortcuts':'h1')?.after(box)
 }
 function line(){
   const [a,b,c]=sum(Object.keys(days())).map(fmt)
   return 'All time   •   Reading '+a+'     Practice '+b+'     Exams '+c
 }
 function image(idx){
   tick(true)
   const keys=Array.from(new Set([ST.dk(),...Object.keys(days())])).sort().reverse()
   const week=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return ST.dk(d)})
   const rows=[[ST.dk()],week,keys][idx??document.querySelector('.time-report select')?.selectedIndex??2]
   return Portrait.time(rows.map(k=>[k,...sum([k]).map(fmt)]),sum(rows).map(fmt),names)
 }
 return {render,line,tick,image}
})()
