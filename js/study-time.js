const StudyTime=(()=>{
 const ST=TM_STORE, names=['পড়াশোনা','প্র্যাকটিস','পরীক্ষা','রিভিশন','বিরতি'], idle=300000
 let context=null,last=Date.now(), active=last, mode=-1, saved=last, owner=ST.S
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
   if(m.querySelector('#recall[data-running]'))return 1
   const q=m.querySelector('.qhead[data-mode]')
   if(m.querySelector('.fb:not(:empty)')&&q&&!q.matches('[data-mode=exam]'))return 3
   if(q)return q.dataset.mode==='exam'?2:1
   if(m.querySelector('[data-activity=test]'))return 2
   const h=location.hash.slice(1)
   if(/^(attempt-|review-|result-|score-|revision$|cards$|mistakes$|notebook$)/.test(h))return 3
   if(m.querySelector('[data-activity=practice]'))return 1
   if(m.querySelector('[data-activity=read]'))return 0
   if(m.querySelector('.vq-big'))return 1
   if(h==='verbs')return 0
   return m.querySelector('.bn-read,.reader,#btn-done,#v-done')?0:-1
 }
 let promptBox
 function hide(){promptBox?.remove();promptBox=null}
 function ask(){
   if(promptBox)return
   promptBox=document.createElement('aside')
   promptBox.id='idle-check';promptBox.setAttribute('role','status')
   promptBox.innerHTML='<strong>তুমি কি এখনো পড়ছ?</strong><p>সময় গণনা থেমেছে। পরীক্ষার ঘড়ি চলবে।</p><button class="btn orange sm">হ্যাঁ, চালিয়ে যাও</button>'
   promptBox.querySelector('button').onclick=wake
   document.body.append(promptBox)
 }
 function record(start,end,k){
   while(start<end){
     const d=new Date(start),key=ST.dk(d),until=Math.min(end,d.setHours(24,0,0,0))
     const row=((ST.S.studyMs??={})[key]??=[])
     while(row.length<5)row.push(0)
     row[k]+=until-start
     Recall.log(key,k,until-start);Smart.log(context,key,k,until-start)
     start=until
   }
 }
 function tick(flush=false){
   const now=Date.now(),next=detect()
   if(owner!==ST.S){owner=ST.S;mode=-1;hide()}
   if(mode>=0&&now-last<6000){
     const cut=Math.min(now,active+idle)
     record(last,cut,mode)
     record(Math.max(last,cut),now,4)
     if(flush||mode!==next||now-saved>=15000){ST.flush();saved=now}
   }
   if(mode<0&&next>=0)active=now
   mode=next;last=now;Recall.sync();context=mode<0?null:Smart.context()
   const main=document.querySelector('#main')
   let clock=main.querySelector('#study-clock')
   if(mode<0){hide();clock?.remove();return}
   if(now-active>=idle)ask()
   if(!clock){clock=document.createElement('div');clock.id='study-clock';main.prepend(clock)}
   clock.textContent=(now-active>=idle?'বিরতি · ':'আজ · ')+names[mode]+'  '+fmt(sum([ST.dk()])[mode])
 }
 function wake(){tick();active=Date.now();hide()}
 for(const e of ['keydown','pointerdown','wheel','touchstart','input'])document.addEventListener(e,ev=>{
   if(!ev.isTrusted||ev.repeat||promptBox?.contains(ev.target))return
   if(Date.now()-active>=idle)wake()
   else active=Date.now()
 },{passive:true,capture:true})
 addEventListener('focus',wake)
 function leave(){tick(true);mode=-1;hide()}
 addEventListener('blur',leave)
 addEventListener('pagehide',leave)
 document.addEventListener('visibilitychange',()=>document.hidden?leave():wake())
 setInterval(()=>tick(),1000)
 const cards=row=>{
   const total=row.slice(0,4).reduce((a,b)=>a+b,0)
   const colors=['#068477','#4679ce','#b77913','#8259c6','#87969b']
   return '<div class="time-bars">'+row.map((v,i)=>{const share=total&&i<4?100*v/total:0;return '<div style="--tone:'+colors[i]+'"><span>'+names[i]+'</span><b>'+fmt(v)+'</b>'+(i===4?'<small>মোটের বাইরে</small>':'<i><em style="width:'+share+'%"></em></i><small>'+Math.round(share)+'%</small>')+'</div>'}).join('')+'</div>'
 }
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
     box.querySelector('.time-summary').innerHTML=cards(row)+('<b>মোট সক্রিয় সময় · '+fmt(row.slice(0,4).reduce((a,b)=>a+Math.floor(b/1000)*1000,0))+'</b> ')
   }
   fill()
   const btn=document.createElement('button')
   btn.className='btn sm';btn.textContent='↓ ছবি (PNG)'
   btn.onclick=()=>image(box.querySelector('select')?.selectedIndex||0)
   if(!home){
     box.querySelector('select').onchange=fill
     box.insertAdjacentHTML('beforeend','<p class="muted small">পাঠ, শব্দের কার্ড ও Parts of Speech পড়ার সময় আলাদা রাখা হয়। শব্দের কুইজ প্র্যাকটিসে যোগ হয়। অন্য ট্যাবে গেলে বা ৫ মিনিট নিষ্ক্রিয় থাকলে সক্রিয় সময় থামে। দৃশ্যমান পেজে এরপরের সময় বিরতি।</p><section class="day11"><header><h3>দিনভিত্তিক রিপোর্ট</h3><select aria-label="দিনের পরিসর"><option value="week">গত ৭ দিন</option><option value="month">চলতি মাস</option><option value="all">সব দিন</option></select></header><p class="small muted">দিনে চাপলে সময় ভাগ করে দেখাবে। মোট সক্রিয় সময়ে বিরতি ধরা হয়নি।</p><div class="days11"></div></section><button class="btn sm ghost">↓ CSV রিপোর্ট</button>')
   function report(){
    const area=box.querySelector('.day11')
    if(!area)return
    const range=area.querySelector('select').value
    const dates=Array.from(new Set([ST.dk(),...keys])).sort().reverse().filter(k=>/^\d{4}-\d\d-\d\d$/.test(k))
    const list=dates.filter(k=>range==='all'||(range==='week'?week.includes(k):k.slice(0,7)===ST.dk().slice(0,7)))
    const rows=list.map(k=>{const a=sum([k]);return {k,a,total:a.slice(0,4).reduce((v,x)=>v+x,0)}})
    const top=Math.max(1,...rows.map(r=>r.total)),palette=['#078679','#4379ce','#e29921','#945bd0']
    area.querySelector('.days11').innerHTML=rows.map(({k,a,total})=>{
     const date=new Date(k+'T12:00:00'),label=date.toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
     return `<details class="oneDay" ${k===ST.dk()?'open':''}><summary><div><b>${k===ST.dk()?'আজ · ':''}${label}</b><small>${total?'সবচেয়ে বেশি সময় · '+names[a.indexOf(Math.max(...a.slice(0,4)))]:'এখনও সময় জমা হয়নি'}</small></div><i>${palette.map((color,n)=>`<em style="background:${color};width:${a[n]*100/top}%"></em>`).join('')}</i><strong>${fmt(total)}</strong></summary><div class="dayCells">${a.map((v,j)=>`<div><small style="--dot:${palette[j]||'#85969a'}">${names[j]}</small><b>${fmt(v)}</b></div>`).join('')}</div></details>`
    }).join('')
   }
     box.querySelector('.day11 select').onchange=report;report()
     box.querySelector('button').onclick=()=>{
       const rows=['Date,Reading (HH:MM:SS),Practice (HH:MM:SS),Exam (HH:MM:SS),Revision (HH:MM:SS),Idle (HH:MM:SS)',...Array.from(new Set([ST.dk(),...keys])).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).map(k=>[k,...sum([k]).map(fmt)].join(','))]
       const a=document.createElement('a')
       a.href=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv'}))
       a.download='Ninja-Time-'+ST.dk()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
     }
   }
   box.append(' ',btn)
   main.querySelector(home?'.shortcuts':'h1')?.after(box)
 }
 function line(){
   const [a,b,c,d,i]=sum(Object.keys(days())).map(fmt)
   return 'All time   •   Reading '+a+'     Practice '+b+'     Exams '+c+'   Revision '+d+'   Idle '+i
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
