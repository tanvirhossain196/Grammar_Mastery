const PasteReport=(()=>{
 const list=r=>[...new Set(r.pasteQuestions||[])].filter(n=>Number.isInteger(n)&&n>0).sort((a,b)=>a-b)
 function summary(r){
   const a=list(r)
   if(r.pasteUnknown||(r.pasted&&!a.length))return 'Paste detected · earlier question numbers unavailable'+(a.length?' · Known: '+a.map(n=>'Q'+n).join(', '):'')
   return a.length?'Pasted in '+a.length+' of '+r.max+' questions · '+a.map(n=>'Q'+n).join(', '):'No paste detected'
 }
 function panel(r,qs){
   const a=list(r)
   return '<section class="paste-report"><b>'+summary(r)+'</b>'+a.map(n=>{
     const q=qs[n-1]||{}
     return '<div><strong>Q'+n+'</strong> '+TM_UI.esc(q.stem||q.prompt||q[0])+'</div>'
   }).join('')+'</section>'
 }
 function lines(r){
   const a=list(r)
   if(!a.length)return [summary(r)]
   const result=[(r.pasteUnknown?'Known pastes · earlier numbers unavailable · ':'Paste detected · ')+a.length+' / '+r.max+' questions']
   for(let j=0;j<a.length;j+=14)result.push(a.slice(j,j+14).map(n=>'Q'+n).join('   '))
   return result
 }
 return {list,summary,panel,lines}
})()
