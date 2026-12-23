global.window=global
for(const f of ['engine','data_tenses','questions'])require(process.cwd()+'/js/'+f+'.js')
for(const [stem,answer,res] of [['সে এখন রাতের খাবার রান্না করছে না।','She is not cooking dinner now.','He is not cooking dinner right now.'],['তারা মাঠে ফুটবল খেলছে না।','They are not playing football in the field.','They are not playing football on the field.']]){
const q={type:'b2e',lab:true,kind:'free',stem,t:1,accepted:[answer]}
require('assert')(TM_Q.grade(q,res).correct && !TM_Q.grade(q,res.replace('not ','')).correct)}
