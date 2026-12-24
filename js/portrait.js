const Portrait=(()=>{
 function text(x,s,a,b,size,color='#084e49',width=945,weight=700){
   x.font=weight+' '+size+'px "Hind Siliguri","Noto Sans Bengali",system-ui,sans-serif'
   x.fillStyle=color;x.fillText(s,a,b,width)
 }
 function base(title,sub,h){
   const c=document.createElement('canvas');c.width=1080;c.height=h
   const x=c.getContext('2d')
   x.fillStyle='#eff7f4';x.fillRect(0,0,1080,h)
   const g=x.createLinearGradient(0,0,1080,300)
   g.addColorStop(0,'#053f3d');g.addColorStop(1,'#108379')
   x.fillStyle=g;x.fillRect(0,0,1080,285)
   const logo=document.querySelector('#topbar .logo');if(logo?.naturalWidth)x.drawImage(logo,65,30,60,60);text(x,'NINJA GRAMMAR',145,76,33,'#ffcf56')
   text(x,title,65,167,65,'white')
   text(x,sub,65,239,36,'#dcf6ef')
   return c
 }
 function footer(x,h,page=''){
   x.textAlign='left';x.fillStyle='#073f3b';x.fillRect(0,h-96,1080,96)
   text(x,'Ninja Grammar   •   MD TANVIR HOSSAIN',55,h-36,29,'white')
   x.textAlign='right';text(x,page,1025,h-36,30,'#ffcf56')
 }
 function panel(x,y,h,color='#fff'){
   x.beginPath();x.roundRect(48,y,984,h,24);x.fillStyle=color;x.fill()
 }
 async function save(key,n,draw){
   await document.fonts.ready
   const name=i=>'Ninja-'+key+'-'+TM_STORE.dk()+'-'+(i+1)+'.png'
   if(n===1){
     const blob=await new Promise(r=>draw(0).toBlob(r,'image/png'))
     return TM_PAGES.download(name(0),blob)
   }
   const m=TM_UI.modal('<h3>Portrait PNG</h3><div class="row"><select aria-label="Page"></select><a class="btn">↓ Download</a><button class="btn ghost">Close</button></div><img alt="Page preview" style="width:100%;margin-top:14px">')
   const s=m.el.querySelector('select'),a=m.el.querySelector('a')
   for(let i=1;i<=n;i++)s.add(new Option(i+' / '+n))
   s.onchange=()=>{
     a.download=name(s.selectedIndex)
     m.el.querySelector('img').src=a.href=draw(s.selectedIndex).toDataURL()
   }
   m.el.querySelector('button').onclick=m.close;s.onchange()
 }
 function time(rows,values,names){
   const count=Math.ceil(rows.length/28)
   return save('Time',count,i=>{
     const part=rows.slice(28*i,28*i+28),h=Math.max(1580,1300+part.length*78)
     const c=base('সময় রিপোর্ট',(TM_STORE.S.profile?.name||'Learner')+'    /    '+rows.at(-1)[0]+(rows.length>1?'  —  '+rows[0][0]:''),h),x=c.getContext('2d')
     const secs=values.slice(0,4).reduce((a,v)=>{const [h,m,s]=v.split(':').map(Number);return a+h*3600+m*60+s},0)
     const total=[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(v=>String(v).padStart(2,'0')).join(':')
     panel(x,330,175,'#ffe9ad')
     text(x,'সক্রিয় সময়',88,437,50);x.textAlign='right';text(x,total,990,446,76)
     values.forEach((v,j)=>{
       const y=520+j*84;panel(x,y,76);x.textAlign='left'
       text(x,names[j],90,y+52,36);x.textAlign='right';text(x,v,984,y+53,37)
     })
     x.textAlign='left';text(x,'দিনভিত্তিক হিসাব',60,970,42)
     panel(x,1002,78*(part.length+1))
     ;[['তারিখ',...names],...part].forEach((r,j)=>r.forEach((v,k)=>{
       x.textAlign=k?'right':'left';text(x,v,[78,389,544,699,854,1009][k],1054+j*78,26,j?'#183c3b':'#10786f',146,j?500:700)
     }))
     x.textAlign='left';text(x,'সময়  •  ঘণ্টা : মিনিট : সেকেন্ড',60,h-140,32)
     footer(x,h,(i+1)+' / '+count);return c
   })
 }
 async function page(){
   await document.fonts.ready
   const m=document.querySelector('#main'),title=m.querySelector('h1,h2')?.innerText||'Study notes'
   const tmp=document.createElement('canvas').getContext('2d')
   text(tmp,'',0,0,38,'black',900,500)
   const lines=[]
   for(const s of m.innerText.split(/\n+/)){
     let line=''
     for(const word of s.trim().split(/\s+/)){
       if(tmp.measureText(line+' '+word).width>905&&line){lines.push(line);line=''}
       line+=(line?' ':'')+word
     }
     if(line)lines.push(line)
   }
   const n=Math.max(1,Math.ceil(lines.length/44))
   return save('Page',n,i=>{
     const part=lines.slice(i*44,i*44+44),h=Math.max(1500,510+part.length*63)
     const c=base(title,TM_STORE.dk(),h),x=c.getContext('2d')
     panel(x,325,h-465)
     part.forEach((s,j)=>text(x,s,86,392+j*63,38,'#153b39',905,500))
     footer(x,h,(i+1)+' / '+n);return c
   })
 }
 return {page,time,base,text,footer}
})()
