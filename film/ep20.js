/* Episodul 20: Returul (amândoi și pisica; 27 decembrie, coada la returul cadourilor; magazinul nu e numit).
   Folosește ep2, ep3, andru, ep6 (confetti), ep8 (picioare), viu. */
DUR=24.4;
CUT={ochi:2.2,coada:4.2,motiv:6.4,frumos:8.4,bani:10.6,asta:12.6,acasa:15,trei:17,sens:19.2,fin:22};
REPLICI=[['andra',CUT.frumos+.3,1.2],['andru',CUT.acasa+.3,1.1],['andra',CUT.trei+.3,1],['andru',CUT.sens+1.6,1]];
/* ---------- RECUZITĂ ---------- */
const PUL='#b8323f',PULD='#8f2430';
/* fața de pe pulover: o pisică tricotată, la fel de încântată ca originalul */
function fataTric(x,y,s){G(x,y,0,s,()=>{P('M-92,-40 L-84,-116 L-28,-80Z M92,-40 L84,-116 L28,-80Z','#c9cbe0');E(0,0,112,86,'#c9cbe0');for(const d of[-1,1]){E(d*46,-6,27,25,YEL,5);E(d*46,0,8,14,INK,0);P(`M${d*46-28},-14 L${d*46+28},-14`,null,9);}P('M-9,22 L9,22 L0,32Z','#f28ba0',4);P('M-26,54 Q-12,42 0,48 Q12,42 26,54',null,6);
  P('M-60,-78 Q0,-190 74,-150 Q58,-112 62,-76Z',RED,6);E(78,-146,17,17,'#fff',5);R(-72,-92,144,26,13,'#fff',5);});}
function banda(x0,x1,y){c.fillStyle='#fff3d0';c.fillRect(x0,y-20,x1-x0,40);for(let x=x0;x<x1;x+=40)P(`M${x},${y+14} L${x+20},${y-12} L${x+40},${y+14}`,null,8,'#2f8f5b');}
function pulover(){torso(PUL,PULD,false);c.save();c.beginPath();c.rect(-259,300,518,456);c.clip();banda(-260,260,322);banda(-270,270,690);c.restore();P('M-95,205 Q0,278 95,205',null,24,INK);P('M-95,205 Q0,278 95,205',null,12,'#fff3d0');fataTric(0,520,1.18);}
function pulPlat(x,y,s,r=0){G(x,y,r,s,()=>{for(const d of[-1,1])P(`M${d*110},-150 L${d*250},40 L${d*188},86 L${d*104},-30Z`,PUL,9);P('M-60,-170 L-126,-146 L-120,170 L120,170 L126,-146 L60,-170 Q0,-128 -60,-170Z',PUL,9);c.save();c.beginPath();c.rect(-116,-150,232,316);c.clip();banda(-120,120,136);c.restore();fataTric(0,16,.78);});}
function pisicaTric(x,y,s,o){cat(x,y,s,o);G(x,y,0,s,()=>{P('M-94,22 C-156,84 -152,166 -120,180 L120,180 C152,166 156,84 94,22 Q0,74 -94,22Z',PUL);c.save();c.beginPath();c.rect(-128,150,256,28);c.clip();banda(-140,140,164);c.restore();fataTric(0,112,.46);});}
function sacosa(x,y,s,k,r=0){G(x,y,r,s,()=>{P('M-50,-120 Q-46,-196 0,-196 Q46,-196 50,-120',null,10);P('M-110,-120 L110,-120 L124,150 L-124,150Z',k,9);txt('MODA',0,20,62,{ol:0,f:'#fff'});});}
function leu20(x,y,v,col,r=0,s=1){G(x,y,r,s,()=>{R(-120,-62,240,124,10,col,7);R(-104,-46,208,92,6,null,4,'rgba(255,255,255,.7)');E(52,0,32,36,'rgba(255,255,255,.45)',0);txt(v,-46,3,58,{ol:0,f:'#fff'});});}
/* magazin de haine: bare cu umerașe, șterse ca să nu fure privirea */
function magazin20(){c.fillStyle='#f6e6da';c.fillRect(-400,-400,W+800,H+800);c.fillStyle='#d9c3b4';c.fillRect(-400,1544,W+800,1200);
  for(let r=0;r<3;r++){const y=640+r*330;P(`M-400,${y} L1480,${y}`,null,14,'#b9a69a');for(let i=0;i<17;i++){const x=-330+i*110,q=(i*5+r*3)%7,k=PC[q],h=170+((i*37+r*11)%5)*16;P(`M${x},${y} l0,22`,null,6,'#b9a69a');if(q%2)P(`M${x-14},${y+22} L${x-52},${y+54} L${x-40},${y+h} L${x+40},${y+h} L${x+52},${y+54} L${x+14},${y+22}Z`,k,6,'#b9a69a');else P(`M${x-34},${y+24} L${x+34},${y+24} L${x+44},${y+h} L${x+6},${y+h} L${x},${y+80} L${x-6},${y+h} L${x-44},${y+h}Z`,k,6,'#b9a69a');}}
  c.fillStyle='rgba(250,238,228,.6)';c.fillRect(-400,-400,W+800,1944);}
function panou20(s,x,y,w,k=RED){for(const q of[-1,1])P(`M${x+q*w*.35},-300 L${x+q*w*.35},${y-50}`,null,9);R(x-w/2,y-58,w,116,18,k,9);txt(s,x,y+3,74,{ol:0});}
function ghiseu(t,D,f){magazin20();panou20('RETUR',820,560,330,'#4a6fa5');G(850,1040,0,.8,()=>{torso('#4a6fa5','#4a6fa5',false);R(50,330,140,60,8,'#fff',5);txt('Dana',120,361,34,{ol:0,f:'#333'});head({style:'curly',hair:'#8a4b2f',...D});});f();R(-200,1480,1500,900,14,'#39305a',10);R(-200,1480,1500,60,10,'#5a4d85',8);}
function mormanPul(x,y,n){for(let i=0;i<n;i++)G(x+sin(i*2.3)*14,y-i*46,0,1,()=>{R(-130,-46,260,50,20,PUL,7);P('M-112,-22 L112,-22',null,9,'#fff3d0');});}

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT;
  if(t<C.ochi){cam(1.02+t*.014,540,1000,()=>{living(t);G(790,1040,0,.86,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead({eye:['happy','happy'],mouth:'proud',browUp:10});});G(330,1040,0,.92,()=>{picioare();pulover();head({eye:['open','open'],gx:.2,mouth:'det',browUp:16});});cat(590,1730,.72,{t,judge:.9,gx:-.8,gy:-.8});});
    caption(['Cadoul de la Andru:',{s:'UN PULOVER.',f:YEL}],t,0,240,98);}
  else if(t<C.coada){const u=t-C.ochi,tw=sin(u*46)*(u%.9<.35?5:0);shotCam(u,540,1090,1.12,()=>{living(t,{notree:1});G(540,1000,0,1.35,()=>{pulover();head({eye:['tiny',u%.9<.35?'half':'tiny'],mouth:'smile',browUp:14+tw,brow:-.4});sweat();});});
    caption(['„E…',{s:'DEOSEBIT.”',f:YEL}],t,C.ochi+.06,250,128);}
  else if(t<C.motiv){const u=t-C.coada;shotCam(u,540,1030,1.02,()=>{magazin20();panou20('RETUR',540,560,420,'#4a6fa5');
      for(const[i,x,y,s]of[[3,150,960,.56],[4,410,940,.56],[2,670,950,.56],[5,930,960,.56],[1,60,1170,.72],[0,1010,1170,.72]]){person(i,x,y,s,{eye:['half','half'],mouth:'flat',brow:0,gx:sin(i)*.5});pulPlat(x,y+330*s,s*.95,sin(t*2+i)*.05);hand(x-170*s,y+300*s);hand(x+170*s,y+300*s,PI);}
      G(540,1260,0,.95,()=>{coat();head({eye:['open','open'],gx:sin(u*3)>0?.9:-.9,mouth:'o',browUp:16});});pulPlat(540,1690,1.15,sin(t*2)*.03);hand(330,1660);hand(750,1660,PI);});
    caption(['27 decembrie. La retur,',{s:'TOATĂ LUMEA.',f:YEL}],t,C.coada+.06,240,88);}
  else if(t<C.frumos){const u=t-C.motiv;shotCam(u,540,1020,1.03,()=>{ghiseu(t,{eye:['half','half'],gx:-.8,mouth:'flat',browUp:4},()=>{G(560,1010,0,.72,()=>{andruBody(1);andruHead({eye:['happy','happy'],mouth:'proud',browUp:8});});G(250,1090,0,.86,()=>{coat();head({eye:['open','open'],gx:.9,mouth:'flat',browUp:12});});});pulPlat(430,1610,.95,.06);});
    caption(['Casiera: „Motivul',{s:'RETURULUI?”',f:YEL}],t,C.motiv+.06,240,108);}
  else if(t<C.bani){const u=t-C.frumos;shotCam(u,540,1000,1.08,()=>{magazin20();G(770,960,0,.86,()=>{andruBody(1);andruHead({eye:['open','open'],gx:-.7,mouth:'smile',browUp:12,blush:'rgba(255,60,80,.7)'});});G(330,1110,0,1.05,()=>{coat();head({eye:['tiny','tiny'],gx:.9,mouth:'wobble',brow:-.6,browUp:14});sweat();});if(u>.5)hearts(770,820,t,3);});
    caption(['„E prea…',{s:'FRUMOS.”',f:YEL}],t,C.frumos+.06,240,136);}
  else if(t<C.asta){const u=t-C.bani;shotCam(u,540,1010,1.04,()=>{magazin20();G(540,1080,sin(u*4)*.03,1,()=>{coat();head({eye:['happy','happy'],mouth:'laugh',browUp:10});withArm('#c8402f',()=>{arm(-232,350,-250,120,-70,40);arm(232,350,250,120,70,40);});G(-266,20,-.15,1,()=>leu20(0,0,'100','#8fb0d8',0,.95));G(266,20,.15,1,()=>leu20(0,0,'50','#7fc49a',0,.95));hand(-250,96);hand(250,96,PI);});confetti(t,26);});
    caption(['A primit înapoi',{s:'150 DE LEI.',f:YEL}],t,C.bani+.06,240,112);}
  else if(t<C.acasa){const u=t-C.asta,k=eio(prog(u,.15,.6));cam(1.02+k*.12+u*.01,540,1000,()=>{magazin20();glow(540,900,700,.55,'255,240,150');P('M60,640 L1020,640',null,24,INK);P('M60,640 L1020,640',null,11,'#b9c2d0');for(const[x,r]of[[200,-.03],[540,0],[880,.03]]){P(`M${x},640 q0,40 0,60`,null,9);pulPlat(x,880,.86,r+sin(t*2+x)*.02);}promo(860,1230,1.05,'-80%',t);for(const x of[200,540,880])G(x+6,1078,sin(t*2+x)*.04,1,()=>{R(-92,-36,184,72,10,'#fff',6);txt('150',-44,2,36,{ol:0,f:'#999'});P('M-80,6 L-8,-6',null,6,RED);txt('30',44,2,50,{ol:0,f:RED});});G(500,1530,0,.9,()=>{P('M-165,-30 C-190,-215 190,-215 165,-30 C172,60 165,105 138,130 L-138,130 C-165,105 -172,60 -165,-30Z',HAIR);G(20,-228,sin(t*3)*.05,1,()=>{E(0,0,80,66,HAIR);P('M-45,-10 Q0,-50 48,-6 M-30,22 Q10,-8 50,24',null,5);});torso('#c8402f','#c8402f',false);});});
    caption(['Dar Crăciunul a trecut:',{s:'TOTUL -80%.',f:YEL}],t,C.asta+.06,240,92);}
  else if(t<C.trei){const u=t-C.acasa;shotCam(u,540,1010,1.03,()=>{living(t,{notree:1,night:1});G(280,1080,0,.92,()=>{picioare();coat();head({eye:['happy','happy'],mouth:'laugh',browUp:8});});G(790,1040,0,.9,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead({eye:['tiny','tiny'],gx:-.7,gy:.5,mouth:'o',browUp:20});});pulPlat(540,1450+Math.abs(sin(u*3))*-8,1.02,.03);hand(366,1400);hand(716,1400,PI);sacosa(175,1700,1,'#d96c80',-.05);cat(860,1740,.7,{t,judge:.9,gx:-.8,gy:-.5});});
    caption(['„L-ai luat',{s:'ÎNAPOI?!”',f:YEL}],t,C.acasa+.06,240,132);}
  else if(t<C.sens){const u=t-C.trei;shotCam(u,540,1010,1.03,()=>{living(t,{notree:1,night:1});G(540,960,0,.96,()=>{coat();head({eye:['happy','happy'],mouth:'proud',browUp:12});});for(let i=0;i<3;i++){const k=back(prog(u,.12+i*.28,.36+i*.28));pulPlat(200+i*340,lerp(1760,1470,k)-(i===1?-30:0),i===2?.42*k+.001:.8*k+.001,(i-1)*.1);}for(const q of[-1,1])sacosa(540+q*150,1780,1.05,q<0?'#d96c80':'#4a6fa5',q*.05);});
    caption(['„Nu.',{s:'Am luat TREI.”',f:YEL}],t,C.trei+.06,240,124);}
  else if(t<C.fin){const u=t-C.sens,L=['primit la retur: 150','3 pulovere x 30: −90','RĂMÂN 60 DE LEI'];shotCam(u,540,1010,1.02,()=>{living(t,{notree:1,night:1});G(540,1270,0,1,()=>{andruBody();andruHead(u<1.5?{eye:['open','open'],gy:-.9,mouth:'flat',brow:.4}:{eye:['half','half'],mouth:'proud',browUp:10});withArm(BLUE,()=>arm(232,350,120,190,110,60));hand(104,176,-.6);});G(540,760,-.02,back(prog(u,.05,.3)),()=>{R(-370,-190,740,380,24,'#2f5b48',14,'#a5633f');L.forEach((s,i)=>{if(u>.25+i*.5)txt(s,-320,-112+i*112,i===2?64:54,{ol:0,f:i===2?YEL:'#fff',al:'left'});});});});
    caption(u<1.5?['Andru calculează.']:['„Stai.',{s:'ARE SENS.”',f:YEL}],t,u<1.5?C.sens+.06:C.sens+1.5,u<1.5?300:240,u<1.5?98:124);}
  else{const u=t-C.fin,fl=Math.max(0,1-Math.abs(u-.55)*7);cam(1.02+u*.012,540,1000,()=>{living(t);G(300,1030,0,.94,()=>{picioare();pulover();head({eye:['happy','happy'],mouth:'laugh',browUp:8});});G(780,1000,0,.94,()=>{picioare('#3b3550','#2b2438');pulover();andruHead({eye:['happy','happy'],mouth:'proud',browUp:8});});pisicaTric(540,1700,1.05,{t:t*.5,judge:1,gx:0,gy:0});});if(fl>0){c.fillStyle=`rgba(255,255,255,${fl*.9})`;c.fillRect(0,0,W,H);}
    caption(['Suntem 3.',{s:'LA FEL.',f:YEL}],t,C.fin+.06,240,136);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]];
  [72,76,79,84].forEach((n,i)=>tone(.05+i*.07,mid(n),.4,.2,'triangle'));music(.35,C.ochi-.05,120,1.3,or);
  tone(C.ochi,420,.6,.3,'sawtooth',90);for(let i=0;i<5;i++)tone(C.ochi+.7+i*.24,i%2?720:680,.05,.16,'triangle');
  music(C.coada,C.motiv-.05,92,1.2,pn);noise(C.coada,2,.16,600,.5,500);for(let i=0;i<3;i++)tone(C.coada+.3+i*.6,988,.18,.16,'triangle',784);
  for(let i=0;i<2;i++)tone(C.motiv+.2+i*.18,1760,.08,.22,'triangle');for(let i=0;i<4;i++)tone(C.motiv+.6+i*.32,i%2?1100:900,.025,.16,'square');music(C.motiv+.1,C.frumos-.05,84,.8,pn);
  tone(C.frumos+.05,660,.5,.22,'triangle',520);[72,76,79,83].forEach((n,i)=>tone(C.frumos+.7+i*.1,mid(n),.6,.13,'triangle'));music(C.frumos+.2,C.bani-.05,104,.9,or);
  music(C.bani,C.asta-.05,144,1.4,or);noise(C.bani+.05,.3,.4,2600,.8,4000);[88,91,96].forEach((n,i)=>tone(C.bani+.1+i*.07,mid(n),.4,.18));
  for(const n of[60,64,67,72,76])tone(C.asta+.3,mid(n),1.5,.11,'triangle');for(let i=0;i<8;i++)tone(C.asta+.35+i*.07,mid(84+[0,2,4,7,9,12,14,16][i]),.4,.09);noise(C.asta,.5,.22,700,.6,2600);
  music(C.asta+.8,C.acasa-.03,132,1.1,or);
  tone(C.acasa+.02,520,.5,.35,'sawtooth',90);music(C.acasa+.4,C.trei-.05,126,1.2,or);
  for(let i=0;i<3;i++)noise(C.sens+.25+i*.5,.13,.4,3200,1.4,2500);[72,76,79,84].forEach((n,i)=>tone(C.sens+1.5+i*.08,mid(n),.45,.18,'triangle'));music(C.sens+.1,C.fin-.05,100,.8,or);
  for(let i=0;i<3;i++){noise(C.trei+.12+i*.28,.12,.45,900,.8,2600);tone(C.trei+.2+i*.28,500+i*160,.16,.28,'triangle',760+i*200);}music(C.trei+.9,C.sens-.05,138,1.2,or);
  noise(C.fin+.5,.12,.7,5200,.8,2400);tone(C.fin+.5,1800,.05,.25,'square');music(C.fin,DUR-.2,138,1.4,or);miau(a,env,C.fin+1.05,430,360,240,.5);
  for(const k of['coada','motiv','frumos','asta','trei','sens','fin'])noise(C[k]-.06,.2,.35,900,.8,4200);};
