/* Episodul 10: Suntem doar doi (masa de Crăciun) */
DUR=20.4;
CUT={sar:2.5,cub:5.5,cat:7.9,fr:10.3,masa:12.7,pai:14.4,ian:16,anul:18.2};
/* ---------- DECOR ȘI MÂNCARE ---------- */
function bucatarie(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f6c98a');g.addColorStop(1,'#fbe3b4');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=6;c.beginPath();for(let y=920;y<1500;y+=96){c.moveTo(-400,y);c.lineTo(1500,y);}for(let x=-400;x<1500;x+=96){c.moveTo(x,920);c.lineTo(x,1500);}c.stroke();
  R(50,470,300,340,20,'#1b2466',14,'#fff7e8');c.save();c.beginPath();c.roundRect(57,477,286,326,14);c.clip();E(285,545,34,34,'#fff3b8',0);snow(50,470,300,340,t);c.restore();P('M200,470 L200,810 M50,640 L350,640',null,10,'#fff7e8');
  R(700,740,440,30,8,'#b5714e',7);for(const[x,k]of[[750,'#ff5d6c'],[850,'#7fd0ff'],[950,'#8fd19e']]){R(x-34,654,68,86,12,k,7);R(x-38,640,76,24,8,'#fff',6);}
  c.fillStyle='#a5633f';c.fillRect(-400,1500,W+800,1200);P('M-400,1500 L1500,1500',null,10,'#fff7e8');
  for(let i=0;i<13;i++){const x=-60+i*100,f=k=>96+Math.abs(sin(k*PI/4))*40;if(i)P(`M${x-100},${f(i-1)} L${x},${f(i)}`,null,9,'#2f8f5b');E(x,f(i)+14,13,17,['#ffd769','#ff5d6c','#7fd0ff'][(i+Math.floor(t*4))%3],5);}}
function sarma(x,y,s=1,r=0){G(x,y,r,s,()=>{R(-60,-29,120,58,28,'#b9b350',7);P('M-30,-24 q16,24 0,48 M14,-26 q18,26 2,52',null,5,'#7d7a2e');P('M-46,-10 q10,-10 22,-10',null,5,'#dcd67c');});}
function platou(x,y,w){E(x,y,w,30,'#fff',8);E(x,y-6,w*.8,16,'#e8eef6',0);}
function turn(x,y,n,t,w=4){let i=0;for(let r=0;i<n;r++){const m=w-(r%2);for(let q=0;q<m&&i<n;q++,i++)sarma(x+(q-(m-1)/2)*112+sin(t*3+r*.3)*r*1.3,y-30-r*48,1,sin(i*7)*.08);}}
function boeuf(x,y,s=1){G(x,y,0,s,()=>{platou(0,0,190);P('M-160,-8 C-160,-120 -70,-150 0,-150 C70,-150 160,-120 160,-8 Q0,24 -160,-8Z','#fff6d6',8);for(const[a,b]of[[-90,-70],[90,-70],[0,-40]]){for(let i=0;i<5;i++){const q=i*PI*.4;E(a+Math.cos(q)*15,b+sin(q)*13,10,10,'#ff5d4d',4);}E(a,b,8,8,'#ffd769',4);}P('M-50,-110 q50,34 100,0',null,10,'#3f9f62');E(0,-128,16,16,'#8fd19e',5);});}
function sunca(x,y,s=1,bite){G(x,y,0,s,()=>{P('M110,-70 L210,-104',null,44,INK);P('M110,-70 L210,-104',null,28,'#fff6e8');E(212,-122,20,18,'#fff6e8',7);E(220,-92,20,18,'#fff6e8',7);P('M-160,-40 C-170,-150 -40,-180 50,-160 C150,-140 160,-40 110,-10 C50,16 -150,20 -160,-40Z','#d96a55',8);E(-96,-62,52,62,'#f6a899',7);E(-96,-62,16,18,'#fff6e8',5);P('M-10,-140 L60,-60 M40,-146 L104,-74 M-20,-80 L40,-14',null,6,'#a8432f');if(bite)for(const[a,b]of[[20,-164],[54,-158],[86,-146]])E(a,b,24,24,'#fbe3b4',0);});}
function cozonac(x,y,s=1){G(x,y,0,s,()=>{R(-150,-100,300,100,46,'#b86a2c',8);P('M-110,-92 q30,46 60,4 q30,46 60,4 q30,46 60,0',null,9,'#8a4a1c');E(138,-50,36,48,'#f5d9a0',7);P('M138,-50 q22,-10 14,14 q-22,20 -34,-8 q0,-36 30,-32',null,7,'#6b3a1c');});}
const CB=['#ffe9b0','#ff9d4d','#8fd19e','#ffe9b0','#ffd1c9'];
function cubulet(x,y,s,k,r=0){G(x,y,r,s,()=>{R(-24,-24,48,48,5,k,6);P('M-24,-24 L-12,-38 L36,-38 L24,-24Z',k,6);P('M24,-24 L36,-38 L36,10 L24,24Z',k,6);c.fillStyle='rgba(80,30,10,.12)';c.fillRect(-21,0,42,21);});}
function mormanCub(x,y,n){let i=0;for(let r=0;i<n;r++){const m=7-r;if(m<1)break;for(let q=0;q<m&&i<n;q++,i++)cubulet(x+(q-(m-1)/2)*56,y-24-r*48,1,CB[(i*3+r)%5]);}}
function sort(){P('M-84,252 L84,252 L104,420 Q186,440 188,560 L196,752 L-196,752 L-188,560 Q-186,440 -104,420Z','#fff3e6',7);P('M-84,252 L-104,180 M84,252 L104,180',null,9,RED);R(-90,540,180,120,16,'#fff3e6',6);heart(0,384,.8);}
function ianuarie(zi,t,t0){const k=back(prog(t,t0,t0+.25));G(540,120,0,[1,Math.max(.05,k)],()=>{R(-125,0,250,180,20,'#fff',8);P('M-121,56 L-121,20 Q-121,4 -105,4 L105,4 Q121,4 121,20 L121,56Z','#4f74c4',0);txt('IANUARIE',0,31,34,{ol:0,f:'#fff'});txt(String(zi),0,116,104,{ol:0,f:'#2b1b33'});R(-125,0,250,180,20,null,8);});}
function tot(t,o={}){turn(205,1545,o.n||13,t,3);boeuf(555,1582,.95);sunca(850,1490,.95,1);cozonac(885,1588,.72);candle(395,1500,.9,t);}

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.sar){const u=t;cam(1.02+u*.02,540,980,()=>{bucatarie(t);G(370,1060+sin(u*5)*5,0,1,()=>{torso();sort();withArm(HOOD,()=>{arm(-232,350,-250,600,-110,0);arm(232,350,275,180+sin(u*7)*14,80,50);});hand(-232,590);const y=168+sin(u*7)*14;G(282,y,.25,1,()=>{R(-9,-190,18,200,8,'#c98f5f',6);E(0,-205,36,50,'#c98f5f',7);});hand(280,y);head({eye:u>1.4?['happy','happy']:['open','open'],gx:.3,mouth:'proud',browUp:8,brow:.3});});
      G(835,1130,0,.8,()=>{andruBody();andruHead({eye:['open','open'],gx:-.8,mouth:'smile',browUp:u>1.2?12:0});});table(1530);R(120,1400,150,130,20,'#7fb2ff',8);platou(560,1545,150);sarma(560,1512);});
    caption(['„Suntem doar DOI.',{s:'Fac PUȚIN.”',f:YEL}],t,0,250,108);}
  else if(t<C.cub){const u=t-C.sar,k=prog(u,.5,2.6),n=Math.round(2+k*k*41),N=Math.round(10+k*k*k*230);cam(1.02+u*.012,540,980,()=>{bucatarie(t);G(290,1060+sin(u*18)*5,0,1,()=>{torso();sort();head({eye:['open','open'],gx:.5,gy:.8,mouth:k>.5?'laugh':'smile',wild:k>.4?.9:0,browUp:k>.5?14:0});});table(1530);
      const w=sin(u*22)*22;withArm(HOOD,()=>{arm(62,1430,230+w,1490,-60,70);arm(520,1430,370-w,1490,60,70);});sarma(300,1500+Math.abs(sin(u*11))*-14,1.1,w*.01);hand(226+w,1492);hand(376-w,1492,PI);
      platou(785,1548,230);turn(785,1550,n,t,4);});
    tag('SARMALE',String(N),N>60,t,C.sar);caption(['Andra: „Doar vreo',{s:'ZECE.”',f:YEL}],t,C.sar+.1,340,100);}
  else if(t<C.cat){const u=t-C.cub,m=u>1,ch=Math.abs(sin(u*15));shotCam(u,540,1000,1.02,()=>{bucatarie(t);G(540,1050,0,1.02,()=>{andruBody();andruHead({eye:m?['squeeze','open']:['open','open'],gy:.8,gx:m?.1:0,mouth:'flat',brow:-.6,browUp:4});});table(1530);mormanCub(160,1535,25);mormanCub(925,1535,25);R(350,1500,380,40,12,'#e6b07c',8);
      for(let i=0;i<4;i++)cubulet(440+i*62,1474,1,CB[i]);
      withArm(BLUE,()=>{arm(305,1410,400,1400,-80,90);arm(780,1410,680,1380,90,90);});
      if(m){rigla10(400,1404,290);hand(404,1396);hand(684,1396,PI);}else{hand(404,1440);const y=1380-ch*70;G(640,y,0,1,()=>{P('M-150,-10 L20,-10 L20,48 L-120,48 Q-150,30 -150,-10Z','#e8eef6',7);R(16,-16,110,36,12,'#5b3a2a',7);});hand(704,y+4,PI);}});
    caption(['Andru: „Cuburi de',{s:'8 mm. FIX.”',f:YEL}],t,C.cub+.06,250,106);}
  else if(t<C.fr){const u=t-C.cat,k=eio(prog(u,.75,1.1))*.35+eio(prog(u,1.3,1.9))*.65,dx=-k*560;shotCam(u,540,1070,1.1,()=>{bucatarie(t);cat(300,1330,1.35,{t,judge:.45,gx:k>0?0:1,gy:k>0?0:.5});table(1530);boeuf(980,1575,.9);c.fillStyle='#fff';platou(800+dx,1560,200);sunca(780+dx,1556,1.1);laba(250,1500,lerp(420,590,prog(u,.4,.7))+dx,1490,1.2);});
    caption(['Pisica: „Suntem',{s:'TREI.”',f:YEL}],t,C.cat+.06,260,116);}
  else if(t<C.masa){const u=t-C.fr,b=u>1.45,f=u-1.45,d=b?lerp(.8,.12,eo(prog(f,0,.15))):.84+.08*sin(u*9);shotCam(u,540,1000,1.02,()=>{bucatarie(t);frigider(330,1080);R(150,860,360,770,10,'#cfeaf7',7);
      turn(330,1120,10,t,3);P('M150,1120 L510,1120 M150,1370 L510,1370',null,8);boeuf(325,1362,.85);cozonac(320,1620,1);sarma(330,1488,1,.05);
      if(!b){sarma(528,1070,1,.9);sarma(520,1440,1,-.6);}
      R(140,850,380*d,790,30,'#e8eef6',9);R(140+380*d-46,900,20,170,10,'#8a94a6',6);
      const px=b?790+eo(prog(f,0,.25))*40:745+sin(u*9)*14;G(px,1060,b?.16:-.1,1,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead(b?{eye:['tiny','tiny'],gx:-.6,mouth:'wobble',browUp:22}:{eye:['squeeze','squeeze'],mouth:'wobble',brow:-.8});if(!b)sweat();withArm(BLUE,()=>{if(b){arm(-232,350,-300,120,-70,40);arm(232,350,300,120,70,40);}else{arm(-232,350,-260,300,-30,90);}});if(b){hand(-300,110);hand(300,110);}else hand(-262,290);});
      if(b)for(let i=0;i<12;i++){const q=f*1.15,vx=(i*137%9-2.5)*150,vy=-900-(i*71%5)*150;const x=400+vx*q,y=1200+vy*q+1700*q*q;i%3?sarma(x,y,1.1,q*8+i):cubulet(x,y,1.2,CB[i%5],q*7);}});
    caption(b?[{s:'BUF!!!',f:YEL}]:['Nu se mai',{s:'ÎNCHIDE.',f:YEL}],t,b?C.fr+1.45:C.fr+.06,250,b?170:116);}
  else if(t<C.ian){const p=t>=C.pai,u=t-(p?C.pai:C.masa);shotCam(u,540,1030,1.03,()=>{bucatarie(t);G(280,1040,0,.95,()=>{torso();head(p?{eye:['tiny','tiny'],gx:.2,mouth:'flat',browUp:20,brow:-.4}:{eye:['open','open'],gx:sin(u*3)*.5,gy:-.7,mouth:'o',browUp:10,brow:-.4});withArm(HOOD,()=>arm(232,350,110,170,60,120));hand(104,160);if(p)sweat();});
      G(800,1030,0,.95,()=>{andruBody();andruHead({eye:p?['half','half']:['open','open'],gx:-.8,mouth:p?'flat':'smile',browUp:p?10:0});});table(1530);tot(t);});
    caption(p?['Andru:',{s:'„PÂINEA.”',f:YEL}]:['Andra: „Stai.',{s:'Am uitat CEVA.”',f:YEL}],t,p?C.pai+.06:C.masa+.06,250,p?124:106);}
  else{const p=t>=C.anul,u=t-(p?C.anul:C.ian);shotCam(u,540,1060,p?1.05:1,()=>{bucatarie(t);G(285,1110+sin(t*2)*6,p?0:-.06,.95,()=>{torso();if(p)sort();head(p?{eye:['happy','happy'],mouth:'proud',browUp:8}:{eye:['half','half'],gy:.7,mouth:'wobble',wild:1,bags:1});});
      G(800,1100-sin(t*2)*6,p?0:.06,.95,()=>{andruBody();andruHead(p?{eye:['tiny','tiny'],gx:-.9,mouth:'flat',browUp:20}:{eye:['half','half'],gy:.7,mouth:'wobble',brow:-.2});});table(1530);platou(285,1560,130);platou(800,1560,130);for(const x of[285,800]){sarma(x-40,1532,.9);sarma(x+42,1532,.9);sarma(x,1494,.9);}
      G(540,1418,0,[1.3,.95],()=>cat(0,0,.8,{t:t*.4,judge:1,gy:.3}));});
    if(!p){ianuarie(7,t,C.ian);caption(['Tot',{s:'SARMALE.',f:YEL}],t,C.ian+.25,420,116);}else{ianuarie(7,t,0);caption(['Andra: „La anul',{s:'fac PUȚIN.”',f:YEL}],t,C.anul+.06,420,106);}}
};
function rigla10(x,y,w){R(x,y-24,w,48,6,YEL,6);for(let i=1;i<w/14;i++)P(`M${x+i*14},${y+22} l0,${i%5?-13:-24}`,null,4);}
function laba(x1,y1,x2,y2,s=1){for(const[w,k]of[[72*s,INK],[58*s,'#9b9eb6']]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}E(x2,y2,42*s,36*s,'#dcdcea',7);P(`M${x2+10*s},${y2-14*s} l${20*s},0 M${x2+12*s},${y2+6*s} l${20*s},0`,null,5);}
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]];
  /* „We Wish You a Merry Christmas” (tradițională, domeniu public) */
  const ml=[[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,1],[69,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2]];
  const wish=(t0,t1,v,B=.32)=>{let x=RT(t0)+.05,i=0,b=0;const e=RT(t1);for(;;i=(i+1)%ml.length){const[n,d]=ml[i],L=d*B;if(x+.1>e)break;raw.tone(x,mid(n+12),Math.min(L*1.5,e-x),v,'triangle');raw.tone(x,mid(n),Math.min(L*1.2,e-x),v*.6);if(d>=1){raw.tone(x,mid(b%3?52:48),.16,v*1.1,'triangle');b++;}x+=L;}};
  wish(0,C.sar-.05,.3);wish(C.sar,C.cub-.05,.28,.25);music(C.cub,C.cat-.1,132,1.4,or);music(C.fr,C.fr+1.4,158,1.5,pn);music(C.masa,C.pai-.1,112,1.4,or);wish(C.ian+.1,C.anul-.1,.22,.52);wish(C.anul,DUR-.05,.3);
  {let x=RT(C.cat)+.1,i=0;for(const e=RT(C.fr)-.1;x<e;x+=.26,i++)raw.tone(x,mid([45,48,51,48,45,47,50,47][i%8]+12),.12,.42,'triangle');}
  for(const k of['sar','cub','cat','fr','masa','ian','anul'])noise(C[k]-.06,.2,.4,900,.8,4200);
  for(let i=0;i<14;i++)tone(C.sar+.6+i*.15-i*i*.002,240+i*26,.07,.3,'sine',150+i*20);
  for(let i=0;i<5;i++)noise(C.cub+.1+i*.2,.05,.6,1500,1,700);tone(C.cub+1.05,1400,.12,.2,'triangle');
  noise(C.cat+.75,.2,.35,700,.7,400);noise(C.cat+1.3,.4,.45,700,.7,300);miau(a,env,C.cat+.15,480,660,420,.45);
  for(let i=0;i<4;i++)tone(C.fr+.2+i*.33,130,.16,.22,'sawtooth',100);{const t=C.fr+1.45;tone(t,110,.4,1,'sine',42);noise(t,.4,.8,420,.6);for(let i=0;i<6;i++)tone(t+.3+i*.1,260-i*18,.07,.35,'sine',120);}
  tone(C.pai+.1,392,.2,.35,'triangle');tone(C.pai+.35,330,.2,.35,'triangle');tone(C.pai+.6,262,.55,.4,'triangle',180);};
