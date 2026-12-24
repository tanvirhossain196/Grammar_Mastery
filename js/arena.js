const Arena=(function(){
 const S=TM_STORE,P=TM_PAGES,{esc:e,toast}=TM_UI,E=TM_ENGINE
 const root=()=>document.getElementById('main')
 const labels={tense:'Tense',pos:'Parts of Speech',bn:'বাংলা ব্যাকরণ'}
 const titles={pos:['Word classes','Noun · Types','Noun · Number','Gender & possession','Article','Adjective','Degrees of comparison','Verb types','Verb forms & agreement','Adverb','Prepositions · Position','Prepositions · Time','Prepositions · Duration & direction','Appropriate prepositions','Mixed grammar','Pronoun','Conjunction','Interjection'],bn:BN_CONTENT.map(l=>l.title),tense:E.T.map(t=>t.en)}
 const names='Mina Rafi Anika Tanvir Nila Asha Nadia Fahim Priya Sara Imran Rima Nabil Tania Arif Adil Helen Maria Sam Neil Lily Maya Lina Omar Zara Robin Susan Alex Joy Daniel Emma Patrick'.split(' ')
 const bn='রিমা মিতা আশা রিনা তানিয়া সুমা নীলা সারা অনিকা নাবিলা সাবা নাদিয়া রিয়া রূপা মায়া তুলি জয়া মীনা সীমা লীনা ফারিয়া মারিয়া নেহা সাথী শিলা মৌসুমি ইরা সাদিয়া দিয়া ঝুমা পূজা এশা'.split(' ')
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const banks={bn:[],pos:[],tense:[]}
 function family(cat,ch,topic,slots,build){
  const size=slots.reduce((n,s)=>n*s.length,1)
  const make=index=>{
   const values=slots.map(s=>{const v=s[index%s.length];index=Math.floor(index/s.length);return v})
   return build(...values)
  }
  banks[cat].push({ch,topic,size,make})
 }
 for(const [cat,data] of [['bn',NG_BN],['pos',NG_POS]]){
  for(const line of data.trim().split('\n')){
   const [chapter,topic,pattern,answers,why]=line.split('|'),ch=+chapter
   const slots=[],people=cat==='bn'&&ch!==28?bn:names
   if(pattern.includes('@'))slots.push(people)
   if(pattern.includes('#'))slots.push(cat==='bn'?['কণা','তৃষা','বীণা','নিশা','সুমি','নীলা মণি'].slice(0,5):['Jack','Anita','Chris','Mia','Lucy','Noah'])
   const text=pattern.replace(/\{([^}]+)\}/g,(_,xs)=>{slots.push(xs.split(','));return '%'})
   family(cat,ch,topic,slots,(...v)=>{
    let marked=text
    if(marked.includes('@'))marked=marked.replaceAll('@',v.shift())
    if(marked.includes('#'))marked=marked.replaceAll('#',v.shift())
    marked=marked.replace(/%/g,()=>v.shift())
    const [right,...other]=answers.split('/')
    return {marked,right,other,why}
   })
  }
 }
 BN_CONTENT.forEach(({items},i)=>{
  const pairs=items.flatMap(a=>items.filter(b=>a!==b&&a[1]!==b[1]).map(b=>[a,b]))
  if(pairs.length)family('bn',i+1,'যুগল বিশ্লেষণ',[pairs],([a,b])=>{
   const x=shuffle(a.slice(2))[0],y=shuffle(b.slice(2))[0]
   return {marked:'১. '+a[0]+' ['+a.slice(1).sort().join(' / ')+']  ২. '+b[0]+' ['+b.slice(1).sort().join(' / ')+']'+' — ক্রমানুসারে দুটি উত্তর কমা দিয়ে দাও।',right:a[1]+', '+b[1],other:[x+', '+b[1],a[1]+', '+y,x+', '+y],why:a[0]+' → '+a[1]+' । '+b[0]+' → '+b[1]}
  })
 })
 const actions=[['read','a novel'],['write','a poem'],['watch','a film'],['play','football'],['cook','rice'],['study','English'],['eat','fruit'],['drink','tea'],['listen','to music'],['draw','a picture'],['clean','the room'],['sing','a song'],['open','the door'],['buy','a book'],['visit','the museum'],['help','a friend']].filter(([v])=>E.V[v]&&v!=='listen')
 for(let i=0;i<12;i++){
  for(const [pol,topic] of [['a','Affirmative'],['n','Negative'],['q','Interrogative']]){
   const times=[['every morning','every Friday','on Sundays'],['now','at the moment'],['recently','this week'],['for an hour','since noon'],['yesterday','last week'],['at noon yesterday','at six yesterday'],['before the bell rang','before the guests arrived'],['for an hour before the bell rang','for two hours before I arrived'],['tomorrow','next week'],['at noon tomorrow','at eight tomorrow'],['by tomorrow','by next Friday'],['for two hours by noon tomorrow','for an hour by six tomorrow']][i]
   family('tense',i+1,topic,[names,actions.filter(([v])=>![3,7,11].includes(i)||['read','write','play','study','watch','draw','cook','sing'].includes(v)),times],(s,[v,o],tail)=>{
    const sentence=j=>E.make(j,pol,s,v,o,tail).text
    const phrase=text=>pol==='q'?text.split(' ')[0]:text.slice(s.length+1,text.lastIndexOf(' '+o+' '))
    const full=sentence(i),right=phrase(full),marked=full.replace(right,'___')+' ('+v+')'
    const other=shuffle([...new Set(E.T.map((_,j)=>phrase(sentence(j))))].filter(x=>x!==right)).slice(0,3)
    return {marked,right,other,why:full+' · '+E.FORMULA[i][pol]+' · '+TM_DATA.TM[i].def}
   })
  }
 }
 const norm=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[\u2019]/g,"'").replace(/\*\*|[.!?।]+$/g,'').trim().replace(/\s*,\s*/g,',').replace(/\s+/g,' ')
 function history(){
  const seen=new Set()
  for(const rec of [...(S.S.smart?.checks||[]),...S.S.exams,...(S.S.history||[]),...Object.values(S.S.pending||{}),...(S.S.smart?.results||[])]){
   for(const q of rec.questions||rec.details||[])if(q.stem)seen.add(norm(q.stem))
  }
  return seen
 }
 function pool(cat,ch,topic){
  return banks[cat].filter(x=>(!ch||x.ch===ch)&&(topic==='*'||x.topic===topic))
 }
 function generate(cfg,reuse=false){
  const {cat,ch,topic,count,format}=cfg
  const seen=reuse?new Set():history(),qs=[]
  const groups=pool(cat,ch,topic).map(x=>{
   let stride=Math.ceil(Math.random()*x.size)
   while(gcd(stride,x.size)!==1)stride++
   return {...x,stride,at:Math.floor(Math.random()*x.size),left:x.size}
  })
  const grouped=new Map()
  for(const g of groups){
   if(!grouped.has(g.ch))grouped.set(g.ch,[])
   grouped.get(g.ch).push(g)
  }
  while(qs.length<count&&grouped.size){
   for(const chapter of shuffle([...grouped.keys()])){
    const choices=grouped.get(chapter)
    let added=false
    for(const g of shuffle(choices)){
     while(g.left>0){
      const sample=g.make(g.at)
      g.left--;g.at=(g.at+g.stride)%g.size
      const stem=sample.marked.replaceAll('**',''),key=norm(stem)
      if(seen.has(key))continue
      seen.add(key)
      const options=shuffle([sample.right,...sample.other])
      const typed=format==='write'||(format==='mix'&&qs.length%2===1)
      const type=cat==='bn'?'bangla':cat==='pos'?'context':'identify'
      const q={generator:cfg,type,t:cat==='tense'?chapter-1:-1,unit:cat==='bn'?chapter-1:undefined,guide:cat==='pos'?([0,2,14,29,40,53,68,83,96,112,125,142,153,165,177,189,4,5,6][chapter]):undefined,topic:g.topic,chapter,stem,marked:sample.marked,options,answer:options.indexOf(sample.right),explain:sample.why,kind:typed?'free':'choice',diff:typed?'h':'m'}
      q.prompt=cat==='tense'?'Complete in '+E.T[chapter-1].en+' · '+g.topic:(stem.includes('___')?'Fill the blank · শূন্যস্থান পূরণ করো':cat==='pos'?'Classify the highlighted word · '+g.topic:'সঠিক উত্তর দাও')
      if(cat==='pos'&&!stem.includes('___')&&/Gender|Countable|Frequency/.test(g.topic))q.prompt='Identify the category · '+g.topic
      if(typed)q.prompt+=' · '+(cat==='bn'?'বাংলায় লেখো':'Write in English')+(sample.right==='—'?' (zero article = —)':'')
      qs.push(q);added=true;break
     }
     if(added)break
    }
    if(!added)grouped.delete(chapter)
    if(qs.length===count)break
   }
  }
  return qs
 }
 function grade(q,v){
  const answer=q.options[q.answer],yours=q.kind==='choice'?q.options[v]:v
  const aliases=[answer]
  if(answer==='—')aliases.push('none','zero article','no article','-')
  if(q.t>=0&&answer.includes(' not'))aliases.push(answer.replace('will not',"won't").replace(' not',"n't"))
  if(q.t>=0&&!q.stem.includes("___")){
   aliases.push(answer+' tense')
   if(answer.startsWith('Simple '))aliases.push(answer.slice(7)+' simple',answer.slice(7)+' indefinite')
  }
  if(q.generator.cat==='pos')aliases.push(...({although:['though','even though'],because:['since','as'],Hurrah:['hooray','hurray','yay'],Hello:['hi','hey'],Ouch:['ow'],Frequency:['adverb of frequency'],Transitive:['transitive verb'],Intransitive:['intransitive verb']}[answer]||[]))
  if(answer.endsWith(' noun'))aliases.push(answer.slice(0,-5))
  const correct=q.kind==='choice'?v===q.answer:aliases.some(a=>norm(a)===norm(v))
  return {correct,correctLabel:'Correct',score:+correct,answer,yours:yours||'—',result:correct?'Correct':'Incorrect',cat:correct?null:q.type==='identify'?'tense':q.type,catBn:q.topic,catEn:labels[q.generator.cat],why:q.explain,rule:titles[q.generator.cat][q.chapter-1]+' · '+q.topic}
 }
 const topicList=(cat,ch)=>[...new Set(pool(cat,ch,'*').map(x=>x.topic))]
 const route=(mode,cat,ch=0)=>mode+'-'+cat+(ch?'-'+ch:'')
 function launch(cfg,reuse=false){
  const qs=generate(cfg,reuse),back=route(cfg.mode,cfg.cat,cfg.ch)
  if(qs.length<cfg.count){
   const m=TM_UI.modal(`<h3>নতুন প্রশ্ন বাকি ${qs.length}টি</h3><p>আরও প্রশ্ন পেতে অন্য টপিক বা সব অধ্যায় বেছে নাও। আগের সেট থেকে প্রশ্ন নিলে কিছু উদাহরণ আবার আসতে পারে।</p><div class="row">${qs.length?'<button class="btn" id="short-set">বাকি নতুন প্রশ্ন দাও</button>':''}${!reuse?'<button class="btn ghost" id="cycle">পুরোনো উদাহরণও নাও</button>':''}<button class="btn ghost" id="leave-set">ফিরে যাও</button></div>`)
   m.el.querySelector('#leave-set').onclick=m.close
   if(qs.length)m.el.querySelector('#short-set').onclick=()=>{m.close();begin()}
   if(!reuse)m.el.querySelector('#cycle').onclick=()=>{m.close();launch(cfg,true)}
   return
  }
  begin()
  function begin(){
   const title=labels[cfg.cat]+' · '+(titles[cfg.cat][cfg.ch-1]||'All chapters')+(cfg.topic==='*'?'':' · '+cfg.topic)
   if(cfg.mode==='exams')Tests.exam(title,qs,false)
   else P.launch(title,qs,{src:'studio-'+Date.now(),back:'#'+back,again:()=>launch(cfg)})
  }
 }
 function page(mode,cat,ch=0){
  if(!titles[cat]?.[ch-1]||!pool(cat,ch,'*').length)ch=0
  const legacy=cat==='tense'&&!ch
  if(legacy)P[mode]()
  else P.setPage('')
  const m=root(),exam=mode==='exams',alt=exam?'practice':'exams'
  if(legacy){
   const area=document.createElement('section')
   area.className='legacy-exams';area.append(...m.childNodes);m.append(area)
  }
  m.insertAdjacentHTML('afterbegin',`<section class="arena">
   <nav aria-label="Exam category">${Object.entries(labels).map(([key,l],i)=>`<a class="${cat===key?'selected':''}" href="#${route(mode,key)}" ${cat===key?'aria-current="page"':''}><i>${['T','Aa','অ'][i]}</i>${l}</a>`).join('')}</nav>
   <section class="hero suite"><span class="chip">${exam?'EXAM CENTER':'PRACTICE CENTER'}</span><h1>${labels[cat]}</h1><p>${exam?'অধ্যায় বেছে নতুন পরীক্ষা দাও। শেষে সব উত্তর ও ব্যাখ্যা দেখো।':'নিজের গতিতে উত্তর দাও। প্রতিটি প্রশ্নের পর কারণ মিলিয়ে নাও।'}</p><div class="row"><a class="btn ghost-w sm" href="#${route(alt,cat,ch)}">${exam?'Practice':'Exams'} →</a><a href="#history" class="btn ghost-w sm">Test History</a></div></section>
   <form class="card forge"><div class="row"><h2>নতুন ${exam?'পরীক্ষা':'অনুশীলন'}</h2><span class="sp"></span><small>আগের উদাহরণ বাদ দিয়ে</small></div>
    <div class="forge-grid"><label>Chapter<select name="chapter"><option value="0">All chapters</option>${titles[cat].map((x,i)=>pool(cat,i+1,'*').length?`<option value="${i+1}" ${ch===i+1?'selected':''}>${i+1} · ${x}</option>`:'').join('')}</select></label>
    <label>Topic<select name="topic"></select></label>
    <label>Question type<select name="format"><option value="mcq">MCQ</option><option value="write">Written</option><option value="mix">Mixed</option></select></label>
    <label>Questions<select name="count">${[5,10,20,30,50,100].map(n=>`<option ${n===10?'selected':''}>${n}</option>`).join('')}</select></label></div>
    <div class="row"><button class="btn orange">${exam?'Generate exam':'Start practice'} →</button><small id="scope"></small></div></form>
    <h2>অধ্যায়ভিত্তিক ${exam?'পরীক্ষা':'অনুশীলন'}</h2>
    <div class="suite-grid">${titles[cat].map((x,i)=>{
     const topics=topicList(cat,i+1)
     return topics.length?`<article class="card"><small>CH ${String(i+1).padStart(2,'0')}</small><h3>${x}</h3><div class="topic-links">${topics.map(n=>`<button type="button" data-chapter="${i+1}">${n}</button>`).join('')}</div><button type="button" class="btn sm" data-start="${i+1}">${exam?'Exam':'Practice'} →</button></article>`:''
    }).join('')}</div></section>`)
  if(cat==='pos'||cat==='bn'){
   const links=document.createElement('div')
   links.className='mode-links'
   links.innerHTML=cat==='pos'?'<a class="btn ghost sm" href="#contexts">Parts of Speech পাঠ</a><a class="btn ghost sm" href="#postests">বইয়ের অনুশীলন ও মিশ্র পরীক্ষা</a>':'<a class="btn ghost sm" href="#bangla">বাংলা পাঠ ও মডেল টেস্ট</a><a class="btn ghost sm" href="#bnhistory">বাংলা ফলাফল</a>'
   m.querySelector('.forge').after(links)
  }
  const f=m.querySelector('.forge'),v=f.elements
  function sync(){
   const c=+v.chapter.value
   v.topic.innerHTML='<option value="*">All topics</option>'+topicList(cat,c).map(n=>`<option>${e(n)}</option>`).join('')
   info()
  }
  function info(){
   m.querySelector('#scope').textContent=`${v.count.value} প্রশ্ন · ${v.topic.value==='*'?v.chapter.selectedOptions[0].textContent:v.topic.value}`
  }
  sync();v.chapter.onchange=sync;v.topic.onchange=v.count.onchange=info
  f.onsubmit=ev=>{ev.preventDefault();launch({mode,cat,ch:+v.chapter.value,topic:v.topic.value,count:+v.count.value,format:v.format.value})}
  m.querySelectorAll('[data-chapter],[data-start]').forEach(b=>b.onclick=()=>{
   v.chapter.value=b.dataset.chapter||b.dataset.start;sync()
   if(b.dataset.start)return f.requestSubmit()
   v.topic.value=b.textContent;info();f.scrollIntoView({block:'center'});v.topic.focus({preventScroll:true})
  })
 }
 function enter(h){
  const match=h.match(/^(exams|practice)(?:-(tense|pos|bn)(?:-(\d+))?)?$/)
  if(!match)return false
  page(match[1],match[2]||'tense',Number(match[3]||0));return true
 }
 function links(h){
  const m=root(),[k,id]=h.split('-')
  let cat,ch=0
  if(k==='bangla'){cat='bn';ch=id?Number(id)+1:0}
  else if(k==='topic'||k==='contexts'||k==='subject'||k==='postests'){
   cat='pos';ch=k==='topic'?GUIDE[id]?.chapter:({noun:2,article:5,adjective:6,adverb:10,verb:8,preposition:11,pronoun:16,conjunction:17,interjection:18})[id]
   if(k==='topic'&&[4,5,6].includes(+id))ch=+id+12
   if(k==='topic'&&ch>=15&&ch<=17&&![4,5,6].includes(+id))ch=0
  }else if(k==='learn'||k==='lesson'){cat='tense';ch=id?.startsWith('t')?+id.slice(1)+1:0}
  if(cat){
   if(!titles[cat][ch-1])ch=0
   const bar=document.createElement('div');bar.className='mode-links'
   bar.innerHTML=`<b>নতুন প্রশ্ন</b><a class="btn sm ghost" href="#${route('practice',cat,ch)}">Practice</a><a class="btn sm" href="#${route('exams',cat,ch)}">Exam →</a>`
   m.prepend(bar)
   if(ch&&['lesson','topic','bangla'].includes(k))Recall.attach(bar,cat,ch,titles[cat][ch-1],h)
  }
  if(['result','review','attempt'].includes(k)){
   const a=[...S.S.exams,...(S.S.history||[])].find(r=>String(r.ts)===id)
   const cfg=a?.questions?.[0]?.generator
   if(cfg){
    const b=document.createElement('button');b.className='btn orange sm';b.textContent='Generate new questions →'
    b.onclick=()=>launch(cfg);(m.querySelector('#rt-img,#again')||m.firstElementChild)?.before(b)
   }
  }
 }
 return {grade,generate,launch,enter,links,banks}
})()
