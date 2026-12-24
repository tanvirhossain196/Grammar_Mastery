// Chapter | topic | example | correct answer first | explanation. Slots are independent phrase banks.
const NG_POS=`
1|Identify the word class|@ **{opened,closed,painted,cleaned,checked}** the {gate,window,door,box,cabinet} yesterday.|Verb/Noun/Adjective/Adverb|চিহ্নিত শব্দটি কর্তার কাজ বোঝায়।
1|Identify the word class|@ found a **{small,bright,colourful,shiny,round}** {stone,button,coin,bead,ball} near the {river,gate,bridge,lake}.|Adjective/Verb/Adverb/Pronoun|চিহ্নিত শব্দটি পরের বিশেষ্যের গুণ বোঝায়।
2|Proper & common nouns|@ visited **{Dhaka,Sylhet,Khulna,Rajshahi,Barishal,London,Tokyo}** {last year,last week,in March,in April,in May}.|Proper noun/Common noun/Abstract noun/Collective noun|নির্দিষ্ট একটি শহরের নাম।
2|Proper & common nouns|@ spoke to a **{teacher,doctor,farmer,pilot,writer,student}** near the {station,school,park,market}.|Common noun/Proper noun/Abstract noun/Material noun|একটি পেশা বা শ্রেণির সাধারণ নাম।
2|Abstract & collective nouns|@ admires the **{courage,honesty,patience,kindness,loyalty}** of the {captain,teacher,coach,leader,doctor}.|Abstract noun/Proper noun/Material noun/Collective noun|এটি একটি গুণের নাম।
2|Abstract & collective nouns|@ watched a **{flock,group}** of {birds,sheep,geese,ducks} near the {lake,river,field,bridge}.|Collective noun/Proper noun/Material noun/Abstract noun|একাধিক সদস্যকে একত্রে একটি দল হিসেবে বোঝানো হয়েছে।
2|Countable & uncountable|@ needs some **{water,rice,flour,sugar,milk,salt}** for the {recipe,meal,cooking class,experiment}.|Uncountable noun/Plural noun/Proper noun/Collective noun|এখানে পদার্থের পরিমাণ বোঝানো হয়েছে।
3|Regular plurals|@ packed {two,three,four,five,six} ___ (book) for the {trip,journey,holiday,class,workshop}.|books/book/book's/books'|একাধিক book বোঝাতে s যোগ করো।
3|Regular plurals|@ saw {two,three,four,five,six} ___ (bus) near the {station,bridge,market,school,park}.|buses/bus/bus's/busies|bus-এর শেষে es যোগ হয়।
3|Irregular plurals|@ saw {two,three,four,five,six} ___ (child) at the {park,fair,library,school,market}.|children/child/childs/childrens|child-এর অনিয়মিত বহুবচন children।
3|Irregular plurals|@ counted {two,three,four,five} ___ (mouse) in the {shed,kitchen,attic,field,garage}.|mice/mouses/mices/mouse|প্রাণী অর্থে mouse-এর বহুবচন mice।
4|Possessives|@ borrowed the ___ (one student) {pen,ruler,book,bag,notebook} before the {exam,lesson,meeting,workshop}.|student's/students'/students/student|একবচন মালিকের পরে apostrophe এবং s বসে।
4|Possessives|@ checked the ___ (several teachers) {desks,notes,files,chairs,bags} after the {meeting,workshop,lesson,event}.|teachers'/teacher's/teachers/teacher|s-এ শেষ হওয়া বহুবচনের শেষে শুধু apostrophe বসে।
4|Gender|@ read about a **{king,prince,brother,father,nephew}** in a {story,poem,novel,play,letter}.|Masculine/Feminine/Neuter/Common|শব্দটি পুরুষ ব্যক্তিকে নির্দেশ করছে।
4|Gender|@ wrote about a **{queen,princess,sister,mother,niece}** in a {story,poem,novel,play,letter}.|Feminine/Masculine/Neuter/Common|শব্দটি নারী ব্যক্তিকে নির্দেশ করছে।
5|A or an|@ bought ___ {orange,umbrella,apple,English dictionary,old clock,interesting book} at a {shop,market,fair,stall} for the first time.|an/a/many/these|একবচন গণনীয় নামের আগে প্রথম উচ্চারিত ধ্বনি স্বরধ্বনি।
5|A or an|@ met ___ {university student,European visitor,young artist,one-eyed sailor,useful guide} near a {park,school,bridge,museum,library}.|a/an/some of/these|শুরুতে ব্যঞ্জনধ্বনি শোনা যায়। university ও European শুরু হয় /j/ দিয়ে।
5|A or an|@ met ___ {honest artist,honest worker,honourable guest,honest officer} at a {meeting,conference,workshop,festival}.|an/a/many/these|honest ও honourable-এ h উচ্চারিত হয় না।
5|Definite article|@ found a {key,watch,ring,coin,pen} in a {drawer,bag,box,basket}. ___ same item was missing yesterday.|The/A/An/Many|একই নির্দিষ্ট জিনিস দ্বিতীয়বার উল্লেখ করায় the বসে।
5|Zero article|@ studies ___ {English,Bangla,French,Spanish,Arabic} every {morning,evening,Monday,Friday,Sunday}.|—/a/an/the|ভাষার নাম সাধারণ অর্থে ব্যবহারে article লাগে না। — মানে কিছু বসবে না।
6|Descriptive adjectives|@ picked a **{red,blue,green,white,yellow}** {shirt,scarf,bag,hat,cap} at the {shop,fair,market}.|Adjective/Adverb/Noun/Pronoun|রঙের শব্দটি বিশেষ্যের বৈশিষ্ট্য প্রকাশ করছে।
6|Possessive adjectives|@ told me, “I left ___ (I) {book,phone,watch,bag,coat} at the {station,library,café,office}.”|my/mine/me/I|বিশেষ্যের আগে I-এর possessive determiner my বসে।
6|Demonstratives|@ pointed to the {trees,houses,buildings,shops,boats} far away and said, “Look at ___ over there!”|those/that/this/it|দূরের একাধিক বস্তু নির্দেশ করতে those লাগে।
7|Comparative|@ is ___ (tall) than the {new,young,visiting,local} {player,teacher,coach,singer,actor}.|taller/tall/tallest/more tall|দুজনের তুলনায় than-এর আগে taller।
7|Comparative|@ finds the {first,second,last,new} {book,lesson,film,game,story} ___ (interesting) than the other one.|more interesting/most interesting/interestinger/interesting|দীর্ঘ adjective-এর comparative-এ more বসে।
7|Superlative|@ is the ___ (fast) of all the {runners,swimmers,players,cyclists} in the {school,club,team,district}.|fastest/faster/fast/most fast|পুরো দলের মধ্যে সর্বোচ্চ মাত্রা বোঝাতে fastest।
7|Positive degree|@ is as ___ (kind) as the {new,young,visiting,local} {doctor,teacher,coach,artist}.|kind/kinder/kindest/more kind|as … as-এর মাঝে মূল adjective থাকে।
8|Transitive & intransitive|@ **{carried,opened,moved,lifted,checked}** the {box,bag,case,basket} after {lunch,dinner,school}.|Transitive/Intransitive/Modal/Linking|কী জিজ্ঞেস করলে সরাসরি object পাওয়া যায়।
8|Transitive & intransitive|@ **{slept,smiled,laughed,arrived,waited}** {quietly,briefly} near the {gate,river,station,library,park}.|Intransitive/Transitive/Modal/Linking|ক্রিয়ার পরে সরাসরি object নেই। স্থানবাচক অংশ object নয়।
8|Modal verbs|@ can ___ (solve) the {first,last,second,next,third} {puzzle,problem,equation,riddle}.|solve/solves/solving/solved|Modal can-এর পর verb-এর base form হয়।
9|Subject–verb agreement|Each of the {boys,girls,students,players,artists,teachers} ___ (have, simple present) a {red,blue,new,small,large} {bag,book,cap,box}.|has/have/are/were|মূল কর্তা Each একবচন। of-এর পরের বহুবচন দেখে বিভ্রান্ত হয়ো না।
9|Subject–verb agreement|The {books,keys,pens,bags,files} on the {desk,table,shelf,chair,floor} ___ (be, simple present) {new,old,dirty,clean,missing} now.|are/is/was/has|মূল কর্তা বহুবচন, নিকটবর্তী একবচনটি নয়।
9|Gerund|@ enjoys ___ (read) {short stories,poems,novels,comics,essays} after {school,lunch,dinner,class}.|reading/read/to read/reads|enjoy-এর পরে gerund লাগে।
9|Infinitive|@ decided ___ (visit) the {museum,library,park,market,zoo} next {week,month,Sunday,Friday}.|to visit/visiting/visits/visited|decide-এর পর to-infinitive ব্যবহার হয়।
10|Manner|@ explained the {rule,lesson,idea,answer,problem} ___ (clear) during the {meeting,lesson,workshop,class}.|clearly/clear/clearness/clearing|কীভাবে ব্যাখ্যা করল বোঝাতে adverb clearly লাগে।
10|Frequency & time|@ **{often,usually,rarely,sometimes,always}** reads {poems,novels,comics,essays} before {bed,lunch,dinner}.|Frequency/Place/Manner/Degree|চিহ্নিত শব্দটি কত ঘনঘন কাজটি হয় তা জানায়।
11|Position|@ kept a {bag,box,book,pen,ball} ___ the {desk,chair,table,bench} (নিচে, u দিয়ে শুরু).|under/above/through/into|নিচে অবস্থান বোঝাতে under লাগে।
11|Object pronouns|@ shared the {book,news,plan,story,idea} with ___ (I) after {lunch,school,dinner,class}.|me/I/my/mine|preposition-এর পর object form me লাগে।
12|In • on • at|@ starts {work,class,practice,training} ___ {six,seven,eight,nine,ten} o’clock.|at/in/on/from|নির্দিষ্ট ঘড়ির সময়ের আগে at।
12|In • on • at|@ has a {meeting,lesson,test,match} ___ {Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday}.|on/in/at/to|সপ্তাহের নির্দিষ্ট দিনের আগে on।
12|In • on • at|@ will travel to {Dhaka,Sylhet,Khulna,London} ___ {May,June,April,March,July}.|in/on/at/into|মাসের আগে in লাগে।
13|Since & for|@ has lived in {Dhaka,Khulna,Sylhet,London,Paris} ___ {2016,2017,2018,2019,2020,2021}.|since/for/during/among|শুরুর সময়বিন্দুর আগে since।
13|Since & for|@ has worked here ___ {two,three,four,five,six} {weeks,months,years,days}.|for/since/by/at|সময়ের দৈর্ঘ্যের আগে for।
13|Direction|@ walked ___ the {room,hall,building,shop} from outside after {lunch,dinner,school,class}. (ভেতরে প্রবেশ)|into/on/under/above|বাইরে থেকে ভেতরে গতি বোঝাতে into।
14|Verb + preposition|@ depends ___ the {coach,teacher,team,guide} for {help,support,advice,training}.|on/in/at/with|স্থির ব্যবহার depend on।
14|Adjective + preposition|@ is proud ___ the {team,school,club,group} after the {match,show,contest,festival}.|of/at/for/to|proud-এর সঙ্গে of ব্যবহৃত হয়।
14|Adjective + preposition|@ is good ___ {drawing,swimming,writing,painting,reading} according to the {teacher,coach,judge,trainer}.|at/on/of/with|দক্ষতা বোঝাতে good at।
16|Subject & object|@ invited ___ (we) to the {concert,party,meeting,workshop} last {week,month,Sunday,Friday}.|us/we/our/ours|invited-এর object হিসেবে us বসে।
16|Possessive pronouns|@ said, “This {pen,book,bag,hat,notebook} on the {table,chair,desk,shelf} is ___ (I).”|mine/my/me/I|পরে বিশেষ্য নেই, তাই স্বাধীন possessive pronoun mine।
16|Reflexive pronouns|@ said, “I made this {card,box,cake,dress,model} ___ (I) without help {yesterday,last night,last week,on Sunday}.”|myself/me/my/mine|নিজে কাজ করা বোঝাতে I-এর reflexive form myself।
17|Contrast & reason|@ went to the {park,market,school,library} ___ it was {raining,snowing,getting dark,very cold}. (যদিও)|although/because/so/or|বিপরীত পরিস্থিতি সত্ত্বেও কাজ হয়েছে, তাই although।
17|Contrast & reason|@ stayed at home ___ it was {raining,snowing,very cold,too hot} {yesterday,last night,last Sunday,last Friday}. (কারণ)|because/although/or/unless|কারণ প্রকাশ করতে because লাগে।
17|Paired conjunctions|Both @ ___ # joined the {team,club,class,group} {yesterday,last week,last month}.|and/or/but/nor|Both-এর সঙ্গে and জোড়া বাঁধে।
18|Emotion|@ shouted, “___! We won the {match,cup,contest,prize} {today,yesterday,again,this year}!” (আনন্দ)|Hurrah/Alas/Ouch/Oops|জয়ের আনন্দ প্রকাশে Hurrah।
18|Emotion|@ cried, “___! I hurt my {hand,knee,foot,arm,finger} while {running,playing,climbing,training}!” (ব্যথা)|Ouch/Hurrah/Bravo/Hello|আকস্মিক ব্যথা প্রকাশে Ouch।
18|Greetings|@ greeted # at the {gate,park,office,station,library} with “___!”|Hello/Alas/Ouch/Bravo|সম্ভাষণে Hello ব্যবহৃত হয়।
`
const NG_BN=`
1|বাক্যে কাজ শনাক্ত|@ {আজ,গতকাল,সকালে,বিকেলে,দুপুরে,সন্ধ্যায়} {বাগানে,মাঠে,ঘরে,ছাদে,স্কুলে} **খেলল**। চিহ্নিত অংশ কী জানায়?|কাজ/সময়/কর্তা/স্থান|কী করল প্রশ্নের উত্তর খেলল।
1|বাক্যে কাজ শনাক্ত|@ **{সকালে,বিকেলে,দুপুরে,সন্ধ্যায়}** {বাগানে,মাঠে,ঘরে,বাড়িতে,স্কুলে} গেল। চিহ্নিত অংশ কী জানায়?|সময়/কাজ/স্থান/কর্তা|কখন গেল প্রশ্নের উত্তর।
2|কার ও স্বর|‘{ক,খ,গ,ঘ,চ,ছ,জ,ট,ড,ত,দ,ধ,ন,প,ফ,ব,ভ,ম,য,র,ল,শ,স,হ}ি’ ও ‘{ক,গ,চ,ট,ত,ন,ব,ম,র,ল,স}ী’ — প্রথমটির কার কোনটি?|ই-কার/ঈ-কার/উ-কার/এ-কার|আগে লেখা ি হ্রস্ব ই-কার।
2|কার ও স্বর|‘{ক,খ,গ,ঘ,চ,ছ,জ,ট,ড,ত,দ,ধ,ন,প,ফ,ব,ভ,ম,য,র,ল,শ,স,হ}ু’ ও ‘{ক,গ,চ,ট,ত,ন,ব,ম,র,ল,স}ূ’ — দ্বিতীয়টির কার কোনটি?|ঊ-কার/উ-কার/ঈ-কার/এ-কার|দ্বিতীয়টিতে ূ দীর্ঘ ঊ-কার।
3|রেফ ও ফলা|@ {আজ,আবার,সকালে,ক্লাসে,খাতায়} ‘{কর্ম,ধর্ম,তর্ক,গর্ব,পর্ব,বর্ণ,অর্থ,সূর্য}’ লিখল। র্ পরের ব্যঞ্জনের আগে বসেছে। এই রূপের নাম কী?|রেফ/র-ফলা/য-ফলা/ব-ফলা|ব্যঞ্জনগুচ্ছে র্ আগে থাকলে তাকে রেফ বলে।
3|রেফ ও ফলা|@ {আজ,আবার,সকালে,ক্লাসে,খাতায়} ‘{গ্রাম,ক্রম,প্রাণ,ত্রাণ,ভ্রমণ,শ্রম}’ লিখল। প্রথম যুক্তবর্ণে র-এর রূপ কী?|র-ফলা/রেফ/য-ফলা/ব-ফলা|প্রথম ব্যঞ্জনের পর র যুক্ত হয়েছে।
4|পদ গণনা|‘@ {আজ,কাল,সকালে,বিকেলে} {বাড়িতে,স্কুলে,মাঠে,বাগানে} {এল,গেল,ফিরল}।’ কয়টি পদ?|চার/তিন/পাঁচ/দুই|কর্তা, সময়, স্থান ও ক্রিয়া পৃথক চারটি পদ।
4|পদ গণনা|‘@ {বই,গল্প,কবিতা,চিঠি,ছড়া} {পড়ল,লিখল,পড়ছে,লিখছে}।’ কয়টি পদ?|তিন/চার/দুই/এক|কর্তা, কর্ম ও ক্রিয়া তিনটি আলাদা পদ।
5|শব্দের শ্রেণি|@ {বইয়ে,খাতায়,গল্পে,কবিতায়} ‘{সূর্য,নদী,চন্দ্র,অগ্নি,হস্ত,কর্ণ}’ দেখল। উৎস অনুসারে শব্দটি কী?|তৎসম/তদ্ভব/বিদেশি/দেশি|সংস্কৃত থেকে মূল রূপে এসেছে।
5|শব্দের শ্রেণি|‘{হাত,কান,দাঁত,চাঁদ,মাথা,পা,দুধ,রাত}’ ও ‘{কলম,দরজা,স্কুল,টেবিল,জানালা}’ — শব্দ দুটির উৎস যথাক্রমে কী?|তদ্ভব ও বিদেশি/বিদেশি ও তদ্ভব/উভয়ই তৎসম/উভয়ই দেশি|প্রথমটি দীর্ঘ ধ্বনিগত পরিবর্তনে এসেছে। দ্বিতীয়টি অন্য ভাষা থেকে গৃহীত।
6|রীতি রূপান্তর|@ {গতকাল,সকালে,বিকেলে,রাতে} {বাড়িতে,স্কুলে,বাজারে,নদীর ধারে} গিয়াছিল। শেষ শব্দের চলিত রূপ কী?|গিয়েছিল/গিয়েছে/যায়/যাবে|গিয়াছিল পুরাঘটিত অতীত, তাই গিয়েছিল।
6|রীতি রূপান্তর|@ {চিঠি,গল্প,কবিতা,ছড়া} {মনোযোগ দিয়ে,আস্তে আস্তে,বসে,চুপচাপ} পড়ছে। পড়ছে-এর সাধু রূপ কী?|পড়িতেছে/পড়িল/পড়িয়াছে/পড়িবে|ঘটমান বর্তমানের ভাব অক্ষুণ্ণ রাখতে পড়িতেছে লাগে।
7|বিশেষ্যের প্রকার|@ **{ঢাকা,খুলনা,সিলেট,রাজশাহী,বরিশাল}** শহরে {আজ,গতকাল,সকালে,বিকেলে} এসেছে। চিহ্নিত নামটি কী?|সংজ্ঞাবাচক/জাতিবাচক/সমষ্টিবাচক/গুণবাচক|নির্দিষ্ট একটি শহরকে চেনায়।
7|সর্বনামের ব্যবহার|@ {ফুল,বই,ছবি,গান,গল্প} পছন্দ করে। **সে** {প্রায়ই,প্রতিদিন,মাঝেমধ্যে} এখানে আসে। সে কোন পদ?|সর্বনাম/বিশেষণ/ক্রিয়া/অনুসর্গ|আগের বাক্যের ব্যক্তির নামের পরিবর্তে সে বসেছে।
8|গুণ ও সংখ্যা|@ একটি **{নীল,লাল,সবুজ,সাদা,হলুদ}** {ব্যাগ,বই,কলম,ফুল,ছাতা} কিনল। চিহ্নিত পদটি কী?|বিশেষণ/ক্রিয়া/ক্রিয়াবিশেষণ/যোজক|এটি বিশেষ্যের রং জানায়।
8|ক্রিয়ার ধরন|@ {পথে,মাঠে,বাগানে,ছাদে} **{ধীরে,দ্রুত,সাবধানে,নিঃশব্দে}** হাঁটল। চিহ্নিত পদটি কী?|ক্রিয়াবিশেষণ/বিশেষ্য/যোজক/আবেগ|কীভাবে হাঁটল তার উত্তর।
9|ক্রিয়ার কাল|@ {এখন,এই মুহূর্তে} {চিঠি,গল্প,কবিতা,বই,ছড়া} {পড়ছে,লিখছে}। ক্রিয়ার কাল কী?|ঘটমান বর্তমান/সাধারণ অতীত/সাধারণ ভবিষ্যৎ/পুরাঘটিত বর্তমান|কাজটি এখন চলছে।
9|ক্রিয়ার কাল|@ {আগামীকাল,আগামী সপ্তাহে,আগামী মাসে} {ঢাকায়,খুলনায়,স্কুলে,বাড়িতে} {যাবে,ফিরবে}। ক্রিয়ার কাল কী?|সাধারণ ভবিষ্যৎ/সাধারণ অতীত/ঘটমান বর্তমান/পুরাঘটিত বর্তমান|ক্রিয়ার বে অংশ ভবিষ্যৎ নির্দেশ করছে।
9|সমাপিকা ও অসমাপিকা|@ {বই,চিঠি,গল্প,কবিতা} **পড়ে** {হাসল,কাঁদল,ঘুমাল,চলে গেল}। চিহ্নিত ক্রিয়া কী?|অসমাপিকা/সমাপিকা/বিশেষ্য/অনুসর্গ|পড়ে অংশটি এখানে পরবর্তী ক্রিয়ার ওপর নির্ভর করছে।
10|সম্পর্ক ও সংযোগ|@ **ও** # {সকালে,বিকেলে,আজ,গতকাল} {বই পড়ল,গান গাইল,খেলল}। ও কোন পদ?|যোজক/অনুসর্গ/বিশেষ্য/আবেগ|দুই ব্যক্তির নাম যুক্ত করেছে।
10|সম্পর্ক ও সংযোগ|@ আমার **জন্য** একটি {বই,কলম,ফুল,উপহার} {কিনল,আনল,রাখল,খুঁজল}। জন্য কোন পদ?|অনুসর্গ/যোজক/আবেগ/ক্রিয়া|সর্বনামের পরে বসে সম্পর্ক গঠন করেছে।
11|বচন ও পুরুষ|@ বলল, “**আমরা** {আজ,কাল,বিকেলে,রাতে} {খেলব,পড়ব,যাব,ফিরব}।” চিহ্নিত রূপটি কী?|উত্তম পুরুষ বহুবচন/মধ্যম পুরুষ একবচন/নাম পুরুষ বহুবচন/উত্তম পুরুষ একবচন|বক্তা নিজেকে অন্যদের সঙ্গে যুক্ত করেছেন।
11|বচন ও পুরুষ|@ বলল, “**তুমি** {কাল,সকালে,আজ,বিকেলে} {এসো,ফিরো,পড়ো,লিখো}।” চিহ্নিত রূপটি কী?|মধ্যম পুরুষ একবচন/উত্তম পুরুষ একবচন/নাম পুরুষ বহুবচন/মধ্যম পুরুষ বহুবচন|বক্তা সরাসরি একজন শ্রোতাকে সম্বোধন করছে।
12|কারক নির্ণয়|@ **{কলম,পেনসিল,চক,তুলি} দিয়ে** {ছবি আঁকে,নাম লেখে,দাগ দেয়,বৃত্ত আঁকে}। চিহ্নিত অংশ কোন কারক?|করণ/কর্ম/অধিকরণ/অপাদান|যে উপকরণ দিয়ে কাজ হয় সেটি করণ।
12|কারক নির্ণয়|@ **{ঘরে,স্কুলে,বারান্দায়,বাগানে,ছাদে}** {বই পড়ে,গান গায়,বসে আছে,গল্প করে}। চিহ্নিত অংশ কোন কারক?|অধিকরণ/করণ/অপাদান/কর্ম|কোথায় কাজটি হচ্ছে তা জানাচ্ছে।
13|উপসর্গ শনাক্ত|‘{সুনাম,সুকাজ,সুপথ,সুখবর,সুশিক্ষা}’ এবং ‘{অসৎ,অসুখ,অশান্তি,অমিল,অজানা,অন্যায়,অসাধু,অশুদ্ধ}’ শব্দের উপসর্গ দুটি কী?|সু ও অ/অ ও সু/স ও আ/সু ও আ|প্রথমটিতে ভালো অর্থে সু এবং দ্বিতীয়টিতে অস্বীকৃতি বা অভাব বোঝাতে অ আছে।
14|কৃৎ ও তদ্ধিত|‘{বন্ধুত্ব,মানবতা,সরলতা,মধুরতা,মহত্ত্ব,দেবত্ব}’ এবং ‘{লেখক,পাঠক,চলন্ত,পড়ুয়া,গায়ক}’ শব্দে প্রত্যয় যথাক্রমে কী?|তদ্ধিত ও কৃৎ/কৃৎ ও তদ্ধিত/দুটিই কৃৎ/দুটিই তদ্ধিত|প্রথমটির প্রকৃতি শব্দ, দ্বিতীয়টির প্রকৃতি ধাতু।
15|স্বরের মিলন|‘{মহেন্দ্র,নরেন্দ্র,দেবেন্দ্র,রাজেন্দ্র,গজেন্দ্র}’ ও ‘{মহোৎসব,পরোপকার,সূর্যোদয়,জলোচ্ছ্বাস,হিতোপদেশ}’ শব্দের সন্ধিস্থলে যথাক্রমে কোন স্বর?|এ ও ও/ও ও এ/আ ও ই/ঈ ও আ|প্রথম দলে অ বা আ এবং ই মিলে এ। দ্বিতীয় দলে অ বা আ এবং উ মিলে ও।
16|সন্ধির ধরন|‘{সজ্জন,উচ্চারণ,উচ্ছেদ,সচ্চরিত্র,জগন্নাথ}’ ও ‘{মনোযোগ,মনোবল,নির্দোষ,নির্দয়,নিশ্চল}’ — সন্ধির ধরন যথাক্রমে কী?|ব্যঞ্জন ও বিসর্গ/বিসর্গ ও ব্যঞ্জন/দুটিই স্বর/দুটিই বিসর্গ|প্রথম দলে ব্যঞ্জনের পরিবর্তন। দ্বিতীয় দলে বিচ্ছেদে বিসর্গ ফিরে আসে।
17|সমাসের তুলনা|‘{মা-বাবা,দিনরাত,ভাইবোন,হাসিকান্না,সুখদুঃখ}’ ও ‘{নীলপদ্ম,মহাপুরুষ,মহারাজ,লালগোলাপ,শ্বেতপদ্ম}’ কোন সমাস?|দ্বন্দ্ব ও কর্মধারয়/কর্মধারয় ও দ্বন্দ্ব/দুটিই দ্বন্দ্ব/দুটিই তৎপুরুষ|প্রথমটিতে দুটি পদ সমান প্রধান। দ্বিতীয়টিতে প্রথম অংশ পরপদের গুণ বোঝায়।
18|ব্যাসবাক্য বিচার|‘{রাজপুত্র,রাজসভা,পথভ্রষ্ট,দুঃখকাতর,স্বর্গপ্রাপ্ত}’ ও ‘{যথাশক্তি,যথাসাধ্য,যথারীতি,যথাসময়,যথাবিধি}’ কোন সমাস?|তৎপুরুষ ও অব্যয়ীভাব/দ্বন্দ্ব ও তৎপুরুষ/দুটিই দ্বিগু/কর্মধারয় ও দ্বন্দ্ব|প্রথম শব্দে সম্পর্কচিহ্ন লোপ পায়। দ্বিতীয়টিতে যথা অর্থ অনুসারে।
19|উদ্দেশ্য ও বিধেয়|‘আমাদের {ছোট ভাই,বড় বোন,নতুন শিক্ষক,বন্ধু} **{মাঠে,ঘরে,বাগানে,বারান্দায়,ছাদে} {বসে আছে,বই পড়ছে,গান গাইছে}**।’ স্থান ও ক্রিয়া নিয়ে শেষ অংশটি কী?|বিধেয়/মূল উদ্দেশ্য/সম্বোধন/বিভক্তি|উদ্দেশ্য সম্পর্কে কী বলা হচ্ছে সেই পুরো অংশ বিধেয়।
20|বাক্যের শ্রেণি|@ {বই পড়ে,কাজ সেরে,খেলা শেষে,ভাত খেয়ে} {ঘুমাল,বাড়ি ফিরল,বের হলো,বসল}। গঠন অনুসারে বাক্যটি কী?|সরল/জটিল/যৌগিক/অসম্পূর্ণ|একটিই সমাপিকা ক্রিয়া।
20|বাক্যের শ্রেণি|যদি @ {আসে,ফেরে,ডাকে,খেলে} তবে # {আসবে,যাবে,খেলবে,হাসবে}। গঠন অনুসারে বাক্যটি কী?|জটিল/যৌগিক/সরল/অসম্পূর্ণ|শর্তবাচক খণ্ডটি প্রধান খণ্ডের ওপর নির্ভরশীল।
21|বাচ্য নির্ণয়|@ {সকালে,বিকেলে,গতকাল,আজ} {গল্পটি লিখল,ছবিটি আঁকল,কাজটি করল,কবিতাটি পড়ল}। কোন বাচ্য?|কর্তৃবাচ্য/কর্মবাচ্য/ভাববাচ্য/কর্মকর্তৃবাচ্য|কর্তার কাজ সরাসরি প্রকাশিত হয়েছে।
21|বাচ্য নির্ণয়|@র দ্বারা {আজ,গতকাল,সকালে,রাতে} {চিঠিটি লেখা,বইটি পড়া,কাজটি করা,ছবিটি আঁকা} হলো। কোন বাচ্য?|কর্মবাচ্য/কর্তৃবাচ্য/ভাববাচ্য/কর্মকর্তৃবাচ্য|কর্ম প্রধান, কর্তার সঙ্গে দ্বারা যুক্ত।
22|কি না কী|@ জানতে চাইল, “তুমি ___ {আজ,কাল,সকালে,বিকেলে} {আসবে,যাবে,ফিরবে,খেলবে}?” হ্যাঁ বা না জানতে কোনটি বসবে?|কি/কী/কেন/কবে|সম্মতি বা অস্বীকৃতি চাওয়ায় কি হবে।
22|কি না কী|@ জিজ্ঞেস করল, “তুমি {আজ,কাল,সকালে,বিকেলে} ___ {কিনবে,খাবে,আনবে,পড়বে}?” বস্তুর পরিচয় চায়।|কী/কি/কখন/কেন|কী এখানে বস্তুর পরিচয় জানতে ব্যবহৃত সর্বনাম।
23|শুদ্ধ ক্রিয়া|@ বলল, “আপনি {আজ,প্রতিদিন,সকালে,বিকেলে} {বই,গল্প,কবিতা,পত্রিকা} ___।” (পড়া, সাধারণ বর্তমান)|পড়েন/পড়ে/পড়ো/পড়িস|সম্মানসূচক আপনি-এর সঙ্গে পড়েন।
24|উক্তি ও বিরাম|@ বলল, “আমি {কাল,আজ,বিকেলে,সকালে} {আসব,পড়ব,খেলব,লিখব}।” কোন উক্তি?|প্রত্যক্ষ/পরোক্ষ/প্রশ্নবোধক/সম্বোধন|বক্তার কথা সরাসরি উদ্ধৃত হয়েছে।
24|উক্তি ও বিরাম|@ বলল যে সে {কাল,আজ,বিকেলে,সকালে} {আসবে,পড়বে,খেলবে,লিখবে}। কোন উক্তি?|পরোক্ষ/প্রত্যক্ষ/প্রশ্নবোধক/সম্বোধন|যে দিয়ে বক্তার বক্তব্য অন্যের ভাষায় প্রকাশিত।
25|সমার্থক শব্দ|‘{রবি,দিনকর,দিবাকর,ভানু,আদিত্য}’ ও ‘{ইন্দু,শশী,সুধাকর,চন্দ্র,নিশাকর}’ কোন দুটির প্রতিশব্দ?|সূর্য ও চাঁদ/চাঁদ ও সূর্য/আকাশ ও জল/সূর্য ও পৃথিবী|প্রথমটি দিনের আলোর উৎস, দ্বিতীয়টি চাঁদের নাম।
26|বাগধারার প্রয়োগ|@ বলল, “এই {বইটিই,জমিটিই,ঘড়িটিই,আংটিটিই} আমার **সবেধন নীলমণি**।” অর্থ কী?|একমাত্র সম্বল/মিথ্যা আশা/গোপন কথা/বড় ভুল|বস্তুটি বক্তার একমাত্র মূল্যবান সম্পদ।
26|বাগধারার প্রয়োগ|@ {পড়াশোনা,কাজ,পরীক্ষা,খেলা} নিয়ে #র কাজে **নাক গলায়**। অর্থ কী?|অনধিকারচর্চা/নীরব থাকা/পালিয়ে যাওয়া/সহযোগিতা|অন্যের বিষয়ে অযথা হস্তক্ষেপ বোঝায়।
27|এক কথায় প্রকাশ|@ {সভায়,ক্লাসে,বাড়িতে,বন্ধুদের মাঝে} সব সময় {অল্প,কম,পরিমিত} কথা বলে। এক কথায় @ কেমন?|মিতভাষী/বাচাল/নিরক্ষর/অকৃতজ্ঞ|মিত অর্থ পরিমিত।
27|এক কথায় প্রকাশ|@ {স্কুলে,গ্রামে,পাড়ায়,সমাজে} সব সময় {অন্যের,মানুষের,সবার} উপকার করে। এক কথায় কী বলা যায়?|পরোপকারী/কৃপণ/অকৃতজ্ঞ/মিতভাষী|পর মানে অন্য এবং উপকারী অর্থ উপকার করে যে।
28|প্রসঙ্গভিত্তিক অর্থ|@ read about the capital of {France,Bangladesh,India,Japan,Nepal,Italy,Canada} in a {book,report,magazine,guide}. এখানে capital অর্থ কী?|রাজধানী/মূলধন/সংবিধান/সংসদ|দেশের প্রধান প্রশাসনিক শহর বোঝায়।
28|প্রসঙ্গভিত্তিক অর্থ|@ needs capital to start a {shop,business,farm,factory} in {Dhaka,Khulna,Sylhet,Rajshahi}. এখানে capital অর্থ কী?|মূলধন/রাজধানী/সংসদ/শিক্ষা|ব্যবসা শুরু করার অর্থসম্পদ বোঝায়।
`
