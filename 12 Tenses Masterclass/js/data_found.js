/* Foundation lessons (PDF chapters 1-10), comparison, cheat-sheet, exercises, Sentence Lab banks, helper KB */
(function(G){
const E=G.TM_ENGINE,V=E.V;
const L={};
const tbl=(head,rows,cls)=>`<div class="tbl-wrap"><table class="tbl ${cls||''}"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ex=(en,bn)=>`<div class="exrow"><span class="en">${en}</span><span class="bn">${bn||''}</span></div>`;
const note=(t,k)=>`<div class="note ${k||''}">${t}</div>`;
const mist=(w,r,why)=>`<div class="mistrow"><div><span class="tag bad">✗</span> ${w}</div><div><span class="tag good">✓</span> ${r}</div><div class="why">${why}</div></div>`;
L.what={n:1,title:'What is Tense? Why are there 12 tenses?',bn:'Tense কী? ১২টি Tense কেন?',html:`
<h3>Tense কী?</h3><p>Tense শব্দের অর্থ “কাল”। কোনো কাজ <b>কখন</b> ঘটে এবং <b>কীভাবে</b> ঘটে—তা Verb-এর রূপ বদলে বোঝানোই Tense-এর কাজ।</p>
${note('<b>Tense = সময় (Time) × ধরন (Type)</b><br>৩টি সময় × ৪টি ধরন = <b>১২টি Tense</b>।')}
<h3>ধাপ ১ — সময় বেছে নাও</h3>${tbl(['Time','বাংলা','উদাহরণ'],[['Present','বর্তমান','I eat rice.'],['Past','অতীত','I ate rice.'],['Future','ভবিষ্যৎ','I will eat rice.']])}
<h3>ধাপ ২ — কাজের ধরন বেছে নাও (বর্তমান সময়ে)</h3>${tbl(['Type','বাংলা','উদাহরণ','অর্থ'],[['Simple','সাধারণ (অভ্যাস/সত্য)','I eat rice.','আমি ভাত খাই।'],['Continuous','চলমান','I am eating rice.','আমি ভাত খাচ্ছি।'],['Perfect','সম্পন্ন (ফল আছে)','I have eaten rice.','আমি ভাত খেয়েছি।'],['Perfect Continuous','সময়কাল ধরে চলছে','I have been eating rice for 20 minutes.','আমি ২০ মিনিট ধরে ভাত খাচ্ছি।']])}
<h3>১২ Tense-এর সারণি</h3>${tbl(['','Simple','Continuous','Perfect','Perfect Continuous'],[['<b>Present</b>','Simple Present','Present Continuous','Present Perfect','Present Perfect Continuous'],['<b>Past</b>','Simple Past','Past Continuous','Past Perfect','Past Perfect Continuous'],['<b>Future</b>','Simple Future','Future Continuous','Future Perfect','Future Perfect Continuous']])}
${note('মনে রাখো: প্রতিটি Tense-এর নাম = (সময়) + (কাজের ধরন)। যেমন Past Perfect = অতীত সময় + সম্পন্ন ধরন।','tip')}`};
L.sov={n:2,title:'Sentence Structure: Subject, Verb, Object',bn:'বাক্যের গঠন: Subject, Verb, Object',html:`
<p>ইংরেজি বাক্যের মূল কাঠামো: <b>Subject + Verb + Object</b></p>${tbl(['অংশ','বাংলা','কাজ','উদাহরণ'],[['Subject (S)','কর্তা','যে কাজটি করে','<u>Rahim</u> eats rice.'],['Verb (V)','ক্রিয়া','কাজটি কী','Rahim <u>eats</u> rice.'],['Object (O)','কর্ম','কাজের ফল যার ওপর পড়ে','Rahim eats <u>rice</u>.']])}
${note('ইংরেজিতে ক্রম: <b>S + V + O</b>। বাংলায় ক্রম: কর্তা + কর্ম + ক্রিয়া (রহিম ভাত খায়)। তাই অনুবাদের সময় Verb-কে Object-এর <b>আগে</b> বসাতে হয়।','warn')}
<h3>Person ও Number</h3><p>Verb ও Helping Verb ঠিক করতে Subject কোন Person ও Number-এর তা বুঝতে হয়।</p>${tbl(['Subject','Person','Number'],[['I','১ম পুরুষ (1st)','একবচন'],['You / We / They (boys, Rahim and Karim, the students)','২য় / ১ম / ৩য় পুরুষ','বহুবচন'],['He / She / It (Rahim, my mother, a dog, water, the book)','৩য় পুরুষ','একবচন']])}
<h3>Subject চেনার কৌশল</h3><p>Noun-এর বদলে কোন Pronoun বসবে ভাবো: Rahim → He | Rahim and Karim → They | The book → It | The books → They | Milk → It।</p>
<h3>বাক্যের চার রূপ</h3>${tbl(['ধরন','বাংলা','উদাহরণ'],[['Affirmative','হ্যাঁ-বোধক','She plays football.'],['Negative','না-বোধক','She does not play football.'],['Interrogative','প্রশ্নবোধক','Does she play football?'],['Negative-Interrogative','না-বোধক প্রশ্ন','Doesn\'t she play football?']])}`};
L.verbforms={n:3,title:'Five Forms of Verbs',bn:'Verb-এর পাঁচটি রূপ',html:`
<p>প্রতিটি Tense আলাদা Verb-রূপ চায়। এই ৫টি রূপ চিনলে অর্ধেক কাজ শেষ।</p>
${tbl(['রূপ','নাম','কোথায় লাগে','উদাহরণ (go)'],[['V1','Base form (মূল রূপ)','Simple Present, Simple Future, do/does/did-এর পরে','go'],['V1 + s/es','Third-person singular','Simple Present (He/She/It)','goes'],['V2','Past form','Simple Past','went'],['V3','Past Participle','সব Perfect Tense (have/has/had/will have-এর পরে)','gone'],['V-ing','Present Participle','সব Continuous ও Perfect Continuous','going']])}
<h3>Regular vs Irregular</h3><p><b>Regular</b>: V2 ও V3 একই এবং V1-এর সঙ্গে -ed যোগ করে হয় (play → played → played)।<br><b>Irregular</b>: V2/V3 আলাদা বা অনিয়মিত—মুখস্থ করতে হয় (go → went → gone)।</p>
<h3>নিয়ম ১: V1 + s / es (He/She/It, Simple Present)</h3>${tbl(['Verb-এর শেষ','যা হবে','উদাহরণ'],[['সাধারণ','+ s','play → plays, eat → eats, write → writes'],['s, x, ch, sh, o, z','+ es','pass → passes, fix → fixes, watch → watches, wash → washes, go → goes, do → does'],['Consonant + y','y → ies','study → studies, cry → cries, try → tries'],['Vowel + y','+ s','play → plays, buy → buys, enjoy → enjoys']])}
<h3>নিয়ম ২: V1 + ing</h3>${tbl(['Verb-এর শেষ','নিয়ম','উদাহরণ'],[['সাধারণ','+ ing','play → playing, eat → eating'],['শেষে silent e','e তুলে + ing','make → making, write → writing, come → coming'],['এক syllable: Consonant + Vowel + Consonant','শেষ অক্ষর দ্বিগুণ + ing','run → running, sit → sitting, stop → stopping'],['ie','ie → y + ing','lie → lying, die → dying']])}
<h3>নিয়ম ৩: V1 + ed (Regular Verb-এর V2 ও V3)</h3>${tbl(['Verb-এর শেষ','নিয়ম','উদাহরণ'],[['সাধারণ','+ ed','walk → walked, work → worked'],['শেষে e','+ d','love → loved, like → liked'],['Consonant + y','y → ied','study → studied, cry → cried'],['Vowel + y','+ ed','play → played, enjoy → enjoyed'],['এক syllable (C+V+C)','শেষ অক্ষর দ্বিগুণ + ed','stop → stopped, plan → planned']])}
<h3>Regular Verb তালিকা</h3><div id="verb-table-regular" class="verb-table" data-kind="regular"></div>
<h3>Irregular Verb তালিকা</h3><div id="verb-table-irregular" class="verb-table" data-kind="irregular"></div>
<p class="muted">Present Perfect Tense-এ ব্যবহৃত V3 নির্ভুলভাবে জানা জরুরি। “Verb Forms Practice” সেকশনে অনুশীলন করো।</p>`};
L.helping={n:4,title:'Helping Verb: The Engine of Tense',bn:'Helping Verb: Tense-এর ইঞ্জিন',html:`
<p>যে Verb নিজে মূল কাজ বোঝায় না কিন্তু Main Verb-কে সাহায্য করে Tense, Negative ও Question বানায়, তাকে <b>Helping Verb</b> বলে।</p>
${tbl(['পরিবার','সদস্য','কী বোঝায়'],[['<b>BE</b>','am, is, are, was, were, be, been, being','Continuous Tense (“চলমান”)'],['<b>HAVE</b>','have, has, had','Perfect Tense (“সম্পন্ন”)'],['<b>DO</b>','do, does, did','Simple Present ও Simple Past-এর Negative ও Question'],['<b>WILL / SHALL</b>','will, shall','Future Tense (“ভবিষ্যৎ”)']])}
<h3>তিনটি জাদুকরী সূত্র</h3>${note('Continuous = <b>be + V-ing</b><br>Perfect = <b>have + V3</b><br>Perfect Continuous = <b>have + been + V-ing</b><br>Future = শুরুতে <b>will</b> বসাও')}
<h3>Subject অনুযায়ী Helping Verb</h3>${tbl(['Subject','Be (Present)','Be (Past)','Have/Has/Had','Do/Does/Did'],[['I','am','was','have / had','do / did'],['You','are','were','have / had','do / did'],['We / They / বহুবচন','are','were','have / had','do / did'],['He / She / It / একবচন','is','was','has / had','does / did']])}
${note('মনে রাখো: Present-এ He/She/It-এর সঙ্গে <b>is, has, does</b>। Past-এ কেবল <b>was/were</b> আলাদা; had ও did সবার জন্য এক।','tip')}`};
L.be={n:5,title:'Be Verb: am, is, are, was, were',bn:'Be Verb: am, is, are, was, were',html:`
<p>Be verb-এর অর্থ “হওয়া / থাকা”। এটি দুভাবে কাজ করে।</p>
<h3>১. Main Verb হিসেবে (অবস্থা বোঝাতে)</h3>${ex('I am a student.','আমি একজন ছাত্র।')}${ex('She is my sister.','সে আমার বোন।')}${ex('They are in the classroom.','তারা শ্রেণিকক্ষে আছে।')}${ex('He was ill yesterday.','সে গতকাল অসুস্থ ছিল।')}${ex('We were at home.','আমরা বাড়িতে ছিলাম।')}
<p>Be verb নিজেই Main Verb হলে do/does/did লাগে না: Negative = be + <b>not</b> (She is not a doctor), Question = be আগে বসে (Is she a doctor?)।</p>
<h3>২. Helping Verb হিসেবে (V-ing-এর সঙ্গে)</h3>${ex('I am writing.','আমি লিখছি।')}${ex('She is reading.','সে পড়ছে।')}${ex('They were playing.','তারা খেলছিল।')}
<h3>Subject অনুযায়ী Be verb</h3>${tbl(['Subject','Present','Past'],[['I','am','was'],['He / She / It / Rahim / the cat','is','was'],['You / We / They / the boys','are','were']])}
<h3>সাধারণ ভুল</h3>${mist('I is a student.','I am a student.','I-এর সঙ্গে সবসময় am।')}${mist('They was late.','They were late.','They বহুবচন, Past-এ were।')}${mist('You was right.','You were right.','একবচন হলেও you-এর সঙ্গে were।')}`};
L.have={n:6,title:'Have, Has, Had — Complete Explanation',bn:'Have, Has, Had — সম্পূর্ণ ব্যাখ্যা',html:`
<p>have/has/had-এর অর্থ “আছে / থাকা”। এটি দুভাবে ব্যবহার হয়: <b>Main Verb</b> (অধিকার বোঝাতে) ও <b>Helping Verb</b> (Perfect Tense বানাতে)।</p>
${tbl(['','Present','Past','Future'],[['I / You / We / They','have','had','will have'],['He / She / It / একবচন','has','had','will have']])}
<h3>ব্যবহার ১: Main Verb (আছে / পরিবার / অধিকার)</h3>${ex('I have a bicycle.','আমার একটি সাইকেল আছে।')}${ex('She has two brothers.','তার দুজন ভাই আছে।')}${ex('He has a fever.','তার জ্বর হয়েছে।')}${ex('We had a big house in the village.','গ্রামে আমাদের একটি বড় বাড়ি ছিল।')}
<p>এই অর্থে Negative/Question-এ do/does/did লাগে এবং have আবার V1 থাকে: I do not have a car. | Does she have a pen? (Does she <b>has</b> ✗)</p>
<h3>ব্যবহার ২: Helping Verb (have/has/had + V3)</h3>${ex('I have eaten rice.','আমি ভাত খেয়েছি। (Present Perfect)')}${ex('The train had left before we came.','আমরা আসার আগেই ট্রেন ছেড়ে গিয়েছিল। (Past Perfect)')}${ex('I will have finished by 5 pm.','আমি ৫টার মধ্যে শেষ করে ফেলব। (Future Perfect)')}
${note('<b>চেনার উপায়:</b> have/has/had-এর পরে Noun (a car, time) থাকলে → Main Verb। have/has/had-এর পরে V3 (eaten, gone) থাকলে → Helping Verb।')}
<h3>ব্যবহার ৩: have to / has to / had to (বাধ্যবাধকতা)</h3>${ex('I have to go now.','আমাকে এখন যেতে হবে।')}${ex('She has to wake up early.','তাকে ভোরে উঠতে হয়।')}${ex('We had to wait for an hour.','আমাদের এক ঘণ্টা অপেক্ষা করতে হয়েছিল।')}
<h3>ব্যবহার ৪: Action Verb (খাওয়া / নেওয়া)</h3>${ex('We have breakfast at 8.','আমরা ৮টায় সকালের নাস্তা করি।')}${ex('She is having lunch now.','সে এখন দুপুরের খাবার খাচ্ছে।')}${ex('I had a bath.','আমি গোসল করেছিলাম।')}
<h3>Negative Short Forms</h3>${tbl(['Full','Short','উদাহরণ'],[['have not','haven\'t','I haven\'t eaten.'],['has not','hasn\'t','She hasn\'t come.'],['had not','hadn\'t','They hadn\'t left.']])}
<h3>সাধারণ ভুল</h3>${mist('He have a car.','He has a car.','He-এর সঙ্গে has।')}${mist('Does she has a pen?','Does she have a pen?','does-এর পরে V1।')}${mist('She has went home.','She has gone home.','has-এর পরে V3।')}${mist('I had saw him.','I had seen him.','had-এর পরে V3।')}`};
L.do={n:7,title:'Do, Does, Did',bn:'Do, Does, Did',html:`
<p>Simple Present ও Simple Past-এর Verb-এর সঙ্গে সরাসরি not বসানো যায় না, প্রশ্নও করা যায় না। তখন do/does/did সাহায্য করে।</p>
${tbl(['Helper','কার সঙ্গে','কোন Tense'],[['do','I, you, we, they, বহুবচন','Simple Present'],['does','he, she, it, একবচন','Simple Present'],['did','সবার সঙ্গে','Simple Past']])}
${note('<b>সোনালি নিয়ম:</b> do/does/did-এর পরে Main Verb সবসময় <b>V1</b> (s, ed, ing কিছুই যোগ হবে না)।','warn')}
${ex('She does not play.','সে খেলে না।')}${ex('Did you go?','তুমি কি গিয়েছিলে?')}${ex('They do not like tea.','তারা চা পছন্দ করে না।')}${ex('Does she like tea?','সে কি চা পছন্দ করে?')}${ex('I did not go to school.','আমি স্কুলে যাইনি।')}
<h3>কখন do/does/did লাগে না?</h3><p>১) Be verb (am/is/are/was/were) থাকলে: She is not here. (She does not is ✗)<br>২) Continuous, Perfect ও Future Tense-এ: সেখানে নিজেদের Helping Verb (is, has, will) থাকে।</p>`};
L.forms={n:8,title:'Affirmative, Negative, Interrogative, Negative-Interrogative',bn:'বাক্যের চার রূপ: ইতিবাচক, নেতিবাচক, প্রশ্ন, না-প্রশ্ন',html:`
<h3>নিয়ম ১ — Negative বানানো</h3><p>Helping Verb-এর <b>পরে not</b> বসাও। Helping Verb না থাকলে (Simple Present/Past) আগে do/does/did আনো।</p>${ex('She is reading → She is not reading.','সে পড়ছে → সে পড়ছে না।')}${ex('They have gone → They have not gone.','তারা চলে গেছে → তারা চলে যায়নি।')}${ex('He plays → He does not play.','সে খেলে → সে খেলে না।')}
<h3>নিয়ম ২ — Question বানানো</h3><p><b>প্রথম</b> Helping Verb-কে Subject-এর <b>আগে</b> আনো। না থাকলে Do/Does/Did দিয়ে শুরু।</p>${ex('She is reading → Is she reading?','')}${ex('They will go → Will they go?','')}${ex('They have been waiting → Have they been waiting?','')}${ex('He plays → Does he play?','')}
${note('একাধিক Helping Verb থাকলে (will have been) কেবল <b>প্রথমটি</b> Subject-এর আগে যায়; not প্রথমটির ঠিক পরে বসে।<br>She will have been working → <b>Will</b> she have been working? | She <b>will not</b> have been working.')}
${tbl(['','Negative','Question'],[['She will have been working.','She will not have been working.','Will she have been working?'],['They had been waiting.','They had not been waiting.','Had they been waiting?']])}
<h3>WH-Question</h3><p><b>WH-word + Helping Verb + Subject + Verb …?</b></p>${tbl(['WH','বাংলা','উদাহরণ'],[['What','কী','What do you eat?'],['Where','কোথায়','Where is he going?'],['When','কখন','When did you come?'],['Why','কেন','Why has she left?'],['How long','কতক্ষণ','How long have you been waiting?'],['Who','কে','Who will help us?'],['How','কীভাবে','How do you go to school?']])}
<h3>Negative Short Forms</h3>${tbl(['Full','Short','Full','Short'],[['do not','don\'t','have not','haven\'t'],['does not','doesn\'t','has not','hasn\'t'],['did not','didn\'t','had not','hadn\'t'],['is not','isn\'t','will not','won\'t'],['are not','aren\'t','shall not','shan\'t'],['was not','wasn\'t','were not','weren\'t']])}`};
L.master={n:9,title:'Master Map: All 12 Tense Formulas',bn:'মাস্টার ম্যাপ: ১২ Tense-এর সূত্র',html:`
<p>এই একটি টেবিল বুঝলে ১২ Tense-এর কাঠামো তোমার হাতের মুঠোয়।</p>
<div id="master-map"></div>
<h3>সূত্র আবিষ্কারের জাদু</h3>${note('<b>ধাপ ১:</b> Continuous = be + V-ing (be বদলায়: am/is/are → was/were → will be)<br><b>ধাপ ২:</b> Perfect = have + V3 (have বদলায়: have/has → had → will have)<br><b>ধাপ ৩:</b> Perfect Continuous = Perfect + Continuous = have + <b>been</b> + V-ing')}
<p><b>been কেন?</b> Perfect-এ “have + V3”। এখানে be-এর V3 হলো <b>been</b>। সেই be-কে Continuous-এ “be + V-ing” ধরলে হয় <b>have + been + V-ing</b>। Future-এ শুধু শুরুতে <b>will</b> বসে।</p>
<h3>একটি Verb (read), ১২ Tense</h3><div id="read-12"></div>
${note('<b>Tense Wheel:</b> সময় (Present/Past/Future) আর কাজের ধরন (Simple/Continuous/Perfect/Perfect Continuous)—দুটি বেছে নিলেই ১২ Tense-এর যেকোনোটি পাবে।','tip')}`};
L.translate={n:10,title:'Five Steps to Translate Bangla into English',bn:'বাংলা বাক্য ইংরেজিতে অনুবাদের ৫ ধাপ',html:`
<p>প্রতিটি বাংলা বাক্য এই ৫ ধাপে ইংরেজি করো।</p>
${tbl(['ধাপ','কী করবে','কীভাবে'],[['১','Verb খুঁজে বের করো','বাক্যের শেষে কোন কাজ? (খাই, খাচ্ছি, খেয়েছি …)'],['২','Tense ঠিক করো','সময় (এখন/আগে/পরে) + কাজের ধরন (সাধারণ/চলমান/সম্পন্ন/সময়কাল)'],['৩','Subject দেখো','I? You/We/They? He/She/It?'],['৪','Formula বসাও','Helping Verb + Verb-এর সঠিক রূপ (V1/V2/V3/V-ing)'],['৫','Object ও বাকি অংশ','S + V + O ক্রমে সাজাও']])}
<h3>বাংলা বাক্য চেনার ছক</h3>${tbl(['বাংলা শেষে','সম্ভাব্য Tense'],[['…ই, …ে, …য়, (অভ্যাস)','Simple Present'],['…ছি, …ছ, …ছে (এখন)','Present Continuous'],['…য়েছি, …য়েছে (শেষ হয়েছে)','Present Perfect'],['…ছি/ছে + “ধরে / থেকে”','Present Perfect Continuous'],['…লাম, …ল (গতকাল / আগে)','Simple Past'],['…ছিলাম / …ছিল (চলছিল)','Past Continuous'],['…য়েছিলাম (আগেই শেষ)','Past Perfect'],['…ছিলাম + “ধরে”','Past Perfect Continuous'],['…ব, …বে (আগামীকাল)','Simple Future'],['…তে থাকব (নির্দিষ্ট সময়ে)','Future Continuous'],['…য়ে ফেলব / …য়ে যাব (…এর মধ্যে)','Future Perfect'],['…য়ে যাবে (+ কতদিন ধরে)','Future Perfect Continuous']])}
<h3>তিনটি পূর্ণ উদাহরণ</h3>
<div class="worked"><b>উদাহরণ ১: “রহিম প্রতিদিন স্কুলে যায়।”</b><br>ধাপ ১: Verb = যায় (go) → ধাপ ২: অভ্যাস → Simple Present → ধাপ ৩: Rahim = He (একবচন) → ধাপ ৪: S + V1(s/es) + O → ধাপ ৫: <b>Rahim goes to school every day.</b></div>
<div class="worked"><b>উদাহরণ ২: “আমি তুমি আসার আগেই খেয়েছিলাম।”</b><br>ধাপ ১–২: দুই অতীত ঘটনা; আগের কাজ = Past Perfect (had + V3) → ধাপ ৩: I → ধাপ ৪: had eaten → ধাপ ৫: <b>I had eaten before you came.</b> (came = Simple Past)</div>
<div class="worked"><b>উদাহরণ ৩: “আগামী মাসে এখানে আমার পাঁচ বছর বাস করা হয়ে যাবে।”</b><br>“…হয়ে যাবে” + সময়কাল + ভবিষ্যৎ সময়সীমা → Future Perfect Continuous → will have been + V-ing → <b>By next month, I will have been living here for five years.</b></div>
<h3>অতীতের অভ্যাস</h3><p>“আমি প্রতিদিন ক্রিকেট খেলতাম”-এ <b>used to + V1</b> ব্যবহার করা যায়: I used to play cricket every day.</p>`};
L.comparison={n:23,title:'Tense Comparison: Which Tense Should I Use?',bn:'Tense তুলনা: কখন কোনটি?',html:`
<p>দুটি Tense দেখতে কাছাকাছি হলেও অর্থ আলাদা। প্রতিটি জোড়ায় দুটি প্রশ্ন করো: ১) সময় কী? ২) কাজের অবস্থা কী (অভ্যাস / চলমান / শেষ / সময়কাল)?</p>
<h3>১. Simple Present ↔ Present Continuous</h3>${tbl(['','Simple Present','Present Continuous'],[['কী বোঝায়','অভ্যাস, সত্য','এখন চলছে'],['সূত্র','V1 (s/es)','am/is/are + V-ing'],['উদাহরণ','I drink tea every day. (আমি প্রতিদিন চা খাই।)','I am drinking tea now. (আমি এখন চা খাচ্ছি।)']])}
<h3>২. Present Perfect ↔ Simple Past</h3>${tbl(['','Present Perfect','Simple Past'],[['সময়','নির্দিষ্ট অতীত সময় বলা নেই','নির্দিষ্ট অতীত সময় আছে (yesterday, ago, in 2010)'],['ফল','বর্তমানের সঙ্গে সম্পর্ক','শুধু অতীতের ঘটনা'],['উদাহরণ','I have lost my pen. (এখনও পাইনি)','I lost my pen yesterday.']])}
<h3>৩. Present Perfect ↔ Present Perfect Continuous</h3>${tbl(['','Present Perfect','Present Perfect Continuous'],[['জোর','ফল / সংখ্যা','সময়কাল (কতক্ষণ ধরে)'],['উদাহরণ','I have written three letters. (তিনটি চিঠি লিখেছি)','I have been writing for an hour. (এক ঘণ্টা ধরে লিখছি)']])}
<h3>৪. Simple Past ↔ Past Continuous ↔ Past Perfect</h3>${tbl(['Simple Past','Past Continuous','Past Perfect'],[['অতীতে শেষ','অতীতে চলছিল','অতীতের আগেই শেষ'],['I ate rice.','I was eating rice.','I had eaten rice.']])}
<h3>৫. Since ↔ For</h3>${tbl(['since','for'],[['শুরুর নির্দিষ্ট সময় (since 2010, since Monday, since morning, since I was a child)','সময়ের দৈর্ঘ্য (for two hours, for five years, for a long time, for a week)']])}
<h3>৬. Past Perfect ↔ Past Perfect Continuous</h3><p>I had read the book. (শেষ করেছিলাম) | I had been reading the book for two hours. (দুই ঘণ্টা ধরে পড়ছিলাম)</p>
<h3>৭. Future-এর পাঁচটি রূপ</h3>${tbl(['Tense','উদাহরণ'],[['Simple Future','I will study tomorrow.'],['Future Continuous','I will be studying at 8 pm tomorrow.'],['Future Perfect','I will have studied by 8 pm tomorrow.'],['Future Perfect Continuous','By 8 pm tomorrow, I will have been studying for three hours.']])}
<h3>Tense নির্বাচনের দুই প্রশ্ন</h3>${note('১) সময় কোনটি? (অতীত / বর্তমান / ভবিষ্যৎ)<br>২) কাজের অবস্থা কী? (সাধারণ / চলমান / সম্পূর্ণ / সময়কাল)<br>উত্তর দুটি মিলালেই Tense পেয়ে যাবে।','tip')}
${note('Signal word শুধু ইঙ্গিত দেয়—নিয়ম নয়। বাক্যের অর্থ ও প্রসঙ্গ আগে বোঝো।','warn')}`};
L.cheat={n:24,title:'Complete 12 Tenses Cheat Sheet',bn:'সব Tense-এর চিট শিট',html:`<div id="cheat-table"></div>
<h3>দ্রুত স্মরণে রাখো</h3>${note('Continuous → be + V-ing | Perfect → have + V3 | Perfect Continuous → have + been + V-ing | Future → শুরুতে will<br>Negative → helping verb-এর পরে not | Question → helping verb আগে | do/does/did-এর পরে সবসময় V1<br>He/She/It → is, has, does, V1+s | I → am, was | You/We/They → are, were, have')}`};
G.TM_FOUND=L;

/* ---------- PDF Chapter 25 exercises + chapter 26 answer key ---------- */
G.TM_PRACTICE={
 A:{title:'5A — বাংলা থেকে ইংরেজি (যেকোনো Tense)',items:[['আমি প্রতিদিন সকালে ব্যায়াম করি।','I exercise every morning.',0],['সে এখন একটি চিঠি লিখছে।','She is writing a letter now.',1],['তারা এইমাত্র পৌঁছেছে।','They have just arrived.',2],['আমি দুই ঘণ্টা ধরে তোমার জন্য অপেক্ষা করছি।','I have been waiting for you for two hours.',3],['সে গত বছর ঢাকায় গিয়েছিল।','She went to Dhaka last year.',4],['আমি ফোন করার সময় সে ঘুমাচ্ছিল।','She was sleeping when I called.',5],['আমি স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।','The train had left before I reached the station.',6],['সে ক্লান্ত ছিল কারণ সারা দিন কাজ করছিল।','She was tired because she had been working all day.',7],['আমরা আগামীকাল সিনেমা দেখব।','We will watch a movie tomorrow.',8],['আগামীকাল রাত ৯টায় তারা খেলতে থাকবে।','They will be playing at 9 pm tomorrow.',9],['সে বিকেল ৫টার মধ্যে কাজটি শেষ করে ফেলবে।','He will have finished the work by 5 pm.',10],['আগামী বছর এখানে আমার দুই বছর কাজ করা হয়ে যাবে।','By next year, I will have been working here for two years.',11]]},
 B:{title:'5B — Tense চেনো',items:[['They are watching TV.',1],['She has finished her homework.',2],['We played cricket yesterday.',4],['He will visit his uncle next week.',8],['I had eaten before you came.',6],['It has been raining since morning.',3],['The sun rises in the east.',0],['I was reading when he came.',5],['By 8 pm, she will have left.',10],['At this time tomorrow, I will be flying.',9],['They had been waiting for an hour.',7],['By June, we will have been living here for a year.',11]]},
 C:{title:'5C — শূন্যস্থান পূরণ',items:[['He ___ (go) to school every day.','goes',0],['I ___ (see) that film last week.','saw',4],['She ___ (live) here since 2015.','has lived',2],['They ___ (play) when I reached the field.','were playing',5],['Look! It ___ (rain).','is raining',1],['By the time we arrived, the movie ___ (start).','had started',6],['I ___ (help) you tomorrow.','will help',8],['He ___ (not/eat) anything yet.','has not eaten',2],['___ you ___ (finish) your homework last night?','Did, finish',4],['We ___ (study) for three hours when he came.','had been studying',7]]}
};
/* Per-chapter exercises (from the end of each tense chapter in the PDF) */
G.TM_CHAPTER_EX=[
 [['She ___ (go) to college daily.','goes'],['They ___ (not/play) on Sunday.','do not play'],['___ he ___ (like) tea?','Does, like'],['The earth ___ (move) around the sun.','moves']],
 [['He ___ (read) a book now.','is reading'],['We ___ (watch) TV.','are watching'],['I ___ (not/sleep).','am not sleeping'],['___ they ___ (come)?','Are, coming']],
 [['I ___ (see) this film.','have seen'],['She ___ (not/come) yet.','has not come'],['___ you ___ (finish)?','Have, finished'],['He ___ (live) here for ten years.','has lived']],
 [['I ___ (wait) for you since 5 pm.','have been waiting'],['He ___ (study) for three hours.','has been studying'],['How long ___ they ___ (live) here?','have, been living'],['She ___ (not/sleep) well lately.','has not been sleeping']],
 [['I ___ (visit) my uncle last week.','visited'],['She ___ (not/eat) rice.','did not eat'],['___ they ___ (win) the match?','Did, win'],['He ___ (write) a letter yesterday.','wrote']],
 [['I ___ (read) at 9 pm.','was reading'],['They ___ (play) when it rained.','were playing'],['___ she ___ (cook)?','Was, cooking'],['We ___ (not/sleep).','were not sleeping']],
 [['The patient ___ (die) before the doctor came.','had died'],['I ___ (finish) before he came.','had finished'],['___ you ___ (eat) before?','Had, eaten'],['They ___ (not/leave) when I called.','had not left']],
 [['She ___ (cry) for an hour.','had been crying'],['I ___ (wait) since 4 pm when he came.','had been waiting'],['How long ___ they ___ (play)?','had, been playing'],['He ___ (not/work).','had not been working']],
 [['I ___ (visit) you tomorrow.','will visit'],['She ___ (not/come).','will not come'],['___ they ___ (help) us?','Will, help'],['We ___ (win) the match.','shall win']],
 [['At 10 pm I ___ (sleep).','will be sleeping'],['This time tomorrow, she ___ (fly) to London.','will be flying'],['___ you ___ (use) the car?','Will, be using'],['They ___ (not/work).','will not be working']],
 [['I ___ (finish) by 6 pm.','will have finished'],['She ___ (leave) before we arrive.','will have left'],['___ they ___ (complete) it by then?','Will, have completed'],['He ___ (not/reach).','will not have reached']],
 [['By June, I ___ (work) here for 5 years.','will have been working'],['She ___ (study) for 3 hours by 9 pm.','will have been studying'],['How long ___ you ___ (wait)?','will, have been waiting'],['They ___ (not/play) for long.','will not have been playing']]
];

/* ---------- Sentence Lab: level 6 (real life) and 7 (advanced) manual banks: [bn, english, tense, alt[]] ---------- */
G.TM_LAB_MANUAL={
 6:[
  ['আমি প্রতিদিন সকালে ব্যায়াম করি।','I exercise every morning.',0,[]],
  ['আমার মা এখন রান্নাঘরে রান্না করছেন।','My mother is cooking in the kitchen now.',1,['My mother is cooking in the kitchen right now.']],
  ['আমি এইমাত্র আমার হোমওয়ার্ক শেষ করেছি।','I have just finished my homework.',2,['I have finished my homework just now.']],
  ['আমি সকাল থেকে বইটি পড়ছি।','I have been reading the book since morning.',3,[]],
  ['আমরা গত শুক্রবার নানাবাড়িতে গিয়েছিলাম।','We went to my grandmother\'s house last Friday.',4,['We went to our grandmother\'s house last Friday.']],
  ['বিদ্যুৎ চলে যাওয়ার সময় আমি টিভি দেখছিলাম।','I was watching TV when the light went out.',5,['I was watching TV when the electricity went off.']],
  ['আমি বাস স্টপে পৌঁছানোর আগেই বাস চলে গিয়েছিল।','The bus had left before I reached the bus stop.',6,['The bus had already left before I reached the bus stop.']],
  ['সে ঘেমে গিয়েছিল কারণ সে দৌড়াচ্ছিল।','He was sweating because he had been running.',7,['She was sweating because she had been running.']],
  ['আমি আগামীকাল তোমাকে ফোন করব।','I will call you tomorrow.',8,['I shall call you tomorrow.']],
  ['আগামীকাল এই সময়ে আমি পরীক্ষার হলে বসে থাকব।','I will be sitting in the exam hall at this time tomorrow.',9,['At this time tomorrow, I will be sitting in the exam hall.','I shall be sitting in the exam hall at this time tomorrow.']],
  ['আমি শুক্রবারের মধ্যে অ্যাসাইনমেন্ট জমা দিয়ে ফেলব।','I will have submitted the assignment by Friday.',10,['By Friday, I will have submitted the assignment.','I shall have submitted the assignment by Friday.']],
  ['আগামী মাসে এখানে আমার পাঁচ বছর বাস করা হয়ে যাবে।','By next month, I will have been living here for five years.',11,['I will have been living here for five years by next month.']],
  ['সে তার বন্ধুর সঙ্গে ফোনে কথা বলছে।','She is talking to her friend on the phone.',1,['She is speaking to her friend on the phone.']],
  ['আমরা গত বছর কক্সবাজার বেড়াতে গিয়েছিলাম।','We visited Cox\'s Bazar last year.',4,['We went to Cox\'s Bazar last year.']],
  ['বাবা প্রতিদিন সকালে পত্রিকা পড়েন।','My father reads the newspaper every morning.',0,['Father reads the newspaper every morning.']]],
 7:[
  ['আমি তিন ঘণ্টা ধরে পড়ছি, তাই আমি ক্লান্ত।','I have been studying for three hours, so I am tired.',3,['I am tired because I have been studying for three hours.']],
  ['শিক্ষক ক্লাসে ঢোকার আগেই ছাত্ররা বসে পড়েছিল।','The students had sat down before the teacher entered the class.',6,['The students had sat down before the teacher came into the class.']],
  ['যখন তুমি ফোন করলে, আমি গোসল করছিলাম।','I was taking a bath when you called.',5,['When you called, I was taking a bath.','I was having a bath when you called.']],
  ['যদি আগামীকাল বৃষ্টি হয়, আমরা বাড়িতে থাকব।','If it rains tomorrow, we will stay at home.',8,['We will stay at home if it rains tomorrow.','If it rains tomorrow, we shall stay at home.']],
  ['তুমি আসার আগেই আমি রান্না শেষ করে ফেলব।','I will have finished cooking before you come.',10,['I will have finished cooking by the time you come.','Before you come, I will have finished cooking.']],
  ['আমি দুই বছর ধরে ইংরেজি শিখছি।','I have been learning English for two years.',3,[]],
  ['সে ২০১০ সাল থেকে ঢাকায় থাকছে।','He has lived in Dhaka since 2010.',2,['He has been living in Dhaka since 2010.','She has lived in Dhaka since 2010.']],
  ['আমি কখনও সমুদ্র দেখিনি।','I have never seen the sea.',2,[]],
  ['আগামী সপ্তাহে এই সময়ে আমরা সমুদ্রসৈকতে ছুটি কাটাতে থাকব।','We will be enjoying our holidays at the beach this time next week.',9,['This time next week, we will be enjoying our holidays at the beach.']],
  ['আমি পৌঁছানোর সময় সে এক ঘণ্টা ধরে অপেক্ষা করছিল।','She had been waiting for an hour when I arrived.',7,['He had been waiting for an hour when I arrived.']],
  ['আমি গতকাল তাকে দেখিনি।','I did not see him yesterday.',4,['I didn\'t see him yesterday.']],
  ['তুমি কি কখনও বাঘ দেখেছ?','Have you ever seen a tiger?',2,[]]]
};

/* ---------- Helper knowledge base (rule-based) ---------- */
G.TM_KB=[
 {k:['why has','why have','has here','have here','has or have','has/have','has and have'],a:`<b>have নাকি has?</b><br>Present Perfect (এবং main verb হিসেবে “আছে”)-এ: <b>I / You / We / They / বহুবচন → have</b>, <b>He / She / It / একবচন → has</b>। Past ও Future-এ সবার জন্য <b>had / will have</b>। যেমন: She <b>has</b> eaten. They <b>have</b> eaten.`,ex:['She has gone home.','They have gone home.','He has a pen.']},
 {k:['why v3','v3','past participle','third form','why is v3'],a:`<b>V3 কেন?</b><br>Perfect Tense-এর মানে “কাজ সম্পন্ন”। have/has/had সাহায্যকারী Verb, আর সম্পন্ন কাজ বোঝাতে Main Verb-এর <b>তৃতীয় রূপ (V3)</b> বসে। যেমন: have <b>eaten</b>, has <b>gone</b>, had <b>written</b>। Regular Verb-এ V3 = V1 + ed।`,ex:['I have eaten rice.','She has gone home.','They had finished.']},
 {k:['why did','didn\'t','did not','can\'t i use did','after did','did here'],a:`<b>did কখন?</b><br>did হলো Simple Past-এর helper—শুধু Negative ও Question-এ লাগে। did থাকলে Main Verb <b>V1</b> হয়ে যায়: She <b>did not go</b> (went ✗)। Positive বাক্যে did লাগে না (শুধু V2): She <b>went</b>।<br>Continuous, Perfect বা Future Tense-এ did বসে না—সেখানে নিজেদের helper আছে (was/were, had, will)।`,ex:['Did you go there?','I did not see him.','She went to school.']},
 {k:['does','do vs does','do or does','why does'],a:`<b>do / does:</b> Simple Present-এর Negative/Question-এ helper। <b>does → He/She/It/একবচন</b>, <b>do → I/You/We/They/বহুবচন</b>। does থাকলে Main Verb-এ s/es হয় না: Does she <b>play</b>? (plays ✗)`,ex:['Does she play tennis?','Do they play tennis?','She does not play tennis.']},
 {k:['am is are','am/is/are','is are am','why is','why are','why am','be verb'],a:`<b>am / is / are:</b> I → <b>am</b>, He/She/It/একবচন → <b>is</b>, You/We/They/বহুবচন → <b>are</b>। Past-এ: I/He/She/It → <b>was</b>, You/We/They → <b>were</b>।`,ex:['I am reading.','She is reading.','They are reading.']},
 {k:['ing','why v-ing','v-ing','continuous why'],a:`<b>V-ing কেন?</b><br>-ing মানে “কাজটি চলছে”। তাই Continuous ও Perfect Continuous Tense-এ Verb-এর সঙ্গে ing থাকে: am <b>reading</b>, was <b>playing</b>, have been <b>waiting</b>।`,ex:['She is reading a book.','They were playing.','I have been waiting.']},
 {k:['since','for ','since or for','since/for'],a:`<b>since ও for:</b> <b>since</b> + শুরুর নির্দিষ্ট সময় (since 2010, since morning, since Monday)। <b>for</b> + সময়ের দৈর্ঘ্য (for two hours, for five years)। এ দুটি সাধারণত Present Perfect ও Present Perfect Continuous-এ আসে।`,ex:['I have lived here since 2010.','I have lived here for ten years.']},
 {k:['will','shall','will or shall'],a:`<b>will / shall:</b> Future Tense-এর helper। সাধারণত সবার সঙ্গে <b>will</b>; I/We-এর সঙ্গে <b>shall</b> ব্যবহার করা যায় (বিশেষত প্রস্তাবে: Shall I open the window?)। will/shall-এর পরে Verb সবসময় <b>V1</b>।`,ex:['I will go tomorrow.','Shall we start?']},
 {k:['yesterday present perfect','yesterday','ago'],a:`<b>yesterday / ago / last week</b> নির্দিষ্ট অতীত সময় বোঝায়। এর সঙ্গে <b>Simple Past</b> বসে, Present Perfect নয়: I <b>saw</b> him yesterday. (have seen ✗)`,ex:['I saw him yesterday.','He came ten minutes ago.']},
 {k:['been'],a:`<b>been:</b> be-এর V3। Perfect Continuous = have/has/had + <b>been</b> + V-ing। Perfect-এ “have + V3”, আর be-এর V3 = been, তাই “have + been + V-ing”।`,ex:['I have been waiting.','She had been working.']},
 {k:['negative','not','how to make negative','নেগেটিভ'],a:`<b>Negative:</b> Helping Verb-এর পরে <b>not</b> বসাও। Helping Verb না থাকলে (Simple Present/Past): do/does/did + not + V1।`,ex:['She is not reading.','They have not gone.','He does not play.']},
 {k:['question','interrogative','প্রশ্ন','how to ask'],a:`<b>Question:</b> প্রথম Helping Verb-কে Subject-এর আগে আনো। Helping Verb না থাকলে Do/Does/Did দিয়ে শুরু করো (এবং Verb V1 রাখো)।`,ex:['Is she reading?','Have they gone?','Does he play?']},
 {k:['simple present','continuous present','difference between simple present'],a:`<b>Simple Present বনাম Present Continuous:</b> Simple Present = অভ্যাস/সত্য (I drink tea every day)। Present Continuous = এখন চলছে (I am drinking tea now)।`,ex:['I drink tea every day.','I am drinking tea now.']},
 {k:['perfect continuous','perfect vs perfect continuous'],a:`<b>Perfect বনাম Perfect Continuous:</b> Perfect = ফল/সম্পূর্ণ (I have written three letters)। Perfect Continuous = সময়কাল (I have been writing for an hour)।`,ex:['I have written three letters.','I have been writing for an hour.']}
];
})(typeof window!=='undefined'?window:globalThis);
