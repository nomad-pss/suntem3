const W=1080,H=1920,FPS=30;let DUR=17.4,score=null;
const INK='#2b1b33',SKIN='#ffd9bd',HOOD='#f2b632',HOODD='#d6952a',HAIR='#6b3f33';let ARM=HOOD;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, eo=x=>1-Math.pow(1-x,3);
const back=x=>1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const lerp=(a,b,x)=>a+(b-a)*x, sin=Math.sin, PI=Math.PI;
let c;
function G(x,y,r,s,f){c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(s[0],s[1]);else if(s!==1)c.scale(s,s);f();c.restore();}
function P(d,fill,lw=7,st=INK){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p);}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.lineJoin=c.lineCap='round';c.stroke(p);}}
function E(x,y,a,b,fill,lw=7,r=0,st=INK){c.beginPath();c.ellipse(x,y,a,b,r,0,7);if(fill){c.fillStyle=fill;c.fill();}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke();}}
function R(x,y,w,h,r,fill,lw=7,st=INK){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill();}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke();}}
function cam(z,cx,cy,f){G(W/2,H/2,0,z,()=>{c.translate(-cx,-cy);f();});}
function txt(s,x,y,size,o={}){c.font=`900 ${size}px "Segoe UI Black","Segoe UI"`;c.textAlign=o.al||'center';c.textBaseline='middle';c.lineJoin='round';
  if(o.ol!==0){c.lineWidth=o.ol||size*.26;c.strokeStyle=o.st||'#1a1026';c.strokeText(s,x,y);}c.fillStyle=o.f||'#fff';c.fillText(s,x,y);}
function caption(lines,t,t0,y=300,size=84){const k=t0<=0?1:back(prog(t,t0,t0+.22));if(k<=0.01)return;
  G(W/2,y,0,k,()=>lines.forEach((l,i)=>txt(l.s||l,0,i*size*1.22,size,{f:l.f})));}
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
function led(str,x,y,h,col){const w=h*.52,g=h*.2,th=h*.13;let tot=0;for(const ch of str)tot+=ch===':'?th*2.2:w+g;tot-=g;let px=x-tot/2;
  c.lineCap='round';c.lineWidth=th;
  for(const ch of str){if(ch===':'){c.fillStyle=col;for(const q of[-.2,.2]){c.beginPath();c.arc(px+th*.35,y+q*h,th*.62,0,7);c.fill();}px+=th*2.2;continue;}
    const a=th*.5,t=y-h/2,b=y+h/2,S={a:[a,0,w-a,0],g:[a,.5,w-a,.5],d:[a,1,w-a,1],f:[0,.07,0,.43],b:[w,.07,w,.43],e:[0,.57,0,.93],c:[w,.57,w,.93]};
    c.strokeStyle=col;for(const s of SEG[ch]){const q=S[s];c.beginPath();c.moveTo(px+q[0],lerp(t,b,q[1]));c.lineTo(px+q[2],lerp(t,b,q[3]));c.stroke();}px+=w+g;}}

/* ---------- HEAD ---------- */
/* cât e de deformată gura: lățime, înălțime, înclinare (o schimbă viu.js) */
let GURA=[1,1,0];
function eye(x,y,o,side){const k=o.eye[side],gx=(o.gx||0)*12,gy=(o.gy||0)*12;
  if(k==='closed'){P(`M${x-36},${y} Q${x},${y+34} ${x+36},${y}`,null,9);P(`M${side?x+34:x-34},${y+3} l${side?12:-12},10`,null,7);return;}
  if(k==='happy'){P(`M${x-36},${y+12} Q${x},${y-38} ${x+36},${y+12}`,null,10);return;}
  if(k==='squeeze'){const d=side?1:-1;P(`M${x+d*32},${y-26} L${x-d*26},${y} L${x+d*32},${y+26}`,null,10);return;}
  const big=k==='tiny'?1.22:1;c.save();c.beginPath();c.ellipse(x,y,37*big,46*big,0,0,7);c.fillStyle='#fff';c.fill();c.clip();
  if(k==='tiny'){E(x+gx,y+gy,9,11,'#3a2030',0);}
  else{E(x+gx,y+gy+3,28,36,o.iris||'#7a4527',0);E(x+gx,y+gy+14,20,20,'#b87442',0);E(x+gx,y+gy,15,21,'#2a1520',0);E(x+gx-10,y+gy-14,10,12,'#fff',0);E(x+gx+11,y+gy+14,5,6,'#fff',0);}
  const lid=k==='half'?.55:k==='sleepy'?.72:0;if(lid){c.fillStyle=o.lid||'#efbfa4';c.fillRect(x-60,y-60,120,14+92*lid);}
  c.restore();E(x,y,37*big,46*big,null,5);
  if(lid){const yy=y-46+92*lid;P(`M${x-36},${yy} L${x+36},${yy}`,null,9);}
  else P(`M${x-38*big},${y-18} Q${x},${y-64*big} ${x+38*big},${y-18}`,null,11);
}
function head(o){const hair=o.hair||HAIR,skin=o.skin||SKIN,wild=o.wild||0,st=o.style||'bun';o.eye=o.eye||['open','open'];
  if(st==='bun'){
    G(20,-228,(o.bun||0)+wild*.35,1,()=>{E(0,0,80,66,hair);P('M-45,-10 Q0,-50 48,-6',null,5);P('M-30,22 Q10,-8 50,24',null,5);P('M-60,-40 q-26,-22 -20,-44 M30,-60 q8,-30 34,-32',null,6,hair);});
    P('M-165,-30 C-190,-215 190,-215 165,-30 C172,60 165,105 138,130 L-138,130 C-165,105 -172,60 -165,-30Z',hair);
    if(wild)for(const[a,b,x,y]of[[-160,-60,-236,-96],[-168,0,-244,14],[160,-70,232,-124],[168,5,250,-8],[-110,-150,-168,-226],[110,-155,150,-238]])P(`M${a},${b-22} Q${(a+x)/2},${(b+y)/2-18} ${x},${y} Q${(a+x)/2},${(b+y)/2+14} ${a},${b+22}`,hair,6);
  }else if(st==='curly'){for(let i=0;i<11;i++){const a=PI*.86+i*PI*1.28/10;E(Math.cos(a)*158,-20+sin(a)*150,56,56,hair,6);}E(0,-50,150,130,hair,0);}
  else P('M-156,10 C-180,-205 180,-205 156,10Z',hair);
  E(-146,28,24,32,skin,6);E(146,28,24,32,skin,6);
  P('M-142,-30 C-150,95 -78,166 0,168 C78,166 150,95 142,-30 C130,-165 -130,-165 -142,-30Z',skin);
  if(o.under)o.under();
  E(-92,86,30,17,o.blush||'rgba(255,120,120,.45)',0);E(92,86,30,17,o.blush||'rgba(255,120,120,.45)',0);
  if(o.bags){for(const s of[-1,1]){P(`M${s*62-38},58 Q${s*62},104 ${s*62+38},58 Q${s*62},84 ${s*62-38},58Z`,'rgba(110,70,130,.62)',0);P(`M${s*62-30},76 Q${s*62},98 ${s*62+30},76`,null,4,'#8a5c86');}}
  eye(-62,26,o,0);eye(62,26,o,1);
  const bt=o.brow||0,by=-46-(o.browUp||0);
  P(`M-96,${by-bt*14} Q-62,${by-16} -30,${by+bt*14}`,null,10,st==='bun'?'#4a2823':INK);P(`M96,${by-bt*14} Q62,${by-16} 30,${by+bt*14}`,null,10,st==='bun'?'#4a2823':INK);
  P('M-4,76 q8,8 12,-1',null,5,'#c98268');
  const m=o.mouth||'smile';G(0,118,GURA[2],[GURA[0],GURA[1]],()=>{c.translate(0,-118);
  if(m==='smile')P('M-34,104 Q0,136 34,104',null,8);
  if(m==='proud')P('M-40,102 Q-4,136 42,94 q8,-2 9,6',null,8);
  if(m==='laugh'){P('M-44,98 Q0,90 44,98 Q36,152 0,152 Q-36,152 -44,98Z','#8c2c3c');P('M-22,140 Q0,122 22,140 Q0,152 -22,140Z','#ff8d8d',0);}
  if(m==='flat')P('M-24,116 L24,116',null,8);
  if(m==='o')E(0,120,17,21,'#8c2c3c');
  if(m==='wow')E(0,118,11,12,'#8c2c3c',6);
  if(m==='wobble')P('M-42,120 q10,-16 21,0 t21,0 t21,0 t21,0',null,8);
  if(m==='det')P('M-30,120 Q0,102 30,120',null,9);
  if(m==='drool'){P('M-22,114 Q0,104 22,114 Q0,136 -22,114Z','#8c2c3c');P('M20,118 q10,26 0,34 q-10,-8 0,-34','#a8e0ff',4);}});
  if(st==='bun'){P('M-160,10 C-182,-198 182,-198 160,10 C150,-46 132,-82 104,-106 C92,-74 62,-58 22,-54 C42,-76 50,-94 47,-112 C8,-70 -58,-46 -108,-54 C-134,-42 -150,-20 -160,10Z',hair);
    P('M-112,-112 Q-60,-152 10,-150',null,9,'rgba(255,205,170,.45)');}
  else if(st==='short')P('M-152,-10 C-170,-190 170,-190 152,-10 C140,-70 110,-92 70,-92 C20,-84 -60,-84 -110,-84 C-136,-66 -146,-40 -152,-10Z',hair);
  else if(st==='curly')for(let i=0;i<5;i++)E(-100+i*50,-108-(i%2)*12,40,34,hair,6);
  if(st==='short'&&o.stache)P('M0,94 C-30,78 -60,90 -66,112 C-40,108 -16,112 0,104 C16,112 40,108 66,112 C60,90 30,78 0,94Z',hair,5);
  if(o.glasses){c.globalAlpha=.25;E(-62,28,52,50,'#fff',0);E(62,28,52,50,'#fff',0);c.globalAlpha=1;E(-62,28,52,50,null,7);E(62,28,52,50,null,7);P('M-12,24 q12,-10 24,0',null,7);}
}
function torso(col=HOOD,dk=HOODD,hood=true,L=760){if(hood)P('M-165,235 C-185,110 185,110 165,235 Q0,300 -165,235Z',dk);R(-44,130,88,90,30,'#f0bd9d',6);
  P(`M-95,205 C-190,222 -250,262 -264,360 L${-264-(L-360)*.06},${L-40} Q${-260-(L-360)*.06},${L} -220,${L} L220,${L} Q${260+(L-360)*.06},${L} ${264+(L-360)*.06},${L-40} L264,360 C250,262 190,222 95,205 Q0,278 -95,205Z`,col);
  if(hood)P('M-46,246 q-6,50 2,86 M46,246 q8,46 0,74',null,7,'#fff3d0');}
function phoneBack(){R(-72,-122,144,244,26,'#39305a');R(-54,-104,54,62,16,'#231c3c',5);E(-36,-84,9,9,'#7fa8d8',0);E(-18,-62,9,9,'#7fa8d8',0);E(26,20,18,18,'#ff8fb0',0);}
function arm(x1,y1,x2,y2,bx=0,by=0){for(const[w,s]of[[92,INK],[78,ARM]]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=s;c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2+bx,(y1+y2)/2+by,x2,y2);c.stroke();}}
function hand(x,y,r=0){G(x,y,r,1,()=>{E(0,0,38,32,SKIN);P('M-16,-8 q14,4 18,-2 M-16,8 q14,4 18,-2',null,4);});}
function holdPhone(y=350,r=0){arm(-222,330,-112,y+50,-50,70);arm(222,330,112,y+50,50,70);G(0,y,r,1,phoneBack);hand(-82,y+30);hand(82,y+30,PI);}

/* ---------- CAT ---------- */
/* ochiul face parte din blană: migdală cu colțul din afară ridicat; pleoapa e chiar blana, deci se conturează doar deschiderea
   (gros sus, subțire și în culoarea dungilor jos). d = partea, j = cât judecă (coboară pleoapa), J = înclinarea ei */
/* o.ochi: 'inchis' | 'fericit' (sau [stânga, dreapta]): se desenează DOAR ochiul închis, nu un petic peste cel deschis */
function ochiPisica(d,j,J,o,CS){const m=Array.isArray(o.ochi)?o.ochi[d>0?1:0]:o.ochi;if(m==='inchis'){P('M-32,-2 Q0,24 32,-2',null,10);return;}if(m==='fericit'){P('M-32,12 Q0,-28 32,12',null,10);E(d*34,42,22,13,'rgba(255,120,130,.5)',0);return;}
  const rx=39,l=-39+37*j+(o.shock?-6:0),sus=[],jos=[];
  for(let i=0;i<=36;i++){const x=-rx+i*rx/18,k=Math.sqrt(Math.max(0,1-x*x/rx/rx)),inc=-x*d*.13,t=Math.max(-37*Math.pow(k,.85)+inc,l-J*x*d*.11-4*k),q=33*Math.pow(k,.9)+inc;if(t<=q){sus.push([x,t]);jos.push([x,q]);}}
  const lin=L=>L.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L'),f='M'+lin(sus)+' L'+lin([...jos].reverse())+'Z',gx=(o.gx||0)*13,gy=(o.gy||0)*9+(j>.4?7:0);
  c.save();c.clip(new Path2D(f));c.fillStyle='#ffe57a';c.fillRect(-60,-60,120,120);E(0,30,44,26,'#fff3b0',0);E(gx,gy,o.shock?8:o.trist?21:14,o.shock?10:26,'#22182c',0);E(gx-(o.shock?3:6),gy-(o.shock?4:7),o.shock?3:o.trist?8:5,o.shock?3:o.trist?9:7,'#fff',0);if(o.trist)E(gx+8,gy+11,4,4,'#fff',0);
  P('M'+lin(sus),null,17,'rgba(160,95,30,.35)');c.restore();
  P('M'+lin(jos),null,5,CS);P('M'+lin(sus),null,9);const z=d>0?sus.at(-1):sus[0];P(`M${z} l${d*5},-5`,null,7);
  if(j>.45)P(`M${-24},${l-12+J*d*4} Q0,${l-19} 24,${l-12-J*d*4}`,null,4,CS);}
/* o.pal = culorile altei pisici, o.trist = privire tristă */
function cat(x,y,s,o={}){const t=o.t||0,j=o.judge||0,J=o.trist?-j:j,[CB,CT,CL,CA,CS]=o.pal||['#9b9eb6','#8b8ea6','#83869f','#dcdcea','#6c6f8a'];G(x,y,0,s,()=>{
  const tw=sin(t*4)*26;for(const[w,col]of[[50,INK],[36,CT]]){c.lineWidth=w;c.lineCap='round';c.strokeStyle=col;c.beginPath();c.moveTo(110,150);c.bezierCurveTo(220,160,230,60,200+tw,10);c.stroke();}
  P('M-90,-20 C-165,60 -170,190 -110,200 L110,200 C170,190 165,60 90,-20Z',CB);P('M-52,60 C-80,120 -66,198 -40,198 L40,198 C66,198 80,120 52,60Z',CA,0);
  E(-48,192,38,24,CA);E(48,192,38,24,CA);
  G(0,-70,o.rot||0,1,()=>{P('M-122,-50 L-112,-146 L-40,-104Z',CB);P('M122,-50 L112,-146 L40,-104Z',CB);P('M-104,-76 L-100,-120 L-66,-98Z','#f3a6b4',0);P('M104,-76 L100,-120 L66,-98Z','#f3a6b4',0);
    E(0,-18,142,112,CB);P('M-24,-124 L-18,-88 M0,-128 L0,-84 M24,-124 L18,-88',null,9,CS);E(0,30,62,42,CA,0);
    for(const d of[-1,1]){G(d*62,-20,0,1,()=>ochiPisica(d,j,J,o,CS));P(`M${d*80},26 L${d*168},14 M${d*80},38 L${d*166},46`,null,4);}
    P('M-12,14 L12,14 L0,27Z','#f28ba0',5);P(j>.4?'M-30,50 Q-14,38 0,44 Q14,38 30,50':'M-26,36 Q-12,50 0,34 Q12,50 26,36',null,6);if(o.fata)o.fata();});
});}

/* ---------- BEDROOM ---------- */
function room(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8d7cc4');g.addColorStop(1,'#c48fb6');c.fillStyle=g;c.fillRect(-400,-400,W+800,H+800);
  c.fillStyle='rgba(255,255,255,.09)';for(let x=-400;x<1500;x+=120)c.fillRect(x,-400,56,H+800);
  R(60,400,330,370,20,'#1b2466',14,'#f4e4d2');c.save();c.beginPath();c.roundRect(66,406,318,358,14);c.clip();E(290,500,52,52,'#fff3b8',0);E(268,488,46,46,'#1b2466',0);for(const[x,y]of[[110,460],[170,540],[120,620],[230,620],[330,640],[190,440]])E(x,y,4,4,'#fff',0);
   c.fillStyle='#2c3a8c';for(const[x,h]of[[66,90],[130,140],[200,70],[260,120],[330,95]])c.fillRect(x,764-h,60,h);c.fillStyle='#ffd769';for(const[x,y]of[[148,650],[168,690],[280,670],[84,700],[350,690]])c.fillRect(x,y,12,16);c.restore();
  P('M225,400 L225,770 M60,585 L390,585',null,10,'#f4e4d2');
  R(740,470,220,260,10,'#ffeccb',10,'#a5633f');G(850,612,0,.5,()=>cat(0,0,.85,{judge:.8}));
}
function bed(){R(70,800,800,620,90,'#b5714e',8);R(118,848,704,560,60,'#cf8a61',6);R(60,1230,820,900,50,'#fff4ea',8);}
function pillow(sq=0){P(`M150,${1080+sq} C140,${900+sq} 260,${915+sq} 470,${920+sq} C680,${915+sq} 800,${900+sq} 790,${1080+sq} C810,1290 690,1262 470,1262 C250,1262 130,1290 150,${1080+sq}Z`,'#fffaf5');P(`M200,${985+sq} q30,-20 60,-18 M690,1225 q40,-4 58,-30`,null,5,'#d9c6cc');}
function blanket(y,bump=0){const d=`M30,${y+20} C160,${y-30-bump} 300,${y-34-bump} 470,${y-20-bump} C640,${y-34-bump} 780,${y-30-bump} 910,${y+20} L940,2400 L0,2400Z`;P(d,'#3fa9a5',8);
  c.save();c.clip(new Path2D(d));c.fillStyle='#7fd6c8';for(let r=0;r<10;r++)for(let i=0;i<8;i++)G(60+i*130+(r%2)*65,y+200+r*110,.3,1,()=>{c.beginPath();for(let k=0;k<10;k++){const a=k*PI/5,q=k%2?9:21;c.lineTo(Math.cos(a)*q,sin(a)*q);}c.fill();});
  P(`M30,${y+20} C160,${y-30-bump} 300,${y-34-bump} 470,${y-20-bump} C640,${y-34-bump} 780,${y-30-bump} 910,${y+20} L920,${y+110} C640,${y+60-bump} 300,${y+60-bump} 10,${y+110}Z`,'#c9f2e8',7);c.restore();}
function stand(time,o={}){R(838,1290,360,900,20,'#a5633f',8);R(878,1370,300,200,14,'#c47c52',6);E(1010,1470,18,18,'#ffd769',6);P('M818,1300 L850,1218 L1200,1218 L1200,1300Z','#d99a6c',8);
  R(862,1098,206,130,26,'#3a2f55',7);R(878,1114,174,94,14,'#160d20',0);led(time,965,1161,52,'#ff4d4d');
  if(o.phone){const b=o.buzz||0;G(960+sin(b*90)*7*(b>0),1262,sin(b*70)*.05*(b>0),[1,.34],()=>{R(-104,-66,208,132,26,b>0?'#cfeaff':'#2a2342',9);});}}
function grade(a=1){c.save();c.globalCompositeOperation='multiply';c.fillStyle=`rgba(74,78,168,${.5*a})`;c.fillRect(-600,-600,3000,3600);c.restore();}
function glow(x,y,r,a,col='150,205,255'){c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.5,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
const FX=470,FY=1050;

/* ---------- PHONE CONTENT PANELS ---------- */
function panel(kind,t,t0){const k=back(prog(t,t0+.05,t0+.3)),u=t-t0;if(k<.02)return;G(540,612,-.03,k,()=>{R(-270,-170,540,340,34,'#fff',10);c.save();c.beginPath();c.roundRect(-262,-162,524,324,28);c.clip();
  if(kind==='rug'){c.fillStyle='#c9d4dc';c.fillRect(-270,-170,540,340);R(-220,-120,440,240,10,'#7d6a58',6);const x=-220+440*clamp(u/1.15);c.save();c.beginPath();c.rect(-220,-120,x+220,240);c.clip();R(-220,-120,440,240,10,'#d9344a',6);R(-190,-92,380,184,6,null,8,'#ffd769');for(let i=-2;i<3;i++)G(i*72,0,PI/4,1,()=>R(-22,-22,44,44,2,'#ffd769',5));c.restore();
    for(let i=0;i<12;i++)E(x+sin(i*9)*20,-110+i*20,17,17,'rgba(255,255,255,.95)',0);P(`M${x},0 L${x+150},-170`,null,20,'#4a6fa5');R(x-22,-60,44,120,12,'#3f86d8',6);}
  if(kind==='ex'){c.fillStyle='#fff';c.fillRect(-270,-170,540,340);E(-190,-105,40,40,'#ffb3c7',5);txt('ralu_2009',-135,-105,36,{ol:0,f:'#222',al:'left'});c.fillStyle='#bfe3ff';c.fillRect(-270,-50,540,240);
    G(-90,72,0,.42,()=>head({style:'curly',hair:'#d99a3d',eye:['happy','happy'],mouth:'laugh'}));G(90,72,0,.42,()=>head({style:'short',hair:'#333',eye:['happy','happy'],mouth:'smile'}));
    const q=prog(u,.55,.7);if(q>0)G(0,60,0,lerp(2.4,1,eo(q)),()=>P('M0,62 C-120,-14 -66,-92 0,-36 C66,-92 120,-14 0,62Z','#ff3355',8,'#fff'));}
  if(kind==='doc'){c.fillStyle='#fff';c.fillRect(-270,-170,540,340);R(-240,-135,480,72,36,'#f1f1f5',5,'#b9b9c8');const s='de ce mi se zbate ochiul';txt(s.slice(0,Math.floor(u*38)),-212,-99,33,{ol:0,f:'#222',al:'left'});
    ['oboseală','stres','prea mult telefon'].forEach((l,i)=>{if(u>.62+i*.1){E(-212,-14+i*62,9,9,'#3f86d8',0);txt(l,-184,-14+i*62,38,{ol:0,f:i==2?'#e0263c':'#444',al:'left'});}});}
  if(kind==='house'){c.fillStyle='#a9dcff';c.fillRect(-270,-170,540,340);c.fillStyle='#7cc66a';c.fillRect(-270,50,540,130);R(-120,-50,240,140,4,'#fff1d6',6);P('M-150,-46 L0,-142 L150,-46Z','#d9543f',6);R(-24,14,48,76,4,'#8a5237',5);R(-96,-18,52,48,4,'#7fc4ee',5);R(44,-18,52,48,4,'#7fc4ee',5);R(-240,94,480,58,16,'#1b1230',0);txt('450.000 €',0,122,44,{ol:0,f:'#7dffa0'});}
  c.restore();});}
function timeTag(s,t,t0){const k=back(prog(t,t0,t0+.15));G(540,196,0,lerp(.8,1,k),()=>{R(-160,-58,320,116,28,'#160d20',6,'#ff4d4d');led(s,0,0,66,'#ff4d4d');});}
function stars(x,y,k,n=7,r0=90,r1=260){for(let i=0;i<n;i++){const a=i/n*2*PI+.3,r=lerp(r0,r1,eo(k));G(x+Math.cos(a)*r,y+sin(a)*r*.8,k*3+i,(1-k)*1.3,()=>{c.beginPath();for(let q=0;q<10;q++){const b=q*PI/5,z=q%2?14:34;c.lineTo(Math.cos(b)*z,sin(b)*z);}c.closePath();c.fillStyle='#ffe36b';c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();});}}

/* ---------- SHOTS ---------- */
function shot1(t){const land=.5,k=prog(t,0,land),im=t>land?Math.exp(-(t-land)*7)*sin((t-land)*24):0,eyeT=2.35,open=t>eyeT;
  const z=open?lerp(1.06,1.75,back(prog(t,eyeT,eyeT+.25))):1+.02*t,m=prog(t,eyeT,eyeT+.2);cam(z,lerp(540,FX+60,m),lerp(960,FY+20,m),()=>{
    room();bed();pillow(im*30);const x=lerp(760,FX,eo(k)),y=lerp(600,FY,k*k)+im*46,r=lerp(1.0,0,eo(k)),bl=lerp(1660,1310,back(prog(t,.75,1.1)));
    const look=open?{eye:['closed','open'],gx:1,gy:.5,mouth:'flat',browUp:10}:t<land?{eye:['happy','happy'],mouth:'laugh'}:{eye:['closed','closed'],mouth:'proud'};
    G(x,y,r,[1+im*.12,1-im*.14],()=>{
      if(t<.62)G(0,540,0,1,()=>{for(const s of[-1,1]){R(s*110-70,-20,140,330,60,'#8fa6e8');E(s*110,320,74,50,'#ff8fb0');}});
      torso(HOOD,HOODD,true,t<.62?580:760);if(t<.8){const q=prog(t,.45,.7);for(const s of[-1,1]){arm(s*220,330,s*330,lerp(110,420,q));hand(s*340,lerp(90,430,q));}}
      head({...look,bun:im*.5+sin(t*2)*.02});});
    blanket(bl,im*40);if(t>.8&&t<2.3){hand(FX-150,bl+8,1.4);hand(FX+150,bl+8,1.7);}
    const hop=t>land?Math.abs(sin(clamp((t-land)/.42)*PI))*150:0;cat(200,1560-hop,.95,{t,judge:t>1.1?.35:0,gx:.8,gy:-.6,shock:t>land&&t<1,rot:hop?-.12:0});
    stand('23:00',{phone:1,buzz:t>1.65&&t<2.3?t-1.64:0});grade();
    if(t>1.65){glow(960,1250,430,.85);glow(FX+110,FY+20,330,.3);}
    if(t>1.65&&t<2.3){const b=t-1.65;G(880,1010,-.15+sin(b*50)*.05,back(clamp(b/.15)),()=>txt('BZZZ!',0,0,74,{f:'#bfe8ff'}));}
    if(t>land&&t<land+.45)stars(FX,FY+40,prog(t,land,land+.45),8,200,420);
    if(t>1.1&&t<1.65)for(const[dx,dy,d]of[[-210,-190,0],[190,-230,.1],[-60,-330,.18]]){const q=prog(t,1.1+d,1.45+d);G(FX+dx,FY+dy,q,sin(q*PI)*1.2,()=>P('M0,-40 Q5,-5 40,0 Q5,5 0,40 Q-5,5 -40,0 Q-5,-5 0,-40Z','#fff6b8',0));}
  });
  if(!open)caption(['Azi mă culc','devreme.'],t,0,235,104);}
function bedShot(t,t0,time,f,o={}){const u=t-t0,z=(o.z||1.1)*(1+.07*(1-eo(prog(u,0,.2)))+u*.018);cam(z,o.cx||540,o.cy||1080,()=>{room();bed();pillow();f(u);if(!o.nocat)cat(o.catx||195,1560,.95,{t,judge:o.judge,gx:.8,gy:-.6});stand(time);grade();(o.glow||[[FX,FY+200,560,.8]]).forEach(g=>glow(...g));});}
const front=look=>u=>{G(FX,FY,0,1,()=>{torso();head(look(u));});blanket(1440);G(FX,FY,0,1,()=>holdPhone(345+sin(u*6)*5));};
function drop(t,t0){const u=t-t0,hit=.42,k=prog(u,0,hit),a=u>hit,sh=a?Math.exp(-(u-hit)*6)*sin((u-hit)*60)*16:0;
  cam(1.25+(a?.1*Math.exp(-(u-hit)*5):0),FX+50+sh,FY+sh*.6,()=>{room();bed();pillow(a?10:0);G(FX,FY,0,[1,a?1-.1*Math.exp(-(u-hit)*9):1],()=>{torso();head(a?{eye:['squeeze','squeeze'],mouth:'wobble',brow:.8}:{eye:u<.22?['sleepy','sleepy']:['tiny','tiny'],gy:-.8,mouth:u<.22?'drool':'o'});});
    blanket(1440);for(const q of[-1,1]){arm(FX+q*222,FY+345,FX+q*262,FY+205,q*50,10);hand(FX+q*268,FY+170,1.5);}
    const slide=prog(u,hit+.35,hit+.75);G(FX+lerp(0,10,k)+slide*250,lerp(FY-520,FY+20,k*k)+slide*slide*330,lerp(-.5,.12,k)+slide*1.4,1.12,phoneBack);
    cat(195,1560,.95,{t,judge:.9,gx:.8,gy:-.6});stand('03:46');grade();glow(FX,lerp(FY-520,FY,k),480,.75);
    if(a&&u<hit+.5){stars(FX,FY,prog(u,hit,hit+.5),9,180,430);G(FX+30,FY-330,-.12,back(prog(u,hit,hit+.12)),()=>txt('POC!',0,0,150,{f:'#ffe36b'}));}});}
function freeze(t,t0){const u=t-t0,z=lerp(1.3,1.62,eo(prog(u,.0,.35)))+u*.03;
  if(u<1.75){const sh=sin(u*70)*2.5;cam(z,FX+40+sh,FY-20,()=>{room();bed();pillow();G(FX,FY,0,1,()=>{torso();head({eye:['tiny','tiny'],mouth:'wobble',browUp:22,brow:-.7,bags:1,wild:1,blush:'rgba(150,120,200,.35)'});P('M112,-70 q26,40 0,52 q-26,-12 0,-52','#a8e0ff',5);});blanket(1370);hand(FX-120,1372,1.4);hand(FX+120,1372,1.7);stand('03:47');grade(.95);glow(FX,FY+130,520,.65,'255,110,110');});
    timeTag('03:47',t,t0);caption(['Dacă adorm ACUM,',{s:'dorm 3 ore și 13 min',f:'#ffe36b'}],t,t0+.3,370,80);}
  else{const v=u-1.75;cam(2.1+v*.12,215,1500,()=>{room();bed();blanket(1370);cat(200,1560,.95,{t:t*.6,judge:1,gx:0,gy:.3});grade(.8);glow(260,1380,480,.4);});caption(['Pisica:',{s:'„Sigur că da.”',f:'#ffe36b'}],t,t0+1.8,330,96);}}
function bus(t,t0){const u=t-t0,j=sin(u*11)*5+sin(u*23)*3,jerk=1.15,aw=u>jerk;
  cam(1.05,540+sin(u*1.7)*8,960+j,()=>{c.fillStyle='#f0e3cf';c.fillRect(-300,-300,1800,2600);
    c.save();c.beginPath();c.roundRect(-60,470,560,520,50);c.roundRect(580,470,560,520,50);c.clip();const g=c.createLinearGradient(0,470,0,990);g.addColorStop(0,'#ffc58a');g.addColorStop(1,'#ffe9b8');c.fillStyle=g;c.fillRect(-100,400,1300,700);E(830,700,70,70,'#fff6cf',0);
      for(let i=0;i<16;i++){const x=((i*230-u*520)%3680+3680)%3680-300,h=150+((i*97)%170);c.fillStyle=['#c98f9a','#a98bb5','#d9a08a'][i%3];c.fillRect(x,1000-h,190,h);c.fillStyle='#fff0c0';for(let q=0;q<6;q++)c.fillRect(x+25+(q%3)*52,1000-h+26+(q>2?56:0),26,32);}c.restore();
    R(-60,470,560,520,50,null,16,'#4a5568');R(580,470,560,520,50,null,16,'#4a5568');c.fillStyle='#e3604d';c.fillRect(-300,1060,1800,1300);c.fillStyle='#b9483a';c.fillRect(-300,1060,1800,26);
    P('M-300,430 L1500,430',null,22,'#ffcf3f');for(const x of[170,905])G(x,430,sin(u*3.2+x)*.16,1,()=>{P('M0,0 L0,90',null,10,'#555');P('M-38,150 L0,86 L38,150Z',null,13,'#fff');});
    const b=k=>sin(u*9+k)*6;
    G(130,1120+b(1),-.08,.92,()=>{torso('#5a7fb8','#466698',false);head({style:'short',hair:'#4b4b55',stache:1,skin:'#eec29e',eye:['closed','closed'],mouth:'none'});});
    G(965,1130+b(2),.13+sin(u*1.5)*.03,.9,()=>{torso('#8d6bb3','#70529a',false);head({style:'curly',hair:'#c9c9d6',glasses:1,eye:['sleepy','sleepy'],mouth:'flat'});});
    P('M545,-300 L545,1500',null,34,'#4a5568');P('M545,-300 L545,1500',null,20,'#ffcf3f');
    const nod=aw?(u>2.0?Math.abs(sin(clamp((u-2.0)/.7)*PI*2))*34:-12):eio(prog(u,.15,1.1))*74,rr=aw?0:eio(prog(u,.15,1.1))*.28;
    G(545,1270+b(0),0,1.18,()=>{torso();G(rr*120,nod,rr,1,()=>head({eye:aw&&u<1.5?['tiny','tiny']:aw?['half','half']:['sleepy','sleepy'],mouth:aw?(u<1.5?'o':'det'):'drool',brow:u>1.9?.9:0,bags:1,wild:1,bun:.3}));
      arm(250,620,130,440,50,20);G(80,390,0,1,()=>{P('M-62,-96 L62,-96 L46,92 L-46,92Z','#fff');P('M-58,-40 L58,-40 L50,40 L-50,40Z','#a5633f');R(-72,-118,144,30,12,'#5b3a2e');});hand(130,410,PI);
      for(let i=0;i<3;i++){const q=(u*.8+i/3)%1;c.globalAlpha=.65*(1-q);P(`M${50+i*28},${262-q*90} q16,-18 0,-36 t0,-36`,null,9,'#fff');c.globalAlpha=1;}});
    for(let i=0;i<3&&!aw;i++){const q=(u*.9+i/3)%1;c.globalAlpha=1-q;txt('z',720+q*70+i*10,1010-q*170,50+q*50);c.globalAlpha=1;}});
  if(u<.8){timeTag('07:00',t,t0);caption(['BIP! BIP! BIP!'],t,t0,345,84);}
  else if(u>=1.75)caption(['Diseară mă culc',{s:'DEVREME.',f:'#ffe36b'}],t,t0+1.75,250,104);
  if(u<.18){c.fillStyle=`rgba(255,255,255,${1-u/.18})`;c.fillRect(0,0,W,H);}
}
let CUT={min:2.9,rug:4.3,ex:5.65,doc:7.0,house:8.35,drop:9.7,fr:10.9,bus:13.9};
function render(ctx,t){c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#1b1230';c.fillRect(0,0,W,H);
  if(t<CUT.min)shot1(t);
  else if(t<CUT.rug){bedShot(t,CUT.min,'23:01',front(u=>({eye:['open','open'],gy:.7,mouth:u>.7?'smile':'wow',browUp:8})),{judge:.4});caption(['Doar un minut.'],t,CUT.min+.1,300,112);}
  else if(t<CUT.ex){bedShot(t,CUT.rug,'23:48',u=>{G(FX-70,FY+70,-1.2,1,()=>{torso();head({eye:['open','open'],gx:.2,gy:.8,mouth:'wow',browUp:14});});blanket(1370);G(FX+140,FY+80,-.5,1,()=>{phoneBack();hand(-70,60);hand(70,70,PI);});},{judge:.55,glow:[[FX+60,FY+80,520,.8]]});timeTag('23:48',t,CUT.rug);caption(['un nene spală un covor'],t,CUT.rug,335,70);panel('rug',t,CUT.rug);}
  else if(t<CUT.doc){bedShot(t,CUT.ex,'00:36',u=>{blanket(1330);G(FX,1440,PI,1,()=>{for(const s of[-1,1])G(s*95,560+sin(u*7+s)*14,s*-.06,1,()=>{R(-62,-60,124,300,56,'#8fa6e8');E(0,244,68,52,'#ff8fb0');});P('M-95,205 C-190,222 -230,262 -236,360 L-200,560 L200,560 L236,360 C230,262 190,222 95,205 Q0,278 -95,205Z',HOOD);R(-44,130,88,90,30,'#f0bd9d',6);head({eye:['tiny','tiny'],gy:0,mouth:'o',browUp:18});});arm(FX+220,1150,FX+290,1440,60);G(FX+235,1500,.35,1,()=>{phoneBack();hand(60,20,PI);});},{judge:.7,catx:170,cy:1130,glow:[[FX+120,1480,620,.8]]});timeTag('00:36',t,CUT.ex);caption(['i-am dat like din greșeală'],t,CUT.ex,335,66);panel('ex',t,CUT.ex);}
  else if(t<CUT.house){bedShot(t,CUT.doc,'01:29',u=>{const w=sin(u*5)*8;P(`M60,1900 C40,1300 170,${930+w} 470,${925+w} C770,${930+w} 900,1300 880,1900Z`,'#3fa9a5',8);for(const[x,y]of[[220,1180],[330,1040],[600,1030],[720,1190],[190,1370],[760,1390]])E(x,y,12,12,'#7fd6c8',0);
      const hole=new Path2D('M225,1420 C205,1120 330,1060 470,1060 C610,1060 735,1120 715,1420 Q470,1500 225,1420Z');c.fillStyle='#241a3a';c.fill(hole);c.save();c.clip(hole);G(FX,1255,0,.95,()=>head({eye:[u>.3&&Math.floor(u*14)%2?'half':'open','open'],gy:.7,mouth:'wobble',brow:-.8,bags:1}));c.restore();c.lineWidth=16;c.strokeStyle='#c9f2e8';c.stroke(hole);blanket(1480);G(FX,1245,0,1,()=>{G(0,255,0,.95,phoneBack);hand(-78,280);hand(78,280,PI);});},{judge:.85,catx:150,glow:[[FX,1400,520,.95]]});timeTag('01:29',t,CUT.doc);caption(['căutări medicale'],t,CUT.doc,335,76);panel('doc',t,CUT.doc);}
  else if(t<CUT.drop){const q=t-CUT.house<.65;bedShot(t,CUT.house,'02:51',front(u=>({eye:q?['half','half']:['tiny','tiny'],gy:.6,mouth:q?'proud':'wobble',bags:1,wild:1,brow:q?.4:-.6})),{judge:1});timeTag('02:51',t,CUT.house);caption([q?'îmi aleg o casă':'am 43 de lei'],t,q?CUT.house:CUT.house+.65,335,82);panel('house',t,CUT.house);}
  else if(t<CUT.fr)drop(t,CUT.drop);
  else if(t<CUT.bus)freeze(t,CUT.fr);
  else bus(t,CUT.bus);
  const e=prog(t,DUR-.12,DUR);if(e>0){c.fillStyle=`rgba(27,18,48,${e*.8})`;c.fillRect(0,0,W,H);}
}
