/* Episodul 18: Ai simțit? (amândoi și pisica; după cutremurele slabe din Vrancea, 25 decembrie 2026, fără pagube anunțate).
   Folosește ep2, ep3, andru, ep8, ep12 (sufragerie), viu (clipit, respirat, gura). */
DUR=21.6;
CUT={ce:2.2,grup:4,date:7.4,mama:10,iar:12,pis:14,noapte:16.2,fin:18.6};
REPLICI=[['andra',.6,'intreaba',.75,{tare:1.15}],['andru',CUT.ce+.2,'nedumerit',.8,{plin:1}],['andru',CUT.date+.2,'explica',1.9],['mama',CUT.mama+.45,'intreaba',1.1],['andra',CUT.iar+.08,'speriat',1.2,{tare:1.1}],['andru',CUT.pis+.3,'linistit',.95],['andra',CUT.fin+.3,'intreaba',.8,{tare:1.25}]];
/* ---------- RECUZITĂ ---------- */
/* lustra atârnă din tavan; a = unghiul, f = ce mai stă pe ea */
function lustra(x,a,f,on=1){G(x,-200,a,1,()=>{P('M0,0 L0,770',null,18,INK);P('M0,0 L0,770',null,8,AURIU);if(f)f();R(-34,744,68,46,16,AURIU);P('M-190,860 Q-190,780 0,780 Q190,780 190,860',null,26,INK);P('M-190,860 Q-190,780 0,780 Q190,780 190,860',null,13,AURIU);for(const q of[-190,0,190]){P(`M${q},${q?850:784} l0,${q?14:80}`,null,18,INK);P(`M${q-62},930 Q${q-50},860 ${q},858 Q${q+50},860 ${q+62},930Z`,'#fff3d0',7);E(q,936,24,16,on?YEL:'#b9b3a0',5);if(on)glow(q,940,150,.35,'255,225,140');}});}
const AURIU='#e0a92e',leg18=(t,m)=>sin(t*5.2)*m;
function felie(x,y,s=1){G(x,y,0,s,()=>{E(0,46,120,24,'#fff',7);P('M-74,40 L-74,-20 C-90,-70 90,-70 74,-20 L74,40Z','#f0cf9a',7);P('M-74,-20 C-90,-70 90,-70 74,-20 Q0,-50 -74,-20Z','#a5633f',6);P('M-30,16 q14,-40 34,-14 q14,24 -10,28 q-14,0 -8,-14',null,9,'#6b3f33');});}
function sunet(x,y,t){for(const d of[-1,1])for(let i=0;i<2;i++){const q=(t*2+i/2)%1;c.globalAlpha=1-q;P(`M${x+d*(90+q*60)},${y-60} q${d*36},60 0,120`,null,10,YEL);c.globalAlpha=1;}}
function ecran(x,y,s,r,f){G(x,y,r,s,()=>{R(-300,-460,600,920,64,'#231c3c',10);R(-268,-428,536,856,40,'#eef1f7',0);c.save();c.beginPath();c.roundRect(-268,-428,536,856,40);c.clip();f();c.restore();});}
function masaMare(){R(20,1120,1040,64,16,'#d99a6c',9);for(const x of[70,950])R(x,1184,60,620,8,'#b5714e',8);P('M60,1184 L1020,1184 L1000,1270 L920,1240 L840,1280 L760,1240 L680,1280 L600,1240 L520,1280 L440,1240 L360,1280 L280,1240 L200,1280 L120,1240 L80,1270Z','#fff',7);for(let i=0;i<6;i++)E(150+i*156,1212,12,12,RED,0);}

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT;
  if(t<C.grup){const d=t>=C.ce,u=t-(d?C.ce:0),m=d?.05:.13*Math.exp(-t*.35),zg=d?0:sin(t*70)*5*Math.exp(-t*1.4);cam(1.02+u*.014,540+zg,990,()=>{sufragerie(t,d?{eye:['tiny','tiny'],gx:.8,mouth:'o',browUp:18}:{eye:['tiny','tiny'],gx:.5,gy:-.9,mouth:'wow',browUp:20,bun:leg18(t,.2)},d?{eye:['half','half'],gx:-.5,mouth:'flat',browUp:4}:{eye:['closed','closed'],mouth:'smile'},{zi:1,b:()=>{if(d)E(66+sin(u*15)*4,108,28,24,'#f6cda9',5);withArm(BLUE,()=>{arm(-222,330,-100,440,-50,70);arm(222,330,100,440,50,70);});felie(0,390,.95);hand(-104,440);hand(104,440,PI);},co:{t,judge:.5,gx:0,gy:-.9,shock:0}});lustra(540,leg18(t,m));});
    caption(d?['„Ce să',{s:'SIMT?”',f:YEL}]:['„Ai',{s:'SIMȚIT?”',f:YEL}],t,d?C.ce+.06:0,220,116);}
  else if(t<C.date){const u=t-C.grup;shotCam(u,540,1010,1.02,()=>{living(t,{notree:1});G(540,850,0,.88,()=>{torso();head({eye:['tiny','tiny'],gy:.8,mouth:'det',brow:.6,browUp:6});});ecran(540,1475,1.02,-.03,()=>{c.fillStyle='#2f8f5b';c.fillRect(-268,-428,536,96);txt('GRUPURI',0,-376,46,{ol:0});
        [['Familia','#c8402f'],['Scara B','#4a6fa5'],['Fetele','#d96c80'],['Scara B fără dna Popa','#8d6bb3'],['Pierdute chei','#e0a92e']].forEach(([n,k],i)=>{const y=-262+i*134;E(-210,y,38,38,k,5);txt(n,-156,y-26,n.length>12?31:36,{ol:0,f:'#33263f',al:'left'});const q=back(prog(u,.35+i*.42,.55+i*.42));if(q>.02)G(-156,y+24,0,q,()=>{R(-6,-26,304,52,18,'#c9f2c4',4);txt('ATI SIMTIT???',8,1,33,{ol:0,f:INK,al:'left'});});P(`M-240,${y+66} L240,${y+66}`,null,3,'#c9ccd8');});});
      for(const q of[-1,1])hand(540+q*306,1560+sin(u*24+q)*10,q>0?PI:0);});
    caption(['Andra anunță',{s:'14 GRUPURI.',f:YEL}],t,C.grup+.06,230,112);}
  else if(t<C.mama){const u=t-C.date;shotCam(u,540,1010,1.02,()=>{living(t,{notree:1});G(540,1200,0,1.02,()=>{andruBody();andruHead({eye:['open','open'],gy:-.5,mouth:'proud',glasses:1,brow:.3,browUp:4});withArm(BLUE,()=>arm(232,350,268,130,90,40));hand(268,100);R(254,8,28,90,14,SKIN,7);});cat(170,1680,.75,{t,judge:1,gx:.5,gy:-.8});
      G(540,730,-.02,back(prog(u,.1,.35)),()=>{R(-400,-190,800,360,30,'#fff',10);let d='M-370,-40';for(let i=1;i<=74;i++){const k=i/74,A=(k>.4?Math.exp(-(k-.4)*5):.05)*110;d+=` L${-370+k*740},${-40+(k<prog(u,.1,1.3)?sin(i*2.7)*A:0)}`;}P(d,null,6,RED);P('M-370,66 L370,66',null,4,'#ccc');txt('VRANCEA',-370,122,42,{ol:0,f:'#555',al:'left'});txt('4,5 (preliminar)',370,122,46,{ol:0,f:RED,al:'right'});});});
    caption(['„4,5.',{s:'Dar PRELIMINAR.”',f:YEL}],t,C.date+.06,230,108);}
  else if(t<C.iar){const u=t-C.mama;shotCam(u,540,1020,1.03,()=>{living(t,{notree:1});G(300,1100,0,.98,()=>{picioare();torso();head({eye:['open','open'],gx:.8,mouth:'laugh',browUp:12});withArm(HOOD,()=>arm(232,350,206,110,110,40));G(178,40,.12,.8,phoneBack);hand(206,80);});sunet(480,1130,t);
      const k=back(prog(u,.05,.3));G(790,960,.03,k,()=>{E(0,0,236,236,'#ffd9e0',12);c.save();c.beginPath();c.arc(0,0,230,0,7);c.clip();G(0,40,0,.98,()=>{torso('#8d6bb3','#8d6bb3',false);head({style:'curly',hair:'#8a4b2f',eye:['tiny','tiny'],mouth:'wow',browUp:20});});c.restore();R(-120,196,240,70,24,'#fff',7);txt('MAMA',0,233,46,{ol:0,f:RED});});cat(780,1640,.8,{t,judge:1,gx:-.6,gy:-.6});});
    caption(['„Voi',{s:'ați SIMȚIT?”',f:YEL}],t,C.mama+.06,230,116);}
  else if(t<C.pis){const u=t-C.iar,sh=sin(u*46)*3;cam(1.02+u*.012,540+sh,1000,()=>{living(t,{notree:1});R(120,1300,840,480,0,'rgba(43,27,51,.35)',0);
      G(330,1480,-.05,.78,()=>{torso(HOOD,HOODD,true,560);head({eye:['tiny','tiny'],gy:-.9,mouth:'o',browUp:20,wild:1});withArm(HOOD,()=>arm(232,350,300,440,40,40));});G(730,1470,.05,.78,()=>{torso(BLUE,BLUED,true,560);andruHead({eye:['tiny','tiny'],gy:-.9,mouth:'wobble',browUp:18});sweat();withArm(BLUE,()=>arm(-232,350,-250,430,-40,40));});hand(540,1812);masaMare();mushroom(230,1072,.8);felie(800,1066,.9);
      lustra(540,sin(u*4.6)*.24,()=>{for(const[w,k]of[[44,INK],[31,'#8b8ea6']]){c.lineWidth=w;c.strokeStyle=k;c.lineCap='round';c.beginPath();c.moveTo(40,640);c.quadraticCurveTo(170,660,150+sin(t*6)*30,780);c.stroke();}});});
    caption(['Iar se',{s:'MIȘCĂ!',f:YEL}],t,C.iar+.05,200,140);}
  else if(t<C.noapte){const u=t-C.pis;cam(1.35+u*.02,540,760,()=>{living(t,{notree:1});lustra(540,sin(u*3.4)*.12,()=>G(0,560,0,1,()=>{cat(0,60,1.15,{t:t*1.4,judge:.9,gy:.5});}));G(250,1330,0,.75,()=>head({eye:['open','open'],gx:.5,gy:-1,mouth:'flat',wild:1}));G(830,1320,0,.75,()=>andruHead({eye:['happy','happy'],mouth:'smile'}));G(-70,1500,0,1,()=>0);});
    caption(['Nu. E doar',{s:'PISICA.',f:YEL}],t,C.pis+.1,1130,130);}
  else{const f=t>=C.fin,u=t-(f?C.fin:C.noapte),sn=f?Math.max(0,sin(u*5)):0,sh=f?sin(u*75)*9*sn:0;cam(1+u*.008,556+sh,1060+sh*.5,()=>{room();bed();pillow(sn*14);
      G(700,1080,.06,.86,()=>{andruBody();andruHead({eye:['closed','closed'],mouth:f&&sn>.1?'wow':'smile'});});
      G(290,1090,-.05,.86,()=>{coat();head(f?{eye:['tiny','tiny'],gx:.9,mouth:'wow',browUp:20}:{eye:['open','open'],gy:-.7,mouth:'flat',browUp:6,bags:1});hat();});blanket(1440,sn*20);mushroom(290,1420,1.05);hand(190,1440,1.4);hand(392,1440,1.7);cat(700,1450-sn*14,.8,{t:t*.6,judge:1,gx:-.7});stand(f?'03:12':'23:48');grade(.75);glow(290,1360,430,.55,'255,200,120');
      if(f)for(let i=0;i<3;i++){const q=(u*.9+i/3)%1;c.globalAlpha=1-q;txt('SFORR',800+q*60,860-q*220,40+q*44,{f:'#bfe8ff'});c.globalAlpha=1;}});
    caption(f?['„Ai',{s:'SIMȚIT?!”',f:YEL}]:['Andra doarme',{s:'ÎMBRĂCATĂ.',f:YEL}],t,f?C.fin+.2:C.noapte+.06,240,f?124:112);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]];
  noise(0,2.1,1.1,240,.6,130);tone(0,92,2,.4,'sawtooth',70);tone(0,46,1.8,.5,'sine',38);for(let i=0;i<16;i++){tone(.04+i*.13,2300+(i*577)%900,.12,.34*(1-i/22),'triangle');if(i%3===0)noise(.06+i*.13,.05,.3,3400,3,2600);}for(const n of[57,60,63])tone(.5,mid(n),1.6,.08,'sawtooth');
  for(let i=0;i<6;i++)noise(C.ce+.2+i*.24,.1,.6,1300,.8,700);tone(C.ce+.1,330,.16,.25,'triangle',300);
  music(C.grup,C.date-.1,138,1.3,or);for(let i=0;i<5;i++){tone(C.grup+.38+i*.42,988,.08,.26,'triangle');tone(C.grup+.45+i*.42,1319,.14,.24,'triangle');}
  music(C.date,C.mama-.1,104,1.1,or);for(let i=0;i<14;i++)noise(C.date+.4+i*.08,.05,.22*(1-i/18),3200,2,2600);[72,76,79].forEach((n,i)=>tone(C.date+1.6+i*.07,mid(n),.35,.14));
  for(let k=0;k<2;k++)for(let i=0;i<6;i++)tone(C.mama+.02+k*.7+i*.06,i%2?1100:880,.05,.2,'triangle');music(C.mama+.5,C.iar-.05,116,1.1,or);
  music(C.iar,C.pis-.05,168,1.5,pn);noise(C.iar,1.9,.35,120,.7,80);for(let i=0;i<8;i++)tone(C.iar+.1+i*.22,2300+(i*577)%900,.08,.12,'triangle');
  tone(C.pis,300,.5,.35,'sawtooth',80);for(let i=0;i<4;i++)tone(C.pis+.4+i*.45,i%2?420:360,.25,.09,'sine',i%2?360:420);miau(a,env,C.pis+.7,480,620,420,.5);
  tone(C.noapte+.05,60,2.2,.14,'sine',58);for(let i=0;i<4;i++)tone(C.noapte+.3+i*.5,1300,.03,.13,'square');
  {const s=RT(C.fin),e=RT(DUR);for(let i=0;s+i*1.26<e-.15;i++){const L=Math.min(.62,e-s-i*1.26);raw.noise(s+i*1.26,L,.7,190,1.2,120);raw.tone(s+i*1.26,62,L,.4,'sawtooth',52);}}tone(C.fin+.25,500,.35,.3,'triangle',900);
  for(const k of['grup','date','mama','iar','noapte'])noise(C[k]-.06,.2,.35,900,.8,4200);};
