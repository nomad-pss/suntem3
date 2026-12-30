/* Episodul 49: Fără mine nu te uiți! (Andra și Andru; seara 21:00, noaptea 01:00–06:00, seara următoare)
   Promit să vadă serialul doar împreună. Andra îl vede noaptea, pe ascuns, și apoi se preface surprinsă. Andru plânge prea devreme:
   în aceeași noapte, sub plapumă, îl vedea și el. Plapuma luminează până scârțâie podeaua; castronul de floricele îi rămâne pe cap.
   Final: la Sezonul 2 se întâlnesc amândoi noaptea, pe furiș, și se prefac că sunt lămpi; până la urmă se uită împreună.
   Folosește ep2, ep3, andru, viu, brate (corpurile întregi). */
DUR=43.8;
CUT={fara:2.2,noapte:4.4,scart:6.3,unul:8.8,toate:11.6,surp:13.6,gen:15.8,repl:17.8,radu:20.1,cum:22,fata:24,plang:26,vaz:29,acel:32.2,scos:34,sez:36.6,lampi:38.7,imp:41};
REPLICI=[];
const resp49=f=>{const k=sin(VT*2.1);G(0,640,0,[1+.005*k,1+.008*k],()=>G(0,-640,0,1,f));};
const viata49=(x,y,s,v,ph,jos,f)=>{const h=(jos?640:905)*s,b=Math.abs(sin(VT*4.2+ph));G(x,y+h,sin(VT*2.1+ph)*.035*v,[1+.012*b*v,1-.022*b*v],()=>f(0,-h));};
const om49=(cine,x,y,s,o={})=>viata49(x,y,s,o.v===undefined?.3:o.v,cine==='andra'?.4:2,o.sezi,(a,b)=>om(cine,a,b,s,o));
const A49=(x,y,s,o={})=>om49('andra',x,y,s,o),B49=(x,y,s,o={})=>om49('andru',x,y,s,{...o,fata:{glasses:1,...o.fata}});
const PJA49={col:'#f3b6c8',dk:'#d9809b',pant:'#f3b6c8',hood:0},PJB49={col:'#9fc3ea',dk:'#6f8fd6',pant:'#9fc3ea',hood:0};
const pijama49=()=>resp49(()=>{P('M-92,206 L-30,310 L0,268 L30,310 L92,206 Q0,276 -92,206Z','#fff',7);for(let x=-150;x<=150;x+=60)P(`M${x},${x*x<8000?325:300} L${x*1.1},628`,null,11,'#fff');P('M0,276 L0,632',null,6);for(const y of[330,430,530])E(0,y,10,10,'#fff',5);});
const ceas49=(h,x=540,y=690)=>{R(x-150,y-62,300,124,24,'#2b2438',10);led(h,x,y,74,'#ff5d6c');};
/* lacrimile curg din ochi pe obraji */
const lacrimi49=t=>()=>{for(const q of[-1,1]){P(`M${q*62},44 Q${q*78},84 ${q*72},128`,null,17,'#8fd4ff');for(let i=0;i<2;i++){const k=(t*.9+i*.5+(q>0?.25:0))%1;c.globalAlpha=1-k*k;G(q*lerp(72,96,k),128+k*k*170,0,.8+k*.3,()=>P('M0,-22 Q18,4 0,16 Q-18,4 0,-22Z','#8fd4ff',5));c.globalAlpha=1;}}};
const servet49=(x,y,s=1,r=0)=>G(x,y,r,s,()=>{P('M-44,8 Q-58,-26 -22,-32 Q-6,-54 20,-36 Q54,-36 46,-4 Q62,22 28,30 Q4,46 -18,30 Q-50,34 -44,8Z','#fff',7);P('M-20,-8 q16,10 34,-4 M-6,16 q12,-8 24,0',null,4,'#b9b2c9');});
/* cutia de șervețele: șervețelul iese prin fanta de sus */
const cutie49=(x,y,s=1)=>G(x,y,0,s,()=>{P('M-104,-58 L-80,-84 L80,-84 L104,-58Z','#bfe3f2',8);E(0,-71,46,9,'#2b2438',0);P('M-34,-70 Q-46,-112 -10,-118 Q8,-140 28,-116 Q46,-108 34,-70 Q0,-60 -34,-70Z','#fff',7);R(-104,-58,208,104,10,'#7fc4e0',8);heart(0,-2,.75);});
/* telefonul sau tableta, văzute din față; ecranul are serialul pe el */
const ecr49=(w,h,t)=>{R(-w/2,-h/2,w,h,16,'#2b2438',8);R(-w/2+10,-h/2+14,w-20,h-28,8,'#ffb3c4',0);heart(0,-h*.08,w/150);P(`M${-w*.3},${h*.3} L${w*.3},${h*.3}`,null,7,'#fff');P(`M${-w*.3},${h*.3} L${-w*.3+w*.6*((t*.12)%1)},${h*.3}`,null,7,'#e8384f');};
const lumina49=(x,y,r,a,col='150,205,255')=>{const g=c.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);};
/* degetele mici, prinse unul de altul */
const jur49=(x,y)=>G(x,y,0,1.15,()=>{P('M-40,8 Q-6,-34 16,-6 Q22,12 4,14',null,27);P('M-40,8 Q-6,-34 16,-6 Q22,12 4,14',null,14,SKIN);P('M40,8 Q12,38 -8,12 Q-10,-2 0,-8',null,27);P('M40,8 Q12,38 -8,12 Q-10,-2 0,-8',null,14,'#f6cda9');});
/* ---------- SERIALUL ---------- */
const RADU49={col:'#39406b',dk:'#262b4c',pant:'#262b4c'},ELENA49={col:'#c23a5b',dk:'#8f2541',pant:'#8f2541'};
const costum49=()=>{P('M-60,214 L0,330 L60,214 L40,208 Q0,240 -40,208Z','#fff',6);P('M0,250 L-15,282 L0,330 L15,282Z','#e8384f',5);};
function serial49(ce,t,k=0){c.save();c.beginPath();c.rect(120,600,840,410);c.clip();const noapte=ce==='pleaca',g=c.createLinearGradient(0,600,0,1010);g.addColorStop(0,noapte?'#38406e':'#ff9d7a');g.addColorStop(1,noapte?'#5b5f93':'#ffd9a0');c.fillStyle=g;c.fillRect(100,580,880,450);
  if(ce==='gen'||ce==='gen2'){for(let i=0;i<9;i++){const q=(t*.22+i*.111)%1;heart(180+i*92+sin(t+i)*16,1040-q*470,.42+.2*(i%3),.55);}G(540,790,0,1+.02*sin(t*3),()=>{txt('IUBIRE',0,-54,118,{f:'#fff'});txt('LA CONAC',0,66,104,{f:YEL});if(ce==='gen2')txt('SEZONUL 2',0,162,62,{f:'#ff9ee0'});});}
  else{P('M420,1010 L420,760 Q540,610 660,760 L660,1010Z',noapte?'#1d2450':'#ffe7b8',8,'#8a4a3c');P('M540,680 L540,1010 M420,820 L660,820',null,7,'#8a4a3c');for(const q of[-1,1])P(`M${540+q*300},590 Q${540+q*250},760 ${540+q*330},1020 L${540+q*440},1020 L${540+q*440},590Z`,'#a3324a',7);if(noapte){c.strokeStyle='rgba(190,215,255,.8)';c.lineWidth=4;c.beginPath();for(let i=0;i<16;i++){const x=428+i*15,y=700+(i*83+t*420)%300;c.moveTo(x,y);c.lineTo(x-7,y+26);}c.stroke();}
    if(ce==='fata')om49(2,540,800,.78,{v:.4,p:RADU49,haina:costum49,fata:{eye:['open','open'],gx:sin(t*1.7)*.95,mouth:'smile',brow:.3,browUp:sin(t*1.7)*8}});
    else if(ce!=='pleaca'){const S=ce==='stau',z1=ce==='zice1',z2=ce==='zice2',Fr={eye:['happy','happy'],mouth:'laugh'},Fs={eye:['open','open'],gy:.9,mouth:'o',browUp:14},Fz={eye:['happy','happy'],mouth:sin(t*12)>-.3?'laugh':'o'},Fa={eye:['open','open'],mouth:'smile'};om49(3,370,752,.42,{v:S?0:1.2,p:ELENA49,fata:S?{...Fs,gx:.4}:z1?Fz:z2?{...Fa,gx:.9}:Fr});om49(2,710,748,.42,{v:S?0:1.2,p:RADU49,haina:costum49,fata:S?{...Fs,gx:.1}:z2?Fz:z1?{...Fa,gx:-.9}:Fr});if(z1)G(545,700,0,.8,()=>bula49(0,0,172,'Te iubesc!',-1));if(z2)G(545,700,0,.8,()=>bula49(0,0,112,'Și EU!',1));R(230,940,620,90,12,'#fff',8);R(528,872,24,70,5,'#fff3d0',6);P(`M540,872 q-15,-20 ${sin(t*9)*4},-38 q17,20 0,38Z`,'#ffb52e',5);for(const x of[440,640]){P(`M${x-22},862 L${x+22},862 Q${x+18},904 ${x},904 Q${x-18},904 ${x-22},862Z`,'#c23a5b',5);P(`M${x},904 L${x},938 M${x-16},940 L${x+16},940`,null,6);}}
    else{const X=lerp(640,1010,k);om49(3,330,752,.42,{v:.4,p:ELENA49,fata:{eye:['open','open'],gx:.9,mouth:'wobble',browUp:14},cap:lacrimi49(t),dr:[350,190+sin(t*3)*12,{m:'desch'}]});G(0,-Math.abs(sin(k*PI*4))*9,0,1,()=>om49(2,X,748,.42,{v:0,p:RADU49,haina:costum49,fata:{eye:['closed','closed'],mouth:'flat',brow:-.4},dr:[262,500,{m:'pumn'}],tine:()=>G(272,590,0,1,()=>{P('M-34,-54 L-34,-86 L34,-86 L34,-54',null,16);R(-120,-54,240,190,20,'#a5633f',9);R(-70,-54,22,190,0,'#e0b070',5);R(48,-54,22,190,0,'#e0b070',5);})}));}}
  c.restore();}
/* două cadre, ca în benzile desenate: sus ce se vede la televizor, jos cine se uită */
function duo49(t,ce,k,f){living(t,{notree:1,night:1});G(0,170,0,1,sofa);f();c.fillStyle=`rgba(40,20,90,${.13+.03*sin(t*6)})`;c.fillRect(-500,1010,2100,1600);
  R(84,564,912,482,34,'#fff',0);R(96,576,888,458,30,'#2b2438',9);serial49(ce,t,k);R(120,600,840,410,12,null,6);E(540,1022,6,6,'#ff5d6c',0);}
/* ---------- DORMITORUL ---------- */
function dormitor49(t,h,k,lum=1){const g=c.createLinearGradient(0,300,0,1700);g.addColorStop(0,'#3b3568');g.addColorStop(1,'#5a4b86');c.fillStyle=g;c.fillRect(-500,-500,2100,3000);c.fillStyle='rgba(255,255,255,.05)';for(let x=-460;x<1500;x+=150)c.fillRect(x,-500,70,2100);c.fillStyle='#4a3560';c.fillRect(-500,1600,2100,1000);R(-500,1560,2100,40,0,'#7f70a8',8);
  R(90,800,250,330,14,'#1b2466',12,'#c9c0e6');E(255,880,40,40,'#fff3b8',0);E(238,870,34,34,'#1b2466',0);P('M215,800 L215,1130 M90,965 L340,965',null,8,'#c9c0e6');ceas49(h,640,730);
  /* patul: tăblia → perna → cine e în pat → salteaua cu plapuma */
  R(960,1090,70,560,22,'#8a5237',10);G(870,1340,-.05,1,()=>R(-105,-52,210,120,46,'#fff',9));
  if(k>0){c.save();c.beginPath();c.rect(300,-200,760,1600);c.clip();B49(770,lerp(1560,1125,k),.6,{v:.2,p:PJB49,haina:pijama49,fata:{eye:['open','open'],gx:-.2,gy:.9,mouth:sin(t*3.6)>0?'o':'smile',browUp:10},cap:()=>{P('M-162,-20 C-170,-250 170,-250 162,-20',null,30);P('M-162,-20 C-170,-250 170,-250 162,-20',null,15,'#e8384f');for(const q of[-1,1])R(q*160-30,-46,60,96,26,'#e8384f',8);},tine:()=>G(0,372,0,1,()=>{R(-68,-104,136,208,18,'#2b2438',9);E(-38,-74,13,13,'#6b6484',5);}),st:[-72,392,{m:'rel',cotul:[-318,470]}],dr:[72,392,{m:'rel',cotul:[318,470]}]});c.restore();lumina49(770,1230,330,(.36+.06*sin(t*7))*k);}
  const s=1-k,b=sin(t*2.2)*5*s,H=lerp(1392,1190,s)-b;R(300,1440,680,120,26,'#e9e4f5',9);R(290,1540,700,90,14,'#8a5237',10);for(const x of[310,930])R(x,1625,44,56,6,'#6b3d2a',8);
  const d=`M286,1580 L286,1440 Q300,1385 420,${lerp(1385,1330,s)} Q560,${lerp(1385,1290,s)} 640,${H+40*s} Q770,${H-40*s} 880,${H+60*s} Q950,${lerp(1400,1330,s)} 958,1440 L958,1580 Q900,1604 846,1580 Q790,1604 734,1580 Q678,1604 622,1580 Q566,1604 510,1580 Q454,1604 398,1580 Q342,1604 286,1580Z`;
  P(d,'#6f7fd0',10);c.save();c.clip(new Path2D(d));c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<9;i++)c.fillRect(300+i*84,1100,30,560);if(s>.5&&lum)lumina49(790,H+90,250,(.62+.2*sin(t*6))*s,'190,225,255');c.restore();P(`M420,${lerp(1420,1390,s)} Q480,1440 470,1520 M690,${lerp(1420,1330,s)} Q720,1420 700,1510`,null,6,'#4c59a3');}

/* ---------- MIȘCARE ȘI GAGURI ---------- */
/* se apleacă din șold (rot) și se turtește/întinde (k) în jurul lui */
const apl49=(x,y,s,rot,f,k=0,jos=1)=>{const h=(jos?640:905)*s;G(x,y+h,rot,[1+k*.5,1-k],()=>f(0,-h));};
const LAMPA49=()=>{P('M-104,-252 L104,-252 L176,-14 Q0,34 -176,-14Z','#ffd98a',9);P('M-116,-216 Q0,-196 116,-216 M-164,-52 Q0,-6 164,-52',null,7,'#e08a4a');for(let x=-130;x<=130;x+=52)P(`M${x},${6-Math.abs(x)*.12} l0,34`,null,7,'#e08a4a');};
const boabe49=(n,f)=>{for(let i=0;i<n;i++){const[x,y,r]=f(i);G(x,y,r||i,1,()=>{E(-7,0,14,13,i%4?'#fff6dc':'#ffe08a',5);E(8,-4,13,12,i%4?'#fff6dc':'#ffe08a',5);});}};
/* castronul de floricele, răsturnat pe capul lui Andru */
const casca49=()=>{P('M-168,-74 L-118,-262 Q0,-296 118,-262 L168,-74 Q0,-34 -168,-74Z','#e8384f',9);for(const q of[-84,-28,28,84])P(`M${q},${-276+Math.abs(q)*.12} L${q*1.38},${-62+Math.abs(q)*.05}`,null,19,'#fff');P('M-168,-74 Q0,-34 168,-74',null,9);boabe49(5,i=>[-150+i*76,-54+(i%2)*12,i]);};
const umeri49=()=>boabe49(7,i=>[[-170,268],[-120,232],[150,246],[196,282],[90,226],[-60,300],[40,330]][i]);
const castron49=()=>{E(0,-14,112,30,'#f3e3d0',8);boabe49(11,i=>[-84+i*17,-24-(i%3)*15,i]);P('M-112,-14 L-86,74 Q0,96 86,74 L112,-14 Q0,26 -112,-14Z','#e8384f',8);for(const q of[-52,0,52])P(`M${q},${8-Math.abs(q)*.06} L${q*.8},80`,null,15,'#fff');};
/* plâns ca o fântână: picăturile zboară în arc, în lături */
const fantana49=t=>()=>{for(const q of[-1,1]){P(`M${q*62},40 Q${q*110},-6 ${q*150},60`,null,20,'#8fd4ff');for(let i=0;i<7;i++){const k=(t*1.5+i/7)%1;c.globalAlpha=1-k*k*k;G(q*(70+k*250),40-190*k+430*k*k,q*k,1.1,()=>P('M0,-22 Q18,4 0,16 Q-18,4 0,-22Z','#8fd4ff',5));c.globalAlpha=1;}}};
const zbor49=(x,y,t,n=6,v=1)=>{for(let i=0;i<n;i++){const k=(t*.75*v+i/n)%1,q=i%2?1:-1;c.globalAlpha=k>.85?(1-k)/.15:1;servet49(x+q*(40+i*26)*k*1.6,y-620*k+760*k*k,1,k*7*q);c.globalAlpha=1;}};
const pene49=(t,x,y,n=16)=>{for(let i=0;i<n;i++){const k=(t*.42+i*.0617*n%1)%1;c.globalAlpha=1-k*k;G(x+sin(i*2.4)*320*(.3+k)+sin(t*3+i)*26,y-130*sin(k*PI)+k*330+((i*37)%120)-60,sin(t*3+i)*.8,1,()=>{P('M-30,0 Q-6,-20 30,-4 Q4,16 -30,0Z','#fff',5);P('M-22,0 L20,-3',null,3,'#b9b2c9');});c.globalAlpha=1;}};
const perna49=(x,y,r,s=1)=>G(x,y,r,s,()=>{P('M-120,-84 Q0,-112 120,-84 Q142,0 120,84 Q0,112 -120,84 Q-142,0 -120,-84Z','#ffd769',9);P('M-86,-46 q24,8 32,32 M86,46 q-24,-8 -32,-32',null,5,'#c98f2a');});
const bula49=(x,y,w,s,d,f='#fff')=>G(x,y,0,1,()=>{P(`M${-w},-54 Q${-w},-74 ${-w+22},-74 L${w-22},-74 Q${w},-74 ${w},-54 L${w},26 Q${w},46 ${w-22},46 L${-w+22},46 Q${-w},46 ${-w},26Z`,f,8);P(`M${d*(w-60)},42 L${d*(w-6)},92 L${d*(w-24)},30Z`,f,8);P(`M${d*(w-66)},34 L${d*(w-22)},34`,null,16,f);txt(s,0,-12,58,{ol:0,f:INK});});

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT,hap=['happy','happy'],tiny=['tiny','tiny'],half=['half','half'],op=['open','open'],inc=['closed','closed'],sq=['squeeze','squeeze'];
  const jos=q=>[q*128,590,{m:'rel',cotul:[q*320,455]}],sari=(u,n,h)=>u<0||u>n*.34?0:-Math.abs(sin(u/.34*PI))*h;
  if(t<C.noapte){const f=t>=C.fara,uf=t-C.fara,u=t,k=eio(prog(u,.1,.42)),y=1105,s=.72,hx=(540-275)/s-22,sc=u>.5&&u<1.75?sin((u-.5)*15)*46:0,hy=250+sc;
    shotCam(f?uf:u,540,1080,1.02,()=>{living(t,{notree:1,night:1});sofa();ceas49('21:00');
      if(f){const a=eo(prog(uf,.08,.35)),imp=Math.max(0,sin(uf*11))*a;apl49(850,y-5,s,.13*a+.03*imp,(x,yy)=>B49(x,yy,s,{sezi:1,v:.2,fata:{eye:tiny,gx:-.7,mouth:uf>1.3?'smile':'wobble',browUp:16},cap:sweat,st:[-20,400,{m:'desch',cotul:[-318,470]}]}));
        apl49(330,y+6,s,.15*a+.03*imp,(x,yy)=>A49(x,yy,s,{sezi:1,v:.2,fata:{eye:op,gx:1,mouth:sin(t*13)>-.2?'laugh':'o',brow:1},dr:[lerp(128,372+imp*26,a),lerp(590,176,a),{m:'arata',cotul:[lerp(322,336,a),lerp(455,350,a)]}]}));}
      else{const M=q=>[q*lerp(128,hx,k),lerp(590,hy,k),{m:'pumn',cotul:[q*lerp(322,330,k),lerp(455,425+sc*.4,k)]}],b=sari(u-.5,4,16);
        A49(275,y+b,s,{sezi:1,v:.8,fata:{eye:hap,gx:.5,mouth:'laugh'},dr:M(1)});B49(805,y-5+b,s,{sezi:1,v:.8,fata:{eye:hap,gx:-.5,mouth:'laugh'},st:M(-1)});if(k>.93)jur49(540,y+b+hy*s);}});
    caption(f?['Andra: „Fără mine',{s:'NU te uiți!”',f:YEL}]:['Serialul, doar',{s:'ÎMPREUNĂ.',f:YEL}],t,(f?C.fara:0)+.06,240,f?112:118);}
  /* finalul: amândoi pe furiș, cu spatele unul la altul → SCÂRȚ! → două lămpi → se uită împreună */
  else if(t>=C.imp){const u=t-C.imp,k=eo(prog(u,.25,.6)),gu=.5-.5*Math.cos(clamp(((u*.8)%1)*1.3)*2*PI),Y=1300,s=.68,rz=sin(t*2.2)*.02;
    shotCam(u,540,1080,1.02,()=>duo49(t,'gen2',0,()=>{
      apl49(725,Y-4,s,-.07*k+rz,(x,y)=>B49(x,y,s,{sezi:1,v:.5,p:PJB49,haina:()=>{pijama49();umeri49();},fata:{eye:hap,mouth:'laugh'},cap:()=>G(0,lerp(0,-14,k),.05,1,casca49)}));
      apl49(355,Y,s,.07*k+rz,(x,y)=>A49(x,y,s,{sezi:1,v:.5,p:PJA49,haina:pijama49,fata:{eye:hap,mouth:gu>.8||gu<.2?'smile':'laugh'},cap:()=>G(0,lerp(64,-58,k),lerp(0,-.12,k),1.06,LAMPA49),dr:[lerp(352,46,gu),lerp(268,186,gu),{m:'pumn',cotul:[lerp(336,322,gu),lerp(400,392,gu)]}]}));
      }));
    caption(['Hai,',{s:'ÎMPREUNĂ.',f:YEL}],t,C.imp+.06,220,128);}
  else if(t>=C.sez){const z=t>=C.lampi,u=t-C.sez,b=t-(C.lampi-.32),q=prog(u,.05,1.72),ka=eo(prog(b,.3,.52)),kb=eo(prog(b,.36,.56)),pk=eio(prog(t,C.lampi+1.15,C.lampi+1.5)),pas=b<0?sin(q*PI*6):0,sus=Math.abs(pas)*40,hop=b>0&&b<.3?-sin(b/.3*PI)*60:0,zg=b>0&&b<.35?sin(b*70)*11*(1-b/.35):0,s=.66,Y=1110,xa=lerp(150,392,q),xb=lerp(935,690,q);
    cam((z?1.05:1.02)+.015*u,540+zg,1080,()=>{living(t,{notree:1,night:1});c.fillStyle='#a5694a';c.fillRect(-500,1580,2100,1000);P('M-500,1580 L1600,1580',null,8);R(-500,1536,2100,44,0,'#f4e4d2',8);
      P('M130,1010 L130,1660',null,22);P('M130,1010 L130,1660',null,9,'#c98f5f');E(130,1664,70,16,'#c98f5f',8);E(130,985,30,36,'#fff3b8',8);if(b<.3)G(130,1010,0,.62,LAMPA49);
      c.fillStyle='rgba(24,14,70,.36)';c.fillRect(-500,-500,2100,3000);ceas49('01:00');
      const F=q=>b<0?{eye:op,gx:q*(.75+.25*sin(t*3)),mouth:'flat',browUp:8}:b<.36?{eye:tiny,gx:0,mouth:'wobble',browUp:22}:{eye:op,gx:-q*.95*pk,mouth:pk>.5?'smile':'flat',browUp:4},st0=[-262,676,{m:'rel',cotul:[-292,480]}],dr0=[262,676,{m:'rel',cotul:[292,480]}];
      apl49(xb,Y,s,-pas*.07,(x,y)=>B49(x,y-sus+hop,s,{v:0,p:PJB49,haina:()=>{pijama49();if(kb>=1)umeri49();},fata:F(1),cap:kb>=1?()=>G(0,lerp(104,0,pk),0,1,casca49):0,tine:()=>{if(b<.3)G(0,440,sin(t*5)*.05,1,castron49);},...(b<.3?{st:[-104,462,{m:'rel',cotul:[-320,450]}],dr:[104,462,{m:'rel',cotul:[320,450]}]}:{st:st0,dr:dr0})}));
      apl49(xa,Y,s,pas*.07,(x,y)=>A49(x,y-sus+hop,s,{v:0,p:PJA49,haina:pijama49,fata:F(-1),cap:()=>{if(ka>0)G(lerp(-330,0,ka),lerp(-140,lerp(64,-34,pk),ka),lerp(-.5,0,ka),1.06,LAMPA49);},tine:()=>{if(b<.3)G(-30,440,-.1,1,()=>ecr49(230,170,t));},...(b<.3?{st:[-120,460,{m:'rel',cotul:[-320,440]}],dr:[62,168,{m:'arata',cotul:[286,392],deg:-1}]}:{st:st0,dr:dr0})}));
      if(b>=.3&&kb<1)G(xb,lerp(Y+440*s,Y,kb)-sin(kb*PI)*150,kb*PI,s,castron49);
      if(b>.3&&b<1.5)boabe49(20,j=>{const k=b-.34,a=sin(j*7.3);return[xb+a*330*k+a*70,Y-150-((j*53)%200)*k*2+1150*Math.max(0,k)*k,k*8+j];});
      if(b>0&&b<1.05)G(540,1800,-.05,back(prog(b,0,.14)),()=>{P('M-250,-70 L-190,-110 L-120,-80 L0,-120 L110,-82 L200,-112 L250,-60 L230,10 L262,60 L150,62 L60,98 L-40,64 L-150,96 L-190,54 L-262,50 L-226,-10Z',YEL,9);txt('SCÂRȚ!',0,-10,92,{f:'#fff'});});});
    caption(z?['Nimeni. Doar',{s:'două LĂMPI.',f:YEL}]:['Sezonul 2: doar',{s:'ÎMPREUNĂ!',f:YEL}],t,(z?C.lampi:C.sez)+.06,240,118);}
  else if(t<C.unul||(t>=C.acel&&t<C.sez)){const z=t>=C.acel,w=t>=C.scos,u=t-(z?C.acel:C.noapte),sT=z?.75:C.scart-C.noapte,ls=u-sT,lamp=ls>0&&(z||ls<1.55),kl=eo(prog(ls,.12,.34)),q=z?lerp(.55,.72,prog(u,0,.7)):lerp(0,.72,prog(u,.15,sT))+.5*prog(ls,1.7,2.4),x=lerp(620,250,q),merge=ls<0||ls>1.7,pas=merge?Math.abs(sin(q*PI*7)):0,kk=w?eio(prog(t,C.scos+.1,C.scos+.6)):0;
    const zgud=ls>0&&ls<.35?sin(ls*70)*9*(1-ls/.35):0;
    cam((w?1.1:1.02)*(1+.06*(1-eo(prog(w?t-C.scos:u,0,.2))))+(z?0:.02*u),540+zgud+(w?30:0),1080,()=>{dormitor49(t,'01:00',kk,ls>0&&!w?0:1);
      // lampadarul: rămâne doar becul când Andra îi ia abajurul
      P('M130,1010 L130,1660',null,22);P('M130,1010 L130,1660',null,9,'#c98f5f');E(130,1664,70,16,'#c98f5f',8);E(130,985,30,36,'#fff3b8',8);if(!(ls>.12&&(z||ls<1.75)))G(130,1010,0,.62,LAMPA49);
      if(ls>.5||z&&ls>.4)for(let i=0;i<3;i++){const p=((t-C.noapte)*.6+i/3)%1;c.globalAlpha=sin(p*PI);const X=w?660:800,Y=w?1150:1110;txt('Z',X+(w?-1:1)*p*80+sin(p*7)*16,Y-p*170,50+p*46,{f:'#cfe2ff'});c.globalAlpha=1;}
      const sus=kl>0&&(z||ls<1.72);apl49(x,1115,.64,merge?sin(q*PI*7)*.07:0,(a,b)=>A49(a,b-pas*44,.64,{v:0,p:PJA49,haina:pijama49,fata:ls>0&&ls<.34?{eye:tiny,mouth:'wobble',browUp:20}:{eye:op,gx:sin(t*2.6)*.95,mouth:'flat',browUp:8},cap:()=>{if(sus)G(lerp(-240,0,kl),lerp(-170,64,kl),lerp(-.4,0,kl),lerp(.97,1.06,kl),LAMPA49);},tine:()=>{if(!lamp)G(-40,430,-.12,1,()=>ecr49(230,170,t));},st:lamp?[-262,676,{m:'rel',cotul:[-292,480]}]:[-120,460,{m:'rel',cotul:[-320,440]}],dr:lamp?[262,676,{m:'rel',cotul:[292,480]}]:[62,168,{m:'arata',cotul:[286,392],deg:-1}]}),pas*-.04,0);
      if(ls>0&&ls<.95&&!w)G(x+70,1790,-.06,back(prog(ls,0,.14)),()=>{P('M-250,-70 L-190,-110 L-120,-80 L0,-120 L110,-82 L200,-112 L250,-60 L230,10 L262,60 L150,62 L60,98 L-40,64 L-150,96 L-190,54 L-262,50 L-226,-10Z',YEL,9);txt('SCÂRȚ!',0,-10,92,{f:'#fff'});});});
    caption(w?['Sub plapumă,',{s:'și ANDRU.',f:YEL}]:z?['În aceeași',{s:'NOAPTE…',f:YEL}]:['Noaptea: „Doar',{s:'UN episod.”',f:YEL}],t,(w?C.scos:z?C.acel:C.noapte)+.06,240,122);}
  else if(t<C.surp){const z=t>=C.toate,u=t-C.unul,i=z?5:Math.min(4,Math.floor(u/.56)),ui=z?t-C.toate:u-i*.56,n=[1,3,5,7,9,10][i],ora=['01:00','02:00','03:00','04:00','05:00','06:00'][i],s=.84,p={...PJA49,mcol:'#7fb58a',mdk:'#5f9670'},tr=sin(t*46)*5;
    const sal=()=>{pijama49();resp49(()=>{for(const q of[-1,1]){P(`M${q*70},196 C${q*190},196 ${q*262},250 ${q*268},340 L${q*286},640 L${q*150},640 Q${q*170},420 ${q*70},196Z`,'#7fb58a',9);P(`M${q*214},300 L${q*226},630`,null,9,'#a9d6b0');}});};
    const tab=(x=0,y=430,r=0)=>()=>G(x,y,r,1,()=>{R(-150,-104,300,208,22,'#4b4b63',10);E(-112,-70,14,14,'#8d8798',5);}),T2={st:[-140,450,{m:'rel',cotul:[-326,480]}],dr:[140,450,{m:'rel',cotul:[326,480]}]};
    cam(1.02*(1+.12*(1-eo(prog(ui,0,.16))))+ui*.03,540,1080,()=>{living(t,{notree:1,night:!z});sofa();ceas49(ora,320);R(560,628,400,124,24,'#fff',9);txt('Ep. '+n+' din 10',760,692,58,{ol:0,f:INK});
      if(i===0)A49(540,1110,s,{sezi:1,v:1,p,haina:sal,fata:{eye:op,gy:.7,mouth:'smile'},tine:tab(),...T2});
      else if(i===1)G(540,1590,PI+sin(t*3)*.03,1,()=>A49(0,0,s,{sezi:1,v:.2,p,haina:sal,fata:{eye:tiny,gy:.5,mouth:'o',browUp:16},tine:tab(),...T2}));
      else if(i===2){const j=Math.abs(sin(ui*9));apl49(540,1010-j*90,s*.9,sin(ui*9)*.05,(x,y)=>A49(x,y,s*.9,{v:0,p,haina:sal,fata:{eye:hap,mouth:'laugh'},tine:tab(262,20,.2),dr:[236,60,{m:'rel',cotul:[345,220]}],st:[-250,-10+j*50,{m:'pumn',cotul:[-345,190]}]}),(j-.5)*-.05,0);}
      else if(i===3){A49(540,1110,s,{sezi:1,v:1.4,p,haina:sal,fata:{eye:sq,mouth:'laugh',browUp:14},cap:fantana49(t),tine:tab(),...T2});zbor49(540,1500,t,6,1.4);}
      else if(i===4){A49(540+tr,1110,s,{sezi:1,v:0,p,haina:sal,fata:{eye:tiny,gy:.4,mouth:'flat',wild:.5,browUp:20},tine:()=>perna49(0,236,tr*.004,1.35),st:[-140,250,{m:'pumn',cotul:[-330,420]}],dr:[140,250,{m:'pumn',cotul:[330,420]}]});}
      else A49(540,1105,s,{sezi:1,v:.4,p,haina:sal,fata:{eye:[sin(t*13)>.55?'tiny':'half','half'],mouth:'proud',bags:1,wild:1,gy:.4},tine:tab(),...T2});
      const m=[0,2,4,8,13,30][i];for(let j=0;j<m;j++){const rr=j<13?0:j<23?1:2,x=rr===0?70+(j*5%13)*78:rr===1?120+(j-13)*88:220+(j-23)*104;servet49(x+sin(j*5)*16,1770-rr*62+sin(j*3)*14,1.35,j*1.3);}
      if(!z){c.fillStyle='rgba(24,12,66,.2)';c.fillRect(-500,-500,2100,3000);if(i!==2)lumina49(540,1330,430,.24+.05*sin(t*8));}});
    caption(z?['Le vede',{s:'pe TOATE.',f:YEL}]:['Andra: „Încă',{s:'UNUL.”',f:YEL}],t,(z?C.toate:C.unul)+.06,240,134);}
  else{const K=['surp','gen','repl','radu','cum','fata','plang','vaz'],i=K.findLastIndex(k=>t>=C[k]),u=t-C[K[i]],st=i===6&&u>1.7,ce=['gen','gen',u<1.15?'zice1':'zice2','ras','ras','fata',st?'stau':'ras','pleaca'][i],pl=i===6&&u>.3,Y=1300,s=.68,bum=i===0?u-.55:9,cr=bum>0&&bum<.7?sin(bum*60)*14*(1-bum/.7):0;
    cam((i===5?1.02+u*.02:1.02)*(1+.07*(1-eo(prog(u,0,.2))))+(i===0&&bum>0?.05*eo(prog(bum,0,.12)):0)+(i===4?.05*eio(prog(u,.2,1.4)):0),540+cr,1080+(i===4?16*eio(prog(u,.2,1.4)):0),()=>duo49(t,ce,eio(prog(u,.4,2.5)),()=>{
      const LUPTA=i===7&&u>1.35;
      // ANDRU: castronul îi rămâne pe cap
      const oala=i>0||bum>.42,cas=oala?()=>{G(0,(i===0?lerp(-420,0,eo(prog(bum,.42,.58))):0)+(i===1&&u<.3?-26*sin(u/.3*PI):0),i===1&&u<.4?sin(u*30)*.06:0,1,casca49);}:()=>{};
      const FB=[{eye:bum>.4?sq:bum>0?tiny:op,gx:-.8,mouth:bum>.4?'wobble':'flat',browUp:10},{eye:half,gx:-.8,mouth:sin(t*8)>0?'o':'flat'},{eye:op,gx:-.95,mouth:'flat',brow:u>1.1?.9:.3},{eye:u>.9?op:hap,gx:u>.9?-.9:0,mouth:u>.9?'flat':'laugh',brow:u>.9?.5:0},{eye:op,gx:-1,mouth:sin(t*9)>0?'o':'flat',brow:1},{eye:half,gx:-.8,mouth:'flat',brow:.6},pl?{eye:sq,mouth:'laugh',browUp:16}:{eye:op,gy:-.4,mouth:'wobble'},{eye:u<.35?inc:op,gx:-.9,mouth:LUPTA?'laugh':sin(t*13)>0?'laugh':'o',brow:1}][i];
      const FA=[bum>0?{eye:tiny,mouth:'laugh',browUp:26}:{eye:inc,mouth:'smile'},{eye:tiny,gx:.5,mouth:'wobble',browUp:18},{eye:u<1.15?hap:op,mouth:sin(t*12)>-.3?'laugh':'o',brow:u<1.15?0:.6,browUp:u<1.15?12:0},{eye:half,mouth:sin(t*8)>0?'smile':'o'},{eye:tiny,gx:.6,mouth:'wobble',browUp:20},{eye:op,gx:sin(t*2.4)*.8,gy:-.5,mouth:sin(t*9)>0?'o':'smile'},{eye:pl?tiny:op,gx:.95,mouth:pl?'o':'smile',browUp:pl?16:0},{eye:u<.35?tiny:op,gx:.95,mouth:LUPTA?'laugh':sin(t*13+1)>0?'laugh':'o',brow:1}][i];
      if(i<7){const lean=i===4?-.13*eio(prog(u,.1,.5)):pl?sin(t*9)*.05:0,sar=i===3?sari(u,2,18):0;
        apl49(795,Y-4+sar,s,lean,(x,y)=>B49(x,y,s,{sezi:1,v:pl?1:.4,fata:FB,haina:oala?umeri49:0,cap:()=>{if(pl)fantana49(t)();cas();},tine:()=>{cutie49(0,570,.95);if(pl)servet49(sin(t*8)>0?40:10,190,1.3,sin(t*14)*.2);},st:i===4?[-lerp(112,250,eo(prog(u,.1,.4))),lerp(585,240+sin(t*8)*20,eo(prog(u,.1,.4))),{m:'arata',cotul:[-lerp(322,345,eo(prog(u,.1,.4))),lerp(455,380,eo(prog(u,.1,.4)))]}]:pl?[-lerp(112,60,.5+.5*sin(t*8)),lerp(585,240,.5+.5*sin(t*8)),{m:'pumn',cotul:[-322,lerp(455,400,.5+.5*sin(t*8))]}]:[-112,585,{m:'rel',cotul:[-322,455]}],dr:pl?[78,214+sin(t*14)*6,{m:'pumn',cotul:[316,380]}]:[112,585,{m:'rel',cotul:[322,455]}]}),pl?sin(t*18)*.012:0);
        if(pl)zbor49(795,Y+360,t,7,1.6);
        const ob=q=>[q*lerp(128,152,eo(prog(bum,-.05,.1))),lerp(590,132+sin(t*22)*7,eo(prog(bum,-.05,.1))),{m:'desch',cotul:[q*322,lerp(455,338,eo(prog(bum,-.05,.1)))]}],as=i===0&&bum>0?-Math.abs(sin(clamp(bum/.5)*PI))*130+(bum>.5?-Math.abs(sin(t*20))*8:0):i===1?-Math.abs(sin(t*22))*4:0;
        const lA=i===4?-.16*eio(prog(u,.15,.6)):i===2?sin(t*2.6)*.09:i===5?-.05:0,sw=.5+.5*sin(t*3.2),jurat=i===2?(u<1.15?{st:[-30,390,{m:'desch',cotul:[-318,470]}],dr:[lerp(250,300,sw),lerp(130,90,sw),{m:'desch',cotul:[345,250]}]}:{st:jos(-1),dr:[20,390+sw*24,{m:'pumn',cotul:[318,470]}]}):{};
        apl49(285,Y+as,s,lA,(x,y)=>A49(x,y,s,{sezi:1,v:i===0||i===1?.2:.6,fata:FA,cap:i===4?sweat:0,...(i===0?{st:ob(-1),dr:ob(1),tine:()=>{if(bum<0)G(0,520,0,1,castron49);}}:i===2?jurat:i===3?{dr:[lerp(222,282,sw),150,{m:'arata',cotul:[343,320]}],st:jos(-1)}:i===5?{st:[-lerp(230,280,sw),250,{m:'desch',cotul:[-345,390]}],dr:[lerp(230,280,sw),250,{m:'desch',cotul:[345,390]}]}:{st:jos(-1),dr:jos(1)})}),i===0&&bum>0?-.06*sin(clamp(bum/.5)*PI):0);
        if(i===2)bula49(545,1165,u<1.15?172:112,u<1.15?'Te iubesc!':'Și EU!',-1);
        if(i===0&&bum>0){const X=n=>lerp(285,795,n);boabe49(34,j=>{const a=sin(j*7.3)*.5+.5,v=420+((j*61)%260),k=bum*1.35;return[285+(a*1150-330)*k*.85,Y+330-v*2.3*k+1500*k*k*.62,k*8+j];});if(bum<.42)G(lerp(285,795,bum/.42),Y+330-680*sin(bum/.42*PI*.72),bum*7.4,1,castron49);}
        if(i===0&&bum>0&&bum<.9)for(let j=0;j<8;j++){const a=-PI/2+(j-3.5)*.3;P(`M${285+Math.cos(a)*190},${Y+as+Math.sin(a)*190} L${285+Math.cos(a)*250},${Y+as+Math.sin(a)*250}`,null,13,'#fff');}}
      else{const k=eo(prog(u,.3,.5)),jm=u>.3?-Math.abs(sin(u*(LUPTA?9:13)))*(LUPTA?26:34):0,f=(t*1.45)%1,LV=q=>{const g=(q>0?f:(f+.5)%1),h=g<.3?eio(g/.3):g<.45?1:1-eio((g-.45)/.55);return h;},ha=LV(1),hb=LV(-1),Ys=1262,ss=.66;
        const brP=(q,h)=>[q*lerp(238,402,h),lerp(-34,130,h)-sin(h*PI)*50,{m:'pumn',cotul:[q*lerp(345,340,h),lerp(150,270,h)]}],pern=(q,h)=>()=>{if(LUPTA)G(q*lerp(222,505,h),lerp(-140,92,h)-sin(h*PI)*120,q*lerp(-.9,1.3,h),1,()=>perna49(0,0,0,.95));},arat=q=>[q*lerp(128,330,k),lerp(590,215+sin(t*16+q)*22,k),{m:'arata',cotul:[q*lerp(322,346,k),lerp(455,370,k)]}],cat=(q,h)=>LUPTA?-q*h*.12:q*.1*k;
        const EA=LUPTA&&hb>.75?{...FA,eye:sq,brow:0}:FA,EB=LUPTA&&ha>.75?{...FB,eye:sq,brow:0}:FB;
        apl49(LUPTA?770:760,Ys+jm,ss,LUPTA?.12*ha-.03:-.09*k,(x,y)=>B49(x,y,ss,{v:0,fata:EB,haina:umeri49,cap:()=>{if(u<1)lacrimi49(t)();G(0,0,LUPTA?.14*ha:0,1,casca49);},tine:pern(-1,hb),st:LUPTA?brP(-1,hb):arat(-1)}),LUPTA?.05*ha:0,0);
        apl49(LUPTA?310:320,Ys+(u>.3?-Math.abs(sin(u*(LUPTA?9:13)+1))*30:0),ss,LUPTA?-.12*hb+.03:.09*k,(x,y)=>A49(x,y,ss,{v:0,fata:EA,tine:pern(1,ha),dr:LUPTA?brP(1,ha):arat(1)}),LUPTA?.05*hb:0,0);
        if(LUPTA)pene49(t,540,1330,22);}}));
    caption([['Acum face pe',{s:'SURPRINSA.',f:YEL}],['Andru: „E abia',{s:'GENERICUL.”',f:YEL}],['Știe și',{s:'REPLICILE.',f:YEL}],['Andra: „O să',{s:'plece RADU.”',f:YEL}],['Andru: „De',{s:'unde ȘTII?”',f:YEL}],['Andra: „Are FAȚĂ',{s:'de plecat.”',f:YEL}],['Andru plânge.',{s:'Ei încă RÂD.',f:YEL}],['Amândoi:',{s:'„L-ai VĂZUT!”',f:YEL}]][i],t,C[K[i]]+.06,220,[116,116,124,120,124,112,120,122][i]);}
};
score=function({noise,tone,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],lul=[[60,64,67,64],[57,60,64,60],[53,57,60,57],[55,59,62,59]],dr=[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,56,59,64]];
  const sus=x=>[60,64,67,72].forEach((n,i)=>tone(x+i*.07,mid(n),.45,.17,'triangle')),jos=x=>[67,63,60].forEach((n,i)=>tone(x+i*.15,mid(n),.35,.26,'triangle')),pic=x=>tone(x,mid(48),.12,.2,'triangle'),oh=x=>{for(const n of[52,58,64])tone(x,mid(n),.8,.14,'sawtooth');},buf=x=>{noise(x,.09,.8,420,.8,160);tone(x,150,.12,.24,'sine',70);},scart=x=>{tone(x,240,.5,.24,'sawtooth',620);tone(x+.05,910,.4,.09,'sawtooth',1500);};
  music(.1,C.fara-.05,120,1.1,or);for(let i=0;i<4;i++)tone(.55+i*.21,mid(72+i*2),.12,.17,'triangle');for(let i=0;i<4;i++)tone(C.fara+.2+i*.55,mid(55+i),.2,.24,'square');
  for(let i=0;i<6;i++)pic(C.noapte+.25+i*.29);scart(C.scart);tone(C.scart+.2,mid(84),.2,.2,'sine');for(const x of[.75,1.3])tone(C.scart+x,92,.4,.18,'sawtooth',62);for(let i=0;i<3;i++)pic(C.scart+1.75+i*.24);
  music(C.unul+.05,C.toate-.05,150,1.2,dr);for(let i=0;i<5;i++){noise(C.unul+i*.56,.1,.4,1600,1,3400);tone(C.unul+i*.56+.06,mid(64+i*2),.2,.2,'square');}music(C.toate+.2,C.surp-.1,58,.8,lul);for(const x of[.3,.5,.95,1.15])tone(C.toate+x,2300,.09,.1,'sine',2900);
  music(C.surp+.02,C.surp+.5,88,.9,dr);oh(C.surp+.56);noise(C.surp+.56,.3,.7,700,.7,2600);for(let i=0;i<12;i++)noise(C.surp+.75+i*.06,.03,.4,1900,2,900);tone(C.surp+1.14,520,.5,.3,'triangle',300);jos(C.gen+.2);tone(C.gen+1,mid(41),.5,.26,'triangle');
  music(C.repl+.05,C.radu-.05,80,1.1,or);tone(C.repl+.15,mid(76),.4,.16,'sine');tone(C.repl+1.2,mid(55),.4,.22,'triangle');
  music(C.radu+.05,C.cum-.05,112,1,or);oh(C.cum+.08);tone(C.cum+.9,mid(43),.6,.26,'triangle');for(let i=0;i<5;i++)tone(C.fata+.15+i*.33,mid(72+i%2*3),.12,.15,'sine');
  music(C.plang+.05,C.plang+1.65,112,.9,or);for(const x of[.3,.75,1.2])tone(C.plang+x,620,.36,.17,'sine',330);tone(C.plang+1.7,190,.5,.3,'sawtooth',120);for(const x of[2.1,2.5])tone(C.plang+x,560,.3,.14,'sine',320);
  oh(C.vaz+.3);for(let i=0;i<4;i++)tone(C.vaz+.4+i*.22,mid(74+i%2*3),.12,.2,'square');for(let i=0;i<5;i++)buf(C.vaz+1.5+i*.345);music(C.vaz+1.3,C.acel-.05,168,1.2,or);
  noise(C.acel-.1,.5,.4,400,.8,3200);for(let i=0;i<2;i++)pic(C.acel+.2+i*.26);scart(C.acel+.75);noise(C.scos+.1,.35,.5,360,.7,900);sus(C.scos+.45);music(C.scos+.8,C.sez-.05,126,.9,dr);for(const x of[.9,1.7])tone(C.scos+x,92,.4,.16,'sawtooth',62);
  for(let i=0;i<6;i++)pic(C.sez+.2+i*.28);buf(C.lampi-.32);scart(C.lampi-.3);for(let i=0;i<8;i++)noise(C.lampi+.12+i*.06,.03,.35,1900,2,900);tone(C.lampi+.2,mid(84),.2,.18,'sine');tone(C.lampi+.26,520,.4,.24,'triangle',300);for(const x of[1.2,1.4])tone(C.lampi+x,mid(76+x*2),.14,.17,'sine');music(C.imp+.05,DUR-.35,112,1.4,or);sus(C.imp+.3);for(let i=0;i<4;i++)noise(C.imp+.85+i*.55,.04,.4,2100,1.4,1000);
  for(const k of['noapte','unul','surp','repl','fata','vaz','sez','imp'])noise(C[k]-.06,.2,.18,900,.8,4200);};
