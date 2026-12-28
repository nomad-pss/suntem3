/* Episodul 25: Un loc de parcare (toți trei; Poiana Brașov e plină, așa că se mută în parcare).
   Folosește ep2, ep3, andru, ep8, viu, ep22 (mașina, habitaclul), ep23 (mașina din spate), ep24 (pârtia). */
DUR=26.4;
CUT={plin:2.4,loc:4.4,gratar:7.2,tur:9.8,jeep:11.8,pis:13.8,gasit:17,inchis:18.8,pleci:21,nu:22.7};
REPLICI=[['andra',.3,1.2],['andra',CUT.jeep+.2,1],['andru',CUT.nu+.2,1]];
/* ---------- RECUZITĂ ---------- */
/* rândul de mașini parcate; o.gol = locul pe care îl desenează o.f în loc de mașină */
function rand25(y,s,n0,o={}){for(let i=0;i<6;i++){const x=-110+i*265*s/.66;P(`M${x-132*s/.66},${y+120*s} L${x-150*s/.66},${y-60*s}`,null,8,'#fff');if(i===o.gol){if(o.f)o.f(x,y,s);}else spate23(x,y,s,CM[(i*3+n0)%7],{nr:['B 10 SKI','BV 24 ORE','CT 77 MRE','PH 16 LOC','IS 05 VAC','CJ 88 ZAP'][i]});}}
function parcare25(t,o={}){munte(t,{faraCruce:1});P('M-500,1010 L300,1080 L1600,820 L1600,1300 L-500,1300Z','#fff',8);for(let i=0;i<4;i++){const q=(t*.16+i/4)%1;E(1300-q*1300,900+q*160+Math.sin(q*30)*10,9,12,CM[i],4);}
  c.fillStyle='#8a8798';c.fillRect(-500,1190,2100,1400);P('M-500,1190 L1600,1190',null,8);rand25(1230,.66,0,o);}
/* mașină din față; f = cine se vede prin parbriz */
function fata25(x,y,s,k,o={}){G(x,y,o.r||0,s,()=>{E(0,250,330,30,'rgba(43,27,51,.25)',0);for(const q of[-1,1])R(q*215-52,150,104,110,22,'#2b2438',8);P('M-290,190 L-296,20 Q-290,-40 -240,-56 L-196,-250 Q-186,-284 -146,-284 L146,-284 Q186,-284 196,-250 L240,-56 Q290,-40 296,20 L290,190 Q280,206 250,206 L-250,206 Q-280,206 -290,190Z',k,10);
    const w='M-212,-62 L-170,-238 Q-166,-252 -146,-252 L146,-252 Q166,-252 170,-238 L212,-62Z';P(w,'#3a3358',8);c.save();c.clip(new Path2D(w));if(o.f)o.f();c.restore();P(w,null,8);
    for(const q of[-1,1]){E(q*216,50,50,50,o.lum?'#fff3b0':'#fff',8);if(o.rau)P(`M${q*276},-22 L${q*160},24`,null,22,k);}
    if(o.jeep){R(-120,10,240,90,18,'#2b2438',7);for(let i=-2;i<3;i++)R(i*44-9,18,18,74,6,'#b9b9c8',0);R(-250,120,500,44,16,'#8a94a6',8);}else{P('M-110,30 L110,30 M-100,60 L100,60',null,12);R(-76,112,152,48,8,'#fff',6);txt(o.nr||'B 04 SKI',0,137,26,{ol:0,f:INK});}
    if(o.bagaj){R(-150,-354,140,72,10,'#a5633f',8);R(10,-342,130,60,10,'#3fa9a5',8);}if(o.jeep)for(let i=-2;i<3;i++)E(i*62,-306,22,22,'#fff3b0',6);});if(o.lum)for(const q of[-1,1])glow(x+q*216*s,y+50*s,250*s,.55,'255,240,170');}
const noi25=(e,m)=>{G(-108,-120,0,.4,()=>{torso();head({eye:[e,e],mouth:m,browUp:8});});G(108,-124,0,.4,()=>{andruBody();andruHead({eye:[e,e],mouth:m==='smile'?'proud':m});});};
const picioare25=()=>{for(const d of[-1,1])R(d*105-62,700,124,230,20,'#4a5a9a');};
function chei25(x,y,t){G(x,y,sin(t*14)*.2,1,()=>{E(0,-14,30,30,null,13,0,YEL);R(-13,14,26,74,8,'#8a94a6',6);});}
function gratar25(x,y,s,t){G(x,y,0,s,()=>{for(const q of[-1,1])P(`M${q*70},40 L${q*110},230`,null,14);P('M-150,-20 L150,-20 Q140,90 0,90 Q-140,90 -150,-20Z','#d9445a',9);R(-160,-36,320,24,10,'#2b2438',5);for(let i=0;i<5;i++)R(-128+i*54,-62,40,30,13,'#8a4a2c',6);for(let i=0;i<4;i++){const q=(t*.5+i/4)%1;c.globalAlpha=.6*(1-q);E(-80+i*55+sin(t*3+i)*22,-90-q*280,30+q*40,26+q*34,'#fff',0);c.globalAlpha=1;}});}

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT,N=()=>snow(-200,-200,1500,2300,t);
  if(t<C.plin){cam(1.01+t*.012,540,1000,()=>habitaclu(t,{eye:['happy','happy'],mouth:'laugh',browUp:8},{eye:['open','open'],mouth:'smile',gx:-.3,browUp:4},{gol:1,co:{judge:.5}}));timeTag('10:00',t,0);caption(['Andra: „Azi vedem',{s:'POIANA BRAȘOV!”',f:YEL}],t,0,330,92);}
  else if(t<C.loc){const u=t-C.plin;shotCam(u,540,1080,1.02,()=>{parcare25(t);masina(lerp(-500,560,eo(prog(u,0,1.1))),1640,1.4,ROSIE,1,{bagaj:1,cap:()=>{capA(u>1?'tiny':'happy',u>1?'o':'smile');capB(u>1?'tiny':'open','flat');}});
      G(540,800,0,back(prog(u,.3,.6)),()=>{R(-12,60,24,250,4,'#8a94a6',7);R(-250,-130,500,220,22,'#2f6fd0',10,'#fff');txt('P',-168,-18,150,{ol:0});R(-90,-90,310,140,14,'#160d20',6);txt('0 LOCURI',65,-18,58,{ol:0,f:'#ff4d4d'});});N();});caption(['Parcarea',{s:'e PLINĂ.',f:YEL}],t,C.plin+.06,240,124);}
  else if(t<C.gratar){const u=t-C.loc,b=Math.abs(sin(u*7));cam(1.02+u*.03,540,1100,()=>{parcare25(t);fata25(400,1440+sin(u*20)*3,1.42,ROSIE,{bagaj:1,lum:1,nr:'AG 03 NOI',f:()=>{cat(0,-96,.42,{t,judge:0,shock:1});noi25('tiny','smile');}});
      G(805,1350-b*16,sin(u*7)*.03,.74,()=>{picioare25();person(0,0,0,1,{eye:['tiny','tiny'],gx:-.9,mouth:'wobble',brow:-.4,browUp:12});sweat();withArm(FOLK[0][3],()=>arm(232,350,225,130,90,40));hand(225,112);chei25(230,50,t);});N();});
    caption(u<1.1?['Un om cu',{s:'CHEI!',f:YEL}]:['Îl urmărim.',{s:'DISCRET.',f:YEL}],t,C.loc+(u<1.1?.06:1.1),240,132);}
  else if(t<C.tur){const u=t-C.gratar,k=back(prog(u,.55,.85));shotCam(u,540,1080,1.02,()=>{parcare25(t);masina(130,1700,1.3,ROSIE,1,{bagaj:1,cap:()=>{capA('tiny','o');capB('tiny','flat');}});
      G(810,1220,0,.76,()=>{picioare25();person(0,0,0,1,{eye:['happy','happy'],mouth:'laugh',brow:0});withArm(FOLK[0][3],()=>arm(-232,350,-270,300+sin(t*9)*24,-70,60));hand(-272,300+sin(t*9)*24);P(`M-272,${296+sin(t*9)*24} L-330,${420+sin(t*9)*24}`,null,14,'#8a94a6');});if(k>.02)gratar25(500,1590,k*1.05,t);N();});
    caption(u<.5?['Nu pleca.']:['Nu pleca.',{s:'A scos GRĂTARUL.',f:YEL}],t,C.gratar+.06,240,100);}
  else if(t<C.jeep){const u=t-C.tur;shotCam(u,540,1000,1.02,()=>habitaclu(t,{eye:['half','half'],mouth:'flat',wild:1},{eye:['tiny',sin(u*30)>.4?'half':'tiny'],mouth:'wobble',brow:-.4,browUp:10,bags:1},{gol:1,vol:sin(u*2.4)*.8,co:{judge:1},jos:firimituri}));timeTag('15:40',t,C.tur);caption(['Turul 27',{s:'prin PARCARE.',f:YEL}],t,C.tur+.06,330,116);}
  else if(t<C.pis){const u=t-C.jeep,q=u>.85;if(!q)shotCam(u,540,1000,1.04,()=>habitaclu(t,{eye:['open','open'],gx:.9,mouth:'laugh',browUp:18,wild:1},{eye:['open','open'],gx:.9,mouth:'o',browUp:16,bags:1},{gol:1,co:{judge:.4,gx:.8},jos:firimituri,a:()=>{withArm(HOOD,()=>arm(232,350,330,150,60,40));hand(336,132,-.4);}}));
    else cam(1.04+(u-.85)*.12,540,1180,()=>{parcare25(t);fata25(540,1420+sin(u*40)*3,1.6,'#4a4458',{jeep:1,rau:1,lum:1,f:()=>G(0,-152,0,.42,()=>person(3,0,0,1,{eye:['half','half'],mouth:'proud',brow:.9}))});N();});
    caption(q?['Îl vrea',{s:'și un JEEP.',f:YEL}]:['Andra: „Un',{s:'LOC!”',f:YEL}],t,C.jeep+(q?.85:.06),240,132);}
  else if(t<C.gasit){const u=t-C.pis,q=u>1.7,v=u-1.7;if(!q)cam(1.2+.75*eio(prog(u,.5,1.4)),lerp(500,420,prog(u,.5,1.4)),1190,()=>{parcare25(t,{gol:2,f:(x,y)=>{glow(x,y+90,330,.5,'255,240,170');cat(x,y+24,.5,{t,judge:1});}});N();});
    else cam(1.04,540,1180,()=>{parcare25(t);const k=Math.pow(prog(v,.55,1.35),2);fata25(540+sin(v*60)*(5*(1-k))+k*1500,1420,1.6,'#4a4458',{jeep:1,rau:v<.3,lum:1,f:()=>G(0,-152,0,.42,()=>person(3,0,0,1,{eye:['tiny','tiny'],mouth:'wobble',brow:-.5,browUp:14}))});N();});
    caption(['Pisica',{s:'ȚINE LOCUL.',f:YEL}],t,C.pis+.06,240,132);}
  else if(t<C.inchis){const u=t-C.gasit,k=eo(prog(u,.15,.8));cam(1.75-.15*eo(prog(u,.8,1.4)),440,1210,()=>{parcare25(t,{gol:2,f:(x,y,s)=>spate23(x,y+(1-k)*420,s*(1+(1-k)*.5),ROSIE,{noi:1,nr:'AG 03 NOI',fr:1})});for(let i=0;i<30;i++){const q=(u*.6+i*.137)%1;if(u>.8)G((i*173)%1100,560+q*1400,t*3+i,1,()=>R(-12,-7,24,14,3,[YEL,RED,'#8fd19e','#fff'][i%4],0));}N();});caption([{s:'AM PARCAT!!!',f:YEL}],t,C.gasit+.06,270,118);}
  else if(t<C.pleci){const u=t-C.inchis;shotCam(u,540,1060,1.02,()=>{munte(t,{faraCruce:1});P('M-500,1080 L300,1180 L1600,860 L1600,2400 L-500,2400Z','#fff',9);P('M-500,1010 L1600,560',null,7);for(let i=0;i<5;i++){const x=i*420-450,y=1010-(x+500)*.214;P(`M${x},${y} l0,70`,null,7);R(x-44,y+66,88,20,8,'#d9544a',6);}
      G(540,960,-.02,back(prog(u,.15,.45)),()=>{for(const d of[-1,1])R(d*220-11,80,22,230,4,'#8a94a6',7);R(-330,-130,660,240,22,RED,11,'#fff');txt('PÂRTIE ÎNCHISĂ',0,-62,66,{ol:0});txt('Program: 9:00 – 16:00',0,34,50,{ol:0,f:YEL});});
      G(270,1400,0,.8,()=>{coat();head({eye:['tiny','tiny'],gy:-.6,mouth:'o',browUp:16});hat();});G(810,1380,0,.82,()=>{andruBody(1);andruHead({eye:['tiny','tiny'],gy:-.6,mouth:'flat',browUp:14});});grade(.22);N();});timeTag('16:01',t,C.inchis);caption(['Între timp, pârtia',{s:'s-a ÎNCHIS.',f:YEL}],t,C.inchis+.06,330,96);}
  else if(t<C.nu){const u=t-C.pleci;cam(1.03,540,1140,()=>{parcare25(t);fata25(540,1420,1.55,'#5a7fb8',{lum:1,nr:'B 99 LOC',f:()=>G(0,-152,0,.42,()=>person(4,0,0,1,{eye:['open','open'],mouth:'smile',brow:-.2,browUp:10}))});N();});caption(['Alt șofer:',{s:'„PLECAȚI?”',f:YEL}],t,C.pleci+.06,240,132);}
  else{const u=t-C.nu;cam(1.5-.48*eio(prog(u,.55,1.35)),lerp(400,540,prog(u,.55,1.35)),lerp(1330,1130,prog(u,.55,1.35)),()=>{parcare25(t,{gol:2,f:(x,y,s)=>{spate23(x,y,s,ROSIE,{noi:0,nr:'AG 03 NOI'});}});
      P('M-100,1010 Q220,1130 540,1030 Q860,1130 1180,1010',null,6);for(let i=0;i<13;i++){const x=-60+i*98;E(x,1020+Math.abs(sin((x+100)/640*PI))*52+14,14,18,(i+Math.floor(t*4))%2?YEL:['#ff5d6c','#8fd19e','#5ab0ff'][i%3],5);}cat(420,1040,.36,{t,judge:1});
      G(880,1290,0,.66,()=>{picioare25();person(0,0,0,1,{eye:['happy','happy'],mouth:'laugh',brow:0});withArm(FOLK[0][3],()=>arm(-232,350,-250,160,-80,40));hand(-250,140);R(-286,60,60,90,10,'#fff',7);});
      G(120,1420,0,.66,()=>{coat();head({eye:['happy','happy'],mouth:'smile'});hat();P('M-124,-6 L-6,-6 Q-12,62 -62,62 Q-116,62 -124,-6Z M124,-6 L6,-6 Q12,62 62,62 Q116,62 124,-6Z','#1a1026',7);});
      G(420,1300,0,.7,()=>{andruBody(1);andruHead({eye:['half','half'],mouth:'proud',brow:.6,browUp:8});withArm(GEACA,()=>arm(232,350,330,360+sin(t*8)*20,60,80));hand(330,356+sin(t*8)*20);P(`M330,${356+sin(t*8)*20} L352,${470+sin(t*8)*20}`,null,14,'#8a94a6');});gratar25(690,1690,.95,t);N();});
    caption(['Andru:',{s:'„În MARTIE.”',f:YEL}],t,C.nu+.06,240,132);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]],motor=(x,y,v=.11)=>{for(let r=RT(x);r<RT(y)-.05;r+=.24)raw.tone(r,58,.22,v,'sawtooth',54);},claxon=(x,f=392,d=.28,v=.13)=>{for(const k of[1,1.26])tone(x,f*k,d,v,'sawtooth');},jos=x=>[67,63,60].forEach((n,i)=>tone(x+i*.15,mid(n),.35,.28,'triangle')),sus=x=>[72,76,79,84].forEach((n,i)=>tone(x+i*.06,mid(n),.35,.18,'triangle'));
  motor(0,C.pis);music(.05,C.plin-.05,132,1.4,or);jos(C.plin+.6);music(C.plin+1.15,C.loc-.05,92,1,pn);claxon(C.plin+1.3,330);
  tone(C.loc+.05,1700,.12,.14,'triangle');tone(C.loc+.18,2100,.16,.14,'triangle');for(let i=0;i<7;i++)tone(C.loc+.9+i*.26,mid([45,46,45,46,45,46,48][i]),.2,.3,'triangle');music(C.loc+.2,C.gratar-.05,96,1,pn);
  tone(C.gratar+.05,600,.4,.22,'triangle',220);noise(C.gratar+.55,C.tur-C.gratar-.6,.16,4200,.8,3600);music(C.gratar+.6,C.tur-.05,124,1.4,or);
  music(C.tur,C.jeep-.05,80,1.1,pn);for(let i=0;i<3;i++)noise(C.tur+.2+i*.55,.3,.18,1400,2,900);
  sus(C.jeep+.05);tone(C.jeep+.9,82,1,.4,'sawtooth',62);claxon(C.jeep+1.25,220,.5,.16);
  for(let i=0;i<4;i++)tone(C.pis+.1+i*.36,mid(40),.3,.34,'triangle');noise(C.pis+.05,1.5,.12,400,.6,700);miau(a,env,C.pis+1,300,260,200,.6);for(let i=0;i<6;i++)tone(C.pis+2+i*.19,1100,.09,.14,'square');music(C.pis+1.75,C.gasit-.05,150,1.2,or);
  noise(C.gasit+.15,.6,.4,2400,3,1500);[72,76,79,84,88].forEach((n,i)=>tone(C.gasit+.75+i*.07,mid(n),.5,.17,'triangle'));music(C.gasit+.2,C.inchis-.05,160,1.4,or);
  tone(C.inchis+.15,110,.4,.4,'sine',60);jos(C.inchis+.5);music(C.inchis+1.1,C.pleci-.05,84,1,pn);
  claxon(C.pleci+.1,440,.12);claxon(C.pleci+.3,440,.12);music(C.pleci+.5,C.nu-.05,108,1.1,pn);tone(C.nu+.05,130,.3,.4,'triangle',90);sus(C.nu+.6);music(C.nu+.65,DUR-.2,132,1.6,or);noise(C.nu+.7,2.6,.08,4200,.8,3600);
  for(const k of['plin','loc','gratar','tur','jeep','pis','gasit','inchis','pleci','nu'])noise(C[k]-.06,.2,.32,900,.8,4200);};
