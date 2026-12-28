/* Episodul 21: Cutia (toți trei; un colet primit pe 14 decembrie 2026 are ultima zi de retur pe 28).
   Folosește ep2, ep3, andru, ep8 (picioare), viu. */
DUR=25.2;
CUT={cutia:2.4,zile:4.4,retur:6.6,lui:8.6,doarme:10.8,sunca:13,luat:15,noapte:17,miez:19,liber:21,fin:23};
REPLICI=[['andra',CUT.retur+.3,1.1],['andru',CUT.doarme+.3,1],['andra',CUT.liber+.3,1],['andru',CUT.fin+.4,1]];
/* ---------- RECUZITĂ ---------- */
/* patul de lux: f desenează ce stă în el */
function patPisica(x,y,s,f){G(x,y,0,s,()=>{E(0,10,250,96,'#b46a86',9);E(0,-6,196,62,'#fbe3ea',6);if(f)f();P('M-250,6 C-262,150 262,150 250,6 C200,86 -200,86 -250,6Z','#d98aa6',9);for(let i=0;i<5;i++)E(-150+i*75,84-Math.abs(i-2)*-(-8),9,9,YEL,4);G(0,92,0,1,()=>{R(-86,-22,172,44,12,YEL,6);txt('DE LUX',0,1,29,{ol:0,f:INK});});});}
/* cutia de carton, cu pisica înăuntru */
function cutia21(x,y,s,f){G(x,y,0,s,()=>{P('M-210,-90 L210,-90 L190,-20 L-190,-20Z','#8f5f36',8);if(f)f();P('M-220,-70 L-300,-128 L-262,-20 L-210,20Z','#e3b67c',8);P('M220,-70 L300,-128 L262,-20 L210,20Z','#e3b67c',8);R(-220,-50,440,250,8,'#d8a46a',9);c.fillStyle='#c98f52';c.fillRect(-34,-46,68,242);R(70,96,118,72,6,'#fff',5);for(let i=0;i<9;i++)c.fillRect(82+i*11,108,i%3?4:7,46);txt('PAT PISICĂ',-124,24,28,{ol:0,f:'#7a4f28'});P('M-160,150 l0,-50 M-178,118 l18,-20 l18,20 M-100,150 l0,-50 M-118,118 l18,-20 l18,20',null,7,'#7a4f28');});}
/* pisica dormind: ochii închiși peste pisica obișnuită; o.un = întredeschide un ochi */
function somn(x,y,s,t,o={}){cat(x,y,s,{t:t*.4,judge:.9,gx:o.gx||0,gy:o.gy||0});G(x,y,0,s,()=>G(0,-70,0,1,()=>{for(const d of[-1,1]){if(o.un===d)continue;E(d*62,-20,44,42,'#9b9eb6',0);P(`M${d*62-32},-22 Q${d*62},4 ${d*62+32},-22`,null,10);}}));}
function zzz(x,y,t,s=1){for(let i=0;i<3;i++){const q=(t*.45+i/3)%1;c.globalAlpha=(1-q)*.95;txt('Z',x+q*90*s,y-q*190*s,(34+q*40)*s,{f:'#bfe8ff'});c.globalAlpha=1;}}
function sunca(x,y,m){P(`M${x},-400 L${x},${y-70}`,null,8,'#f4e4d2');if(m<1)G(x,y,sin(m*0),1,()=>{P('M-84,-40 C-70,-96 74,-92 88,-36 C100,40 40,84 -14,74 C-74,64 -100,20 -84,-40Z','#f48f9a',8);P('M-50,-30 C-30,-60 40,-56 54,-24 M-46,14 q40,34 80,10',null,8,'#ffd0d4');E(14,-6,13,13,'#fff',5);});}
const A21=(x,y,s,l,g)=>G(x,y,0,s,()=>{picioare();torso();head(l);if(g)g();}),B21=(x,y,s,l,g)=>G(x,y,0,s,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead(l);if(g)g();});

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT;
  if(t<C.cutia){cam(1.02+t*.014,540,1000,()=>{living(t,{notree:1});A21(400,990,.92,{eye:['happy','happy'],mouth:'laugh',browUp:10},()=>{withArm(HOOD,()=>arm(232,350,330,470,40,-50));hand(336,474);});cutia21(860,1500,.72);patPisica(500,1720,1.12);cat(170,1700,.62,{t,judge:.8,gx:.9,gy:-.2});});
    cal(14,t,0);caption(['Pat nou pentru pisică:',{s:'200 DE LEI.',f:YEL}],t,0,400,82);}
  else if(t<C.zile){const u=t-C.cutia;shotCam(u,540,1080,1.06,()=>{living(t,{notree:1});A21(290,960,.8,{eye:['open','open'],gx:.6,gy:.8,mouth:'flat',browUp:14});B21(800,930,.8,{eye:['happy','happy'],mouth:'smile'});patPisica(260,1740,.8);cutia21(700,1640,1.12,()=>cat(0,-90,1,{t,judge:.6}));});
    caption(['Pisica a ales',{s:'CUTIA.',f:YEL}],t,C.cutia+.06,240,136);}
  else if(t<C.retur){const u=t-C.zile,d=Math.min(28,15+Math.floor(u*8.5));shotCam(u,540,1080,1.05,()=>{living(t,{notree:1});patPisica(265,1610,.98);if(u>.8){const k=prog(u,.8,1.5);c.globalAlpha=k;P('M60,1560 L190,1610 M60,1500 L130,1640 M60,1530 Q120,1550 118,1622 M60,1512 Q160,1540 164,1614',null,5,'#fff');c.globalAlpha=1;}cutia21(760,1600,1.05,()=>somn(0,-90,1,t));zzz(860,1300,t);});
    cal(d,t,0);caption(['Două săptămâni mai târziu:',{s:'TOT CUTIA.',f:YEL}],t,C.zile+.06,400,78);}
  else if(t<C.lui){const u=t-C.retur;shotCam(u,540,1010,1.03,()=>{living(t,{notree:1});B21(830,980,.82,{eye:['open','open'],gx:-.8,mouth:'flat',browUp:6});A21(390,1010,.94,{eye:['open','open'],mouth:'det',brow:1,browUp:-4},()=>{withArm(HOOD,()=>arm(232,350,300,120,80,30));hand(300,110);R(286,20,28,86,14,SKIN,7);});patPisica(420,1740,1);});
    cal(28,t,0);caption(['„Ultima zi.',{s:'Îl RETURNĂM!”',f:YEL}],t,C.retur+.06,400,104);}
  else if(t<C.doarme){const u=t-C.lui;shotCam(u,540,1120,1.08,()=>{living(t,{notree:1});A21(270,1000,.84,{eye:['tiny','tiny'],gx:.6,gy:1,mouth:'wobble',browUp:14});B21(810,970,.84,{eye:['open','open'],gx:-.6,gy:1,mouth:'o',browUp:14});cutia21(540,1650,1.2,()=>somn(0,-90,1,t));zzz(690,1330,t);});
    caption(['Dar se trimite',{s:'în CUTIA lui.',f:YEL}],t,C.lui+.06,240,124);}
  else if(t<C.sunca){const u=t-C.doarme;shotCam(u,540,1030,1.06,()=>{living(t,{notree:1});B21(540,1000,1.06,{eye:['open','open'],mouth:'none',browUp:14,brow:-.5},()=>{withArm(BLUE,()=>arm(232,350,20,190,190,90));G(6,150,0,1,()=>{E(0,14,40,34,SKIN);R(-13,-62,26,84,13,SKIN,7);});});cutia21(540,1740,.98,()=>somn(0,-90,1,t));zzz(680,1480,t,.8);});
    caption(['„Șșș.',{s:'DOARME.”',f:YEL}],t,C.doarme+.06,240,140);}
  else if(t<C.luat){const u=t-C.sunca,y=lerp(700,1040,eo(prog(u,.1,.9)));shotCam(u,540,1090,1.1,()=>{living(t,{notree:1});sunca(540+sin(u*3)*26,y,0);cutia21(540,1610,1.35,()=>somn(0,-90,1,t,{un:u>1.1?1:0,gy:-.9}));if(u<1.1)zzz(740,1300,t);});
    caption(['Andru încearcă',{s:'cu ȘUNCĂ.',f:YEL}],t,C.sunca+.06,240,122);}
  else if(t<C.noapte){const u=t-C.luat;shotCam(u,540,1090,1.1,()=>{living(t,{notree:1});P(`M${540+sin(u*4)*20},-400 L${540+sin(u*5)*46},1000`,null,8,'#f4e4d2');P(`M${540+sin(u*5)*46},1000 q-20,16 -10,34 m10,-34 q22,14 14,36`,null,7,'#f4e4d2');cutia21(540,1610,1.35,()=>{catHappy(0,-90,1,t);G(0,-90,0,1,()=>{for(const d of[-1,1])E(d*70,-28,22+sin(u*16)*5,18+sin(u*16)*4,'#dcdcea',5);});});});
    caption(['Șunca a dispărut.',{s:'PISICA, NU.',f:YEL}],t,C.luat+.06,240,112);}
  else if(t<C.miez){const u=t-C.noapte;shotCam(u,540,1080,1.04,()=>{living(t,{notree:1,night:1});G(250,1150,-.05,.84,()=>{torso();head({eye:['half','half'],gx:.7,gy:.7,mouth:'flat',bags:1,wild:.6});});G(830,1130,.05,.84,()=>{andruBody();andruHead({eye:['closed','closed'],mouth:'smile'});});cutia21(540,1680,1.12,()=>somn(0,-90,1,t));grade(.6);glow(540,1500,620,.4,'255,215,140');zzz(690,1370,t);});
    timeTag('23:58',t,C.noapte);caption(['Termenul expiră',{s:'la MIEZUL NOPȚII.',f:YEL}],t,C.noapte+.06,350,92);}
  else if(t<C.liber){const u=t-C.miez,k=eio(prog(u,.15,.7));shotCam(u,540,1080,1.04,()=>{living(t,{notree:1,night:1});A21(540,960,.84,{eye:['tiny','tiny'],gx:-.9*k,gy:.8,mouth:'o',browUp:18,wild:.6});if(k<.5)cutia21(810,1660,.95,()=>cat(0,-90-sin(k*PI)*260,1,{t,judge:.6,gx:-.9}));else cutia21(810,1660,.95);patPisica(300,1690,1.08,()=>{if(k>=.5)cat(0,-120-sin(k*PI)*260,.94,{t,judge:.95,gx:.3});});grade(.45);glow(300,1500,560,.45,'255,215,140');});
    timeTag('00:01',t,C.miez);caption(['Pisica se mută',{s:'ÎN PAT.',f:YEL}],t,C.miez+.06,350,118);}
  else if(t<C.fin){const u=t-C.liber;shotCam(u,540,1050,1.04,()=>{living(t,{notree:1,night:1});A21(270,990,.86,{eye:['closed','closed'],mouth:'smile',browUp:12,wild:.6});B21(800,960,.86,{eye:['open','open'],gx:-.7,gy:.9,mouth:'o',browUp:6+14*prog(u,.5,1)});cutia21(560,1680,1.1);glow(560,1560,520,.5*prog(u,.4,1),'255,235,160');grade(.2);});
    caption(['„Măcar acum',{s:'CUTIA e liberă.”',f:YEL}],t,C.liber+.06,240,108);}
  else{const u=t-C.fin;cam(1.02+u*.014,540,1040,()=>{living(t,{notree:1,night:1});A21(235,900,.76,{eye:['tiny',u%1<.3?'half':'tiny'],gx:.7,gy:.6,mouth:'flat',browUp:10,wild:.6});cutia21(640,1600,1.3,()=>{G(0,-330,sin(t*1.6)*.02,.78,()=>{torso(BLUE,BLUED,true,600);andruHead({eye:['happy','happy'],mouth:'proud',browUp:10});});});hand(480,1532,-1.4);hand(800,1532,-1.7);patPisica(230,1740,.86,()=>cat(0,-120,.94,{t,judge:1,gx:.95,gy:-.4}));grade(.2);});
    caption(['Andru: „Chiar e',{s:'COMODĂ.”',f:YEL}],t,C.fin+.06,240,116);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]],
   leagan=(x,y,v=1)=>{let i=0;for(let r=RT(x);r<RT(y)-.3;r+=.42)raw.tone(r,mid([72,67,76,67,74,67,72,64][i++%8]),.5,.13*v,'triangle');};
  [72,76,79,84].forEach((n,i)=>tone(.05+i*.07,mid(n),.4,.18,'triangle'));music(.35,C.cutia-.05,122,1.3,or);
  noise(C.cutia,.2,.5,1100,.7,420);tone(C.cutia+.02,190,.14,.4,'sine',90);music(C.cutia+.3,C.zile-.05,108,1.1,or);miau(a,env,C.cutia+.7,480,640,430,.4);
  for(let i=0;i<13;i++)noise(C.zile+i*.118,.05,.3,2600,1,1500);leagan(C.zile+.1,C.retur);
  music(C.retur,C.lui-.05,146,1.4,or);tone(C.retur+.03,392,.18,.28,'triangle',523);
  tone(C.lui+.02,420,.6,.32,'sawtooth',90);leagan(C.lui+.6,C.doarme,.9);
  noise(C.doarme+.15,.7,.32,5200,1.2,4200);leagan(C.doarme+.5,C.sunca,1);
  music(C.sunca,C.luat-.05,92,1.1,pn);tone(C.sunca+.1,900,.8,.13,'sine',420);tone(C.sunca+1.12,1200,.16,.25,'triangle',1700);
  for(let i=0;i<7;i++)noise(C.luat+.15+i*.2,.08,.45,1500,1,600);tone(C.luat,300,.12,.5,'sine',900);music(C.luat+.2,C.noapte-.05,116,1.1,or);
  for(let r=RT(C.noapte),i=0;r<RT(C.miez)-.1;r+=.5,i++){raw.tone(r,i%2?900:1150,.04,.24,'square');}leagan(C.noapte+.1,C.miez,.7);
  [60,60,60].forEach((n,i)=>tone(C.miez+.02+i*.16,mid(n+24),.7,.2,'triangle'));tone(C.miez+.35,300,.35,.25,'sine',900);noise(C.miez+.72,.15,.5,500,.8,250);music(C.miez+.8,C.liber-.05,120,1.1,or);
  leagan(C.liber+.05,C.fin,1);[72,76,79,84,88].forEach((n,i)=>tone(C.liber+.9+i*.08,mid(n),.5,.1));
  noise(C.fin+.02,.25,.6,900,.7,380);tone(C.fin+.02,170,.16,.45,'sine',80);music(C.fin+.25,DUR-.2,126,1.4,or);miau(a,env,C.fin+1.15,420,360,250,.5);
  for(const k of['zile','retur','lui','sunca','noapte','liber','fin'])noise(C[k]-.06,.2,.35,900,.8,4200);};
