/* Episodul 3: Doar după pâine (folosește recuzita din ep2.js) */
DUR=18.2;
CUT={waf:2.7,pile:4.5,flam:6.1,pay:7.8,walk:10.3,home:12.0,cat:13.3,shock:14.5,end:16.0};
const COAT='#c8402f',PINK='#ff8fb0';

/* ---------- PRODUSE ---------- */
function bread(x,y,s,r=0){G(x,y,r,s,()=>{P('M-130,30 C-150,-50 -70,-76 0,-76 C70,-76 150,-50 130,30 C126,62 -126,62 -130,30Z','#d9934a');P('M-104,-14 C-80,-50 -30,-58 0,-58',null,9,'#f3c283');for(const q of[-62,0,62])P(`M${q-16},-46 Q${q+10},-20 ${q+4},16`,null,9,'#fbe3b8');});}
function waf(x,y,s=1,r=0){G(x,y,r,s,()=>{R(-140,-62,280,124,12,'#3fa9a5');R(-124,-46,120,92,10,'#fff3d0',5);E(-64,0,38,38,'#e0a04a',5);P('M-84,-32 L-84,32 M-64,-38 L-64,38 M-44,-32 L-44,32 M-96,-18 L-32,-18 M-102,0 L-26,0 M-96,18 L-32,18',null,4,'#a8692a');txt('VAFE',68,0,44,{ol:0});});}
function pled(x,y,s=1){G(x,y,0,s,()=>{R(-150,-44,300,88,44,'#f3a6b4');for(const q of[-70,-20,30])P(`M${q},-42 L${q},42`,null,12,'#fff3f5');E(110,0,38,42,'#f3a6b4');P('M110,-22 q24,4 20,24 q-10,20 -32,10 q-12,-14 4,-24',null,5);});}
function candle(x,y,s=1,t=0){G(x,y,0,s,()=>{R(-48,-50,96,106,18,'#ffe9b8');R(-48,-10,96,40,0,'#fff',5);txt('vanilie',0,10,22,{ol:0,f:'#8a5237'});P('M0,-50 L0,-66',null,6);P(`M0,-${104+sin(t*13)*5} C22,-80 16,-62 0,-62 C-16,-62 -22,-80 0,-${104+sin(t*13)*5}Z`,'#ffb03a',5);});}
function plant(x,y,s=1,t=0){G(x,y,0,s,()=>{G(0,0,sin(t*5)*.05,1,()=>{for(const[a,l]of[[-1.1,120],[1.1,120],[-.6,160],[.6,160],[0,185]])G(0,0,a,1,()=>{P(`M0,0 C-44,${-l*.4} -30,${-l*.85} 0,${-l} C30,${-l*.85} 44,${-l*.4} 0,0Z`,'#3f9f62',6);P(`M0,-10 L0,${-l*.8}`,null,4,'#2b7446');});});P('M-58,-12 L58,-12 L44,76 L-44,76Z','#e07a4a');R(-66,-26,132,28,8,'#e8915f');});}
function ringBack(){P('M-235,250 C-235,165 235,165 235,250',null,78,INK);P('M-235,250 C-235,165 235,165 235,250',null,64,'#e8799c');}
function ringFront(w=0){for(const[l,col]of[[92,INK],[78,PINK]])P('M-238,250 C-238,372 238,372 238,250',null,l,col);P('M-190,300 Q-120,340 -40,348',null,10,'#ffd0de');
  G(236,250,w,1,()=>{for(const[l,col]of[[70,INK],[56,PINK]])P('M0,0 C70,-60 60,-150 10,-190 C-20,-220 20,-280 64,-262',null,l,col);E(62,-256,50,44,PINK);E(70,-266,9,11,INK,0);P('M100,-272 C150,-268 150,-226 122,-206 C118,-226 108,-236 94,-236Z','#fff3d0');P('M138,-252 C146,-230 134,-214 122,-206 C120,-222 116,-230 110,-234Z',INK,0);});}
coat=(old=>function(){for(const q of[-1,1]){R(q*105-62,700,124,230,20,'#4a5a9a');P(`M${q*105-70},900 L${q*105+70},900 L${q*105+70+(q>0?34:0)},1010 L${q*105-70-(q<0?34:0)},1010Z`,'#6b3f33');}old();})(coat);
/* Andra în palton, cu brațele pline; n = câte produse */
function loaded(n,look,t,o={}){const w=sin(t*(o.w||5))*(o.a||.025);if(n>3)ringBack();coat();head(look);if(n>3)ringFront(w*2);
  if(n){G(0,470,w,1,()=>{if(n>1)G(0,-112,w,1,()=>{if(n>2){plant(66,-120,.72,t);candle(-74,-100,.95,t);}pled(0,0,.95);});waf(0,0);});ARM=COAT;arm(-232,350,-150,520,-70,70);arm(232,350,150,520,70,70);ARM=HOOD;hand(-128,520);hand(128,520,PI);}}

/* ---------- MAGAZIN ---------- */
const PC=['#ff8f6b','#7fb2ff','#ffd769','#8fd19e','#f3a6b4','#b79be0','#7fd0d6'];
function shop(scroll=0){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff4df');g.addColorStop(1,'#f2dcc0');c.fillStyle=g;c.fillRect(-500,-500,2200,3000);
  R(-500,380,2200,1160,0,'#e6d3ea',8);for(let r=0;r<4;r++){const y=640+r*290;for(let i=-3;i<14;i++){const k=((i*7+r*5)%21+21)%21,x=i*130-(scroll%130),id=i+Math.floor(scroll/130),q=((id*5+r*3)%7+7)%7,h=110+((id*37+r*11)%60+60)%60;if(q%3===0){R(x+22,y-h,76,h,18,PC[q],6);R(x+42,y-h-30,36,34,6,'#fff',6);R(x+22,y-h*.6,76,h*.32,0,'#fff',5);}else if(q%3===1){R(x+10,y-h,104,h,8,PC[q],6);E(x+62,y-h*.5,26,26,'#fff',5);}else{R(x+12,y-76,100,76,14,PC[q],6);R(x+12,y-154,100,76,14,PC[(q+2)%7],6);}}
    R(-500,y,2200,40,0,'#fff',7);for(let i=-3;i<14;i++)R(i*130-(scroll%130)+30,y+7,64,26,4,YEL,4);}
  c.fillStyle='#cfd8e3';c.fillRect(-500,1544,2200,1000);c.strokeStyle='#b5c0ce';c.lineWidth=6;for(let i=-4;i<16;i++){c.beginPath();c.moveTo(i*160-(scroll%160),1544);c.lineTo(i*260-500-(scroll%160)*1.6,2500);c.stroke();}}
function promo(x,y,s,txtv,t){G(x,y,-.1+sin(t*8)*.05,s,()=>{c.beginPath();for(let i=0;i<28;i++){const a=i*PI/14,q=i%2?126:156;c.lineTo(Math.cos(a)*q,sin(a)*q);}c.closePath();c.fillStyle='#ff3b4e';c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke();txt(txtv,0,4,90,{ol:0,f:'#fff'});});}
function total(v,t,t0){const k=back(prog(t,t0,t0+.15));G(540,196,0,lerp(.85,1,k),()=>{R(-210,-56,420,112,24,'#fff',8);txt('TOTAL',-185,0,38,{ol:0,f:'#777',al:'left'});txt(v+' lei',185,0,54,{ol:0,f:v>100?RED:'#2b1b33',al:'right'});});}
const cnt=(a,b,t,t0)=>Math.round(lerp(a,b,prog(t,t0,t0+.35)));

function entry(t,fin){const u=t,op=eio(prog(u,0,.35))*(1-eio(prog(u,.75,1.2))),bob=Math.abs(sin(clamp(u,0,1.1)*9))*-26,far=lerp(.8,1.12,eo(prog(u,0,1.1)));
  cam(1+u*.014,540,960,()=>{c.fillStyle='#ffe9c4';c.fillRect(-300,-300,1700,2600);
    R(90,420,900,1130,12,'#26306e',10);c.save();c.beginPath();c.rect(95,425,890,1120);c.clip();c.fillStyle='#38458f';for(const[x,h]of[[95,420],[250,560],[430,380],[620,600],[800,460]])c.fillRect(x,1400-h,150,h);c.fillStyle=YEL;for(let i=0;i<22;i++)c.fillRect(120+(i*97)%840,900+(i*61)%420,20,26);c.fillStyle='#e8eefc';c.fillRect(95,1390,890,200);snow(95,425,890,1120,t);
    for(const s of[-1,1]){const x=s<0?95-op*400:540+op*400;c.fillStyle='rgba(190,225,245,.42)';c.fillRect(x,425,445,1125);R(x,425,445,1125,0,null,16,'#7d8798');P(`M${x+90},700 L${x+220},520 M${x+120},780 L${x+300},530`,null,10,'rgba(255,255,255,.6)');}c.restore();
    R(60,330,960,110,18,'#2f8f5b',9);c.save();c.beginPath();c.roundRect(64,334,952,102,16);c.clip();c.fillStyle='#fff';for(let i=0;i<7;i++)c.fillRect(132+i*136,330,68,110);c.restore();c.fillStyle='#cfd8e3';c.fillRect(-300,1550,1700,1000);P('M-300,1550 L1400,1550',null,9);R(200,1600,680,90,20,'#8a94a6',6);
    const late=fin&&u>1.25;G(500,lerp(1010,1080,prog(u,0,1.1))+bob,sin(u*9)*.03*(u<1.1),far,()=>{ARM=COAT;const s=u<1.1?sin(u*9)*60:0;if(u<1.1||fin){arm(-228,350,-300,620-s,-40,20);hand(-302,640-s);}else{arm(-228,350,-300,620,-40,20);hand(-302,640);}coat();arm(228,350,fin?300:250,fin?620+s:lerp(620,230,back(prog(u,.9,1.2))),70,30);if(fin)hand(302,640+s);else G(252,lerp(620,200,back(prog(u,.9,1.2))),0,1,()=>{hand(0,0);const fg=prog(u,.95,1.2);if(fg>0)R(-13,-14-78*fg,28,78*fg,14,SKIN,7);});ARM=HOOD;
      head(late?{eye:['open','open'],gx:1,gy:-.7,mouth:'wow',browUp:18}:fin?{eye:['open','open'],mouth:'det',brow:.9}:{eye:u>1.5?['closed','closed']:['open','open'],mouth:'proud',brow:.4,browUp:6});});
    if(late)promo(880,700,back(prog(u,1.25,1.45)),'-70%',t);
    if(!fin){const k=back(prog(u,1.15,1.45));if(k>.02){E(740,930,16*k,14*k,'#fff',6);E(780,880,24*k,20*k,'#fff',6);G(860,740,0,k,()=>{E(0,0,170,120,'#fff',8);bread(0,6,.85,-.1);});}}});}
function aisle(t,t0,n,look,o={}){const u=t-t0,z=1.04*(1+.07*(1-eo(prog(u,0,.2)))+u*.018);cam(z,540,1000,()=>{shop(o.sc||0);G(o.x||480,1070+Math.abs(sin(u*6))*-10,0,1.05,()=>loaded(n,look(u),t));if(o.f)o.f(u);});}
function pay(t,t0){const u=t-t0,q=u<1.25;cam(1.04+u*.012,540,980,()=>{shop(400);c.fillStyle='rgba(255,244,223,.45)';c.fillRect(-300,-300,1700,2600);
    G(800,1060,0,.86,()=>{torso('#2f8f5b','#2f8f5b',false);R(60,330,130,60,8,'#fff',5);txt('Dana',125,361,34,{ol:0,f:'#333'});head({style:'curly',hair:'#8a4b2f',eye:q?['half','half']:u<1.75?['open','open']:['half','half'],gx:-.9,mouth:'flat',browUp:u>1.6?14:0});});
    G(285,1090,0,.9,()=>{ringBack();coat();head(q?{eye:['open','open'],gx:.8,gy:.4,mouth:'wobble',brow:-.6}:{eye:['happy','happy'],mouth:'proud'});ringFront(sin(t*4)*.04);});
    R(-200,1480,1500,110,14,'#39305a',8);c.fillStyle='#8a94a6';c.fillRect(-200,1590,1500,900);P('M-200,1592 L1300,1592',null,8);
    for(let i=0;i<7;i++){const x=-260+i*230+(u*230)%230;P(`M${x},1500 L${x+40},1570`,null,6,'#5a4f80');}
    const mv=x=>x+u*170;waf(mv(-20),1420,.95);pled(mv(-330),1438,.9);candle(mv(190),1430,.9,t);plant(mv(350),1412,.8,t);
    R(560,1290,250,170,16,'#2a2342',8);R(580,1308,210,96,8,'#7dffa0',5);txt(String(cnt(0,347,t,t0+.1)),685,1358,66,{ol:0,f:'#143a22'});});
  total(cnt(312,347,t,t0),t,t0);caption(q?['Casiera:',{s:'„Pungă vreți?”',f:YEL}]:['Eu:',{s:'„Nu, mă descurc.”',f:YEL}],t,q?t0+.1:t0+1.25,335,92);}
function walk(t,t0){const u=t-t0,b=sin(u*9);cam(1.04,540,960,()=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2466');g.addColorStop(1,'#5a64b0');c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
    for(let i=0;i<8;i++){const x=((i*340-u*330)%2720+2720)%2720-500,h=560+(i*173)%300;R(x,1500-h,310,h,0,['#4a4f96','#5d4f93','#3f5a96'][i%3],7);R(x-14,1488-h,338,30,12,'#fff',6);for(let q=0;q<9;q++)R(x+40+(q%3)*86,1560-h+Math.floor(q/3)*130,54,76,4,(q*3+i)%4?'#ffd769':'#2c3470',5);}
    c.fillStyle='#e8eefc';c.fillRect(-300,1490,1700,1000);P('M-300,1490 L1400,1490',null,8);
    G(500,1090+Math.abs(b)*-30,b*.05,1.05,()=>loaded(4,{eye:['tiny','tiny'],gy:.5,mouth:'wobble',brow:-.6,wild:1,blush:'rgba(255,90,90,.6)'},t,{w:9,a:.085}));snow(-100,0,1280,1920,t*1.8);
    for(let i=0;i<2;i++){const q=(u*1.1+i/2)%1;c.globalAlpha=.6*(1-q);E(690+q*120,1120-q*60,30+q*40,22+q*28,'#fff',0);c.globalAlpha=1;}});
  caption([u<.95?'Mă descurc.':{s:'NU mă descurc.',f:YEL}],t,u<.95?t0:t0+.95,300,112);}
function haul(t){table();plant(90,1448,.95,t);waf(690,1458,1);pled(690,1352,.95);candle(900,1464,1,t);}
function home(t,t0){const u=t-t0;cam(1.02+u*.02,540,960,()=>{living(t,{night:1});G(440,1050+sin(u*6)*6,0,1.08,()=>{ringBack();torso();const j=sin(u*14)*14;for(const s of[-1,1]){arm(s*228,350,s*320,170+j,s*60,30);hand(s*322,140+j);}head({eye:['happy','happy'],mouth:'laugh',wild:1});ringFront(sin(t*4)*.04);});haul(t);cat(300,1420,.85,{t,judge:.6,gx:.4,gy:-.6});});
  caption(['Gata! Am luat',{s:'TOT.',f:YEL}],t,t0+.05,250,110);}
function catAsk(t,t0){const u=t-t0;cam(1.9+u*.12,320,1350,()=>{living(t,{night:1});haul(t);cat(300,1420,.85,{t:t*.5,judge:1,gy:.2});});caption(['Pisica:',{s:'„Și pâinea?”',f:YEL}],t,t0+.2,330,108);}
function shock(t,t0){const u=t-t0,z=lerp(1.2,1.65,eo(prog(u,0,.3)))+u*.05,sh=sin(u*70)*2.5;cam(z,FX+20+sh,FY-70,()=>{living(t,{night:1});G(FX,FY,0,1,()=>{ringBack();torso();head({eye:['tiny','tiny'],mouth:'wobble',browUp:22,brow:-.7,wild:1});P('M112,-70 q26,40 0,52 q-26,-12 0,-52','#a8e0ff',5);ringFront();});grade(.6);glow(FX,FY+60,560,.55,'255,110,110');});
  caption([{s:'PÂINEA.',f:YEL}],t,t0+.3,290,170);}
render=function(ctx,t){c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;ARM=HOOD;c.fillStyle='#1b1230';c.fillRect(0,0,W,H);const C=CUT;
  if(t<C.waf){entry(t);caption(['Intru DOAR',{s:'după pâine.',f:YEL}],t,0,200,112);}
  else if(t<C.pile){const u=t-C.waf;aisle(t,C.waf,u>.95?1:0,u=>u<.95?{eye:['open','open'],gx:.9,gy:-.2,mouth:'wow',browUp:18}:{eye:['happy','happy'],mouth:'proud'},{sc:0,x:420,f:u=>{const k=prog(u,.6,.95);if(k<1){G(0,0,0,1,()=>{waf(lerp(850,420,eio(k)),lerp(1152,1563,eio(k)),1.05);});promo(860,880,back(prog(u,.1,.35)),'-50%',t);}}});total(cnt(0,129,t,C.waf+.95),t,C.waf);caption([u<.95?'Ooo. Reducere.':'E practic gratis.'],t,u<.95?C.waf+.1:C.waf+.95,355,98);}
  else if(t<C.flam){aisle(t,C.pile,t-C.pile<.5?2:3,u=>({eye:['open','open'],gx:sin(u*7)*.9,mouth:'smile',browUp:10}),{sc:470});total(cnt(129,213,t,C.pile+.2),t,C.pile);caption(['Dacă tot sunt aici…'],t,C.pile+.1,355,90);}
  else if(t<C.pay){aisle(t,C.flam,t-C.flam<.5?3:4,u=>u<.5?{eye:['tiny','tiny'],mouth:'wow',browUp:20}:{eye:['happy','happy'],mouth:'laugh'},{sc:905,f:u=>{if(u>.5&&u<1)stars(480,1200,prog(u,.5,1),9,280,520);}});total(cnt(213,312,t,C.flam+.5),t,C.flam);const q=t-C.flam<.5;caption(q?['Stai…']:['Colac flamingo.',{s:'În decembrie.',f:YEL}],t,q?C.flam+.05:C.flam+.5,345,88);}
  else if(t<C.walk)pay(t,C.pay);
  else if(t<C.home)walk(t,C.walk);
  else if(t<C.cat)home(t,C.home);
  else if(t<C.shock)catAsk(t,C.cat);
  else if(t<C.end)shock(t,C.shock);
  else{entry(t-C.end,1);caption(['Acum chiar DOAR',{s:'după pâine.',f:YEL}],t,C.end+.05,200,104);}
};
/* ---------- SUNET ---------- */
score=function({a,M,nb,env,tone,noise,music,mid}){const C=CUT,ch=[[60,64,67,71],[62,65,69,72],[64,67,71,74],[62,65,67,71]];
  music(0,C.waf-.05,126,1.5,ch);music(C.waf,C.pay-.05,138,1.8,ch);music(C.pay,C.walk-.05,138,.9,ch);music(C.walk,C.home-.05,176,1.8,[[57,60,64,67],[56,59,62,65]]);music(C.home,C.cat-.1,138,1.7,ch);music(C.end+.1,DUR,126,1.5,ch);
  for(const t of[0,C.end]){noise(t,.4,.3,900,.7,2200);tone(t+.1,mid(79),.35,.22);tone(t+.3,mid(75),.5,.22);for(let i=0;i<4;i++)noise(t+.15+i*.26,.06,.3,320,.8);}
  tone(1.15,600,.14,.3,'triangle',1100);tone(C.end+1.25,700,.12,.35,'triangle',1500);[84,88,91,96].forEach((n,i)=>tone(C.end+1.35+i*.06,mid(n),.35,.12));
  for(const t of[C.waf,C.pile,C.flam,C.pay,C.walk,C.home])noise(t-.06,.2,.4,900,.8,4200);
  [84,88,91].forEach((n,i)=>tone(C.waf+.1+i*.06,mid(n),.3,.14));
  for(const t of[C.waf+.95,C.pile+.2,C.pile+.5,C.flam+.5]){tone(t,170,.12,.6,'sine',80);tone(t+.03,1320,.07,.2,'square');tone(t+.1,1760,.3,.12,'square');}
  tone(C.flam+.5,300,.25,.3,'sawtooth',520);noise(C.flam+.5,.25,.3,1600,1.5,700);
  for(let i=0;i<8;i++)tone(C.pay+.1+i*.28,1480,.07,.28,'square');
  for(let i=0;i<7;i++)noise(C.walk+i*.24,.09,.5,1200,.6,700);for(let i=0;i<4;i++)tone(C.walk+.1+i*.42,520+i*40,.2,.14,'sine',380);
  [72,76,79,84].forEach((n,i)=>tone(C.home+.05+i*.07,mid(n),.35,.2,'triangle'));
  tone(C.cat-.1,900,.22,.4,'sawtooth',120);noise(C.cat-.1,.22,.5,2500,1,400);
  {const t=RT(C.cat+.2),o=a.createOscillator(),f=a.createBiquadFilter(),g=env(t,.55,.12,.6);o.type='sawtooth';o.frequency.setValueAtTime(400,t);o.frequency.linearRampToValueAtTime(380,t+.25);o.frequency.linearRampToValueAtTime(640,t+.7);f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(800,t);f.frequency.linearRampToValueAtTime(1900,t+.35);f.frequency.linearRampToValueAtTime(1100,t+.75);o.connect(f);f.connect(g);o.start(t);o.stop(t+.8);}
  tone(C.shock,70,1.4,.55,'sawtooth',52);tone(C.shock,mid(71),1.2,.1,'sawtooth');tone(C.shock,mid(72),1.2,.1,'sawtooth');tone(C.shock+.3,90,.5,1,'sine',38);for(let i=0;i<2;i++){tone(C.shock+.75+i*.35,65,.12,.8,'sine',45);tone(C.shock+.87+i*.35,60,.12,.5,'sine',42);}
};
