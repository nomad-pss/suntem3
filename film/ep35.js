/* Episodul 35: Ce zi e azi? (toți trei și tot blocul; zilele dintre Crăciun și Revelion).
   Marți, 29 decembrie 2026: tot blocul sărbătorește Revelionul cu două zile mai devreme. Revelionul e joi, 31.
   Folosește ep2, ep3, andru, ep10 (cozonacul), viu, ep26 (basmaua). */
DUR=30.4;
CUT={da:2.4,barba:4.4,coz:7,pis:9.6,geam:12.2,bloc:14.4,num:17,ani:19.4,tel:22,lin:24.4,fin:27.2};
REPLICI=[['andra',.4,.8],['andru',CUT.da+.25,.4],['andru',CUT.barba+.3,1],['andra',CUT.coz+.3,1],['andra',CUT.geam+.3,.9],['vecina',CUT.bloc+.4,1],['andra',CUT.lin+.3,1]];
/* ---------- RECUZITĂ ---------- */
const canapea35=t=>{living(t,{notree:1,night:1});sofa();};
const patura35=(x,y,col)=>{P(`M${x-250},${y} Q${x},${y-70} ${x+250},${y} L${x+270},2100 L${x-270},2100Z`,col,9);for(let i=-1;i<2;i++)P(`M${x+i*130},${y+20} L${x+i*136},2050`,null,6,'rgba(255,255,255,.35)');};
function barba35(k){const L=k*430;P(`M-108,20 Q-128,${120+L*.5} -60,${130+L*.86} Q-20,${120+L*.8} 0,${160+L} Q24,${120+L*.8} 64,${130+L*.84} Q128,${120+L*.5} 108,20 Q60,64 34,40 Q0,22 -34,40 Q-60,64 -108,20Z`,'#4a3a48',9);for(const x of[-50,0,50])P(`M${x},${100} Q${x+14},${120+L*.3} ${x*.8},${110+L*.66}`,null,5,'#7a6676');P('M-22,66 Q0,76 22,66',null,8);}
function felie35(x,y,s,r=0){G(x,y,r,s,()=>{P('M-90,60 Q-120,-40 -60,-76 Q0,-104 60,-76 Q120,-40 90,60Z','#f5d9a0',10,'#8a4a1c');P('M-46,20 Q-60,-44 0,-46 Q56,-40 40,8 Q20,40 -8,16 Q-14,-10 10,-10',null,10,'#6b3a1c');});}
const ceas35=(x,y,s,t)=>G(x,y,0,s,()=>{E(0,0,130,130,'#fff',12);for(let i=0;i<12;i++)G(0,0,i*PI/6,1,()=>R(-4,-112,8,i%3?14:24,3,INK,0));P('M0,0 L0,64',null,14);P('M0,0 L0,-92',null,9);E(0,0,10,10,RED,0);});
function artif35(x,y,q,col){if(q<0||q>1)return;c.save();c.globalAlpha=1-q*q;for(let i=0;i<14;i++){const a=i*PI/7,r=eo(q)*210;P(`M${x+Math.cos(a)*r*.6},${y+sin(a)*r*.6+q*q*50} L${x+Math.cos(a)*r},${y+sin(a)*r+q*q*70}`,null,11,col);}c.restore();}
const VEC35=[[1,0,0],[4,1,0],[0,2,0],[5,0,1],[-1,1,1],[3,2,1],[2,0,2],[1,1,2],[4,2,2]];
/* blocul: 9 ferestre, a noastră în mijloc; f(i) spune ce față face fiecare */
function bloc35(t,f,o={}){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e1540');g.addColorStop(1,'#2a3a78');c.fillStyle=g;c.fillRect(-500,-500,2100,3100);if(o.sky)o.sky();R(-40,520,1160,1700,8,'#7d87ad',11);R(-70,490,1220,56,8,'#e8eef6',9);
  VEC35.forEach(([p,q,r],i)=>{const x=170+q*370,y=780+r*420;R(x-150,y-170,300,340,10,'#ffe2a0',11,'#e8eef6');c.save();c.beginPath();c.rect(x-144,y-164,288,328);c.clip();const v=f(i,p),j=v.sar?Math.abs(sin(t*9+i))*22:0;
    if(p<0){G(x-66,y+52-j,0,.46,()=>{torso();head(v);if(v.coif)G(0,-22,0,.9,()=>coif35('#ff8a94'));});G(x+72,y+52-j,0,.46,()=>{andruBody();andruHead(v);if(v.coif)G(0,24,0,.9,()=>coif35('#8fd19e'));});}
    else G(x,y+62-j,0,.56,()=>{person(p,0,0,1,{brow:0,...v});if(p===5)basma26();if(v.coif)G(0,p%2?0:44,0,.86,()=>coif35(['#ffd769','#5ab0ff','#ff8a94'][i%3]));});
    c.restore();R(x-164,y+162,328,24,6,'#e8eef6',8);});}
const coif35=col=>{P('M-78,-196 L0,-400 L78,-196Z',col,10);for(const[a,b]of[[-24,-240],[24,-262],[0,-318]])E(a,b,13,13,'#fff',0);E(0,-404,24,24,'#fff',8);};
const confetti35=t=>{for(let i=0;i<60;i++){const q=(t*.3+i*.137)%1;G((i*211)%1100,-40+q*2000,t*3+i,1,()=>R(-11,-7,22,14,3,['#ff5d6c','#8fd19e','#5ab0ff',YEL][i%4],0));}};

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT;
  if(t<C.barba){const u=t,o=t>C.da;shotCam(u,540,1080,1.02,()=>{canapea35(t);G(290,1130,0,.9,()=>{torso();head({eye:o?['half','half']:['half','open'],gx:.6,mouth:o?'flat':'smile'});});G(780,1130,0,.9,()=>{andruBody();andruHead({eye:['half','half'],gx:o?-.5:0,mouth:'flat'});});patura35(290,1480,'#8d6bb3');patura35(780,1480,'#5a7fb8');cat(540,1500,.8,{t,judge:1});});caption(o?['Andru:',{s:'„...DA.”',f:YEL}]:['Andra: „Ce zi',{s:'e AZI?”',f:YEL}],t,o?C.da+.06:0,240,o?140:124);}
  else if(t<C.coz){const u=t-C.barba,k=back(prog(u,.15,.6));shotCam(u,540,1080,1.02,()=>{canapea35(t);G(470,1050,0,1.15,()=>{andruBody();andruHead({eye:['half','half'],gx:.5,gy:.6,mouth:'flat',glasses:1});G(0,52,0,.92,()=>barba35(k));});
      G(860,1080,0,1,()=>{R(-54,0,108,640,10,'#ffd769',10);['Lu','Ma','Mi','Jo','Vi','Sâ'].forEach((z,i)=>{P(`M-54,${60+i*100} L-14,${60+i*100}`,null,8);txt(z,16,76+i*100,44,{ol:0,f:INK});});});});caption(['După BARBĂ:',{s:'SÂMBĂTĂ.',f:YEL}],t,C.barba+.06,240,124);}
  else if(t<C.pis){const u=t-C.coz;shotCam(u,540,1080,1.02,()=>{living(t,{notree:1,night:1});G(540,1090,0,1.05,()=>{torso();head({eye:['open','open'],gy:.7,mouth:'proud',brow:.4});});table(1520);E(400,1516,290,34,'#fff',9);felie35(330,1452,.85,-.05);for(let i=0;i<9;i++)E(430+i*24,1504-(i%3)*8,8,6,'#c98f3a',4);G(820,1400,.04,back(prog(u,.35,.6)),()=>{R(-160,-130,320,240,16,'#fffdf2',10);txt('10 felii',0,-62,44,{ol:0,f:INK});txt('− 3 pe zi',0,0,44,{ol:0,f:INK});txt('a rămas 1',0,74,52,{ol:0,f:RED});});});caption(['După COZONAC:',{s:'LUNI.',f:YEL}],t,C.coz+.06,240,112);}
  else if(t<C.geam){const u=t-C.pis;shotCam(u,540,1100,1.03,()=>{living(t,{notree:1,night:1});ceas35(800,860,1.15,t);cat(430,1440,1.5,{t,judge:1,gx:.6,gy:.1});P('M700,1690 L960,1690 L924,1790 L736,1790Z','#ff8a94',10);txt('GOL',830,1744,50,{ol:0});});caption(['Pisica știe doar',{s:'ORA MESEI.',f:YEL}],t,C.pis+.06,240,104);}
  else if(t<C.bloc){const u=t-C.geam,q=1-eio(prog(u,.9,2));cam(1.02+.53*q,540,1200-200*q,()=>{bloc35(t,(i,p)=>p<0?{eye:['open','open'],mouth:u<1.4?'o':'flat',browUp:10}:{eye:['half','half'],mouth:'flat'});});caption(['„Vecini,',{s:'ce zi E?”',f:YEL}],t,C.geam+.06,240,132);}
  else if(t<C.num){const u=t-C.bloc,k=eio(prog(u,.05,.4));cam(1.02+.53*k,lerp(540,300,k),1200-200*k,()=>{bloc35(t,(i,p)=>p===5?{eye:['open','open'],mouth:'smile'}:{eye:['open','open'],gx:i%3?-.8:.8,mouth:'flat',browUp:10});});caption(['Vecina: „O fi',{s:'REVELIONUL?”',f:YEL}],t,C.bloc+.06,240,112);}
  else if(t<C.ani){const u=t-C.num,n=Math.min(2,Math.floor(u/.8)),q=u/.8-n;cam(1.02,540,1200,()=>bloc35(t,(i,p)=>({eye:['open','open'],mouth:'o',browUp:12,coif:u>.12*(i%5)})));caption([{s:['3...','2...','1...'][n],f:YEL}],t,C.num+n*.8+.02,250,180);}
  else if(t<C.tel){const u=t-C.ani;cam(1.02+.015*sin(u*8),540,1200,()=>{bloc35(t,()=>({eye:['happy','happy'],mouth:'laugh',browUp:14,coif:1,sar:1}),{sky:()=>{for(let i=0;i<9;i++)artif35([170,900,540,330,760,120,960,480,640][i],[330,280,420,240,400,440,420,300,250][i],(u-i*.3)/.95,['#ff5d6c',YEL,'#7fd0ff','#8fd19e','#ff9ae0'][i%5]);}});confetti35(t);});caption([{s:'LA MULȚI ANI!',f:YEL}],t,C.ani+.04,270,122);}
  else if(t<C.lin){const u=t-C.tel;cam(1.02+.05*u/2.4,540,1100,()=>{canapea35(t);G(540,1200,.02,back(prog(u,.03,.25)),()=>{R(-270,-500,540,1040,70,'#241a33',14);R(-236,-456,472,952,44,'#16255c',0);txt('MARȚI',0,-150,104,{ol:0});txt('29',0,70,250,{ol:0,f:YEL});txt('decembrie',0,190,66,{ol:0});R(-190,280,380,110,24,'#fff',0);txt('Încarcă: 1%',0,352,50,{ol:0,f:RED});});hand(262,1380,.3);});caption(['Telefonul:',{s:'„E MARȚI.”',f:YEL}],t,C.tel+.06,240,128);}
  else if(t<C.fin){const u=t-C.lin;const q=eio(prog(u,.9,2.4));cam(1.02+.53*q,540,1200-200*q,()=>{bloc35(t,(i,p)=>p<0?{eye:['tiny','tiny'],mouth:'wobble',coif:1,browUp:16}:{eye:['happy','happy'],mouth:'laugh',coif:1,sar:1});});caption(['Andra: „Nu le',{s:'spune NIMIC.”',f:YEL}],t,C.lin+.06,240,112);}
  else{const u=t-C.fin;shotCam(u,540,1100,1.03,()=>{canapea35(t);G(540,1400,0,1.6,()=>{cat(0,0,1,{t,judge:1,gx:0,gy:0});G(0,20,0,.8,()=>coif35('#ff8a94'));});for(let i=0;i<26;i++){const x=(i*173)%1080,y=1330+(i*97)%560;if(x>210&&x<870&&y<1660)continue;G(x,y,i,1,()=>R(-11,-7,22,14,3,['#ff5d6c','#8fd19e','#5ab0ff',YEL][i%4],0));}});caption(['Joi o luăm',{s:'DE LA CAPĂT.',f:YEL}],t,C.fin+.06,240,116);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],lin=[[60,64,67,71],[57,60,64,67]],jos=x=>[67,63,60].forEach((n,i)=>tone(x+i*.15,mid(n),.35,.26,'triangle')),poc=(x,v=.4)=>{noise(x,.06,v,1500,1.2,700);tone(x,240,.1,v*.5,'triangle',150);};
  music(.1,C.barba-.05,66,1.3,lin);tone(C.da+.3,150,.18,.2,'triangle',120);
  tone(C.barba+.15,200,.5,.26,'triangle',620);music(C.barba+.6,C.coz-.05,100,1.2,or);
  poc(C.coz+.4);music(C.coz+.1,C.pis-.05,104,1.2,or);
  for(let i=0;i<5;i++)noise(C.pis+.15+i*.48,.035,.4,3600,4,3000);tone(C.pis+.05,988,.6,.18,'triangle');tone(C.pis+1.2,196,.5,.24,'triangle',180);music(C.pis+.2,C.geam-.05,72,.8,lin);
  noise(C.geam+.02,.3,.3,700,.8,1600);music(C.geam+.4,C.bloc-.05,92,1.1,or);music(C.bloc+.05,C.num-.05,112,1.3,or);
  for(let i=0;i<3;i++){tone(C.num+i*.8+.02,mid(60+i*2),.35,.34,'triangle');for(let k=0;k<6;k++)noise(C.num+i*.8+k*.13,.05,.12+.04*i,300,1,260);}
  [72,76,79,84].forEach((n,i)=>tone(C.ani+.02+i*.05,mid(n),.7,.15,'triangle'));music(C.ani+.1,C.tel-.08,150,1.5,or);for(let i=0;i<8;i++){noise(C.ani+.05+i*.3,.3,.24,900,.7,240);noise(C.ani+.16+i*.3,.18,.1,5200,2,3000);}
  tone(C.tel+.02,880,.12,.24,'triangle');tone(C.tel+.16,1174,.25,.24,'triangle');jos(C.tel+.9);
  music(C.lin,C.lin+1,150,.6,or);tone(C.lin+1.1,110,1.4,.26,'triangle',84);for(let i=0;i<3;i++)tone(C.lin+1.2+i*.45,62,.14,.3,'sine',46);
  music(C.fin+.05,DUR-.4,84,1.2,lin);poc(C.fin+.1,.3);
  for(const k of['da','barba','coz','geam','tel','lin','fin'])noise(C[k]-.06,.2,.22,900,.8,4200);};
