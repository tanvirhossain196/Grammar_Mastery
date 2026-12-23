from test import *
ev("""()=>{window.failures=[];window.addEventListener('error',e=>failures.push(e.message))}""")
print(ev("""async()=>{
 const imgs=GUIDE.flatMap((t,i)=>t.sections.map(s=>'source/'+i+'-'+s.page+'.webp'))
 for(let k=0;k<imgs.length;k+=8) await Promise.all(imgs.slice(k,k+8).map(async url=>{let r=await fetch(url);if(!r.ok)throw Error(url);const b=await createImageBitmap(await r.blob());b.close()}))
 return imgs.length
}"""))
for w in [1366,360]:
 p.set_viewport_size({'width':w,'height':820})
 print(w,ev("""()=>{
 const overflow=[],bad=[]
 const put=Ninja.put;Ninja.put=()=>{}
 try{for(let i=0;i<GUIDE.length;i++){
  Guide.topic(i)
  if(!document.querySelector('.reader')||document.querySelector('.reader').textContent.includes('undefined'))bad.push(i)
  if(document.documentElement.scrollWidth>innerWidth)overflow.push(i)
  TM_PAGES._cleanup()
 }}finally{Ninja.put=put}
 return [bad,overflow,failures]
 }"""))
