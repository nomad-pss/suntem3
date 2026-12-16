/* Episodul 2: Cadourile de Crăciun */
DUR=18.4;
CUT={sofa:2.9,cart:4.4,ship:6.0,panic:7.6,mall:9.5,shelf:11.4,fam:13.4,end:16.0};
const YEL='#ffe36b',RED='#d9344a';

/* ---------- RECUZITĂ ---------- */
function sock(x,y,s,r,col=RED,col2='#fff'){G(x,y,r,s,()=>{const d='M-38,-100 L38,-100 L38,20 C42,44 92,40 98,74 C102,108 60,112 20,108 C-24,104 -40,70 -38,30Z';P(d,col,0);c.save();c.clip(new Path2D(d));c.fillStyle=col2;c.fillRect(-60,-62,130,20);c.fillRect(-60,-18,130,20);c.beginPath();c.ellipse(98,86,36,40,0,0,7);c.fill();c.beginPath();c.ellipse(-34,66,34,30,0,0,7);c.fill();c.restore();P(d,null,7);R(-46,-122,92,38,14,col2,7);});}
function socks(x,y,s,col,col2){sock(x-34*s,y,s,-.1,col,col2);sock(x+34*s,y+8*s,s,.12,col,col2);}
function hat(){G(0,-112,0,1,()=>{P('M-148,0 C-150,-170 -40,-240 60,-226 C150,-214 214,-150 222,-60 C186,-100 160,-110 136,-104 C146,-70 150,-40 148,0Z',RED);E(222,-44,36,36,'#fff');R(-174,-32,348,64,32,'#fff');});}
function tree(x,y,s,t){G(x,y,0,s,()=>{R(-34,0,68,110,8,'#8a5237');P('M-70,96 L70,96 L52,190 L-52,190Z',RED);for(const[yy,w,h]of[[20,230,230],[-120,186,210],[-250,138,190]])P(`M0,${yy-h} L${w},${yy} Q${w/2},${yy+34} 0,${yy+12} Q${-w/2},${yy+34} ${-w},${yy}Z`,'#2f8f5b');
  const L=[[-150,0],[-60,14],[40,12],[140,2],[-110,-60],[0,-74],[96,-56],[-100,-128],[10,-122],[104,-134],[-54,-190],[50,-194],[-60,-256],[40,-258],[0,-330]],C=['#ffd769','#ff5d6c','#7fd0ff','#ff9ee0'];L.forEach(([a,b],i)=>{const on=(Math.floor(t*3)+i)%3;E(a,b,15,15,C[i%4],5);if(on===0){c.globalAlpha=.4;E(a,b,32,32,C[i%4],0);c.globalAlpha=1;}});
  G(0,-452,0,1.5,()=>{c.beginPath();for(let q=0;q<10;q++){const b=q*PI/5-PI/2,z=q%2?14:34;c.lineTo(Math.cos(b)*z,sin(b)*z);}c.closePath();c.fillStyle=YEL;c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();});});}
function gift(x,y,w,h,a,b){R(x,y,w,h,8,a);c.fillStyle=b;c.fillRect(x+w/2-11,y+3,22,h-6);E(x+w/2-22,y-14,24,15,b,6,.4);E(x+w/2+22,y-14,24,15,b,6,-.4);}
function snow(x,y,w,h,t){c.fillStyle='#fff';for(let i=0;i<26;i++){const px=x+((i*71+sin(t*1.5+i)*18)%w+w)%w,py=y+((i*53+t*(70+i%4*25))%h);c.beginPath();c.arc(px,py,4+i%3*2,0,7);c.fill();}}
function living(t,o={}){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2f7f86');g.addColorStop(1,'#63b0a4');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);c.fillStyle='rgba(255,255,255,.06)';for(let x=-400;x<1500;x+=120)c.fillRect(x,-400,56,H+800);
  R(50,440,330,430,20,o.night?'#1b2466':'#9fd0ee',14,'#f4e4d2');c.save();c.beginPath();c.roundRect(57,447,316,416,14);c.clip();c.fillStyle=o.night?'#2c3a8c':'#c9e6f5';for(const[x,h]of[[57,120],[125,180],[200,100],[270,160],[335,130]])c.fillRect(x,864-h,62,h);c.fillStyle='#fff';c.fillRect(50,840,340,40);snow(50,440,330,430,t);c.restore();P('M215,440 L215,870 M50,650 L380,650',null,10,'#f4e4d2');
  c.fillStyle='#a5633f';c.fillRect(-400,1480,W+800,1200);P('M-400,1480 L1500,1480',null,10,'#f4e4d2');
  if(!o.notree){tree(880,1300,1.0,t);gift(760,1440,120,110,'#7fb2ff','#fff');gift(930,1420,150,130,'#ffd769',RED);}
  for(let i=0;i<13;i++){const x=-60+i*100,y=96+sin(i*PI/2)*0+Math.abs(sin(i*PI/4))*40;if(i)P(`M${x-100},${96+Math.abs(sin((i-1)*PI/4))*40} L${x},${y}`,null,9,'#2f8f5b');E(x,y+14,13,17,['#ffd769','#ff5d6c','#7fd0ff'][(i+Math.floor(t*4))%3],5);}}
function table(y=1520){R(-120,y,1320,70,16,'#d99a6c',8);c.fillStyle='#b5714e';c.fillRect(-120,y+70,1320,700);P(`M-120,${y+72} L1200,${y+72}`,null,8);}
function list(x,y,len){const n=['Mama','Tata','Buni','Cristi','Ana','nașii','vecina','șefa'];c.save();R(x-135,y,270,len,10,'#fffdf2');c.beginPath();c.rect(x-135,y,270,len-12);c.clip();txt('CADOURI',x,y+50,44,{ol:0,f:RED});n.forEach((s,i)=>{const yy=y+125+i*72;R(x-108,yy-18,36,36,6,'#fff',5);txt(s,x-52,yy,42,{ol:0,f:'#33263f',al:'left'});});c.restore();E(x,y+len,146,20,'#efe6cf');}
function cal(day,t,t0){const k=prog(t,t0,t0+.2);G(540,132,sin(k*PI)*.06,[1,t0<=0?1:Math.max(.05,back(k))],()=>{R(-120,0,240,180,20,'#fff',8);P('M-116,56 L-116,20 Q-116,4 -100,4 L100,4 Q116,4 116,20 L116,56Z',RED,0);txt('DECEMBRIE',0,31,32,{ol:0});txt(String(day),0,116,104,{ol:0,f:'#2b1b33'});R(-120,0,240,180,20,null,8);for(const q of[-60,60])R(q-7,-20,14,36,7,'#ccc',5);});}
function sofa(){R(-160,900,1300,900,110,'#c2566b',8);R(-160,1200,230,800,80,'#d96c80',8);R(1010,1200,230,800,80,'#d96c80',8);P('M540,910 L540,1500',null,7,'#8f3a4e');R(60,1330,960,700,60,'#d96c80',8);}
function mug(x,y,t){G(x,y,0,1,()=>{E(84,0,36,40,null,18,0,INK);E(84,0,36,40,null,8,0,'#fff');R(-80,-70,160,150,26,'#fff');P('M0,36 C-56,0 -30,-36 0,-10 C30,-36 56,0 0,36Z',RED,5);for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;c.globalAlpha=.7*(1-q);P(`M${-34+i*34},${-86-q*80} q16,-18 0,-36 t0,-36`,null,9,'#fff');c.globalAlpha=1;}});}
function info(kind,t,t0){const k=back(prog(t,t0+.1,t0+.35)),u=t-t0;if(k<.02)return;G(540,625,-.03,k,()=>{R(-280,-170,560,340,34,'#fff',10);
  if(kind==='cart'){txt('Coșul meu',-245,-122,44,{ol:0,f:'#222',al:'left'});[['lumânare','#ffd769'],['pled pufos','#f3a6b4'],['altă lumânare','#9fd0ee']].forEach(([s,f],i)=>{if(u>.25+i*.17){R(-245,-84+i*60,46,46,12,f,5);txt(s,-180,-60+i*60,38,{ol:0,f:'#444',al:'left'});}});if(u>.85)txt('pentru alții: 0',0,128,44,{ol:0,f:RED});}
  else{P('M-280,30 L280,30',null,6,'#bbb');G(lerp(-230,60,eo(prog(u,.1,1))),-20,0,1,()=>{R(-130,-96,160,110,12,'#f2b632',7);P('M30,-62 L86,-62 L112,-22 L112,14 L30,14Z','#fff',7);R(-104,-72,60,50,6,'#c98f5f',5);for(const q of[-84,68]){E(q,18,24,24,'#33263f',6);E(q,18,9,9,'#ccc',0);}});txt('Livrare estimată',0,76,38,{ol:0,f:'#555'});txt('27 decembrie',0,128,52,{ol:0,f:RED});}
});}

/* ---------- SCENE ---------- */
function intro(t,fin){const u=t,len=fin?lerp(120,820,back(prog(u,.35,.9))):lerp(260,820,back(prog(u,.1,.6))),b=sin(u*5)*6;
  cam(1+u*.018,540,960,()=>{living(t,{night:fin});G(470,1010+b,sin(u*2.5)*.02,1.08,()=>{torso();head({eye:u>1.5&&!fin?['closed','closed']:['happy','happy'],mouth:u>1.5?'proud':'laugh',browUp:8,bags:fin});if(fin)hat();});table();
    cat(190,1400,.95,{t,judge:fin?1:.4,gx:.8,gy:-.5});if(fin)sock(212,1196,.72,PI+.15,RED);
    G(0,b*.5,0,1,()=>{arm(700,1370,650,1330,30,60);arm(330,1440,372,1330,-60,40);list(510,1300,len);hand(382,1310);hand(638,1310,PI);});});
  if(!fin&&t>1.5&&t<2.1)for(const[x,y,d]of[[250,760,0],[700,740,.1]]){const q=prog(t,1.5+d,1.95+d);G(x,y,q,sin(q*PI)*1.4,()=>P('M0,-40 Q5,-5 40,0 Q5,5 0,40 Q-5,5 -40,0 Q-5,-5 0,-40Z','#fff6b8',0));}}
function couch(t,t0,f,o={}){const u=t-t0,z=1.05*(1+.07*(1-eo(prog(u,0,.2)))+u*.018);cam(z,540,1010,()=>{living(t,{notree:1,night:o.night});sofa();f(u);cat(870,1500,.95,{t,judge:o.judge,gx:-.8,gy:-.6});if(o.night){grade(.8);glow(FX,FY+260,560,.6);}});}
function panic(t,t0){const u=t-t0,z=lerp(1.2,1.6,eo(prog(u,0,.35)))+u*.04,sh=sin(u*70)*2.5;cam(z,FX+20+sh,FY-85,()=>{living(t,{night:1});G(FX,FY,0,1,()=>{torso();head({eye:['tiny','tiny'],mouth:'wobble',browUp:22,brow:-.7,wild:1});P('M112,-70 q26,40 0,52 q-26,-12 0,-52','#a8e0ff',5);P('M-128,-40 q22,34 0,44 q-22,-10 0,-44','#a8e0ff',5);G(-165,160,-.3,1,()=>hand(0,0));G(165,160,.3,1,()=>hand(0,0,PI));});grade(.6);glow(FX,FY+130,560,.55,'255,110,110');});
  cal(24,t,t0);caption(u<.85?[{s:'E 17:40.'}]:['Mall-ul se închide',{s:'la 18:00.',f:YEL}],t,u<.85?t0+.2:t0+.85,400,88);}
const FOLK=[['short','#4b4b55','#eec29e','#5a7fb8'],['curly','#8a4b2f','#ffd9bd','#8d6bb3'],['short','#c98f3a','#ffd9bd','#3fa9a5'],['curly','#2c2430','#c98d68','#d96c80'],['short','#2c2430','#c98d68','#7a9a4a'],['curly','#c9c9d6','#ffd9bd','#4a6fa5']];
function person(i,x,y,s,o={}){const p=FOLK[i%6];G(x,y,o.r||0,s,()=>{torso(p[3],p[3],false);head({style:p[0],hair:p[1],skin:p[2],lid:p[2],eye:o.eye||['open','open'],gx:o.gx||0,mouth:o.mouth||'flat',brow:o.brow??.7,stache:i%6===0,glasses:i%6===5});});}
function coat(){torso('#c8402f','#c8402f',false);P('M0,270 L0,760',null,7);for(const y of[340,450,560])E(24,y,11,11,YEL,5);P('M-120,168 Q0,246 120,168 L132,224 Q0,312 -132,224Z','#fff3d0');P('M50,240 L110,236 L128,400 L66,404Z','#fff3d0');}
function mall(t,t0){const u=t-t0,sc=u*900;cam(1.06,540,960+Math.abs(sin(u*13))*10,()=>{c.fillStyle='#f7dcc0';c.fillRect(-300,-300,1800,2600);
    for(let i=0;i<9;i++){const x=((i*520-sc)%4680+4680)%4680-700;R(x,520,460,620,16,['#ffe9c4','#d8eefa','#fbd3dc'][i%3],10);R(x-10,460,480,96,16,['#d9344a','#2f8f5b','#4a6fa5'][i%3],8);txt(['REDUCERI','CADOURI','ULTIMA ZI'][i%3],x+230,508,52,{ol:0});gift(x+60,960,120,120,'#ff8fb0','#fff');gift(x+250,920,150,160,'#7fb2ff',YEL);}
    c.fillStyle='#d8b9a6';c.fillRect(-300,1140,1800,1400);
    for(let i=0;i<14;i++){const x=-100+i*100;E(x,430+(i%2)*18,14,18,['#ffd769','#ff5d6c','#7fd0ff'][(i+Math.floor(t*6))%3],5);}
    for(let i=0;i<6;i++){const x=((i*330-u*620)%1980+1980)%1980-400;person(i,x,1090+sin(u*12+i*2)*12,.72,{gx:-.8});}
    const st=sin(u*13);G(510,1060+Math.abs(st)*-38,.1+st*.05,1.05,()=>{ARM='#c8402f';arm(-225,350,-300,500-st*130,-70,20);hand(-300,480-st*130);coat();arm(225,350,310,500+st*130,70,20);hand(310,480+st*130);ARM=HOOD;head({eye:['tiny','tiny'],gx:.8,mouth:'laugh',browUp:14,brow:-.4,wild:1,bun:st*.2});P('M-130,-60 q-60,6 -70,-24 q40,-6 70,24','#a8e0ff',4);});
    for(let i=0;i<5;i++){const x=((i*420+200-u*1250)%2100+2100)%2100-450;person(i+2,x,1640+sin(u*12+i)*14,1.1,{gx:-.8,mouth:i%2?'o':'flat'});}
    for(let i=0;i<9;i++){const y=600+i*130,x=((i*377-u*3600)%1700+1700)%1700-300;P(`M${x},${y} l190,0`,null,8,'rgba(255,255,255,.75)');}});
  timeTag(u<.65?'17:52':u<1.3?'17:55':'17:58',t,t0);caption(['doar 8 minute'].map(()=>u<.65?'Găsesc ceva rapid.':u<1.3?'Găsesc… ceva.':'CEVA. ORICE.'),t,u<.65?t0:u<1.3?t0+.65:t0+1.3,345,92);}
function shelf(t,t0){const u=t-t0,gr=prog(u,1.2,1.45),z=1+eio(prog(u,.25,.75))*.5;cam(z,540,lerp(960,1010,prog(u,.25,.75)),()=>{c.fillStyle='#e9d9ee';c.fillRect(-300,-300,1800,2600);R(60,470,960,1300,20,'#b9a3c9',10);
    for(let i=0;i<4;i++){R(90,510+i*300,900,262,8,'#8f78a6',6);R(60,760+i*300,960,44,8,'#fff3d0',7);for(let q=0;q<4;q++){R(120+q*230,768+i*300,130,28,5,'#fff',4);}}
    P('M90,516 L230,516 M90,516 L90,640 M90,516 L190,616 M130,516 Q134,560 90,560 M180,516 Q176,604 90,606',null,4,'#e8e0f0');txt('„',0,0,1,{ol:0});
    R(690,1000,0,0,0,null,0);E(260,1352,26,10,'#6f5a86',0);
    c.save();c.globalAlpha=prog(u,.5,.8)*.55;P('M540,300 L800,1062 L280,1062Z','#fff6b8',0);c.restore();
    const lift=eio(prog(u,1.5,1.9))*-70;G(0,gr>=1?lift:0,0,1,()=>{socks(530,950+(u>.75&&u<1.2?-Math.abs(sin((u-.75)*14))*12:0),.82,RED,'#fff');if(gr>0){ARM='#c8402f';const y=lerp(1900,1030,eo(gr));arm(640,y+900,570,y+20,20,0);hand(555,y-6,-.5);ARM=HOOD;}});});
  if(u<.7)caption(['Au mai rămas…'],t,t0,300,104);else caption([{s:'ȘOSETE.',f:YEL}],t,t0+.7,310,150);}
function family(t,t0){const u=t-t0,seg=[0,.72,1.44],i=u<seg[1]?0:u<seg[2]?1:2,p=eo(prog(u,seg[i],seg[i]+.2)),camx=i?lerp((i-1)*1100,i*1100,p):0,Pn=[['Mama','Șosete.','#fff'],['Tata','Șosete.','#fff'],['Buni','ȘOSETE!!!',YEL]];
  cam(1.06,540+camx,960,()=>{living(t);c.fillStyle='#4b9a95';c.fillRect(1180,-400,2600,1880);c.fillStyle='rgba(255,255,255,.06)';for(let x=1180;x<3700;x+=120)c.fillRect(x,-400,56,1880);c.fillStyle='#a5633f';c.fillRect(1180,1480,2600,1200);P('M1180,1480 L3700,1480',null,10,'#f4e4d2');tree(1250,1300,1,t);tree(3050,1300,1.05,t+1);gift(2870,1440,130,120,'#ff8fb0','#fff');
    const people=[()=>head({style:'curly',hair:'#8a4b2f',eye:['open','open'],gy:.6,mouth:'flat',browUp:14}),()=>head({style:'short',hair:'#4b4b55',skin:'#eec29e',lid:'#dba784',stache:1,eye:['half','half'],gy:.4,mouth:'none'}),()=>{head({style:'curly',hair:'#dcdce6',glasses:1,eye:['happy','happy'],mouth:'laugh'});}],cols=['#8d6bb3','#5a7fb8','#2f8f5b'],sc=[[RED,'#fff'],['#2f8f5b','#fff'],['#4a6fa5',YEL]];
    for(let k=0;k<3;k++){const j=k===2&&i===2?-Math.abs(sin((u-1.44)*9))*46:0;G(540+k*1100,1080+j,0,1.12,()=>{torso(cols[k],cols[k],false);people[k]();ARM=cols[k];arm(-235,350,-120,440,-50,90);arm(235,350,120,440,50,90);ARM=HOOD;socks(0,400,1.05,...sc[k]);hand(-92,350);hand(96,350,PI);});}
    R(-200,1760,3800,500,10,'#d99a6c',8);});
  if(i===2&&p>=1)stars(540,960,prog(u,1.64,2.3),9,250,520);
  caption([Pn[i][0]+':',{s:Pn[i][1],f:Pn[i][2]}],t,t0+seg[i]+.08,300,110);}
render=function(ctx,t){c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;ARM=HOOD;c.fillStyle='#1b1230';c.fillRect(0,0,W,H);const C=CUT;
  if(t<C.sofa){intro(t);cal(1,t,0);caption(['Anul ăsta iau cadourile',{s:'DIN TIMP.',f:YEL}],t,0,385,80);}
  else if(t<C.cart){couch(t,C.sofa,u=>{G(FX,FY,sin(u*2)*.02,1,()=>{torso();head({eye:['closed','closed'],mouth:'smile',browUp:6});});blanket(1440);G(FX,FY,0,1,()=>{arm(-222,330,-112,430,-50,70);arm(222,330,112,430,50,70);mug(0,370,t);hand(-84,390);hand(88,390,PI);});},{judge:.5});cal(5,t,C.sofa);caption(['Am timp.'],t,C.sofa+.1,410,112);}
  else if(t<C.ship){couch(t,C.cart,u=>{G(FX,FY+20,0,1,()=>{torso();head({eye:u>.85?['open','open']:['happy','happy'],gx:u>.85?.9:0,mouth:u>.85?'flat':'smile'});});blanket(1460);G(FX,FY+20,0,1,()=>holdPhone(345));},{judge:.75});cal(12,t,C.cart);caption(['Am început cumpărăturile!'],t,C.cart+.1,385,64);info('cart',t,C.cart);}
  else if(t<C.panic){couch(t,C.ship,u=>{G(FX,FY+20,0,1,()=>{torso();head({eye:u<.55?['open','open']:['tiny','tiny'],gy:.6,mouth:u<.55?'smile':'o',browUp:u<.55?0:20,wild:u>.55?1:0});});blanket(1460);G(FX+(u>.55?sin(u*60)*3:0),FY+20,0,1,()=>holdPhone(345));},{judge:.95,night:1});cal(19,t,C.ship);caption(['Comand online. Simplu.'],t,C.ship+.1,385,76);info('ship',t,C.ship);}
  else if(t<C.mall)panic(t,C.panic);
  else if(t<C.shelf)mall(t,C.mall);
  else if(t<C.fam)shelf(t,C.shelf);
  else if(t<C.end)family(t,C.fam);
  else{intro(t-C.end,1);caption(['La anul iau cadourile',{s:'DIN TIMP.',f:YEL}],t,C.end+.15,270,84);}
};
/* ---------- SUNET (melodia „Jingle Bells”, 1857, domeniu public) ---------- */
score=function({a,M,nb,env,raw,tone,noise,mid}){const C=CUT,N=[[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[76,1],[74,1],[74,1],[76,1],[74,2],[79,2]];
  const jingle=(t0,t1,bpm,v,o={})=>{t0=RT(t0);t1=RT(t1);const{tone,noise}=raw;const b=60/bpm;let t=t0,i=0;while(t<t1-.06){const[n,d]=N[i++%N.length];tone(t,mid(n+(o.up||0)),Math.min(.5,b*d*.9),.2*v,'triangle');tone(t,mid(n+12+(o.up||0)),.18,.07*v);t+=b*d;}
    let k=0;for(t=t0;t<t1-.06;t+=b,k++){if(!o.soft){if(k%2===0){tone(t,mid(k%4?43:48),b*.9,.3*v);tone(t,120,.1,.35*v,'sine',48);}else noise(t,.07,.2*v,1900,.7);}noise(t,.05,.16*v,8500,2);noise(t+b/2,.04,.08*v,8500,2);}};
  jingle(0,C.sofa-.1,210,1);jingle(C.sofa,C.panic-.5,230,1.1);jingle(C.mall,C.shelf-.05,340,1.25,{up:3});jingle(C.fam,C.end,190,.8,{soft:1});jingle(C.end+.1,DUR,210,1);
  noise(.1,.5,.4,1800,.8,600);[84,88,91,96].forEach((n,i)=>tone(1.5+i*.07,mid(n),.35,.12));
  for(const t of[C.sofa,C.cart,C.ship,C.panic,C.mall,C.fam+.72,C.fam+1.44,C.end]){noise(t-.06,.2,.4,900,.8,4200);}
  for(let i=0;i<3;i++)tone(C.cart+.25+i*.17,900+i*150,.08,.25,'sine',1300+i*150);tone(C.cart+.85,392,.16,.25,'triangle');tone(C.cart+1.02,300,.35,.25,'triangle',240);
  tone(C.ship+.55,800,.5,.3,'sawtooth',90);tone(C.ship+1.1,200,.3,.5,'sine',60);
  tone(C.panic,70,1.8,.55,'sawtooth',52);tone(C.panic,mid(71),1.6,.1,'sawtooth');tone(C.panic,mid(72),1.6,.1,'sawtooth');for(let i=0;i<4;i++){tone(C.panic+.2+i*.42,65,.12,.8,'sine',45);tone(C.panic+.33+i*.42,60,.12,.5,'sine',42);}
  for(let i=0;i<13;i++)noise(C.mall+i*.145,.05,.35,350,.8);noise(C.mall,1.9,.22,700,.5,1100);
  noise(C.shelf,.6,.14,500,.6,260);[60,64,67,72,76].forEach(n=>tone(C.shelf+.7,mid(n),1,.12,'triangle'));for(let i=0;i<6;i++)tone(C.shelf+.75+i*.05,mid(84+i*2),.25,.06);noise(C.shelf+1.25,.2,.5,1500,.7,500);tone(C.shelf+1.45,180,.12,.6,'sine',80);
  tone(C.fam+.1,262,.3,.3,'triangle',240);tone(C.fam+.82,220,.35,.3,'triangle',196);[72,76,79,84,88].forEach((n,i)=>tone(C.fam+1.52+i*.06,mid(n),.4,.2,'triangle'));
};
