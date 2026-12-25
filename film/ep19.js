/* Episodul 19: Aveți cash? (amândoi; Ajunul Crăciunului 2026, când la unele case nu s-a putut plăti cu cardul; magazinul nu e numit).
   Folosește ep2, ep3, andru, ep6 (confetti), ep8 (keys). */
DUR=24.6;
CUT={card:2.2,coada:4.4,gent:6.4,las:9.4,plic:11.6,apl:14.8,rest:17,acasa:19.4,gum:22};
/* ---------- RECUZITĂ ---------- */
function pos(x,y,s,r,t){G(x,y,r,s,()=>{R(-76,-140,152,280,22,'#39305a');R(-58,-118,116,96,10,Math.floor(t*4)%2?'#ff8f8f':'#ffb3b3',6);P('M-24,-94 L24,-46 M24,-94 L-24,-46',null,13,RED);for(let i=0;i<9;i++)R(-54+(i%3)*40,2+Math.floor(i/3)*40,28,26,6,i===6?RED:i===8?'#59c27a':'#f1eef8',4);});}
function leu(x,y,v,col,r=0,s=1){G(x,y,r,s,()=>{R(-120,-62,240,124,10,col,7);R(-104,-46,208,92,6,null,4,'rgba(255,255,255,.7)');E(52,0,32,36,'rgba(255,255,255,.45)',0);txt(v,-46,3,58,{ol:0,f:'#fff'});});}
function plic(x,y,s,r=0,bani=0){G(x,y,r,s,()=>{if(bani)for(const[a,q,k]of[[-90,-.12,'#8fb0d8'],[0,.02,'#7fc49a'],[90,.14,'#d99ab0']])G(a,-150-bani*50,q,1,()=>leu(0,0,'100',k,PI/2,.9));R(-280,-160,560,330,14,'#f0dcae',10);P('M-280,-150 L0,40 L280,-150',null,7,'#b99a5a');txt('PENTRU CÂND',0,46,54,{ol:0,f:INK});txt('PICĂ POS-UL',0,112,58,{ol:0,f:RED});E(0,-34,40,40,RED,6);P('M-14,-34 l10,12 l20,-24',null,8,'#fff');});}
function guma(x,y,r,k){G(x,y,r,1,()=>{R(-46,-22,92,44,8,k,5);c.fillStyle='rgba(255,255,255,.75)';c.fillRect(-20,-19,40,38);P('M-46,-14 l-14,-8 l0,44 l14,-8 M46,-14 l14,-8 l0,44 l-14,-8',k,5);});}
/* casa de marcat: casiera în dreapta, clienții din f(), banda în față */
function casa(t,D,f,o={}){shop(400);c.fillStyle='rgba(255,244,223,.45)';c.fillRect(-300,-300,1700,2600);G(850,1040,0,.8,()=>{torso('#2f8f5b','#2f8f5b',false);R(50,330,140,60,8,'#fff',5);txt('Dana',120,361,34,{ol:0,f:'#333'});head({style:'curly',hair:'#8a4b2f',...D});});
  f();if(o.pos){withArm('#2f8f5b',()=>arm(665,1330,745,1400,-40,60));pos(745,1300,1.15,-.06,t);hand(752,1420);}R(-200,1480,1500,110,14,'#39305a',8);c.fillStyle='#8a94a6';c.fillRect(-200,1590,1500,900);P('M-200,1592 L1300,1592',null,8);if(!o.lampa){mushroom(120,1450,.85);pled(330,1440,.8);waf(330,1352,.75);}if(!o.pos)candle(o.lampa?560:520,1432,.85,t);if(!o.pos)plant(660,1412,.75,t);socks(920,1420,.42,RED,'#fff');}
const andraP=(x,l,g)=>G(x,1100,0,.84,()=>{coat();head(l);if(g)g();}),andruP=(x,l,g)=>G(x,1050,0,.84,()=>{andruBody(1);andruHead(l);if(g)g();});
function coadaLume(t,o){for(const[i,x,y,s]of[[3,110,900,.6],[4,400,870,.6],[2,690,890,.6],[5,980,900,.6],[0,230,1120,.82],[1,560,1090,.82],[4,880,1120,.82]])person(i,x,y+(o.h?Math.abs(sin(t*9+x))*-o.h:0),s,{brow:o.brow??-.4,...o});}
function razeAur(x,y,t){c.fillStyle='rgba(255,240,160,.4)';for(let i=0;i<14;i++){const a=i*PI/7+t*.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*2200,y+sin(a)*2200);c.lineTo(x+Math.cos(a+.2)*2200,y+sin(a+.2)*2200);c.fill();}}

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.coada){const b=t>=C.card,u=t-(b?C.card:0);(b?shotCam:(q,x,y,z,f)=>cam(z+q*.014,x,y,f))(u,540,1010,1.02,()=>casa(t,b?{eye:['half','half'],gx:-.8,mouth:'flat',browUp:4}:{eye:['half','half'],gx:-.6,gy:.6,mouth:'flat'},()=>{andruP(520,b?{eye:['open','open'],gx:.9,mouth:'flat',browUp:12}:{eye:['open','open'],gy:.7,mouth:'smile'});andraP(215,b?{eye:['tiny','tiny'],gx:.8,mouth:'o',browUp:20}:{eye:['happy','happy'],mouth:'laugh'},()=>{if(!b){withArm(COAT,()=>arm(232,350,250,180,80,40));G(258,110,.2,1,()=>{R(-62,-42,124,84,12,'#4a6fa5');R(-62,-22,124,18,0,INK,0);});hand(250,160);}});},{pos:b}));
    caption(b?['Casiera: „Nu',{s:'merge CARDUL.”',f:YEL}]:['Ajunul Crăciunului.',{s:'Coșul e PLIN.',f:YEL}],t,b?C.card+.06:0,240,b?112:98);}
  else if(t<C.gent){const u=t-C.coada,s=sin(u*60)*8*Math.exp(-u*3);cam(1.08+u*.03,540+s,1040,()=>{shop(700);coadaLume(t,{eye:['tiny','tiny'],mouth:'wow',brow:-.6});G(330,1500,0,.95,()=>person(3,0,0,1,{eye:['tiny','tiny'],mouth:'laugh',brow:1}));G(780,1500,0,.95,()=>person(5,0,0,1,{eye:['tiny','tiny'],mouth:'laugh',brow:1}));});
    caption(['Toată coada:',{s:'„CUM ADICĂ?!”',f:YEL}],t,C.coada+.05,250,116);}
  else if(t<C.las){const u=t-C.gent,k=i=>back(prog(u,.15+i*.35,.35+i*.35));shotCam(u,540,1030,1.02,()=>{shop(400);c.fillStyle='rgba(255,244,223,.55)';c.fillRect(-300,-300,1700,2600);G(540,860,0,.86,()=>{coat();head({eye:['open','open'],gy:1,mouth:'wobble',brow:-.7,browUp:6});});R(-200,1240,1500,900,20,'#39305a',10);
      P('M330,1250 C300,1030 780,1030 750,1250',null,34,INK);P('M330,1250 C300,1030 780,1030 750,1250',null,20,'#8a4b2f');P('M260,1220 L820,1220 L860,1470 L220,1470Z','#a5633f',10);E(540,1300,26,26,YEL,6);
      const T=(s,x,y)=>{R(x-120,y-30,240,60,14,'#fff',5);txt(s,x,y+2,36,{ol:0,f:INK});};
      G(190,1570,-.1,k(0),()=>{leu(0,0,'5','#a98bc4');E(80,66,30,30,'#e0c060',5);E(130,42,30,30,'#e0c060',5);txt('1',80,68,30,{ol:0,f:INK});txt('1',130,44,30,{ol:0,f:INK});});if(k(0)>.9)T('7 lei',190,1700);
      G(540,1570,.05,k(1),()=>{for(const q of[-.3,0,.25])G(q*140,0,q,1,()=>{R(-44,-90,88,170,4,'#fff',5);for(let i=0;i<5;i++)P(`M-26,${-64+i*28} l${40+i%2*12},0`,null,4,'#aaa');});});if(k(1)>.9)T('bonuri',540,1700);
      G(880,1570,.1,k(2),()=>keys(0,-20,1.1));if(k(2)>.9)T('CHEILE!',880,1700);});
    caption(['Andra are cash',{s:'7 LEI.',f:YEL}],t,C.gent+.06,220,112);}
  else if(t<C.plic){const u=t-C.las;shotCam(u,480,1040,1.1,()=>casa(t,{eye:['half','half'],gx:-.8,mouth:'flat'},()=>{andruP(610,{eye:['open','open'],gx:-.8,mouth:'flat',brow:-.3,browUp:6});andraP(265,{eye:['squeeze','squeeze'],mouth:'det',brow:1},()=>{const w=sin(u*22)*8;mushroom(w,345,1.25);withArm(COAT,()=>{arm(-232,350,-70,400,-90,60);arm(232,350,80,380,90,60);});hand(-60,398);hand(70,378,PI);});},{lampa:1}));
    caption(['„Lăsăm ceva?”',{s:'„NU LAMPA!”',f:YEL}],t,C.las+.06,240,118);}
  else if(t<C.apl){const u=t-C.plic,k=eo(prog(u,.35,.9)),b=eo(prog(u,1.3,1.8));shotCam(u,540,1000,1.02,()=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c98a2a');g.addColorStop(1,'#ffe08a');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);razeAur(540,1100,t);G(540,960,0,1.05,()=>{andruBody(1);andruHead({eye:k<.5?['closed','closed']:['half','half'],mouth:'proud',brow:.7,browUp:4});});const y=lerp(2300,1500,k);plic(540,y,1.12,-.03,b);for(const q of[-1,1]){withArm(GEACA,()=>arm(540+q*250,1330,540+q*330,y+60,q*90,0));hand(540+q*318,y+50,q>0?PI:0);}
      for(let i=0;i<5;i++){const q=(t*.9+i/5)%1;G(160+i*190,700+(i*317)%800,q*2,sin(q*PI),()=>P('M0,-46 Q5,-5 46,0 Q5,5 0,46 Q-5,5 -46,0 Q-5,-5 0,-46Z','#fff',5));}});
    caption(['Andru așteaptă',{s:'ziua asta de 7 ANI.',f:YEL}],t,C.plic+.06,240,96);}
  else if(t<C.rest){const u=t-C.apl;shotCam(u,540,1040,1.04,()=>{shop(700);coadaLume(t,{eye:['happy','happy'],mouth:'laugh',brow:0,h:26});for(let i=0;i<4;i++){const x=120+i*280,d=Math.abs(sin(t*13+i))*34;hand(x-d-14,1290,-.6);hand(x+d+14,1290,PI+.6);}G(540,1340,sin(u*3)*.03,1.02,()=>{andruBody(1);andruHead({eye:['open','open'],gy:.7,gx:sin(u*4)*.6,mouth:'smile',browUp:10,blush:'rgba(255,60,80,.75)'});withArm(GEACA,()=>arm(232,350,180,60,110,40));hand(172,20);});confetti(t,46);});
    caption(['Coada',{s:'APLAUDĂ.',f:YEL}],t,C.apl+.06,240,136);}
  else if(t<C.acasa){const u=t-C.rest;shotCam(u,540,1010,1.04,()=>casa(t,{eye:['half','half'],gx:-.8,mouth:'flat',browUp:2},()=>{andraP(215,{eye:['open','open'],gx:.9,mouth:'flat',browUp:12});andruP(520,{eye:['tiny','tiny'],gx:.3,mouth:'proud',browUp:18},()=>{sweat();if(sin(t*24)>0)P('M-104,60 q10,-10 20,0',null,5);});G(560,1260,.06,1,()=>{leu(-20,14,'100','#7fc49a',-.1,.8);leu(20,0,'100','#8fb0d8',.12,.8);});hand(500,1300);}));
    caption(['Casiera:',{s:'„N-am REST.”',f:YEL}],t,C.rest+.06,250,128);}
  else{const p=t>=C.gum,u=t-(p?C.gum:C.acasa),K=['#ff8fb0','#7fb2ff','#8fd19e','#ffd769'],q=p?Math.min(1,(t-C.gum)/1.5):0;shotCam(u,540,1050,p?1.12:1.02,()=>{living(t,{notree:1,night:1});G(270,1010,0,.88,()=>{torso();head({eye:p?['open','open']:['happy','happy'],gx:p?.4:0,gy:p?.5:0,mouth:p?'o':'smile',browUp:p?q*20:0});if(p)E(0,122+q*34,18+q*78,18+q*70,'rgba(255,143,176,.9)',6);if(p)E(-20-q*14,104+q*10,6+q*14,8+q*10,'rgba(255,255,255,.8)',0);});G(810,970,0,.9,()=>{andruBody();andruHead(p?{eye:['tiny','tiny'],gx:-.9,mouth:'wobble',browUp:14}:{eye:['half','half'],gy:.7,mouth:'flat',brow:-.6});});
      P('M-100,1960 C60,1480 300,1330 540,1320 C780,1330 1020,1480 1180,1960Z','#ff8fb0',9);for(let i=0;i<92;i++){const r=Math.sqrt((i+.5)/92),a=i*2.4,x=540+Math.cos(a)*r*560,yb=1330+Math.pow(Math.abs(x-540)/600,1.7)*420;guma(x,yb+30+((i*137)%100)/100*(1900-yb),i*1.7,K[i%4]);}cat(540,1190,.95,{t,judge:1,gy:.3});guma(540,1290,.2,K[3]);});
    caption(p?['Andru: „Data viitoare',{s:'iau MĂRUNȚIȘ.”',f:YEL}]:['Restul:',{s:'212 GUME.',f:YEL}],t,p?C.gum+.06:C.acasa+.06,240,p?90:136);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]];
  music(0,C.card-.05,122,1.4,or);for(let i=0;i<4;i++)tone(.3+i*.42,1568,.07,.22,'square');
  for(let i=0;i<3;i++)tone(C.card+.25+i*.22,220,.15,.32,'square');tone(C.card,300,.5,.3,'sawtooth',80);for(let k=0;k<2;k++)for(let i=0;i<3;i++)tone(C.card+1.1+k*.5+i*.06,4200,.04,.22,'sine');
  noise(C.coada,.9,.7,900,.6,500);[48,51,54,57].forEach(n=>tone(C.coada+.03,mid(n),1.3,.24,'sawtooth'));for(let i=0;i<5;i++)tone(C.coada+.1+i*.07,300+i*70,.8,.1,'sawtooth',180+i*30);
  music(C.gent,C.las-.05,96,1.1,pn);for(let i=0;i<3;i++){noise(C.gent+.2+i*.35,.12,.35,2200,.8,1200);tone(C.gent+.25+i*.35,i===2?1568:880,.2,.2,'triangle');}
  music(C.las,C.plic-.1,150,1.4,pn);tone(C.las+.75,700,.3,.3,'triangle',1100);
  /* clipa de glorie: cor de sinteză și clopoței */
  for(const[d,ch]of[[0,[60,64,67,72]],[1.05,[65,69,72,77]],[2.05,[67,71,74,79]]])for(const n of ch)for(const z of[.997,1.004])tone(C.plic+d,mid(n)*z,1.05,.075,'sawtooth');[84,88,91,96,100].forEach((n,i)=>tone(C.plic+.8+i*.09,mid(n),.8,.13));noise(C.plic+1.3,.35,.25,2600,.8,3600);
  {const s=RT(C.apl),e=RT(C.rest);for(let i=0;s+i*.031<e-.05;i++)raw.noise(s+i*.031+(i*7%5)*.004,.03,.16+(i%3)*.07,1500+(i*331)%1400,1,1200);}music(C.apl,C.rest-.02,132,1.4,or);
  tone(C.rest,420,.6,.35,'sawtooth',70);for(let i=0;i<6;i++)tone(C.rest+.8+i*.22,i%2?900:1100,.025,.14,'square');
  music(C.acasa,DUR-1,112,1.3,or);for(let i=0;i<9;i++)tone(C.acasa+.1+i*.09,1200+(i*577)%900,.05,.11,'triangle');miau(a,env,C.acasa+1.5,430,520,300,.4);
  tone(C.gum+.05,240,1.45,.16,'sine',620);noise(C.gum+1.55,.1,1.1,1800,.6,500);tone(C.gum+1.55,260,.1,.7,'sine',70);
  for(const k of['gent','las','rest','acasa'])noise(C[k]-.06,.2,.35,900,.8,4200);};
