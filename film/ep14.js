/* Episodul 14: Singură acasă, partea 1 (pisica; Andra și Andru sunt la cumpărături de Crăciun). Folosește ep2, ep3, andru, ep8.
   Recuzita de aici e folosită și de partea 2 (ep15). */
DUR=21.4;
CUT={mall:2.6,minut:4.8,panica:7.4,coada:10,depr:12.4,bol:15.2,casa:17.6};
/* ---------- PISICI ȘI RECUZITĂ ---------- */
const PISICI=[['#f0a04b','#d98835','#d08030','#ffe9c9','#b8651f'],['#4a4458','#3b3550','#383248','#8b8498','#2b2438'],['#f7f1e6','#e6dccb','#d9cdb8','#ffffff','#d8a46a'],['#c99a6b','#a5714a','#a5714a','#f3dfc4','#6b3f33'],['#b9c4d8','#9aa8c2','#93a0b8','#ffffff','#6f7f9f'],['#8a6a52','#74563f','#6d503a','#e6c9a8','#4a3226']];
function mitza(x,y,s,o={}){cat(x,y,s,o);const k=(o.pal||['#9b9eb6'])[0];G(x,y,0,s,()=>G(0,-70,o.rot||0,1,()=>{
  if(o.happy)for(const d of[-1,1]){E(d*62,-20,43,41,k,0);P(`M${d*62-32},-8 Q${d*62},-48 ${d*62+32},-8`,null,10);E(d*96,22,22,13,'rgba(255,120,130,.5)',0);}
  if(o.zen)for(const d of[-1,1]){E(d*62,-20,43,41,k,0);P(`M${d*62-32},-22 Q${d*62},12 ${d*62+32},-22`,null,10);}
  if(o.lacrimi)for(const d of[-1,1]){const q=((o.t||0)*.7+(d>0?.5:0))%1;c.globalAlpha=1-q*q;P(`M${d*74},${16+q*80} q16,26 0,34 q-16,-8 0,-34`,'#a8e0ff',4);c.globalAlpha=1;}
  if(o.gura){E(0,44,24,26,'#8c2c3c',6);E(0,58,13,9,'#ff8d8d',0);}
  if(o.ochelari){P('M-112,-44 L-8,-44 Q-14,18 -58,18 Q-104,18 -112,-44Z M112,-44 L8,-44 Q14,18 58,18 Q104,18 112,-44Z','#1a1026',7);P('M-90,-30 l26,0 M34,-30 l26,0',null,6,'#8fa6e8');}
  if(o.coif)G(o.coif===2?56:0,-112,o.coif===2?.5:0,1,()=>{P('M-52,0 L0,-118 L52,0 Q0,16 -52,0Z','#ff5d6c');P('M-34,-36 L22,-66 M-14,-6 L44,-22',null,9,YEL);E(0,-120,20,20,YEL,6);});}));}
function labuta(x1,y1,x2,y2,s=1,k='#9b9eb6',v='#dcdcea'){for(const[w,q]of[[66*s,INK],[52*s,k]]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}E(x2,y2,38*s,33*s,v,7);}
function bol(x,y,s=1,o={}){G(x,y,0,s,()=>{if(o.plin!==0){P('M-120,-34 Q-90,-130 0,-140 Q90,-130 120,-34Z','#a5633f');for(let i=0;i<16;i++)E(-86+(i%6)*34+(i>5?14:0)-(i>10?10:0),-44-Math.floor(i/6)*32,17,13,i%3?'#c98f5f':'#8a5237',5);}
  P('M-140,-34 L140,-34 L112,50 L-112,50Z',o.col||RED);R(-150,-50,300,26,13,o.col2||'#f0596d',7);G(0,14,0,.5,()=>{E(0,14,26,20,'#fff',0);for(const[a,b]of[[-30,-10],[-11,-24],[11,-24],[30,-10]])E(a,b,10,12,'#fff',0);});});}
function ceas(x,y,r,h,m){E(x,y,r,r,'#fffdf2',11);for(let i=0;i<12;i++){const a=i*PI/6;P(`M${x+sin(a)*r*.78},${y-Math.cos(a)*r*.78} L${x+sin(a)*r*.88},${y-Math.cos(a)*r*.88}`,null,6);}const b=(h%12+m/60)*PI/6,d=m*PI/30;P(`M${x},${y} L${x+sin(b)*r*.45},${y-Math.cos(b)*r*.45}`,null,13);P(`M${x},${y} L${x+sin(d)*r*.7},${y-Math.cos(d)*r*.7}`,null,8,RED);E(x,y,8,8,INK,0);}
/* holul de la intrare; k = cât e deschisă ușa */
function intrare(t,k=0,o={}){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2f7f86');g.addColorStop(1,'#63b0a4');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);c.fillStyle='rgba(255,255,255,.06)';for(let x=-400;x<1500;x+=120)c.fillRect(x,-400,56,H+800);
  c.fillStyle='#a5633f';c.fillRect(-400,1480,W+800,1200);P('M-400,1480 L1500,1480',null,10,'#f4e4d2');
  R(560,560,400,920,8,'#e8d9b0',16,'#f4e4d2');if(k>0){c.fillStyle='#cdbb8c';c.fillRect(568,1180,384,292);for(let i=0;i<4;i++)P(`M568,${1240+i*62} L952,${1240+i*62}`,null,6,'#a8966a');}
  G(952,0,0,[1-.8*k,1],()=>{R(-384,568,384,910,6,'#a5633f',9);R(-344,620,304,360,8,'#b5714e',7);R(-344,1030,304,390,8,'#b5714e',7);E(-350,1006,17,17,YEL,6);for(let i=0;i<12;i++){const a=i*PI/6;E(-192+Math.cos(a)*76,800+sin(a)*76,30,30,i%2?'#2f8f5b':'#3aa56a',5);}for(let i=0;i<6;i++){const a=i*PI/3;E(-192+Math.cos(a)*76,800+sin(a)*76,11,11,YEL,4);}P('M-192,880 l-42,54 M-192,880 l42,54',null,16,RED);});
  R(540,1500,440,70,24,'#3fa9a5',7);ceas(270,762,100,o.h??17,o.m??0);
  P('M110,900 L430,900',null,14,'#a5633f');for(const x of[170,370])E(x,900,12,12,YEL,5);P('M370,905 q-54,150 -8,300 l40,0 q30,-150 -8,-300Z','#8d6bb3',6);}
function noapte(a=.5){c.save();c.globalCompositeOperation='multiply';c.fillStyle=`rgba(64,60,150,${a})`;c.fillRect(-600,-600,3000,3600);c.restore();}
function sacosa(x,y,s,col,r=0){G(x,y,r,s,()=>{P('M-46,0 q0,-86 46,-86 q46,0 46,86',null,9);P('M-92,0 L92,0 L104,220 L-104,220Z',col);P('M-30,70 L30,70 M-30,104 L30,104',null,8,'rgba(255,255,255,.7)');});}
function etapa(s,t,t0){const k=back(prog(t,t0,t0+.18));G(540,150,-.02,k,()=>{R(-190,-46,380,92,24,YEL,8);txt(s,0,3,48,{ol:0,f:INK});});}
/* poza cu Andru */
function poza(x,y,s,r=0){G(x,y,r,s,()=>{R(-150,-180,300,360,12,'#b5714e',9);R(-120,-150,240,300,6,'#bfe3f5',6);c.save();c.beginPath();c.rect(-117,-147,234,294);c.clip();G(0,10,0,.62,()=>{andruBody();andruHead({eye:['open','open'],mouth:'smile'});});c.restore();});}
/* pisica înfășurată în pătură */
function burrito(x,y,s,o={}){G(x,y,0,s,()=>{P('M-230,246 C-290,20 -210,-250 0,-256 C210,-250 290,20 230,246 Q0,270 -230,246Z','#3fa9a5',9);for(const[a,b]of[[-196,60],[-170,-110],[196,60],[170,-110],[-80,-214],[80,-214]])E(a,b,11,11,'#c9f2e8',0);P('M-160,30 C-190,-210 190,-210 160,30Z','#2a6f74',0);
  mitza(0,20,1,o);P('M-140,44 C-60,96 60,96 140,44 C190,50 262,120 230,246 Q0,270 -230,246 C-262,120 -190,50 -140,44Z','#3fa9a5',9);P('M-140,44 C-60,96 60,96 140,44',null,18,'#c9f2e8');for(const[a,b]of[[-120,150],[0,170],[120,150],[-190,190],[190,190]])E(a,b,11,11,'#c9f2e8',0);});}

const andraGeaca=(look,bag=1)=>{ARM='#c8402f';coat();if(bag)for(const q of[-1,1])arm(q*225,350,q*262,560,q*40,20);ARM=HOOD;head(look);hat();};
const andruGeaca=(look,bag=1)=>{andruBody(1);if(bag)withArm(GEACA,()=>{for(const q of[-1,1])arm(q*225,350,q*262,560,q*40,20);});andruHead(look);};

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.mall){const u=t;shotCam(u,540,1050,1.02,()=>{intrare(t,1,{h:17,m:0});
      G(800,1010,0,.82,()=>{picioare('#3b3550','#2b2438');andruGeaca({eye:['happy','happy'],mouth:'smile'},0);withArm(GEACA,()=>{arm(225,350,250,560,40,20);arm(-225,350,-300,160+sin(u*9)*24,-60,40);});hand(-304,140+sin(u*9)*24);hand(252,574);});
      G(500,1080,0,.82,()=>{picioare('#4a5a9a','#6b3f33');andraGeaca({eye:['open','open'],gx:-.7,gy:.4,mouth:'laugh'},0);ARM='#c8402f';arm(-225,350,-250,570,-40,20);arm(225,350,240,570,40,20);hand(-252,580);hand(242,580);ARM=HOOD;});
      mitza(190,1660,.95,{t,judge:.65,gx:.8,gy:-.7});});
    caption(['Andra: „Venim',{s:'într-o ORĂ.”',f:YEL}],t,0,250,108);}
  else if(t<C.minut){const u=t-C.mall,b=k=>Math.abs(sin(u*7+k))*-14;cam(1.05,540+sin(u*5)*8,960,()=>{c.fillStyle='#f7dcc0';c.fillRect(-300,-300,1800,2600);
      for(let i=0;i<3;i++){R(-90+i*430,470,400,560,16,['#ffe9c4','#d8eefa','#fbd3dc'][i],10);R(-100+i*430,430,420,92,16,['#d9344a','#2f8f5b','#4a6fa5'][i],8);txt(['REDUCERI','CADOURI','ULTIMA ZI'][i],110+i*430,476,48,{ol:0});}
      for(let i=0;i<13;i++)E(-60+i*100,400+(i%2)*16,14,18,['#ffd769','#ff5d6c','#7fd0ff'][(i+Math.floor(t*6))%3],5);
      for(let i=0;i<8;i++)person(i,-30+i*165+sin(u*3+i)*10,900+b(i),.55,{gx:i%2?.8:-.8});
      for(let i=0;i<6;i++)person(i+3,-20+i*225+sin(u*3+i*2)*14,1080+b(i+1),.74,{gx:i%2?-.8:.8,mouth:i%3?'flat':'o'});
      G(345,1250+b(2),-.08,.88,()=>{andraGeaca({eye:['tiny','tiny'],mouth:'wobble',browUp:16,wild:1});});G(735,1230+b(4),.08,.88,()=>{andruGeaca({eye:['tiny','tiny'],mouth:'o',browUp:16});sweat();});
      for(let i=0;i<5;i++)person(i+1,-40+i*290+sin(u*4+i)*16,1580+b(i+3),1.05,{gx:i%2?.8:-.8,mouth:i%2?'o':'flat'});});
    caption(['La mall:',{s:'toată ROMÂNIA.',f:YEL}],t,C.mall+.05,230,112);}
  else if(t<C.panica){const u=t-C.minut,p=u>1.25;shotCam(u,p?460:420,p?1330:1110,p?1.75+prog(u,1.25,1.4)*.15:1.1,()=>{intrare(t,0,{h:18,m:1});mitza(460,1600,1.15,p?{t:t*5,shock:1,gura:1,rot:sin(u*50)*.02}:{t,judge:.45,gx:.5,gy:-.8});noapte(.45);glow(270,762,260,.35,'255,220,150');});
    timeTag('18:01',t,C.minut);caption(p?['Ora a trecut.',{s:'Și UN MINUT.',f:YEL}]:['Ora a trecut.'],t,p?C.minut+1.25:C.minut+.1,350,112);}
  else if(t<C.coada){const u=t-C.panica,q=(u*1.15)%2,k=q<1?q:2-q,x=lerp(-40,1120,k),y=1420-Math.abs(sin(u*9))*330;
    cam(1.04,540+sin(u*40)*5,1000+sin(u*47)*5,()=>{living(t,{night:1});for(let i=1;i<4;i++){c.globalAlpha=.22;const d=q<1?-1:1;mitza(x+d*i*90,y+i*22,.9,{t,shock:1,gura:1});c.globalAlpha=1;}
      G(x,y,sin(u*12)*.35,1,()=>mitza(0,0,1.05,{t:t*6,shock:1,gura:1}));for(let i=0;i<8;i++){const yy=700+i*120,xx=((i*377-u*3200*(q<1?1:-1))%1700+1700)%1700-300;P(`M${xx},${yy} l190,0`,null,8,'rgba(255,255,255,.6)');}
      const f=(u*1.3)%1;G(lerp(300,120,f),1700-sin(f*PI)*300,f*7,.7,()=>plant(0,0,1,t));noapte(.3);});
    etapa('ETAPA 1',t,C.panica);caption(['Pisica: „M-au',{s:'ABANDONAT!”',f:YEL}],t,C.panica+.1,300,122);}
  else if(t<C.depr){const u=t-C.coada;shotCam(u,540,1010,1.02,()=>{c.fillStyle='#e9dcc6';c.fillRect(-300,-300,1800,2600);c.fillStyle='#d8b9a6';c.fillRect(-300,1300,1800,1400);
      for(let i=0;i<13;i++)E(-60+i*100,390+(i%2)*16,14,18,['#ffd769','#ff5d6c','#7fd0ff'][(i+Math.floor(t*4))%3],5);
      R(690,582,340,160,16,'#2f8f5b',9);txt('CASA 1',860,626,54,{ol:0});txt('← acolo, departe',860,684,32,{ol:0});
      for(let r=0;r<4;r++)for(let i=0;i<9;i++){const s=.2+r*.09;person(i+r,(r%2?-20:30)+i*140,815+r*95,s,{gx:.8});}
      G(300,1200,0,.86,()=>andraGeaca({eye:['sleepy','sleepy'],mouth:'flat',bags:1,wild:.6}));G(765,1160,0,.9,()=>andruGeaca({eye:['half','half'],gx:-.5,mouth:'det',browUp:6}));
      sacosa(90,1660,1.05,RED);sacosa(515,1690,1,'#7fb2ff');sacosa(545,1640,.9,'#8fd19e',.05);sacosa(995,1660,1.05,'#ffd769');});
    timeTag('19:20',t,C.coada);caption(['Andru: „Mai sunt',{s:'doar 213 la coadă.”',f:YEL}],t,C.coada+.1,345,92);}
  else if(t<C.bol){const u=t-C.depr,p=u>1.3;shotCam(u,p?600:540,p?1230:1130,p?1.25:1.06,()=>{living(t,{notree:1,night:1});sofa();burrito(p?390:540,1310,1.25,{t:t*.5,judge:.75,trist:1,lacrimi:1,gx:p?.8:0,gy:p?.1:.6});if(p){poza(830,1290,1.05,.08);labuta(560,1480,700,1420,1.2);}noapte(.6);glow(p?640:540,1200,620,.28,'170,190,255');});
    etapa('ETAPA 2',t,C.depr);caption(p?['Pisica: „Părea',{s:'băiat SERIOS.”',f:YEL}]:[{s:'DEPRESIA.',f:YEL}],t,p?C.depr+1.3:C.depr+.1,p?300:330,p?108:150);}
  else if(t<C.casa){const u=t-C.bol;shotCam(u,540,1250,1.12,()=>{living(t,{notree:1,night:1});mitza(350,1560,1.25,{t:t*.5,judge:.75,trist:1,lacrimi:1,gx:.7,gy:.6,rot:-.08});bol(780,1730,1.25);for(const[x,y]of[[620,1800],[660,1830],[930,1815],[960,1780],[590,1770]])E(x,y,19,14,'#c98f5f',5);noapte(.45);glow(780,1600,420,.35,'255,220,150');});
    caption(['„N-am mâncat de',{s:'11 MINUTE.”',f:YEL}],t,C.bol+.05,260,110);}
  else{const u=t-C.casa,p=u>1.7,k=eio(prog(u,.3,1.6));shotCam(u,540,p?1210:1160,lerp(1.1,1.45,k),()=>{living(t,{night:1});burrito(540,1330,1.15,p?{t,judge:.62,gx:sin(u*2.5)*.4,gy:.1}:{t,judge:lerp(.7,.2,k),trist:u<1,gx:sin(u*3)*.9,gy:-.5});noapte(.5);glow(540,1200,600,.3,p?'255,120,120':'170,190,255');});
    caption(p?['Va urma…']:['„Stai. Deci casa',{s:'e a MEA?”',f:YEL}],t,p?C.casa+1.7:C.casa+.2,p?300:270,p?130:112);}
  const e=prog(t,DUR-.12,DUR);if(e>0){c.fillStyle=`rgba(27,18,48,${e*.8})`;c.fillRect(0,0,W,H);}
};
/* vioară tristă: melodie inventată, în la minor */
const vioara=(raw,mid,t0,t1,v)=>{let x=RT(t0)+.05;const e=RT(t1);for(const[n,d]of[[76,.7],[74,.35],[72,.7],[71,.35],[69,1],[72,.5],[71,.5],[68,1.1],[69,.9],[77,.7],[76,.35],[74,.7],[72,.35],[71,1.1],[69,1.4]]){if(x+.2>e)break;const L=Math.min(d*1.25,e-x);raw.tone(x,mid(n),L,v,'sawtooth');raw.tone(x+.02,mid(n)*1.004,L,v*.6,'triangle');if(d>=.7)raw.tone(x,mid(n>74?53:45),Math.min(1.3,e-x),v*1.5,'triangle');x+=d;}};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],tens=[[57,60,63,66],[56,59,62,65],[57,60,64,67]];
  music(0,C.mall-.05,112,1.3,or);noise(C.mall-.25,.12,.8,500,.6,150);music(C.mall,C.minut-.05,150,1.6,or);{const x=RT(C.mall),e=RT(C.minut);for(let q=x;q<e;q+=.13)raw.noise(q,.12,.12,500+(q*997%700),1.5);}
  {const x=RT(C.minut),e=RT(C.panica);let i=0;for(let q=x;q<e-.1;q+=.5,i++)raw.tone(q,i%2?660:880,.05,.2);}tone(C.minut+1.25,140,.9,.4,'sawtooth',70);miau(a,env,C.minut+1.5,520,760,400,.35);
  music(C.panica,C.coada-.05,176,1.8,tens);for(let i=0;i<4;i++){miau(a,env,C.panica+.15+i*.6,560+i*50,820+i*40,460,.5);tone(C.panica+.42+i*.6,190,.14,.6,'sine',60);}noise(C.panica+1.4,.3,.5,3200,.8,1500);
  music(C.coada,C.depr-.05,84,1.2,[[60,64,67,71],[57,60,64,67]]);for(let i=0;i<4;i++)tone(C.coada+.3+i*.5,1900,.06,.16,'square');
  vioara(raw,mid,C.depr,C.casa,.13);miau(a,env,C.depr+.5,400,470,280,.3);miau(a,env,C.bol+1.2,380,440,260,.3);
  tone(C.casa+.3,220,1.3,.2,'triangle',440);[60,64,67,71].forEach((n,i)=>tone(C.casa+.9+i*.12,mid(n),.4,.16,'triangle'));music(C.casa+1.7,DUR-.05,118,1.5,[[57,60,64,67],[53,57,60,64]]);
  for(const k of['mall','minut','panica','coada','depr','bol','casa'])noise(C[k]-.06,.2,.35,900,.8,4200);};
