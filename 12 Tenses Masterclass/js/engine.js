/* Ninja Grammar — grammar engine: verbs, sentence generator, tense detector, answer checker */
(function(G){
'use strict';
const VERB_SRC=`go|goes|went|gone|going|যাওয়া
eat|eats|ate|eaten|eating|খাওয়া
drink|drinks|drank|drunk|drinking|পান করা
read|reads|read|read|reading|পড়া
write|writes|wrote|written|writing|লেখা
play|plays|played|played|playing|খেলা
study|studies|studied|studied|studying|পড়াশোনা করা
watch|watches|watched|watched|watching|দেখা
work|works|worked|worked|working|কাজ করা
live|lives|lived|lived|living|বাস করা
learn|learns|learned|learned|learning|শেখা
cook|cooks|cooked|cooked|cooking|রান্না করা
help|helps|helped|helped|helping|সাহায্য করা
visit|visits|visited|visited|visiting|বেড়াতে যাওয়া
open|opens|opened|opened|opening|খোলা
clean|cleans|cleaned|cleaned|cleaning|পরিষ্কার করা
wait|waits|waited|waited|waiting|অপেক্ষা করা
speak|speaks|spoke|spoken|speaking|কথা বলা
buy|buys|bought|bought|buying|কেনা
see|sees|saw|seen|seeing|দেখা
make|makes|made|made|making|বানানো
take|takes|took|taken|taking|নেওয়া
come|comes|came|come|coming|আসা
run|runs|ran|run|running|দৌড়ানো
sleep|sleeps|slept|slept|sleeping|ঘুমানো
call|calls|called|called|calling|ডাকা, ফোন করা
teach|teaches|taught|taught|teaching|পড়ানো
walk|walks|walked|walked|walking|হাঁটা
finish|finishes|finished|finished|finishing|শেষ করা
listen|listens|listened|listened|listening|শোনা
sing|sings|sang|sung|singing|গান গাওয়া
drive|drives|drove|driven|driving|চালানো
rise|rises|rose|risen|rising|ওঠা
close|closes|closed|closed|closing|বন্ধ করা
leave|leaves|left|left|leaving|ছেড়ে যাওয়া
love|loves|loved|loved|loving|ভালোবাসা
like|likes|liked|liked|liking|পছন্দ করা
rain|rains|rained|rained|raining|বৃষ্টি হওয়া
travel|travels|traveled|traveled|traveling|ভ্রমণ করা
start|starts|started|started|starting|শুরু করা
arrive|arrives|arrived|arrived|arriving|পৌঁছানো
win|wins|won|won|winning|জেতা
build|builds|built|built|building|নির্মাণ করা
swim|swims|swam|swum|swimming|সাঁতার কাটা
cry|cries|cried|cried|crying|কাঁদা
laugh|laughs|laughed|laughed|laughing|হাসা
send|sends|sent|sent|sending|পাঠানো
meet|meets|met|met|meeting|দেখা করা
lose|loses|lost|lost|losing|হারানো
fly|flies|flew|flown|flying|ওড়া
give|gives|gave|given|giving|দেওয়া
prepare|prepares|prepared|prepared|preparing|প্রস্তুত করা
complete|completes|completed|completed|completing|সম্পূর্ণ করা
exercise|exercises|exercised|exercised|exercising|ব্যায়াম করা
die|dies|died|died|dying|মারা যাওয়া
use|uses|used|used|using|ব্যবহার করা
explain|explains|explained|explained|explaining|ব্যাখ্যা করা
sell|sells|sold|sold|selling|বিক্রি করা
think|thinks|thought|thought|thinking|ভাবা
ride|rides|rode|ridden|riding|চড়া
wash|washes|washed|washed|washing|ধোয়া
stay|stays|stayed|stayed|staying|থাকা
look|looks|looked|looked|looking|তাকানো
talk|talks|talked|talked|talking|কথা বলা
ask|asks|asked|asked|asking|জিজ্ঞাসা করা
wear|wears|wore|worn|wearing|পরা
break|breaks|broke|broken|breaking|ভাঙা
bring|brings|brought|brought|bringing|আনা
get|gets|got|got|getting|পাওয়া
know|knows|knew|known|knowing|জানা
paint|paints|painted|painted|painting|আঁকা
cross|crosses|crossed|crossed|crossing|পার হওয়া
announce|announces|announced|announced|announcing|ঘোষণা করা
become|becomes|became|become|becoming|হওয়া
join|joins|joined|joined|joining|যোগ দেওয়া
attend|attends|attended|attended|attending|উপস্থিত থাকা
sit|sits|sat|sat|sitting|বসা
enjoy|enjoys|enjoyed|enjoyed|enjoying|উপভোগ করা
submit|submits|submitted|submitted|submitting|জমা দেওয়া
harvest|harvests|harvested|harvested|harvesting|ফসল কাটা
graduate|graduates|graduated|graduated|graduating|স্নাতক হওয়া
boil|boils|boiled|boiled|boiling|ফোটা
wake|wakes|woke|woken|waking|জেগে ওঠা
cut|cuts|cut|cut|cutting|কাটা
put|puts|put|put|putting|রাখা
pay|pays|paid|paid|paying|টাকা দেওয়া
forget|forgets|forgot|forgotten|forgetting|ভুলে যাওয়া
choose|chooses|chose|chosen|choosing|বেছে নেওয়া
begin|begins|began|begun|beginning|শুরু করা
keep|keeps|kept|kept|keeping|রাখা
stand|stands|stood|stood|standing|দাঁড়ানো
understand|understands|understood|understood|understanding|বোঝা
tell|tells|told|told|telling|বলা
say|says|said|said|saying|বলা
spend|spends|spent|spent|spending|খরচ করা
catch|catches|caught|caught|catching|ধরা
grow|grows|grew|grown|growing|বড় হওয়া
hit|hits|hit|hit|hitting|আঘাত করা
find|finds|found|found|finding|খুঁজে পাওয়া
reach|reaches|reached|reached|reaching|পৌঁছানো`;
const V={}, V1S=new Set(), V2S=new Set(), V3S=new Set(), INGS=new Set(), VS_S=new Set();
VERB_SRC.split('\n').forEach(l=>{const a=l.split('|');V[a[0]]={v1:a[0],s:a[1],v2:a[2],v3:a[3],ing:a[4],bn:a[5]};
 V1S.add(a[0]);VS_S.add(a[1]);V2S.add(a[2]);V3S.add(a[3]);INGS.add(a[4]);});
const IRREGULAR_PAST=new Set(Object.values(V).filter(v=>v.v1!==v.v2).map(v=>v.v2));
const IRREGULAR_PP=new Set(Object.values(V).filter(v=>v.v1!==v.v3).map(v=>v.v3));

/* ---------- tenses ---------- */
const T=[ // index 0..11
 {id:'sp',en:'Simple Present',grp:'present',bn:'সাধারণ বর্তমান'},
 {id:'pc',en:'Present Continuous',grp:'present',bn:'চলমান বর্তমান'},
 {id:'pp',en:'Present Perfect',grp:'present',bn:'পূর্ণ বর্তমান'},
 {id:'ppc',en:'Present Perfect Continuous',grp:'present',bn:'পূর্ণ চলমান বর্তমান'},
 {id:'spa',en:'Simple Past',grp:'past',bn:'সাধারণ অতীত'},
 {id:'pac',en:'Past Continuous',grp:'past',bn:'চলমান অতীত'},
 {id:'pap',en:'Past Perfect',grp:'past',bn:'পূর্ণ অতীত'},
 {id:'papc',en:'Past Perfect Continuous',grp:'past',bn:'পূর্ণ চলমান অতীত'},
 {id:'sf',en:'Simple Future',grp:'future',bn:'সাধারণ ভবিষ্যৎ'},
 {id:'fc',en:'Future Continuous',grp:'future',bn:'চলমান ভবিষ্যৎ'},
 {id:'fp',en:'Future Perfect',grp:'future',bn:'পূর্ণ ভবিষ্যৎ'},
 {id:'fpc',en:'Future Perfect Continuous',grp:'future',bn:'পূর্ণ চলমান ভবিষ্যৎ'}];
const FORMULA=[
 {a:'S + V1 (s/es) + O',n:'S + do/does + not + V1 + O',q:'Do/Does + S + V1 + O ?',nq:"Don't/Doesn't + S + V1 + O ?"},
 {a:'S + am/is/are + V-ing + O',n:'S + am/is/are + not + V-ing + O',q:'Am/Is/Are + S + V-ing + O ?',nq:"Isn't/Aren't + S + V-ing + O ?"},
 {a:'S + have/has + V3 + O',n:'S + have/has + not + V3 + O',q:'Have/Has + S + V3 + O ?',nq:"Haven't/Hasn't + S + V3 + O ?"},
 {a:'S + have/has + been + V-ing + O',n:'S + have/has + not + been + V-ing + O',q:'Have/Has + S + been + V-ing + O ?',nq:"Haven't/Hasn't + S + been + V-ing + O ?"},
 {a:'S + V2 + O',n:'S + did not + V1 + O',q:'Did + S + V1 + O ?',nq:"Didn't + S + V1 + O ?"},
 {a:'S + was/were + V-ing + O',n:'S + was/were + not + V-ing + O',q:'Was/Were + S + V-ing + O ?',nq:"Wasn't/Weren't + S + V-ing + O ?"},
 {a:'S + had + V3 + O',n:'S + had + not + V3 + O',q:'Had + S + V3 + O ?',nq:"Hadn't + S + V3 + O ?"},
 {a:'S + had been + V-ing + O',n:'S + had + not + been + V-ing + O',q:'Had + S + been + V-ing + O ?',nq:"Hadn't + S + been + V-ing + O ?"},
 {a:'S + will/shall + V1 + O',n:'S + will/shall + not + V1 + O',q:'Will/Shall + S + V1 + O ?',nq:"Won't + S + V1 + O ?"},
 {a:'S + will/shall + be + V-ing + O',n:'S + will/shall + not + be + V-ing + O',q:'Will/Shall + S + be + V-ing + O ?',nq:"Won't + S + be + V-ing + O ?"},
 {a:'S + will/shall + have + V3 + O',n:'S + will/shall + not + have + V3 + O',q:'Will/Shall + S + have + V3 + O ?',nq:"Won't + S + have + V3 + O ?"},
 {a:'S + will/shall + have been + V-ing + O',n:'S + will/shall + not + have been + V-ing + O',q:'Will/Shall + S + have been + V-ing + O ?',nq:"Won't + S + have been + V-ing + O ?"}];

/* ---------- subjects ---------- */
const PRON={i:{en:'I',cls:'i',bn:'আমি'},you:{en:'you',cls:'pl',bn:'তুমি'},we:{en:'we',cls:'pl',bn:'আমরা'},they:{en:'they',cls:'pl',bn:'তারা'},
 he:{en:'he',cls:'sg',bn:'সে'},she:{en:'she',cls:'sg',bn:'সে'},it:{en:'it',cls:'sg',bn:'এটা'}};
function subj(raw){ // raw: 'she', 'my mother', 'birds+' (plural noun)
  const k=raw.toLowerCase();
  if(PRON[k])return {en:PRON[k].en,cls:PRON[k].cls,pron:true};
  if(raw.endsWith('+'))return {en:raw.slice(0,-1),cls:'pl'};
  return {en:raw,cls:'sg'};
}
const SUBJ_POOL=['I','you','we','they','he','she','it'];
function beP(c){return c==='i'?'am':c==='sg'?'is':'are';}
function beS(c){return c==='pl'?'were':'was';}
function haveP(c){return c==='sg'?'has':'have';}
function doP(c){return c==='sg'?'does':'do';}
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;

/* ---------- sentence generator ----------
   make(t,pol,subjRaw,verbKey,obj,tail,opts) -> {text,aux:[...],auxNeg,verb,verbForm,subject,obj,tail,pol,tokens,t}
   pol: a | n | q | nq   (contract:true uses n't forms) */
function make(t,pol,sraw,vk,obj,tail,opts){
  opts=opts||{};const s=subj(sraw),v=V[vk],c=s.cls;let aux=[],main='',form='';
  let adv='';if(tail&&tail[0]==='~'){const sp=tail.slice(1).split('|');adv=sp[0];tail=sp[1]||'';}
  switch(t){
   case 0:form='V1';if(pol==='a'){main=c==='sg'?v.s:v.v1;form=c==='sg'?'V1+s/es':'V1';}else{aux=[doP(c)];main=v.v1;}break;
   case 1:aux=[beP(c)];main=v.ing;form='V-ing';break;
   case 2:aux=[haveP(c)];main=v.v3;form='V3';break;
   case 3:aux=[haveP(c),'been'];main=v.ing;form='V-ing';break;
   case 4:if(pol==='a'){main=v.v2;form='V2';}else{aux=['did'];main=v.v1;form='V1';}break;
   case 5:aux=[beS(c)];main=v.ing;form='V-ing';break;
   case 6:aux=['had'];main=v.v3;form='V3';break;
   case 7:aux=['had','been'];main=v.ing;form='V-ing';break;
   case 8:aux=[opts.shall&&(c==='i'||sraw.toLowerCase()==='we')?'shall':'will'];main=v.v1;form='V1';break;
   case 9:aux=[opts.shall&&(c==='i'||sraw.toLowerCase()==='we')?'shall':'will','be'];main=v.ing;form='V-ing';break;
   case 10:aux=[opts.shall&&(c==='i'||sraw.toLowerCase()==='we')?'shall':'will','have'];main=v.v3;form='V3';break;
   case 11:aux=[opts.shall&&(c==='i'||sraw.toLowerCase()==='we')?'shall':'will','have','been'];main=v.ing;form='V-ing';break;
  }
  const first=aux[0],rest=aux.slice(1);
  const NEG={do:"don't",does:"doesn't",did:"didn't",is:"isn't",are:"aren't",was:"wasn't",were:"weren't",have:"haven't",has:"hasn't",had:"hadn't",will:"won't",shall:"shan't",am:'am not'};
  const tailParts=[obj,tail].filter(Boolean);const AM=adv?[adv]:[];
  let words=[];
  const S=s.pron&&s.en!=='I'?s.en:s.en; // keep as typed
  if(pol==='a'){words=[S,...aux,...AM,main,...tailParts];}
  else if(pol==='n'){
    if(opts.contract&&first!=='am')words=[S,NEG[first],...rest,...AM,main,...tailParts];
    else words=[S,first,'not',...rest,...AM,main,...tailParts];
  } else if(pol==='q'){words=[first,S,...rest,...AM,main,...tailParts];}
  else{ // nq
    if(first==='am')words=['Am',S,'not',...rest,...AM,main,...tailParts];
    else words=[NEG[first],S,...rest,...AM,main,...tailParts];
  }
  let text=words.join(' ').replace(/\s+/g,' ').trim();
  text=cap(text)+(pol==='q'||pol==='nq'?'?':'.');
  if(S==='I'||/^i /i.test(text))text=text.replace(/^i /,'I ');
  return {text,t,pol,subjRaw:sraw,subject:S,cls:c,aux:aux.slice(),verb:vk,verbForm:form,main,obj:obj||'',tail:tail||'',formula:FORMULA[t][pol]};
}

/* ---------- normalisation ---------- */
function norm(str){
  let s=(str||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/\s+/g,' ').trim();
  s=s.replace(/\bcan't\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/\bain't\b/g,'is not');
  s=s.replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/'re\b/g,' are');
  s=s.replace(/\b(he|she|it|that|there|who|what|rahim|karim)'s\s+(\w+)/g,(m,a,b)=>a+(/ing$/.test(b)?' is ':(IRREGULAR_PP.has(b)||/ed$/.test(b)||b==='been'?' has ':' is '))+b);
  s=s.replace(/\b(\w+)'d\s+(\w+)/g,(m,a,b)=>a+(b==='better'?' had ':' had ')+b);
  s=s.replace(/(\d)\s*(am|pm)\b/g,'$1$2').replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();
  return s;
}
const toks=s=>norm(s).split(' ').filter(Boolean);

/* ---------- tense detection ---------- */
const NOT_ING=new Set(['morning','evening','something','nothing','anything','everything','thing','king','ring','spring','building','during','bring','sing','wedding','ceiling','string','swing']);
const isIng=w=>INGS.has(w)||(/ing$/.test(w)&&w.length>4&&!NOT_ING.has(w));
const isPP=w=>V3S.has(w)||/ed$/.test(w)||IRREGULAR_PP.has(w);
const PAST_MARK=/\b(yesterday|ago|last (night|week|month|year|summer|winter|friday|sunday|monday)|in (19|20)\d\d|once|then|the other day|when i was a child|when he was|when she was)\b/;
function detect(text){
  const w=toks(text);if(!w.length)return null;
  const has=x=>w.indexOf(x);
  const wi=w.findIndex(x=>x==='will'||x==='shall');
  if(wi>=0){const r=w.slice(wi+1);
    const i1=r.indexOf('have');
    if(i1>=0&&r[i1+1]==='been'&&r.slice(i1+2).some(isIng))return 11;
    if(i1>=0&&r.slice(i1+1).some(isPP))return 10;
    if(r.indexOf('be')>=0&&r.slice(r.indexOf('be')+1).some(isIng))return 9;
    return 8;}
  const hd=w.indexOf('had');
  if(hd>=0){const r=w.slice(hd+1);const nb=r.indexOf('been');
    if(nb>=0&&r.slice(nb+1).some(isIng))return 7;
    const m=r.filter(x=>!['not','never','already','just','ever'].includes(x));
    const cand=w[0]==='had'?m.slice(1):m;
    if(cand.some(isPP)&&!/^(a|an|the|my|his|her|our|their|some|no)$/.test(cand[0]||''))return 6;
    return 4;}
  if(w.some(x=>x==='was'||x==='were'))return w.some(isIng)?5:4;
  const hv=w.findIndex(x=>x==='have'||x==='has');
  if(hv>=0){const r=w.slice(hv+1);const nb=r.indexOf('been');
    if(nb>=0&&r.slice(nb+1).some(isIng))return 3;
    const m=r.filter(x=>!['not','never','already','just','ever','yet','also'].includes(x));
    const subjAfter=w[0]==='have'||w[0]==='has'; // question: subject sits after aux
    const cand=subjAfter?m.slice(1):m;
    if(cand.some(isPP)&&!/^(a|an|the|my|his|her|our|their|some|no|two|three)$/.test(cand[0]||''))return 2;
    if(cand.length===0&&!subjAfter&&r.length===0)return 0;
    return 0;}
  if(w.some(x=>x==='am'||x==='is'||x==='are'))return w.some(isIng)?1:0;
  if(w.includes('did'))return 4;
  if(w.some(x=>x==='do'||x==='does'))return 0;
  const past=w.some(x=>IRREGULAR_PAST.has(x)&&!V1S.has(x)||(/ed$/.test(x)&&V2S.has(x)));
  if(past||PAST_MARK.test(norm(text)))return 4;
  if(w.includes('read')&&PAST_MARK.test(norm(text)))return 4;
  return 0;
}

/* ---------- lexicon & spelling ---------- */
const LEX=new Set();
Object.values(V).forEach(v=>[v.v1,v.s,v.v2,v.v3,v.ing].forEach(x=>LEX.add(x)));
('i you he she it we they am is are was were be been being have has had do does did will shall not a an the to of in on at by for since with and or but my your his her our their its this that these those every day night morning evening afternoon week month year now then yesterday tomorrow today tonight last next ago already just yet ever never always usually often sometimes before after when while until as soon because if so very much many some any no yes what where why how who whom which there here up down out off over under again together alone also too only more most than from into about around near between through during without within against along across behind beyond despite except inside outside upon what rice tea book books letter football cricket school home house room door window phone food water milk bread coffee breakfast lunch dinner homework english grammar music news newspaper story movie film match game market bus train car bicycle bike road river field garden village city country friend friends family mother father brother sister teacher student students boys girls children baby man woman people dhaka bangladesh two three four five six seven eight nine ten hour hours minute minutes second seconds morning evening night week weeks months years days').split(' ').forEach(x=>LEX.add(x));
function addLex(txt){norm(txt).split(' ').forEach(w=>LEX.add(w));}
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
addLex('right now at the moment currently at present football soccer pitch field dinner');
function spellFix(word){ // returns suggestion or null
  if(LEX.has(word)||/^\d+$/.test(word)||word.length<3)return null;
  let best=null,bd=9;for(const x of LEX){if(Math.abs(x.length-word.length)>1)continue;const d=lev(word,x);if(d<bd){bd=d;best=x;}}
  return bd<=1||(bd===2&&word.length>=7)?best:null;
}

/* ---------- diagnosis ---------- */
const CAT={tense:'Wrong tense selection',aux:'Wrong helping verb',verbform:'Wrong verb form',agree:'Subject-verb agreement',missaux:'Missing helping verb',order:'Incorrect word order',neg:'Negative formation error',qform:'Question formation error',sincefor:'Since/For confusion',trans:'Translation error',spell:'Spelling error'};
const CAT_BN={tense:'ভুল Tense নির্বাচন',aux:'ভুল Helping Verb',verbform:'ভুল Verb Form',agree:'Subject-Verb Agreement',missaux:'Helping Verb বাদ পড়েছে',order:'শব্দের ক্রম ভুল',neg:'Negative গঠনে ভুল',qform:'প্রশ্ন গঠনে ভুল',sincefor:'Since/For গুলিয়ে ফেলা',trans:'অনুবাদ ভুল',spell:'বানান ভুল'};
const CAT_LESSON={tense:'comparison',aux:'helping',verbform:'verbforms',agree:'be',missaux:'helping',order:'sov',neg:'forms',qform:'forms',sincefor:'ppc',trans:'translate',spell:'verbforms'};
const PRON_CLS={i:'i',he:'sg',she:'sg',it:'sg',you:'pl',we:'pl',they:'pl'};
function subjectClsOf(w){ // guess class from first word(s)
  const f=w[0];if(PRON_CLS[f])return PRON_CLS[f];return null;}
function diagnose(answer,expected,tIdx){
  const issues=[];const w=toks(answer);if(!w.length)return [{cat:'trans',bn:'কোনো উত্তর লেখা হয়নি।',rule:''}];
  // spelling
  const fixes=[];w.forEach(x=>{const f=spellFix(x);if(f)fixes.push([x,f]);});
  fixes.forEach(([a,b])=>issues.push({cat:'spell',bn:`“${a}” বানান ভুল। সঠিক বানান: “${b}”।`,rule:'বানান মিলিয়ে লিখুন।',fix:[a,b]}));
  const sc=subjectClsOf(w[0]==='do'||w[0]==='does'||w[0]==='did'||['am','is','are','was','were','have','has','had','will','shall'].includes(w[0])?w.slice(1):w);
  const det=detect(answer);
  const ex=expected!=null?expected:det;
  // agreement of be/have/do
  const bi=w.findIndex((x,i)=>['am','is','are','was','were','have','has','do','does'].includes(x)&&!['will','shall','been','had','to'].includes(w[i-1]));
  if(sc&&bi>=0){const a=w[bi];let want=null;
    if(['am','is','are'].includes(a))want=beP(sc);
    else if(['was','were'].includes(a))want=beS(sc);
    else if(['have','has'].includes(a)&&det!==0||(['have','has'].includes(a)&&(w.some(isPP)||w.includes('been'))))want=haveP(sc);
    else if(['do','does'].includes(a))want=doP(sc);
    if(want&&want!==a)issues.push({cat:'agree',bn:`এখানে Subject-এর সঙ্গে “${want}” বসবে, “${a}” নয়।`,rule:`${PRON_BN[sc]} + ${want}`,wrong:a,right:want});}
  // verb after do/does/did/will/shall must be V1
  const mi=w.findIndex(x=>['did','do','does','will','shall'].includes(x));
  if(mi>=0){const after=w.slice(mi+1).filter(x=>!['not','never','always','already'].includes(x));
    const cand=(w[0]===w[mi]?after.slice(1):after)[0];
    if(cand&&(V2S.has(cand)&&!V1S.has(cand)||VS_S.has(cand)&&!V1S.has(cand)||V3S.has(cand)&&!V1S.has(cand)||isIng(cand)&&!V1S.has(cand))&&!['be','have'].includes(cand)){
      const base=Object.values(V).find(v=>[v.s,v.v2,v.v3,v.ing].includes(cand));
      issues.push({cat:'verbform',bn:`“${w[mi]}”-এর পরে Verb-এর মূল রূপ (V1) বসে। “${cand}” নয়${base?`, “${base.v1}” হবে`:''}।`,rule:`${w[mi]} + V1`,wrong:cand,right:base&&base.v1});}}
  // continuous without -ing / perfect without V3
  if(ex!=null){
    const needIng=[1,3,5,7,9,11].includes(ex),needPP=[2,6,10].includes(ex);
    const hasAuxBe=w.some(x=>['am','is','are','was','were','be','been'].includes(x));
    const hasAuxHave=w.some(x=>['have','has','had'].includes(x));
    if(needIng&&!hasAuxBe)issues.push({cat:'missaux',bn:'Continuous Tense-এ be verb (am/is/are/was/were/be/been) লাগে—সেটি বাদ পড়েছে।',rule:'be + V-ing'});
    else if(needIng&&!w.some(isIng))issues.push({cat:'verbform',bn:'Continuous Tense-এ Verb-এর সঙ্গে -ing যোগ করতে হয়।',rule:'be + V-ing'});
    if(needPP&&!hasAuxHave&&ex!==10)issues.push({cat:'missaux',bn:'Perfect Tense-এ have/has/had লাগে—সেটি বাদ পড়েছে।',rule:'have/has/had + V3'});
    else if(needPP&&hasAuxHave){const hi=w.findIndex(x=>['have','has','had'].includes(x));const nx=w.slice(hi+1).filter(x=>!['not','never','already','just','ever','yet'].includes(x));const c2=(['have','has','had'].includes(w[0])?nx.slice(1):nx)[0];
      if(c2&&V1S.has(c2)&&!V3S.has(c2)||c2&&V2S.has(c2)&&!V3S.has(c2))issues.push({cat:'verbform',bn:`have/has/had-এর পরে Verb-এর তৃতীয় রূপ (V3) বসে—“${c2}” নয়।`,rule:'have/has/had + V3',wrong:c2});}
    if([3,7,11].includes(ex)&&!w.includes('been'))issues.push({cat:'missaux',bn:'Perfect Continuous-এ “been” বাদ গেছে: have/has/had + been + V-ing।',rule:'have/has/had + been + V-ing'});
    if([8,9,10,11].includes(ex)&&!w.some(x=>x==='will'||x==='shall'))issues.push({cat:'missaux',bn:'Future Tense-এ will/shall লাগে।',rule:'will/shall + ...'});
    const nt=norm(answer);
    if(ex===3&&/\bfor\b.*\b(morning|monday|\d{4}|noon|yesterday)\b/.test(nt)&&!/\bsince\b/.test(nt))issues.push({cat:'sincefor',bn:'নির্দিষ্ট সময়ের শুরু বোঝাতে since, সময়ের দৈর্ঘ্য বোঝাতে for ব্যবহার করুন।',rule:'since + শুরুর সময় | for + সময়ের দৈর্ঘ্য'});
    if([2,3,7].includes(ex)&&/\bsince\s+(two|three|four|five|six|ten|an|a)\s+(hour|hours|minutes|years|months|days|week|weeks)/.test(nt))issues.push({cat:'sincefor',bn:'সময়ের দৈর্ঘ্য (two hours, five years) বোঝাতে for হয়, since নয়।',rule:'for + duration'});
    if(det!=null&&det!==ex&&!issues.some(i=>['verbform','missaux','agree'].includes(i.cat)))issues.push({cat:'tense',bn:`আপনার বাক্যটি ${T[det].en} Tense-এ লেখা, কিন্তু এখানে ${T[ex].en} Tense দরকার।`,rule:FORMULA[ex].a,det,exp:ex});
  }
  return issues;
}
const PRON_BN={i:'I',sg:'He/She/It/একবচন Noun',pl:'You/We/They/বহুবচন Noun'};

/* ---------- answer checking ---------- */
const FUNC=new Set(['do','does','did','am','is','are','was','were','be','been','have','has','had','will','shall','not','a','an','the','to','of']);
function stem(w){return w;}
function setOfAccepted(list){const s=new Set();list.forEach(a=>s.add(norm(a)));return s;}
/* res: {score:0..1, correct:bool, partial:bool, issues, spell, detT, note} */
function checkSentence(answer,accepted,expT,opts){
  opts=opts||{};
  const na=norm(answer);
  if(!na)return {score:0,correct:false,issues:[{cat:'trans',bn:'কিছু লেখা হয়নি।',rule:''}],detT:null};
  const acc=accepted.map(norm);
  if(acc.includes(na))return {score:1,correct:true,issues:[],detT:detect(answer)};
  // spelling-corrected exact match
  const issues=diagnose(answer,expT,expT);
  const spell=issues.filter(i=>i.cat==='spell');
  if(spell.length){let fixed=toks(answer).map(x=>{const f=spell.find(s=>s.fix[0]===x);return f?f.fix[1]:x;}).join(' ');
    if(acc.includes(fixed)&&issues.length===spell.length)return {score:.75,correct:false,partial:true,issues,detT:detect(answer),spellOnly:true};}
  // semantic alternative: all content words of some accepted answer present in order, tense and aux set equal, no issues
  const real=issues.filter(i=>i.cat!=='spell');
  if(!real.length&&!opts.strict){
    const wa=toks(answer);
    for(const ac of acc){const wx=ac.split(' ');
      const cx=wx.filter(x=>!FUNC.has(x)),ca=wa.filter(x=>!FUNC.has(x));
      const auxX=wx.filter(x=>FUNC.has(x)&&!['a','an','the','to','of'].includes(x)).sort().join(),auxA=wa.filter(x=>FUNC.has(x)&&!['a','an','the','to','of'].includes(x)).sort().join();
      let k=0;for(const x of ca){if(x===cx[k])k++;}
      if(k===cx.length&&auxX===auxA&&cx.length===ca.length)return {score:1,correct:true,alt:true,issues:[],detT:detect(answer)};}
  }
  // partial credit
  const det=detect(answer);
  const accTok=acc.map(a=>a.split(' '));
  const wa=toks(answer);
  let best=0;accTok.forEach(ax=>{const common=wa.filter(x=>ax.includes(x)).length;best=Math.max(best,common/Math.max(ax.length,wa.length));});
  let score=0;
  if(det===expT&&real.length<=1&&best>=.6)score=.5;
  else if(det===expT&&best>=.8)score=.5;
  if(!real.length&&best<.6)issues.push({cat:'trans',bn:'বাক্যটি প্রশ্নে দেওয়া অর্থের সঙ্গে মেলে না বা প্রয়োজনীয় শব্দ বাদ গেছে।',rule:'প্রশ্নের বাংলা অর্থ আবার পড়ুন।'});
  if(!issues.length)issues.push({cat:'order',bn:'বাক্যের শব্দ বা শব্দক্রম সঠিক নয়।',rule:'Subject → Helping Verb → Verb → Object'});
  return {score,correct:false,partial:score>0,issues,detT:det,best};
}

/* ---------- utilities ---------- */
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function uniq(a){return [...new Set(a)];}
function contractVariants(text){ // accepted contraction variants of a full sentence
  const out=new Set([text]);
  const map=[[/\b([Dd])o not\b/,'$1on\'t'],[/\b([Dd])oes not\b/,'$1oesn\'t'],[/\b([Dd])id not\b/,'$1idn\'t'],[/\b([Ii])s not\b/,'$1sn\'t'],[/\b([Aa])re not\b/,'$1ren\'t'],[/\b([Ww])as not\b/,'$1asn\'t'],[/\b([Ww])ere not\b/,'$1eren\'t'],[/\b([Hh])ave not\b/,'$1aven\'t'],[/\b([Hh])as not\b/,'$1asn\'t'],[/\b([Hh])ad not\b/,'$1adn\'t'],[/\b([Ww])ill not\b/,'$1on\'t']];
  map.forEach(([re,r])=>{[...out].forEach(t=>{if(re.test(t))out.add(t.replace(re,r));});});
  return [...out];
}
const FREQ_STRIP=null;


/* ---- possessive / gender-safe subject swapping ---- */
const POSS={i:'my',we:'our',you:'your',he:'his',she:'her',it:'its',they:'their'};
function possOf(raw){const r=String(raw),k=r.toLowerCase().replace(/\+$/,'');if(POSS[k])return POSS[k];
  if(/\+$/.test(r)||/\b(parents|children|students|boys|farmers|guests|workers|birds|girls|friends|people)\b/.test(k))return 'their';
  if(/\b(sister|mother|girl|woman|aunt|daughter|ayesha|sima|nadia)\b/.test(k))return 'her';
  if(/\b(father|brother|boy|man|uncle|son|rahim|karim)\b/.test(k))return 'his';
  return null;}
function adaptEx(ex,newS){const o=ex.o||'',tail=ex.tail||'';const txt=o+' '+tail;
  const dets=(txt.match(/\b(my|our|your|his|her|their|its)\b/gi)||[]).map(x=>x.toLowerCase());
  const pron=/\b(i|we|he|she|they|you|me|him|us|them)\b/i.test(txt);
  if(!dets.length&&!pron)return {o,tail};
  if(pron)return null;
  const op=possOf(ex.s),np=possOf(newS);if(!op||!np)return null;
  if(dets.some(d=>d!==op))return null;
  if(np==='its'&&op!=='its')return null;
  const re=new RegExp('\\b'+op+'\\b','gi');
  return {o:o.replace(re,np),tail:tail.replace(re,np)};}
function makeEx(t,pol,ex,s,opts){let subject=s||ex.s,o=ex.o,tail=ex.tail;
  if(subject!==ex.s){const a=adaptEx(ex,subject);if(a){o=a.o;tail=a.tail;}else subject=ex.s;}
  return make(t,pol||'a',subject,ex.v,o,tail,opts);}

G.TM_ENGINE={possOf,adaptEx,makeEx,V,T,FORMULA,PRON,SUBJ_POOL,subj,make,norm,toks,detect,diagnose,checkSentence,CAT,CAT_BN,CAT_LESSON,spellFix,addLex,rnd,pick,shuffle,uniq,cap,beP,beS,haveP,doP,isIng,isPP,contractVariants,PRON_BN,V1S,V2S,V3S,IRREGULAR_PAST,IRREGULAR_PP};
})(typeof window!=='undefined'?window:globalThis);
