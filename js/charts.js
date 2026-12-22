/* SVG charts + canvas report cards + minimal PDF writer */
(function(G){
'use strict';
const E=G.TM_ENGINE,ST=G.TM_STORE;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GC={present:'#2563EB',past:'#F59E0B',future:'#10B981'};
function bars(items,opt){opt=opt||{};const W=opt.w||560,H=opt.h||220,padL=34,padB=46,padT=14;const n=items.length;const bw=(W-padL-8)/n;const max=opt.max||100;
  let g=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.label||'chart')}">`;
  [0,25,50,75,100].forEach(v=>{const y=padT+(H-padT-padB)*(1-v/max);g+=`<line x1="${padL}" x2="${W-4}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="${padL-6}" y="${y+4}" text-anchor="end">${v}${opt.unit||''}</text>`;});
  items.forEach((it,i)=>{const x=padL+i*bw+bw*.15,w=bw*.7;const has=it.v!=null;const h=has?(H-padT-padB)*Math.min(it.v,max)/max:0;const y=H-padB-h;
    g+=`<rect x="${x}" y="${has?y:H-padB-2}" width="${w}" height="${has?Math.max(h,2):2}" rx="5" fill="${it.c||'#2563EB'}" opacity="${has?1:.25}"><title>${esc(it.l)}: ${has?it.v+(opt.unit||''):'no data'}</title></rect>`;
    if(has)g+=`<text x="${x+w/2}" y="${y-4}" text-anchor="middle" style="fill:var(--ink)">${it.v}</text>`;
    g+=`<text x="${x+w/2}" y="${H-padB+14}" text-anchor="end" transform="rotate(-35 ${x+w/2} ${H-padB+14})">${esc(it.l)}</text>`;});
  return g+'</svg>';}
function hbars(items,opt){opt=opt||{};const W=560,rowH=30,H=items.length*rowH+8;let g=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.label||'chart')}">`;
  items.forEach((it,i)=>{const y=i*rowH+4;const w=(W-210)*(it.v||0)/(opt.max||100);g+=`<text x="0" y="${y+17}">${esc(it.l)}</text><rect x="170" y="${y+4}" width="${W-210}" height="14" rx="7" fill="currentColor" opacity=".1"/><rect x="170" y="${y+4}" width="${Math.max(w,it.v?4:0)}" height="14" rx="7" fill="${it.c||'#2563EB'}"/><text x="${176+(W-210)}" y="${y+17}" style="fill:var(--ink)">${it.v==null?'—':it.v+(opt.unit||'')}</text>`;});
  return g+'</svg>';}
function donut(pct,label,color){const r=54,c=2*Math.PI*r,o=c*(1-pct/100);return `<svg viewBox="0 0 140 140" class="ring" role="img" aria-label="${esc(label)} ${pct}%"><circle cx="70" cy="70" r="${r}" fill="none" stroke="currentColor" opacity=".12" stroke-width="14"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="${color||'#7C3AED'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 70 70)"/><text x="70" y="76" text-anchor="middle" style="font-size:26px;font-weight:800;fill:var(--ink)">${pct}%</text></svg>`;}
function tenseTimeline(t){ // generic visual timeline per tense
  const g=E.T[t].grp,acc=GC[g];const asp=t%4;const W=640,H=130;
  let s=`<svg class="timeline" viewBox="0 0 ${W} ${H}" role="img" aria-label="Timeline of ${esc(E.T[t].en)}"><line x1="20" x2="${W-20}" y1="70" y2="70" stroke="#94a3b8" stroke-width="3"/>`;
  const nowX=g==='present'?320:(g==='past'?470:170);
  s+=`<line x1="${nowX}" x2="${nowX}" y1="28" y2="112" stroke="#101B3D" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/><text x="${nowX}" y="22" text-anchor="middle" style="font-size:13px;font-weight:700">NOW · এখন</text>`;
  s+=`<text x="30" y="126" style="font-size:12px;opacity:.7">← Past · অতীত</text><text x="${W-30}" y="126" text-anchor="end" style="font-size:12px;opacity:.7">Future · ভবিষ্যৎ →</text>`;
  const ev=g==='present'?320:(g==='past'?200:470);
  if(asp===0){ // repeated points / single point
    const pts=g==='present'?[100,190,280,360,450,540]:[ev];pts.forEach(x=>s+=`<circle cx="${x}" cy="70" r="9" fill="${acc}"/>`);
    s+=`<text x="${(g==='present'?320:ev)}" y="102" text-anchor="middle" style="font-size:12px">${g==='present'?'repeat · বারবার':(g==='past'?'finished · শেষ':'will happen · ঘটবে')}</text>`;
  }else if(asp===1){const a=ev-90,b=ev+90;s+=`<rect x="${a}" y="55" width="${b-a}" height="30" rx="15" fill="${acc}" opacity=".85"/><text x="${ev}" y="75" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:700">in progress · চলছে</text>`;}
  else if(asp===2){const x=g==='future'?430:(g==='past'?150:200);const x2=g==='present'?320:(g==='past'?340:560);s+=`<circle cx="${x}" cy="70" r="9" fill="${acc}"/><path d="M ${x+10} 70 L ${x2-8} 70" stroke="${acc}" stroke-width="4" stroke-dasharray="3 5"/><rect x="${x2-8}" y="52" width="16" height="36" rx="4" fill="#101B3D" opacity=".75"/><text x="${(x+x2)/2}" y="106" text-anchor="middle" style="font-size:12px">${g==='future'?'done before deadline · সময়সীমার আগে শেষ':'done before · আগে শেষ'}</text>`;}
  else{const a=g==='future'?300:100,b=g==='present'?320:(g==='past'?400:560);s+=`<rect x="${a}" y="55" width="${b-a}" height="30" rx="15" fill="${acc}" opacity=".85"/><text x="${(a+b)/2}" y="75" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:700">start → duration · কতক্ষণ ধরে</text>`;}
  return s+'</svg>';}
/* ---------- canvas report ---------- */
function wrapText(ctx,t,x,y,w,lh){const words=String(t).split(' ');let line='';for(const wd of words){const tl=line?line+' '+wd:wd;if(ctx.measureText(tl).width>w&&line){ctx.fillText(line,x,y);y+=lh;line=wd;}else line=tl;}ctx.fillText(line,x,y);return y+lh;}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function loadImg(src){return new Promise(res=>{if(!src)return res(null);const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src;});}
const FF="'Hind Siliguri','Inter',sans-serif";
async function reportCard(){
  try{await Promise.race([Promise.all([document.fonts.load("700 20px 'Hind Siliguri'"),document.fonts.load("700 20px 'Inter'")]),new Promise(r=>setTimeout(r,1500))]);}catch(e){}
  const st=ST.stats(),S=ST.S,p=S.profile||{name:'Learner'};const W=1080,H=1500;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,W,300);gr.addColorStop(0,'#101B3D');gr.addColorStop(.6,'#2b2f8f');gr.addColorStop(1,'#7C3AED');
  x.fillStyle='#F5F7FF';x.fillRect(0,0,W,H);x.fillStyle=gr;x.fillRect(0,0,W,310);
  x.fillStyle='#fff';x.font=`800 44px ${FF}`;x.fillText('12 Tenses Masterclass',60,92);x.font=`500 24px ${FF}`;x.fillStyle='#dfe4ff';x.fillText('Progress Report Card · অগ্রগতির প্রতিবেদন',60,132);
  // avatar
  const img=await loadImg(p.photo);x.save();x.beginPath();x.arc(120,222,52,0,7);x.clip();if(img){x.drawImage(img,68,170,104,104);}else{x.fillStyle='#fff';x.fillRect(68,170,104,104);x.fillStyle='#7C3AED';x.font=`800 52px ${FF}`;x.textAlign='center';x.fillText((p.name||'L')[0].toUpperCase(),120,240);x.textAlign='left';}x.restore();
  x.fillStyle='#fff';x.font=`700 40px ${FF}`;x.fillText(p.name||'Learner',200,222);x.font=`500 22px ${FF}`;x.fillStyle='#dfe4ff';x.fillText(`Level: ${ST.levelName(st)} · ${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}`,200,262);
  // big stats
  const tiles=[['Overall accuracy',st.acc+'%','#2563EB'],['Correct',st.correct,'#10B981'],['Incorrect',st.wrong,'#E5484D'],['Chapters',st.doneN+'/'+st.totalL,'#7C3AED']];
  tiles.forEach((t,i)=>{const tx=40+i*252;x.fillStyle='#fff';rr(x,tx,340,236,120,20);x.fill();x.strokeStyle='#E1E6F5';x.lineWidth=2;x.stroke();x.fillStyle=t[2];x.font=`800 44px ${FF}`;x.fillText(String(t[1]),tx+20,404);x.fillStyle='#4B5675';x.font=`500 20px ${FF}`;x.fillText(t[0],tx+20,438);});
  x.fillStyle='#101B3D';x.font=`700 28px ${FF}`;x.fillText('Chapter completion',60,512);
  x.fillStyle='#E1E6F5';rr(x,60,528,960,22,11);x.fill();const gr2=x.createLinearGradient(60,0,1020,0);gr2.addColorStop(0,'#2563EB');gr2.addColorStop(1,'#7C3AED');x.fillStyle=gr2;if(st.completion>0){rr(x,60,528,Math.max(22,960*st.completion/100),22,11);x.fill();}x.fillStyle='#4B5675';x.font=`500 20px ${FF}`;x.fillText(st.completion+'% · exams taken: '+st.exams+' · best '+st.best+'% · average '+st.avg+'%',60,580);
  x.fillStyle='#101B3D';x.font=`700 28px ${FF}`;x.fillText('Performance in all 12 tenses',60,640);
  st.tense.forEach((t,i)=>{const y=670+i*44;const col=GC[E.T[t.t].grp];x.fillStyle='#101B3D';x.font=`600 20px ${FF}`;x.fillText(E.T[t.t].en,60,y+22);x.fillStyle='#E1E6F5';rr(x,380,y+6,540,18,9);x.fill();if(t.acc!=null){x.fillStyle=col;rr(x,380,y+6,Math.max(18,540*t.acc/100),18,9);x.fill();}x.fillStyle='#101B3D';x.font=`700 20px ${FF}`;x.fillText(t.acc==null?'no data':t.acc+'%',940,y+22);});
  let y=1230;x.fillStyle='#101B3D';x.font=`700 26px ${FF}`;x.fillText('Best performance',60,y);x.fillText('Weakest areas',560,y);x.font=`500 21px ${FF}`;x.fillStyle='#4B5675';
  x.fillText(st.strong?`${E.T[st.strong.t].en} (${st.strong.acc}%)`:'Answer more questions to see this.',60,y+36);
  const wk=st.weak?`${E.T[st.weak.t].en} (${st.weak.acc}%)`:'Answer more questions to see this.';wrapText(x,wk,560,y+36,460,28);
  if(st.topCat)x.fillText('Most frequent mistake: '+E.CAT[st.topCat[0]],60,y+76);
  x.fillStyle='#101B3D';x.fillRect(0,H-110,W,110);x.fillStyle='#fff';x.font=`700 24px ${FF}`;x.fillText('12 Tenses Masterclass',60,H-58);x.font=`500 20px ${FF}`;x.fillStyle='#c8d0f5';x.fillText('Produced by MD TANVIR HOSSAIN · Learn Smart. Understand Deeply. Build Correct Sentences. Master All 12 Tenses.',60,H-26);
  return c;}
async function achievementCard(){
  try{await Promise.race([document.fonts.load("700 20px 'Hind Siliguri'"),new Promise(r=>setTimeout(r,1500))]);}catch(e){}
  const st=ST.stats(),p=ST.S.profile||{name:'Learner'};const W=1200,H=700;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#101B3D');g.addColorStop(1,'#7C3AED');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='#F59E0B';x.lineWidth=8;rr(x,30,30,W-60,H-60,30);x.stroke();
  x.textAlign='center';x.fillStyle='#F59E0B';x.font=`800 30px ${FF}`;x.fillText('ACHIEVEMENT · কৃতিত্ব',W/2,120);x.fillStyle='#fff';x.font=`800 64px ${FF}`;x.fillText(p.name||'Learner',W/2,230);
  x.font=`500 30px ${FF}`;x.fillStyle='#dfe4ff';x.fillText('completed all 26 chapters of',W/2,296);x.font=`800 52px ${FF}`;x.fillStyle='#fff';x.fillText('12 Tenses Masterclass',W/2,370);
  x.font=`600 30px ${FF}`;x.fillStyle='#6ee7b7';x.fillText(`Grand Final best score: ${st.finalBest}% · Overall accuracy: ${st.acc}%`,W/2,450);
  x.font=`500 24px ${FF}`;x.fillStyle='#c8d0f5';x.fillText(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),W/2,520);x.fillText('Produced by MD TANVIR HOSSAIN',W/2,600);return c;}
/* ---------- PDF writer: pages are canvases (JPEG) ---------- */
function canvasesToPdf(cs){
  const enc=new TextEncoder();const parts=[];let len=0;const offs=[];const push=(d)=>{const b=typeof d==='string'?enc.encode(d):d;parts.push(b);len+=b.length;};
  const objs=[];const n=cs.length;const jpgs=cs.map(c=>{const u=c.toDataURL('image/jpeg',.92).split(',')[1];const bin=atob(u);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a;});
  push('%PDF-1.4\n');const add=(id,body)=>{offs[id]=len;push(id+' 0 obj\n');push(body);push('\nendobj\n');};
  add(1,'<< /Type /Catalog /Pages 2 0 R >>');add(2,`<< /Type /Pages /Count ${n} /Kids [${cs.map((_,i)=>(3+i*3)+' 0 R').join(' ')}] >>`);
  cs.forEach((c,i)=>{const pg=3+i*3,im=pg+1,ct=pg+2;const pw=595,ph=Math.round(595*c.height/c.width);
    add(pg,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im${i} ${im} 0 R >> >> /Contents ${ct} 0 R >>`);
    offs[im]=len;push(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgs[i].length} >>\nstream\n`);push(jpgs[i]);push('\nendstream\nendobj\n');
    const cc=`q ${pw} 0 0 ${ph} 0 0 cm /Im${i} Do Q`;add(ct,`<< /Length ${cc.length} >>\nstream\n${cc}\nendstream`);});
  const xr=len;const total=3+n*3;let x='xref\n0 '+total+'\n0000000000 65535 f \n';for(let i=1;i<total;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';push(x+`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'});}
/* detailed multi-page PDF content */
async function reportPdf(){
  try{await Promise.race([document.fonts.load("700 20px 'Hind Siliguri'"),new Promise(r=>setTimeout(r,1500))]);}catch(e){}
  const first=await reportCard();const st=ST.stats(),S=ST.S;const pages=[first];
  const mk=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1528;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1080,1528);x.fillStyle='#101B3D';x.fillRect(0,0,1080,80);x.fillStyle='#fff';x.font=`700 28px ${FF}`;x.fillText('12 Tenses Masterclass · Detailed Report',40,52);x.fillStyle='#4B5675';x.font=`500 18px ${FF}`;x.fillText('Produced by MD TANVIR HOSSAIN',40,1500);return {c,x,y:130};};
  let pg=mk();const need=(h)=>{if(pg.y+h>1470){pages.push(pg.c);pg=mk();}};
  const H=(t)=>{need(60);pg.x.fillStyle='#2563EB';pg.x.font=`800 30px ${FF}`;pg.x.fillText(t,40,pg.y);pg.y+=44;};
  const L=(t,col,sz)=>{pg.x.font=`500 ${sz||21}px ${FF}`;pg.x.fillStyle=col||'#101B3D';const lines=Math.ceil(pg.x.measureText(t).width/990)||1;need(lines*30+4);pg.y=wrapText(pg.x,t,40,pg.y,990,30);};
  H('Exam history');if(!S.exams.length)L('No exams taken yet.','#4B5675');S.exams.slice(-14).reverse().forEach(e=>L(`${new Date(e.ts).toLocaleDateString('en-GB')} · ${e.title} · ${e.score}/${e.max} (${e.pct}%)`));
  pg.y+=14;H('Chapter-wise results');ST.LESSONS.forEach(l=>{L(`${l.n}. ${l.title} — ${S.done[l.id]?'completed':'not completed'}`,S.done[l.id]?'#0f8f66':'#4B5675',19);});
  pg.y+=14;H('Tense-wise scores');st.tense.forEach(t=>L(`${E.T[t.t].en}: ${t.acc==null?'no data yet':t.acc+'% ('+t.n+' attempts)'}`));
  pg.y+=14;H('Mistake analysis');const cats=Object.entries(st.cats).sort((a,b)=>b[1]-a[1]);if(!cats.length)L('No mistakes recorded.','#4B5675');cats.forEach(([k,n])=>L(`${E.CAT[k]}: ${n}`));
  pg.y+=14;H('Recommendations for improvement');const rec=ST.recommend();if(!rec.length)L('Keep practising. Recommendations appear once mistakes are recorded.','#4B5675');rec.forEach(r=>{const l=ST.lessonById(r.lesson);L(`Revise “${l.title}” — ${r.why.replace(/[\u0980-\u09FF]+/g,'').trim()||'practice needed'}`);});
  pages.push(pg.c);return canvasesToPdf(pages);}
G.TM_CHARTS={bars,hbars,donut,tenseTimeline,reportCard,achievementCard,reportPdf,esc,GC};
})(window);
