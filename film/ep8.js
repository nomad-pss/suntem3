/* Episodul 8: Andra are un sistem */
DUR=20;
CUT={loc:2.4,gone:4.6,sofa:6.4,cat:8.0,fr1:9.8,fr2:12.0,why:14.0,door:16.6};
/* ---------- OBIECTE ---------- */
function key1(r,col){G(0,0,r,1,()=>{R(-9,20,18,104,5,col,6);R(6,84,22,14,3,col,5);R(6,108,28,14,3,col,5);E(0,16,30,30,col,6);E(0,10,10,10,'#fff',5);});}
function keys(x,y,s,r=0){G(x,y,r,s,()=>{E(0,-18,34,34,null,16,0,INK);E(0,-18,34,34,null,7,0,'#dfe4ee');key1(.32,'#ffd04d');key1(-.22,'#cfd5e2');G(44,22,-.5,1,()=>mushroom(0,40,.42));});}
function ochelari(x,y,s){G(x,y,0,s,()=>{E(-50,0,42,36,'rgba(190,225,245,.7)',10);E(50,0,42,36,'rgba(190,225,245,.7)',10);P('M-10,-4 q10,-12 20,0 M-92,-6 L-112,-20 M92,-6 L112,-20',null,10);});}
function remote(x,y,s){G(x,y,.12,s,()=>{R(-32,-92,64,184,18,'#4a4560');E(0,-62,12,12,'#ff3b4e',4);for(let i=0;i<6;i++)E(-13+(i%2)*26,-22+Math.floor(i/2)*32,8,8,'#f1eef8',3);});}
function eticheta(s,x,y,w=200,hot){R(x-w/2,y-28,w,56,10,hot?YEL:'#fff',6);txt(s,x,y+2,s.length>8?29:36,{ol:0,f:'#2b1b33'});}
const LOC=[['CHEI',-1,0],['TELEFON',1,0],['OCHELARI',-1,1],['TELECOMANDĂ',1,1]];
function picioare(col='#4a5a9a',b='#6b3f33'){for(const q of[-1,1]){R(q*105-62,700,124,230,20,col);P(`M${q*105-70},900 L${q*105+70},900 L${q*105+70+(q>0?34:0)},1010 L${q*105-70-(q<0?34:0)},1010Z`,b);}}
/* raftul cu etichete; pune[i] = 0..1 cât de așezat e obiectul */
function raft(x,y,s,pune,hot){G(x,y,0,s,()=>{R(-270,-330,540,660,18,'#d99a6c',10);LOC.forEach(([n,a,b],i)=>{const cx=a*128,cy=-160+b*315;R(cx-116,cy-140,232,206,10,'#8a5237',7);const k=pune[i];
    if(k>0){const dy=lerp(-230,0,k*k);c.save();c.beginPath();c.rect(cx-112,cy-136,224,200);c.clip();G(cx,cy+dy,0,1,()=>{if(i===0)keys(0,-40,.95);if(i===1)G(0,-32,0,.66,phoneBack);if(i===2)ochelari(0,-20,.85);if(i===3)remote(0,-36,.84);});c.restore();}
    else if(hot===i){c.setLineDash([16,14]);R(cx-70,cy-100,140,130,14,null,7,YEL);c.setLineDash([]);txt('?',cx,cy-34,92,{f:YEL});}
    eticheta(n,cx,cy+104,n.length>8?226:200,hot===i);});});}
function frigInt(t,keysOn){c.fillStyle='#dff1fa';c.beginPath();c.rect(-300,-300,1700,2600);c.roundRect(96,500,888,900,40);c.fill('evenodd');R(96,500,888,900,40,null,9);
  E(540,462,90,20,'#fffbe0',6);c.fillStyle='#c8e4f2';c.fillRect(-300,1400,1700,40);P('M-300,1400 L1400,1400 M-300,1440 L1400,1440',null,7);
  G(225,1290,0,1,()=>{R(-68,-110,136,220,8,'#fff');P('M-68,-110 L-40,-164 L40,-164 L68,-110Z','#7fb2ff');R(-68,-30,136,76,0,'#7fb2ff',6);txt('LAPTE',0,9,38,{ol:0});});
  G(835,1330,0,1,()=>{P('M-120,66 L-120,-10 L110,-70 L130,66Z','#ffd04d');P('M-120,-10 L130,0 L110,-70Z','#ffe28a');for(const[a,b,r]of[[-70,32,14],[10,38,18],[80,26,12]])E(a,b,r,r,'#e0a92e',5);});
  if(keysOn){keys(535,1270,1.15);eticheta('CHEI',535,1420,170,1);}
  for(let i=0;i<6;i++)E(150+i*92,1650,44,56,'#fbe6d0',7);R(96,1660,580,90,14,'#b9d6e6',7);G(850,1620,0,1,()=>{R(-80,-80,160,210,24,'#d9344a');R(-86,-116,172,50,12,'#fff');eticheta('GEM',0,24,120);});c.fillStyle='#c8e4f2';c.fillRect(-300,1750,1700,40);P('M-300,1750 L1400,1750',null,7);}
function frigUsa(k){if(k>0){c.fillStyle='#22182c';c.fillRect(1180-1300*k,-300,1400,2600);}}
function frigider(x,y){R(x-190,y-620,380,1180,36,'#e8eef6',9);P(`M${x-190},${y-230} L${x+190},${y-230}`,null,8);R(x-160,y-380,20,110,10,'#8a94a6',6);R(x-160,y-190,20,180,10,'#8a94a6',6);R(x+10,y-540,110,120,4,'#fff6b8',6);P(`M${x+28},${y-510} l74,0 M${x+28},${y-484} l60,0 M${x+28},${y-458} l70,0`,null,5,'#b9a15a');heart(x-60,y-470,.5);}
const puf=(x,y,t)=>{for(let i=0;i<3;i++)E(x+i*70,y-Math.abs(sin(t*5-i*.6))*30,22,22,'#fff',7);};
function andraHoldKeys(y=230){withArm(HOOD,()=>arm(232,350,262,y,80,50));keys(262,y+6,.9,sin(y)*.1);hand(262,y-18);}

render=function(ctx,t){start(ctx);const C=CUT,all=[1,1,1,1];
  if(t<C.loc){const u=t;cam(1+u*.02,540,960,()=>{living(t,{notree:1});raft(770,1010,.92,all);G(285,1070+sin(u*4)*6,0,1,()=>{picioare();torso();head({eye:u>1.2?['closed','closed']:['open','open'],gx:.7,mouth:'proud',browUp:8,brow:.3});withArm(HOOD,()=>arm(232,350,266,210,80,50));hand(266,180);R(252,76,28,86,14,SKIN,7);});cat(130,1690,.8,{t,judge:.6,gx:.7,gy:-.8});
      for(const[x,y,d]of[[540,680,.2],[1000,660,.5],[560,1330,.8]]){const q=prog(u,1+d,1.5+d);G(x,y,q,sin(q*PI)*1.3,()=>P('M0,-40 Q5,-5 40,0 Q5,5 0,40 Q-5,5 -40,0 Q-5,-5 0,-40Z','#fff6b8',5));}});
    caption(['Andra are un',{s:'SISTEM.',f:YEL}],t,0,250,118);}
  else if(t<C.gone){const u=t-C.loc;shotCam(u,540,1100,1,()=>{living(t,{notree:1});raft(540,1130,1.6,LOC.map((_,i)=>prog(u,.15+i*.32,.4+i*.32)));});caption(['Fiecare lucru are',{s:'LOCUL LUI.',f:YEL}],t,C.loc+.06,270,100);}
  else if(t<C.sofa){const u=t-C.gone,a=u>.5;shotCam(u,540,1000,1.03,()=>{living(t,{notree:1});raft(770,1010,.92,[0,1,1,1],0);G(285,1070,0,1,()=>{picioare();torso();head(a?{eye:['tiny','tiny'],gx:.5,mouth:'o',browUp:20}:{eye:['open','open'],gx:.8,mouth:'smile'});});cat(130,1690,.8,{t,judge:1,gx:.7,gy:-.8});});
    caption(['A doua zi.',{s:'Unde-s CHEILE?',f:YEL}],t,C.gone+.06,260,108);}
  else if(t<C.cat){const u=t-C.sofa;shotCam(u,540,1010,1.04,()=>{living(t,{notree:1});sofa();G(520+sin(u*8)*50,1080,sin(u*9)*.08,1,()=>{torso();withArm(HOOD,()=>{for(const q of[-1,1]){const y=240+sin(u*14+q*1.6)*130;arm(q*232,350,q*310,y,q*70,40);hand(q*314,y-28);}});head({eye:['tiny','tiny'],gx:sin(u*11)*.7,gy:.4,mouth:'wobble',wild:1,brow:.5});});cover8();
      for(let i=0;i<6;i++){const q=(u*.85+i/6)%1,d=i%2?1:-1;G(540+d*(60+q*620),1500-sin(q*PI)*820,q*7*d,1,()=>{R(-86,-74,172,148,40,['#ffd769','#7fb2ff','#8fd19e'][i%3]);P('M-46,-34 q46,34 92,0',null,5);});}});
    caption(['Nu-s în canapea.'],t,C.sofa+.06,290,108);}
  else if(t<C.fr1){const u=t-C.cat,k=back(prog(u,.1,.45));shotCam(u,540,1030,1.06,()=>{living(t,{notree:1});G(360,1080,0,1,()=>{torso();head({eye:u>1.2?['squeeze','squeeze']:['open','open'],gx:.9,gy:.8,mouth:'wobble',wild:1,brow:.4,browUp:8});});table(1600);const y=lerp(1430,1130,k);
      withArm(HOOD,()=>arm(520,1400,905,y+120,40,-20));G(800,y,0,[1-.1*k,1+.22*k],()=>cat(0,0,.95,{t,judge:1,gy:.3}));withArm(HOOD,()=>{arm(592,1430,690,y+95,20,60);});hand(700,y+80);hand(910,y+96,PI);
      for(let i=0;i<10;i++){const q=(u*.6+i*.1)%1;P(`M${620+(i*97)%360+sin(t*3+i)*20},${1120+q*420} q12,-10 22,2`,null,5,'#b9bccf');}});
    caption(['Nu-s nici',{s:'sub PISICĂ.',f:YEL}],t,C.cat+.06,260,112);}
  else if(t<C.fr2){const u=t-C.fr1;cam(1+u*.015,540,960,()=>{living(t,{notree:1});G(540,1050,sin(u*2)*.03,1.05,()=>{torso();head({eye:['open','open'],gx:u<.6?.6:sin(u*2.6)*.7,gy:u<.6?.3:-.8,mouth:u<.6?'smile':'flat',wild:1,brow:-.4,browUp:8});});if(u>.6)puf(690,700,u);glow(540,1200,760,.22,'220,245,255');frigInt(t,1);frigUsa(1-eio(prog(u,0,.25)));frigUsa(eio(prog(u,1.95,2.2)));});
    caption(['Stai.',{s:'Ce căutam?',f:YEL}],t,C.fr1+.35,230,118);}
  else if(t<C.why){const u=t-C.fr2,a=u>.6,g=prog(u,.95,1.2);cam(1+u*.02,540,960,()=>{living(t,{notree:1});G(540,1050,0,1.05,()=>{torso();head(a?{eye:['happy','happy'],mouth:'laugh',wild:1}:{eye:['tiny','tiny'],gy:.8,mouth:'wow',wild:1,browUp:20});});glow(540,1200,760,.22,'220,245,255');frigInt(t,g<1);if(g>0){withArm(HOOD,()=>arm(720,1440,600,1230,60,0));if(g>=1)keys(590,1120,1.2,sin(t*9)*.15);hand(590,1200);}if(!a)glow(535,1290,300,.6,'255,235,130');else if(u<1.15)stars(540,1290,prog(u,.6,1.15),9,120,380);frigUsa(1-eio(prog(u,0,.22)));});
    caption(['Aha!',{s:'La LOCUL LOR.',f:YEL}],t,C.fr2+.6,230,118);}
  else if(t<C.door){const u=t-C.why,a=u>1.15;shotCam(u,540,1000,1.04,()=>{living(t,{notree:1});frigider(540,1100);G(255,1100,0,.92,()=>{picioare();torso();head(a?{eye:['closed','closed'],mouth:'proud',browUp:6,wild:.6}:{eye:['open','open'],gx:.8,mouth:'smile',wild:.6});andraHoldKeys();});G(810,1030,0,.97,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead(a?{eye:['tiny','tiny'],gx:-.5,mouth:'flat',browUp:14}:{eye:['open','open'],gx:-.8,mouth:'wow',browUp:16});});});
    caption(a?['Andra: „Ca să',{s:'nu le UIT.”',f:YEL}]:['Andru: „De ce',{s:'în FRIGIDER?”',f:YEL}],t,a?C.why+1.15:C.why+.06,260,106);}
  else{const u=t-C.door,a=u>1.05,b=u>2.05;cam(b?1.4:1.03+u*.008,b?330:540,b?1060:990,()=>{living(t,{notree:1});R(690,560,400,930,10,'#a5633f',10);R(728,606,324,840,8,'#c47c52',7);E(760,1040,22,22,YEL,7);
      G(800,1060,0,.95,()=>{andruBody(1);andruHead({eye:a?['half','half']:['open','open'],gx:-.8,mouth:a?'flat':'smile',browUp:a?10:0});});G(290,1110,0,.95,()=>{coat();head(b?{eye:['tiny','tiny'],mouth:'flat',browUp:20,brow:-.5}:{eye:a?['open','open']:['happy','happy'],gx:.8,mouth:a?'smile':'laugh'});if(b)sweat();withArm(COAT,()=>arm(232,350,262,b?420:210,80,50));keys(262,b?430:216,.9,sin(t*7)*.12);hand(262,b?404:190);});});
    caption(b?['Andra:',{s:'„…”',f:YEL}]:a?['Andru:',{s:'„Unde?”',f:YEL}]:['Andra:',{s:'„Gata! PLECĂM!”',f:YEL}],t,b?C.door+2.05:a?C.door+1.05:C.door+.06,260,118);}
};
function cover8(){G(-20,0,0,[1.18,1],()=>blanket(1560));}
score=function({a,env,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]];
  music(0,C.gone-.05,116,1.5,or);music(C.sofa,C.fr1-.1,158,1.6,pn);music(C.why,DUR-.95,116,1.5,or);
  for(const k of['loc','gone','sofa','cat','why','door'])noise(C[k]-.06,.2,.4,900,.8,4200);
  [84,88,91,96].forEach((n,i)=>tone(1.2+i*.07,mid(n),.35,.12));
  for(let i=0;i<4;i++){const t=C.loc+.4+i*.32;tone(t,200,.09,.6,'sine',90);tone(t+.02,1047+i*175,.16,.25,'triangle');}
  tone(C.gone+.5,620,.4,.35,'triangle',180);for(let i=0;i<5;i++)tone(C.gone+.85+i*.18,i%2?900:1100,.025,.14,'square');
  for(let i=0;i<7;i++)noise(C.sofa+.1+i*.21,.12,.4,700,.8,1500);miau(a,env,C.cat+.3,420,560,360,.55);
  for(const t of[C.fr1,C.fr2]){noise(t,.14,.5,400,.8,1200);tone(t,96,1.7,.1,'sawtooth',98);}for(let i=0;i<6;i++)tone(C.fr1+.65+i*.2,i%2?520:620,.07,.22);noise(C.fr1+2.05,.12,.8,260,.8);tone(C.fr1+2.08,110,.12,.7,'sine',55);
  [72,76,79,84,88].forEach((n,i)=>tone(C.fr2+.6+i*.06,mid(n),.45,.2,'triangle'));for(let i=0;i<6;i++)tone(C.fr2+1.1+i*.05,2900+(i*577)%900,.07,.1,'triangle');
  tone(C.why+1.18,784,.12,.22,'triangle');tone(C.why+1.3,1047,.3,.22,'triangle');for(let i=0;i<5;i++)tone(C.door+.1+i*.05,2900+(i*577)%900,.07,.1,'triangle');
  tone(C.door+1.08,330,.14,.3,'triangle',392);tone(C.door+2.05,500,.3,.35,'triangle',150);for(let i=0;i<7;i++)tone(C.door+2.4+i*.14,i%2?900:1100,.025,.14,'square');};
