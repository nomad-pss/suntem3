/* Episodul 15: Singură acasă, partea 2: petrecerea pisicească. Folosește ep2, ep3, andru, ep8, ep13 (robotul), ep14 (pisicile și recuzita). */
DUR=25;
CUT={chem:2.6,vin:5,pet:7.6,dj:10,drum:12.6,clant:15,acasa:18,boluri:21.6};
/* ---------- PETRECEREA ---------- */
const LUM=['#ff5dc8','#5dd0ff','#ffe36b','#7dffa0','#ff8f4d','#b98cff'];
function conf(t,n=34){for(let i=0;i<n;i++)G((i*173)%1180-50,((i*211+t*(260+i%5*60))%2100)-90,t*4+i,1,()=>R(-12,-6,24,12,2,LUM[i%6],0));}
function disco2(t){living(t,{night:1});c.save();c.globalCompositeOperation='multiply';c.fillStyle='rgba(70,40,140,.7)';c.fillRect(-400,-400,2000,2800);c.restore();
  for(let i=0;i<6;i++){const a=PI/2+sin(t*1.8+i*1.1)*.9;c.save();c.globalAlpha=.3;c.beginPath();c.moveTo(540,560);c.lineTo(540+Math.cos(a-.11)*2300,560+sin(a-.11)*2300);c.lineTo(540+Math.cos(a+.11)*2300,560+sin(a+.11)*2300);c.fillStyle=LUM[i];c.fill();c.restore();}
  for(let i=0;i<14;i++){c.globalAlpha=.5;E(((i*197+t*90)%1300)-100,1560+(i%4)*85,60,20,LUM[(i+Math.floor(t*4))%6],0);c.globalAlpha=1;}
  P('M540,-300 L540,500',null,7,'#b9bccb');E(540,560,78,78,'#cfd5e8',8);c.save();c.beginPath();c.arc(540,560,74,0,7);c.clip();for(let i=-4;i<5;i++)for(let j=-4;j<5;j++){c.fillStyle=['#fff','#9fb4e8','#ffb3e2','#b9f0ff'][Math.abs(i*3+j*5+Math.floor(t*6))%4];c.fillRect(540+i*20-8,560+j*20-8,16,16);}c.restore();}
/* pisică dansatoare: sare pe ritm, cu lăbuțele sus */
function danseaza(x,y,s,t,i,o={}){const f=t*7+i*1.3,b=Math.abs(sin(f)),r=sin(f)*.12;G(x,y-b*70*s,r,[1+(.5-b)*.05,1],()=>{mitza(0,0,s,{t:t*2+i,pal:PISICI[i%6],happy:i%2===0,gura:i%3===1,ochelari:i%4===3,coif:o.coif??(i%3===0),gy:-.3,...o.p});const k=o.gri?undefined:PISICI[i%6][0],v=o.gri?undefined:PISICI[i%6][3];for(const d of[-1,1])labuta(d*96*s,70*s,d*(168+sin(f+d)*14)*s,(-50-sin(f*1+d)*46)*s,s,k,v);});}
function ton(x,y,s=1,r=0){G(x,y,r,s,()=>{R(-80,-46,160,92,14,'#7fb2ff',8);E(0,-46,80,24,'#dfe4ee',7);E(0,-46,58,15,null,4);R(-80,-12,160,44,0,'#fff',5);txt('TON',0,11,38,{ol:0,f:RED});});}
function umbra(){c.save();c.globalCompositeOperation='multiply';c.fillStyle='rgba(120,90,190,.35)';c.fillRect(-400,-400,2000,2800);c.restore();}
const ochiAscunsi=(x,y,s,t,g=0)=>G(x,y,0,s,()=>{E(0,0,120,66,'#1a1026',0);for(const d of[-1,1]){if(sin(t*2.3+x)>.96)P(`M${d*46-26},0 l52,0`,null,8,YEL);else{E(d*46,0,30,30,YEL,0);E(d*46+g*12,0,9,20,'#22182c',0);}}});

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.chem){const u=t,y=1330+sin(u*2.4)*22-eo(prog(u,.3,1.4))*70;shotCam(u,540,1080,1.05,()=>{living(t,{night:1});noapte(.45);
      E(540,1640,250,44,'rgba(27,18,48,.45)',0);for(const[x,s]of[[150,1.4],[330,1],[760,1],[930,1.4]])candle(x,1650,s,t);
      glow(540,1300,620,.4+.08*sin(u*3),'255,220,150');for(let i=0;i<3;i++){const q=(u*.45+i/3)%1;c.globalAlpha=(1-q)*.5;E(540,y-40,220+q*260,220+q*260,null,8,0,YEL);c.globalAlpha=1;}
      mitza(540,y,1.35,{t:t*.4,zen:1});});
    etapa('ETAPA 3',t,0);caption([{s:'RESEMNAREA.',f:YEL}],t,0,340,132);}
  else if(t<C.vin){const u=t-C.chem;shotCam(u,540,1120,1.08,()=>{living(t,{notree:1,night:1});sofa();noapte(.5);mitza(510,1360,1.45,{t,judge:.55,gx:.7,gy:.1});
      G(742,1330,.16,1,()=>{phoneBack();});labuta(620,1500,700,1400,1.25);glow(700,1300,460,.55);for(let i=0;i<3;i++){const q=(u*1.2+i/3)%1;c.globalAlpha=1-q;P(`M${850+q*80},${1250-q*24} q30,56 0,112`,null,10,'#fff');c.globalAlpha=1;}});
    caption(['„Alo? E LIBER.',{s:'Aduceți TON.”',f:YEL}],t,C.chem+.05,280,116);}
  else if(t<C.pet){const u=t-C.vin;shotCam(u,540,1080,1.04,()=>{intrare(t,1,{h:20,m:45});
      const S=[[0,760,1560,.8],[2,545,1610,.86],[3,335,1660,.92],[1,900,1700,1]];S.forEach(([i,x,y,s],n)=>{const k=eo(prog(u,n*.25,n*.25+.6)),b=Math.abs(sin(u*8+n))*-40*(1-prog(u,1.6,2));if(k>0)G(lerp(790,x,k),lerp(1440,y,k)+b,0,lerp(.5,1,k),()=>{mitza(0,0,s,{t:t+n,pal:PISICI[i],happy:n===1,ochelari:n===3,gx:-.6,gy:.1,coif:n===2});ton(n%2?-40:40,150*s,.72,n%2?-.1:.1);labuta(-88*s,96*s,-52,140*s,s*.9,PISICI[i][0],PISICI[i][3]);labuta(88*s,96*s,52,140*s,s*.9,PISICI[i][0],PISICI[i][3]);});});
      mitza(120,1690,.95,{t,judge:.4,gx:.9,coif:1});});
    caption(['Au venit toți',{s:'de la BLOCUL 4.',f:YEL}],t,C.vin+.1,250,108);}
  else if(t<C.dj){const u=t-C.pet,b=Math.abs(sin(t*7))*12;cam(1.03+b*.0015,540,1010+b*.4,()=>{disco2(t);G(900,1000,sin(t*7)*.08,1,()=>mitza(0,0,.62,{t:t*2,pal:PISICI[4],gura:1,coif:1}));
      [[1,170,1400,.72],[2,400,1370,.7],[5,640,1390,.7]].forEach(([i,x,y,s])=>danseaza(x,y,s,t,i));[[0,230,1650,.92],[3,850,1640,.92]].forEach(([i,x,y,s])=>danseaza(x,y,s,t,i));danseaza(540,1680,1.1,t,0,{gri:1,coif:1,p:{pal:undefined,happy:1,gura:0}});conf(t);umbra();});
    etapa('ETAPA 4',t,C.pet);caption([{s:'PETRECEREA!',f:YEL}],t,C.pet+.05,330,140);}
  else if(t<C.drum){const u=t-C.dj,x=540+sin(u*2.2)*190,r=Math.cos(u*2.2)*.08;shotCam(u,540,1080,1.06,()=>{disco2(t);[[1,120,1400,.66],[5,960,1400,.66],[2,330,1360,.6],[0,760,1360,.6]].forEach(([i,a,y,s])=>danseaza(a,y,s,t,i));
      G(x,1700,r,1,()=>{for(let i=0;i<4;i++)P(`M${-sin(u*2.2+1.57)*300-i*30},${-10+i*22} l${-sin(u*2.2+1.57)*80},0`,null,8,'rgba(255,255,255,.5)');robot(0,0,1.25,t);mitza(0,-228,1.15,{t:t*2,ochelari:1,gx:0});labuta(-104,-150,-190,-300-Math.abs(sin(t*7))*60,1.1);labuta(104,-150,170,-60,1.1);});conf(t,18);umbra();});
    caption(['Pe aspirator:',{s:'DJ MIAU.',f:YEL}],t,C.dj+.05,270,128);}
  else if(t<C.clant){const u=t-C.drum,b=Math.abs(sin(u*7))*-14;cam(1.03+u*.01,540,1010,()=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#17204f');g.addColorStop(1,'#4a5a9a');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);
      for(let i=0;i<6;i++){const h=520+(i*173)%300;R(-120+i*220,1500-h,200,h+20,0,'#232c63',6);for(let q=0;q<9;q++)R(-96+i*220+(q%3)*58,1540-h+Math.floor(q/3)*110,36,52,4,(i*3+q)%4?'#ffd769':'#2f3a7a',0);}
      c.fillStyle='#e6ecfa';c.fillRect(-400,1500,W+800,900);P('M-400,1500 L1500,1500',null,9);
      G(300,1090+b,0,.86,()=>{picioare('#4a5a9a','#6b3f33');andraGeaca({eye:['half','half'],gx:.5,mouth:'flat',bags:1,wild:.7});});G(770,1040-b,0,.88,()=>{andruGeaca({eye:['open','open'],gx:-.4,gy:-.3,mouth:'wobble',browUp:18,brow:-.7});});
      sacosa(82,1560+b,.95,RED);sacosa(530,1590,.95,'#7fb2ff');sacosa(560,1540,.85,'#8fd19e');sacosa(995,1550-b,1,'#ffd769');snow(-100,-100,1300,2200,t);});
    timeTag('23:10',t,C.drum);caption(['Andru: „Săraca,',{s:'cred că PLÂNGE.”',f:YEL}],t,C.drum+.1,345,104);}
  else if(t<C.acasa){const u=t-C.clant,h=1.1,f=u-h,p=f>0;if(!p)shotCam(u,540,1100,1.12,()=>{disco2(t*.05+3);[[1,170,1400,.76],[2,400,1370,.72],[5,650,1390,.74],[4,890,1400,.72],[0,230,1650,.95],[3,850,1640,.95]].forEach(([i,x,y,s])=>mitza(x,y,s,{t:0,pal:PISICI[i],shock:1,gura:1,coif:i%3===0}));mitza(540,1690,1.12,{t:0,shock:1,gura:1,coif:1});umbra();});
      else cam(1.03,540+sin(u*50)*6,1000,()=>{living(t,{night:1});R(57,447,316,416,14,'#0d1440',6);snow(60,450,310,400,t);P('M50,440 L-40,500 L-40,810 L50,870Z','#bfe3f5',10,'#f4e4d2');[1,2,5,4,0,3].forEach((i,n)=>{const k=prog(f,n*.17,n*.17+.6),x0=[700,860,520,960,640,900][n],y0=1640;if(k<1&&k>=0){const x=lerp(x0,200,eo(k)),y=lerp(y0,650,k)-sin(k*PI)*260;G(x,y,-k*2.2,lerp(1,.42,k),()=>mitza(0,0,.85,{t:t*5,pal:PISICI[i],shock:1,gura:1}));}});
        mitza(560,1680,1.05,{t:t*5,shock:1,gx:-.8,gy:-.4,coif:1});labuta(480,1740,330,1560,1.05);nor(200,660,prog(f,.9,1.8),'#dfe6f5',.8);noapte(.25);});
    caption(p?[{s:'Pe GEAM! Pe GEAM!',f:YEL}]:[{s:'CLANȚ.',f:YEL}],t,p?C.clant+h:C.clant+.02,p?280:320,p?104:170);}
  else if(t<C.boluri){const u=t-C.acasa,p=u>1.5;shotCam(u,p?560:540,p?1140:1080,p?1.16:1.04,()=>{living(t,{night:1});
      if(!p){G(280,1020,0,.86,()=>{picioare('#4a5a9a','#6b3f33');andraGeaca({eye:['half','half'],gx:.5,gy:.5,mouth:'flat',bags:1});});sacosa(60,1500,.95,RED);sacosa(500,1520,.9,'#7fb2ff');
        G(770,1660,.0,1,()=>{mitza(0,0,1.15,{t:t*.4,trist:1,judge:.8,lacrimi:1,gx:-.7,gy:-.6,coif:2});});}
      else{G(540,1080,0,1,()=>{andruBody(1);andruHead({eye:['happy','happy'],mouth:'smile',browUp:10,brow:-.6});});mitza(540,1580,1.08,{t,judge:.8,trist:1,gx:.9,gy:.3,coif:2});withArm(GEACA,()=>{arm(308,1430,430,1690,-70,60);arm(772,1430,650,1690,70,60);});hand(438,1694);hand(642,1694,PI);hearts(540,820,t,3);}
      ochiAscunsi(p?900:890,p?1180:1170,.62,t,-.6);});
    caption(p?['Andru: „Ți-a fost',{s:'DOR de noi!”',f:YEL}]:['Pisica: „Ați venit.',{s:'Ce GREU mi-a fost.”',f:YEL}],t,p?C.acasa+1.5:C.acasa+.1,250,p?108:98);}
  else{const u=t-C.boluri,p=u>1.7;shotCam(u,p?600:540,p?1330:1120,p?1.4:1.05,()=>{living(t,{night:1});
      if(!p){G(330,980,0,.92,()=>{picioare('#4a5a9a','#6b3f33');torso();head({eye:['tiny','tiny'],gx:.7,gy:.7,mouth:'o',browUp:18,wild:.8});arm(225,350,300,560,60,20);hand(306,574);});}
      for(let i=0;i<(p?3:7);i++)bol(p?[250,930,370][i]:560+(i%3)*190-(i>5?-190:0)-(i>2&&i<6?70:0),(p?[1500,1500,1590][i]:1590+Math.floor(i/3)*110),.62,{plin:0,col:[RED,'#3f86d8','#2f8f5b','#ffb52e','#8d6bb3','#e0568f','#3aa5a5'][i],col2:'#dfe4ee'});
      if(p){mitza(600,1500,1.2,{t,judge:.6,gx:-.3,gy:-.4,coif:2});for(let i=0;i<4;i++)bol(210+i*260,1720,.8,{plin:0,col:['#ffb52e','#8d6bb3','#e0568f','#3aa5a5'][i],col2:'#dfe4ee'});}});
    caption(p?['Pisica: „Mâine',{s:'mai PLECAȚI?”',f:YEL}]:['Andra: „De ce sunt',{s:'ȘAPTE boluri?”',f:YEL}],t,p?C.boluri+1.7:C.boluri+.05,250,p?116:98);}
  if(t>=C.clant+1.1&&t<C.clant+1.2){c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,0,W,H);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],DA=[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]];
  /* petrecere: tobe pe fiecare bătaie, bas și o melodie inventată */
  const dans=(t0,t1,v)=>{const e=RT(t1),B=60/128;let i=0;for(let x=RT(t0)+.02;x<e-.08;x+=B/2,i++){const q=DA[Math.floor(i/8)%4];if(i%2===0){raw.tone(x,125,.18,.8*v,'sine',42);raw.noise(x,.03,.15*v,3000,1);}else{raw.noise(x,.05,.2*v,7500,.9);raw.tone(x,mid(q[0]-12),.17,.32*v,'sawtooth');}if(i%4===2)raw.noise(x,.12,.35*v,1700,.7);const n=q[[3,2,3,1,2,3,1,2][i%8]];if(i%8!==6)raw.tone(x,mid(n+12),.14,.11*v,'square');}};
  {const e=RT(C.chem);for(const[n,d]of[[48,0],[55,.03],[60,.06]])raw.tone(RT(0)+d,mid(n),e-.1,.16,'triangle');[84,79,88,83].forEach((n,i)=>{const x=.25+i*.6;if(x<C.chem-.2)tone(x,mid(n),1.1,.13);});tone(.05,196,2.2,.3,'sine',195);}
  for(let i=0;i<2;i++)tone(C.chem+.1+i*.35,420,.22,.2,'triangle');miau(a,env,C.chem+.9,440,620,400,.4);music(C.chem+.8,C.vin-.05,104,1.1,DA);
  music(C.vin,C.pet-.05,122,1.5,or);noise(C.vin+.05,.25,.4,400,1,900);for(let i=0;i<4;i++)miau(a,env,C.vin+.2+i*.45,[520,380,640,460][i],[700,520,860,600][i],[430,320,540,380][i],.35);
  dans(C.pet,C.drum-.04,1);miau(a,env,C.pet+.5,560,820,520,.35);miau(a,env,C.dj+.8,480,900,460,.4);for(let i=0;i<4;i++)noise(C.dj+.3+i*.12,.09,.4,900+(i%2)*900,3,2600-(i%2)*1700);
  vioara(raw,mid,C.drum,C.clant-.05,.13);noise(C.drum,2.2,.14,500,.6,350);
  {const h=C.clant;tone(h,2100,.05,.6,'square');tone(h+.09,1500,.09,.6,'square');noise(h,.12,.8,2600,1);tone(h+.25,58,.8,.5,'triangle',50);}
  music(C.clant+1.1,C.acasa-.05,190,1.9,[[57,60,63,66],[56,59,62,65]]);for(let i=0;i<6;i++){tone(C.clant+1.2+i*.17,300,.3,.3,'sine',1100);miau(a,env,C.clant+1.2+i*.2,600+i*40,900,520,.22);}noise(C.clant+2.5,.3,.6,700,.8,200);
  vioara(raw,mid,C.acasa,C.acasa+1.45,.1);miau(a,env,C.acasa+.4,400,460,260,.4);music(C.acasa+1.5,C.boluri-.05,104,1.3,or);
  tone(C.boluri+.05,392,.25,.35,'triangle');tone(C.boluri+.35,311,.6,.35,'triangle',255);for(let i=0;i<4;i++)tone(C.boluri+.8+i*.2,1500+i*120,.1,.14,'triangle');
  miau(a,env,C.boluri+1.85,480,650,430,.45);dans(C.boluri+2,DUR-.03,.55);
  for(const k of['chem','vin','pet','dj','drum','acasa','boluri'])noise(C[k]-.06,.2,.35,900,.8,4200);};
