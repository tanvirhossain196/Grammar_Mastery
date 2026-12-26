/* Question generators, grading + feedback, exam assembly */
(function(G){
'use strict';
const E=G.TM_ENGINE,D=G.TM_DATA,V=E.V,T=E.T,F=E.FORMULA;
const {rnd,pick,shuffle,uniq,cap}=E;
const PV=['I','you','we','they','he','she'];
const PERSON={i:'প্রথম পুরুষ একবচন (I)',sg:'তৃতীয় পুরুষ একবচন (He/She/It বা একবচন Noun)',pl:'বহুবচন বা You/We/They'};
const FORM_BN={'V1':'Verb-এর মূল রূপ (V1)','V1+s/es':'V1 + s/es (He/She/It-এর সঙ্গে)','V2':'Verb-এর দ্বিতীয় রূপ (V2, Past form)','V3':'Verb-এর তৃতীয় রূপ (V3, Past Participle)','V-ing':'Verb + ing (Present Participle)'};
const POL_BN={a:'ইতিবাচক (Affirmative)',n:'নেতিবাচক (Negative)',q:'প্রশ্নবোধক (Interrogative)',nq:'নেতিবাচক-প্রশ্নবোধক'};
const strip=w=>w.replace(/[.?!,]/g,'');
const PROPER=new Set(['Dhaka','Rahim','Karim','Sylhet','Khulna','Gazipur',"Cox's",'Bazar','Friday','Fridays','Sunday','Sundays','December','January','June','July','SSC','TV','Eid','Mecca','Bangladesh','English','Facebook','SSC']);
const cardsOf=text=>text.replace(/[.?!]$/,'').split(' ').map((w,i)=>i===0&&w!=='I'&&!PROPER.has(w)?w.toLowerCase():w);
function canVary(ex){return !ex.bn||false;}
function subjFor(ex,vary){
  if(vary&&['I','we','you','they','he','she'].includes(ex.s)&&ex.v!=='rain'&&!/\b(my|our|his|her|your|their)\b/i.test(ex.o+' '+ex.tail)&&!/^(I|we)$/.test(ex.s+'')===false||vary&&['I','we','you','they','he','she'].includes(ex.s)&&ex.v!=='rain'&&!/\b(my|our|his|her|your|their)\b/i.test(ex.o+' '+ex.tail))return pick(PV);
  return ex.s;
}
/* ---- synthetic example bank (keeps questions fresh; no Bangla attached) ---- */
const SYN_VO={read:['a book','the newspaper','a story','the notice'],write:['a letter','an email','a report','a short note'],eat:['rice','an apple','lunch','noodles'],drink:['water','juice','milk','tea'],play:['cricket','chess','carrom','badminton'],study:['English','grammar','mathematics','science'],watch:['a film','the match','the news','a drama'],cook:['dinner','fish curry','rice','soup'],buy:['a shirt','vegetables','a notebook','a bag'],clean:['the room','the kitchen','the window','the garden'],open:['the door','the window','the box','the gate'],close:['the shop','the gate','the book'],call:['the doctor','the manager'],help:['the poor','the old woman'],visit:['the museum','a village','the zoo'],teach:['grammar','mathematics','the students'],sing:['a song','a folk song'],drive:['a car','a truck'],wash:['the dishes','the clothes','the car'],paint:['the wall','a picture','the gate'],build:['a house','a bridge','a small shop'],send:['a message','a parcel','an email'],meet:['the teacher','the guests'],learn:['a new lesson','a poem','French'],prepare:['the lesson','the report','breakfast'],complete:['the project','the task','the homework'],sell:['vegetables','old books','fruit'],ride:['a bicycle','a horse'],explain:['the rule','the lesson'],use:['a dictionary','a laptop'],bring:['some water','the books'],cut:['the cake','the paper'],speak:['English','Bangla'],go:['to the market','to the park','to the library','to school'],come:['to the office','to the party'],work:['in a factory','in the field','at a bank'],walk:['in the park','along the river'],run:['in the field','on the road'],sleep:['in the room'],wait:['for the bus','for the doctor'],travel:['to Sylhet','to Chattogram'],swim:['in the pond','in the river'],laugh:['at the joke'],listen:['to music','to the news'],look:['at the picture','at the sky'],talk:['to the teacher','to the manager'],ask:['a question'],join:['the club','the team'],attend:['the meeting','the class'],harvest:['rice','wheat'],boil:['water','eggs'],pay:['the bill','the fee'],keep:['the promise'],choose:['a gift','a topic'],tell:['a story','a joke'],catch:['the bus','the train'],find:['the key','a wallet'],reach:['the station','the village'],take:['a photo','a rest'],make:['tea','a cake'],give:['a gift','a speech'],get:['a ticket','a prize'],begin:['the lesson','the work'],finish:['the work','the exercise'],start:['the engine','the class'],win:['the match','the prize'],arrive:['at the station','at school'],live:['in Dhaka','in a village'],stay:['at home','in a hotel'],clean2:[]};
const SYN_TAIL=[['every day','every morning','on Sundays','at home','in the evening','every week'],['now','at the moment','today','right now'],['','','~just','~already','this week','today'],['for two hours','since morning','for a long time','since 5 pm','for three days'],['yesterday','last week','last night','two days ago','last month'],['at 8 pm yesterday','when the bell rang','at this time yesterday','at noon yesterday'],['~already|before the class started','before the guests came','~already|when the bell rang'],['for an hour before the rain stopped','for two hours when the bell rang','for a long time before the exam'],['tomorrow','next week','next month','soon','tonight'],['at 9 am tomorrow','this time next week','at 6 pm tomorrow'],['by 5 pm','by Friday','by tomorrow','before the class starts'],['for two years by next month','for ten years by 2030','for three hours by 6 pm']];
const SYN_S=['I','you','we','they','he','she','the boy','the girl','the children+','the teacher','the students+','the farmers+','the doctor','Rahim','Sumi','Karim','Tania','the birds+'];
function synEx(t){
  for(let i=0;i<30;i++){
    const v=pick(Object.keys(SYN_VO).filter(k=>V[k]&&SYN_VO[k].length));
    const o=pick(SYN_VO[v]);const tail=pick(SYN_TAIL[t]);const s=pick(SYN_S);
    if(t>=5&&/^(rise|die)$/.test(v))continue;
    return {s,v,o,tail,syn:true,bn:''};
  }
  return null;
}
function exOf(t,needBn){
  if(!needBn&&Math.random()<0.7){const sx=synEx(t);if(sx)return sx;}
  let l=D.EX[t];if(needBn)l=l.filter(e=>e.bn);return pick(l);
}
/* ---- persistent "already seen" memory so questions do not come back ---- */
const SEEN_KEY='tm12_seen_v1';let HIST=null;
function hh(str){let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))|0;return (h>>>0).toString(36);}
function histLoad(){if(HIST)return HIST;HIST=new Set();try{const a=JSON.parse(localStorage.getItem(SEEN_KEY)||'[]');a.forEach(x=>HIST.add(x));}catch(e){}return HIST;}
function histSave(){try{let a=[...HIST];if(a.length>3500)a=a.slice(a.length-3000);HIST=new Set(a);localStorage.setItem(SEEN_KEY,JSON.stringify(a));}catch(e){}}
function histClear(){HIST=new Set();try{localStorage.removeItem(SEEN_KEY);}catch(e){}}
function build(t,ex,pol,s,opts){return E.makeEx(t,pol||'a',ex,s,opts);}
function sameEx(res){return res.verb+'|'+res.obj+'|'+res.tail;}

/* ---------- corruption ---------- */
function otherAux(a,cls){
  const sets={be:['am','is','are'],bePast:['was','were'],have:['have','has'],do:['do','does']};
  for(const k in sets)if(sets[k].includes(a)){const c=sets[k].filter(x=>x!==a);return {pool:c,kind:k};}
  return null;
}
function wrongMainForms(res){
  const v=V[res.verb],t=res.t,pol=res.pol,c=res.cls;let c1=[];
  if([1,3,5,7,9,11].includes(t))c1=[v.v1,v.v2,v.v3,v.s];
  else if([2,6,10].includes(t))c1=[v.v1,v.v2,v.ing,v.s];
  else if(t===0)c1=pol==='a'?(c==='sg'?[v.v1,v.ing,v.v2]:[v.s,v.ing,v.v3]):[v.s,v.v2,v.ing,v.v3];
  else if(t===4)c1=pol==='a'?[v.v1,v.v3,v.ing]:[v.v2,v.v3,v.ing,v.s];
  else if(t===8)c1=[v.s,v.v2,v.ing,v.v3];
  return uniq(c1).filter(x=>x!==res.main);
}
function corrupt(res){
  const words=res.text.split(' ');const lower=words.map(w=>strip(w).toLowerCase());const out=[];
  const rep=(i,newW)=>{const w=words.slice();let nw=newW;const pm=w[i].match(/[.?!]$/);if(i===0)nw=cap(nw);w[i]=nw+(pm?pm[0]:'');if(i!==0&&w[i]===w[i].toUpperCase()&&false)return;return w.join(' ');};
  const del=i=>{const w=words.slice();w.splice(i,1);if(w[0]&&i===0)w[0]=cap(w[0]);return w.join(' ');};
  // agreement on first aux
  if(res.aux.length){const a=res.aux[0];const ai=lower.indexOf(a);
    const oa=otherAux(a);
    if(oa&&ai>=0)oa.pool.forEach(x=>{const txt=rep(ai,x);if(txt)out.push({text:txt,kind:'agree',idx:ai,wrong:x,right:a});});
    // missing aux
    if(ai>=0&&res.pol==='a'&&res.aux.length>=1&&![8,9,10,11].includes(res.t)){out.push({text:del(ai),kind:'missaux',idx:ai,wrong:'—',right:a});}
    if(res.aux.includes('been')){const bi=lower.indexOf('been');if(bi>=0)out.push({text:del(bi),kind:'missaux',idx:bi-1,wrong:'—',right:'been'});}
  } else if(res.t===0&&res.pol==='a'){ // SP affirmative: toggle s
    const v=V[res.verb];const mi=lower.indexOf(res.main.toLowerCase());
    if(mi>=0){const w=res.cls==='sg'?v.v1:v.s;const txt=rep(mi,w);if(txt&&w!==res.main)out.push({text:txt,kind:'agree',idx:mi,wrong:w,right:res.main});}
  }
  // verb form
  const mi=lower.indexOf(res.main.toLowerCase(),1);
  if(mi>=0)wrongMainForms(res).forEach(x=>{const txt=rep(mi,x);if(txt)out.push({text:txt,kind:'verbform',idx:mi,wrong:x,right:res.main});});
  return out.filter(o=>o.text!==res.text);
}
function distractSentences(res,n){
  const cs=shuffle(corrupt(res));const kinds=[];const out=[];
  ['agree','verbform','missaux'].forEach(k=>{const c=cs.find(x=>x.kind===k);if(c&&!out.includes(c.text)){out.push(c.text);}});
  cs.forEach(c=>{if(out.length<n&&!out.includes(c.text))out.push(c.text);});
  // adjacent tense fillers
  const adj=shuffle([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>x!==res.t&&T[x].grp===T[res.t].grp||x===(res.t+4)%12));
  for(const a of adj){if(out.length>=n)break;try{const r=E.make(a,res.pol,res.subjRaw,res.verb,res.obj,res.tail);if(r.text!==res.text&&!out.includes(r.text))out.push(r.text);}catch(e){}}
  return out.slice(0,n);
}
function acceptedFor(res){
  const base=[res.text];
  if(res.pol==='n'||res.pol==='nq'){E.contractVariants(res.text).forEach(x=>base.push(x));}
  if(res.pol==='n'){const r=E.make(res.t,'n',res.subjRaw,res.verb,res.obj,res.tail,{contract:true});base.push(r.text);}
  if([8,9,10,11].includes(res.t)&&(res.cls==='i'||/^we$/i.test(res.subjRaw))){const r=E.make(res.t,res.pol,res.subjRaw,res.verb,res.obj,res.tail,{shall:true});base.push(r.text);if(res.pol==='n')E.contractVariants(r.text).forEach(x=>base.push(x));}
  // fronted time phrase
  const tl=res.tail;if(tl&&/^(by|at|in|on|when|while|before|after|every|yesterday|last|tomorrow|next|this|these|since|for|all|ten|two|one|then|tonight|early|soon)\b/i.test(tl)&&(res.pol==='a'||res.pol==='n')){
    const body=res.text.replace(/[.?!]$/,'');const end=body.toLowerCase().lastIndexOf(' '+tl.toLowerCase());
    if(end>0){const core=body.slice(0,end);const front=cap(tl)+', '+(core.startsWith('I ')?core:core[0].toLowerCase()+core.slice(1))+'.';base.push(front);}}
  return uniq(base);
}
const CAT_OF_KIND={agree:'agree',verbform:'verbform',missaux:'missaux'};

/* ---------- explanations ---------- */
function auxChangeNote(res){
  const t=res.t,c=res.cls;
  if([8,9,10,11,6,7,4].includes(t)&&!(t===5))return null;
  return null;
}
function whyText(res){ // Bangla explanation why sentence is correct
  const t=res.t,c=res.cls,S=res.subject;const parts=[];
  const firstAux=res.aux[0];
  if(res.pol==='a'&&!res.aux.length&&t===0)parts.push(`Subject “${S}” হলো ${PERSON[c]}। Simple Present-এ ${c==='sg'?'He/She/It বা একবচন Subject থাকলে V1-এর সঙ্গে s/es যোগ হয়':'I/You/We/They বা বহুবচন Subject থাকলে V1 অপরিবর্তিত থাকে'}, তাই “${res.main}” বসেছে।`);
  else if(res.pol==='a'&&!res.aux.length&&t===4)parts.push(`কাজটি অতীতে শেষ হয়ে গেছে, তাই Verb-এর দ্বিতীয় রূপ (V2) “${res.main}” বসেছে।`);
  else if(firstAux){
    if(['am','is','are'].includes(firstAux))parts.push(`Subject “${S}” হলো ${PERSON[c]}, তাই এখানে “${firstAux}” ব্যবহার হয়েছে (I → am, He/She/It → is, You/We/They → are)।`);
    else if(['was','were'].includes(firstAux))parts.push(`Subject “${S}” হলো ${PERSON[c]}, তাই Past-এ “${firstAux}” বসেছে (I/He/She/It → was, You/We/They → were)।`);
    else if(['have','has'].includes(firstAux))parts.push(`Subject “${S}” হলো ${PERSON[c]}, তাই “${firstAux}” ব্যবহার হয়েছে (He/She/It → has, বাকিরা → have)।`);
    else if(['do','does'].includes(firstAux))parts.push(`Negative/Question-এ Simple Present-এর জন্য do/does লাগে; “${S}” ${PERSON[c]}, তাই “${firstAux}” এবং তারপর Verb-এর মূল রূপ (V1)।`);
    else if(firstAux==='did')parts.push('Negative/Question-এ Simple Past-এর জন্য did লাগে; did-এর পরে Verb আবার V1 হয়ে যায়।');
    else if(firstAux==='had')parts.push('Past Perfect-এ Subject যা-ই হোক, helping verb সবসময় “had”।');
    else parts.push(`Future বোঝাতে “${firstAux}” বসে; will/shall-এর রূপ Subject অনুযায়ী বদলায় না।`);
  }
  if(res.verbForm&&(res.aux.length||res.pol!=='a'||t===0||t===4))parts.push(`Main verb “${res.main}” হলো ${FORM_BN[res.verbForm]||res.verbForm}।`);
  parts.push(`সূত্র (${POL_BN[res.pol]}): ${res.formula}`);
  return parts.join(' ');
}

/* ---------- structured (coloured) explanation ---------- */
function whyBlocks(res){
  try{
    if(!res||!res.aux)return null;
    const t=res.t,c=res.cls,S=res.subject,bl=[];const a0=res.aux[0];
    bl.push({k:'tense',icon:'🕒',label:'Tense',text:`${T[t].en} · ${POL_BN[res.pol]}`});
    if(D.TM[t]&&D.TM[t].rationale)bl.push({k:'when',icon:'💡',label:'কখন ব্যবহার হয়',text:D.TM[t].rationale});
    bl.push({k:'subj',icon:'👤',label:'Subject',text:`“${S}” = ${PERSON[c]}`});
    if(a0){
      let why='';
      if(['am','is','are'].includes(a0))why='I → am · He/She/It → is · You/We/They → are';
      else if(['was','were'].includes(a0))why='I/He/She/It → was · You/We/They → were';
      else if(['have','has'].includes(a0))why='He/She/It → has · বাকিরা → have';
      else if(['do','does'].includes(a0))why='He/She/It → does · বাকিরা → do (Negative/Question-এ)';
      else if(a0==='did')why='Past-এর Negative/Question-এ did; তারপর Verb আবার V1';
      else if(a0==='had')why='Past Perfect-এ সবসময় had';
      else why='will/shall Subject অনুযায়ী বদলায় না';
      bl.push({k:'aux',icon:'🧩',label:'Helping verb',text:`“${res.aux.join(' ')}” — ${why}`});
    }else if(t===0&&res.pol==='a'){
      bl.push({k:'aux',icon:'🧩',label:'Helping verb',text:'লাগে না — Simple Present Affirmative-এ Verb নিজেই কাজ করে'});
    }else if(t===4&&res.pol==='a'){
      bl.push({k:'aux',icon:'🧩',label:'Helping verb',text:'লাগে না — Simple Past Affirmative-এ Verb-এর V2 বসে'});
    }
    if(res.verbForm)bl.push({k:'verb',icon:'✍️',label:'Main verb',text:`“${res.main}” = ${FORM_BN[res.verbForm]||res.verbForm}`+((t===0&&res.pol==='a'&&!res.aux.length)?(c==='sg'?' — একবচন Subject, তাই s/es':' — Subject I/You/We/They বা বহুবচন, তাই s/es নেই'):'')});
    bl.push({k:'rule',icon:'📐',label:'Formula',text:res.formula,formula:true});
    return bl;
  }catch(e){return null;}
}
function fmlHtml(f){
  const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  return String(f).split(/(\s*\+\s*)/).map(tok=>{const k=tok.trim();if(/^\+$/.test(k))return '<i>+</i>';
    let c='o';if(/^(S|Subject)$/i.test(k))c='s';else if(/^(V1|V2|V3|V-ing|V1\+s\/es|Verb)/i.test(k))c='v';else if(/^(O|Object|Complement|Extra)$/i.test(k))c='o';else if(/^(am|is|are|was|were|have|has|had|will|shall|do|does|did|been|being|have\/has|am\/is\/are|was\/were|do\/does|will\/shall|had been|have been|has been|will have|will be|shall be|will have been|not|\.*)/i.test(k)&&k&&!/^(Object|Complement|Extra)/i.test(k))c='a';
    return `<b class="fm ${c}">${esc(k)}</b>`;}).join(' ');
}

/* ---------- "prove it" question: why was the answer right? ---------- */
const AUXR=[[['am','is','are'],'I → am · He/She/It → is · You/We/They → are'],[['was','were'],'I/He/She/It → was · You/We/They → were'],[['have','has'],'He/She/It → has · বাকিরা → have'],[['do','does'],'He/She/It → does · বাকিরা → do'],[['did'],'Past-এর Negative/Question-এ did; তারপর Verb আবার V1'],[['had'],'Past Perfect-এ সবসময় had'],[['will','shall'],'will/shall Subject অনুযায়ী বদলায় না']];
function proofOf(res){
  try{
    if(!res||!res.aux)return null;
    const kinds=['formula','tense'];if(res.aux.length)kinds.push('aux','aux');
    const kind=pick(kinds);let correct,opts=[],prompt;
    if(kind==='aux'){const a=res.aux[0];const row=AUXR.find(r=>r[0].includes(a));if(!row)return proofOf2(res,'formula');
      prompt=`“${a}” কেন বসেছে? সঠিক কারণটি বাছাই করো।`;correct=row[1];opts=shuffle(AUXR.filter(r=>r!==row)).slice(0,3).map(r=>r[1]);}
    else return proofOf2(res,kind);
    const all=shuffle([correct,...opts]);return {kind,prompt,options:all,answer:all.indexOf(correct)};
  }catch(e){return null;}
}
function proofOf2(res,kind){
  const t=res.t;let correct,pool,prompt;
  if(kind==='tense'){prompt='এই বাক্যটি কোন Tense-এ লেখা? প্রমাণ করো।';correct=T[t].en;pool=T.map(x=>x.en).filter(x=>x!==correct);}
  else{prompt='বাক্যটি কোন Formula মেনে তৈরি হয়েছে?';correct=res.formula;pool=uniq(T.map((x,i)=>E.FORMULA[i][res.pol]).filter(x=>x!==correct));}
  const all=shuffle([correct,...shuffle(pool).slice(0,3)]);return {kind,prompt,options:all,answer:all.indexOf(correct)};
}
function rememberPair(res){
  try{const ex={s:res.subjRaw,v:res.verb,o:res.obj,tail:res.tail};
    const cands=shuffle(['I','you','we','they','he','she'].filter(x=>x.toLowerCase()!==res.subjRaw.toLowerCase()));
    const diff=cands.filter(x=>E.subj(x).cls!==res.cls);
    for(const a of [...diff,...cands]){const ad=E.adaptEx(ex,a);if(!ad)continue;const r2=E.make(res.t,res.pol,a,res.verb,ad.o,ad.tail);return [res.text+' ✓',r2.text+' ✓'];}
    return [res.text+' ✓'];}catch(e){return [res.text+' ✓'];}
}
function breakdown(res){
  return {Subject:res.subject,'Helping Verb':res.aux.join(' ')||'— (নেই)','Main Verb':res.main,'Verb Form':res.verbForm,Object:[res.obj,res.tail].filter(Boolean).join(' ')||'—',Tense:T[res.t].en,Formula:res.formula};
}

/* ---------- question constructors ---------- */
let QID=0;
function mk(type,t,o){return Object.assign({id:'q'+(++QID),type,t,diff:null,kind:'choice',key:type+'|'+t},o);}
const TYPE_DIFF={mcq:'e',fill:'e',identify:'e',b2e:'m',e2b:'e',correct:'h',findmistake:'h',helpverb:'e',verbform:'e',arrange:'m',buildformula:'m',toneg:'m',toq:'m',toaff:'m',chooseformula:'m',matchformula:'m',matchbn:'e',complete:'m',writeown:'h',whytense:'h',compare:'h',person:'e',svo:'e'};
const TYPE_LABEL={bangla:"বাংলা ব্যাকরণ",context:"Parts of Speech",mcq:'MCQ — সঠিক উত্তর বাছাই',fill:'Fill in the blank',identify:'Identify the tense',b2e:'Bangla → English',e2b:'English → Bangla',correct:'Correct the sentence',findmistake:'Find the mistake',helpverb:'Choose the helping verb',verbform:'Select the verb form',arrange:'Arrange the words',buildformula:'Build with a formula',toneg:'Affirmative → Negative',toq:'Affirmative → Question',toaff:'Negative → Affirmative',chooseformula:'Choose the formula',matchformula:'Match tense with formula',matchbn:'Match English with Bangla',complete:'Complete the sentence',writeown:'Write your own sentence',whytense:'Why this tense?',compare:'Tense comparison',person:'Person & number',svo:'Subject, verb, object'};
function setDiff(q,t){let d=TYPE_DIFF[q.type];if(d==='e'&&[3,7,9,10,11].includes(t))d='m';q.diff=d;return q;}
function choiceQ(type,t,res,prompt,opts,ansIdx,extra){
  const order=shuffle(opts.map((o,i)=>i));const options=order.map(i=>opts[i]);const answer=order.indexOf(ansIdx);
  return setDiff(mk(type,t,Object.assign({kind:'choice',prompt,options,answer,res,key:type+'|'+(res?res.text:prompt)},extra||{})),t);
}
function sentenceQ(type,t,res,prompt,stem,bn,accepted,extra){
  const tapOpts=type==="b2e"?uniq(shuffle(T.map((_,i)=>i).filter(i=>i!==t)).map(i=>E.make(i,res.pol,res.subjRaw,res.verb,res.obj,res.tail).text).filter(x=>x!==res.text)).slice(0,3):(()=>{const d=distractSentences(res,3);if(d.length<2)return null;return d;})();
  const cards=cardsOf(res.text);
  let q=mk(type,t,Object.assign({kind:'sentence',prompt,stem,bn,accepted,res,answerText:res.text,cards:shuffle(cards),
     tap:tapOpts?shuffle([res.text,...tapOpts]):null,key:type+'|'+(stem||'')+'|'+res.text},extra||{}));
  return setDiff(q,t);
}
const G_={};
G_.mcq=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','a','n','q']),subjFor(ex,!ex.bn));const d=distractSentences(res,3);if(d.length<3)return G_.mcq(t);
  return choiceQ('mcq',t,res,'Which sentence is correct? (কোন বাক্যটি সঠিক?)',[res.text,...d],0,{cat:'verbform',catAuto:true,pdfFree:true});};
G_.fill=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','a','n','q']),subjFor(ex,!ex.bn));const words=res.text.split(' ');const low=words.map(w=>strip(w).toLowerCase());
  let target,wrongs=[];const useAux=res.aux.length&&Math.random()<.7;
  if(useAux){const first=low.indexOf(res.aux[0]);const n=(res.aux[1]==='been'&&Math.random()<.5)?2:1; // blank first aux (and been)
    let idxs=[first];if(res.aux.length>1&&low[first+1]==='been'&&n===2)idxs.push(first+1);
    if(res.pol==='q'||res.pol==='nq'){idxs=[0];}
    // for negative contraction forms keep simple
    if(res.pol==='nq'||(res.pol==='n'&&low.includes('not')&&false))return G_.fill(t);
    target=idxs.map(i=>words[i]).join(' ');const w2=words.slice();idxs.slice().reverse().forEach((i,k)=>{if(k===idxs.length-1)w2[i]='_____';else w2.splice(i,1);});
    const stem=w2.join(' ');const ans=strip(target);const ansL=ans.toLowerCase();
    const alts=new Set();corrupt(res).filter(c=>c.kind==='agree'||c.kind==='missaux').forEach(c=>{if(c.kind==='agree')alts.add(c.wrong);});
    ['am','is','are','was','were','have','has','had','do','does','did','will','shall'].forEach(x=>alts.add(x));
    let pool=[...alts].filter(x=>x!==ansL);
    if(idxs.length===2){pool=[res.aux[0]==='has'?'have been':'has been','had been','is been','have'].filter(x=>x!==ansL);}
    const first4=shuffle(pool.filter(x=>!(['will','shall','did'].includes(x)&&!['will','shall','did'].includes(ansL)&&Math.random()<.5))).slice(0,3);
    return setDiff(mk('fill',t,{kind:'blank',prompt:'Fill in the blank (শূন্যস্থান পূরণ করো)',stem:(res.pol==='q'?stem.replace('_____','_____').replace(/\?$/,'?'):stem),res,blankAns:ansL,accepted:[ansL],options:shuffle([ansL,...first4]),cat:CAT_OF_KIND.agree&&'aux',cards:shuffle([ansL,...first4]),key:'fill|'+stem}),t);
  }
  const mi=low.indexOf(res.main.toLowerCase(),1)>=0?low.indexOf(res.main.toLowerCase(),1):low.indexOf(res.main.toLowerCase());
  const w2=words.slice();w2[mi]='_____'+(res.t===0&&0?'':'');const ans=res.main;const wr=wrongMainForms(res).slice(0,3);
  if(wr.length<3)return G_.fill(t);
  return setDiff(mk('fill',t,{kind:'blank',prompt:`Fill in the blank with the correct form of “${V[res.verb].v1}” (সঠিক Verb form বসাও)`,stem:w2.join(' ')+'',res,blankAns:ans.toLowerCase(),accepted:[ans.toLowerCase()],options:shuffle([ans,...wr]),cards:shuffle([ans,...wr]),cat:'verbform',key:'fillv|'+w2.join(' ')}),t);};
G_.identify=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','a','n','q']),subjFor(ex,!ex.bn));
  const grp=T.map((x,i)=>i).filter(i=>i!==t&&(T[i].grp===T[t].grp||i%4===t%4));const dis=shuffle(grp).slice(0,3);
  return choiceQ('identify',t,res,'Identify the tense of this sentence (এই বাক্যের Tense কী?)',[T[t].en,...dis.map(i=>T[i].en)],0,{stem:res.text,cat:'tense',bn:ex.bn&&res.pol==='a'?ex.bn:''});};
G_.b2e=(t)=>{const ex=exOf(t,true);let pol='a',bn=ex.bn;const r=Math.random();if(r<.25&&ex.bnN){pol='n';bn=ex.bnN;}else if(r<.45&&ex.bnQ){pol='q';bn=ex.bnQ;}
  const res=build(t,ex,pol,ex.s);return sentenceQ('b2e',t,res,'Translate into English (ইংরেজিতে অনুবাদ করো)',bn,bn,acceptedFor(res),{cat:'trans',hintTense:T[t].en,stemIsBn:true});};
// Contrast a single event, holding actor and object constant.
const events=[
 ['buy','a new dress','একটি নতুন জামা','কেনে কিনছে কিনেছে কিনল কিনছিল কিনেছিল কিনবে কিনতে কিনে'],
 ['write','a letter','একটি চিঠি','লেখে লিখছে লিখেছে লিখল লিখছিল লিখেছিল লিখবে লিখতে লিখে'],
 ['watch','a movie','একটি সিনেমা','দেখে দেখছে দেখেছে দেখল দেখছিল দেখেছিল দেখবে দেখতে দেখে'],
 ['play','football','ফুটবল','খেলে খেলছে খেলেছে খেলল খেলছিল খেলেছিল খেলবে খেলতে খেলে'],
 ['make','a kite','একটি ঘুড়ি','বানায় বানাচ্ছে বানিয়েছে বানাল বানাচ্ছিল বানিয়েছিল বানাবে বানাতে বানিয়ে'],
 ['wash','the car','গাড়িটি','ধোয় ধুচ্ছে ধুয়েছে ধুল ধুচ্ছিল ধুয়েছিল ধোবে ধুতে ধুয়ে'],
 ...['clean|the room|ঘরটি পরিষ্কার','cook|dinner|রাতের খাবার রান্না','build|a house|একটি বাড়ি নির্মাণ','clean|the kitchen|রান্নাঘর পরিষ্কার','cook|rice|ভাত রান্না'].map(x=>[...x.split('|'),'করে করছে করেছে করল করছিল করেছিল করবে করতে করে'])
]
function contrast(t){
 const [v,o,b,forms]=pick(events.slice(t%4===3?1:0)),f=forms.split(' ')
 const [s,bn]=pick([['she','সে'],['he','সে'],['they','তারা'],['Mina','মিনা'],['Rafi','রাফি']])
 const len=pick([['for an hour','এক ঘণ্টা'],['for two hours','দুই ঘণ্টা'],['for thirty minutes','ত্রিশ মিনিট']])
 const form=[f[0],f[1],f[2],f[1],f[3],f[4],f[5],f[4],f[6],f[7]+' থাকবে',f[8]+' ফেলবে',f[7]+' থাকবে']
 const pool=t%4===3?[3,7,11,5]:t===4?[4,1,2,8]:[t,...shuffle([0,1,2,5,8,9,10].filter(i=>i!==t)).slice(0,3)]
 return pool.map(i=>{
  const tail=i%4===3?len[0]:i===6?'before noon':i===10?'by noon':''
  const prefix=i%4===3?len[1]+' ধরে ':i===6?'দুপুরের আগেই ':i===10?'দুপুরের মধ্যে ':''
  return {res:E.make(i,'a',s,v,o,tail),bn:bn+' '+prefix+b+' '+(i===4&&v==='buy'?'কিনেছিল':form[i])+'।'}
 })
}
G_.e2b=t=>{
 const rows=contrast(t),{res,bn}=rows[0]
 return choiceQ('e2b',t,res,'কাজের সময় ও অবস্থা মিলিয়ে সঠিক অনুবাদ বাছো।',rows.map(x=>x.bn),0,{stem:res.text,cat:'trans',bn})
}

G_.correct=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','a','n','q']),subjFor(ex,!ex.bn));const cs=corrupt(res);if(!cs.length)return G_.correct(t);const c=pick(cs);
  return sentenceQ('correct',t,res,'Correct the incorrect sentence (ভুল বাক্যটি শুদ্ধ করো)',c.text,'',acceptedFor(res),{cat:CAT_OF_KIND[c.kind]||'verbform',wrongInfo:c,key:'correct|'+c.text});};
G_.findmistake=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','a','n','q']),subjFor(ex,!ex.bn));const cs=corrupt(res).filter(c=>c.kind!=='missaux');if(!cs.length)return G_.findmistake(t);const c=pick(cs);
  const words=c.text.replace(/[.?!]$/,'').split(' ');const opts=words.slice();
  return setDiff(mk('findmistake',t,{kind:'choice',prompt:'Find the grammatical mistake — click the wrong word (ভুল শব্দটি বাছাই করো)',stem:c.text,options:opts,answer:c.idx,res,cat:CAT_OF_KIND[c.kind]||'verbform',wrongInfo:c,fixed:res.text,key:'find|'+c.text,tokenMode:true}),t);};
G_.helpverb=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','n','q']),subjFor(ex,!ex.bn));if(!res.aux.length)return G_.helpverb(t);
  const words=res.text.split(' ');const low=words.map(w=>strip(w).toLowerCase());const idx=(res.pol==='q')?0:low.indexOf(res.aux[0]);const ans=low[idx];
  if(!ans||/n't$/.test(ans))return G_.helpverb(t);
  const w2=words.slice();w2[idx]='_____';
  const pools={am:['is','are','do'],is:['are','am','does'],are:['is','am','do'],was:['were','is','did'],were:['was','are','did'],have:['has','had','do'],has:['have','had','does'],had:['have','has','did'],do:['does','did','will'],does:['do','did','will'],did:['do','does','had'],will:['shall','would','do'],shall:['will','should','do']};
  if(!pools[ans])return G_.helpverb(t);
  return choiceQ('helpverb',t,res,'Choose the correct helping verb (সঠিক Helping Verb বাছাই করো)',[ans,...pools[ans]],0,{stem:cap(w2.join(' ').replace(/^_____/,'_____')),cat:['am','is','are','was','were','have','has'].includes(ans)?'agree':'aux'});};
G_.verbform=(t)=>{const ex=exOf(t);const res=build(t,ex,pick(['a','a','n','q']),subjFor(ex,!ex.bn));const wr=wrongMainForms(res);if(wr.length<3)return G_.verbform(t);
  const words=res.text.split(' ');const low=words.map(w=>strip(w).toLowerCase());const mi=low.indexOf(res.main.toLowerCase(),1)>=0?low.indexOf(res.main.toLowerCase(),1):0;const w2=words.slice();w2[mi]='_____';
  return choiceQ('verbform',t,res,`Select the correct form of “${V[res.verb].v1}” (Verb-এর সঠিক রূপ বাছাই করো)`,[res.main,...wr.slice(0,3)],0,{stem:w2.join(' '),cat:'verbform'});};
G_.arrange=(t)=>{const ex=exOf(t,Math.random()<.5);const bnOK=!!ex.bn;const res=build(t,ex,pick(['a','a','n','q']),bnOK&&Math.random()<.6?ex.s:subjFor(ex,!ex.bn));
  return sentenceQ('arrange',t,res,'Arrange the words to make a correct sentence (শব্দগুলো সাজিয়ে বাক্য তৈরি করো)','','',acceptedFor(res),{cat:'order',startBuild:true,jumbled:true,hintTense:T[t].en});};
G_.buildformula=(t)=>{const ex=exOf(t);const pol=pick(['a','n','q']);const res=build(t,ex,pol,subjFor(ex,!ex.bn));
  const extras=shuffle(corrupt(res).map(c=>c.wrong).filter(x=>x&&x!=='—')).slice(0,2);
  const q=sentenceQ('buildformula',t,res,`Build a sentence using the formula (সূত্র ব্যবহার করে বাক্য গঠন করো) — ${T[t].en} · ${POL_BN[pol]}`,'Formula: '+res.formula,'',acceptedFor(res),{cat:'order',startBuild:true,extraCards:extras,formula:res.formula});
  q.cards=shuffle([...cardsOf(res.text),...extras]);return q;};
function convQ(type,t,from,to,promptEn){const ex=exOf(t);const s=subjFor(ex,!ex.bn);const src=build(t,ex,from,s);const res=build(t,ex,to,s);
  return sentenceQ(type,t,res,promptEn,src.text,'',acceptedFor(res),{cat:to==='n'||from==='n'?'neg':'qform',src});}
G_.toneg=(t)=>convQ('toneg',t,'a','n','Change into the negative (Negative বাক্যে রূপান্তর করো)');
G_.toq=(t)=>convQ('toq',t,'a','q','Change into a question (প্রশ্নবোধক বাক্যে রূপান্তর করো)');
G_.toaff=(t)=>convQ('toaff',t,'n','a','Change into the affirmative (ইতিবাচক বাক্যে রূপান্তর করো)');
G_.chooseformula=(t)=>{const ex=exOf(t);const pol=pick(['a','a','n','q']);const res=build(t,ex,pol,subjFor(ex,!ex.bn));
  const others=shuffle([...Array(12).keys()].filter(i=>i!==t&&F[i][pol]!==F[t][pol])).slice(0,3);
  return choiceQ('chooseformula',t,res,`Choose the formula that matches this ${POL_BN[pol].split(' ')[0]} sentence (সঠিক সূত্র বাছাই করো)`,[F[t][pol],...others.map(i=>F[i][pol])],0,{stem:res.text,cat:'tense'});};
G_.matchformula=(t)=>{const ts=shuffle([...Array(12).keys()]).slice(0,4);if(!ts.includes(t))ts[0]=t;
  return setDiff(mk('matchformula',t,{kind:'match',prompt:'Match each tense with its formula (Tense-এর সঙ্গে সূত্র মেলাও)',pairs:ts.map(i=>({l:T[i].en,r:F[i].a})),rightOrder:shuffle([0,1,2,3]),cat:'tense',key:'mf|'+ts.sort().join()}),t);};
G_.matchbn=t=>{
 const pairs=shuffle(contrast(t).map(x=>({l:x.res.text,r:x.bn})))
 return setDiff(mk('matchbn',t,{kind:'match',prompt:'একই কাজের চারটি সময় মিলিয়ে দেখো',pairs,rightOrder:shuffle([0,1,2,3]),cat:'trans',key:'mb|'+pairs.map(x=>x.l).sort().join()}),t)
};
G_.complete=(t)=>{const ex=exOf(t,Math.random()<.4);const res=build(t,ex,'a',subjFor(ex,!ex.bn));const words=res.text.replace(/[.?!]$/,'').split(' ');
  const cut=res.aux.length?words.findIndex((w,i)=>i>0&&strip(w).toLowerCase()===res.aux[0])+1:2;if(cut<=0||words.length-cut<2)return G_.complete(t);
  const head=words.slice(0,cut).join(' ');const rest=words.slice(cut).join(' ');
  return setDiff(mk('complete',t,{kind:'blank',prompt:`Complete the sentence in ${T[t].en} (বাক্যটি সম্পূর্ণ করো)`,stem:head+' ______',res,blankAns:rest.toLowerCase(),accepted:[rest],options:shuffle([rest,...distractSentences(res,3).map(s=>s.replace(/[.?!]$/,'').split(' ').slice(cut).join(' '))].filter((x,i,a)=>a.indexOf(x)===i)).slice(0,4),cards:shuffle(cardsOf(rest+'.')),bn:ex.bn&&res.s===ex.s?ex.bn:'',cat:'verbform',tapIncludesAnswer:true,key:'comp|'+head+'|'+rest}),t);};
G_.writeown=(t)=>{const ex=exOf(t);const s=pick(PV);const vk=pick(Object.keys(V).filter(k=>!['rain','rise'].includes(k)&&(t!==4||V[k].v1!==V[k].v2)));
  const model=E.make(t,'a',s,vk,'','');
  return setDiff(mk('writeown',t,{kind:'free',prompt:`Write your own English sentence in ${T[t].en} Tense (নিজে একটি বাক্য লেখো)`,stem:`Tense: ${T[t].en} · Subject: ${s} · Verb: ${V[vk].v1} (${V[vk].bn})`,hint:{s,vk},res:model,cat:'tense',key:'own|'+t+s+vk}),t);};
G_.whytense=(t)=>{const ex=exOf(t);const res=build(t,ex,'a',subjFor(ex,!ex.bn));
  const others=shuffle([...Array(12).keys()].filter(i=>i!==t)).slice(0,3);
  return choiceQ('whytense',t,res,`Why is ${T[t].en} used here? (এই Tense কেন ব্যবহার হয়েছে?)`,[D.TM[t].rationale,...others.map(i=>D.TM[i].rationale)],0,{stem:res.text,cat:'tense'});};
const GROUPS=[[0,1],[2,4],[2,3],[4,5,6],[6,7],[8,9],[10,11],[1,5,9],[2,6,10]];
G_.compare=(t)=>{const grp=GROUPS.filter(g=>g.includes(t));if(!grp.length)return G_.compare(pick([0,1,2,4,6,8,10]));const g=pick(grp);
  const ex=pick(D.EX[t].filter(e=>e.tail));if(!ex)return G_.compare((t+1)%12);const s=subjFor(ex,!ex.bn);
  const opts=g.map(i=>E.makeEx(i,'a',ex,s).text);const res=build(t,ex,'a',s);
  return choiceQ('compare',t,res,`Which sentence fits the time clue “${ex.tail}”? (Time clue অনুযায়ী কোন বাক্যটি সঠিক?)`,[res.text,...opts.filter(x=>x!==res.text)],0,{cat:'tense',tailClue:ex.tail});};
G_.person=(t)=>{const L=[['Rahim','he','একজন ব্যক্তি, পুরুষ'],['Rahim and Karim','they','দুজন (বহুবচন)'],['The book','it','জড় বস্তু (একবচন)'],['The books','they','জড় বস্তু (বহুবচন)'],['Milk','it','অগণনীয় বস্তু'],['My mother','she','একজন নারী'],['The students','they','অনেক ব্যক্তি'],['A dog','it','প্রাণী (একবচন)'],['Tania','she','একজন নারী'],['You and I','we','তুমি ও আমি']];
  const x=pick(L);const wrong=shuffle(['he','she','it','they','we','I','you'].filter(p=>p!==x[1])).slice(0,3);
  return setDiff(mk('person',t,{kind:'choice',prompt:`“${x[0]}” — which pronoun can replace it? (কোন Pronoun বসবে?)`,options:shuffle([x[1],...wrong]).map(String),answer:0,cat:'agree',expl:`“${x[0]}” হলো ${x[2]}, তাই ${x[1]}।`,key:'person|'+x[0]}),t);};
G_.svo=(t)=>{const ex=pick(D.EX[0].filter(e=>e.o));const res=E.make(0,'a',ex.s,ex.v,ex.o,'');const role=pick(['Subject','Verb','Object']);
  const ans={Subject:res.subject,Verb:res.main,Object:res.obj}[role];const all=uniq([res.subject,res.main,res.obj,'a','the']).filter(x=>x&&x!==ans);
  return choiceQ('svo',t,res,`In “${res.text}”, which part is the ${role}? (${role} কোনটি?)`,[ans,...shuffle(all).slice(0,3)],0,{cat:'order'});};
// fix: choiceQ for svo/person options order arrays
G_.person.fix=1;
G_.mcq.t=1;

/* person question needs options already strings w/ answer index 0; shuffle handled */
const _person=G_.person;G_.person=(t)=>{const q=_person(t);const opts=q.options;const ans=opts[0];const order=shuffle(opts.map((o,i)=>i));q.options=order.map(i=>opts[i]);q.answer=order.indexOf(0);return q;};

function gen(type,t,tries){tries=tries||0;try{const q=G_[type](t);q.pdfFree=undefined;return q;}catch(e){if(tries>20)throw e;return gen(type,t,tries+1);}}

/* ---------- grading ---------- */
function lessonTipFor(cat,t){return {cat,lesson:E.CAT_LESSON[cat],tense:t};}
function finalizeFeedback(q,fb){fb.type=q.type;fb.t=q.t;if(q.res&&!fb.blocks){fb.blocks=whyBlocks(q.res);}fb.catBn=fb.cat?E.CAT_BN[fb.cat]:'';fb.catEn=fb.cat?E.CAT[fb.cat]:'';fb.tip=fb.cat?lessonTipFor(fb.cat,q.t):null;return fb;}
const GOOD=['Excellent!','Correct Answer!','Well Done!','Perfect!'];
function translate(q,resp){
  const normal=x=>E.norm(x)
    .replace(/\b(?:right now|at the moment|at present|currently)\b/g,'now')
    .replace(/\b(play(?:s|ed|ing)?)(?: (football|soccer|cricket))? (?:on|in) the (?:field|pitch)\b/g,(_,v,s)=>v+(s?' '+s:'')+' in the field')
    .replace(/\bsoccer\b/g,'football')
    .replace(/\b(each day|every single day)\b/g,'every day').replace(/\beach (morning|evening|night|week)\b/g,'every $1').replace(/\b(centre|colour|favourite|travelling|practise)\b/g,x=>({centre:'center',colour:'color',favourite:'favorite',travelling:'traveling',practise:'practice'})[x])
  const variants=q.accepted.map(normal)
  const neutral=/(^|\s)(সে|তিনি)(\s|$)/.test(q.stem)&&!/(মেয়ে|ছেলে|বোন|ভাই|নারী|পুরুষ)/.test(q.stem)
  if(neutral)for(const a of variants.slice()){
    const swap=a.replace(/\b(he|she)\b/,x=>x==='he'?'she':'he')
    variants.push(swap.replace(/\b(his|her|himself|herself)\b/g,x=>({his:'her',her:'his',himself:'herself',herself:'himself'})[x]))
  }
  for(const a of variants.slice()){
    const m=a.match(/^(.+) (every (?:day|morning|evening|night|week)|yesterday|tomorrow|today|now|last (?:week|night|year))$/)
    if(m)variants.push(m[2]+' '+m[1])
  }
  for(const a of variants.slice()){
    const m=a.match(/^(.+?\b(?:is|am|are|was|were)(?: not)?) (.+) now$/)
    if(m)variants.push(m[1]+' now '+m[2])
  }
  return E.checkSentence(normal(resp||''),variants,q.t,{strict:true})
}
function grade(q,resp){
  if(q.generator)return Arena.grade(q,resp)
  if(q.type==="bangla")return Bangla.grade(q,resp)
  if(q.guide!=null)return Guide.grade(q,resp)
  if(q.freeLab||q.bnWrite){
    const normBn=x=>x.normalize('NFC').replace(/[।.!?,]/g,'').trim().replace(/\s+/g,' ').replace(/^ও /,'সে ').replace(/প্রত্যেক দিন/g,'প্রতিদিন').replace(/প্রতি দিন/g,'প্রতিদিন')
      .replace(/একটা /g,'একটি ').replace(/নতুন পোশাক/g,'নতুন জামা')
      .replace(/কিনেছিলো$/,'কিনেছিল').replace(/কিনলো$/,'কিনল').replace(/দুই ঘণ্টা/g,'দু ঘণ্টা')
      .replace(/ঘন্টা/g,'ঘণ্টা').replace(/৩০ মিনিট/g,'ত্রিশ মিনিট')
    const det=q.freeLab?E.detect(resp):null
    const issues=q.freeLab?G.TM_PAGES.quickIssues(resp,det>=0?det:q.t):[]
    const correct=q.freeLab?det===q.t&&!issues.length&&E.toks(resp).length>=2:([q.bn,...(q.t===4?[q.bn.replace(/কিনেছিল$/,'কিনল').replace(/কিনেছিল।$/,'কিনল।')]:[])]).some(b=>normBn(resp)===normBn(b))
    const why=(q.freeLab?('Detected tense · '+(T[det]?.en||'Unknown')+' '+issues.map(x=>x.bn).join(' ')):q.stem)+' · '+T[q.t].en+' · '+D.TM[q.t].rationale
    return finalizeFeedback(q,{correct,score:+correct,yours:resp,answer:q.freeLab?(correct?resp:F[q.t].a):q.bn,correctLabel:'Correct',result:correct?'Correct':'Wrong',why,rule:F[q.t].a,cat:'trans'})
  }
  if(q.book){
    const correct=G.TM_PAGES.checkBlank(q.stem,resp||'',q.book)
    return finalizeFeedback(q,{correct,score:+correct,yours:resp,answer:q.book,correctLabel:'Correct',result:correct?'Correct':'Wrong',why:T[q.t].en+' · '+D.TM[q.t].rationale,rule:F[q.t].a})
  }
  if(q.lab){
    const c=translate(q,resp),t=q.t
    return finalizeFeedback(q,{correct:c.correct,score:+c.correct,yours:resp,answer:q.accepted[0],correctLabel:'Correct',result:c.correct?'Correct':'Wrong',why:c.issues.map(x=>x.bn).join(' ')+' '+(D.TM[t]?.rationale||q.stem),rule:F[t]?.[q.pol||'a'],cat:c.issues[0]?.cat})
  }
  const res=q.res;let score=0,fb={};
  const bnOf=()=>q.bn||(q.res&&D.EX[q.res.t].find(e=>e.verb===undefined&&false))||'';
  if(q.kind==='choice'){const ok=resp===q.answer;score=ok?1:0;
    const yours=resp==null?'(উত্তর দেওয়া হয়নি)':q.options[resp];const right=q.options[q.answer];
    fb={correct:ok,score,yours:q.tokenMode?(q.stem.replace(/[.?!]$/,'').split(' ')[resp]||yours):yours,answer:q.tokenMode?q.fixed:right,cat:q.cat};
    if(res){fb.bn=q.bn||'';fb.why=q.tokenMode?`ভুল শব্দ: “${q.wrongInfo.wrong}” — সঠিক রূপ “${q.wrongInfo.right}”। ${whyText(res)}`:(q.type==='identify'||q.type==='whytense'||q.type==='compare'||q.type==='chooseformula'?`${T[res.t].en} Tense। ${D.TM[res.t].rationale} ${whyText(res)}`:whyText(res));fb.rule=res.formula;fb.remember=rememberPair(res);}
    else{fb.why=q.expl||'';}
    if(q.type==='findmistake'&&!ok)fb.cat=q.cat;
    if(q.type==='helpverb'&&!ok){fb.cat=q.cat;}
    if(q.type==='mcq'&&!ok){const c=corrupt(res).find(c=>c.text===q.options[resp]);fb.cat=c?CAT_OF_KIND[c.kind]:'tense';}
    if(q.type==='e2b'&&!ok)fb.why='সঠিক অর্থ: '+q.options[q.answer]+'। '+(res?whyText(res):'');
  } else if(q.kind==='blank'){
    let txt=resp;const ok=E.norm(txt||'')===E.norm(q.blankAns);score=ok?1:0;
    fb={correct:ok,score,yours:q.stem.replace(/_+/,'['+(txt||'?')+']'),answer:q.stem.replace(/_+/,q.blankAns?(q.type==='complete'?q.accepted[0]:q.blankAns):''),cat:q.cat,why:res?whyText(res):'',rule:res&&res.formula,remember:res&&rememberPair(res),bn:q.bn||''};
    if(!ok&&q.type==='fill'){fb.cat=q.cat==='aux'?(['am','is','are','was','were','have','has'].includes(q.blankAns)?'agree':'aux'):'verbform';}
    if(!ok&&q.type==='complete'){const c=E.checkSentence((q.stem.replace(/\s*_+/,'')+' '+(txt||'')).trim()+'.',acceptedFor(res),res.t);score=c.score*0.5>0?c.score:0;fb.score=score;fb.issues=c.issues;fb.cat=c.issues[0]?c.issues[0].cat:'verbform';fb.partial=score>0;if(c.correct){fb.correct=true;fb.score=1;score=1;}}
  } else if(q.kind==='sentence'){
    const c=q.type==='b2e'?translate(q,resp):E.checkSentence(resp||'',q.accepted,res.t,{strict:true});score=c.score;
    const first=c.issues[0];
    fb={correct:c.correct,partial:c.partial&&!c.correct,score,yours:resp||'(কিছু লেখা হয়নি)',answer:q.answerText,cat:c.correct?null:(first?first.cat:q.cat),issues:c.issues,bn:q.bn||'',why:c.correct?(c.alt?'আপনার বাক্যটি ব্যাকরণগতভাবে সঠিক এবং বিকল্প শব্দবিন্যাস হিসেবে গ্রহণযোগ্য। ':'')+whyText(res):(c.issues.map(i=>i.bn).join(' ')+' '+whyText(res)),rule:res.formula,remember:rememberPair(res),detT:c.detT};
    if(!c.correct&&q.type==='b2e'&&c.detT!=null&&c.detT!==res.t&&!first)fb.cat='tense';
    if(!c.correct&&c.issues.length&&c.issues[0].cat==='order'&&(q.type==='toneg'))fb.cat='neg';
    if(!c.correct&&(q.type==='toneg'||q.type==='toaff')&&!c.issues.some(i=>i.cat==='spell'))fb.cat=(c.issues[0]&&['agree','verbform','missaux','spell'].includes(c.issues[0].cat))?c.issues[0].cat:'neg';
    if(!c.correct&&q.type==='toq'&&!c.issues.some(i=>['agree','verbform','spell','missaux','tense'].includes(i.cat)))fb.cat='qform';
  } else if(q.kind==='match'){
    let ok=0;q.pairs.forEach((p,i)=>{if(resp&&resp[i]===q.rightOrder.indexOf(i)){ok++;}});
    score=ok/q.pairs.length;fb={correct:score===1,partial:score>0&&score<1,score,yours:q.pairs.map((p,i)=>`${p.l} → ${resp&&resp[i]!=null&&resp[i]>=0?q.pairs[q.rightOrder[resp[i]]].r:'—'}`).join(' | '),answer:q.pairs.map(p=>`${p.l} → ${p.r}`).join(' | '),cat:q.cat,why:score===1?'সবগুলো সঠিক মিলেছে।':`${ok}/${q.pairs.length}টি মিলেছে। সূত্র ও অর্থ আবার মিলিয়ে দেখুন।`,rule:'',matchRows:q.pairs.map((p,i)=>({l:p.l,yours:resp&&resp[i]>=0?q.pairs[q.rightOrder[resp[i]]].r:'—',right:p.r,ok:resp&&resp[i]===q.rightOrder.indexOf(i)}))};
  } else if(q.kind==='free'){
    const txt=resp||'';const det=E.detect(txt);const iss=E.diagnose(txt,q.t);const w=E.toks(txt);
    const hasVerb=w.some(x=>{const v=V[q.hint.vk];return [v.v1,v.s,v.v2,v.v3,v.ing].includes(x);});
    const hasSubj=w.includes(q.hint.s.toLowerCase());
    const serious=iss.filter(i=>i.cat!=='spell');const okT=det===q.t&&w.length>=2;
    if(okT&&!serious.length&&!iss.length&&hasSubj&&hasVerb)score=1;else if(okT&&hasVerb&&serious.length<=1)score=.5;else if(okT&&w.length>=2)score=.25;else score=0;
    if(iss.some(i=>i.cat==='spell')&&score===1)score=.75;
    const bd=txt?E.diagnose(txt,q.t):[];
    fb={correct:score===1,partial:score>0&&score<1,score,yours:txt||'(কিছু লেখা হয়নি)',answer:q.res.text+' (আদর্শ উদাহরণ)',cat:okT?(serious[0]?serious[0].cat:null):'tense',issues:iss,
      why:(txt?`আপনার বাক্যটি ${det!=null?T[det].en:'অজানা'} Tense হিসেবে শনাক্ত হয়েছে।`:'')+(okT?'':` কিন্তু প্রয়োজন ছিল ${T[q.t].en}। সূত্র: ${F[q.t].a}।`)+' '+iss.map(i=>i.bn).join(' ')+(hasVerb?'':` প্রশ্নে দেওয়া Verb “${V[q.hint.vk].v1}” ব্যবহার করা হয়নি।`)+(hasSubj?'':' প্রশ্নে দেওয়া Subject ব্যবহার করুন।'),rule:F[q.t].a,remember:rememberPair(q.res)};
  }
  fb.partial=false;fb.score=+!!fb.correct;fb.correctLabel=fb.correct?'Correct':'Wrong';
  fb.result=fb.correct?'Correct':(fb.partial?'Partially correct':'Incorrect');
  if(!fb.cat&&!fb.correct)fb.cat='tense';
  return finalizeFeedback(q,fb);
}
function similarOf(q){try{return gen(q.type,q.t);}catch(e){return null;}}

/* ---------- exams ---------- */
const ALLTYPES=Object.keys(TYPE_DIFF).filter(x=>!['person','svo'].includes(x));
function buildQuestions(opts){
  const n=opts.count||20;const tenses=opts.tenses&&opts.tenses.length?opts.tenses:[...Array(12).keys()];
  const types=opts.types&&opts.types.length?opts.types:ALLTYPES;const seen=new Set();const out=[];let guard=0;
  const propo=opts.mixDiff!==false&&!opts.final&&n<=50;
  let plan;
  if(propo){const byD={e:[],m:[],h:[]};types.forEach(t=>byD[TYPE_DIFF[t]].push(t));
    const ne=Math.round(n*.25),nh=Math.round(n*.25),need={e:ne,h:nh,m:n-ne-nh};plan=[];
    ['e','m','h'].forEach(d=>{const pool=byD[d].length?shuffle(byD[d]):types;for(let i=0;i<need[d];i++)plan.push(pool[i%pool.length]);});
    plan=shuffle(plan);
  }else{plan=[];const pool=shuffle(types);for(let i=0;i<n;i++)plan.push(pool[i%pool.length]);plan=shuffle(plan);}
  let ti=shuffle(tenses.slice());let k=0;const H=histLoad();
  for(const type of plan){let q=null,a=0;
    while(!q&&a<40){const t=ti[k%ti.length];k++;a++;try{const c=gen(type,t);if(seen.has(c.key))continue;if(a<30&&H.has(hh(c.key)))continue;seen.add(c.key);q=c;}catch(e){}}
    if(q)out.push(q);}
  while(out.length<n&&guard++<200){const type=pick(types),t=pick(tenses);try{const c=gen(type,t);if(!seen.has(c.key)){seen.add(c.key);out.push(c);}}catch(e){}}
  if(propo){const order={e:0,m:1,h:2};out.sort((a,b)=>order[a.diff]-order[b.diff]);}
  const fin=out.slice(0,n);fin.forEach(c=>H.add(hh(c.key)));histSave();return fin;
}
const SIMPLE=[0,4,8];
const EXAMS=[
 {id:'e1',title:'Foundation Test',bn:'ফাউন্ডেশন টেস্ট',desc:'Subject, Verb, Object, Person, Number, Verb Forms, Helping Verbs.',level:1,types:['person','svo','verbform','helpverb','fill','mcq','identify','chooseformula'],tenses:[0,1,2,4]},
 {id:'e2',title:'Present Tense Test',bn:'বর্তমান কাল টেস্ট',desc:'20 questions covering all four Present Tenses.',level:2,tenses:[0,1,2,3]},
 {id:'e3',title:'Past Tense Test',bn:'অতীত কাল টেস্ট',desc:'20 questions covering all four Past Tenses.',level:3,tenses:[4,5,6,7]},
 {id:'e4',title:'Future Tense Test',bn:'ভবিষ্যৎ কাল টেস্ট',desc:'20 questions covering all four Future Tenses.',level:4,tenses:[8,9,10,11]},
 {id:'e6',title:'Mixed Tense Test',bn:'মিশ্র Tense টেস্ট',desc:'20 randomly selected questions from all 12 tenses.',level:7},
 {id:'e7',title:'Translation Test',bn:'অনুবাদ টেস্ট',desc:'20 Bangla-to-English and English-to-Bangla questions.',level:6,types:['b2e','e2b'],mixDiff:false},
 {id:'e8',title:'Sentence Making Test',bn:'বাক্য গঠন টেস্ট',desc:'20 Bangla prompts — create each English sentence yourself.',level:6,types:['b2e'],mixDiff:false,writeOnly:true},
 {id:'e9',title:'Grammar Correction Test',bn:'ব্যাকরণ সংশোধন টেস্ট',desc:'20 incorrect English sentences that you must correct.',level:5,types:['correct'],mixDiff:false,writeOnly:true},
 {id:'e10',title:'Helping Verb Master Test',bn:'Helping Verb মাস্টার টেস্ট',desc:'am, is, are, was, were, have, has, had, do, does, did, will and shall.',level:1,types:['helpverb','fill','mcq'],mixDiff:false},
 {id:'e11',title:'Verb Form Examination',bn:'Verb Form পরীক্ষা',desc:'V1, V2, V3, V-ing and subject-based verb forms.',level:1,types:['verbform','fill','mcq','correct'],mixDiff:false},
 {id:'e12',title:'Negative and Question Formation',bn:'Negative ও Question গঠন',desc:'All sentence transformation rules.',level:2,types:['toneg','toq','toaff','fill','correct'],mixDiff:false},
 {id:'e13',title:'Tense Comparison Examination',bn:'Tense তুলনা পরীক্ষা',desc:'Confusing pairs and differences between similar tenses.',level:5,types:['compare','whytense','identify','chooseformula'],mixDiff:false},
 {id:'e14',title:'Advanced Mixed Examination',bn:'অ্যাডভান্সড মিশ্র পরীক্ষা',desc:'Harder questions needing contextual tense selection.',level:7,types:['compare','correct','findmistake','whytense','writeown','b2e','buildformula','toq','toneg'],mixDiff:false}
];
for(let t=0;t<12;t++)EXAMS.push({id:'t'+t,title:T[t].en+' Test',bn:T[t].bn+' টেস্ট',desc:'20 questions on '+T[t].en+' only.',level:2+Math.floor(t/4),tenses:[t],tense:t,group:'individual'});
EXAMS.push({id:'final',title:'Grand Final Examination',bn:'গ্র্যান্ড ফাইনাল পরীক্ষা',desc:'100 questions covering the complete syllabus. New random questions on every attempt.',level:8,count:100,final:true});
EXAMS.push({id:'identify',title:'Identify the Tense Challenge',bn:'Tense চেনো',desc:'20 sentences — name the tense, then see why.',level:5,types:['identify'],mixDiff:false});
function examById(id){return EXAMS.find(e=>e.id===id);}
function buildExam(id,extra){const sp=examById(id);return buildQuestions(Object.assign({count:sp.count||20},sp,extra||{}));}
/* Level definitions: 8-level journey */
const LEVELS=[
 {n:1,title:'Grammar Foundation',bn:'ব্যাকরণের ভিত্তি',lessons:['what','sov','verbforms','helping','be','have','do','forms','master','translate'],exam:'e1'},
 {n:2,title:'Present Tense Mastery',bn:'বর্তমান কাল আয়ত্ত',lessons:['t0','t1','t2','t3'],exam:'e2'},
 {n:3,title:'Past Tense Mastery',bn:'অতীত কাল আয়ত্ত',lessons:['t4','t5','t6','t7'],exam:'e3'},
 {n:4,title:'Future Tense Mastery',bn:'ভবিষ্যৎ কাল আয়ত্ত',lessons:['t8','t9','t10','t11'],exam:'e4'},
 {n:5,title:'Tense Comparison',bn:'Tense তুলনা',lessons:['comparison','cheat'],exam:'e13'},
 {n:6,title:'Sentence Making',bn:'বাক্য গঠন',lessons:['practice'],exam:'e8'},
 {n:7,title:'Mixed Tense Practice',bn:'মিশ্র Tense অনুশীলন',lessons:['answers'],exam:'e6'},
 {n:8,title:'Final Examination',bn:'ফাইনাল পরীক্ষা',lessons:[],exam:'final'}];
/* practice rounds for a lesson: Quick Check 5, R1 10, R2 10, Challenge 10, Chapter exam 20 */
const ROUNDS=[{id:'quick',title:'Quick Check',n:5,types:['mcq','fill','identify','helpverb','verbform','e2b','matchbn']},
 {id:'r1',title:'Practice Round 1',n:10,types:['fill','verbform','helpverb','identify','mcq','arrange','e2b','chooseformula','toneg','toq']},
 {id:'r2',title:'Practice Round 2',n:10,types:['b2e','toneg','toq','toaff','arrange','complete','buildformula','correct','matchbn','fill']},
 {id:'ch',title:'Challenge Round',n:10,types:['correct','findmistake','b2e','writeown','whytense','compare','buildformula','toq','toaff','complete']}];
function buildRound(round,tenses,extra){const r=ROUNDS.find(x=>x.id===round);return buildQuestions(Object.assign({count:r.n,types:r.types,tenses,mixDiff:false},extra||{}));}
G.TM_Q={gen,grade,similarOf,buildQuestions,buildExam,buildRound,EXAMS,examById,ROUNDS,LEVELS,TYPE_LABEL,TYPE_DIFF,corrupt,proofOf,histClear,synEx,whyText,whyBlocks,fmlHtml,breakdown,acceptedFor,cardsOf,POL_BN,PERSON,FORM_BN,ALLTYPES,rememberPair};
})(typeof window!=='undefined'?window:globalThis);
