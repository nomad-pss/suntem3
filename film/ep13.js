/* Episodul 13: Aspiratorul (amândoi; Andru merge la Smart Bazar Pitești, la Andreea și Bogdan). Folosește ep2, ep3, andru, ep8. */
DUR=22.4;
CUT={rep:2.6,sufla:5.2,mag:7.6,intr:10,rasp:12.8,lampa:15.2,doua:17.6,acasa:19.4};
const NAVY='#16244f',SB='#2f6fd6';
/* ---------- OBIECTE ---------- */
function aspirator(x,y,s=1,o={}){G(x,y,0,s,()=>{P(`M150,-20 C260,-60 300,-260 250,-${o.h||420}`,null,30,INK);P(`M150,-20 C260,-60 300,-260 250,-${o.h||420}`,null,18,'#5b5f73');
  R(-170,-120,330,160,70,'#e8473f');R(-120,-100,150,60,26,'#ffb3a8',5);E(-110,40,42,42,'#3b3550');E(100,40,42,42,'#3b3550');E(-110,40,14,14,'#ccc',0);E(100,40,14,14,'#ccc',0);if(o.mort){P('M-40,-80 l30,30 M-10,-80 l-30,30 M40,-80 l30,30 M70,-80 l-30,30',null,8);}});}
function perie(x,y,r=0){G(x,y,r,1,()=>{P('M0,0 L0,-360',null,24,INK);P('M0,0 L0,-360',null,12,'#9aa0b4');R(-90,-6,180,46,14,'#5b5f73');for(let i=0;i<9;i++)P(`M${-80+i*20},40 l0,14`,null,5);});}
function nor(x,y,k,col='#8b8790',s=1){if(k<=0||k>=1)return;c.save();c.globalAlpha=1-k*k;for(let i=0;i<9;i++){const a=i/9*2*PI,d=eo(k)*190*s;E(x+Math.cos(a)*d,y+sin(a)*d*.6-k*80,(60+i%3*20)*s*(.6+k),(50+i%2*14)*s*(.6+k),col,6);}c.restore();}
function robot(x,y,s=1,t=0){G(x,y,0,s,()=>{E(0,30,190,52,'#2b2438',7);E(0,0,190,64,'#e8eef6',8);E(0,-10,120,36,'#cfd6e4',5);E(0,-12,26,12,'#59c27a',4);for(const d of[-1,1])P(`M${d*120},40 l${d*40},16`,null,8,'#5b5f73');});}
function cutie(x,y,s=1,r=0){G(x,y,r,s,()=>{R(-130,-170,260,300,10,'#d8a46a');P('M-130,-170 L-100,-206 L160,-206 L130,-170Z','#e6bd86',8);P('M130,-170 L160,-206 L160,96 L130,130Z','#b8834c',8);R(-100,-140,200,30,6,NAVY,0);txt('ROBOT',0,-124,26,{ol:0,f:'#fff'});G(0,-20,0,.55,()=>robot(0,0,1));txt('ASPIRATOR',0,80,26,{ol:0,f:NAVY});});}
function sigla(x,y,s=1){G(x,y,0,s,()=>{E(0,0,230,230,'#c9d2e4',10);E(0,0,208,208,NAVY,0);E(0,0,208,208,null,12,0,SB);
  for(const[a,b]of[[-150,-40],[160,-60],[-120,110],[140,100]])G(a,b,0,1,()=>P('M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5Z',YEL,0));
  R(-80,-170,160,90,8,'#d8a46a',6);P('M-80,-170 L-104,-198 L-20,-176Z M80,-170 L104,-198 L20,-176Z','#e6bd86',6);
  txt('SMART',0,-38,78,{f:'#fff'});txt('BAZAR',0,44,82,{f:YEL});P('M-190,92 L190,92 L170,124 L190,156 L-190,156 L-170,124Z','#d9263a',7);txt('- PITEȘTI -',0,125,40,{ol:0,f:'#fff'});});}
function tricou(){torso(NAVY,'#0f1a3a',false);txt('SMART',0,420,40,{ol:0,f:'#fff'});txt('BAZAR',0,466,42,{ol:0,f:YEL});}
function andreea(o={}){P('M-176,-40 C-200,-230 200,-230 176,-40 L196,330 Q0,370 -196,330Z','#7a4a2c');tricou();head({style:'short',hair:'#7a4a2c',skin:'#f6d1b4',lid:'#e8b896',eye:['open','open'],mouth:'smile',...o});}
function bogdan(o={}){tricou();head({style:'short',hair:'#3a2a24',skin:'#eec29e',lid:'#dcae88',glasses:1,eye:['open','open'],mouth:'smile',...o,under:()=>P('M-140,40 C-140,120 -70,166 0,168 C70,166 140,120 140,40 C120,90 90,104 60,100 C30,90 -30,90 -60,100 C-90,104 -120,90 -140,40Z','rgba(60,40,40,.35)',0)});}
function magazinInt(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#eaf1ff');g.addColorStop(1,'#cfdcf5');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);c.fillStyle=SB;c.fillRect(-400,860,W+800,26);
  for(const y of[620,860]){R(-60,y,1200,26,6,'#b5714e',6);for(let i=0;i<9;i++){const x=-20+i*130,h=80+(i*37)%70,k=['#d8a46a','#e6bd86','#c98f5f',NAVY,'#d9263a'][i%5];R(x,y-h,104,h,8,k,6);if(k===NAVY)txt('SB',x+52,y-h/2,30,{ol:0,f:YEL});}}
  for(let i=0;i<12;i++){const x=-60+i*100,f=k=>96+Math.abs(sin(k*PI/4))*40;if(i)P(`M${x-100},${f(i-1)} L${x},${f(i)}`,null,9,'#2f8f5b');E(x,f(i)+14,13,17,['#ffd769','#ff5d6c','#7fd0ff'][(i+Math.floor(t*4))%3],5);}}
function tejghea(y=1460){R(-120,y,1320,80,16,NAVY,8);c.fillStyle='#22336a';c.fillRect(-120,y+80,1320,700);P(`M-120,${y+80} L1200,${y+80}`,null,8);txt('SMART BAZAR',380,y+170,60,{ol:0,f:'rgba(255,215,105,.9)'});}
function lista(x,y,s,r=0){G(x,y,r,s,()=>{R(-90,-130,180,260,10,'#fffdf2');txt('ÎNTREBĂRI',0,-96,26,{ol:0,f:RED});for(let i=0;i<6;i++){txt((i+1)+'.',-66,-50+i*30,20,{ol:0,f:'#555'});R(-46,-56+i*30,110-(i*23)%40,10,4,'#bbb',0);}});}

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.rep){const u=t,p=u>1.1,f=u-1.1,w=p?0:sin(u*9)*60;shotCam(u,540,1020,1,()=>{living(t,{notree:1});G(640,1050,0,.95,()=>{picioare();andruBody();andruHead(p?{eye:['tiny','tiny'],gx:-.4,gy:.6,mouth:'wobble',browUp:20}:{eye:['happy','happy'],mouth:'smile'});withArm(BLUE,()=>arm(-222,350,-260+w*.3,560,-60,60));});perie(380+w,1780,-.1);hand(386+w*.92,1420);aspirator(720,1690,.95,{mort:p,h:330});cat(150,1600,.8,{t,judge:p?.9:.5,gx:.7});
      if(p){nor(720,1560,prog(f,0,1.2),'#77727c');}});
    caption(p?['Aspiratorul',{s:'a făcut PUF.',f:YEL}]:['Duminică.',{s:'Curățenie.',f:YEL}],t,p?1.15:0,250,112);}
  else if(t<C.sufla){const u=t-C.rep;shotCam(u,540,1080,1.04,()=>{living(t,{notree:1});G(540,1160,0,.95,()=>{andruBody();andruHead({eye:['open','open'],gy:.9,mouth:'proud',browUp:4,brow:.4});withArm(BLUE,()=>{arm(222,350,170,520,70,60);arm(-222,350,-150,540,-70,60);});G(150,500,.4+sin(u*14)*.3,1,()=>{R(-10,-110,20,110,6,'#9aa0b4',5);R(-22,0,44,90,16,YEL,6);});hand(160,520);hand(-150,530);});
      const K=[[160,1690,0],[330,1760,.8],[780,1730,2],[930,1650,1],[620,1800,.3]];aspirator(680,1640,.8,{h:260});for(const[a,b,r]of K)G(a,b,r,1,()=>{R(-8,-30,16,60,4,'#9aa0b4',5);R(-18,-38,36,14,4,'#9aa0b4',5);});if(u>1.2)for(let i=0;i<3;i++)G(470+i*70,1560,0,1,()=>{R(-6,-20,12,40,3,'#c9c9d6',4);});cat(150,1620,.75,{t,judge:1,gx:.8});});
    caption(u<1.2?['Andru: „Îl',{s:'repar EU.”',f:YEL}]:['Au rămas',{s:'3 șuruburi.',f:YEL}],t,u<1.2?C.rep+.06:C.rep+1.2,250,112);}
  else if(t<C.mag){const u=t-C.sufla,k=prog(u,.3,1.4);shotCam(u,540,1020,1.03,()=>{living(t,{notree:1});G(280,1070,0,.95,()=>{picioare();torso();head({eye:k>.5?['half','half']:['tiny','tiny'],gx:.6,mouth:'flat',brow:-.6,wild:1});c.save();c.globalAlpha=.55*k;c.fillStyle='#8b8790';c.beginPath();c.ellipse(0,0,260,330,0,0,7);c.fill();c.restore();});
      cat(470,1640,.7,{t,judge:1,gx:-.3});c.save();c.globalAlpha=.5*k;E(470,1580,150,140,'#8b8790',0);c.restore();G(820,1060,0,.9,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead({eye:['tiny','tiny'],gx:-.8,mouth:'wobble',browUp:18});if(u>.8)sweat();});aspirator(780,1720,.8,{h:220});
      for(let i=0;i<14;i++){const q=(u*1.3+i/14)%1;E(lerp(640,180,q)+sin(i*3)*40,lerp(1640,1150,q)+sin(i*5)*90,30+q*60,24+q*40,'rgba(130,126,136,.55)',0);}});
    caption(['Acum',{s:'SUFLĂ.',f:YEL}],t,C.sufla+.25,260,140);}
  else if(t<C.mag+2.4){const u=t-C.mag,x=lerp(-120,560,eo(prog(u,0,1.7))),b=Math.abs(sin(u*9))*-14;cam(1.02+u*.012,540,1000,()=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#9fc4ec');g.addColorStop(1,'#d9e8f7');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);snow(-100,-100,1300,2200,t);
      R(-80,300,1240,1300,0,'#f3ead8',10);R(-80,300,1240,90,0,NAVY,10);R(560,880,460,720,12,'#bfe3f5',10);P('M790,880 L790,1600',null,8);E(760,1250,12,12,'#8a94a6',5);E(820,1250,12,12,'#8a94a6',5);for(const[a,b]of[[600,960],[650,1060],[880,1000]])P(`M${a},${b} l90,-90`,null,8,'rgba(255,255,255,.7)');
      R(60,880,420,460,12,'#bfe3f5',10);for(let i=0;i<4;i++){const k=['#d8a46a',NAVY,'#d9263a','#e6bd86'][i];R(90+i*96,1180-(i%2)*60,84,160+(i%2)*60,8,k,6);}G(270,1040,0,.4,()=>robot(0,0,1));
      sigla(540,660,1.05);c.fillStyle='#b7c3d6';c.fillRect(-400,1600,W+800,800);P('M-400,1600 L1500,1600',null,10);
      G(x,1240+b,0,.85,()=>{andruBody(1);andruHead({eye:['open','open'],gx:.8,mouth:'smile'});});});
    caption(['Andru merge la',{s:'SMART BAZAR.',f:YEL}],t,C.mag+.06,170,96);}
  else if(t<C.lampa){const r=t>=C.rasp,u=t-(r?C.rasp:C.intr);shotCam(u,540,1000,1.02,()=>{magazinInt(t);G(200,1000,0,.82,()=>andreea({gx:.6,mouth:r?'laugh':'smile',eye:r?['happy','happy']:['open','open']}));G(520,990,0,.84,()=>{bogdan({gx:-.5,mouth:r?'proud':'smile',browUp:r?8:0});if(r)withArm(NAVY,()=>arm(-222,340-0,-120,500,-60,60));});tejghea();if(r){cutie(440,1390,.85,-.05);hand(420,1430);}
      G(845,1060,0,.88,()=>{andruBody(1);G(0,0,0,1,()=>andruHead({eye:r?['happy','happy']:['open','open'],gx:-.8,mouth:r?'laugh':'flat',browUp:r?6:10}));withArm(GEACA,()=>arm(-222,350,-200,560,-60,60));lista(-200,470,1.1,-.1);hand(-200,580);});});
    caption(r?['Bogdan: „Și eu am',{s:'47 de RĂSPUNSURI.”',f:YEL}]:['Andru: „Am 47',{s:'de ÎNTREBĂRI.”',f:YEL}],t,r?C.rasp+.06:C.intr+.06,250,r?96:106);}
  else if(t<C.acasa){const d=t>=C.doua,u=t-(d?C.doua:C.lampa);shotCam(u,540,1000,1.02,()=>{magazinInt(t);G(200,1000,0,.82,()=>{andreea({gx:.5,mouth:d?'laugh':'smile',eye:d?['happy','happy']:['open','open'],browUp:d?0:8});withArm(NAVY,()=>arm(222,340,190,420,60,60));});G(520,990,0,.84,()=>bogdan({gx:-.5,eye:d?['happy','happy']:['open','open'],mouth:'smile'}));tejghea();mushroom(390,1410,.95);hand(370,1440);if(d)mushroom(560,1410,.95);cutie(690,1400,.7,.05);
      G(845,1060,0,.88,()=>{andruBody(1);G(0,0,0,1,()=>andruHead(d?{eye:['closed','closed'],mouth:'smile',browUp:4}:{eye:['open','open'],gx:-.8,gy:.2,mouth:'flat',browUp:10,brow:-.2}));if(d){withArm(GEACA,()=>arm(222,350,200,80,80,60));hand(200,60);R(186,-50,28,100,14,SKIN,7);R(222,-40,28,96,14,SKIN,7);}});if(!d)for(let i=0;i<3;i++)E(990+i*40,700-i*30,10+i*4,10+i*4,'#fff',5);});
    caption(d?['Andru:',{s:'„…Dă-mi DOUĂ.”',f:YEL}]:['Andreea: „Și o',{s:'lampă ciupercuță?”',f:YEL}],t,d?C.doua+.06:C.lampa+.06,250,d?112:100);}
  else{const u=t-C.acasa,x=540+sin(u*1.6)*230,y=1600+Math.cos(u*1.6)*40;shotCam(u,540,1040,1.02,()=>{living(t,{notree:1,night:1});glow(270,1120,520,.4,'255,215,120');G(270,1050,0,.92,()=>{picioare();torso();head({eye:['happy','happy'],mouth:'laugh'});withArm(HOOD,()=>{arm(-232,350,-130,450,-60,90);arm(232,350,130,450,60,90);});});mushroom(200,1500,.8);mushroom(350,1500,.8);hand(-130+270,1470);hand(130+270,1470,PI);
      G(820,1040,0,.92,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead({eye:['happy','happy'],gx:-.5,mouth:'smile'});});hearts(820,780,t,3);
      robot(x,y,1.05,t);cat(x,y-150,.75,{t,judge:.2,gy:-.2});G(x,y-150,0,.75,()=>G(0,-210,0,1,()=>P('M-70,40 L-80,-30 L-36,4 L0,-46 L36,4 L80,-30 L70,40Z',YEL,7)));for(let i=0;i<4;i++)P(`M${x-sin(u*1.6)*(230+i*40)/230*80-60},${y+30+i*10} l-${60+i*20},0`,null,7,'rgba(255,255,255,.6)');});
    caption(['Pisica: „Mi-a',{s:'luat MAȘINĂ.”',f:YEL}],t,C.acasa+.06,250,112);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],sh=[[60,64,67,71],[65,69,72,76],[62,65,69,72],[67,71,74,77]];
  music(0,1.05,120,1.4,or);{const x=RT(.05),e=RT(1.1);for(let q=x;q<e;q+=.05)raw.tone(q,118+((q*20)%3),.06,.12,'sawtooth');}noise(1.1,.5,.8,500,.6,200);tone(1.12,300,.6,.35,'sawtooth',60);[[392,370],[370,349],[349,330],[330,262]].forEach(([f0,f1],i)=>tone(1.75+i*.2,f0,i<3?.18:.6,.28,'sawtooth',f1));tone(2.55,131,.4,.25,'sine',98);
  music(C.rep,C.sufla-.1,112,1.3,or);for(let i=0;i<6;i++)tone(C.rep+.3+i*.16,2400+(i%2)*300,.04,.12,'square');for(let i=0;i<3;i++)tone(C.rep+1.25+i*.12,1900,.05,.2,'triangle');
  noise(C.sufla+.2,1.8,.4,800,.5,500);tone(C.sufla+.2,200,1.8,.18,'sawtooth',230);
  music(C.mag,C.lampa-.1,124,1.5,sh);music(C.lampa,C.acasa-.1,118,1.4,sh);[72,76,79,84].forEach((n,i)=>tone(C.rasp+.3+i*.07,mid(n),.35,.14));
  tone(C.doua+.1,523,.18,.25,'triangle');tone(C.doua+.3,784,.4,.25,'triangle');noise(C.mag+1.9,.15,.25,3000,1,2000);tone(C.mag+1.95,1568,.4,.18,'triangle');tone(C.mag+2.1,1319,.5,.18,'triangle');
  music(C.acasa,DUR-.05,120,1.4,or);{const x=RT(C.acasa),e=RT(DUR);for(let q=x;q<e;q+=.12)raw.tone(q,180,.1,.05,'sawtooth',178);}miau(a,env,C.acasa+.6,480,640,470,.4);
  for(const k of['rep','sufla','mag','intr','rasp','lampa','doua','acasa'])noise(C[k]-.06,.2,.35,900,.8,4200);};
