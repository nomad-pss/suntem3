/* Episodul 11: Revelion pe front (pisica) */
DUR=22.6;
CUT={casca:2.6,tr:5,radio:7.6,gren:10.4,ani:12.8,adapost:15.4,ian:18.6,poc:21};
const FC=['#ff5d6c','#ffd769','#7fd0ff','#ff9ee0','#8ff0a4','#ffb35c'];
/* ---------- EFECTE ---------- */
function artificiu(x,y,k,r,col,n=14){if(k<=0||k>=1)return;if(k<.22){const q=k/.22;P(`M${x},${y+700*(1-q)} l0,60`,null,9,'#fff3b8');return;}const q=(k-.22)/.78,d=eo(q)*r,a=1-q*q;c.save();c.globalAlpha=a;for(let i=0;i<n;i++){const w=i/n*2*PI,dx=Math.cos(w),dy=sin(w),g=q*q*70;P(`M${x+dx*d*.55},${y+dy*d*.55+g*.6} L${x+dx*d},${y+dy*d+g}`,null,11,col);E(x+dx*d*1.1,y+dy*d*1.1+g,9,9,'#fff',0);if(i%2)E(x+dx*d*.4,y+dy*d*.4+g*.5,7,7,col,0);}c.restore();glow(x,y,r*1.5,.5*a,'255,220,160');}
function focuri(t,o={}){for(let i=0;i<(o.n||6);i++){const T=1.5,q=(t/T+i*.37)%1,s=Math.floor(t/T+i*.37);artificiu((o.x||120)+((i*331+s*197)%(o.w||840)),(o.y||480)+((i*173+s*89)%(o.h||330)),q,(o.r||170)+i%3*40,FC[(i+s)%6]);}}
function flash(a,col='255,235,190'){if(a>.01){c.fillStyle=`rgba(${col},${a})`;c.fillRect(-600,-600,3000,3600);}}
const bat=(t,T=.62)=>{const q=(t%T)/T;return Math.exp(-q*5);};
function fum(t,y=1250,a=.35){c.save();c.globalAlpha=a;for(let i=0;i<9;i++){const x=((i*211+t*60)%1500)-200;E(x,y+sin(t+i)*30-(i%3)*60,190,90,i%2?'#5d5048':'#7a6656',0);}c.restore();}
function film(a=1){c.save();c.globalCompositeOperation='multiply';c.fillStyle=`rgba(176,160,96,${.45*a})`;c.fillRect(-600,-600,3000,3600);c.restore();}
function bare(k=1){c.fillStyle='#0d0a12';c.fillRect(0,0,W,130*k);c.fillRect(0,H-210*k,W,210*k);}
/* ---------- ECHIPAMENT ---------- */
function strecuratoare(dy=0,r=0){G(0,-168+dy,r,1,()=>{E(-168,-6,30,20,null,16);E(168,-6,30,20,null,16);P('M-150,0 C-146,-150 146,-150 150,0Z','#c3cbd8',8);for(const[y,n]of[[-84,4],[-58,6],[-30,7]])for(let i=0;i<n;i++)E((i-(n-1)/2)*36,y,7,7,'#4a4f60',0);P('M-96,-60 Q-70,-96 -30,-106',null,8,'#f2f5fa');R(-168,-14,336,28,14,'#dfe4ee',7);});}
function vopsea(){for(const d of[-1,1])for(const q of[0,1])P(`M${d*(48+q*6)},${-46+q*20} L${d*(94+q*2)},${-52+q*20}`,null,11,'#2d3a2a');}
function spaima(){E(0,-32,36,20,'#dcdcea',0);P('M-30,-24 q10,-18 20,0 q10,18 20,0 q10,-18 20,0',null,7);}
function soldat(x,y,s,o={}){cat(x,y,s,o);if(o.shock)G(x,y,0,s,spaima);G(x,y,0,s,()=>{if(!o.curat)vopsea();if(!o.faracasca)strecuratoare(o.dy||0,o.cr||0);});}
function laba(x1,y1,x2,y2,s=1){for(const[w,k]of[[72*s,INK],[58*s,'#9b9eb6']]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}E(x2,y2,42*s,36*s,'#dcdcea',7);}
function perna(x,y,w,col,r=0){G(x,y,r,1,()=>{R(-w/2,-62,w,124,52,col,8);P(`M${-w*.28},-20 q${w*.2},22 ${w*.5},-4`,null,5);});}
function transee(dx=0){const K=['#d96c80','#7fb2ff','#ffd769','#8fd19e','#f3a6b4'];for(let i=0;i<6;i++)perna(-60+i*240+dx,1500,256,K[i%5],(i%2?.04:-.05));for(let i=0;i<6;i++)perna(50+i*240+dx,1612,260,K[(i+2)%5],(i%2?-.04:.03));for(let i=0;i<6;i++)perna(-60+i*240+dx,1726,262,K[(i+4)%5],0);c.fillStyle='#3a2a2e';c.fillRect(-400,1786,2000,700);
  /* sârma ghimpată = instalația de brad */
  let d='M-100,1440';for(let x=-100;x<1250;x+=46)d+=` q35,-74 72,0 q-30,30 -26,0`;P(d,null,8,'#2f8f5b');for(let i=0;i<14;i++)E(-30+i*88,1424+(i%2)*22,13,16,FC[i%6],5);}
function campul(t){const g=c.createLinearGradient(0,0,0,1600);g.addColorStop(0,'#191428');g.addColorStop(.55,'#6b2f35');g.addColorStop(1,'#e07a3c');c.fillStyle=g;c.fillRect(-600,-600,3000,3600);
  for(const[x,a]of[[200,-.35],[900,.3]]){c.save();c.globalAlpha=.16;G(x,1500,a+sin(t*1.3+x)*.25,1,()=>P('M-20,0 L-150,-1700 L150,-1700 L20,0Z','#fff3b8',0));c.restore();}
  focuri(t,{n:6,y:430,h:330,r:150});c.fillStyle='#2b1a26';for(const[x,w,h]of[[-100,170,330],[90,140,220],[250,190,400],[470,130,260],[620,200,350],[840,130,230],[990,240,420]]){c.fillRect(x,1480-h,w,h+100);}c.fillStyle='#ffb35c';for(let i=0;i<14;i++)c.fillRect(-40+i*83,1180+(i*67%220),22,30);fum(t);}
function molozuri(t){for(let i=0;i<16;i++){const q=(t*.8+i*.137)%1;G((i*173)%1080,200+q*1500,q*9+i,1,()=>R(-9,-9,18,18,3,i%3?'#7a6656':FC[i%6],4));}}
function oala(col,dy=0){G(0,-66+dy,0,1,()=>{E(-196,-70,26,34,null,18);E(196,-70,26,34,null,18);P('M-180,0 L-172,-210 Q-168,-252 -120,-252 L120,-252 Q168,-252 172,-210 L180,0Z',col,8);R(-194,-22,388,36,16,'#e8eef6',7);P('M-130,-70 L-126,-190',null,12,'rgba(255,255,255,.7)');});}
function coif(col){P('M-84,-150 L10,-330 L98,-146 Q0,-120 -84,-150Z',col,7);for(const[a,b]of[[-10,-200],[34,-230],[40,-170],[-40,-165]])E(a,b,11,11,'#fff',0);E(10,-334,26,26,'#fff',6);}
function medalie(y=20){P(`M-34,${y-60} L0,${y} L34,${y-60}`,'#ff5d6c',7);G(0,y+22,0,1.15,()=>{E(0,0,38,38,'#ffd769',6);G(0,2,0,.72,()=>{c.beginPath();for(let q=0;q<10;q++){const b=q*PI/5-PI/2,z=q%2?14:34;c.lineTo(Math.cos(b)*z,sin(b)*z);}c.closePath();c.fillStyle='#fff6d6';c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();});});}
function pahar(x,y,r=0){G(x,y,r,1,()=>{P('M-26,-110 L26,-110 L18,-20 Q0,0 -18,-20Z','rgba(255,240,190,.9)',6);P('M0,-8 L0,50 M-26,52 L26,52',null,7);for(let i=0;i<3;i++)E(-8+i*8,-40-i*18,4,4,'#fff',0);});}
function sticla(x,y,r){G(x,y,r,1,()=>{P('M-46,170 L-46,10 Q-46,-40 -20,-70 L-20,-130 L20,-130 L20,-70 Q46,-40 46,10 L46,170Z','#2f7a4d',8);R(-46,40,92,80,0,'#fff3d0',6);R(-24,-134,48,48,6,YEL,6);});}

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.casca){const u=t,hit=1.65,b=u>hit,f=u-hit,j=b?Math.exp(-f*5)*sin(f*55)*14:0;cam(1.02+u*.015+(b?eo(prog(f,0,.25))*.22:0),540,lerp(1010,1170,b?eo(prog(f,0,.25)):0)+j,()=>{living(t,{notree:1,night:1});sofa();
      G(265,1090,0,.95,()=>{torso();head({eye:['happy','happy'],mouth:'laugh'});coif('#ff9ee0');withArm(HOOD,()=>arm(-222,340,-120,330,-70,90));hand(-110,320);pahar(-100,300,-.1);});G(815,1080,0,.95,()=>{andruBody();andruHead({eye:['open','open'],gx:-.7,mouth:'smile'});coif('#7fb2ff');withArm(BLUE,()=>arm(222,340,120,330,70,90));hand(110,320,PI);pahar(104,300,.1);});
      G(-20,0,0,[1.25,1],()=>blanket(1600));cat(540,1440+(b?-Math.abs(sin(prog(f,0,.3)*PI))*60:0),1.05,b?{t:t*5,shock:1}:{t,judge:.5});if(b){G(540,1440-Math.abs(sin(prog(f,0,.3)*PI))*60,0,1.05,spaima);G(540,1440,0,1.05,()=>{for(const a of[-1.1,-.7,.7,1.1])G(0,-90,a,1,()=>P('M0,-190 L0,-250',null,12,YEL));});flash(Math.exp(-f*7)*.75);}});
    if(!b)caption(['Revelion.',{s:'Ora 18:00.',f:YEL}],t,0,250,118);else caption([{s:'POC!',f:YEL}],t,hit,300,190);}
  else if(t<C.tr){const u=t-C.casca,k=prog(u,.25,.55),dy=lerp(-700,0,k*k),q=u>.55?Math.exp(-(u-.55)*8)*sin((u-.55)*60)*12:0;cam(1.02+u*.05,540,1010+q,()=>{campul(t);soldat(540,1260,2.1,{t,judge:u>.9?.75:.3,dy,curat:u<.9,gy:-.1});if(u>.55&&u<1)stars(540,840,prog(u,.55,1),8,260,420);film();flash(bat(t)*.18);});bare(prog(u,0,.3));
    caption(['Pisica:',{s:'„A ÎNCEPUT.”',f:YEL}],t,C.casca+.7,270,122);}
  else if(t<C.radio){const u=t-C.tr,y=lerp(1560,1330,back(prog(u,.2,.6)));cam(1.03+u*.015,540+sin(u*31)*bat(t)*8,980,()=>{campul(t);soldat(540,y,1.25,{t,judge:.5,gx:sin(u*2.6),gy:-.5,cr:sin(u*2.6)*.05});transee();molozuri(t);film(.8);flash(bat(t)*.22);});bare();
    caption(['Tranșeea',{s:'din PERNE.',f:YEL}],t,C.tr+.06,270,118);}
  else if(t<C.gren){const u=t-C.radio;cam(1.1+u*.015,540+sin(u*31)*bat(t)*8,1080,()=>{campul(t);soldat(470,1300,1.45,{t,judge:.6,gx:.7,gy:.1});transee(-90);laba(640,1500,745,1330,1.3);G(770,1240,.2,1,()=>{P('M14,-96 L14,-230',null,10);E(14,-236,13,13,'#ff3b4e',6);remote(0,0,1.15);});laba(745,1330,752,1322,1.3);for(let i=0;i<3;i++){const q=(u*1.6+i/3)%1;c.globalAlpha=1-q;P(`M${850+q*90},${1060-q*20} q36,50 0,104`,null,10,'#fff');c.globalAlpha=1;}molozuri(t+3);film(.8);flash(bat(t)*.2);});bare();
    caption(['„Cer ÎNTĂRIRI.',{s:'Și PLICULEȚE.”',f:YEL}],t,C.radio+.06,270,106);}
  else if(t<C.ani){const u=t-C.gren,h=.45,f=Math.max(0,u-h);cam(1.04+u*.02,540,1000,()=>{living(t,{notree:1,night:1});
      G(250,1060,0,.9,()=>{picioare();torso();head({eye:['happy','happy'],gx:.5,mouth:'laugh'});coif('#ff9ee0');withArm(HOOD,()=>{arm(232,350,215,120,70,40);arm(-232,350,-215,120,-70,40);});hand(215,110);hand(-215,110);});G(830,1050,0,.92,()=>{picioare('#3b3550','#2b2438');andruBody();andruHead({eye:f?['happy','happy']:['squeeze','squeeze'],mouth:f?'laugh':'wobble'});coif('#7fb2ff');sticla(-120,330,-.45);withArm(BLUE,()=>{arm(-222,350,-120,420,-60,90);arm(222,350,-70,480,60,110);});hand(-116,400);hand(-60,470);});
      if(f){const q=Math.min(1,f*.62);for(let i=0;i<12;i++){const a=-2.2+i*.06,d=(f*700+i*31)%420;E(655+Math.cos(a)*d,1210+sin(a)*d*.9+d*d*.0006,15,15,'#fff8dc',5);}
        const x=lerp(655,200,q),y=1190-sin(q*PI*.9)*420+q*120;for(let i=1;i<5;i++){c.globalAlpha=.4-i*.08;E(x+i*34,y+i*(q<.5?18:-14),20,20,'#fff',0);}c.globalAlpha=1;G(x,y,f*7,1.5,()=>{R(-20,-30,40,54,8,'#d9a86c',7);R(-28,-42,56,26,12,'#e6bd86',7);});
        const p=eo(prog(f,.1,1.7));film(.5);G(lerp(1250,430,p),1440-sin(p*PI)*190,-.38+p*.16,1.35,()=>{soldat(0,0,1,{t:t*2,shock:1,curat:0});laba(-90,60,-230,-10,1);laba(-60,130,-220,90,1);});for(let i=0;i<7;i++)P(`M${lerp(1250,430,p)+230+i%3*40},${1290+i*46} l${170+i%2*80},${18}`,null,9,'rgba(255,255,255,.75)');}});bare(prog(u,h,h+.3));
    if(f)caption(['Pisica:',{s:'„GRENADĂĂĂ!!!”',f:YEL}],t,C.gren+h,260,112);}
  else if(t<C.adapost){const u=t-C.ani;cam(1+u*.02,540,960,()=>{const g=c.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#131a4e');g.addColorStop(1,'#4a4a9c');c.fillStyle=g;c.fillRect(-400,-400,2000,2900);focuri(t,{n:9,y:480,h:420,r:210});c.fillStyle='#1b1e4a';for(const[x,w,h]of[[-100,180,300],[100,130,200],[250,160,360],[430,150,240],[600,190,330],[810,130,210],[950,240,390]])c.fillRect(x,1450-h,w,h+300);c.fillStyle='#ffe28a';for(let i=0;i<18;i++)c.fillRect(-40+i*64,1190+(i*71%230),20,28);snow(-50,0,1200,1500,t*.7);
      G(285,1120,.04,.98,()=>{torso();head({eye:['happy','happy'],mouth:'laugh'});coif('#ff9ee0');withArm(HOOD,()=>arm(-222,340,-190,110,-90,40));hand(-190,100);pahar(-190,70,-.12);});G(795,1110,-.04,.98,()=>{andruBody();andruHead({eye:['happy','happy'],mouth:'laugh'});coif('#7fb2ff');withArm(BLUE,()=>arm(222,340,190,110,90,40));hand(190,100,PI);pahar(190,70,.12);});
      soldat(540,1450,.95,{t:t*4,shock:1,gy:-.8});R(-50,1640,1200,40,10,'#c9cfe0',8);for(let i=0;i<14;i++)R(-20+i*86,1680,26,400,6,'#aab2c8',7);flash(bat(t,.5)*.14);});
    caption(['LA MULȚI',{s:'ANI!!!',f:YEL}],t,C.ani+.06,260,150);}
  else if(t<C.ian){const u=t-C.adapost,kA=back(prog(u,.1,.5)),kB=back(prog(u,1.3,1.75));cam(1.02+u*.014,540,1020,()=>{living(t,{notree:1,night:1});grade(.55);
      G(lerp(-260,270,kA),1130,.08,.95,()=>{andruBody();andruHead({eye:u>1.5?['happy','happy']:['open','open'],gx:.8,gy:.3,mouth:'smile',browUp:6});oala('#4f9fd8');});G(lerp(1350,820,kB),1150,-.08,.95,()=>{torso();head({eye:['open','open'],gx:-.8,gy:.2,mouth:'smile',browUp:8,brow:.4});oala('#ff7a6b');});
      const warm=u>1.1;if(warm){catHappy(540,1430,1.1,t);G(540,1430,0,1.1,()=>strecuratoare(0,sin(t*3)*.04));}else soldat(540,1430,1.1,{t:t*3,shock:1,gx:-.5});
      withArm(BLUE,()=>arm(lerp(-60,470,kA),1470,lerp(-100,520,kA),1580,-60,90));if(kA>.5)hand(540,1580);if(warm)hearts(540,1180,t,3);
      R(-200,690,1500,70,16,'#d99a6c',8);{let d='M-200,756 L1300,756 L1300,850';for(let i=0;i<10;i++)d+=` q-75,${70+sin(t*2+i)*6} -150,0`;P(d+'Z','#fff3e6',8);}glow(540,1400,700,.22,'255,210,140');flash(bat(t,.9)*.12);});
    caption(['Andru: „Nu te las',{s:'SINGURĂ, soldat.”',f:YEL}],t,C.adapost+.06,250,100);}
  else{const p=t>=C.poc,u=t-C.ian,f=t-C.poc,j=p?Math.exp(-f*5)*sin(f*55)*14:0;cam(1.02+Math.min(u,2.4)*.02+(p?eo(prog(f,0,.2))*.2:0),540,lerp(1010,1120,p?eo(prog(f,0,.2)):0)+j,()=>{living(t,{notree:1});sofa();
      G(250,1150,-.22,.9,()=>{torso();head({eye:['closed','closed'],mouth:'o',wild:1});coif('#ff9ee0');});G(840,1150,.22,.9,()=>{andruBody();andruHead({eye:['closed','closed'],mouth:'o'});oala('#4f9fd8',24);});G(-20,0,0,[1.25,1],()=>blanket(1560));for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;txt('z',380+q*60,1010-q*150,40+q*40,{f:'#fff'});}
      for(let i=0;i<26;i++)G((i*211)%1100,1610+(i*97)%330,i,1,()=>R(-14,-7,28,14,3,FC[i%6],4));
      const y=1400+(p?-Math.abs(sin(prog(f,0,.3)*PI))*70:0);soldat(540,y,1.3,p?{t:t*5,shock:1,dy:-Math.abs(sin(prog(f,0,.5)*PI))*120,cr:sin(prog(f,0,.5)*PI)*.4}:{t,judge:.6,gy:-.3});G(540,y,0,1.3,()=>medalie(72));
      if(p){G(540,1400,0,1.3,()=>{for(const a of[-1.1,-.75,.75,1.1])G(0,-90,a,1,()=>P('M0,-200 L0,-260',null,12,YEL));});flash(Math.exp(-f*7)*.75);}});
    if(p)caption([{s:'POC!',f:YEL}],t,C.poc,300,190);else caption(['1 ianuarie.',{s:'Am ÎNVINS.',f:YEL}],t,C.ian+.06,250,118);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]];
  const bum=(t,v=1)=>{const x=RT(t);raw.tone(x,82,.7,v,'sine',30);raw.noise(x,.6,v*.75,240,.5,90);raw.noise(x+.05,.35,v*.2,2600,.6,900);};
  const poc=t=>{const x=RT(t);raw.noise(x,.09,1.1,2400,.5,900);raw.tone(x,190,.16,.9,'sine',50);raw.noise(x+.16,.12,.25,1600,.6,700);};
  const fluier=(t,v=.16)=>{raw.tone(RT(t),700,.5,v,'sine',2300);bum(t+.5,.45);const x=RT(t)+.55;for(let i=0;i<10;i++)raw.noise(x+i*.055,.03,.22*v*5,4800,1,3000);};
  /* tobe de marș + bas amenințător */
  const mars=(t0,t1,v)=>{const e=RT(t1),B=.3;let i=0;for(let x=RT(t0)+.02;x<e-.1;x+=B,i++){if(i%4===0)raw.tone(x,70,.22,.8*v,'sine',42);raw.noise(x,.07,.42*v,1900,.7,1500);if(i%4===3){raw.noise(x+.1,.05,.26*v,1900,.7,1500);raw.noise(x+.2,.05,.3*v,1900,.7,1500);}if(i%8===0)for(const n of[[38,45,50],[36,43,51]][Math.floor(i/8)%2])raw.tone(x,mid(n),B*8,.16*v,'sawtooth');}};
  /* „Auld Lang Syne” (tradițională, domeniu public) */
  const als=(t0,t1,v,B)=>{let x=RT(t0)+.05;const e=RT(t1);for(const[n,d]of[[60,1],[65,1.5],[65,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3]]){const L=d*B;if(x+.12>e)break;raw.tone(x,mid(n+12),Math.min(L*1.6,e-x),v,'triangle');raw.tone(x,mid(n),Math.min(L*1.3,e-x),v*.7);if(d>=1)raw.tone(x,mid(n===67?48:n===74?46:53),Math.min(.6,e-x),v*.8,'triangle');x+=L;}};
  music(0,1.6,112,1.3,or);poc(1.65);for(const k of['casca','gren','adapost','ian'])noise(C[k]-.06,.2,.35,900,.8,4200);
  mars(C.casca,C.gren,1);tone(C.casca+.55,1250,.35,.4,'triangle',1180);tone(C.casca+.55,1870,.3,.22,'triangle');for(const t of[C.casca+1.4,C.tr+.5,C.tr+1.6,C.radio+.4,C.radio+1.7])bum(t,.7);fluier(C.tr+.9,.12);
  for(let i=0;i<2;i++)noise(C.radio+.1+i*2.3,.14,.35,2600,2,2400);miau(a,env,C.radio+.35,420,560,360,.4);miau(a,env,C.radio+1.3,460,640,400,.4);
  tone(C.gren,180,.42,.3,'sawtooth',420);poc(C.gren+.45);noise(C.gren+.5,1.1,.3,5200,.5,3000);tone(C.gren+.5,300,1.6,.3,'sawtooth',90);miau(a,env,C.gren+.7,620,760,300,.6);bum(C.gren+2.1,.8);
  als(C.ani,C.adapost-.1,.3,.3);for(const d of[.1,.8,1.5,2])fluier(C.ani+d,.11);
  als(C.adapost+.2,C.ian-.1,.26,.42);for(const d of[.6,1.9,2.7])bum(C.adapost+d,.18);{const x=RT(C.adapost+1.2),e=RT(C.ian);for(let q=x;q<e-.1;q+=.09)raw.tone(q,58,.07,.22,'triangle',46);}
  {let x=RT(C.ian)+.1;for(const[n,d]of[[67,.2],[67,.2],[72,.45],[67,.22],[72,.22],[76,.95]]){raw.tone(x,mid(n),d*1.3,.26,'sawtooth');raw.tone(x,mid(n+12),d*1.3,.2,'triangle');x+=d;}}
  poc(C.poc);};
