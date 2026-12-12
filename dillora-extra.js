/* rencana risiko otomatis dari equity */
(function(){const _rk=window.rk;if(typeof _rk!=="function"||typeof RG!=="function")return;
window.rk=function(){let o="";try{o=_rk.apply(this,arguments)||""}catch(e){}
try{return o;const g=RG(),c=cur(),k=FX(c);if(!(g.bal>0))return o;const id=D.lang==="en",
L=id?{t:"Today's plan (auto from equity)",a:"Equity",b:"Risk per trade",c:"Daily loss limit",d:"Monthly target",e:"Max entries",n:"Updates automatically whenever your equity changes. Edit in Settings > Risk."}:{t:"Rencana hari ini (otomatis dari equity)",a:"Equity",b:"Risiko per trade",c:"Batas rugi harian",d:"Target bulan ini",e:"Maks entry",n:"Berubah otomatis tiap equity berubah. Bisa diatur manual di Pengaturan > Risiko."};
const cell=(l,v)=>`<div><small>${l}</small><b>${v}</b></div>`;
return o+`<div class="card plan" style="margin-bottom:12px"><b>${L.t}</b><div class="pg">${cell(L.a,fm(g.bal*k,c))}${cell(L.b,g.risk+"% = "+fm(g.riskAmt*k,c))}${cell(L.c,fm(g.loss*k,c))}${cell(L.d,fm(g.profit*k,c))}${g.max?cell(L.e,g.max+"/"+(id?"day":"hari")):""}</div><small style="margin-top:8px">${L.n}</small></div>`}catch(e){return o}}})();
/* parser MT4/MT5 berbasis nama kolom */

/* kartu performa: palet tenang, tanpa glow */
Object.assign(TH.dark,{b0:"#1a1c1f",b1:"#1e2125",b2:"#22262a",g0:"#00000000",g1:"#00000000",g2:"#cdb68a40",gr:"#ffffff06",ink:"#e8e6e1",mu:"#9b9d9f",mu2:"#75787b",ac:"#cdb68a",tile:"#ffffff09",ln:"#ffffff12",top:"#b9a67f",up:"#8fcaa8",dn:"#e0908a",dot:"#cdb68a",hv:"#e8e6e1"});
Object.assign(TH.green,{b0:"#18201d",b1:"#1c2622",b2:"#202b27",g0:"#00000000",g1:"#00000000",g2:"#a9c9b840",ac:"#cdb68a",up:"#9fd4b4",dn:"#e0908a",tile:"#ffffff09",ln:"#ffffff12"});
if(TH.mid)Object.assign(TH.mid,{g0:"#00000000",g1:"#00000000"});
if(TH.carb)Object.assign(TH.carb,{g0:"#00000000",g1:"#00000000"});
/* gabungkan baris harian di tanggal yang sama pada import laporan MT5 */
/* kartu performa template baru: rapi, datar, ala laporan broker */
async function cardPro(){let hd=D.hide;D.hide=false;try{
const K=TH[SC.th||"dark"],P=SC.p,H=!!SC.h,[a,b,lb]=rng(P),all=view(),ts=all.filter(r=>r.date>=a&&r.date<=b),z=stats(ts),c=cur(),cc=c==="CENT"?"USC":c,
pri=sum(all.filter(r=>r.result!=="Open"&&r.date<a).map(vr)),sb=z.st+pri,ret=sb>0?z.net/sb*100:0,W=1080,Hh=1440,M=72,
cv=document.createElement("canvas");cv.width=W;cv.height=Hh;const x=cv.getContext("2d"),FN='Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
F=(w,s)=>`${w} ${s}px ${FN}`,al=(h,a2)=>h.slice(0,7)+Math.round(a2*255).toString(16).padStart(2,"0"),
T=(s,l,y,f,col,ta="left",ls=0)=>{x.font=f;x.fillStyle=col;x.textAlign=ta;try{x.letterSpacing=ls+"px"}catch(e){}x.fillText(s,l,y)},
fit=(s,mw,w,sz)=>{while(sz>20){x.font=F(w,sz);if(x.measureText(s).width<=mw)break;sz-=2}return F(w,sz)},
hl=(y)=>{x.fillStyle=K.ln;x.fillRect(M,y,W-2*M,2)},rr=(l,y,w,h,r,f)=>{x.beginPath();x.roundRect(l,y,w,h,r);x.fillStyle=f;x.fill()};
x.fillStyle=K.b1;x.fillRect(0,0,W,Hh);
const li=p=>new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>r(null);m.src=p}),lg=await li("icon-192.png"),av=D.profile.photo?await li(D.profile.photo):null;
if(lg){x.save();x.beginPath();x.roundRect(M,64,64,64,16);x.clip();x.drawImage(lg,M,64,64,64);x.restore()}
T("DILLORA",M+84,92,F(700,30),K.ink,"left",3);T("TRADING JOURNAL",M+84,122,F(500,18),K.mu,"left",2.5);
let rx=W-M;if(av){x.save();x.beginPath();x.arc(W-M-32,96,32,0,7);x.clip();x.drawImage(av,W-M-64,64,64,64);x.restore();rx=W-M-84}
T(D.profile.name||"",rx,92,fit(D.profile.name||"",420,600,28),K.ink,"right");T("@"+(D.profile.username||""),rx,122,F(400,22),K.mu,"right");
hl(160);
const sc=scope==="all"?t("allu"):(D.accounts.find(q=>q.id===scope)?.name||"");
T(lb.toUpperCase(),M,214,F(600,22),K.ac,"left",2);
if(ts.some(r=>/^mt[45]/i.test(r.src||""))){x.font=F(600,22);const lw=x.measureText(lb.toUpperCase()).width,vt="✓ "+(D.lang!=="en"?"TERVERIFIKASI MT5":"VERIFIED MT5");x.font=F(600,17);const vw=x.measureText(vt).width+30,vx=M+lw+18;rr(vx,192,vw,32,16,al(K.up,.16));T(vt,vx+vw/2,214,F(600,17),K.up,"center",.8)}T(sc.includes(cc)?sc:sc+" · "+cc,W-M,214,F(400,22),K.mu,"right");
const up=z.net>=0,col=up?K.up:K.dn,hero=H?(ret>=0?"+":"−")+Math.abs(ret).toFixed(1)+"%":fm(z.net,c);
T(H?"RETURN":"NET PNL",M,262,F(500,20),K.mu,"left",2);T(hero,M,360,fit(hero,640,700,112),col);
if(!H&&sb>0){const pt=(ret>=0?"+":"−")+Math.abs(ret).toFixed(1)+"%";x.font=fit(hero,640,700,112);const hw=x.measureText(hero).width;x.font=F(600,28);const w=x.measureText(pt).width+36,px=Math.min(M+hw+24,W-M-190-w);rr(px,318,w,48,24,al(col,.16));T(pt,px+w/2,351,F(600,28),col,"center")}
{const cx=W-M-64,cy1=312,rd=54;x.lineWidth=13;x.lineCap="round";x.strokeStyle=al(K.ink,.12);x.beginPath();x.arc(cx,cy1,rd,0,7);x.stroke();if(z.wr>0){x.strokeStyle=K.up;x.beginPath();x.arc(cx,cy1,rd,-Math.PI/2,-Math.PI/2+Math.min(.999,z.wr/100)*2*Math.PI);x.stroke()}T(z.wr.toFixed(0)+"%",cx,cy1+11,F(700,32),K.ink,"center");T("WIN RATE",cx,cy1+rd+34,F(500,16),K.mu,"center",1.5)}
{const dstr=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),da=new Date(a+"T00:00"),db=new Date(b+"T00:00");let pa,pb;
 if(P==="month"||P==="sel"){pa=dstr(new Date(da.getFullYear(),da.getMonth()-1,1));pb=dstr(new Date(da.getFullYear(),da.getMonth(),0))}
 else if(P!=="all"){const ln=Math.round((db-da)/864e5)+1;pb=dstr(new Date(da.getFullYear(),da.getMonth(),da.getDate()-1));pa=dstr(new Date(da.getFullYear(),da.getMonth(),da.getDate()-ln))}
 if(pa){const pv=sum(all.filter(r=>r.result!=="Open"&&r.date>=pa&&r.date<=pb).map(vr));if(pv!==0&&z.n>0){const pc=(z.net-pv)/Math.abs(pv)*100,idn=D.lang!=="en",nm=P==="month"||P==="sel"?(idn?"bulan lalu":"last month"):P==="week"?(idn?"minggu lalu":"last week"):P==="day"?(idn?"kemarin":"yesterday"):(idn?"periode lalu":"previous period");T((pc>=0?"▲ ":"▼ ")+Math.abs(pc).toFixed(0)+"% "+(idn?"dari ":"vs ")+nm,M,394,F(500,22),pc>=0?K.up:K.dn)}}}
/* kurva equity */
const e=[0];z.v.forEach(v=>e.push(e.at(-1)+v));const cy0=400,ch=150;
if(e.length>1){const mn=Math.min(...e),sp=(Math.max(...e)-mn)||1,pt=e.map((v,i)=>[M+i/(e.length-1)*(W-2*M),cy0+ch-(v-mn)/sp*(ch-16)-8]),ln=()=>{x.beginPath();pt.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]))};
ln();x.lineTo(W-M,cy0+ch);x.lineTo(M,cy0+ch);const g=x.createLinearGradient(0,cy0,0,cy0+ch);g.addColorStop(0,al(K.ac,.18));g.addColorStop(1,al(K.ac,0));x.fillStyle=g;x.fill();ln();x.strokeStyle=K.ac;x.lineWidth=3;x.lineJoin="round";x.stroke();x.beginPath();x.arc(...pt.at(-1),7,0,7);x.fillStyle=K.ac;x.fill()}
else T(t("noTradesSub"),W/2,cy0+80,F(400,24),K.mu2,"center");
hl(580);
/* metrik: 2 baris x 4 kolom, tanpa kotak */
const pf=z.pf===Infinity?"∞":z.pf.toFixed(2),mx=z.v.length?Math.max(...z.v):0,mi=z.v.length?Math.min(...z.v):0,
MT=H?[[t("win"),z.wr.toFixed(1)+"%"],[t("pf"),pf],[t("trades"),z.n],["BE",z.be],[t("wnl"),z.wn],[t("lsl"),z.ln]]:[[t("win"),z.wr.toFixed(1)+"%"],[t("pf"),pf],[t("trades"),z.n],[t("ex"),fm(z.exp,c)],[t("aw"),fm(z.aw,c)],[t("al"),fm(z.al,c)],[t("dd"),fm(-z.dd,c)],[t("best"),fm(mx,c)]],
cw=(W-2*M)/4;MT.forEach(([l,v],i)=>{const l0=M+i%4*cw,y0=618+Math.floor(i/4)*112;T(String(l).toUpperCase(),l0,y0+24,F(500,17),K.mu,"left",1.5);T(String(v),l0,y0+68,fit(String(v),cw-16,600,36),K.ink)});
const by=618+Math.ceil(MT.length/4)*112+8;hl(by);
/* bar menang/kalah tipis */
let nbg=0;{const idn=D.lang!=="en",sOnly=z.cl.length>0&&z.cl.every(r=>r.src==="mt5sum");let cw0=0,cl0=0,bwn=0;z.cl.forEach((r,i)=>{const v=z.v[i];if(!z.bz[i]&&v>0){cw0++;cl0=0}else if(!z.bz[i]&&v<0){cl0++;cw0=0}bwn=Math.max(bwn,cw0)});
const dd0={};z.cl.forEach((r,i)=>dd0[r.date]=(dd0[r.date]||0)+z.v[i]);const bd=Object.entries(dd0).sort((p1,p2)=>p2[1]-p1[1])[0],rrv=z.al?Math.abs(z.aw/z.al):0,
CH=[sOnly?[idn?"Menang / Kalah":"Win / Loss",z.wn+" / "+z.ln]:[idn?"Menang beruntun":"Win streak",bwn+"x"],[idn?"Hari terbaik":"Best day",bd?(H?bd[0].slice(5):fm(bd[1],c)):"-"],[idn?"Rata-rata RR":"Avg RR",rrv?rrv.toFixed(2):"-"]],tw=(W-2*M-32)/3;
CH.forEach(([l,v],i)=>{const l0=M+i*(tw+16);rr(l0,by+22,tw,80,16,al(K.ink,.06));T(String(l).toUpperCase(),l0+20,by+52,F(500,16),K.mu,"left",1.2);T(String(v),l0+20,by+88,fit(String(v),tw-36,600,32),K.ink)});
const BD=[];if(!sOnly&&bwn>=5)BD.push(bwn+(idn?" menang beruntun":" win streak"));if(z.n>=5&&z.pf>=3)BD.push("Profit factor ≥ 3");if(z.n>=10&&z.wr>=70)BD.push("Win rate ≥ 70%");if(z.net>0&&(P==="month"||P==="sel"))BD.push(idn?"Bulan hijau":"Green month");if(z.n>=20)BD.push("20+ trade");
nbg=Math.min(4,BD.length);let bx2=M;BD.slice(0,4).forEach(tx=>{x.font=F(600,20);const w2=x.measureText(tx).width+36;if(bx2+w2>W-M)return;rr(bx2,by+122,w2,44,22,al(K.ac,.16));T(tx,bx2+w2/2,by+151,F(600,20),K.ac,"center");bx2+=w2+12})}
/* kalender (bulan) atau bar bulanan (lainnya) */
const cy=by+126+(nbg?66:0),dm={};z.cl.forEach((r,i)=>dm[r.date]=(dm[r.date]||0)+z.v[i]);
if(P==="month"||P==="sel"){const[yy,mm]=a.split("-").map(Number),f0=new Date(yy,mm-1,1).getDay(),dn=new Date(yy,mm,0).getDate(),mxd=Math.max(1,...Object.values(dm).map(Math.abs)),cwid=(W-2*M)/7;
for(let d=1;d<=dn;d++){const k=a.slice(0,8)+String(d).padStart(2,"0"),v=dm[k],i=f0+d-1,l0=M+(i%7)*cwid,y0=cy+Math.floor(i/7)*52;
rr(l0+3,y0,cwid-6,44,10,v==null?K.tile:v>0?al(K.up,.16+.4*Math.abs(v)/mxd):v<0?al(K.dn,.16+.4*Math.abs(v)/mxd):K.tile);T(String(d),l0+14,y0+28,F(500,19),v==null?K.mu2:K.ink)}}
else{const ym={};all.filter(r=>r.result!=="Open"&&r.date>=a&&r.date<=b).forEach(r=>{const k=r.date.slice(0,7);ym[k]=(ym[k]||0)+vr(r)});const ks=Object.keys(ym).sort().slice(-12),mxv=Math.max(1,...ks.map(k=>Math.abs(ym[k]))),bw=(W-2*M)/Math.max(ks.length,12);
ks.forEach((k,i)=>{const v=ym[k],h=Math.max(Math.abs(v)/mxv*110,v?4:0),l0=M+i*bw;rr(l0+bw*.2,v>=0?cy+120-h:cy+120,bw*.6,h,8,al(v>=0?K.up:K.dn,.85));T(new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(D.lang,{month:"short"}),l0+bw/2,cy+170,F(500,18),K.mu,"center")})}
hl(1378);T("DILLORA · Trading Journal"+kSfx(),M,1412,F(500,19),K.mu,"left",.5);T(ymd(),W-M,1412,F(400,19),K.mu2,"right");
cv.toBlob(bl=>{const u=URL.createObjectURL(bl),im=$("#cp");if(!im)return;const fn=fnm("Kartu-"+P+"-"+(D.profile.username||"trader").replace(/[^\w-]/g,""),"png"),f=new File([bl],fn,{type:"image/png"});im.src=u;$("#dlb").href=u;$("#dlb").download=fn;$("#shb").onclick=async()=>{if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]})}catch(e){}else $("#dlb").click()}},"image/png")}finally{D.hide=hd}}
window.cardGen0=cardPro;

/* tandai halaman aktif + ring warna tenang */
(function(){const _d=window.draw;if(typeof _d!=="function")return;window.draw=function(){const r=_d.apply(this,arguments);try{document.body.dataset.pg=(typeof page!=="undefined"?page:"dash");document.querySelectorAll(".rg").forEach(g=>g.querySelectorAll("circle").forEach((c,i)=>{if(i%2)c.setAttribute("stroke","#cdb68a")}))}catch(e){}return r}})();

/* ringkasan di halaman Transaksi */
(function(){const _d=window.draw;if(typeof _d!=="function")return;window.draw=function(){const r=_d.apply(this,arguments);try{if(page==="trades"&&!document.querySelector(".tsum")){const ts=view().filter(x=>x.result!=="Open"),n=ts.length,v=sum(ts.map(x=>vr(x))),c=cur(),id=D.lang!=="en",
w=ts.filter(x=>vr(x)>0).length,el=document.createElement("div");el.className="tsum";el.innerHTML=`<div><small>${id?"Total trade":"Total trades"}</small><br><b>${n}</b></div><div><small>${id?"Menang":"Win rate"}</small><br><b>${n?Math.round(w/n*100):0}%</b></div><div style="text-align:end"><small>Net PNL</small><br><b class="${v>=0?"pos":"neg"}">${fm(v,c)}</b></div>`;const k=document.querySelector(".main>.kchips")||document.querySelector(".main>.chips");if(k)k.after(el)}}catch(e){}return r}})();
function mtRows(txt){const out=[];try{const doc=new DOMParser().parseFromString(txt,"text/html");let map=null;
const N=x=>{x=String(x||"").replace(/[\u00a0\s]/g,"");if(x.includes(",")&&x.includes("."))x=x.replace(/,/g,"");else if(x.includes(",")&&!x.includes("."))x=/,\d{1,2}$/.test(x)?x.replace(",","."):x.replace(/,/g,"");return x},
D8=x=>{const m=String(x||"").match(/(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/);return m?m[1]+"-"+m[2].padStart(2,"0")+"-"+m[3].padStart(2,"0"):""};
doc.querySelectorAll("tr").forEach(tr=>{const c=[...tr.cells].map(x=>x.textContent.trim()),l=c.map(x=>x.toLowerCase().replace(/\s+/g,""));
if(l.includes("symbol")||l.includes("item")){if(l.some(x=>x==="type"||x==="direction")&&l.some(x=>/volume|size/.test(x))){const f=(re,n=0)=>{let k=-1,i=0;l.forEach((x,j)=>{if(re.test(x)){if(i===n&&k<0)k=j;i++}});return k},ty=l.findIndex(x=>x==="type"||x==="direction");map={sym:l.findIndex(x=>x==="symbol"||x==="item"),ty,vol:l.findIndex(x=>/volume|size/.test(x)),t1:f(/time/,0),t2:f(/time/,1),p1:f(/price/,0),p2:f(/price/,1),sl:l.findIndex(x=>/s\/l|stop/.test(x)),tp:l.findIndex(x=>/t\/p|take/.test(x)),cm:l.findIndex(x=>/commission/.test(x)),sw:l.findIndex(x=>/swap/.test(x)),pf:l.lastIndexOf("profit")};return}}
if(!map||c.length<8)return;const side=(c[map.ty]||"").toLowerCase();if(!/^(buy|sell)$/.test(side))return;
const g=j=>j<0?"":N(c[j]),d=D8(c[map.t2>=0?map.t2:map.t1])||D8(c[map.t1]);if(!d)return;
out.push({date:d,symbol:c[map.sym],side,lot:g(map.vol),entry:g(map.p1),exit:g(map.p2),sl:g(map.sl),tp:g(map.tp),commission:g(map.cm),swap:g(map.sw),pnl:g(map.pf)})})}catch(e){}return out}

/* ===== Rencana risiko otomatis dari equity (tampil di Ringkasan) ===== */
window.eqAny=function(){let b=0;try{b=eqUSD()}catch(e){}if(b>0)return b;try{return D.accounts.filter(a=>scope==="all"||a.id===scope).reduce((x,a)=>x+(eqOf(a)||0)/(FX(a.currency)||1),0)}catch(e){return 0}};
(function(){const _d=window.draw;if(typeof _d!=="function")return;
window.riskPlanAck=function(){D.rules.eqSeen=eqAny();save();draw()};
window.riskPlanAuto=function(){D.rules.auto=true;D.rules.eqSeen=eqAny();save();draw()};
window.riskPlanMode=function(a){D.rules.auto=!!a;D.rules.eqSeen=eqAny();save();draw()};
window.riskPlanEdit=function(){sheet(t("set_risk"),sRisk())};
window.draw=function(){const r=_d.apply(this,arguments);try{
 document.body.dataset.pg=(typeof page!=="undefined"?page:"dash");
 if(!document.querySelector(".ver")){const f=document.createElement("div");f.className="ver";f.textContent="DILLORA v25";document.body.appendChild(f)}
 if(typeof page!=="undefined"&&page==="dash"&&!document.querySelector(".rplan")){
  const b=eqAny();if(!(b>0))return r;const hero=document.querySelector(".main>.hero");if(!hero)return r;
  const id=D.lang!=="en",g0=RG(),c=cur(),k=FX(c),au=D.rules.auto!==false,pct=(v)=>Math.round(v*10)/10,
  dlp=D.rules.dlp>0?D.rules.dlp:3,gp=D.rules.gp>0?D.rules.gp:10,rk=D.rules.risk>0?D.rules.risk:1,g=g0.bal>0?g0:{bal:b,risk:rk,riskAmt:b*rk/100,loss:au?b*dlp/100:(D.goals.dailyLoss||0),profit:au?b*gp/100:(D.goals.profit||0),max:D.rules.maxTrades>0?D.rules.maxTrades:(au?Math.max(1,Math.floor(dlp/rk+1e-9)):0)};
  if(D.rules.eqSeen==null){D.rules.eqSeen=b;save()}
  const seen=D.rules.eqSeen,ch=seen>0?(b-seen)/seen:0,big=Math.abs(ch)>=.03;
  const S=id?{t:"Rencana risiko",au:"Otomatis",ma:"Manual",eq:"Equity",rp:"Risiko per trade",mx:"Maks entry / hari",dl:"Batas rugi harian",tg:"Target bulan ini",ed:"Atur",ok:"Oke, mengerti",use:"Pakai rekomendasi",
   n1:(a,b2)=>`Equity berubah dari ${a} ke ${b2}. Rencana di bawah sudah dihitung ulang.`,n2:(a,b2)=>`Equity berubah dari ${a} ke ${b2}. Aturan manualmu belum disesuaikan, cek ulang.`,
   ex:`Risiko ${pct(rk)}% per trade dan batas rugi ${pct(dlp)}% per hari berarti maksimal ${Math.max(1,Math.floor(dlp/rk+1e-9))} entry yang kalah sebelum berhenti.`}
   :{t:"Risk plan",au:"Auto",ma:"Manual",eq:"Equity",rp:"Risk per trade",mx:"Max entries / day",dl:"Daily loss limit",tg:"This month's target",ed:"Edit",ok:"Got it",use:"Use recommendation",
   n1:(a,b2)=>`Equity changed from ${a} to ${b2}. The plan below was recalculated.`,n2:(a,b2)=>`Equity changed from ${a} to ${b2}. Your manual rules were not adjusted, please review.`,
   ex:`${pct(rk)}% risk per trade and a ${pct(dlp)}% daily loss limit allow at most ${Math.max(1,Math.floor(dlp/rk+1e-9))} losing entries before you stop.`};
  const cell=(l,v,s2)=>`<div><small>${l}</small><b>${v}</b>${s2?`<span>${s2}</span>`:""}</div>`,
  note=big?`<div class="rn">${(au?S.n1:S.n2)(fm(seen*k,c),fm(b*k,c))}<div class="row"><button class="btn" onclick="riskPlanAck()">${S.ok}</button>${au?"":`<button class="btn pri" onclick="riskPlanAuto()">${S.use}</button>`}</div></div>`:"",
  el=document.createElement("div");el.className="card rplan";
  el.innerHTML=`<div class="rph"><b>${S.t}</b><div class="seg2"><button class="${au?"on":""}" onclick="riskPlanMode(true)">${S.au}</button><button class="${au?"":"on"}" onclick="riskPlanMode(false)">${S.ma}</button></div></div>${note}
  <div class="rpg">${cell(S.eq,fm(b*k,c))}${cell(S.rp,fm(g.riskAmt*k,c),pct(g.risk)+"%")}${cell(S.mx,g.max||"-")}${cell(S.dl,fm(g.loss*k,c),au?pct(dlp)+"%":"")}${cell(S.tg,fm(g.profit*k,c),au?pct(gp)+"%":"")}<div><button class="btn" onclick="riskPlanEdit()">${S.ed}</button></div></div><small class="rx">${S.ex}</small>`;
  hero.after(el)}
}catch(e){}return r}})();

/* ===== Aturan risiko: rekomendasi dari equity + terapkan ke manual ===== */
(function(){if(typeof sRisk!=="function")return;const _s=sRisk;
window.riskApplyRec=function(){const b=eqAny();if(!(b>0))return;const rk=D.rules.risk>0?D.rules.risk:1,dlp=D.rules.dlp>0?D.rules.dlp:3,gp=D.rules.gp>0?D.rules.gp:10;
 D.rules.auto=false;D.rules.risk=rk;D.goals.dailyLoss=+(b*dlp/100).toFixed(2);D.goals.profit=+(b*gp/100).toFixed(2);D.rules.maxTrades=Math.max(1,Math.floor(dlp/rk+1e-9));D.rules.eqSeen=b;save();draw();toast(D.lang==="en"?"Applied":"Diterapkan")};
window.sRisk=function(){let h=_s.apply(this,arguments);try{const b=eqAny();if(b>0){const id=D.lang!=="en",c=cur(),k=FX(c),rk=D.rules.risk>0?D.rules.risk:1,dlp=D.rules.dlp>0?D.rules.dlp:3,gp=D.rules.gp>0?D.rules.gp:10;
 h+=`<div class="card rrec"><b>${id?"Rekomendasi dari equity":"Recommendation from equity"}</b><div class="rpg"><div><small>Equity</small><b>${fm(b*k,c)}</b></div><div><small>${id?"Risiko per trade":"Risk per trade"}</small><b>${fm(b*rk/100*k,c)}</b><span>${rk}%</span></div><div><small>${id?"Batas rugi harian":"Daily loss limit"}</small><b>${fm(b*dlp/100*k,c)}</b><span>${dlp}%</span></div><div><small>${id?"Target bulan":"Monthly target"}</small><b>${fm(b*gp/100*k,c)}</b><span>${gp}%</span></div></div><button class="btn pri" onclick="riskApplyRec()" style="width:100%;justify-content:center">${id?"Terapkan ke aturan manual":"Apply to manual rules"}</button><small class="rx">${id?"Angka manual memakai satuan USD. Aplikasi mengisinya otomatis dari equity saat ini.":"Manual values are in USD and filled from your current equity."}</small></div>`}}catch(e){}return h}})();

/* ===== Laporan PDF 2 halaman: cincin + grafik ===== */
window.repP=function(mode){const id=D.lang!=="en",L=(a,b)=>id?a:b,[a,b,lb]=rng(SC.p),ts=view().filter(r=>r.date>=a&&r.date<=b),z=stats(ts),c=cur(),cc=c==="CENT"?"USC":c,ag=aggr(z),ym={},sy={},st={},wd={};
z.cl.forEach((r,i)=>{const v=z.v[i];ym[r.date.slice(0,7)]=(ym[r.date.slice(0,7)]||0)+v;sy[r.symbol]=(sy[r.symbol]||0)+v;const w=new Date(r.date+"T00:00").getDay();wd[w]=(wd[w]||0)+v;const k=(r.strategy||"").trim();if(k){const o=st[k]||(st[k]={n:0,w:0,p:0});o.n++;if(v>0)o.w++;o.p+=v}});
const sumOnly=z.cl.length>0&&z.cl.every(r=>r.src==="mt5sum"),G="#0b7a4f",R="#b3302d",Au="#8a6d2e",TR="#e8e3d6",
tb=(h,rows)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`,
pn=v=>`<span class="${v>=0?"pos":"neg"}">${fm(v,c,1)}</span>`,
pf=z.pf===Infinity?"∞":z.pf.toFixed(2),mx=z.v.length?Math.max(...z.v):0,mi=z.v.length?Math.min(...z.v):0,
gp=z.v.filter(v=>v>0).reduce((x,y)=>x+y,0),gl=-z.v.filter(v=>v<0).reduce((x,y)=>x+y,0);
let cw=0,cl2=0,bw=0,bl=0;z.cl.forEach((r,i)=>{const v=z.v[i];if(!z.bz[i]&&v>0){cw++;cl2=0}else if(!z.bz[i]&&v<0){cl2++;cw=0}bw=Math.max(bw,cw);bl=Math.max(bl,cl2)});
let fee=0,swp=0;try{ts.forEach(r=>{fee+=V(Math.abs(r.commission||0),r.currency);swp+=V(r.swap||0,r.currency)})}catch(e){}
/* cincin */
const ring=(segs,ctr,sub)=>{const r=38,C=2*Math.PI*r;let o=0,sv="";segs.forEach(([p,col])=>{const l=Math.max(0,Math.min(1,p))*C;if(l>0){sv+=`<circle cx="50" cy="50" r="${r}" fill="none" stroke="${col}" stroke-width="10" stroke-dasharray="${l.toFixed(1)} ${(C-l).toFixed(1)}" stroke-dashoffset="${(-o).toFixed(1)}" transform="rotate(-90 50 50)"/>`;o+=l}});
 return`<div><svg viewBox="0 0 100 100" style="width:92px;height:92px"><circle cx="50" cy="50" r="${r}" fill="none" stroke="${TR}" stroke-width="10"/>${sv}<text x="50" y="55" text-anchor="middle" font-size="15" font-weight="600" fill="#222">${ctr}</text></svg><small>${sub}</small></div>`};
const tot=(z.wn+z.ln+z.be)||1,mnet=sum(view().filter(r=>r.result!=="Open"&&r.date.startsWith(ymd().slice(0,7))).map(r=>vr(r))),tgt=(()=>{try{return RG().profit*FX(c)}catch(e){return 0}})(),gpr=tgt>0?mnet/tgt:0;
const rings=`<div class="rings">${ring([[z.wr/100,G]],z.wr.toFixed(0)+"%",L("Win rate","Win rate"))}${ring([[gp+gl>0?gp/(gp+gl):0,G],[gp+gl>0?gl/(gp+gl):0,R]],pf,L("Profit factor","Profit factor"))}${ring([[z.wn/tot,G],[z.ln/tot,R],[z.be/tot,Au]],String(z.n),L("Menang / Kalah / BE","Win / Loss / BE"))}${tgt>0?ring([[Math.max(0,Math.min(1,gpr)),Au]],Math.round(gpr*100)+"%",L("Target bulan ini","Month target")):ring([[Math.min(1,z.dd&&z.net>0?z.net/(z.net+z.dd):1),Au]],z.dd?(z.net/z.dd).toFixed(1):"-",L("Recovery factor","Recovery factor"))}</div>`;
/* kurva equity */
const e=[0];z.v.forEach(v=>e.push(e.at(-1)+v));let eqs="";
if(e.length>2){const W=700,H=140,mn=Math.min(...e),sp=(Math.max(...e)-mn)||1,pt=e.map((v,i)=>[i/(e.length-1)*W,H-8-(v-mn)/sp*(H-16)]),d=pt.map((q,i)=>(i?"L":"M")+q[0].toFixed(1)+" "+q[1].toFixed(1)).join(" "),zy=H-8-(0-mn)/sp*(H-16);
 eqs=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:140px"><line x1="0" x2="${W}" y1="${zy}" y2="${zy}" stroke="#bbb" stroke-dasharray="4 4"/><path d="${d} L${W} ${H} L0 ${H}Z" fill="${Au}18"/><path d="${d}" fill="none" stroke="${Au}" stroke-width="2.2" stroke-linejoin="round"/></svg>`}
/* bar vertikal */
const bars=(arr,H=110,W=340)=>{if(!arr.length)return"";const n=arr.length,bwid=W/n,mxv=Math.max(0,...arr.map(x=>x[1])),mnv=Math.min(0,...arr.map(x=>x[1])),sp=(mxv-mnv)||1,y=v=>8+(mxv-v)/sp*(H-24),z0=y(0);
 return`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}px"><line x1="0" x2="${W}" y1="${z0}" y2="${z0}" stroke="#ccc"/>${arr.map(([l,v],i)=>{const yy=y(v),h=Math.max(Math.abs(yy-z0),v?1.5:0);return`<rect x="${(i*bwid+bwid*.18).toFixed(1)}" y="${v>=0?yy:z0}" width="${(bwid*.64).toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${v>=0?G:R}"/>${n<=12||i%Math.ceil(n/8)===0?`<text x="${(i*bwid+bwid/2).toFixed(1)}" y="${H-3}" text-anchor="middle" font-size="8" fill="#777">${l}</text>`:""}`}).join("")}</svg>`};
const dayArr=Object.entries(ag.d).sort().slice(-31).map(([k,v])=>[k.slice(8),v]),monArr=Object.entries(ym).sort().slice(-12).map(([k,v])=>[k.slice(2),v]),
 wn=id?["Min","Sen","Sel","Rab","Kam","Jum","Sab"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],wdArr=[1,2,3,4,5,6,0].map(i=>[wn[i],wd[i]||0]);
const hb=(arr)=>{const m=Math.max(1e-9,...arr.map(x=>Math.abs(x[1])));return arr.map(([l,v])=>`<div class="hb"><span>${esc(l)}</span><i style="width:${Math.max(3,Math.abs(v)/m*55)}%;background:${v>=0?G:R}"></i><b>${fm(v,c,1)}</b></div>`).join("")};
const kp=(l,v)=>`<div class="k"><small>${l}</small><b>${v}</b></div>`,
ks=[kp(t("net"),pn(z.net)),kp(t("win"),z.wr.toFixed(1)+"%"),kp(t("pf"),pf),kp(t("trades"),z.n),kp(t("ex"),pn(z.exp)),kp(t("aw"),pn(z.aw)),kp(t("al"),pn(z.al)),kp(t("dd"),fm(-z.dd,c,1)),
 kp(t("best"),pn(mx)),kp(t("worst"),pn(mi)),kp("W / L / BE",z.wn+" / "+z.ln+" / "+z.be),sumOnly?kp(L("Catatan","Note"),L("Data ringkasan","Summary data")):kp(L("Beruntun (M / K)","Streak (W / L)"),bw+" / "+bl),
 kp(L("Komisi","Commission"),fm(-fee,c,1)),kp("Swap",fm(swp,c,1)),kp(L("Rata-rata RR","Avg RR"),z.al?(Math.abs(z.aw/z.al)).toFixed(2):"-"),kp(L("Periode","Period"),esc(lb))];
const sc=scope==="all"?L("Semua","All")+" ("+cc+")":esc(D.accounts.find(q=>q.id===scope)?.name||"");
const kd0=(()=>{try{const k=DK();return k==="plan"?"real":k}catch(e){return"real"}})(),acs=D.accounts.filter(a=>(scope==="all"||a.id===scope)),ac1=acs.filter(a=>(a.ak||"real")===kd0),ids=new Set((ac1.length?ac1:acs).map(a=>a.id)),
cur2=i0=>(D.accounts.find(a=>a.id===i0)||{}).currency,
fl=(D.flows||[]).filter(f=>ids.has(f.account)&&f.date<=b).sort((p1,p2)=>p1.date<p2.date?-1:p1.date>p2.date?1:0),
fv=f=>{try{return V(f.amt,cur2(f.account))}catch(e){return f.amt}},dep=fl.filter(f=>f.amt>0).reduce((x,f)=>x+fv(f),0),wdw=-fl.filter(f=>f.amt<0).reduce((x,f)=>x+fv(f),0),eqNow=fm(eqAny()*FX(c),c),
flT=fl.length?tb([t("date"),L("Jenis","Type"),L("Jumlah","Amount"),L("Akun","Account"),L("Catatan","Note")],fl.slice(-10).map(f=>[f.date,`<span class="${f.amt>0?"pos":"neg"}">${f.amt>0?"Deposit":L("Penarikan","Withdrawal")}</span>`,`<span class="${f.amt>0?"pos":"neg"}">${f.amt>0?"+":"−"}${fm(Math.abs(fv(f)),c)}</span>`,esc((D.accounts.find(a=>a.id===f.account)||{}).name||""),esc(f.note||"")]))+(fl.length>10?`<p style="color:#777">${L("Menampilkan 10 terakhir dari","Showing latest 10 of")} ${fl.length}</p>`:""):`<p style="color:#777">${L("Belum ada riwayat deposit atau penarikan.","No deposit or withdrawal history yet.")}</p>`,
fundBlock=`<div class="ch"><h2>${L("Riwayat dana &amp; equity","Fund history &amp; equity")}</h2><div class="kg" style="margin:4px 0 8px">${kp(L("Equity / saldo sekarang","Current equity / balance"),eqNow)}${kp(L("Total deposit","Total deposits"),fm(dep,c))}${kp(L("Total penarikan","Total withdrawals"),fm(wdw,c))}${kp(L("Transaksi dana","Fund transactions"),fl.length)}</div>${flT}</div>`;
const Z=v=>(v===0||v==="0"||v===""||v==null)?"–":v,N=(mode==="print"||!mode)&&!window.__repN?2:(window.__repN||5),
sum7=[kp(t("net"),pn(z.net)),kp(t("win"),z.wr.toFixed(1)+"%"),kp(t("pf"),pf),kp(t("ex"),pn(z.exp)),kp(t("trades"),z.n),kp("W/L/BE",z.wn+"/"+z.ln+"/"+z.be),kp(t("dd"),fm(-z.dd,c,1))],
notes=Object.entries(D.notesD||{}).filter(([k])=>k>=a&&k<=b).sort(),closed=ts.filter(r=>r.result!=="Open"),
hrow=r=>[r.date,esc(r.symbol),Z(r.side),Z(r.lot),Z(r.entry),Z(r.exit),outc(r),pn(vr(r))],hh=[t("date"),t("symbol"),t("side"),t("lot"),t("entry"),t("exit"),"Result","Net"],
hd=(sub,n)=>`<div class="rh"><div><h1>DILLORA</h1><small>${sub}</small></div><div style="text-align:right"><b>${esc(D.profile.name)}</b><small>@${esc(D.profile.username)}${n?" · "+n+"/"+N:""}</small></div></div><p class="meta">${esc(lb)} · ${sc} · ${ymd()} · ${kLbl()} · ${L("Equity","Equity")} ${eqNow}</p>`,
sm={};z.cl.forEach((r,i)=>{const o=sm[r.symbol]||(sm[r.symbol]={n:0,w:0,p:0});o.n++;if(z.v[i]>0)o.w++;o.p+=z.v[i]});
let secs;
if(N===2){const histAll=`<h2>${t("Trade History")}</h2>`+tb(hh,srt(ts).slice(0,400).map(hrow));
secs=[`${hd(t("rep"))}<div class="sum7">${sum7.join("")}</div>${fundBlock}
<div class="two"><div><h2>${t("bymonth")}</h2>${tb([t("date"),"PNL"],Object.entries(ym).sort().map(([k,v])=>[k,pn(v)]))}</div><div><h2>${t("byw")}</h2>${tb([t("date"),"PNL"],Object.entries(ag.w).sort().map(([k,v])=>[wl(k),pn(v)]))}</div></div>
<div class="two"><div><h2>${t("byd")}</h2>${tb([t("date"),"PNL"],Object.entries(ag.d).sort().map(([k,v])=>[k,pn(v)]))}</div><div><h2>${t("bysym")}</h2>${tb([t("symbol"),"PNL"],Object.entries(sy).sort((p1,p2)=>p2[1]-p1[1]).map(([k,v])=>[esc(k),pn(v)]))}</div></div>
${Object.keys(st).length?`<h2>${t("bystr")}</h2>`+tb([L("Strategi","Strategy"),t("trades"),t("win"),"PNL"],Object.entries(st).sort((p1,p2)=>p2[1].p-p1[1].p).map(([k,o])=>[esc(k),o.n,Math.round(o.w/o.n*100)+"%",pn(o.p)])):""}
${notes.length?`<h2>${t("repn")}</h2>`+tb([t("date"),t("notes")],notes.map(([k,v])=>[k,esc(v)])):""}${histAll}`,
`${hd(L("Grafik &amp; statistik","Charts &amp; statistics"))}${eqs}${rings}<div class="kg">${ks.join("")}</div>
<div class="ch"><h2>${L("PNL per hari","PNL per day")}</h2>${bars(dayArr,100,700)}</div>
<div class="three"><div class="ch"><h2>${L("PNL per bulan","PNL per month")}</h2>${bars(monArr,100)}</div><div class="ch"><h2>${L("PNL per hari dalam seminggu","PNL by weekday")}</h2>${bars(wdArr,100)}</div></div><p class="ft">DILLORA · Trading Journal${kSfx()}</p>`]}
else{
const b0=eqAny(),k0=FX(c),rk=D.rules.risk>0?D.rules.risk:1,dlp=D.rules.dlp>0?D.rules.dlp:3,gpp=D.rules.gp>0?D.rules.gp:10,mxe=D.rules.maxTrades>0?D.rules.maxTrades:Math.max(1,Math.floor(dlp/rk+1e-9)),
rc=(l,v,s2)=>`<div class="k"><small>${l}</small><b>${v}</b>${s2?`<small>${s2}</small>`:""}</div>`,
plan=b0>0?`<div class="ch"><h2>${L("Rencana risiko dari equity","Risk plan from equity")}</h2><div class="kg" style="margin:4px 0">${rc("Equity",fm(b0*k0,c))}${rc(L("Risiko per trade","Risk per trade"),fm(b0*rk/100*k0,c),rk+"%")}${rc(L("Batas rugi harian","Daily loss limit"),fm(b0*dlp/100*k0,c),dlp+"%")}${rc(L("Target bulan","Monthly target"),fm(b0*gpp/100*k0,c),gpp+"%")}</div><small style="color:#777">${L("Maks entry per hari","Max entries per day")}: ${mxe}</small></div>`:"",
ranked=closed.map(r=>[r,vr(r)]).sort((p1,p2)=>p2[1]-p1[1]),top5=ranked.filter(x=>x[1]>0).slice(0,3),bot5=ranked.filter(x=>x[1]<0).slice(-3).reverse(),
tr=x=>[x[0].date,esc(x[0].symbol),Z(x[0].side),pn(x[1])];
secs=[
`${hd(L("Ringkasan","Summary"),1)}${eqs}${rings}<div class="kg">${ks.join("")}</div>`,
`${hd(L("Performa","Performance"),2)}<div class="ch"><h2>${L("PNL per hari","PNL per day")}</h2>${bars(dayArr,120,700)}</div>
<div class="three"><div class="ch"><h2>${L("PNL per bulan","PNL per month")}</h2>${bars(monArr,100)}</div><div class="ch"><h2>${L("PNL per hari dalam seminggu","PNL by weekday")}</h2>${bars(wdArr,100)}</div></div>
<div class="two"><div><h2>${t("bymonth")}</h2>${tb([t("date"),"PNL"],Object.entries(ym).sort().slice(-8).map(([k,v])=>[k,pn(v)]))}</div><div><h2>${t("byw")}</h2>${tb([t("date"),"PNL"],Object.entries(ag.w).sort().slice(-8).map(([k,v])=>[wl(k),pn(v)]))}</div></div>`,
`${hd(L("Instrumen, strategi &amp; harian","Symbols, strategies &amp; daily"),3)}<div class="two"><div><h2>${t("bysym")}</h2>${tb([t("symbol"),t("trades"),t("win"),"PNL"],Object.entries(sm).sort((p1,p2)=>p2[1].p-p1[1].p).slice(0,10).map(([k,o])=>[esc(k),o.n,Math.round(o.w/o.n*100)+"%",pn(o.p)]))}</div>
<div><h2>${t("bystr")}</h2>${Object.keys(st).length?tb([L("Strategi","Strategy"),t("trades"),t("win"),"PNL"],Object.entries(st).sort((p1,p2)=>p2[1].p-p1[1].p).slice(0,10).map(([k,o])=>[esc(k),o.n,Math.round(o.w/o.n*100)+"%",pn(o.p)])):`<p style="color:#777">${L("Belum ada strategi yang diisi.","No strategy filled in yet.")}</p>`}</div></div>
<h2>${t("byd")}</h2>${tb([t("date"),"PNL"],Object.entries(ag.d).sort().slice(-24).map(([k,v])=>[k,pn(v)]))}`,
`${hd(t("Trade History"),4)}${tb(hh,srt(ts).slice(0,34).map(hrow))}${ts.length>34?`<p style="color:#777">+${ts.length-34} ${L("trade lainnya ada di aplikasi","more trades are in the app")}</p>`:""}`,
`${hd(L("Dana, catatan &amp; evaluasi","Funds, notes &amp; review"),5)}${fundBlock}${plan}<div class="two"><div><h2>${L("Trade terbaik","Best trades")}</h2>${top5.length?tb([t("date"),t("symbol"),t("side"),"Net"],top5.map(tr)):"–"}</div><div><h2>${L("Trade terburuk","Worst trades")}</h2>${bot5.length?tb([t("date"),t("symbol"),t("side"),"Net"],bot5.map(tr)):"–"}</div></div>
<h2>${t("repn")}</h2>${notes.length?tb([t("date"),t("notes")],notes.slice(-5).map(([k,v])=>[k,esc(v)])):`<p style="color:#777">${L("Belum ada catatan harian pada periode ini.","No daily notes in this period.")}</p>`}<p class="ft">DILLORA · Trading Journal${kSfx()}</p>`]}
$("#rep")?.remove();const el=document.createElement("div");el.id="rep";el.innerHTML=secs.map(x=>`<section class="pp">${x}</section>`).join("");
document.body.appendChild(el);closeS();if(mode==="png"||mode==="pdf"){repExport(el,mode);return}window.onafterprint=()=>$("#rep")?.remove();setTimeout(()=>window.print(),150)};

/* ===== Import MT5: arah SELL/BUY, jendela waktu, dan pencocokan dengan laporan ===== */
(function(){const _p=window.mt5Parse;if(typeof _p!=="function")return;
window.mt5Parse=function(txt){const P=_p(txt);if(!P)return P;try{
 const m=txt.match(/window\.__report\s*=\s*/),s0=txt.slice(m.index+m[0].length),R=JSON.parse(s0.slice(0,s0.indexOf("</scr"+"ipt>")).trim().replace(/;$/,"")),
 by=a=>{const o={};(a||[]).forEach(q=>{if(q&&q.y)o[q.x]=+q.y[0]||0});return o},
 Pp=by(R.profitMoney.profit),Pl=by(R.profitMoney.loss),Wp=by(R.profitDeals.profit),Wl=by(R.profitDeals.loss),Lg=by((R.longShort||{}).long),Sh=by((R.longShort||{}).short),
 id=D.lang!=="en",xs=[];
 [...new Set([...Object.keys(Pp),...Object.keys(Pl),...Object.keys(Wp),...Object.keys(Wl)])].map(Number).sort((a,b)=>a-b).forEach(x=>{let p=Pp[x]||0,q=Pl[x]||0,w=Math.round(Wp[x]||0),l=Math.round(Wl[x]||0);if(p>0&&w<1)w=1;if(q<0&&l<1)l=1;if(w||l)xs.push(x)});
 if(xs.length===P.days.length){const tot=R.longShortTotal||{};P.days.forEach((d,i)=>{const x=xs[i],lg=Lg[x]||0,sh=Sh[x]||0,hh=new Date(x*1000).getUTCHours(),h2=(hh+Math.round(((R.profitMoney.period)||10800)/3600))%24,pad=v=>String(v).padStart(2,"0"),n=d.w+d.l;
  d.side=lg&&!sh?"BUY":sh&&!lg?"SELL":(!lg&&!sh?(tot.long===0&&tot.short>0?"SELL":(tot.short===0&&tot.long>0?"BUY":"")):"");
  d.note=(id?"Import ringkasan MT5. Jendela ":"MT5 summary import. Window ")+pad(hh)+":00–"+pad(h2)+":00"+(id?" (waktu server broker). ":" (broker server time). ")+((d.w>1||d.l>1)?(id?"Nilai ini rata-rata dari "+n+" trade di jendela itu, karena laporan tidak memuat rincian per trade.":"This is the average of "+n+" trades in that window; the report has no per-trade detail."):(id?"Nilai trade ini tepat.":"This trade value is exact."))});}
 {const per=(R.profitMoney.period)||10800,bc=((R.balance||{}).chart||[]).filter(q=>q&&q.y).sort((a,b)=>a.x-b.x),cand=[],pd=v=>String(v).padStart(2,"0");let prev=0;
  bc.forEach(q=>{const b=+q.y[0]||0,st=q.x-per,pl=(Pp[st]||0)+(Pl[st]||0),fv=Math.round((b-prev-pl)*100)/100;if(Math.abs(fv)>=.01){const h1=new Date(st*1000).getUTCHours(),h2=(h1+Math.round(per/3600))%24;cand.push({date:new Date(st*1000).toISOString().slice(0,10),amt:fv,win:pd(h1)+":00–"+pd(h2)+":00"})}prev=b});
  const sm=R.summary||{},dd=sm.deposit?+sm.deposit[0]||0:0,dn=sm.deposit?+sm.deposit[1]||0:0,ww=sm.withdrawal?+sm.withdrawal[0]||0:0,wn=sm.withdrawal?+sm.withdrawal[1]||0:0,
  pick=(arr,target,cnt)=>{if(!(target>0))return[];const tol=Math.max(.05,target*.01),q=arr.slice().sort((x,y)=>Math.abs(y.amt)-Math.abs(x.amt));
   for(let k=Math.min(cnt||q.length,q.length);k>=1;k--){const sub=q.slice(0,k);if(Math.abs(sub.reduce((x,y)=>x+Math.abs(y.amt),0)-target)<=tol)return sub}
   return Math.abs(q.reduce((x,y)=>x+Math.abs(y.amt),0)-target)<=tol?q:null},
  dp=pick(cand.filter(x=>x.amt>0),dd,dn),wp=pick(cand.filter(x=>x.amt<0),ww,wn),fl=[],
  nt=(x,n)=>(x.amt>0?(id?"Setoran MT5":"MT5 deposit"):(id?"Penarikan MT5":"MT5 withdrawal"))+" · "+(id?"jendela ":"window ")+x.win+(id?" (waktu server broker, tanggal dari grafik saldo)":" (broker server time, date from balance chart)")+(n>1?(id?" · gabungan "+n+" transaksi di jendela yang sama":" · "+n+" transactions in the same window"):"");
  if(dd>0){if(dp&&dp.length){const extra=Math.max(0,dn-dp.length);dp.forEach((x,i)=>fl.push({date:x.date,amt:Math.abs(x.amt),win:x.win,note:nt(x,i===0&&dp.length===1?dn:1)}))}else fl.push({date:P.from,amt:dd,win:"",note:id?"Total "+(dn||"?")+" setoran dari laporan MT5 (rincian per tanggal tidak tersedia)":"Total "+(dn||"?")+" deposits from MT5 report (per-date details not available)"})}
  if(ww>0){if(wp&&wp.length)wp.forEach((x,i)=>fl.push({date:x.date,amt:-Math.abs(x.amt),win:x.win,note:nt(x,i===0&&wp.length===1?wn:1)}));else fl.push({date:P.to,amt:-ww,win:"",note:id?"Total "+(wn||"?")+" penarikan dari laporan MT5 (rincian per tanggal tidak tersedia)":"Total "+(wn||"?")+" withdrawals from MT5 report (per-date details not available)"})}
  fl.sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:0);if(fl.length)P.fl=fl}
 const ls=R.longShortIndicators||{},sm=(a)=>(a||[]).reduce((x,y)=>x+(+y||0),0);
 P.chk={net:(R.profitTotal.profit||0)+(R.profitTotal.loss||0),gp:R.profitTotal.profit,gl:R.profitTotal.loss,trades:sm(ls.trades),wins:sm(ls.win_trades),pf:(R.summaryIndicators||{}).profit_factor,bal:R.balance&&R.balance.balance,dep:R.summary&&R.summary.deposit?R.summary.deposit[0]:0}}catch(e){}return P};
 const _s=window.mt5Sheet;if(typeof _s==="function")window.mt5Sheet=function(P){const r=_s.apply(this,arguments);try{if(!P||!P.chk)return r;const c=P.chk,id=D.lang!=="en",f=v=>fm(v,P.ccy,1),gp=P.days.reduce((x,d)=>x+d.p,0),gl=P.days.reduce((x,d)=>x+d.q,0),ok=(a,b,t=.011)=>Math.abs((a||0)-(b||0))<=t,
 rows=[["Net PNL",f(c.net),f(P.net),ok(c.net,P.net)],[id?"Profit kotor":"Gross profit",f(c.gp),f(gp),ok(c.gp,gp)],[id?"Rugi kotor":"Gross loss",f(c.gl),f(gl),ok(c.gl,gl)],[id?"Jumlah trade":"Trades",c.trades,P.n,c.trades===P.n],[id?"Menang":"Wins",c.wins,P.w,c.wins===P.w],
 ["Profit factor",(c.pf||0).toFixed(2),Math.abs(gl)>0?(gp/Math.abs(gl)).toFixed(2):"∞",Math.abs(gl)>0?ok(c.pf,gp/Math.abs(gl),.02):true],[id?"Saldo akhir":"Final balance",f(c.bal),f(P.bal),ok(c.bal,P.bal)],[id?"Setoran":"Deposit",f(c.dep),f(P.dep),ok(c.dep,P.dep)]].concat(P.fl?[[id?"Tanggal setoran / tarik":"Deposit / withdrawal dates","—",P.fl.map(x=>x.date+(x.win?" "+x.win:"")+" ("+(x.amt>0?"+":"")+f(x.amt)+")").join(" · "),true]]:[]),
 all=rows.every(x=>x[3]),el=document.createElement("div");el.className="card chk";
 el.innerHTML=`<b>${id?"Pencocokan dengan laporan MT5":"Check against the MT5 report"} ${all?"✓":"⚠"}</b><table><tr><th></th><th>MT5</th><th>Dillora</th><th></th></tr>${rows.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td><td>${x[3]?"✓":"⚠"}</td></tr>`).join("")}</table><small>${id?"Total, jumlah trade, dan PNL per jendela 3 jam selalu cocok. Rincian per trade di dalam satu jendela tidak ada di laporan ini.":"Totals, trade counts and PNL per 3-hour window always match. Per-trade detail inside one window is not in this report."}</small>`;
 const bt=document.querySelector('.sheet button[onclick*="mt5Go"]');(bt?bt.parentNode:document.querySelector(".sheet")).insertBefore(el,bt||null)}catch(e){}return r}})();

/* ===== Strategi tambahan + Break-even di form transaksi ===== */
(function(){try{if(typeof STRATS==="object"&&!STRATS["Metode populer"]){STRATS["Metode populer"]=["Smart Money Concept (SMC)","Inner Circle Trader (ICT)","Alchemist","Astrodox","SnR (Support & Resistance)","Quasimodo (QM)","SBR / RBS (Support-Resistance Flip)","CRT (Candle Range Theory)","Wyckoff Method","Volume Spread Analysis (VSA)","Market Profile","Price Action Murni"];
  const nz=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,""),ex=new Set(Object.entries(STRATS).filter(([k])=>k!=="Metode populer").flatMap(([,v])=>v).map(nz));STRATS["Metode populer"]=STRATS["Metode populer"].filter(x=>!ex.has(nz(x)))}}catch(e){}
 const _t=window.tradeSheet;if(typeof _t==="function")window.tradeSheet=function(id,dt){const r=_t.apply(this,arguments);try{const f=document.querySelector("#tf");if(!f||f.be)return r;const rr=D.trades.find(x=>x.id===id)||{},en=D.lang==="en",tp=f.querySelector("[name=tp]").closest(".f"),el=document.createElement("div");el.className="f w";
  el.innerHTML=`<label>${en?"Break-even price":"Harga break-even (BE)"}</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input name="be" inputmode="decimal" value="${rr.be||""}" style="flex:1" placeholder="${en?"price where SL moved to entry":"harga saat SL digeser ke entry"}"><button type="button" class="btn" onclick="const f=document.querySelector('#tf');f.be.value=f.entry.value;f.entry.dispatchEvent(new Event('input',{bubbles:true}))">= Entry</button></div><small class="mu">${en?"Optional. Fill it if you moved SL to break-even. Choose BE under Result if the trade closed at break-even.":"Opsional. Isi jika SL digeser ke break-even. Pilih BE di Hasil kalau posisi ditutup di break-even."}</small>`;tp.after(el)}catch(e){}return r};
 const _x=window.XK;if(typeof _x==="function")window.XK=function(r,g,o){const x=_x.apply(this,arguments),v=g("be");x.be=v!==""?num(v):0;return x};
 const _d=window.detail;if(typeof _d==="function")window.detail=function(id){const r=_d.apply(this,arguments);try{const t0=D.trades.find(x=>x.id===id);if(t0&&t0.be){const fg=document.querySelector(".sheet .fg");if(fg){const d=document.createElement("div");d.className="f";d.innerHTML=`<label>Break-even</label><b>${t0.be}</b>`;fg.appendChild(d)}}}catch(e){}return r}})();

/* SL+ : SL di sisi profit bukan risiko, jadi saran lot/peringatan risiko tidak ditampilkan */
(function(){const _g=window.sugH;if(typeof _g!=="function")return;window.sugH=function(a,o){try{if(o&&o.sl&&o.entry&&(o.side==="SELL"?o.sl<o.entry:o.sl>o.entry))return""}catch(e){}return _g.apply(this,arguments)}})();

/* ===== Unduh langsung laporan: PNG (1 file per halaman) atau PDF ===== */
window.mkPdf=function(pg){const enc=new TextEncoder(),parts=[],off=[];let len=0;const push=b=>{const u=typeof b==="string"?enc.encode(b):b;parts.push(u);len+=u.length},PW=595.28,PH=841.89,n=pg.length;
 push("%PDF-1.4\n");off[1]=len;push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");off[2]=len;push(`2 0 obj\n<< /Type /Pages /Count ${n} /Kids [${pg.map((_,i)=>(3+i*3)+" 0 R").join(" ")}] >>\nendobj\n`);
 pg.forEach((p,i)=>{const po=3+i*3,co=4+i*3,io=5+i*3,sc=Math.min(1,1123/(p.h/2)),w=p.w/2*.75*sc,h=p.h/2*.75*sc,cs=`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} 0 ${(PH-h).toFixed(2)} cm /Im0 Do Q`;
  off[po]=len;push(`${po} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Contents ${co} 0 R /Resources << /XObject << /Im0 ${io} 0 R >> >> >>\nendobj\n`);
  off[co]=len;push(`${co} 0 obj\n<< /Length ${cs.length} >>\nstream\n${cs}\nendstream\nendobj\n`);
  off[io]=len;push(`${io} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpg.length} >>\nstream\n`);push(p.jpg);push("\nendstream\nendobj\n")});
 const xo=len,tot=3+n*3;push(`xref\n0 ${tot}\n0000000000 65535 f \n`+off.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${tot} /Root 1 0 R >>\nstartxref\n${xo}\n%%EOF`);
 return new Blob(parts,{type:"application/pdf"})};
window.repExport=async function(el,kind){const files=[],pages=[];try{
 let css="";for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs){if(r.media&&/print/.test(r.media.mediaText)){for(const q of r.cssRules)if(q.selectorText&&q.selectorText.includes("#rep"))css+=q.cssText}}}
 css+=".pos{color:#0b7a4f}.neg{color:#b3302d}#rep table{border-collapse:collapse;width:100%}#rep td,#rep th{text-align:left;border-bottom:1px solid #eee}#rep h1{margin:0}#rep p{margin:6px 0}#rep .pp{padding:0}";
 const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);el.style.cssText="position:fixed;left:-9999px;top:0;display:block;width:722px;background:#fff;color:#111;font:12px/1.45 Inter,system-ui,sans-serif";
 const secs=[...el.querySelectorAll(".pp")],hs=secs.map(x=>Math.max(1123,x.offsetHeight+72));st.remove();
 for(let i=0;i<secs.length;i++){const h=kind==="pdf"?Math.max(1123,hs[i]):hs[i],xml=new XMLSerializer().serializeToString(secs[i]),
  svg=`<svg xmlns="http://www.w3.org/2000/svg" width="794" height="${h}"><foreignObject x="0" y="0" width="794" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" id="rep" style="width:794px;height:${h}px;box-sizing:border-box;padding:36px;background:#fff;color:#111;font:12px/1.45 Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"><style>${css}</style>${xml}</div></foreignObject></svg>`,
  im=await new Promise((res,rej)=>{const m=new Image();m.onload=()=>res(m);m.onerror=rej;m.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}),
  cv=document.createElement("canvas");cv.width=1588;cv.height=h*2;const x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,cv.width,cv.height);x.scale(2,2);x.drawImage(im,0,0);
  if(kind==="pdf"){const bl=await new Promise(r=>cv.toBlob(r,"image/jpeg",.92));pages.push({jpg:new Uint8Array(await bl.arrayBuffer()),w:cv.width,h:cv.height})}
  else files.push(new File([await new Promise(r=>cv.toBlob(r,"image/png"))],"DILLORA-Laporan-"+(i+1)+".png",{type:"image/png"}))}
 el.remove();if(kind==="pdf")files.push(new File([mkPdf(pages)],"DILLORA-Laporan.pdf",{type:"application/pdf"}));
 const mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
 if(mob&&navigator.canShare&&navigator.canShare({files})){try{await navigator.share({files});return files}catch(e){}}
 for(const f of files){const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();await new Promise(r=>setTimeout(r,600))}
 try{toast(D.lang==="en"?"Downloaded":"Terunduh")}catch(e){}}catch(e){el.remove();try{toast(D.lang==="en"?"Export failed":"Gagal membuat file")}catch(_){}}return files};
window.repPNG=function(el){return repExport(el,"png")};
/* sheet laporan: pilihan 2 / 5 halaman + tombol unduh langsung */
(function(){const _r=window.repS;if(typeof _r!=="function")return;window.repS=function(){const r=_r.apply(this,arguments);try{const sh=document.querySelector(".sheet"),bp=sh&&sh.querySelector('button[onclick="repP()"]');if(!bp)return r;const id=D.lang!=="en";window.__repN=window.__repN||5;
 sh.querySelectorAll('button[onclick*="png"]').forEach(x=>x.remove());
 const w=document.createElement("div");w.innerHTML=`<small class="mu">${id?"Jumlah halaman":"Pages"}</small><div class="chips" style="margin:6px 0 10px"><button type="button" class="chip ${window.__repN===2?"on":""}" onclick="window.__repN=2;this.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===this))">${id?"Ringkas (2)":"Short (2)"}</button><button type="button" class="chip ${window.__repN===5?"on":""}" onclick="window.__repN=5;this.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===this))">${id?"Lengkap (5)":"Full (5)"}</button></div><div class="row" style="gap:8px;flex-wrap:nowrap"><button class="btn pri" style="flex:1;justify-content:center" onclick="repP('pdf')">${id?"Unduh PDF":"Download PDF"}</button><button class="btn pri" style="flex:1;justify-content:center" onclick="repP('png')">${id?"Unduh PNG":"Download PNG"}</button></div>`;
 bp.before(w);bp.className="btn";bp.textContent=id?"Cetak (teks bisa dipilih)":"Print (selectable text)";bp.style.marginTop="8px"}catch(e){}return r}})();

/* ===== Riwayat dana: deposit, penarikan, dan saldo awal ditampilkan terpisah ===== */
window.hist=function(){const id=D.lang!=="en",ac=x=>D.accounts.find(a=>a.id===x),dep=[],wd=[],opn=[],c=cur();let legacy=false;
 (D.flows||[]).forEach(f=>{const a=ac(f.account);if(!(a&&accVis(a)&&(scope==="all"||a.id===scope)))return;if(f.src==="mt5sum"&&/tidak tersedia|not available/i.test(f.note||""))legacy=true;(f.amt>=0?dep:wd).push({d:f.date||"",k:f.amt>=0?"dep":"wd",a,v:f.amt,id:f.id,n:f.note})});
 D.accounts.filter(a=>(scope==="all"||a.id===scope)&&accVis(a)&&a.balance).forEach(a=>opn.push({d:a.opened||D.trades.filter(r=>r.account===a.id).map(r=>r.date).sort()[0]||"",k:"opn",a,v:a.balance}));
 const by=(x,y)=>y.d.localeCompare(x.d),tot=L=>sum(L.map(e=>V(e.v,e.a.currency))),tin=tot(dep)+tot(opn),tout=-tot(wd),
 row=e=>`<div class="trow"><div class="sym">${e.k==="dep"?"＋":e.k==="wd"?"−":"★"}</div><div class="g"><b>${esc(e.a.name)}</b><small>${e.d||"-"}${e.n?" · "+esc(e.n):""}</small></div><b class="${e.v>=0?"pos":"neg"}">${e.v<0?"−":""}${fm(Math.abs(e.v),e.a.currency)}</b>${e.id?`<button class="ib" style="width:34px;height:34px" onclick="delF('${e.id}',this)">✕</button>`:""}</div>`,
 sec=(title,L,sub,empty)=>`<div class="fsec"><b>${title}</b><small>${L.length?L.length+" "+(id?"transaksi":"entries")+" · "+sub:""}</small></div>${L.length?L.sort(by).map(row).join(""):`<div class="mu" style="padding:8px 2px 14px">${empty}</div>`}`;
 return`<div class="kpis p3" style="grid-template-columns:1fr 1fr"><div class="card"><small>${t("tin")}</small><b class="pos">${fm(tin,c)}</b></div><div class="card"><small>${t("tout")}</small><b class="neg">${fm(tout,c)}</b></div></div>`+
 (legacy?`<div class="rn" style="margin:10px 0"><b>${id?"Data setoran dari import lama":"Deposits from an older import"}</b><br>${id?"Tanggalnya belum akurat. Import ulang file MT5 yang sama, dan riwayat lama otomatis diganti dengan tanggal yang terpisah per setoran dan penarikan.":"Dates are not accurate. Import the same MT5 file again; old entries are replaced with separate dated deposits and withdrawals."}</div>`:"")+
 sec(id?"Deposit":"Deposits",dep,fm(tot(dep),c),id?"Belum ada deposit.":"No deposits yet.")+sec(id?"Penarikan":"Withdrawals",wd,fm(-tot(wd),c),id?"Belum ada penarikan.":"No withdrawals yet.")+(opn.length?sec(id?"Saldo awal":"Opening balance",opn,fm(tot(opn),c),""):"")};
