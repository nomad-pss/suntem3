/* Episodul 48: Ce vrei să mâncăm? (Andra, Andru și un bucătar; de la 19:00 la 23:30, acasă)
   Andra vrea „orice”, dar refuză tot. Când Andru își face un sandviș doar pentru el, exact pe ăla îl voia. „Doar o gură” revine la final.
   Folosește ep2, ep3, andru, viu, brate (corpurile întregi). */
DUR=37.2;
CUT={orice:2.2,pizza:4.2,supa:6.2,roata:8.2,iar:10.6,prez:13,nu:15.4,chef:17.8,alt:20.2,sand:22.6,foame:25,gura:27.2,asta:29.4,asc:31.6,fin:33.6};
REPLICI=[];
const resp48=f=>{const k=sin(VT*2.1);G(0,640,0,[1+.005*k,1+.008*k],()=>G(0,-640,0,1,f));};
/* se leagănă ușor din tălpi (sau din șezut); v = cât de tare */
const viata48=(x,y,s,v,ph,jos,f)=>{const h=(jos?640:905)*s,b=Math.abs(sin(VT*4.2+ph));G(x,y+h,sin(VT*2.1+ph)*.035*v,[1+.012*b*v,1-.022*b*v],()=>f(0,-h));};
const om48=(cine,x,y,s,o={})=>viata48(x,y,s,o.v===undefined?.3:o.v,cine==='andra'?.4:2,o.sezi,(a,b)=>om(cine,a,b,s,o));
const A48=(x,y,s,o={})=>om48('andra',x,y,s,o),B48=(x,y,s,o={})=>om48('andru',x,y,s,{...o,fata:{glasses:1,...o.fata}});
/* bucătarul: bonetă înaltă; trist = se pleoștește */
const chef48=(x,y,s,o={})=>om48(2,x,y,s,{...o,p:{col:'#fff',dk:'#d9dcea',pant:'#4b4b55',pf:'#2b2438'},haina:()=>resp48(()=>{P('M0,276 L0,632',null,6);for(const y of[350,440,530])for(const q of[-1,1])E(q*46,y,11,11,'#4b4b55',4);P('M-96,196 Q0,262 96,196 L104,236 Q0,304 -104,236Z','#d9344a',7);P('M-14,262 L-56,330 L-4,300 L44,334 L18,262Z','#d9344a',7);}),
  cap:()=>{const k=o.trist||0;G(0,-120,-.5*k,[1+.1*k,1-.32*k],()=>P('M-124,0 C-146,-70 -196,-86 -186,-150 C-176,-214 -112,-226 -78,-196 C-50,-262 50,-262 78,-196 C112,-226 176,-214 186,-150 C196,-86 146,-70 124,0Z','#fff',9));R(-134,-142,268,56,14,'#fff',9);}});
const ceas48=(h,x=540,y=690)=>{R(x-150,y-62,300,124,24,'#2b2438',10);led(h,x,y,74,'#ff5d6c');};
/* ---------- MÂNCARE (centrul la 0,0; cam 200 lățime) ---------- */
const abur48=(t,y=-70)=>{for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;c.globalAlpha=sin(q*PI)*.8;P(`M${-46+i*46},${y-q*50} q14,-16 0,-32 q-14,-16 0,-32`,null,8,'#fff');c.globalAlpha=1;}};
const farf48=(w=112)=>{E(0,46,w,26,'#fff',8);E(0,42,w*.74,14,'#e4e8f2',0);};
const FEL48={
  pizza:()=>{P('M-92,-62 L92,-62 L4,96Z','#ffd25e',9);P('M-104,-84 Q0,-122 104,-84 Q112,-52 92,-50 Q0,-84 -92,-50 Q-112,-52 -104,-84Z','#d08a48',9);for(const[x,y]of[[-32,-34],[36,-30],[4,26]])E(x,y,19,18,'#e2483d',6);P('M-6,-26 l14,8 M22,8 l-10,12',null,7,'#3f9f62');},
  supa:t=>{E(0,-14,104,30,'#d9dfee',8);E(0,-10,86,21,'#f0a03c',0);E(-34,-12,11,6,'#e2622d',0);E(26,-6,11,6,'#e2622d',0);P('M-8,-16 l12,5 M44,-14 l10,4',null,6,'#3f9f62');P('M-104,-12 C-100,64 -54,84 0,84 C54,84 100,64 104,-12 Q92,20 0,20 Q-92,20 -104,-12Z','#5a8fd6',8);abur48(t||0,-34);},
  paste:()=>{farf48();P('M-80,40 C-84,-22 -40,-54 0,-54 C40,-54 84,-22 80,40 Q0,62 -80,40Z','#ffd873',8);P('M-60,26 q22,-40 50,-8 q24,30 58,-14 M-48,-6 q30,-34 54,0 q20,20 42,-4 M-20,-34 q22,-12 40,6',null,6,'#c98f2a');P('M-44,-28 C-36,-66 36,-66 44,-28 Q0,-6 -44,-28Z','#e2483d',7);},
  burger:()=>{R(-92,34,184,40,18,'#d9964f',8);P('M-100,30 q20,18 40,0 q20,18 40,0 q20,18 40,0 q20,18 40,0 q20,18 40,0 L96,12 L-96,12Z','#5fb85a',7);R(-94,-14,188,34,16,'#7a4630',8);P('M-90,-12 L90,-12 L50,16 L30,-12Z','#ffcf4a',5);P('M-96,-18 C-92,-92 92,-92 96,-18Z','#e0a055',8);for(const[x,y]of[[-40,-50],[0,-62],[40,-48]])E(x,y,7,4,'#fff3d0',0);},
  peste:()=>{farf48(120);P('M58,8 L112,-32 L104,8 L112,46Z','#7fa8c9',8);P('M-100,8 C-70,-52 24,-52 66,8 C24,60 -70,60 -100,8Z','#9cc4e0',8);E(-62,-4,8,9,INK,0);P('M-36,-24 q18,32 0,62 M-6,-16 q10,10 0,22 M20,-12 q10,10 0,20',null,6);},
  salata:()=>{P('M-88,-8 C-110,-60 -50,-86 -30,-60 C-14,-98 40,-96 44,-58 C80,-82 112,-44 88,-8Z','#6cc060',8);E(-34,-36,17,16,'#e2483d',6);E(38,-34,17,16,'#e2483d',6);P('M-104,-12 C-100,64 -54,84 0,84 C54,84 100,64 104,-12Z','#e9c08a',8);},
  pui:()=>{farf48(124);P('M-84,34 C-104,-36 -40,-72 14,-62 C76,-56 104,-14 84,34 Q0,60 -84,34Z','#d98a3c',8);P('M44,20 C30,-24 84,-38 96,0 L122,24 L108,40 L88,26 Q60,44 44,20Z','#c97a30',8);E(122,34,13,12,'#fff',6);P('M-54,-26 q22,-22 52,-20',null,8,'#f3bd74');},
  tort:()=>{farf48(116);P('M-76,40 L-76,-16 L76,-16 L76,40 Q0,56 -76,40Z','#ffe9c4',8);P('M-76,12 L76,12',null,10,'#e2708a');P('M-84,-14 Q-84,-46 0,-46 Q84,-46 84,-14 q-14,24 -28,2 q-14,26 -28,2 q-14,26 -28,2 q-14,26 -28,2 q-14,26 -28,0 q-14,18 -28,-8Z','#f08aa4',8);E(0,-60,18,17,'#e2483d',6);}};
/* sandvișul: k straturi puse; m = mușcat (0..1, dinspre stânga) */
function sand48(k=5,cad=0,m=0){const w=m?lerp(130,20,m):130,L=[()=>R(-130,30,260,42,18,'#d9a05c',8),()=>P('M-140,32 q20,-26 40,-8 q20,-22 40,-4 q20,-22 40,-4 q20,-22 40,-4 q20,-22 40,-4 q20,-16 40,8 q-20,26 -40,10 q-20,20 -40,4 q-20,20 -40,4 q-20,20 -40,4 q-20,20 -40,4 q-24,16 -40,-10Z','#63bd58',7),()=>P('M-126,4 L126,4 L96,34 L64,6 L-40,6 L-70,30Z','#ffcf4a',7),()=>{for(const x of[-78,0,78])E(x,-2,54,13,'#e8837c',7);},()=>{P('M-132,-6 C-140,-86 140,-86 132,-6Z','#e0a863',8);P('M-86,-40 q40,-22 90,-20',null,8,'#f6d49c');}];
  c.save();if(m){const a=130-2*w;c.clip(new Path2D(`M${a+30},-120 Q${a+70},-78 ${a+24},-46 Q${a+74},-14 ${a+26},20 Q${a+70},48 ${a+34},110 L200,110 L200,-120Z`));}
  L.forEach((f,i)=>{if(i<k)f();else if(i===k&&cad<1)G(0,-(1-cad)*230,0,1,f);});c.restore();}
const frunza48=()=>{P('M-46,14 q-10,-46 26,-42 q22,-30 44,-4 q34,2 24,40 q-10,30 -40,20 q-34,18 -54,-14Z','#63bd58',7);P('M-30,16 Q8,4 36,-10',null,5,'#3c8a3a');};
/* balonul cu ce propune Andru; x = tăiat de Andra */
function propun48(x,y,k,tai,fel,t){G(x,y,0,k,()=>{E(118,146,20,17,'#fff',7);E(86,112,30,25,'#fff',8);E(0,0,176,140,'#fff',9);G(0,6,sin(t*2)*.04,1.08,()=>FEL48[fel](t));if(tai>0){const a=clamp(tai*2),b=clamp(tai*2-1);for(const[w,s]of[[44,INK],[28,'#e8384f']]){P(`M-112,-92 L${lerp(-112,112,a)},${lerp(-92,92,a)}`,null,w,s);if(b>0)P(`M112,-92 L${lerp(112,-112,b)},${lerp(-92,92,b)}`,null,w,s);}}});}
/* ---------- CAMERA CU PODEA ---------- */
function camera48(t,h){living(t,{notree:1,night:1});c.fillStyle='#a5694a';c.fillRect(-500,1580,2100,1000);P('M-500,1580 L1600,1580',null,8);c.fillStyle='rgba(60,25,30,.14)';for(let i=0;i<5;i++)c.fillRect(-500,1660+i*96,2100,7);R(-500,1536,2100,44,0,'#f4e4d2',8);if(h)ceas48(h);}
const fot48=(x,y)=>{R(x-168,y+10,336,460,80,'#c2566b',9);R(x-150,y+370,300,190,36,'#d96c80',9);for(const q of[-1,1])R(x+q*160-44,y+262,88,310,40,'#d96c80',9);};
const papion48=()=>resp48(()=>{P('M0,262 L-74,222 L-74,306Z M0,262 L74,222 L74,306Z','#e8384f',8);R(-18,242,36,42,10,'#e8384f',7);});
/* roata: 6 feluri; a = unghiul; felul i e sus când a = -i*60° */
const RO48=['pizza','supa','paste','burger','peste','salata'],CR48=['#ff8f7a','#ffe36b','#8fd6c2','#ffb45e','#a9c8ff','#d6b3f2'];
function roata48(x,y,r,a,t,bat){P(`M${x-30},${y} L${x-150},${y+440} M${x+30},${y} L${x+150},${y+440}`,null,40);P(`M${x-30},${y} L${x-150},${y+440} M${x+30},${y} L${x+150},${y+440}`,null,24,'#8a5237');E(x,y,r+24,r+24,'#7d3759',10);
  G(x,y,a,1,()=>{for(let i=0;i<6;i++){const p=(i-.5)*PI/3-PI/2,q=p+PI/3;P(`M0,0 L${Math.cos(p)*r},${sin(p)*r} A${r},${r} 0 0 1 ${Math.cos(q)*r},${sin(q)*r}Z`,CR48[i],7);G(sin(i*PI/3)*r*.65,-Math.cos(i*PI/3)*r*.65,i*PI/3,.72,()=>FEL48[RO48[i]](t));}for(let i=0;i<12;i++)E(sin((i+.5)*PI/6)*(r+12),-Math.cos((i+.5)*PI/6)*(r+12),9,9,YEL,4);});
  E(x,y,38,38,'#fff',9);E(x,y,12,12,'#e8384f',0);G(x,y-r-44,bat,1,()=>P('M-36,-34 L36,-34 L0,62Z','#e8384f',9));}
/* tabla de prezentare: 0 = foamea și răbdarea, 1 = ce vrea Andra */
function tabla48(x,y,w,h,z,k){R(x-w/2-18,y-h/2-18,w+36,h+36,20,'#2b2438',9);R(x-w/2,y-h/2,w,h,8,'#fffdf4',6);P(`M${x-90},${y+h/2+20} L${x-140},${y+h/2+330} M${x+90},${y+h/2+20} L${x+140},${y+h/2+330}`,null,20);
  c.save();c.beginPath();c.rect(x-w/2,y-h/2,w,h);c.clip();
  if(!z){P(`M${x-240},${y-118} L${x-240},${y+160} L${x+240},${y+160}`,null,9);const L=(y0,y1,f)=>{const n=24,m=Math.max(1,Math.round(n*k));let d=`M${x-226},${y0}`;for(let i=1;i<=m;i++){const q=i/n;d+=` L${x-226+q*430},${lerp(y0,y1,q*q*(3-2*q))}`;}P(d,null,18,f);};L(y+130,y-90,'#e8384f');L(y-96,y+136,'#3f74c9');
    if(k>.7){txt('FOAMEA',x+142,y-160,42,{ol:0,f:'#e8384f'});txt('RĂBDAREA',x-128,y-160,42,{ol:0,f:'#3f74c9'});}}
  else{txt('CE VREA ANDRA',x,y-158,52,{ol:0,f:INK});const r=112,X=x-140,Y=y+36,a=-PI/2,b=a+.24;E(X,Y,r,r,'#e8384f',8);P(`M${X},${Y} L${X+Math.cos(a)*r},${Y+sin(a)*r} A${r},${r} 0 0 1 ${X+Math.cos(b)*r},${Y+sin(b)*r}Z`,YEL,7);
    R(x+2,y-52,44,44,8,YEL,6);txt('orice',x+62,y-30,48,{ol:0,f:INK,al:'left'});R(x+2,y+36,44,44,8,'#e8384f',6);txt('dar nu',x+62,y+42,48,{ol:0,f:INK,al:'left'});txt('asta',x+62,y+92,48,{ol:0,f:INK,al:'left'});}
  c.restore();}
const clopot48=(x,y,r=0)=>G(x,y,r,1,()=>{P('M-140,60 C-140,-90 140,-90 140,60 Q0,86 -140,60Z','#cfd6e4',9);P('M-98,14 Q-84,-36 -34,-46',null,12,'#fff');E(0,-64,20,18,'#b3bccf',8);});
/* dulapul deschis: interiorul → hainele → cine e înăuntru → rama; ușile stau deschise în lături */
function dulap48(k,f){R(260,790,560,850,10,'#3d2430',9);c.save();c.beginPath();c.rect(266,796,548,838);c.clip();c.fillStyle='#54323c';c.fillRect(290,810,500,770);P('M260,1580 L290,1560 L790,1560 L820,1580',null,6,'#2a1822');P('M266,850 L814,850',null,18,'#b9b2c9');
  for(const[x,w,h,q]of[[318,96,560,'#f2b632'],[405,84,470,'#e2708a'],[690,88,500,'#5a8fd6'],[770,96,580,'#7fb58a']]){P(`M${x},852 q0,22 0,30`,null,8);P(`M${x-10},882 L${x-w/2},930 L${x-w*.6},${880+h} L${x+w*.6},${880+h} L${x+w/2},930 L${x+10},882Z`,q,8);}
  f();c.restore();R(260,790,560,850,10,null,16);R(260,790,560,850,10,null,8,'#a5633f');
  if(k)for(const q of[-1,1]){const x=540+q*280,X=x+q*150*k;P(`M${x},790 L${X},752 L${X},1700 L${x},1640Z`,'#b5714e',9);P(`M${lerp(x,X,.2)},${850} L${lerp(x,X,.8)},${826} L${lerp(x,X,.8)},${1180} L${lerp(x,X,.2)},${1170}Z`,null,6,'#7f4a32');E(lerp(x,X,.84),1250,8,14,'#ffd34d',5);}}

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT,hap=['happy','happy'],tiny=['tiny','tiny'],half=['half','half'],op=['open','open'],inc=['closed','closed'];
  const wag=t=>[lerp(215,268,.5+.5*sin(t*7)),130,{m:'arata',cotul:[340,280]}];
  if(t<C.roata){const n=t<C.orice?0:t<C.pizza?1:t<C.supa?2:3,t0=[0,C.orice,C.pizza,C.supa][n],u=t-t0,no=n>1&&u>.8,s=.72;
    shotCam(u,540,1080,1.02,()=>{living(t,{notree:1,night:1});sofa();ceas48(['19:00','19:00','19:05','19:10'][n]);
      A48(265,1105,s,{sezi:1,v:n===1?.8:.4,fata:n===0?{eye:op,gx:.7,mouth:'smile'}:n===1?{eye:hap,mouth:'laugh',browUp:10}:no?{eye:inc,mouth:'flat',brow:-.2}:{eye:op,gx:.5,gy:-.4,mouth:'o'},...(n===1?{dr:[lerp(210,285,.5+.5*sin(t*3)),215,{m:'desch',cotul:[345,345]}],st:[-lerp(210,285,.5+.5*sin(t*3)),215,{m:'desch',cotul:[-345,345]}]}:no?{dr:wag(t)}:{})});
      B48(815,1100,s,{sezi:1,v:n===0?.7:.3,fata:n===0?{eye:op,gx:-.8,mouth:'smile',browUp:12}:n===1?{eye:hap,mouth:'proud'}:no?{eye:n===3?half:op,gx:-.7,mouth:'flat'}:{eye:op,gx:-.6,gy:-.5,mouth:'laugh',browUp:12},...(n===0||(n>1&&!no)?{st:[-265,250+sin(t*2.4)*18,{m:'desch',cotul:[-345,380]}]}:{})});
      if(n>1)propun48(540,900,back(prog(u,.08,.35)),prog(u,.85,1.15),n===2?'pizza':'supa',t);});
    caption([['Andru: „Ce vrei',{s:'să MÂNCĂM?”',f:YEL}],['Andra:',{s:'„ORICE.”',f:YEL}],['„Pizza?”',{s:'„NU pizza.”',f:YEL}],['„Supă?”',{s:'„Nici SUPĂ.”',f:YEL}]][n],t,t0+.06,240,[118,140,132,132][n]);}
  else if(t<C.prez){const z=t>=C.iar,u=t-(z?C.iar:C.roata),q=prog(u,z?.7:.45,z?2:1.7),e=1-Math.pow(1-q,3),a=z?-PI/3+(e-1)*PI*4:(e-1)*PI*6,w=q>0&&q<1,trag=eio(prog(u,z?.45:.2,z?.8:.55))*(1-eio(prog(u,z?1:.8,z?1.5:1.3))),gata=q>=1;
    shotCam(u,540,1080,1.02,()=>{camera48(t,'19:30');
      roata48(575,1175,235,a,t,w?-Math.abs(sin(a*3))*.35*(1-q*.6):0);fot48(180,1120);A48(180,1130,.62,{sezi:1,fata:z?(gata?{eye:half,gx:.8,mouth:'flat'}:{eye:inc,mouth:'flat'}):{eye:op,gx:.8,mouth:gata?'flat':'o'},...(z&&u<1.1?{dr:[lerp(230,275,.5+.5*sin(t*7)),200,{m:'arata',cotul:[345,330]}]}:{})});
      B48(925,1110,.66,{haina:papion48,v:.6,fata:{eye:gata?(z?half:hap):op,gx:-.7,mouth:gata?(z?'flat':'laugh'):'smile',browUp:gata&&!z?14:4},st:[lerp(-236,-250,trag),lerp(210,430,trag),{m:'rel',cotul:[-342,lerp(330,360,trag)]}],...(gata&&!z?{dr:[230,40,{m:'desch',cotul:[340,220]}]}:{})});});
    caption(z?['Andra: „Mai',{s:'dă O DATĂ.”',f:YEL}]:['Andru aduce',{s:'o ROATĂ.',f:YEL}],t,(z?C.iar:C.roata)+.06,240,z?122:136);}
  else if(t<C.chef){const z=t>=C.nu,u=t-(z?C.nu:C.prez);shotCam(u,540,1080,1.02,()=>{camera48(t,'20:15');tabla48(505,1010,560,430,z,eio(prog(u,.3,1.5)));
      B48(930,1120,.64,{haina:papion48,v:.5,fata:{eye:z?(u>.8?half:op):op,gx:-.7,mouth:z?'flat':'laugh',browUp:z?0:10},tine:()=>P(`M-206,${190+sin(t*2.2)*26} L-330,${(z?60:-20)+sin(t*2.2)*40}`,null,16,'#8a5237'),st:[-206,206+sin(t*2.2)*26,{m:'pumn',cotul:[-340,340]}]});
      fot48(190,1210);A48(190,1220,.6,{sezi:1,v:.5,fata:z?{eye:hap,mouth:'smile'}:{eye:op,gx:.6,gy:-.6,mouth:'o'},...(z?{dr:[lerp(225,270,.5+.5*sin(t*6)),170,{m:'arata',cotul:[345,310]}]}:{})});});
    caption(z?['„Frumos.',{s:'Dar NU asta.”',f:YEL}]:['Face și o',{s:'PREZENTARE.',f:YEL}],t,(z?C.nu:C.prez)+.06,240,126);}
  else if(t<C.sand){const z=t>=C.alt,u=t-(z?C.alt:C.chef),k=z?1:eio(prog(u,.8,1.5)),tr=z?eio(prog(u,.7,1.3)):0,jos=z?eio(prog(u,.7,1.4)):0;shotCam(u,540,1080,1.02,()=>{camera48(t,'21:00');
      A48(160,1105,.62,{v:.4,fata:z?{eye:hap,mouth:'smile',brow:0}:{eye:op,gx:.6,gy:.6,mouth:k>.6?'o':'smile'},...(z?{dr:[250,lerp(330,300,.5+.5*sin(t*3)),{m:'desch',cotul:[340,420]}]}:{})});
      B48(925,1100,.64,{v:.4,fata:{eye:z?(u>.7?tiny:hap):hap,gx:-.6,mouth:z?(u>.7?'wobble':'smile'):'laugh'},...(z?{}:{st:[-240,240+sin(t*2.5)*20,{m:'desch',cotul:[-342,370]}]})});
      const kk=k*(1-jos),hx=lerp(397,372,kk),hy=lerp(520,130,kk),COT=[lerp(350,362,kk),lerp(370,312,kk)];
      table(1540);for(const[x,f,s]of[[42,'burger',1],[1040,'peste',1],[262,'pui',1],[818,'tort',1]])G(x,1498,0,s,()=>FEL48[f](t));if(kk>.6)G(262,1440,0,1,()=>abur48(t));
      G(0,0,0,1,()=>{const b={fata:z?{eye:u>.7?tiny:hap,gx:-.6,mouth:u>.7?'wobble':'smile',browUp:u>.7?16:0}:{eye:hap,mouth:'proud'},trist:tr};
        c.save();c.beginPath();c.rect(-500,-500,2100,2036);c.clip();chef48(540,1060,.7,{...b,v:0,st:[-hx,hy,{m:'pumn',cotul:[-COT[0],COT[1]]}],dr:[hx,hy,{m:'pumn',cotul:COT}],tine:()=>{for(const q of[-1,1])G(q*hx,hy+74,q*.12*kk,1.28,()=>clopot48(0,0));}});c.restore();});G(540,1478,0,1,()=>FEL48.supa(t));});
    caption(z?['Andra: „Altceva',{s:'N-AVEȚI?”',f:YEL}]:['Andru aduce',{s:'un BUCĂTAR.',f:YEL}],t,(z?C.alt:C.chef)+.06,240,z?116:130);}
  else if(t<C.gura){const z=t>=C.foame,u=t-(z?C.foame:C.sand),v=z?9:u,n=Math.min(5,1+Math.floor(clamp((v-.4)/1.5)*4.001)),cad=v>=1.9?1:eo(clamp(((v-.4)/.375)%1*1.6));shotCam(u,540,1080,1.02,()=>{camera48(t,'22:30');fot48(150,1150);chef48(150,1160,.56,{sezi:1,trist:1,v:.2,fata:{eye:half,mouth:'wobble'}});
      A48(890,1090,.68,{v:.5,fata:z?{eye:inc,mouth:'smile',brow:0}:{eye:op,gx:-.6,gy:.3,mouth:'flat'},...(z?{st:[-lerp(215,285,.5+.5*sin(t*4)),190,{m:'desch',cotul:[-345,330]}]}:{})});
      B48(530,1080,.7,{fata:{eye:z?half:op,gx:z?.7:0,gy:z?0:.8,mouth:z?'flat':'smile'},st:[-185,520,{m:'rel',cotul:[-330,450]}],dr:z?[185,520,{m:'rel',cotul:[330,450]}]:[lerp(170,120,cad),lerp(330,470,cad),{m:'rel',cotul:[338,430]}]});
      table(1540);E(530,1552,215,34,'#fff',9);E(530,1546,160,20,'#e4e8f2',0);G(530,1482,0,1.05,()=>sand48(n>=5?5:n,n>=5?1:cad));});
    caption(z?['Andra: „Mie nu',{s:'mi-e FOAME.”',f:YEL}]:['Andru: „Îmi fac',{s:'un SANDVIȘ.”',f:YEL}],t,(z?C.foame:C.sand)+.06,240,118);}
  else if(t<C.asc){const z=t>=C.asta,u=t-(z?C.asta:C.gura),k=eio(prog(u,.3,1.5)),m=z?.16+.34*prog(u,.3,1.9):0,ch=sin(t*11);shotCam(u,540,1080,1.02,()=>{living(t,{notree:1,night:1});sofa();ceas48('22:40');
      if(!z){B48(720,1100,.74,{sezi:1,fata:{eye:k>.5?tiny:hap,gx:-.8,mouth:k>.5?'flat':'o'},tine:()=>G(0,310,0,.95,()=>sand48()),st:[-112,330,{m:'rel',cotul:[-322,430]}],dr:[112,330,{m:'rel',cotul:[322,430]}]});
        A48(lerp(190,345,k),lerp(1110,1125,k),.74,{sezi:1,r:lerp(0,.09,k),v:.2,fata:{eye:op,gx:1,gy:.6,mouth:k>.5?'drool':'smile',browUp:10}});}
      else{B48(800,1110,.74,{sezi:1,v:.1,fata:{eye:tiny,gx:-.1,gy:.8,mouth:'wobble',browUp:14},tine:()=>G(0,370,sin(t*2)*.08,1,frunza48),st:[-150,520,{m:'pumn',cotul:[-322,455]}],dr:[34,392,{m:'pumn',cotul:[318,470]}]});
        A48(300,1100,.76,{sezi:1,v:1,fata:{eye:hap,mouth:ch>0?'laugh':'smile',brow:0},tine:()=>{G(14,262,.03*ch,1.12,()=>sand48(5,1,m));for(let i=0;i<5;i++){const q=(t*1.1+i*.21)%1;E(-60+i*34,190+q*260,7,6,'#d9a05c',3);}},st:[-34,318,{m:'rel',cotul:[-312,430]}],dr:[146,280,{m:'rel',cotul:[330,410]}]});}});
    caption(z?['Andra:',{s:'„ASTA voiam!”',f:YEL}]:['Andra: „Doar',{s:'o GURĂ…”',f:YEL}],t,(z?C.asta:C.gura)+.06,240,z?116:136);}
  else{const z=t>=C.fin,u=t-(z?C.fin:C.asc);
    if(!z)shotCam(u,540,1090,1.32,()=>{dulap48(0,()=>{B48(540,1010,.66,{sezi:1,v:.2,fata:{eye:op,gx:sin(t*1.8)*.9,mouth:sin(t*9)>0?'smile':'flat'},tine:()=>G(0,312,0,.9,()=>sand48(5,1,.12)),st:[-100,332,{m:'rel',cotul:[-322,430]}],dr:[108,332,{m:'rel',cotul:[322,430]}]});const g=c.createRadialGradient(540,1130,60,540,1130,430);g.addColorStop(0,'rgba(20,8,40,0)');g.addColorStop(1,'rgba(20,8,40,.86)');c.fillStyle=g;c.fillRect(200,760,700,920);});});
    else{const k=eio(prog(u,.35,1.05)),r=eio(prog(u,1.7,2.3)),luat=u>=1.7;shotCam(u,540,1080,1.02,()=>{camera48(t,'23:30');dulap48(eo(prog(u,0,.3))*.99+.01,()=>{B48(540,985,.66,{sezi:1,v:.1,fata:{eye:tiny,mouth:luat?'wobble':'o',gy:luat?.7:0,gx:luat?0:sin(t*5)*.7,browUp:16},tine:()=>{if(!luat)G(0,312,0,.9,()=>sand48(5,1,.12));else G(0,350,sin(t*2)*.08,1,frunza48);},st:luat?[-150,520,{m:'pumn',cotul:[-322,455]}]:[-100,332,{m:'rel',cotul:[-322,430]}],dr:luat?[34,372,{m:'pumn',cotul:[318,470]}]:[108,332,{m:'rel',cotul:[322,430]}]});});
      const jum=q=>()=>{if(luat){const hx=q*lerp(lerp(262,470,k),150,r),hy=lerp(lerp(676,130,k),250,r);c.save();G(hx+q*10,hy-10,0,.95,()=>{const p=new Path2D(q>0?'M-150,-110 L-10,-110 L6,-60 L-14,-20 L8,20 L-10,100 L-150,100Z':'M150,-110 L-10,-110 L6,-60 L-14,-20 L8,20 L-10,100 L150,100Z');c.clip(p);sand48();});c.restore();}};
      const M=q=>[q*lerp(lerp(262,470,k),150,r),lerp(lerp(676,130,k),250,r),{m:'rel',cotul:[q*lerp(lerp(305,340,k),322,r),lerp(lerp(485,235,k),420,r)]}],F={eye:r>.6?hap:op,gy:.2,mouth:r>.6?'laugh':'drool',browUp:8};
      A48(150,1100,.66,{v:.4,fata:{...F,gx:.9},tine:jum(1),dr:M(1)});chef48(930,1100,.66,{v:.4,fata:{...F,gx:-.9},tine:jum(-1),st:M(-1)});});}
    caption(z?['Andra: „Doar',{s:'o GURĂ!”',f:YEL}]:['Al doilea,',{s:'pe ASCUNS.',f:YEL}],t,(z?C.fin:C.asc)+.06,240,136);}
};
score=function({noise,tone,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],lul=[[60,64,67,64],[57,60,64,60],[53,57,60,57],[55,59,62,59]];
  const sus=x=>[60,64,67,72].forEach((n,i)=>tone(x+i*.07,mid(n),.45,.17,'triangle')),jos=x=>[67,63,60].forEach((n,i)=>tone(x+i*.15,mid(n),.35,.26,'triangle')),nu=x=>{tone(x,150,.16,.22,'square',120);tone(x+.2,130,.26,.22,'square',95);},cront=x=>{for(let i=0;i<3;i++)noise(x+i*.09,.05,.55,2100-i*300,1.3,900);};
  music(.1,C.orice-.05,96,1,or);sus(C.orice+.1);music(C.orice+.45,C.pizza-.05,96,1,or);
  for(const x of[C.pizza,C.supa]){tone(x+.1,420,.18,.18,'sine',820);nu(x+.88);}
  music(C.roata+.05,C.roata+.45,132,1.1,or);for(const[a,b,n]of[[C.roata+.45,C.roata+1.7,18],[C.iar+.7,C.iar+2,12]])for(let i=0;i<=n;i++){const x=a+(b-a)*(1-Math.pow(1-i/n,1/3));noise(x,.025,.55,2500,2,1800);}sus(C.roata+1.75);jos(C.iar+2.02);tone(C.iar+.1,mid(50),.4,.2,'triangle');
  music(C.prez+.05,C.nu-.05,108,1,or);for(let i=0;i<8;i++)tone(C.prez+.35+i*.14,300+i*46,.1,.1,'sine');noise(C.nu+.02,.09,.4,1800,1,3200);nu(C.nu+.95);
  music(C.chef+.05,C.chef+.8,120,1.1,or);tone(C.chef+1.15,mid(84),.8,.16,'sine');tone(C.chef+1.2,mid(88),.9,.12,'sine');sus(C.chef+1.35);jos(C.alt+.75);tone(C.alt+1.4,320,.7,.16,'sine',150);
  music(C.sand+.05,C.foame-.05,88,.9,or);for(let i=0;i<4;i++)noise(C.sand+.6+i*.375,.05,.6,520,.9,260);tone(C.foame+.9,85,.7,.3,'sawtooth',58);
  for(let i=0;i<5;i++)tone(C.gura+.35+i*.26,mid(48+i),.22,.2,'triangle');cront(C.asta+.05);cront(C.asta+.7);cront(C.asta+1.3);music(C.asta+.35,C.asc-.05,132,1.2,or);
  music(C.asc+.1,C.fin-.05,66,.9,lul);for(const x of[.4,1,1.6])cront(C.asc+x);
  noise(C.fin+.02,.25,.55,320,.8,900);tone(C.fin+.3,mid(76),.3,.18,'triangle');cront(C.fin+1.7);tone(C.fin+1.75,320,.8,.2,'triangle',140);[60,64,67,72,76].forEach((n,i)=>tone(C.fin+2.3+i*.07,mid(n),.6,.17,'triangle'));
  for(const k of['roata','prez','chef','sand','gura','asc','fin'])noise(C[k]-.06,.2,.18,900,.8,4200);};
