/* Episodul 4: El e Andru (amândoi) */
DUR=18;
CUT={shop:2.7,puppy:4.5,melt:6.3,walk:8.6,fur:10.4,tati:12.2,forgot:14.0,bread:15.6};
function calc(x,y,s,v,r=0){G(x,y,r,s,()=>{R(-80,-115,160,230,20,'#4a4560');R(-62,-96,124,56,8,'#c8f0c8',5);txt(v,54,-67,42,{ol:0,f:'#1f3a26',al:'right'});for(let i=0;i<9;i++)R(-60+(i%3)*44,-22+Math.floor(i/3)*42,32,30,7,i===8?'#ff8f4d':'#f1eef8',4);});}
function andruLoaded(look,t){const w=sin(t*9)*.06;andruBody(1);andruHead(look);G(0,480,w,1,()=>{G(0,-112,w,1,()=>{mushroom(-84,-92,.8);mushroom(84,-92,.8);pled(0,0,.95);});waf(0,0);});withArm(GEACA,()=>{arm(-232,350,-150,530,-70,70);arm(232,350,150,530,70,70);});hand(-128,530);hand(128,530,PI);}
render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.shop){const u=t;cam(1+u*.02,540,960,()=>{living(t);G(500,1000+sin(u*3)*5,0,1.1,()=>{andruBody();andruHead({eye:u>1.5?['closed','closed']:['open','open'],gx:u<1.5?sin(u*5)*.5:0,gy:.6,mouth:'proud',brow:.3});});table();R(560,1440,250,90,8,'#fff',6);P('M585,1465 L780,1465 M585,1488 L740,1488 M585,1511 L770,1511',null,5,'#9fb4d8');
      withArm(BLUE,()=>{arm(270,1400,400,1390,-30,60);arm(750,1400,620,1400,30,60);});calc(470,1370,.95,'100',-.06);hand(400,1410);hand(596,1400,PI);cat(190,1400,.9,{t,judge:.1,gx:.9,gy:-.5});});
    tag('BUGET','100 lei',0,t,0);caption(['El e Andru.',{s:'Are un PLAN.',f:YEL}],t,0,340,104);}
  else if(t<C.puppy){const u=t-C.shop;shotCam(u,540,1000,1.02,()=>{shop(200);G(760,1000+Math.abs(sin(u*6))*-8,0,1,()=>{andruBody(1);andruHead({eye:['open','open'],gx:-.6,mouth:'det',brow:.6});withArm(GEACA,()=>arm(-232,350,-210,200,-80,60));hand(-210,170);R(-224,66,28,84,14,SKIN,7);});G(285,1120+Math.abs(sin(u*6+1))*-8,0,.95,()=>{coat();head({eye:['open','open'],gx:u>1?-.9:.5,mouth:u>1?'wow':'smile',browUp:u>1?16:4});});});
    tag('BUGET','100 lei',0,t,C.shop);caption(['Andru: „Luăm DOAR',{s:'ce e pe listă.”',f:YEL}],t,C.shop+.1,345,86);}
  else if(t<C.melt){const u=t-C.puppy;shotCam(u,500,1060,1.3,()=>{shop(700);glow(480,1060,620,.5,'255,225,160');G(480,1060,sin(u*3)*.03,1.02,()=>{coat();head({eye:['open','open'],gy:-.5,mouth:'wobble',brow:-1,browUp:14,blush:'rgba(255,100,120,.6)'});withArm(COAT,()=>{arm(-232,350,-110,420,-60,60);arm(232,350,110,420,60,60);});mushroom(0,390,1.15);hand(-66,420);hand(66,420,PI);});
      for(let i=0;i<5;i++){const q=(u*1.2+i*.2)%1;G(480+[-250,240,-190,280,20][i],[800,850,1120,1060,690][i],q,sin(q*PI)*1.1,()=>P('M0,-40 Q5,-5 40,0 Q5,5 0,40 Q-5,5 -40,0 Q-5,-5 0,-40Z','#fff',5));}});
    caption(['Andra: „E o lampă',{s:'ciupercuță…”',f:YEL}],t,C.puppy+.1,300,96);}
  else if(t<C.walk){const u=t-C.melt,m=u>1.25;shotCam(u,540,1030,1.28,()=>{shop(1100);const sh=m?0:sin(u*50)*2;G(500+sh,1050,m?sin(u*5)*.03:0,1.02,()=>{andruBody(1);andruHead(m?{eye:['happy','happy'],mouth:'smile',blush:'rgba(255,90,110,.75)'}:{eye:['tiny','tiny'],mouth:'wobble',brow:.5});if(!m)sweat();withArm(GEACA,()=>arm(232,350,130,440,60,60));calc(40,400,1,m?'-212':'-87');hand(112,430,PI);});if(m)hearts(500,940,u,5);});
    caption(m?[{s:'„…Ia DOUĂ.”',f:YEL}]:['Andru: „Nu.','Avem un buget.”'],t,m?C.melt+1.25:C.melt+.05,m?320:270,m?130:92);}
  else if(t<C.fur){const u=t-C.walk,b=sin(u*9);cam(1.02,540,960,()=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2466');g.addColorStop(1,'#5a64b0');c.fillStyle=g;c.fillRect(-300,-300,1700,2600);for(let i=0;i<8;i++){const x=((i*340-u*300)%2720+2720)%2720-500,h=560+(i*173)%300;R(x,1500-h,310,h,0,['#4a4f96','#5d4f93','#3f5a96'][i%3],7);R(x-14,1488-h,338,30,12,'#fff',6);for(let q=0;q<9;q++)R(x+40+(q%3)*86,1560-h+Math.floor(q/3)*130,54,76,4,(q*3+i)%4?'#ffd769':'#2c3470',5);}c.fillStyle='#e8eefc';c.fillRect(-300,1490,1700,1000);P('M-300,1490 L1400,1490',null,8);
      G(745,1020+Math.abs(b)*-20,b*.03,.98,()=>andruLoaded({eye:['half','half'],mouth:'proud',brow:-.5,blush:'rgba(255,90,90,.6)'},t));G(265,1110+Math.abs(sin(u*9+1))*-44,-b*.05,.88,()=>{withArm(COAT,()=>{for(const s of[-1,1]){arm(s*228,350,s*300,190+b*20,s*60,30);hand(s*302,160+b*20);}});coat();head({eye:['happy','happy'],mouth:'laugh'});});snow(-100,0,1280,1920,t*1.8);});
    tag('BUGET','-212 lei',1,t,C.walk);caption(['Planul a mers',{s:'perfect.',f:YEL}],t,C.walk+.1,345,100);}
  else if(t<C.tati){const u=t-C.fur,j=sin(u*24)*5;shotCam(u,520,1060,1.12,()=>{living(t,{notree:1,night:1});sofa();G(500,1030,-.06,1.02,()=>{torso();head({eye:u<.5?['tiny','tiny']:['squeeze','squeeze'],mouth:'wobble',brow:.8,browUp:10});});blanket(1600);cat(500+j,1440,.95,{t,judge:.3,shock:u<.6,gy:-.6});withArm(HOOD,()=>{arm(250,1400,390,1480,-70,60);arm(750,1400,610,1480,70,60);});hand(398,1470);hand(602,1470,PI);
      for(let i=0;i<14;i++){const q=(u*.7+i*.071)%1;P(`M${250+(i*97)%520+sin(t*3+i)*20},${1180+q*420} q12,-10 22,2`,null,5,'#b9bccf');}});
    caption(['Andra: „NU pe',{s:'hainele mele!”',f:YEL}],t,C.fur+.1,290,100);}
  else if(t<C.forgot){const u=t-C.tati;shotCam(u,520,1060,1.12,()=>{living(t,{notree:1,night:1});sofa();G(500,1010,sin(u*3)*.03,1.04,()=>{andruBody();andruHead({eye:['happy','happy'],mouth:'smile',blush:'rgba(255,90,110,.7)'});});blanket(1600);catHappy(500,1430+sin(u*3)*6,1,t);withArm(BLUE,()=>{arm(245,1390,390,1540,-70,60);arm(755,1390,610,1540,70,60);});hand(410,1545);hand(590,1545,PI);hearts(500,960,u,5);});
    caption(['Andru: „Vino',{s:'la tati.”',f:YEL}],t,C.tati+.1,290,110);}
  else{const u=t-C.forgot,v=t-C.bread,b=v>0;cam(1.02+u*.008,540,960,()=>{living(t,{night:1});const p=b?back(prog(v,0,.35)):0;
      if(b)G(lerp(1450,790,p),1010,0,.98,()=>{andruBody();andruHead({eye:v>.9?['happy','happy']:['open','open'],gx:-.8,mouth:'smile',blush:'rgba(255,90,110,.6)'});withArm(BLUE,()=>{arm(-232,350,-110,400,-60,70);arm(232,350,100,400,60,70);});bread(0,370,1.05,-.08);hand(-96,410);hand(96,410,PI);});
      const x=lerp(470,290,eo(prog(v,0,.35)));G(x,1070,b?0:sin(u*2)*.04,.98,()=>{torso();head(b?(v>.7?{eye:['happy','happy'],mouth:'laugh',blush:'rgba(255,90,110,.6)'}:{eye:['open','open'],gx:.9,mouth:'wow',browUp:18}):{eye:['open','open'],gx:sin(u*2.6)*.8,gy:-.8,mouth:'flat',brow:-.5,browUp:8});if(!b){withArm(HOOD,()=>arm(232,350,262,190,80,50));hand(262,160);R(248,58,28,84,14,SKIN,7);}});
      table();cat(b?130:200,1410,.8,{t,judge:b?.1:1,gx:b?.8:.5,gy:-.6});if(b&&v>.7)hearts(540,900,v,6);
      if(!b)for(let i=0;i<3;i++)E(740+i*70,800-Math.abs(sin(u*5-i*.6))*30,22,22,'#fff',7);});
    caption(b?['Andru: „Am luat',{s:'eu pâine.”',f:YEL}]:['Andra: „Stai.',{s:'Voiam să fac CEVA.”',f:YEL}],t,b?C.bread+.15:C.forgot+.1,270,94);}
};
score=function({a,env,tone,noise,music,mid}){const C=CUT,ch=[[60,64,67,71],[62,65,69,72],[64,67,71,74],[62,65,67,71]],lv=[[65,69,72,76],[64,67,71,74],[62,65,69,72],[60,64,67,71]];
  music(0,C.puppy-.1,124,1.6,ch);music(C.puppy,C.melt,92,1.5,lv);music(C.melt+1.25,C.walk-.05,110,1.6,lv);music(C.walk,C.fur-.05,150,1.8,ch);music(C.tati,C.forgot-.05,92,1.6,lv);music(C.bread,DUR,112,1.7,lv);
  for(const k in C)noise(C[k]-.06,.2,.4,900,.8,4200);
  for(let i=0;i<6;i++)tone(.15+i*.2,1200+(i%3)*160,.05,.22,'square');tone(1.5,1568,.3,.2);
  [84,88,91,96,98].forEach((n,i)=>tone(C.puppy+.1+i*.07,mid(n),.4,.14));
  for(let i=0;i<3;i++){tone(C.melt+.1+i*.38,65,.12,.8,'sine',45);tone(C.melt+.22+i*.38,60,.12,.5,'sine',42);}tone(C.melt+1.12,900,.2,.3,'triangle',260);[72,76,79,84].forEach((n,i)=>tone(C.melt+1.3+i*.06,mid(n),.5,.2,'triangle'));
  for(let i=0;i<7;i++)noise(C.walk+i*.24,.09,.4,1200,.6,700);
  music(C.fur+.1,C.tati-.1,150,1.2,[[57,60,63,66],[58,61,64,67]]);miau(a,env,C.fur+.1,520,760,420);miau(a,env,C.fur+.95,600,820,480,.35);tone(C.fur,70,1.5,.4,'sawtooth',55);miau(a,env,C.tati+.2,420,600,500,.4);for(let i=0;i<40;i++)noise(C.tati+.7+i*.026,.02,.35,140,1);
  for(let i=0;i<6;i++)tone(C.forgot+.15+i*.22,i%2?520:620,.07,.25,'sine');
  [72,76,79,84,88].forEach((n,i)=>tone(C.bread+.1+i*.07,mid(n),.5,.2,'triangle'));};
