const Skills=(()=>{
const {esc:e}=TM_UI,S=TM_STORE,E=TM_ENGINE
const levels=['Easy','Intermediate','Advanced']
const state=()=>S.S.skills12??={done:{},attempts:0,perfect:0}
const button=(v,i,on=false)=>'<button type="button" class="btn sm '+(on?'':'ghost')+'" data-i="'+i+'">'+e(v)+'</button>'
function mount(name,sub){
 const m=TM_PAGES.setPage('<section class="lab12" data-activity="practice"><header class="hero"><small>NINJA GRAMMAR　 /　 '+sub+'</small><h1>'+name+'</h1><div id="levels12"></div></header><div id="work12"></div></section>')
 return [m.querySelector('#levels12'),m.querySelector('#work12')]
}
function tabs(el,values,idx,fn){
 el.innerHTML=values.map((v,i)=>button(v,i,i===idx)).join('')
 el.onclick=ev=>{let b=ev.target.closest('[data-i]');if(b)fn(+b.dataset.i)}
}
const drills=[
 ['I have *a red +bag.','a','ব্যঞ্জনধ্বনি দিয়ে শুরু','red-এর প্রথম ধ্বনি /r/।'],
 ['She bought *an +umbrella.','an','স্বরধ্বনি দিয়ে শুরু','umbrella-এর শুরুতে স্বরধ্বনি।'],
 ['Please close *the +door.','the','নির্দিষ্ট বস্তু','কোন দরজাটি বন্ধ করতে হবে দুজনেই জানে।'],
 ['Rafi is *an honest +man.','an','শুরুতে h নীরব','honest শব্দে h উচ্চারিত হয় না।'],
 ['She studies at *a +university.','a','শুরুতে /j/ ধ্বনি','university শুরু হয় you-এর মতো।'],
 ['We met *the +teacher who wrote this book.','the','পরের অংশ পরিচয় নির্দিষ্ট করে','who wrote this book শিক্ষককে চিহ্নিত করছে।'],
 ['She received *an MBA +degree last year.','an','প্রথম অক্ষরের উচ্চারণ em','MBA উচ্চারণে প্রথমে স্বরধ্বনি।'],
 ['He is *a European +scientist working abroad.','a','শুরুতে /j/ ধ্বনি','European-এর শুরুতে you-এর মতো ধ্বনি।'],
 ['This is *the only +bridge that survived.','the','একমাত্র বোঝায়','only একটি নির্দিষ্ট সেতুকে চিহ্নিত করে।']
]
const cues=['অভ্যাস · V1 / V1+s','এখন চলছে · am/is/are + ing','এখন পর্যন্ত সম্পন্ন · have/has + V3','আগে শুরু, এখনও চলছে · have/has been + ing','অতীতের কাজ · V2','তখন চলছিল · was/were + ing','অতীতের আগেই শেষ · had + V3','তখন পর্যন্ত চলছিল · had been + ing','ভবিষ্যৎ · will + V1','তখন চলবে · will be + ing','ততক্ষণে শেষ হবে · will have + V3','তখন পর্যন্ত চলতে থাকবে · will have been + ing']
const stories=`The school garden|0 We *grow flowers behind our school.|4 Yesterday we *planted roses.|0 Mina *waters them every morning.|1 Today she *is *planting sunflowers.
Match day|4 Our team *arrived early.|1 The players *are *warming up now.|0 Our coach always *checks the field.|8 The match *will *start soon.
A birthday surprise|4 I *bought some flour yesterday.|4 My sister *brought fresh eggs.|1 We *are *making a cake now.|8 Dad *will *love it.
The book fair|0 Our town *holds a fair every winter.|1 Volunteers *are *decorating the stalls.|8 I *will *sell my comics tomorrow.|8 My friends *will *help me.
A lost key|5 I *was *walking home at dusk.|4 My key *fell out of my pocket.|6 I *had *left my spare key at school earlier.|2 Luckily a neighbour *has *found the missing key.
The night train|6 Our train *had *left before midnight.|5 We *were *crossing a bridge at dawn.|5 Rain *was *falling against the windows.|4 The sun finally *appeared.
The science fair|2 We *have *finished our model.|2 Our teacher *has *checked the wiring.|9 Tomorrow at noon we *will *be *presenting our work.|8 The judges *will *announce the results later.
The rehearsal|4 Our rehearsal *started at six.|6 The director *had *changed the ending earlier.|5 Everyone *was *reading the new script at seven.|9 This time tomorrow we *will *be *performing on stage.
A river study|3 Scientists *have *been *monitoring the river since May.|2 They *have *collected sixty samples.|3 Local students *have *been *helping for weeks.|10 By Friday the team *will *have *completed its first report.
The rescue|7 The crew *had *been *searching for hours before sunrise.|5 The tide *was *rising fast at dawn.|4 A pilot *spotted the boat at seven.|6 The passengers *had *sent a distress signal earlier.
The new library|3 Builders *have *been *working on the library since March.|10 By June they *will *have *finished the roof.|9 In July volunteers *will *be *sorting books.|10 By August we *will *have *opened the reading room.
Marathon training|7 I *had *been *training alone for months before my first race.|4 I *joined a running club last winter.|3 We *have *been *running together since then.|11 By next January we *will *have *been *training together for a year.`.split('\n').map(r=>{const [title,...lines]=r.split('|');return {title,lines:lines.map(s=>{const [t,...words]=s.split(' ');return {t:+t,words,text:words.join(' ').replaceAll('*','')}})}})
const reasons=['নিয়মিত কাজ বা সাধারণ সত্য','এখন চলমান কাজ','কাজ শেষ, ফল এখন প্রাসঙ্গিক','আগে শুরু হয়ে এখনও চলছে','অতীতে শেষ হওয়া ঘটনা','অতীতের নির্দিষ্ট সময়ে চলছিল','অতীতের একটি সময়ের আগেই শেষ','অতীতের একটি সময় পর্যন্ত কতক্ষণ চলেছিল','ভবিষ্যতে ঘটবে','ভবিষ্যতের নির্দিষ্ট সময়ে চলবে','ভবিষ্যতের সময়সীমার মধ্যে শেষ হবে','ভবিষ্যতের সময় পর্যন্ত কতক্ষণ ধরে চলতে থাকবে']
const prep14=`We meet _ noon every Friday.|at|noon|নির্দিষ্ট সময়ের আগে at
The keys are _ the table.|on|table|কোনো তলের ওপরে থাকলে on
The children live _ Dhaka.|in|Dhaka|শহরের ভেতরে অবস্থান বোঝাতে in
She gave a notebook _ Mina.|to|Mina|give-এর পরে প্রাপকের আগে to
We waited _ two hours.|for|hours|সময়ের দৈর্ঘ্য বোঝাতে for
The exam starts _ Monday.|on|Monday|নির্দিষ্ট দিনের আগে on
They have lived here _ 2019.|since|2019|শুরুর সময়ের আগে since, সময়ের দৈর্ঘ্যে for
We must finish _ Friday at the latest.|by|latest|সর্বশেষ সময়সীমা বোঝাতে by
We kept working _ sunset without a break.|until|kept|কাজ কতক্ষণ চলল বোঝাতে until
The train passed _ a long tunnel.|through|tunnel|আবদ্ধ পথের ভেতর দিয়ে গেলে through
We travelled _ train rather than by bus.|by|train|article ছাড়া যানবাহনের মাধ্যমে যাত্রায় by
She is good _ solving puzzles.|at|good|দক্ষতা বোঝাতে good at + gerund
The new policy prevents visitors _ entering the lab.|from|prevents|prevent someone from + gerund বাধা বোঝায়
She objected _ being treated unfairly.|to|objected|object to-এর to preposition, তাই পরে gerund
The team succeeded _ reducing costs despite delays.|in|succeeded|succeed in + gerund সাফল্য বোঝায়
We congratulated Rina _ winning the scholarship.|on|congratulated|congratulate someone on + gerund
The committee accused him _ ignoring the evidence.|of|accused|accuse someone of + gerund অভিযোগ বোঝায়
The report attributes the decline _ rising costs.|to|attributes|attribute an outcome to a cause
The final decision hinges _ independent verification.|on|hinges|hinge on মানে নির্ভর করা
The board refrained _ making a premature decision.|from|refrained|refrain from + gerund বিরত থাকা বোঝায়`.split('\n').map(x=>x.split('|'))
const five14=[
 ['We met at noon in Dhaka on Monday for lunch and walked to school.','to','গন্তব্য'],
 ['On Friday I went to class at nine and stayed in the library for an hour.','for','সময়কাল'],
 ['At sunrise we set out for Sylhet in a van and arrived at the hotel on time.','for','গন্তব্য'],
 ['She has worked in Dhaka since May and travels by bus to work on Fridays.','since','শুরুর সময়'],
 ['Despite delays in funding, the team succeeded in delivering the report to the board by Friday.','by','সময়সীমা'],
 ['After months of debate, the board agreed to the proposal despite opposition from residents.','despite','বাধা সত্ত্বেও']
]
const topics14=['Tense খুঁজুন','বাক্য বিশ্লেষণ','সময় থেকে চিনুন','Article','Preposition','Find 5','Vocabulary']
const translations16=`আমরা আমাদের স্কুলের পেছনে ফুল চাষ করি।|গতকাল আমরা গোলাপ লাগিয়েছিলাম।|মিনা রোজ সকালে গাছে পানি দেয়।|আজ সে সূর্যমুখী লাগাচ্ছে।
আমাদের দল আগেই এসে পৌঁছেছিল।|খেলোয়াড়েরা এখন শরীর গরম করছে।|আমাদের কোচ সব সময় মাঠ পরীক্ষা করেন।|শিগগির খেলা শুরু হবে।
গতকাল আমি কিছু ময়দা কিনেছিলাম।|আমার বোন টাটকা ডিম এনেছিল।|আমরা এখন একটি কেক বানাচ্ছি।|বাবার এটা খুব ভালো লাগবে।
প্রতি শীতে আমাদের শহরে মেলা হয়।|স্বেচ্ছাসেবকেরা স্টল সাজাচ্ছেন।|আগামীকাল আমি আমার কমিকস বিক্রি করব।|বন্ধুরা আমাকে সাহায্য করবে।
সন্ধ্যায় আমি হেঁটে বাড়ি ফিরছিলাম।|আমার পকেট থেকে চাবি পড়ে গেল।|তার আগেই বাড়তি চাবি স্কুলে রেখে এসেছিলাম।|ভাগ্য ভালো, এক প্রতিবেশী হারানো চাবি খুঁজে পেয়েছেন।
মধ্যরাতের আগেই আমাদের ট্রেন ছেড়ে দিয়েছিল।|ভোরে আমরা একটি সেতু পার হচ্ছিলাম।|জানালায় বৃষ্টি পড়ছিল।|অবশেষে সূর্য দেখা দিল।
আমরা আমাদের মডেল তৈরি শেষ করেছি।|আমাদের শিক্ষক তারের সংযোগ পরীক্ষা করেছেন।|আগামীকাল দুপুরে আমরা আমাদের কাজ উপস্থাপন করতে থাকব।|পরে বিচারকেরা ফল ঘোষণা করবেন।
ছয়টায় আমাদের মহড়া শুরু হলো।|পরিচালক আগেই শেষ অংশটি বদলেছিলেন।|সাতটায় সবাই নতুন চিত্রনাট্য পড়ছিল।|আগামীকাল এই সময়ে আমরা মঞ্চে অভিনয় করতে থাকব।
বিজ্ঞানীরা মে মাস থেকে নদী পর্যবেক্ষণ করে আসছেন।|তাঁরা ষাটটি নমুনা সংগ্রহ করেছেন।|স্থানীয় শিক্ষার্থীরা কয়েক সপ্তাহ ধরে সাহায্য করছে।|শুক্রবারের মধ্যে দল প্রথম প্রতিবেদন শেষ করে ফেলবে।
সূর্য ওঠার আগে উদ্ধারকর্মীরা কয়েক ঘণ্টা ধরে খুঁজছিলেন।|ভোরে জোয়ারের পানি দ্রুত বাড়ছিল।|সাতটায় একজন পাইলট নৌকাটি দেখতে পেলেন।|যাত্রীরা আগেই বিপদসংকেত পাঠিয়েছিলেন।
নির্মাণকর্মীরা মার্চ থেকে গ্রন্থাগারের কাজ করছেন।|জুনের মধ্যে তাঁরা ছাদের কাজ শেষ করে ফেলবেন।|জুলাই মাসে স্বেচ্ছাসেবকেরা বই বাছাই করতে থাকবেন।|আগস্টের মধ্যে আমরা পাঠকক্ষ খুলে ফেলব।
প্রথম দৌড় প্রতিযোগিতার আগে আমি কয়েক মাস ধরে একা অনুশীলন করছিলাম।|গত শীতে আমি একটি দৌড়ের ক্লাবে যোগ দিলাম।|তখন থেকে আমরা একসঙ্গে দৌড়াচ্ছি।|আগামী জানুয়ারিতে আমাদের একসঙ্গে প্রশিক্ষণ নেওয়ার এক বছর পূর্ণ হবে।`.split('\n').map(x=>x.split('|'))
const article16='আমার একটি লাল ব্যাগ আছে।|সে একটি ছাতা কিনেছিল।|দয়া করে দরজাটি বন্ধ করুন।|রাফি একজন সৎ মানুষ।|সে একটি বিশ্ববিদ্যালয়ে পড়ে।|এই বইটি যিনি লিখেছেন সেই শিক্ষকের সঙ্গে আমাদের দেখা হয়েছিল।|গত বছর সে একটি এমবিএ ডিগ্রি পেয়েছিল।|তিনি বিদেশে কর্মরত একজন ইউরোপীয় বিজ্ঞানী।|এটিই একমাত্র সেতু যা টিকে ছিল।'.split('|')
const prep16='আমরা প্রতি শুক্রবার দুপুরে দেখা করি।|চাবিগুলো টেবিলের ওপর আছে।|শিশুরা ঢাকায় থাকে।|সে মিনাকে একটি খাতা দিয়েছিল।|আমরা দুই ঘণ্টা অপেক্ষা করেছিলাম।|সোমবার পরীক্ষা শুরু হবে।|তারা ২০১৯ সাল থেকে এখানে থাকে।|দেরি হলেও শুক্রবারের মধ্যে আমাদের শেষ করতে হবে।|আমরা বিরতি ছাড়াই সূর্যাস্ত পর্যন্ত কাজ চালিয়ে গেলাম।|ট্রেনটি একটি লম্বা সুড়ঙ্গের ভেতর দিয়ে চলল।|আমরা বাসের বদলে ট্রেনে ভ্রমণ করেছি।|সে ধাঁধা সমাধানে দক্ষ।|নতুন নীতি দর্শনার্থীদের পরীক্ষাগারে ঢুকতে বাধা দেয়।|সে অন্যায্য আচরণের প্রতিবাদ করেছিল।|বিলম্ব সত্ত্বেও দলটি ব্যয় কমাতে সফল হয়েছিল।|বৃত্তি পাওয়ায় আমরা রিনাকে অভিনন্দন জানিয়েছিলাম।|কমিটি তার বিরুদ্ধে প্রমাণ উপেক্ষার অভিযোগ করেছিল।|প্রতিবেদনে বাড়তি ব্যয়কে পতনের কারণ বলা হয়েছে।|চূড়ান্ত সিদ্ধান্ত স্বাধীন যাচাইয়ের ওপর নির্ভর করে।|বোর্ড অপরিণত সিদ্ধান্ত নেওয়া থেকে বিরত ছিল।'.split('|')
const five16='সোমবার দুপুরে ঢাকায় আমরা মধ্যাহ্নভোজের জন্য দেখা করেছিলাম এবং হেঁটে স্কুলে গিয়েছিলাম।|শুক্রবার নয়টায় আমি ক্লাসে গেলাম এবং এক ঘণ্টা গ্রন্থাগারে ছিলাম।|সূর্যোদয়ের সময় আমরা ভ্যানে সিলেটের উদ্দেশে রওনা দিয়ে সময়মতো হোটেলে পৌঁছালাম।|সে মে মাস থেকে ঢাকায় কাজ করছে এবং শুক্রবারগুলোতে বাসে কাজে যায়।|অর্থায়নে দেরি হলেও শুক্রবারের মধ্যে দলটি বোর্ডে প্রতিবেদন দিতে সফল হয়েছিল।|কয়েক মাস বিতর্কের পর বাসিন্দাদের বিরোধিতা সত্ত্বেও বোর্ড প্রস্তাবে সম্মত হয়েছিল।'.split('|')
const swaps16=`মিনা টিনা আশা নীলা সারা রিমা
সোমবার মঙ্গলবার রবিবার বৃহস্পতিবার শনিবার
শুক্রবার মঙ্গলবার বুধবার বৃহস্পতিবার শনিবার
ঢাকা রাজশাহী খুলনা চট্টগ্রাম বরিশাল
সিলেট রাজশাহী খুলনা কুমিল্লা
রিনা রূপা দিয়া প্রিয়া
রাফি রায়হান আরিফ করিম
২০১৯ ২০১৮ ২০২০ ২০২১ ২০২২
দুই তিন চার ছয় সাত
সুড়ঙ্গ পথ করিডর
টেবিল ডেস্ক তাক কাউন্টার
স্কুল কলেজ ক্যাম্পাস
দুপুর মধ্যরাত সূর্যোদয়
ট্রেন ট্রাম কোচ
ধাঁধা হেঁয়ালি সমস্যা
দর্শনার্থী শিক্ষার্থী অতিথি পর্যটক
অন্যায্য অভদ্র রূঢ়
ব্যয় খরচ ক্ষতি
বৃত্তি প্রতিযোগিতা পুরস্কার
প্রমাণ সতর্কবার্তা পরামর্শ
পতন পরিবর্তন ক্ষতি
যাচাই অনুমোদন নিশ্চয়তা
অপরিণত তাড়াহুড়োর অবিবেচক
ব্যাগ স্কার্ফ টুপি কোট
ছাতা আপেল কমলা অ্যাভোকাডো
দরজা জানালা ফটক ড্রয়ার
মানুষ ব্যক্তি ছাত্র
শিক্ষক অধ্যাপক প্রভাষক
বিজ্ঞানী শিল্পী লেখক
সেতু ভবন টাওয়ার
দল স্কোয়াড ক্লাব
কেক পাই পিৎজা
বই উপন্যাস গাইড
প্রশিক্ষক কোচ
চাবি মানিব্যাগ ফোন
সেতু উপত্যকা নদী
মডেল প্রোটোটাইপ প্রকল্প
মহড়া অনুশীলন
নদী হ্রদ জলধারা
উদ্ধারকর্মী দল গোষ্ঠী
গ্রন্থাগার জাদুঘর গ্যালারি
দৌড় ম্যারাথন প্রতিযোগিতা`.split('\n').map(s=>s.split(' '))
const tense16=['কাজটি অভ্যাস বা নিয়ম বোঝায়। কর্তা একবচন তৃতীয় পুরুষ হলে মূল ক্রিয়ার সঙ্গে সাধারণত s বা es বসে।','এখন কাজটি চলছে। am, is বা are-এর পর মূল ক্রিয়ার ing রূপ দেখুন।','কাজ ইতিমধ্যে শেষ হয়েছে এবং ফল এখন প্রাসঙ্গিক। have বা has-এর পর ক্রিয়ার তৃতীয় রূপ বসেছে।','আগে শুরু হওয়া কাজ এখনও চলছে। have বা has-এর পর been ও ing রূপ একসঙ্গে খুঁজুন।','নির্দিষ্ট অতীতে কাজটি শেষ। এখানে মূল ক্রিয়ার অতীত রূপ বা V2 ব্যবহৃত হয়েছে।','অতীতের একটি সময়ে কাজ চলছিল। was বা were-এর পরে ing রূপ তার প্রমাণ।','অতীতের আরেকটি ঘটনা বা সময়ের আগেই কাজ শেষ হয়েছিল। had-এর পর V3 দেখুন।','অতীতের একটি সময় পর্যন্ত কাজ কতক্ষণ চলছিল তা গুরুত্বপূর্ণ। had been-এর পরে ing রূপ বসে।','কাজটি ভবিষ্যতে ঘটবে। will-এর পরে মূল ক্রিয়ার প্রথম রূপ বসেছে।','ভবিষ্যতের একটি নির্দিষ্ট সময়ে কাজ চলবে। will be-এর পরে ing রূপ আছে।','ভবিষ্যতের নির্দিষ্ট সময়ের মধ্যে কাজ শেষ হয়ে যাবে। will have-এর পরে V3 দেখুন।','ভবিষ্যতের একটি সময় পর্যন্ত কাজটি কতক্ষণ ধরে চলবে বোঝায়। will have been-এর পর ing রূপ বসে।']

function pool14(level,type,cat){
 const rows=[],put=(title,lines,steps,why)=>rows.push({type,title,lines,steps,why})
 function choice(prompt,right,list){return {prompt,right:[right],opts:E.shuffle([right,...E.shuffle([...new Set(list)].filter(x=>x!==right)).slice(0,3)])}}
 function mark(prompt,right,mode='word'){return {prompt,right,mode}}
 const label=i=>E.T[i].en
 if(type<3){
  for(const story of stories.slice(level*4,level*4+4)){
   const ls=story.lines
   ls.forEach(({t},i)=>{
    if(type!==1&&ls.findIndex(l=>l.t===t)!==i)return
    const ids=ls.flatMap((x,j)=>(type===1?j===i:x.t===t)?[j]:[])
    const verbs=ids.flatMap(j=>ls[j].words.flatMap((s,k)=>s.startsWith('*')?[j+'-'+k]:[]))
    const first=type===1?choice('হাইলাইট করা বাক্যটির Tense কী?',label(t),E.T.map(x=>x.en)):mark((type===0?label(t):reasons[t])+' — সব মিল পাওয়া বাক্য বাছুন',ids,'line')
    put(story.title,ls.map(x=>x.text),[first,mark('সহায়ক ক্রিয়াসহ সম্পূর্ণ ক্রিয়া চিহ্নিত করুন',verbs),choice('কোন নিয়মটি প্রযোজ্য?',cues[t],cues)],label(t)+' · '+reasons[t]+'। '+ids.map(j=>ls[j].words.filter(x=>x.startsWith('*')).join(' ').replaceAll('*','').replace(/[.?!]/g,'')).join(' / ')+' → '+cues[t])
    rows.at(-1).focus=ids
    rows.at(-1).bn16=translations16[stories.indexOf(story)];rows.at(-1).ts16=ls.map(x=>x.t)
    rows.at(-1).analysis=ls.map(x=>label(x.t)+' · '+reasons[x.t])
   })
  }
 }else if(type===3){
  for(const [s,a,r,why] of drills.slice(level*3,level*3+3)){
   const words=s.split(' '),k=words.findIndex(v=>v.startsWith('*'))
   const text=s.replace('*'+a,'___').replace('+','')
   put('Article in context',[text],[choice('শূন্যস্থানে কোনটি বসবে?',a,['a','an','the','—']),mark('Article যে মূল noun-কে নির্দিষ্ট করছে তা বাছুন',['0-'+words.findIndex(v=>v.startsWith('+'))]),choice('কোন সূত্রে Article বসালেন?',r,[r,...(a==='a'?['শুরুতে স্বরধ্বনি','একমাত্র বোঝায়']:a==='an'?['ব্যঞ্জনধ্বনি দিয়ে শুরু','আগেই পরিচিত বস্তু']:['অনির্দিষ্ট একবচন, প্রথম ধ্বনি স্বর','অনির্দিষ্ট একবচন, প্রথম ধ্বনি ব্যঞ্জন']),'বহুবচন হিসেবে সাধারণ ব্যবহার'])],text.replace('___',a)+' '+why)
   rows.at(-1).bn16=[article16[drills.findIndex(v=>v[0]===s)]]
  }
 }else if(type===4){
  for(const [s,a,clue,r] of prep14.slice(level*6,level===2?20:level*6+6)){
   const idx=s.split(' ').findIndex(x=>x.replace(/[.,]/g,'')===clue)
   put(['Time & place','Meaning in context','Verb patterns'][level],[s.replace('_','___')],[choice('সঠিক Preposition বসান',a,['to','on','of','for','at','with','by','from','in','since','until']),mark(level===2?'কোন verb-এর কারণে এই preposition লাগে?':'মূল সংকেতটি বাছুন · '+(clue==='latest'?'সময় সীমার শেষ বোঝায়':clue==='kept'?'চলতে থাকা বোঝায়':clue==='good'?'দক্ষতা বোঝায়':'সময়, স্থান, ব্যক্তি বা মাধ্যম'),['0-'+idx]),choice('এখানে ব্যবহারের কারণ কী?',r,prep14.map(x=>x[3]))],s.replace('_',a)+' '+r+'।')
   rows.at(-1).bn16=[prep16[prep14.findIndex(v=>v[0]===s)]]
  }
 }else if(type===5){
  for(const [s,a,r] of five14.slice(level*2,level*2+2)){
   const words=s.split(' '),ids=words.flatMap((x,i)=>/^(on|in|at|to|for|by|since|despite|after|of|from)$/i.test(x)?['0-'+i]:[])
   const next=words[words.indexOf(a)+1]
   put('Five connections',[s],[mark('পাঁচটি Preposition খুঁজুন',ids),choice('“'+next+'” এর আগে কোনটি আছে?',a,ids.map(k=>words[+k.slice(2)].toLowerCase())),choice('“'+a+' '+next+'” কী বোঝায়?',r,five14.map(x=>x[2]))],a+' '+next+' → '+r+'। '+ids.map(k=>words[+k.slice(2)]).join(' · '))
   rows.at(-1).bn16=[five16[five14.findIndex(v=>v[0]===s)]]
  }
 }else{
  Words40.forEach((c,i)=>{
   if((cat>=0&&Math.floor(i/2)!==cat)||(level!==1&&c.level!==(level?'advanced':'easy')))return
   for(const [word,bn,syn,ex,pos] of c.words){
    const k=ex.split(' ').findIndex(x=>x.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g,'')===word.toLowerCase())
    if(k<0)continue
    put(c.group,[ex],[mark('“'+bn+'” অর্থের শব্দটি খুঁজুন',['0-'+k]),choice('কাছাকাছি অর্থ কোনটি?',syn,c.words.map(x=>x[2])),choice('শব্দটি কোন ব্যাকরণগত শ্রেণির?',pos,['noun','verb','adj','adv','prep'])],word+' · '+bn+' · '+syn+' — '+ex)
   rows.at(-1).bn16=[bn]
   }
  })
 }
 return rows.flatMap(variants14)
}
// Keep substitutions within a grammatical slot so proof indices remain stable.
function variants14(q){
 const words=q.lines.join(' ')
 const sets=[
 ['Mina','Tina','Asha','Nila','Sara','Rima'],['Monday','Tuesday','Sunday','Thursday','Saturday'],['Friday','Tuesday','Wednesday','Thursday','Saturday'],['Dhaka','Rajshahi','Khulna','Chattogram','Barishal'],['Sylhet','Rajshahi','Khulna','Cumilla'],['Rina','Rupa','Dia','Priya'],['Rafi','Raihan','Arif','Karim'],['2019','2018','2020','2021','2022'],['two','three','four','six','seven'],['tunnel'],['table','desk','shelf','counter'],['school','college','campus'],['noon','midnight','sunrise'],['train','tram'],['puzzles','riddles','problems'],['visitors','students','guests','tourists'],['unfairly','rudely','harshly'],['costs','expenses','losses'],['scholarship','competition','award'],['evidence','warning','advice'],['decline','change','loss'],['verification','approval','confirmation'],['premature','hasty','rash'],
 ['bag','scarf','cap','coat'],['umbrella','apple','orange','avocado'],['door','window','gate','drawer'],['man','person','student'],['teacher','professor','lecturer'],['scientist','artist','writer'],['bridge','building','tower'],['team','squad','club'],['cake','pie','pizza'],['book','novel','guide'],['trainers','coaches'],['key','wallet','phone'],['bridge','valley','river'],['model','prototype','project'],['rehearsal','practice'],['river','lake','stream'],['crew','team','group'],['library','museum','gallery'],['race']
 ]
 if(q.type===6)return [q]
 const row=sets.find(([v])=>words.split(/[^a-zA-Z0-9]+/).includes(v)&&!q.lines.some(l=>l.includes('by bus')&&v==='train'))
 if(!row)return [q]
 const [base,...alts]=row
 return [q,...alts.filter(x=>x!==base).map(x=>{
  const swap=t=>t.replace(new RegExp('\\b'+base+'\\b','g'),x)
  const parts=swaps16[sets.indexOf(row)],word=parts[row.indexOf(x)]
  const bn16=q.bn16.map(v=>v.replaceAll(parts[0],word).replace('রাজশাহীয়','রাজশাহীতে').replace('চট্টগ্রাময়','চট্টগ্রামে').replace('বরিশালয়','বরিশালে').replace('অনুমোদনয়ের','অনুমোদনের').replace('নিশ্চয়তায়ের','নিশ্চয়তার'))
  return {...q,bn16,lines:q.lines.map(swap),why:swap(q.why),steps:q.steps.map(s=>({...s,prompt:swap(s.prompt)}))}
 })]
}
function tap(){
 const root=TM_PAGES.setPage('<section class="lab14"></section>').querySelector('.lab14')
 const saved=state(),hist=saved.exam14??=[],fmt=s=>[Math.floor(s/60),s%60].map(i=>String(i).padStart(2,'0')).join(':')
 let level=0,types=[location.hash==='#drills'?4:0],cat=-1,count=5,min=5,test=false,list=[],log=[],i=0,k=0,sel=[],start,live=false,locked=false,timer,last,mode='learn',paused=false
 const $=s=>root.querySelector(s),score=a=>a.filter(x=>x.ok).length
 root.innerHTML='<header><div><small>NINJA GRAMMAR　 /　 TAP & PROVE</small><h1>Paragraph Lab</h1></div><button class="btn ghost sm" id="full14">⛶ Full screen</button></header><nav></nav><div id="stage14"></div>'
 const body=$('#stage14')
 function stop(){clearInterval(timer);live=false;locked=false;paused=false}
 TM_PAGES._cleanup=()=>{stop();if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});document.body.classList.remove('focus14')}
 $('#full14').onclick=async()=>{
  if(document.fullscreenElement===root)return document.exitFullscreen()
  if(root.classList.contains('wide14')){root.classList.remove('wide14');document.body.classList.remove('focus14');return}
  try{await root.requestFullscreen()}catch{root.classList.add('wide14');document.body.classList.add('focus14')}
 }
 function nav(){
  const modes=['learn','setup','history']
  tabs($('nav'),['পড়ি ও শিখি','নিজের টেস্ট বানান','ফলাফল · '+hist.length],modes.indexOf(mode),n=>{
   if(live&&test&&!confirm('চলতি পরীক্ষা শেষ করে ফল সংরক্ষণ করবেন?'))return
   if(live&&test)finish()
   stop();mode=modes[n];test=n===1
   if(!n){types=[types[0]];begin()}else if(n===1)setup();else historyPage()
  })
 }
 function make(n){
  const decks=types.map(t=>pool14(level,t,cat)).filter(a=>a.length)
  if(!decks.length)return []
  const piles=decks.map(a=>E.shuffle(a)),out=[]
  const recent=new Set(hist.slice(0,2).flatMap(r=>r.list.map(q=>q.lines.join(' '))))
  for(const p of piles)p.sort((a,b)=>Number(recent.has(b.lines.join(' ')))-Number(recent.has(a.lines.join(' '))))
  while(out.length<n){
   for(const j of E.shuffle(decks.map((_,j)=>j))){
    if(!piles[j].length)piles[j]=E.shuffle(decks[j])
    const q=piles[j].pop()
    out.push({...q,steps:q.steps.map(s=>s.opts?{...s,opts:E.shuffle(s.opts)}:s)})
    if(out.length===n)break
   }
  }
  return out
 }
 const select=(id,labels,value)=>'<select aria-label="'+id+'" id="'+id+'">'+labels.map((l,j)=>'<option value="'+j+'" '+(j===value?'selected':'')+'>'+e(l)+'</option>').join('')+'</select>'
 function controls(){
  return select('level14',levels,level)+(types.includes(6)?select('category14',['সব বিষয়',...Words40.filter((_,j)=>!(j%2)).map(c=>c.group)],cat+1):'')
 }
 function bind(fn){
  $('#level14').onchange=x=>{level=+x.target.value;fn()}
  if($('#category14'))$('#category14').onchange=x=>{cat=x.target.value-1;fn()}
 }
 function setup(){
  nav();root.dataset.activity='read'
  body.innerHTML=`<form class="card"><h2>আপনার প্রশ্নপত্র</h2><p>এক বা একাধিক বিষয় বাছুন। প্রতিটি প্রশ্নে তিন ধাপ, প্রতি ধাপে ১ নম্বর।</p><div id="mix14">${topics14.map((x,j)=>button(x,j,types.includes(j))).join('')}</div><div class="fields14"><label>লেভেল ও বিষয়${controls()}</label><label>প্রশ্নসংখ্যা (১–১০০)<input required type="number" min="1" max="100" id="size14" value="${count}"></label><label>সময় · মিনিট (০ হলে সীমা নেই)<input required type="number" min="0" max="180" id="mins14" value="${min}"></label></div><p id="total14"></p><p>প্রতিটি ধাপে প্রথম উত্তর চূড়ান্ত। সময় শেষ হলে বাকি ধাপে ০ পাবেন। প্রশ্নভান্ডার শেষ হলে আগের প্রশ্ন আবার আসতে পারে।</p><button class="btn">পরীক্ষা শুরু করুন →</button></form>`
  const update=()=>{count=+$('#size14').value;min=+$('#mins14').value;$('#total14').textContent=types.length+'টি বিভাগ　·　'+count*3+' নম্বর　·　'+(min?min+' মিনিট':'স্টপওয়াচ')}
  $('#mix14').onclick=ev=>{if(!ev.target.matches('button'))return;const t=+ev.target.dataset.i;if(types.includes(t)&&types.length===1)return;types=types.includes(t)?types.filter(x=>x!==t):[...types,t];setup()}
  bind(setup);$('form').oninput=update;update()
  $('form').onsubmit=ev=>{ev.preventDefault();update();begin()}
 }
 function begin(existing){
  stop();nav();list=existing||make(test?count:10)
  if(!list.length){body.innerHTML='<p>এই বিভাগে প্রশ্ন পাওয়া যায়নি। অন্য বিভাগ বাছুন।</p>';return}
  log=list.map(()=>[]);i=k=0;sel=[];last='';live=true;start=Date.now()
  root.dataset.activity=test?'test':'read'
  body.innerHTML='<div class="tools14">'+(test?'<b>TEST · '+levels[level]+'</b>':controls()+select('kind14',topics14,types[0]))+'<strong id="clock14"></strong><button class="btn ghost sm" id="end14">'+(test?'জমা দিন':'সারাংশ')+'</button></div><div class="meter14"><div></div></div><div id="split14"></div><div id="more14"></div>'
  if(!test){
   const tips=['একই Tense একাধিক বাক্যে থাকতে পারে। ক্রিয়ার রূপ ও সময় মিলিয়ে সবগুলো বাছুন।','হাইলাইট করা বাক্যের মূল ক্রিয়া ও সহায়ক ক্রিয়া একসঙ্গে পড়ুন।','ঘটনার সময় ও কাজটি শেষ হয়েছে কি না দেখুন।','প্রথমে noun খুঁজুন। তারপর উচ্চারণ ও নির্দিষ্টতা মিলিয়ে দেখুন।','সময়, স্থান ও সম্পর্ক দেখুন। কিছু verb-এর পরে নির্দিষ্ট preposition বসে।','প্রতিটি preposition এর পরের অংশের সঙ্গে কী সম্পর্ক তৈরি করেছে দেখুন।','বাক্যের প্রসঙ্গ থেকে অর্থ অনুমান করুন। তারপর কাছাকাছি অর্থের শব্দ মিলিয়ে দেখুন।']
   $('#split14').insertAdjacentHTML('afterend','<details class="learn14"><summary>কীভাবে শিখবেন · ৩ ধাপে ৩ নম্বর</summary><p>'+tips[types[0]]+'</p>শেষ শব্দটি বাছলেই ধাপ শেষ। ভুল ধাপে ০, সঠিক ধাপে ১। ৩ ধাপ শেষে পরের প্রশ্নে যেতে Next চাপুন।</details>')
   bind(()=>begin());$('#kind14').onchange=ev=>{types=[+ev.target.value];begin()}}
  $('#end14').onclick=()=>{if(!test||confirm('এখনই জমা দেবেন? বাকি ধাপের নম্বর হবে ০।'))finish()}
  render();timer=setInterval(tick,250);tick()
 }
 const elapsed=()=>Math.floor((Date.now()-start)/1000)
 function tick(){
  if(!live)return
  const t=test&&min?min*60-elapsed():elapsed()
  $('#clock14').textContent=(test&&min?'বাকি ':'সময় ')+fmt(Math.max(0,t))
  if(test&&min&&t<=0)finish()
 }
 function pretty(q,s,values){
  return values.map(x=>{if(s.mode==='line')return q.lines[x];if(s.mode==='word'){const [a,b]=x.split('-');return q.lines[a].split(' ')[b]}return x}).join(' · ')||'—'
 }
 function details(q,a){
  const t=q.type,expected=q.steps.map(s=>pretty(q,s,s.right))
  if(!q.bn16&&t<6){
   const found=[0,1,2].flatMap(l=>pool14(l,t,-1)).find(r=>r.lines.join('|')===q.lines.join('|')&&r.steps[0].right.join()===q.steps[0].right.join())
   if(found)q={...q,bn16:found.bn16,ts16:found.ts16}
  }
  const pos={noun:'বিশেষ্য · ব্যক্তি, বস্তু বা ধারণার নাম',verb:'ক্রিয়া · কাজ বা অবস্থা বোঝায়',adj:'বিশেষণ · নামের গুণ বা বৈশিষ্ট্য বোঝায়',adv:'ক্রিয়াবিশেষণ · কাজের ধরন, সময় বা মাত্রা বোঝায়',prep:'পদান্বয়ী অব্যয় · অন্য শব্দের সঙ্গে সম্পর্ক বোঝায়'}
  const focus=q.focus||[],ti=q.ts16?.[focus[0]],rendered=q.lines.map((s,i)=>{
   const line=s.replace('___',expected[0])
   return '<div class="meaning16 '+(focus.includes(i)?'target16':'')+'"><strong lang="en">'+e(line)+'</strong><div>'+e(q.bn16?.[i]||q.why)+'</div>'+(q.analysis?'<small>'+e(q.analysis[i])+'</small>':'')+'</div>'
  }).join('')
  let tips
  if(t<3)tips=['বাক্য '+focus.map(x=>x+1).join(', ')+' লক্ষ্য করুন। '+(reasons[ti]||expected[0])+' বোঝানো হয়েছে।','“'+expected[1]+'” ক্রিয়ার সম্পূর্ণ অংশ। সময় বোঝার জন্য মূল ক্রিয়া ও তার সহায়ক শব্দ একসঙ্গে পড়ুন।',tense16[ti]||q.why]
  if(t===3)tips=[q.why,'“'+expected[1]+'” বস্তু বা ব্যক্তির নাম। মাঝখানে বিশেষণ থাকলেও মূল নামটিই বাছতে হবে।',expected[2]+'। a বা an বাছতে ঠিক পরের উচ্চারণ শুনুন। নির্দিষ্ট কিছু বোঝালে the হয়।']
  if(t===4){
   const notes=[
    'ঘড়ির নির্দিষ্ট মুহূর্তের মতো noon-ও একটি নির্দিষ্ট সময়। পুরো দিনের আগে on হলেও দিনের নির্দিষ্ট বিন্দুর আগে at হয়।',
    'চাবি একটি তলের ওপর আছে। ভেতরে থাকলে in হতো।',
    'শহরকে একটি এলাকা ধরে তার ভেতরের অবস্থান বোঝানো হয়েছে। নির্দিষ্ট মিলনস্থল বোঝালে at হতে পারে।',
    'খাতা কার কাছে গেল তা দেখুন। বস্তুটির পরে প্রাপকের নাম আনলে give something to someone হয়।',
    'কতক্ষণ অপেক্ষা করেছিল জানতে চাইলে উত্তরে for বসে। শুরুর সময় উল্লেখ করলে since লাগে।',
    'সপ্তাহের দিনের আগে on বসে। মাস বোঝাতে in আর নির্দিষ্ট সময় বোঝাতে at লাগে।',
    'সালটি কাজের শুরুর বিন্দু। কত বছর ধরে কাজটি চলছে বলা হয়নি, তাই for নয়।',
    'at the latest বোঝায় এর পরে আর সময় নেই। কাজটি নির্দিষ্ট দিনের মধ্যে শেষ করতে হবে, সেই দিন পর্যন্ত চালিয়ে যেতে হবে এমন নয়।',
    'kept working থেকে বোঝা যায় কাজ চলছিল। যে মুহূর্তে কাজটি থামল, তার আগে until বসে।',
    'এক দিক দিয়ে ঢুকে অন্য দিক দিয়ে বেরিয়ে যাওয়ার পথ বোঝালে through বসে।',
    'যাতায়াতের মাধ্যমের আগে article না থাকলে by বসে। নির্দিষ্ট ট্রেনে থাকার কথা বললে on the train বলা যায়।',
    'কোন কাজে দক্ষ তা বলতে good at ব্যবহার করুন। এরপর কাজটি বোঝাতে solving-এর মতো ing রূপ বসে।',
    'কাউকে কোনো কাজ থেকে বাধা দিতে prevent-এর পরে ব্যক্তি, তারপর from এবং কাজের ing রূপ বসে। এখানে entering সেই কাজ।',
    'আপত্তি জানাতে object to লাগে। এখানে to একটি preposition, তাই এর পর be না হয়ে being হয়েছে।',
    'যে কাজে সফল হয়েছে তা in-এর পর বলা হয়। এখানে reducing অর্থ কমানো, কাজটি সফল হয়েছে।',
    'কাউকে অভিনন্দন জানানোর কারণটি on-এর পর আসে। এখানে winning বোঝাচ্ছে কোন অর্জনের জন্য অভিনন্দন।',
    'অভিযুক্ত ব্যক্তি him। কী করার অভিযোগ উঠেছে তা of-এর পরে ignoring দিয়ে শুরু হয়েছে।',
    'প্রথমে ফল, তারপর to এবং তার পরে কারণ। শেষ অংশটি কী কারণে পরিবর্তন ঘটেছে তা বোঝায়।',
    'hinge on অর্থ নির্ভর করা। সিদ্ধান্তটি কিসের ওপর নির্ভর করছে তা on-এর পরে বলা হয়েছে।',
    'কোনো কাজ ইচ্ছা করে না করাকে refrain from বলে। এখানে making a decision মানে সিদ্ধান্ত নেওয়া। from-এর পরে make-এর ing রূপ বসেছে।'
   ]
   const j=prep14.findIndex(row=>row[3]===expected[2])
   tips=['এখানে “'+expected[0]+'” বসবে। পুরো অর্থ দাঁড়ায় — '+(q.bn16?.[0]||q.why),'“'+expected[1]+'” শব্দটি মূল সংকেত। '+(notes[j]||expected[2]),expected[2]+'। এবার পুরো বাক্যে মিলিয়ে পড়ুন — '+q.lines[0].replace('___',expected[0])]
  }
  if(t===5)tips=['প্রতিটি শব্দ তার পরের অংশকে মূল বাক্যের সঙ্গে যুক্ত করেছে। পাঁচটি সম্পর্কসূচক শব্দ হলো '+expected[0]+'।',q.steps[1].prompt+' শব্দটির ঠিক আগে আছে “'+expected[1]+'”।','এখানে '+expected[2]+' বোঝানো হয়েছে। '+q.why]
  if(t===6)tips=['বাক্যে “'+expected[0]+'” অর্থ '+(q.bn16?.[0]||q.why)+'।','“'+expected[1]+'” কাছাকাছি অর্থ প্রকাশ করে। বাক্যের প্রসঙ্গ অনুযায়ী সমার্থক শব্দ বদলাতে পারে।',pos[expected[2]]||q.why]
  return '<section class="why14"><small>বাংলায় বুঝুন　·　'+score(a)+' / ৩</small><h3>'+(t===6?'শব্দের অর্থ ও ব্যবহার':'বাক্য ও বাংলা অর্থ')+'</h3>'+rendered+q.steps.map((s,j)=>{
   const ans=a[j],ok=ans?.ok
   return '<div class="explain16 '+(ok?'yes14':'no14')+'"><b>ধাপ '+(j+1)+' · '+['উত্তর','সংকেত','নিয়ম'][j]+'　'+(ok?'✓ ১/১':ans?'✕ ০/১':'উত্তর দেওয়া হয়নি · ০/১')+'</b><h4>'+e(s.prompt)+'</h4><div>আপনার উত্তর · '+e(pretty(q,s,ans?.values||[]))+'</div>'+(!ok?'<div><strong>সঠিক উত্তর · '+e(expected[j])+'</strong></div>':'')+'<div class="reason16"><strong>কেন?</strong> '+e(tips[j])+'</div></div>'
  }).join('')+'</section>'
 }
 function render(){
  const q=list[i],s=q.steps[k],a=log[i]
  $('#end14').disabled=!test&&!i&&!k
  $('.meter14 div').style.width=100*(i*3+k)/(list.length*3)+'%'
  $('#split14').innerHTML=`<article class="card"><small>READ　 /　 ${topics14[q.type]}</small><h2>${e(q.title)}</h2><div class="pass14" lang="en"></div><p class="muted" id="hint14"></p></article><article class="card"><div class="tools14"><b>প্রশ্ন ${i+1} / ${list.length}</b><strong>${test?'৩ নম্বর':score(a)+' / 3'}</strong></div><div class="steps14">${['উত্তর','প্রমাণ ১','প্রমাণ ২'].map((x,j)=>'<b class="'+(j===k?'now14':a[j]?test||a[j].ok?'yes14':'no14':'')+'">'+(a[j]?test?'✓ ':a[j].ok?'+১ ':'০ ':'')+x+'</b>').join('')}</div><h3>${s?e(s.prompt):test?'উত্তর জমা হয়েছে':'এই প্রশ্নে '+score(a)+' / ৩'}</h3><div id="choices14"></div><p role="status">${e(last)}</p></article>`
  const pass=$('.pass14'),choices=$('#choices14')
  function pick(v,b){
   if(locked||!live)return
   tick();if(!live)return
   if(sel.includes(v))sel=sel.filter(x=>x!==v);else sel.push(v)
   b.setAttribute('aria-pressed',sel.includes(v));$('#hint14').textContent=sel.length+' / '+s.right.length+' নির্বাচন'
   if(sel.length!==s.right.length)return
   locked=true;const ok=s.right.every(x=>sel.includes(x))
   a.push({values:sel,ok});last=test?'উত্তর রাখা হয়েছে':ok?'✓ সঠিক · ১ নম্বর':'✕ ০ নম্বর · সঠিক উত্তর ছিল '+pretty(q,s,s.right)
   sel=[];k++;render()
   if(innerWidth<=760){
    const target=k===3?$('#split14 article:last-child'):q.steps[k].mode?$('.pass14'):$('#split14 article:last-child')
    target.scrollIntoView({block:'start'})
   }
   locked=k===3
  }
  function token(text,key,target){
   const b=document.createElement('button');b.textContent=text;b.onclick=()=>pick(key,b);target.append(b)
  }
  q.lines.forEach((line,j)=>{
   const focus=q.focus?.includes(j)&&(q.type===1||k>0)
   if(s?.mode==='line')token(line,j,pass)
   else{
    const span=document.createElement('span');if(focus)span.className='focusLine14'
    if(s?.mode==='word'&&(!q.focus||focus))line.split(' ').forEach((v,h)=>{token(v,j+'-'+h,span);span.append(' ')})
    else span.textContent=line
    pass.append(span)
   }
   pass.append(' ')
  })
  $('#more14').innerHTML=''
  if(s?.opts)s.opts.forEach((v,j)=>token('ABCD'[j]+'　'+v,v,choices))
  if(s?.mode)$('#hint14').textContent=(s.mode==='word'?'শব্দ':'বাক্য')+' ট্যাপ করুন · ০ / '+s.right.length+' নির্বাচন'
  if(!s){
   if(!test){
    $('#more14').innerHTML=details(q,a)
    const partial={practice:true,daily:Report16.snapshot(),sec:elapsed(),date:Date.now(),level,list:list.slice(0,i+1),log:log.slice(0,i+1),points:score(log.flat())}
    Report16.add($('#more14 .why14'),tapReport(partial))
   }
   choices.innerHTML='<button id="next15" class="btn">'+(i+1===list.length?(test?'ফলাফল জমা দিন ✓':'সারাংশ দেখুন ✓'):'Next · পরের প্রশ্ন →')+'</button>'
   choices.firstChild.onclick=()=>{tick();if(live&&k===3)next()}
  }
 }
 function next(){if(++i===list.length)return finish();sel=[];last='';k=0;locked=false;render();if(innerWidth<=760)$('#split14').scrollIntoView({block:'start'})}
 function finish(){
  if(!live)return
  stop();const n=test?list.length:Math.min(list.length,i+(log[i]?.length?1:0))
  if(!n){mode='setup';test=true;setup();return}
  const record={practice:!test,daily:Report16.snapshot(),date:Date.now(),sec:test&&min?Math.min(min*60,elapsed()):elapsed(),level,min,cat,types:types.slice(),list:list.slice(0,n),log:log.slice(0,n),points:score(log.flat())}
  hist.unshift(record);S.save();S.flush()
  review(record)
 }
 function tapReport(r){return {ts:r.date,seconds:r.sec,mode:(r.practice?'Practice':'Test')+' · '+levels[r.level],title:'Tap & Prove',score:r.points,max:r.list.length*3,daily:r.daily,rows:['সঠিক উত্তর','প্রমাণ ১','প্রমাণ ২'].map((t,j)=>[t,r.log.filter(a=>a[j]?.ok).length+' / '+r.list.length]).concat([['অনুত্তরিত ধাপ',r.list.length*3-r.log.flat().length]])}}
 function review(r){
  root.dataset.activity='read';nav()
  body.innerHTML=`<div class="card"><small>SESSION REVIEW　 /　 ${levels[r.level]}</small><h2>${r.points} / ${r.list.length*3} নম্বর　·　${fmt(r.sec)}</h2><p>${['উত্তর','প্রমাণ ১','প্রমাণ ২'].map((x,j)=>x+'　'+r.log.filter(a=>a[j]?.ok).length+'/'+r.list.length).join('　·　')}</p><button class="btn" id="again14">আবার পরীক্ষা দিন</button> <button class="btn ghost" id="new14">নতুন সেট</button></div>`+r.list.map((q,j)=>'<details class="card" '+(!j?'open':'')+'><summary>'+ (j+1)+' · '+e(q.title)+'　'+score(r.log[j])+'/3</summary><p>'+e(q.lines.join(' '))+'</p>'+details(q,r.log[j])+'</details>').join('')
  function retry(same){level=r.level;min=r.min;cat=r.cat;types=r.types.slice();count=r.list.length;test=true;mode='setup';begin(same?r.list:null)}
  Report16.add($('#again14').parentElement,tapReport(r))
  $('#again14').onclick=()=>retry(true);$('#new14').onclick=()=>retry(false)
 }
 function historyPage(){
  nav();root.dataset.activity='read'
  body.innerHTML='<div class="card"><h2>পরীক্ষা ও প্র্যাকটিসের ইতিহাস</h2>'+(hist.length?hist.map((r,j)=>'<button class="row14" data-j="'+j+'">'+(r.practice?'Practice · ':'Test · ')+new Date(r.date).toLocaleString('bn-BD')+' · '+levels[r.level]+' · '+fmt(r.sec)+'<b>'+r.points+' / '+r.list.length*3+' →</b></button>').join(''):'এখনও পরীক্ষা দেওয়া হয়নি।')+'</div>'
  body.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>review(hist[+b.dataset.j]))
 }
 if(location.hash==='#tap-history'){mode='history';historyPage()}else begin()
}
const talks=[
 ['পরিচয়','What is your name?','My name is Mina.','Where do you live?','I live in Dhaka.','What do you do?','I am a student.'],
 ['সকাল','When do you get up?','I get up at seven.','What do you have for breakfast?','I have eggs and toast.','How do you get to school?','I walk to school.'],
 ['কেনাকাটা','Can I help you?','I need a notebook.','Which one do you like?','I like the blue one.','Anything else?','No, thank you.'],
 ['পথ খোঁজা','Where are you going?','I am going to the library.','Do you know the way?','Could you show me the way?','Turn left at the bank.','Thank you for your help.'],
 ['গতকালের গল্প','How was your weekend?','I visited my cousins on Saturday.','What did you do together?','We played football until sunset.','Would you go again?','Yes, we had a wonderful time.'],
 ['পরিকল্পনা','Are you free tomorrow?','I have a class in the morning.','How about the afternoon?','I can meet you after lunch.','Where shall we meet?','Let us meet outside the library.'],
 ['সাহায্য চাওয়া','What seems to be the problem?','I cannot open the document you sent.','Have you tried another device?','Yes, but the same message appears.','Shall I send a new copy?','That would be very helpful.'],
 ['ভুল বোঝাবুঝি','Why were you late?','I thought the meeting started at noon.','Did you check your email?','I did not see the updated schedule.','Can we avoid this next time?','I will check my messages before leaving.'],
 ['মতামত','Should schools start later?','I believe a later start would help students focus.','What makes you think so?','Students who sleep enough tend to concentrate better.','What about working parents?','Schools could offer optional morning activities.'],
 ['তুলনা','Do you prefer studying alone or in groups?','I prefer working alone when I need to concentrate.','When is teamwork useful?','Discussing a difficult idea helps me see different perspectives.','How do you balance both?','I prepare independently before joining a discussion.'],
 ['সমস্যার সমাধান','How could we reduce traffic?','We could make public transport more reliable.','How would that help?','Frequent buses would encourage more people to leave their cars at home.','What should happen first?','I would start by improving the busiest routes.'],
 ['ভর্তি সাক্ষাৎকার','Why did you choose this subject?','I enjoy solving practical problems through technology.','Could you give an example?','I built a simple tool that helps my classmates revise.','What would you like to learn next?','I want to understand how to design accessible software.']
]
const added15=[["পরিবার", "Who do you live with?", "I live with my parents.", "Do you have any siblings?", "I have a younger sister.", "What do you do together?", "We play games together.", "Who makes you laugh at home?"], ["পছন্দের খাবার", "What is your favourite food?", "I love chicken curry.", "Who makes it for you?", "My father cooks it for us.", "When do you eat it?", "We eat it on Fridays.", "What does it taste like?"], ["ক্যাফেতে অর্ডার", "What would you like?", "I would like a sandwich.", "What would you like to drink?", "A glass of water, please.", "Is that for here or to go?", "For here, please.", "Would you like anything else?"], ["আবহাওয়া", "How is the weather today?", "It is sunny today.", "Is it hot outside?", "It is a little warm.", "What will you wear?", "I will wear a cotton shirt.", "What weather do you like best?"], ["শখ", "What do you do for fun?", "I like drawing pictures.", "What do you draw?", "I draw birds and trees.", "How often do you draw?", "I draw every evening.", "Where do you keep your pictures?"], ["ক্লাসে প্রশ্ন", "Do you understand the lesson?", "I need some help.", "Which part is difficult?", "The last example is difficult.", "What would help you?", "Could you explain it again?", "How would you thank your teacher?"], ["বাসে যাত্রা", "Where are you going?", "I am going to the market.", "How many tickets do you need?", "Just one ticket, please.", "Do you need help?", "Please tell me when we arrive.", "How will you get home?"], ["বন্ধুকে আমন্ত্রণ", "What are you doing on Friday?", "I am having a picnic.", "Where is it?", "It is at the park.", "Can I come too?", "Of course, please join us.", "What should I bring?"], ["লাইব্রেরি কার্ড", "How can I help you?", "I would like to join the library.", "Do you have any identification?", "I have my student card with me.", "What would you like to borrow?", "I am looking for a science book.", "How would you ask about the return date?"], ["হারানো ব্যাগ", "What have you lost?", "I left my backpack on the bus.", "Can you describe it?", "It is grey with a red pocket.", "When did you last see it?", "I saw it just before I got off.", "What was inside the bag?"], ["ফোনে বার্তা", "May I ask who is calling?", "This is Mina from the science club.", "Can I take a message?", "Please tell Rafi that our meeting has moved.", "Where will you meet?", "We will meet in the main hall.", "When should Rafi call you back?"], ["দলীয় প্রজেক্ট", "What is our project about?", "We are studying water use at school.", "How should we divide the work?", "I can collect data while you prepare the charts.", "When can we compare notes?", "Let us meet after class on Sunday.", "What if some data is missing?"], ["মতভেদ", "Do you agree with our plan?", "I like the idea but the timing worries me.", "What concerns you most?", "We only have two days to prepare.", "What would you change?", "I suggest moving the event to next week.", "What compromise could you offer?"], ["বই নিয়ে আলোচনা", "What have you been reading?", "I have been reading a mystery novel.", "What drew you to it?", "A friend recommended the unusual ending.", "Would you recommend it?", "Yes, especially to readers who enjoy puzzles.", "Which character would you like to meet?"], ["অভিযোগ জানানো", "How can I help you today?", "The headphones I bought yesterday do not work.", "Have you brought the receipt?", "Yes, I have it right here.", "Would you prefer a refund or a replacement?", "I would prefer a replacement if possible.", "How would you check the replacement?"], ["বিদ্যালয়ের অনুষ্ঠান", "What event are you planning?", "We are organising a science fair.", "How will students participate?", "Each group will present a small experiment.", "What help do you need?", "Could you arrange some extra tables?", "How will you welcome visitors?"], ["বৃত্তির সাক্ষাৎকার", "Why are you applying for this scholarship?", "It would allow me to devote more time to research.", "What have you achieved so far?", "I helped design a low-cost water filter for our school.", "How would you share what you learn?", "I would run workshops for younger students.", "How would you measure the impact of those workshops?"], ["তথ্য বিশ্লেষণ", "What trend did you notice?", "Attendance rose steadily over three months.", "What might explain that change?", "A revised timetable may have reduced travel delays.", "Does the data prove that explanation?", "No, we need to consider other factors as well.", "What additional evidence would you collect?"], ["অনলাইন শিক্ষা", "Can online lessons replace classrooms?", "They offer flexibility but cannot replace every classroom experience.", "Which activities need personal interaction?", "Laboratory work often requires direct supervision.", "What approach would you recommend?", "I would combine online lectures with practical sessions.", "How could students with limited internet participate?"], ["পরিবেশ ও নগর", "How could we cool our city?", "Planting shade trees would reduce heat along busy streets.", "Where should we begin?", "I would prioritise areas with few public parks.", "What challenges do you anticipate?", "Young trees need regular care during dry seasons.", "How would you involve local residents?"], ["নেতৃত্ব", "How do you handle conflict within a team?", "I ask each member to explain their concerns separately.", "What happens next?", "We identify a common goal before comparing possible solutions.", "What if nobody agrees?", "I suggest a short trial followed by a review.", "When would you involve a supervisor?"], ["বিজ্ঞান উপস্থাপনা", "What was your hypothesis?", "We predicted that shade would reduce water loss.", "How did you test it?", "We compared identical containers in sunlight and shade.", "What limited your findings?", "Our sample was small and the weather varied.", "How would you improve a second experiment?"], ["সংস্কৃতি ও ঐতিহ্য", "Why preserve local crafts?", "They carry knowledge that written records rarely capture.", "How can schools help?", "Schools could invite artisans to teach practical workshops.", "Could tourism create problems?", "Excessive demand might encourage mass production.", "How would you protect the interests of artisans?"], ["ভবিষ্যৎ পেশা", "How might technology change your field?", "Routine tasks may become automated while creative work expands.", "Which skill will remain important?", "Clear communication will help people evaluate complex decisions.", "How will you develop that skill?", "I plan to explain technical projects to different audiences.", "How will you know whether your explanations work?"]]
talks.push(...added15.map(x=>x.slice(0,7)))
const groups15=levels.map((_,j)=>[0,1,2,3].map(i=>j*4+i).concat(Array.from({length:8},(_,i)=>12+j*8+i)))
function speak(){
 const [top,w]=mount('Speaking Studio','LISTEN　•　SPEAK　•　REPLAY')
 let id=state().dialog||0,n=state().turn||1,rec,stream,url,sr,timeout,epoch=0,free=false
 const api=window.SpeechRecognition||window.webkitSpeechRecognition
 function stop(){
  clearTimeout(timeout);sr?.abort();sr=null
  if(rec?.state==='recording')rec.stop()
  stream?.getTracks().forEach(t=>t.stop());stream=null;window.speechSynthesis?.cancel()
 }
 function cleanup(){epoch++;stop();if(url)URL.revokeObjectURL(url);url=null}
 TM_PAGES._cleanup=cleanup
 const coach=[
 ['নিজের পরিচয় দিন','My name is …','I live in …','I am a …','What do you enjoy doing after school?'],
 ['দৈনন্দিন অভ্যাস বলুন','I get up at …','I have … for breakfast.','I go to school by …','What do you usually do after school?'],
 ['ভদ্রভাবে কিছু চান','I need a …','I like the … one.','No, thank you.','How would you ask about the price?'],
 ['পথ জিজ্ঞেস করুন','I am going to …','Could you show me …?','Thank you for …','How would you ask about the distance?'],
 ['অতীতের গল্প সাজান','I visited …','We played … until …','Yes, we had …','What was the best part of that day?'],
 ['সময় ও জায়গা ঠিক করুন','I have … in the morning.','I can meet you after …','Let us meet …','What if it rains?'],
 ['সমস্যা বুঝিয়ে বলুন','I cannot open …','I tried … but …','That would be helpful.','What will you do if that does not work?'],
 ['ভুলটি স্বীকার করে সমাধান দিন','I thought …','I did not see …','Next time I will …','How would you apologise to the group?'],
 ['মতামতের পক্ষে যুক্তি দিন','I believe …','This is because …','Schools could …','What is one drawback of your proposal?'],
 ['দুটি পদ্ধতি তুলনা করুন','I prefer … when …','Working together helps …','Before … I usually …','When would you change your approach?'],
 ['সমাধান ও সম্ভাব্য ফল বলুন','We could …','This would encourage …','I would start by …','How would you measure success?'],
 ['আগ্রহ, অভিজ্ঞতা ও লক্ষ্য বলুন','I enjoy …','For example, I built …','I want to learn …','What would you contribute to our student community?']
 ]
 coach.push(...added15.map(x=>[x[0]+' নিয়ে কথা বলুন',...[2,4,6].map(i=>x[i].split(' ').slice(0,Math.max(1,Math.floor(x[i].split(' ').length/2))).join(' ')+' …',),x[7]]))
 const group=()=>groups15.findIndex(g=>g.includes(id))
 const order=groups15.flat(),nextId=()=>order[(order.indexOf(id)+1)%order.length]
 let sessionStart=Date.now(),speed=0.9,history=[],response='',question='',finished=false,auto=true
 function reset(){history=[];response='';finished=false;n=1;if(free)state().practiceTopic=id;else{state().dialog=id;state().turn=1}S.save();draw()}
 function follow(){
  const text=history.map(x=>x.a).join(' ')
  if(id===0&&/student|study/i.test(text))return 'What subject do you enjoy studying most?'
  if(id===4&&/football|cricket/i.test(text))return 'Who won the game?'
  if(id===8&&/sleep|rest/i.test(text))return 'How could students improve their sleep habits?'
  if(id===10&&/bus|train/i.test(text))return 'How could the city make public transport affordable?'
  return coach[id][4]
 }
 function draw(){
  if(!history.length)sessionStart=Date.now();cleanup();const token=epoch,line=talks[id],goal=line[n+1]||'',key=id+'-'+n
  response='';question=n===7?follow():line[n]
  tabs(top,['Learn · শিখুন','Practice · কথা বলুন'],+free,i=>{if(free===!!i)return;free=!!i;id=state()[free?'practiceTopic':'dialog']||0;n=free?1:state().turn||1;history=[];finished=false;draw()})
  const $=s=>w.querySelector(s)
  const log=history.map(x=>'<div class="bubble13">'+e(x.q)+'</div><div class="reply13">'+e(x.a||'অডিও অনুশীলন')+'</div>').join('')
  w.innerHTML=`<div class="toolbar13 card"><div id="level13"></div><strong>${free?'Role play · '+(state().sessions13||0)+'টি সম্পূর্ণ':'Guided lessons · '+Object.keys(state().done).length+' / '+talks.length*3}</strong></div>
  <div class="talk12"><aside class="card"><details id="picker15" ${innerWidth>760?'open':''}><summary>${e(line[0])} · বিষয় বদলান</summary><small>${free?'CHOOSE A SCENE':'LESSON PLAN'}</small><input type="search" id="search15" aria-label="Search topics" placeholder="বাংলা বা English দিয়ে খুঁজুন"><div id="dialog12"></div><p id="empty15" hidden>অন্য শব্দ দিয়ে খুঁজুন।</p><p>${coach[id][0]}।</p><small>${free?'নমুনা ছাড়াই চারটি প্রশ্নের উত্তর দিন। প্রতিবার নিজের অভিজ্ঞতা ব্যবহার করুন।':'প্রথমে প্রশ্ন শুনুন। বাক্যের কাঠামো দেখে বলুন। তারপর নিজের তথ্য বসিয়ে আবার বলুন।'}</small></details></aside>
  <section class="card"><div class="toolbar13"><b>${e(line[0])}</b><small>${finished?'SESSION REVIEW':'TURN 0'+((n+1)/2)+' / 0'+(free?4:3)}</small></div>
  <div class="steps12">${Array.from({length:free?4:3},(_,i)=>'<b class="'+(i*2<n?'lit':'')+'"></b>').join('')}</div>
  ${finished?'<h2>কথোপকথন শেষ</h2><p>'+history.length+'টি উত্তর · '+history.filter(x=>x.a).reduce((a,x)=>a+x.a.trim().split(/\s+/).length,0)+'টি শব্দ শনাক্ত হয়েছে।</p>'+log+'<p>উত্তরে কারণ ও উদাহরণ ছিল কি? এবার ছোট উত্তরগুলো আরও এক বাক্য বাড়িয়ে বলুন।</p><button id="retry13" class="btn">আবার বলুন</button><button class="btn ghost" id="more13">পরের বিষয় →</button>':`
  ${history.length?'<details><summary>আগের উত্তরগুলো দেখুন</summary>'+log+'</details>':''}
  <div class="bubble13"><small>PARTNER</small><h2>${e(question)}</h2><button class="btn sm ghost" id="ask12">▶ প্রশ্ন শুনুন</button> <select id="rate15" aria-label="কথার গতি"><option value=".7">ধীরে · 0.7×</option><option value=".9">স্বাভাবিক · 0.9×</option><option value="1.1">দ্রুত · 1.1×</option></select> <label><input type="checkbox" id="auto13"  ${auto?'checked':''}> পরের প্রশ্ন শুনব</label></div>
  ${free?'<p>নিজের মতো বলুন। '+['একটি পূর্ণ বাক্য দিয়ে শুরু করুন।','উত্তরের সঙ্গে একটু বিস্তারিত বলুন।','মতামতের সঙ্গে কারণ বা উদাহরণ দিন।'][group()]+'</p>':`<div class="sample12"><small>BUILD YOUR ANSWER</small><h3>${coach[id][(n+1)/2]}</h3><div id="sample13">${goal.split(' ').map((v,i)=>'<button class="btn sm ghost" data-part="'+i+'">'+e(v)+'</button>').join('')}</div><small>শব্দে ট্যাপ করলে উচ্চারণ শুনবেন।</small><div><button class="btn sm" id="model12">▶ ধীরে শুনুন</button><button class="btn ghost sm" id="hide13">নমুনা লুকান</button></div></div>`}
  <div class="voice13"><button class="btn" id="mic12">🎙 কথা বলুন</button><button class="btn ghost" id="rec12">● শুধু রেকর্ড</button><button class="btn ghost" id="end12">থামুন</button></div>
  <p role="status"></p><audio controls hidden></audio><div id="review12"></div>
  <button class="btn orange" id="next12">${n===(free?7:5)?'শেষ করুন ✓':'পরের প্রশ্ন →'}</button>
  <p class="small muted">কথা শনাক্ত করতে ব্রাউজার অডিও অনলাইনে পাঠাতে পারে। শুধু রেকর্ড করলে অডিও এই ধাপেই থাকে।</p>`}</section></div>`
  tabs($('#level13'),levels,group(),i=>{id=i*4;reset()})
  function topics(query=''){
   const ids=query?order.filter(j=>talks[j].join(' ').toLowerCase().includes(query.toLowerCase())):groups15[group()]
   $('#empty15').hidden=!!ids.length
   tabs($('#dialog12'),ids.map(j=>((free?state().practised15?.[j]:state().done[j+'-5'])?'✓ ':'')+talks[j][0]),ids.indexOf(id),i=>{
    id=ids[i];reset()
    if(innerWidth<761)w.querySelector('section.card').scrollIntoView({block:'start'})
   })
   const chosen=$('#dialog12 button:not(.ghost)')
   if(chosen)$('#dialog12').scrollTop=chosen.offsetTop-8
  }
  topics()
  $('#picker15').ontoggle=()=>{if($('#picker15')?.open){const el=$('#dialog12 button:not(.ghost)');if(el)$('#dialog12').scrollTop=el.offsetTop-8}}
  $('#search15').oninput=ev=>topics(ev.target.value.trim())
  if(finished){Report16.add($('#retry13').parentElement,{title:line[0],mode:'Speaking · '+(free?'Practice':'Learn'),ungraded:true,seconds:Math.floor((Date.now()-sessionStart)/1000),daily:Report16.snapshot(),score:history.length,max:free?4:3,rows:[['কথোপকথনের পালা',history.length],['কথা শনাক্ত হয়েছে',history.filter(x=>x.a).length],['শুধু রেকর্ড',history.filter(x=>!x.a).length],['মূল্যায়ন','নম্বর নেই']]});$('#retry13').onclick=reset;$('#more13').onclick=()=>{id=nextId();reset()};return}
  const msg=$('[role=status]'),player=$('audio')
  function say(text,rate){
   stop();player.pause()
   if(!window.speechSynthesis){msg.textContent='এই ব্রাউজারে কণ্ঠস্বর চালু নেই।';return}
   const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate;u.onerror=ev=>{if(!['interrupted','canceled'].includes(ev.error))msg.textContent='ইংরেজি ভয়েস চালু আছে কি না দেখুন।'};speechSynthesis.speak(u)
  }
  $('#rate15').value=String(speed).replace(/^0/,'')
  $('#rate15').onchange=ev=>{speed=Number(ev.target.value)}
  $('#ask12').onclick=()=>say(question,speed)
  $('#auto13').onchange=ev=>auto=ev.target.checked
  if(!free){
   $('#model12').onclick=()=>say(goal,.72)
   $('#sample13').onclick=ev=>{if(ev.target.matches('button'))say(ev.target.textContent,.75)}
   $('#hide13').onclick=ev=>{const a=$('#sample13');a.hidden=!a.hidden;ev.target.textContent=a.hidden?'নমুনা দেখুন':'নমুনা লুকান'}
  }
  const enable=()=>{$('#next12').disabled=false}
  $('#next12').disabled=true
  $('#next12').onclick=()=>{
   history.push({q:question,a:response})
   if(!free)state().done[key]=true
   if(n===(free?7:5)){finished=true;if(free){state().sessions13=(state().sessions13||0)+1;(state().practised15??={})[id]=true}}
   else n+=2
   if(!free){state().dialog=finished?nextId():id;state().turn=finished?1:n}else state().practiceTopic=id
   S.save();draw();if(innerWidth<=760)w.querySelector('section.card').scrollIntoView({block:'start'});if(!finished&&auto)$('#ask12').click()
  }
  $('#end12').onclick=()=>{if(sr)sr.stop();else stop()}
  $('#rec12').onclick=async()=>{
   stop();player.pause();response='';$('#review12').textContent='';$('#next12').disabled=true
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){msg.textContent='রেকর্ড করতে HTTPS বা localhost ও আধুনিক ব্রাউজার প্রয়োজন।';return}
   try{
    const s=await navigator.mediaDevices.getUserMedia({audio:true})
    if(token!==epoch||stream||sr){s.getTracks().forEach(t=>t.stop());return}
    stream=s;const parts=[],r=rec=new MediaRecorder(s)
    r.ondataavailable=ev=>parts.push(ev.data)
    r.onstop=()=>{s.getTracks().forEach(t=>t.stop());if(token!==epoch||!parts.some(x=>x.size))return
     if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));player.src=url;player.hidden=false;msg.textContent='রেকর্ড শুনে শব্দ, বিরতি ও বাক্যের শেষ অংশ মিলিয়ে নিন।';enable()}
    r.start();msg.textContent='রেকর্ড হচ্ছে · সর্বোচ্চ ৪৫ সেকেন্ড';timeout=setTimeout(stop,45000)
   }catch{stop();msg.textContent='মাইক্রোফোনের অনুমতি ও সংযোগ পরীক্ষা করুন।'}
  }
  $('#mic12').onclick=()=>{
   stop();player.pause();response='';$('#review12').textContent='';$('#next12').disabled=true
   if(!api){msg.textContent='কথা শনাক্ত করা যাচ্ছে না। শুধু রেকর্ড ব্যবহার করুন।';return}
   const a=sr=new api();a.lang='en-US';a.interimResults=false
   a.onerror=ev=>{if(ev.error!=='aborted')msg.textContent='কথা ধরা যায়নি। অনুমতি পরীক্ষা করুন অথবা শুধু রেকর্ড ব্যবহার করুন।'}
   a.onresult=ev=>{
    const t=ev.results[0][0].transcript,norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(/\s+/)
    if(token!==epoch||sr!==a)return;response=t;const got=norm(t);let from=0
    const marked=goal.split(' ').map(word=>{const j=got.indexOf(norm(word)[0],from);if(j<0)return '<mark>'+e(word)+'</mark>';from=j+1;return e(word)}).join(' ')
    msg.textContent='যা শোনা গেছে — '+t
    $('#review12').innerHTML=free?'<div class="reply13">'+got.length+' words · '+(got.length<4?'একটি পূর্ণ বাক্যে বলার চেষ্টা করুন।':/because|since|for example|such as/i.test(t)?'কারণ বা উদাহরণের সংকেত পেয়েছি। এবার একটু বিরতি দিয়ে আবার বলুন।':'আরও বিস্তারিত বলতে because বা for example ব্যবহার করতে পারেন।')+'</div>':'<p>'+marked+'</p><p>'+(marked.includes('<mark>')?'চিহ্নিত শব্দগুলো একই ক্রমে ধরা পড়েনি। ধীরে শুনে আবার বলুন।':'নমুনার শব্দগুলো ক্রমানুসারে পাওয়া গেছে।')+' এটি উচ্চারণের স্কোর নয়।</p>'
    enable()
   }
   a.onend=()=>{if(sr===a)sr=null}
   try{a.start();msg.textContent='শুনছি… ইংরেজিতে বলুন।'}catch{msg.textContent='আবার চেষ্টা করুন।'}
  }
 }
 draw()
}
return {tap,speak,drills:tap}
})()
