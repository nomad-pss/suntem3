/* Episodul 34: Caserolele mamei (toți trei, cu mama Andrei; returnarea caserolelor).
   47 de caserole în total: 46 ajung la mama, una rămâne la pisică. Cele 46 se întorc pline, deci acasă sunt iar 47.
   Folosește ep2, ep3, andru, ep10, viu, ep28, ep32, ep33 (mama33). */
DUR=31;
CUT={ce:2.5,buf:4.7,nr:7,cap:10.6,pis:13.2,usa:15.6,una:18,lampa:20.4,manc:23.4,fin:26.2};
REPLICI=[['mama',.4,1],['andra',CUT.ce+.3,.8],['andru',CUT.nr+.3,.8],['andra',CUT.usa+.3,1],['mama',CUT.una+.4,.9],['andru',CUT.lampa+1.7,.8],['mama',CUT.manc+.4,1]];
/* ---------- RECUZITĂ ---------- */
const COL34=['#ff8a94','#ffd769','#8fd19e','#c79be8','#ffb27a'];
function cas34(x,y,s,i,{r=0,plin=0,capac=0,col}={}){G(x,y,r,s,()=>{const k=col||COL34[i%5];if(plin)for(let q=0;q<3;q++)sarma(-62+q*62,-108,.62,sin(i+q)*.2);P('M-112,-86 L112,-86 L94,0 L-94,0Z',k,9);if(plin){R(-88,-72,176,62,10,'#fff6e0',0);for(let q=0;q<3;q++)sarma(-56+q*56,-40,.46,sin(i*3+q)*.25);}else P('M-78,-62 L-70,-22',null,7,'rgba(255,255,255,.7)');R(-124,-100,248,24,10,'#fff',8);if(capac)R(-130,-122,260,30,12,'#4f9bff',8);});}
function turn34(x,y,n,s,t,pl){for(let i=0;i<n;i++)cas34(x+sin(t*1.8+i*.22)*i*2.2,y-i*96*s,s,i,{r:sin(t*1.8+i*.22)*.025,plin:pl>i});}
function cara34(t,o,pl){G(400,1270,0,.8,()=>{andruBody();andruHead(o);});turn34(400,1660,21,.8,t,pl);withArm(BLUE,()=>{arm(262,1440,308,1630,-46,20);arm(538,1440,492,1630,46,20);});hand(306,1634);hand(494,1634,PI);}
function dulap34(x,y,u,desc){G(x,y,0,1,()=>{R(-250,-640,500,900,14,'#b87848',12);R(-222,-612,444,844,8,'#5a3524',7);if(!desc){for(const q of[-1,1])G(q*113,-190,q*sin(u*34)*.012,1,()=>{R(-107,-418,214,836,8,'#d99a6c',9);E(-q*72,0,15,15,'#fff6e8',6);});cas34(-60,-606,.42,1,{r:-.2});P('M-6,-100 L30,-86 L-4,-60Z','#ff8a94',6);}});}
function mama34(o){mama33(o);}
function usa34(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e9dcc4');g.addColorStop(1,'#cdb994');c.fillStyle=g;c.fillRect(-500,-500,2100,3100);c.fillStyle='#a88a62';c.fillRect(-500,1640,2100,1200);P('M-500,1640 L1600,1640',null,9);R(560,520,520,1130,12,'#7a4a34',13);R(610,570,420,1080,6,'#f4ead6',7);}
function pis34(x,y,s,t,o){G(x,y,0,s,()=>{cat(0,0,1,{t,judge:1,...o});P('M-196,40 L196,40 L164,214 L-164,214Z','#7fc4ff',9);P('M-150,72 L-136,172',null,8,'rgba(255,255,255,.75)');R(-212,18,424,34,12,'#4f9bff',9);});}

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT;
  if(t<C.ce){const u=t;shotCam(u,540,1050,1.02,()=>{living(t,{notree:1,night:1});G(320,1180,0,1,()=>{torso();head({eye:['open','open'],gx:.7,gy:-.3,mouth:'smile'});});const k=back(prog(u,.05,.3));G(780,900,.03,k,()=>{E(0,0,236,236,'#ffd9e0',12);c.save();c.beginPath();c.arc(0,0,230,0,7);c.clip();G(0,40,0,.98,()=>mama34({eye:['happy','happy'],mouth:'smile',browUp:8}));c.restore();R(-120,196,240,70,24,'#fff',7);txt('MAMA',0,233,46,{ol:0,f:RED});});});caption(['„Îmi aduci',{s:'CASEROLELE?”',f:YEL}],t,0,240,114);}
  else if(t<C.buf){const u=t-C.ce;shotCam(u,540,1060,1.02,()=>{living(t,{notree:1,night:1});dulap34(790,1380,t,0);G(270,1200,0,.96,()=>{torso();head({eye:['open','open'],gx:u>1.1?.9:0,mouth:u>1.1?'wobble':'smile',browUp:12});});});caption(['Andra: „Ce',{s:'CASEROLE?”',f:YEL}],t,C.ce+.06,240,116);}
  else if(t<C.nr){const u=t-C.buf;shotCam(u,540,1060,1.02,()=>{living(t,{notree:1,night:1});dulap34(790,1380,t,1);G(270,1200,0,.96,()=>{torso();head({eye:['tiny','tiny'],gx:.8,mouth:'o',browUp:20});});
      for(let i=0;i<34;i++){const v=u-i*.035;if(v<0)continue;const L=Math.floor(i/6),tx=90+(i%6)*180+(L%2)*70,ty=1880-L*88,k=Math.min(1,v/.75);cas34(lerp(790+sin(i*4)*110,tx,eo(k)),lerp(900+(i*53)%380,ty,k*k),.92,i,{r:(1-k)*(i%2?4:-4)+sin(i*7)*.16});}});caption([{s:'ACELEA.',f:YEL}],t,C.buf+.5,290,170);}
  else if(t<C.cap){const u=t-C.nr,o=u>1.7;shotCam(u,540,1060,1.02,()=>{living(t,{notree:1,night:1});G(540,1130,0,1.05,()=>{andruBody();andruHead({eye:o?['tiny','tiny']:['open','open'],gy:.5,mouth:o?'flat':'proud',glasses:1,browUp:o?14:4});});
      for(let i=0;i<20;i++){const L=Math.floor(i/6);cas34(90+(i%6)*180+(L%2)*70,1890-L*88,.92,i,{r:sin(i*7)*.12});}
      if(o)for(let i=0;i<3;i++)G(270+i*270,1480,sin(i*3)*.1,back(prog(u,1.75+i*.16,1.97+i*.16)),()=>{i===1?E(0,0,96,96,'#7fd0ff',10):R(-110,-62,220,124,20,i?'#ffb27a':'#c79be8',10);});});caption(o?['Și doar',{s:'3 CAPACE.',f:YEL}]:['Andru: „Sunt',{s:'47.”',f:YEL}],t,C.nr+(o?1.7:.06),240,o?136:128);}
  else if(t<C.pis){const u=t-C.cap,k=eio(prog(u,.35,.95)),j=u>1.15?Math.min(1,(u-1.15)/.55):0;shotCam(u,540,1060,1.02,()=>{living(t,{notree:1,night:1});G(540,1130,0,1.05,()=>{torso();head({eye:j?['tiny','tiny']:['half','half'],gy:j?-.4:.7,mouth:j?'o':'det',brow:j?0:.6,browUp:j?16:0});});table(1600);cas34(540,1600,1.7,1);
      const cy=lerp(1290,1412,k)-j*620,cx=540+j*300;G(cx,cy,j*5,1,()=>{E(0,0,160,j?160:34,'#7fd0ff',10);});const hy=lerp(1280,1396,k)-(j?14*sin(j*PI):0);withArm(HOOD,()=>{arm(330,1420,410,hy,-60,30);arm(750,1420,670,hy,60,30);});hand(410,hy);hand(670,hy,PI);});caption(['Niciunul nu se',{s:'POTRIVEȘTE.',f:YEL}],t,C.cap+.06,240,108);}
  else if(t<C.usa){const u=t-C.pis;shotCam(u,540,1100,1.03,()=>{living(t,{notree:1,night:1});G(860,1120,0,.72,()=>{torso();head({eye:['open','open'],gx:-.7,gy:.6,mouth:'flat',browUp:10});});pis34(395,1440,1.5,t,{gx:.7,gy:-.2});});caption(['Asta e',{s:'OCUPATĂ.',f:YEL}],t,C.pis+.06,240,136);}
  else if(t<C.una){const u=t-C.usa;cam(1.02+.03*u/2.4,540,1080,()=>{usa34();G(820,1180,0,.84,()=>mama34({eye:['open','open'],gx:-.7,gy:-.2,mouth:'smile',browUp:8}));G(170,1150,0,.8,()=>{torso();head({eye:['happy','happy'],mouth:'laugh',browUp:8});});cara34(t,{eye:['open','open'],mouth:'flat'},0);});caption(['Andra: „Le-am adus',{s:'pe TOATE!”',f:YEL}],t,C.usa+.06,240,96);}
  else if(t<C.lampa){const u=t-C.una;cam(1.02+.12*eio(prog(u,.2,1.6)),540,1050,()=>{usa34();G(540,1130,0,1.3,()=>mama34({eye:['half','half'],gx:sin(u*3)*.7,mouth:'flat',brow:.6}));});caption(['Mama: „Lipsește',{s:'UNA.”',f:YEL}],t,C.una+.06,240,112);}
  else if(t<C.manc){const u=t-C.lampa,o=u>1.5;shotCam(u,540,1060,1.02,()=>{c.fillStyle='#17132b';c.fillRect(-500,-500,2100,3100);const sw=sin(t*1.6)*26;glow(540+sw,1100,760,.75,'255,235,160');P(`M540,-60 L${540+sw},640`,null,9,'#0b0816');P(`M${450+sw},700 Q${540+sw},560 ${630+sw},700Z`,'#d9445a',10);E(540+sw,708,42,24,'#fff6c8',6);
      G(290,1160,0,.9,()=>{torso();head({eye:['tiny','tiny'],gx:o?.9:0,mouth:o?'o':'wobble',browUp:14});sweat();});G(790,1160,0,.9,()=>{andruBody();andruHead({eye:['tiny','tiny'],gx:o?-.2:0,mouth:o?'wobble':'flat',browUp:18});sweat();});table(1560);});caption(o?['Andru: „E la',{s:'PISICĂ!”',f:YEL}]:['Mama: „Cine',{s:'o ARE?”',f:YEL}],t,C.lampa+(o?1.5:.06),240,122);}
  else if(t<C.fin){const u=t-C.manc;cam(1.02+.03*u/2.8,540,1080,()=>{usa34();G(820,1180,0,.84,()=>mama34({eye:['happy','happy'],mouth:'laugh',browUp:12}));G(170,1150,0,.8,()=>{torso();head({eye:['tiny','tiny'],gx:.8,mouth:'wobble',browUp:14});});cara34(t,{eye:['tiny','tiny'],mouth:'wobble'},(u-.25)*14);});caption(['Mama: „Vi le-am',{s:'UMPLUT!”',f:YEL}],t,C.manc+.06,240,112);}
  else{const u=t-C.fin,o=u>2.3;shotCam(u,540,1080,1.02,()=>{living(t,{notree:1,night:1});G(240,1090,0,.8,()=>{torso();head({eye:['half','half'],gx:.4,gy:.5,mouth:'flat'});});G(840,1080,0,.8,()=>{andruBody();andruHead({eye:['half','half'],gx:-.4,gy:.5,mouth:'flat',glasses:1});});for(let i=0;i<18;i++){const L=Math.floor(i/6);cas34(90+(i%6)*180+(L%2)*70,1890-L*104,.92,i,{r:sin(i*7)*.05,plin:1});}pis34(540,1440,1.25,t,{gx:0,gy:0,...(o?{ochi:'inchis'}:{})});});caption(o?['Una e',{s:'cu PISICĂ.',f:YEL}]:['Acasă: iar',{s:'47.',f:YEL}],t,C.fin+(o?2.3:.06),240,130);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]],jos=x=>[67,63,60].forEach((n,i)=>tone(x+i*.15,mid(n),.35,.26,'triangle')),toc=(x,v=.4,f=620)=>{noise(x,.05,v,1900,1.4,900);tone(x,f,.08,v*.5,'triangle',f*.6);};
  for(let i=0;i<6;i++)tone(.05+i*.07,i%2?1100:880,.05,.2,'triangle');music(.6,C.ce-.05,112,1.3,or);
  music(C.ce+.1,C.buf-.7,100,1,or);for(let i=0;i<9;i++)toc(C.ce+1.1+i*.11,.14+i*.02,340);
  for(let i=0;i<32;i++)toc(C.buf+.3+i*.045,.34*(1-i/50),430+(i*97)%420);tone(C.buf+.1,150,.5,.34,'triangle',60);toc(C.buf+2,.24,700);
  music(C.nr+.05,C.nr+1.6,104,1.2,or);for(let i=0;i<3;i++)toc(C.nr+1.78+i*.16,.3,760-i*120);jos(C.nr+2.4);
  music(C.cap,C.cap+1,120,1.2,pn);tone(C.cap+1.15,260,.4,.32,'triangle',900);toc(C.cap+1.9,.3,500);
  tone(C.pis+.05,196,.3,.26,'triangle');tone(C.pis+.4,185,.5,.26,'triangle');music(C.pis+.9,C.usa-.05,84,1,or);
  tone(C.usa+.02,988,.4,.22,'triangle');tone(C.usa+.28,784,.5,.22,'triangle');music(C.usa+.6,C.una-.05,128,1.4,or);
  tone(C.una+.05,98,1.2,.3,'sawtooth',70);for(let i=0;i<4;i++)noise(C.una+.5+i*.45,.04,.3,3200,3,2600);
  noise(C.lampa,.04,.5,3000,2,2000);for(let i=0;i<6;i++)tone(C.lampa+.2+i*.45,62,.14,.32,'sine',46);music(C.lampa+.2,C.manc-.05,76,1,pn);
  music(C.manc,C.fin-.05,132,1.5,or);for(let i=0;i<8;i++)toc(C.manc+.25+i*.14,.26,420+i*50);
  jos(C.fin+.1);music(C.fin+.6,DUR-.4,92,1.2,or);[72,76,79].forEach((n,i)=>tone(C.fin+2.35+i*.08,mid(n),.5,.16,'triangle'));
  for(const k of['ce','nr','cap','pis','usa','una','manc','fin'])noise(C[k]-.06,.2,.24,900,.8,4200);};
