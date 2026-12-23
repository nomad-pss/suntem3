/* Episodul de deschidere: „Suntem 3”, generic în stilul serialelor din anii '80 (fiecare se întoarce spre cameră).
   Melodia e inventată. Folosește ep2, ep3, andru, ep8, ep13 (nor), ep14 (mitza, labuta, sacosa). */
DUR=25.6;
CUT={andra:3,andru:6.4,pis:9.8,pis2:11.8,pis3:14,lampa:16.6,poza:19,dubla:21.4,nu:23.4};
const AUR='#ffcf4a';
/* ---------- DECOR ---------- */
function cer(a,b,d='#fff1c2'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.62,b);g.addColorStop(1,d);c.fillStyle=g;c.fillRect(-600,-400,W+1200,H+800);}
function raze(x,y,t,col='rgba(255,255,255,.13)'){c.fillStyle=col;for(let i=0;i<14;i++){const a=i*PI/7+t*.12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*2400,y+sin(a)*2400);c.lineTo(x+Math.cos(a+.2)*2400,y+sin(a+.2)*2400);c.fill();}}
function blocuri(y,t,v,col,gm='#ffd769',s=1){for(let i=0;i<14;i++){const L=14*170*s,x=((i*170*s-t*v)%L+L)%L-260,h=(230+(i*137)%260)*s;R(x,y-h,150*s,h+20,0,col,5);c.fillStyle=gm;for(let q=0;q<9;q++)if((i*5+q*3)%4)c.fillRect(x+(20+(q%3)*42)*s,y-h+(26+Math.floor(q/3)*62)*s,26*s,34*s);}}
function banda(x,y,w,h,f){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore();c.lineWidth=14;c.strokeStyle=INK;c.strokeRect(x-20,y,w+40,h);c.fillStyle=AUR;c.fillRect(x-20,y-6,w+40,12);c.fillRect(x-20,y+h-6,w+40,12);}
function masina(x,y,s,t){G(x,y+sin(t*14)*3,0,s,()=>{
  P('M-190,-90 L-130,-230 L170,-230 L240,-90Z','#bfe3f5',9);c.save();c.clip(new Path2D('M-190,-90 L-130,-230 L170,-230 L240,-90Z'));G(-60,-104,0,.42,()=>head({eye:['happy','happy'],mouth:'laugh'}));G(100,-104,0,.42,()=>andruHead({eye:['open','open'],gx:.6,mouth:'smile'}));c.restore();P('M20,-230 L24,-90',null,12);
  P('M-330,-90 L330,-90 Q360,-80 356,20 L-350,20 Q-356,-80 -330,-90Z','#e8473f',9);P('M-346,-30 L352,-30',null,7,'#fff');E(338,-54,18,22,YEL,6);for(const q of[-210,210]){E(q,24,66,66,'#2b2438',9);E(q,24,28,28,'#cfd6e4',6);P(`M${q-Math.cos(t*16)*24},${24-sin(t*16)*24} l${Math.cos(t*16)*48},${sin(t*16)*48}`,null,6);}
  mitza(20,-330,.62,{t:t*2,judge:.8,gx:.6});});}
function titlu(s,x,y,k){G(x,y,-.03,k,()=>{for(let i=9;i>0;i--)txt(s,i*2.2,i*3,250,{f:'#8c2c3c',ol:26,st:INK});txt(s,0,0,250,{f:AUR,ol:26});c.save();c.beginPath();c.rect(-600,-140,1200,132);c.clip();txt(s,0,0,250,{f:'#fff1b8',ol:0});c.restore();});}
/* ---------- ÎNTOARCEREA ---------- */
function ceafaAndra(t){G(20,-228,sin(t*6)*.06,1,()=>{E(0,0,80,66,HAIR);P('M-45,-10 Q0,-50 48,-6 M-30,22 Q10,-8 50,24',null,5);});E(-146,28,24,32,SKIN,6);E(146,28,24,32,SKIN,6);P('M-165,-30 C-190,-215 190,-215 165,-30 C174,70 160,140 120,166 Q0,200 -120,166 C-160,140 -174,70 -165,-30Z',HAIR);P('M-90,-110 Q-110,20 -70,150 M0,-130 Q-6,20 0,168 M90,-110 Q110,20 70,150',null,5,'#4a2823');}
function ceafaAndru(){E(-146,28,24,32,'#f6cda9',6);E(146,28,24,32,'#f6cda9',6);P('M-154,10 C-182,-150 -116,-216 -26,-204 C10,-250 120,-236 148,-170 C182,-130 168,-50 154,10 C150,90 110,150 60,160 L-60,160 C-110,150 -150,90 -154,10Z',AH);P('M-90,-120 Q-100,20 -60,140 M10,-150 Q0,10 6,150 M90,-120 Q104,20 64,140',null,6,'#5d4b68');}
function spatePisica(t){const w=sin(t*3)*46;P('M-90,-20 C-165,60 -170,190 -110,200 L110,200 C170,190 165,60 90,-20Z','#9b9eb6');P('M-122,-120 L-112,-216 L-40,-174Z','#9b9eb6');P('M122,-120 L112,-216 L40,-174Z','#9b9eb6');E(0,-88,142,112,'#9b9eb6');P('M-40,-190 L-30,-120 M0,-196 L0,-110 M40,-190 L30,-120 M-120,60 L-60,74 M120,60 L60,74 M-134,120 L-70,126 M134,120 L70,126',null,9,'#6c6f8a');
  for(const[W2,k]of[[50,INK],[36,'#8b8ea6']]){c.lineWidth=W2;c.lineCap='round';c.strokeStyle=k;c.beginPath();c.moveTo(0,170);c.bezierCurveTo(30+w,120,-60+w,40,20+w*1.6,-30);c.stroke();}}
/* k: 0 = cu spatele, 1 = cu fața */
function rasuceste(k,spate,fata){G(sin(k*PI)*-26,sin(k*PI)*-12,sin(k*PI)*-.07,1,()=>{if(k>=.985)return fata();spate();if(k<.2)return;const q=sin((k-.2)/.8*PI/2);
  c.save();c.beginPath();c.ellipse(0,-14,166,186,0,0,7);c.clip();G(lerp(-300,0,q),0,0,[lerp(.55,1,q),1],fata);c.restore();c.beginPath();c.ellipse(0,-14,166,186,0,-.25,PI+.25);c.lineWidth=6;c.strokeStyle=INK;c.stroke();});}
function suvite(t,col,n=4,k=1){for(let i=0;i<n;i++){const y=-150+i*46,w=sin(t*9+i*1.4)*22;P(`M130,${y} q${60*k},${-30+w} ${120*k},${-6+w} q${40*k},${14} ${90*k},${-16-w}`,null,13,INK);P(`M130,${y} q${60*k},${-30+w} ${120*k},${-6+w} q${40*k},${14} ${90*k},${-16-w}`,null,7,col);}}
function vant(t,n=8){for(let i=0;i<n;i++){const x=((i*331+t*1500)%1800)-400,y=560+(i*211)%900;P(`M${x},${y} q70,-22 150,0`,null,6,'rgba(255,255,255,.6)');}}
function sclipire(x,y,k,s=1){if(k<=0||k>=1)return;G(x,y,k*1.6,sin(k*PI)*s,()=>P('M0,-90 Q8,-8 90,0 Q8,8 0,90 Q-8,8 -90,0 Q-8,-8 0,-90Z','#fff',6));}
const urca=(u,a)=>lerp(620,0,eo(prog(u,a,a+.4)));

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.andra){const u=t,k=back(prog(u,.55,.95)),i=q=>eo(prog(u,q,q+.45));
    G(lerp(-1100,0,i(0)),0,0,1,()=>banda(0,-10,W,660,()=>{cer('#2f7f86','#ffb35c');E(780,470,110,110,'#fff3b8',0);blocuri(660,t,150,'#3b4a7a');}));
    G(lerp(1100,0,i(.12)),0,0,1,()=>banda(0,650,W,620,()=>{G(0,250,0,1,()=>cer('#7fc4ee','#d9f0ff'));for(let q=0;q<5;q++)E(((q*360-t*70)%1800+1800)%1800-300,1130,330,150,q%2?'#5fae5c':'#7cc66a',6);c.fillStyle='#5b5f73';c.fillRect(0,1120,W,160);for(let q=0;q<8;q++){c.fillStyle='#fff';c.fillRect(((q*220-t*1300)%1760+1760)%1760-300,1206,120,14);}masina(530+sin(t*1.5)*40,1130,.88,t);}));
    G(lerp(-1100,0,i(.24)),0,0,1,()=>banda(0,1270,W,670,()=>{G(0,700,0,1,()=>cer('#ff8f4d','#ffd769'));raze(540,1960,t);for(let r=0;r<3;r++)for(let q=0;q<8;q++){const x=((q*200+r*100-t*(180+r*90))%1600+1600)%1600-220,y=1500+r*170,s=.6+r*.22;P(`M${x},${y} l0,${260*s}`,null,16*s,'#2f8f5b');for(let a=0;a<10;a++)E(x+Math.cos(a*PI/5)*56*s,y+sin(a*PI/5)*56*s,26*s,16*s,YEL,5,a*PI/5);E(x,y,36*s,36*s,'#8a5237',6);}}));
    if(k>.02)titlu('SUNTEM 3',535,430,k*(.73+u*.012));caption(['Doi oameni. O PISICĂ.'],t,.95,1370,80);}
  else if(t<C.andru){const u=t-C.andra,k=eio(prog(u,.45,.95)),f=u>1.55;cam(1+u*.015,540,960,()=>{cer('#e0568f','#ffb35c');raze(540,900,t);blocuri(1500,t,60,'rgba(120,50,90,.55)','rgba(255,225,150,.7)',1.2);
      G(540,1010,0,1.42,()=>{torso();if(k<.5)P('M-165,235 C-185,110 185,110 165,235 Q0,330 -165,235Z',HOODD);rasuceste(k,()=>ceafaAndra(t),()=>head({eye:f?['open','open']:['open','open'],gx:k<1?-1:f?.9:0,gy:f?.5:0,mouth:f?'wow':'smile',browUp:f?14:4,bun:sin(t*6)*.08}));if(k>=1)suvite(t,HAIR,4);});vant(t);sclipire(610,1200,prog(u,.95,1.4),1);});
      G(0,urca(u,1.5),0,1,()=>banda(0,1390,W,560,()=>{c.fillStyle='#fbd3dc';c.fillRect(0,1380,W,600);for(let i=0;i<4;i++){const x=((i*430-u*700)%1720+1720)%1720-400;R(x,1420,360,110,14,i%2?'#2f8f5b':RED,8);txt(i%2?'CADOURI':'REDUCERI',x+180,1478,52,{ol:0});gift(x+70,1700,110,130,'#7fb2ff','#fff');}
        const b=Math.abs(sin(u*11))*-24;G(550,1600+b,.04,.5,()=>{torso();withArm(HOOD,()=>{arm(-232,350,-330,470,-30,20);arm(232,350,330,470,30,20);});for(const d of[-1,1]){sacosa(d*330,520,1,d>0?'#ffd769':'#8fd19e',sin(u*11)*.15);sacosa(d*420,480,.9,d>0?RED:'#7fb2ff',sin(u*11+1)*.2);}head({eye:['happy','happy'],mouth:'laugh',wild:1});});}));
    caption(f?['ANDRA',{s:'„Iau doar PÂINE.”',f:YEL}]:['ANDRA'],t,C.andra+.05,250,f?108:120);}
  else if(t<C.pis){const u=t-C.andru,k=eio(prog(u,.45,.95)),f=u>1.55;cam(1+u*.015,540,960,()=>{cer('#1f3f7a','#5fa8d8','#ffe0a0');raze(540,900,t);blocuri(1500,-t,60,'rgba(30,40,90,.6)','rgba(255,225,150,.7)',1.2);
      G(540,1010,0,1.42,()=>{andruBody();if(k<.5)P('M-165,235 C-185,110 185,110 165,235 Q0,330 -165,235Z',BLUED);rasuceste(k,ceafaAndru,()=>andruHead({eye:['open',k>=1&&u>1&&u<1.4?'happy':'open'],gx:k<1?-1:0,mouth:'proud',browUp:f?0:6,brow:f?.3:0}));if(k>=1)suvite(t,AH,3,.7);});vant(t+2);sclipire(600,1190,prog(u,.95,1.4),1);});
      G(0,urca(u,1.5),0,1,()=>banda(0,1390,W,560,()=>{c.fillStyle='#ff8f4d';c.fillRect(0,1380,W,600);G(0,0,0,1,()=>raze(540,1660,t*6,'rgba(255,227,107,.55)'));const s=sin(u*60)*7;for(const d of[-1,1])nor(540+d*330,1610,(u*1.6+(d>0?.5:0))%1,'#fff',.9);G(540+s,1690,0,.82,()=>{torso(BLUE,BLUED);andruHead({skin:'#ff7a5c',lid:'#e0563c',eye:['tiny','tiny'],mouth:'det',brow:1.5});});G(860,1730,.5+sin(u*20)*.1,1.1,()=>{E(0,-70,36,50,'#dfe4ee',8);P('M0,-20 L0,120',null,24,INK);P('M0,-20 L0,120',null,12,'#dfe4ee');});}));
    caption(f?['ANDRU',{s:'Calm. De OBICEI.',f:YEL}]:['ANDRU'],t,C.andru+.05,250,f?108:120);}
  else if(t<C.lampa){const u=t-C.pis,a=t<C.pis2,z=t<C.pis3,v=t-C.pis3,k=z?0:eio(prog(v,.15,1));cam(a?1+u*.01:z?1.06+(t-C.pis2)*.02:1.16+v*.03,540,1060,()=>{cer('#3b2a6e','#b06ab0','#ffd9a0');raze(540,1000,t);blocuri(1560,t,50,'rgba(50,30,90,.6)','rgba(255,225,150,.7)',1.2);
      c.fillStyle='#4a3a7a';c.fillRect(-400,1560,W+800,900);P('M-400,1560 L1500,1560',null,10,AUR);E(540,1620,420,60,'rgba(27,18,48,.4)',0);
      G(540,1250,0,1.75,()=>{if(k<=0||k<.5)spatePisica(t);if(k>=.5)mitza(0,0,1,{t:t*.7,judge:.85,gy:-.1});else if(k>0)G(0,-88,0,[Math.max(.2,Math.cos(k*PI)),1],()=>{});});
      vant(t+4,a?8:5);if(!z)sclipire(700,1010,prog(v,1.1,1.5),.8);});
    if(z&&!a){const w=back(prog(t,C.pis2+.05,C.pis2+.3));G(300,1560,0,w,()=>{withArm(BLUE,()=>arm(-420,300,0,60,0,0));hand(10,50,-.4);});}
    caption(a?['și PISICA.']:z?['Andru: „Pis-pis?',{s:'La CAMERĂ!”',f:YEL}]:['Se întoarce',{s:'când vrea EA.',f:YEL}],t,a?C.pis+.05:z?C.pis2+.05:C.pis3+.1,250,a?140:112);}
  else if(t<C.poza){const u=t-C.lampa,k=eio(prog(u,.4,.95));cam(1+u*.02,540,1000,()=>{cer('#1d6a5c','#8fd19e','#fff1c2');raze(540,1080,t);G(540,1250,sin(u*3)*.04,3.1,()=>{mushroom(0,0,1);if(k<1){const S=new Path2D('M-31,-22 L31,-22 L42,46 L-42,46Z');c.fillStyle='#fff3d0';c.fill(S);c.save();c.clip(S);const d=lerp(-95,0,sin(k*PI/2));E(d-12,0,5,7,INK,0);E(d+14,0,5,7,INK,0);P(`M${d-8},16 q9,9 18,0`,null,5);c.restore();}});vant(t);sclipire(700,1180,prog(u,.95,1.45),1.1);});
    caption(['Invitată specială:',{s:'LAMPA.',f:YEL}],t,C.lampa+.05,270,118);}
  else{const p=t<C.dubla,z=t<C.nu,u=t-C.poza,v=t-C.nu,ti=z?0:eo(prog(v,.55,.8))*.22;
    G(540,960,ti,z?1:1+ti*.6,()=>{c.translate(-540,-960);cam(p?1.02+u*.02:.96,540,1000,()=>{cer('#c2456b','#ffb35c');E(540,900,330,330,'#fff3b8',0);raze(540,900,t);blocuri(1500,t,p?40:0,'rgba(110,40,90,.65)','rgba(255,225,150,.75)',1.25);c.fillStyle='#8a4a5e';c.fillRect(-600,1500,2400,900);P('M-600,1500 L1700,1500',null,10,AUR);
      const L=p?{eye:['open','open'],mouth:'smile'}:{eye:['open','open'],gx:.5,gy:.7,mouth:'laugh',browUp:10},M=p?{eye:['open','open'],mouth:'proud'}:{eye:['half','half'],gx:-.5,gy:.6,mouth:'flat'};
      G(300,1090,p?-.03:0,.92,()=>{picioare('#4a5a9a','#6b3f33');torso();if(p)suvite(t,HAIR,3);head(L);if(p)crossed2(HOOD);else withArm(HOOD,()=>{arm(-232,350,-250,560,-40,20);arm(232,350,300,170,70,40);});if(!p)hand(306,150);else 0;});
      G(780,1050,p?.03:0,.94,()=>{picioare('#3b3550','#2b2438');andruBody();if(p)suvite(t,AH,3,.7);andruHead(M);if(p)crossed2(BLUE);else withArm(BLUE,()=>{arm(-232,350,-240,560,-40,20);arm(232,350,240,560,40,20);});});
      mitza(540,1640,1.15,{t,judge:p?.8:1,gx:0,gy:z?-.1:0,zen:p&&u>1.2&&u<1.5});if(!z)labuta(655,1740,lerp(700,800,eo(prog(v,.3,.55))),lerp(1700,1330,eo(prog(v,.3,.55))),1.5);if(p)vant(t);});});
    if(p){const k=back(prog(u,.3,.7));if(k>.02)titlu('SUNTEM 3',535,390,k*.75);}
    if(!z&&v>.55&&v<1)stars(720,1000,prog(v,.55,1),9,120,420);
    if(!p)caption(z?['Andra: „Încă o dublă!',{s:'A clipit PISICA.”',f:YEL}]:['Pisica:',{s:'„NU.”',f:YEL}],t,z?C.dubla+.05:C.nu+.05,250,z?92:150);
    if(!z&&v>1.75){c.fillStyle='#160d20';c.fillRect(0,0,W,H);const k=1-prog(v,1.75,2.1);c.fillStyle='#fff';c.fillRect(540-540*k,955,1080*k,10);}}
};
function crossed2(col){withArm(col,()=>{arm(-232,350,120,500,-90,130);arm(232,350,-120,470,90,130);});hand(-128,462,.2);hand(130,512,PI-.2);}
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT;
  /* fanfară de serial anii '80: bas galopant, tobe, alămuri. Melodie și armonie inventate. */
  const AC=[[50,57,62,66],[55,59,62,67],[57,61,64,69],[50,57,62,66],[47,54,59,62],[52,55,59,64],[55,59,62,67],[57,61,64,69]],
   ME=[[69,1.5],[66,.5],[74,1],[73,.5],[74,.5],[71,1.5],[67,.5],[71,2],[73,1],[76,1],[74,.5],[73,.5],[69,1],[74,3],[0,1],[78,1.5],[76,.5],[74,1],[71,1],[76,1.5],[74,.5],[71,2],[79,1],[78,.5],[76,.5],[74,1],[71,1],[73,1.5],[76,.5],[81,2]],B=60/126;
  const alama=(x,n,d,v)=>{const f=a.createBiquadFilter(),g=a.createGain(),o=a.createOscillator(),o2=a.createOscillator(),D=env(x,v,.03,d);f.type='lowpass';f.frequency.setValueAtTime(700,x);f.frequency.linearRampToValueAtTime(2600,x+.08);f.frequency.linearRampToValueAtTime(1300,x+d);for(const[q,z]of[[o,1],[o2,1.006]]){q.type='sawtooth';q.frequency.value=mid(n)*z;q.connect(f);q.start(x);q.stop(x+d+.1);}f.connect(D);};
  const tema=(t0,t1,v,de=0)=>{const s=RT(t0)+.02,e=RT(t1)-.05;let x=s,b=0;for(let i=0;x<e;i++,x=s+i*B/2){const q=AC[(Math.floor(i/8)+de)%8];raw.tone(x,mid(q[0]-12),.15,.34*v,'sawtooth');if(i%2===0)raw.tone(x+B/4,mid(q[0]-12),.1,.2*v,'sawtooth');if(i%4===0)raw.tone(x,120,.16,.7*v,'sine',45);if(i%4===2){raw.noise(x,.14,.5*v,1800,.6);}raw.noise(x,.03,.13*v,8000,1);if(i%8===0)for(const n of q.slice(1))raw.tone(x,mid(n+12),Math.min(B*3.6,e-x),.05*v,'sawtooth');}
    x=s;let k=de*4;/* sari peste notele deja cântate */let j=0;while(k>0&&j<ME.length){k-=ME[j][1];j++;}for(;x<e-.12;j++){const[n,d]=ME[j%ME.length],L=Math.min(d*B*1.05,e-x);if(n){alama(x,n,L,.24*v);alama(x,n-12,L,.13*v);}x+=d*B;}};
  tema(0,C.pis+1.9,1);
  /* pisica nu se întoarce: muzica se oprește, rămâne vântul și un greiere */
  tone(C.pis2,300,.5,.35,'sawtooth',80);noise(C.pis2,2.1,.12,500,.6,700);{const e=RT(C.pis3);for(let x=RT(C.pis2)+.7;x<e-.1;x+=.55)for(let i=0;i<3;i++)raw.tone(x+i*.06,4200,.04,.13);}
  miau(a,env,C.pis3+1,430,520,300,.45);tone(C.pis3+.15,140,.8,.3,'sawtooth',300);tema(C.pis3+.95,C.lampa-.02,.75,4);
  tema(C.lampa,C.dubla,1,4);for(const x of[C.andra,C.andru])noise(x+.45,.4,.5,700,.8,3400);for(const x of[C.andra+.95,C.andru+.95,C.lampa+.95,C.pis3+1.1])[88,93,97].forEach((n,i)=>tone(x+i*.05,mid(n),.4,.13));
  noise(C.andra+1.5,.3,.4,900,.8,3000);noise(C.andru+1.5,.3,.4,900,.8,3000);noise(C.andru+1.9,1.2,.35,3500,.6,2500);
  tone(C.dubla,360,.5,.35,'sawtooth',70);noise(C.dubla,.3,.4,1500,.7,300);noise(C.dubla+.3,1.6,.1,500,.6,450);for(let i=0;i<3;i++)tone(C.dubla+.5+i*.45,660,.05,.13);
  miau(a,env,C.nu+.1,360,330,240,.5);tone(C.nu+.55,170,.3,1,'sine',45);noise(C.nu+.55,.3,.9,1400,.5,300);noise(C.nu+.8,.5,.3,4000,.5,2500);tone(C.nu+1.75,1600,.3,.25,'sine',60);};
