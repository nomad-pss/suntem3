/* Episodul 12: Alertă extremă (amândoi; după alertele RO-Alert din seara de 15 decembrie 2026,
   când Ministerul Apărării a anunțat că obiectul aerian a fost un balon). Folosește ep2, ep3, andru, ep8. */
DUR=19.8;
CUT={alarma:2.4,citeste:4.8,calm:7.2,hol:9.6,stam:12.4,stire:14.6,poc:17.0};
const ROSU='#e0263c';
/* ---------- RECUZITĂ ---------- */
function telefonRosu(x,y,s,r,t){G(x,y,r,s,()=>{R(-72,-122,144,244,26,'#231c3c',7);R(-60,-106,120,212,16,sin(t*18)>0?ROSU:'#ff6b5a',0);P('M0,-62 L46,30 L-46,30Z','#fff',6);R(-5,-36,10,36,4,INK,0);E(0,14,6,6,INK,0);});}
function bubble(kind,t,t0){const k=back(prog(t,t0+.05,t0+.3));if(k<.02)return;G(540,700,-.02,k*1.2,()=>{R(-300,-190,600,380,34,'#fff',10);c.save();c.beginPath();c.roundRect(-292,-182,584,364,28);c.clip();
  if(kind==='ro'){c.fillStyle=ROSU;c.fillRect(-300,-190,600,118);txt('ALERTĂ EXTREMĂ',0,-130,46,{ol:0});['Posibilă cădere de obiecte','din spațiul aerian.'].forEach((l,i)=>txt(l,0,-22+i*58,33,{ol:0,f:'#2b1b33'}));txt('Adăpostiți-vă!',0,118,46,{ol:0,f:ROSU});}
  if(kind==='mapn'){c.fillStyle='#2f4f7a';c.fillRect(-300,-190,600,110);txt('ȘTIRI',0,-134,44,{ol:0});['Ministerul Apărării:','obiectul aerian a fost un'].forEach((l,i)=>txt(l,0,-30+i*58,34,{ol:0,f:'#2b1b33'}));txt('BALON.',0,114,70,{ol:0,f:ROSU});}
  c.restore();});}
function hol(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5b4a78');g.addColorStop(1,'#8a6f9a');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);
  for(const[x,m]of[[110,350],[720,760]]){R(x,560,300,920,8,'#7a5a46',10,'#f4e4d2');R(x+30,590,240,860,4,'#8f6a52',6);E(m,1040,16,16,YEL,6);}
  P('M440,690 L690,690',null,12,'#a5633f');for(const[x,k]of[[500,'#c8402f'],[630,'#3c7a5c']]){P(`M${x},690 L${x-46},990 L${x+46},990Z`,k,7);E(x,690,12,12,'#a5633f',5);}
  c.fillStyle='#a5633f';c.fillRect(-400,1480,W+800,1200);P('M-400,1480 L1500,1480',null,10,'#f4e4d2');R(200,1540,680,96,30,'#3fa9a5',7);}
function sufragerie(t,A,B,o={}){living(t,{notree:1,night:o.zi?0:1});sofa();
  G(775,1030+(o.by||0),0,.98,()=>{andruBody();andruHead(B);if(o.b)o.b();});
  G(275,1090+(o.ay||0),0,.92,()=>{torso();head(A);if(o.a)o.a();});
  G(-20,0,0,[1.18,1],()=>blanket(1580));if(o.cat!==0)cat(525,1570+(o.cy||0),.8,o.co||{t,judge:.4,gx:.6,gy:-.7});}
function sezut(x,y,t,o={}){G(x,y,0,.95,()=>{andruBody();andruHead(o.look||{eye:['half','half'],gx:.7,mouth:'flat'});for(const q of[-1,1])E(q*120,730,190,70,'#3b3550',7);if(o.cat!==0)catHappy(0,560,.55,t);withArm(BLUE,()=>{arm(-232,350,-150,560,-60,60);arm(232,350,150,560,60,60);});hand(-140,560);hand(140,560,PI);});}

render=function(ctx,t){start(ctx);const C=CUT,MUG=()=>{withArm(BLUE,()=>{arm(-222,330,-112,430,-50,70);arm(222,330,112,430,50,70);});mug(0,370,t);hand(-90,440);hand(90,440,PI);};
  if(t<C.alarma){const u=t;cam(1.02+u*.015,540,990,()=>{sufragerie(t,{eye:['half','half'],gy:.7,mouth:'smile'},{eye:['closed','closed'],mouth:'smile',browUp:6},{a:()=>withArm(HOOD,()=>holdPhone(330)),b:MUG,co:{t,judge:.6,gx:0,gy:.3}});grade(.5);glow(275,1420,400,.4);});
    caption(['Marți seara.',{s:'Liniște.',f:YEL}],t,0,300,118);}
  else if(t<C.citeste){const u=t-C.alarma,b=u>.2,j=b?Math.abs(sin(prog(u,.2,.55)*PI))*130:0,sh=b?sin(u*70)*6:0,L={eye:['tiny','tiny'],mouth:'o',browUp:22,wild:1};
    cam(1.06,540+sh,1000,()=>{sufragerie(t,b?L:{eye:['half','half'],gy:.7,mouth:'smile'},b?{...L,mouth:'wobble'}:{eye:['closed','closed'],mouth:'smile'},{ay:-j,by:-j*.8,cy:-j*1.2,
      a:()=>{withArm(HOOD,()=>{arm(-232,350,-250,140,-90,40);arm(232,350,200,200,90,40);});hand(-250,120);telefonRosu(200,150,1,.2,t);},
      b:b?()=>{withArm(BLUE,()=>{arm(-232,350,-280,150,-90,40);arm(232,350,280,150,90,40);});hand(-280,130);hand(280,130,PI);}:MUG,co:{t:t*4,shock:b,gx:0,gy:-.5}});
      grade(.4);if(b)glow(540,1000,900,.35+.25*sin(u*18),'255,60,60');});
    if(b)caption([{s:'RO-ALERT!!!',f:YEL}],t,C.alarma+.2,330,150);}
  else if(t<C.calm){const u=t-C.citeste,a=u>1.1;shotCam(u,330,1080,1.35,()=>{sufragerie(t,{eye:['tiny','tiny'],gy:-.4,gx:.2,mouth:a?'wobble':'o',browUp:20,brow:-.6,wild:1},{eye:['open','open'],gx:-.8,mouth:'flat'},{a:()=>{withArm(HOOD,()=>arm(232,350,150,250,80,60));hand(150,250,PI);telefonRosu(150,200,1,.1,t);sweat();},co:{t,shock:1,gx:-.3,gy:-.7}});grade(.4);glow(400,1100,500,.3,'255,60,60');});
    bubble('ro',t,C.citeste);if(a)caption(['Andra:',{s:'„Ce CADE?!”',f:YEL}],t,C.citeste+1.1,225,104);}
  else if(t<C.hol){const u=t-C.calm;shotCam(u,540,1000,1.02,()=>{living(t,{notree:1,night:1});sofa();G(540,1000,0,1,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead({eye:['half','half'],gx:-.3,mouth:'det',brow:.2});catHappy(0,560,.62,t);withArm(BLUE,()=>{arm(-232,350,-150,540,-60,60);arm(232,350,150,540,60,60);});hand(-140,540);hand(140,540,PI);});grade(.45);glow(540,1100,600,.25,'255,60,60');});
    caption(['Andru: „Pe hol.',{s:'Departe de GEAMURI.”',f:YEL}],t,C.calm+.06,250,88);}
  else if(t<C.stam){const u=t-C.hol,k=eo(prog(u,0,.7)),x=lerp(1250,770,k),bob=Math.abs(sin(u*9))*-18*(1-prog(u,.6,.8));
    shotCam(u,540,1000,1.02,()=>{hol();sezut(310,900,t,{look:{eye:['open','open'],gx:.8,mouth:'flat',browUp:10}});
      G(x,1040+bob,0,.95,()=>{picioare();torso();head({eye:['open','open'],gx:-.6,mouth:'proud',browUp:8,wild:1});pled(-30,230,.9);withArm(HOOD,()=>{arm(-232,350,-250,520,-80,40);arm(232,350,260,480,80,40);});mushroom(-250,520,.8);hand(-250,520);plant(262,520,.7,t);hand(262,480,PI);});
      grade(.25);glow(x-240,1440,320,.5,'255,220,140');});
    caption(['Andra a salvat',{s:'ce e IMPORTANT.',f:YEL}],t,C.hol+.5,250,104);}
  else if(t<C.stire){const u=t-C.stam;shotCam(u,540,1080,1.08,()=>{hol();sezut(300,900,t,{cat:0});G(780,960,0,.95,()=>{torso();head({eye:['half','half'],gx:-.4,mouth:'flat',bags:1});pled(0,330,1.1);});mushroom(790,1620,.8);cat(470,1500,.75,{t,judge:1,gy:-.3});
      c.save();c.globalCompositeOperation='multiply';c.fillStyle='rgba(40,30,80,.55)';c.fillRect(-400,-400,2000,2800);c.restore();glow(790,1540,520,.6,'255,220,140');});
    timeTag('22:40',t,C.stam);caption(['Pisica:',{s:'„Și CINA?”',f:YEL}],t,C.stam+.4,340,112);}
  else if(t<C.poc){const u=t-C.stire,a=u>1.2;shotCam(u,600,830,1.3,()=>{hol();sezut(300,900,t);G(780,960,0,.95,()=>{torso();head({eye:a?['tiny','tiny']:['half','half'],gy:a?0:.7,mouth:a?'o':'flat',browUp:a?18:0});withArm(HOOD,()=>holdPhone(330));});grade(.5);glow(780,1300,420,.5);});
    bubble('mapn',t,C.stire);if(a)caption(['Andra: „Un…',{s:'BALON?!”',f:YEL}],t,C.stire+1.2,225,104);}
  else{const u=t-C.poc,hit=.95,b=u>hit,f=u-hit,j=b?Math.abs(sin(prog(f,0,.35)*PI))*110:0,sp=b&&f<1,L={eye:['tiny','tiny'],mouth:'o',browUp:22,wild:1};
    shotCam(u,540,1000,1.02,()=>{sufragerie(t,sp?L:{eye:['open','open'],gx:.4,gy:-.3,mouth:b?'flat':'smile'},sp?L:{eye:b?['half','half']:['open','open'],gx:-.4,gy:-.3,mouth:b?'det':'smile'},{ay:-j,by:-j*.8,cat:0,zi:1});
      const bx=540,by=1170;if(!b){P(`M${bx},${by+130} Q${bx+30},${by+250} ${bx-10},1440`,null,5);G(bx+sin(u*4)*10,by,sin(u*4)*.08,1,()=>{E(0,0,95,115,ROSU,8);E(-34,-42,18,28,'rgba(255,255,255,.6)',0);P('M-12,112 L12,112 L0,132Z',ROSU,6);});}
      else if(f<.5)stars(bx,by,prog(f,0,.5),10,120,380);
      cat(540,1540-(b?Math.abs(sin(prog(f,0,.3)*PI))*80:0),.85,{t:b?t*5:t,shock:sp,judge:b?.9:.2,gx:0,gy:b?0:-1});});
    const q=b&&f>=.6;caption(q?['Andru: „…Tot un',{s:'BALON.”',f:YEL}]:b?[{s:'POC!',f:YEL}]:['A doua zi.'],t,q?C.poc+hit+.6:b?C.poc+hit:C.poc+.05,q?250:b?320:250,q?110:b?190:118);}
};
score=function({a,env,tone,noise,music}){const C=CUT,calm=[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]],tens=[[57,60,63,66],[56,59,62,65],[57,60,64,67]];
  music(0,C.alarma-.05,92,1.2,calm);
  /* alarmă inventată, nu tonul oficial RO-Alert */
  for(let i=0;i<14;i++){const t=C.alarma+.2+i*.16;tone(t,1500,.11,.5,'square');tone(t+.08,1100,.07,.3,'square');}
  music(C.citeste+.2,C.calm-.05,140,1.3,tens);music(C.calm,C.hol-.05,96,1.1,calm);music(C.hol,C.stam-.05,120,1.4,calm);
  for(let i=0;i<5;i++)tone(C.stam+.1+i*.4,i%2?660:880,.05,.12);miau(a,env,C.stam+.5,520,700,460,.4);
  for(let i=0;i<3;i++)tone(C.stire+.1+i*.4,i%2?660:880,.05,.12);tone(C.stire+.2,110,1,.25,'triangle',98);music(C.stire+1.2,C.poc-.05,110,1.2,tens);
  for(const k of['alarma','citeste','calm','hol','stam','stire','poc'])noise(C[k]-.06,.2,.4,900,.8,4200);
  tone(C.citeste+1.1,300,.3,.4,'sawtooth',150);tone(C.stire+1.2,392,.2,.35,'triangle');tone(C.stire+1.45,311,.4,.35,'triangle',260);
  music(C.poc,C.poc+.9,100,1.2,calm);{const h=C.poc+.95;tone(h,180,.25,1,'sine',50);noise(h,.12,.9,2200,.6);}music(C.poc+1.6,DUR,100,1.3,calm);};
