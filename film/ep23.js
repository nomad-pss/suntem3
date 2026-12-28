/* Episodul 23: Scurtătura (toți trei; drumul spre cabană, înainte de „5 minute”). Un singur fir: scurtătura îi scoate fix de unde au plecat.
   Folosește ep2, ep3, andru, viu, ep22 (mașina, habitaclul, muntele). */
DUR=20.6;
CUT={sti:2.8,gps:5,nimeni:7.3,toti:9.3,tanti:11.7,loc:14.5,una:17.6};
REPLICI=[['andru',CUT.sti+.3,1.4],['andru',CUT.nimeni+.3,1],['andru',CUT.una+.5,1]];
/* ---------- RECUZITĂ ---------- */
/* mașină din spate; o.noi = mașina lor, cu lampa și urechile pisicii în lunetă */
function spate23(x,y,s,k,o={}){G(x,y,o.r||0,s,()=>{E(0,150,200,22,'rgba(43,27,51,.25)',0);for(const q of[-1,1])R(q*130-34,90,68,66,16,'#2b2438',7);P('M-176,110 L-180,0 Q-176,-40 -146,-50 L-112,-142 Q-104,-162 -78,-162 L78,-162 Q104,-162 112,-142 L146,-50 Q176,-40 180,0 L176,110 Q170,122 150,122 L-150,122 Q-170,122 -176,110Z',k,9);
    P('M-122,-54 L-94,-136 L94,-136 L122,-54Z','#cfe8f5',7);if(o.noi){c.save();c.clip(new Path2D('M-122,-54 L-94,-136 L94,-136 L122,-54Z'));E(-62,-66,30,34,HAIR,5);E(-62,-106,15,12,HAIR,5);E(62,-68,30,34,AH,5);P('M-26,-50 L-26,-100 L-8,-84 L8,-84 L26,-100 L26,-50Z','#9b9eb6',5);c.restore();}
    for(const q of[-1,1])R(q*146-24,-20,48,40,10,o.fr?'#ff5d5d':RED,6);R(-62,20,124,42,6,'#fff',5);txt(o.nr||'PH 10 COL',0,42,22,{ol:0,f:INK});P('M-110,-164 Q0,-186 110,-164',null,14,'#fff');if(o.noi){R(-90,-222,84,50,8,'#a5633f',6);R(6,-212,76,40,8,'#3fa9a5',6);}});}
/* drumul șerpuit prin pădure, văzut din spatele mașinii; v = 0 aproape, 1 departe */
const PCT=(v,h)=>{const s=1.12*Math.pow(1-v,1.5)+.1;return[540+sin(v*6.2)*230*Math.sqrt(v)*(1-v*.55),1640-(1640-h)*(1-Math.pow(1-v,1.7)),s];};
function drum23(t,o={}){munte(t);c.fillStyle='#f4f9ff';c.fillRect(-500,1000,2100,1600);const h=1010,S=[],D=[];for(let i=-8;i<=60;i++){const v=i/60,[x,y,s]=v<0?[540,1640-v*3600,1.12-v*2]:PCT(v,h);S.push([x-300*s,y]);D.push([x+300*s,y]);}
  P('M'+S.map(p=>p.join(',')).join(' L')+' L'+D.reverse().map(p=>p.join(',')).join(' L')+'Z',o.k||'#8a8798',9);
  for(let i=13;i>=0;i--){const v=.02+i/14*.95,[x,y,s]=PCT(v,h);for(const q of[-1,1]){const X=x+q*(470*s+((i*37)%5)*16*s),Y=y+40*s,z=s*1.5;for(const[a,w]of[[0,120],[-84,94],[-160,66]])P(`M${X},${Y-(230-a)*z} L${X+w*z},${Y+(a+14)*z} L${X-w*z},${Y+(a+14)*z}Z`,'#3c8a68',Math.max(3,7*s));}
    if(o.masini&&i%2===0&&i>1){spate23(x,y-80*s,s*.98,CM[(i*3+(o.f||0))%7],{fr:sin(t*4+i)>0,nr:['B 27 DEC','AG 05 MIN','PH 10 COL','BV 77 STA'][i%4]});}
    if(o.pe)o.pe(i,x,y,s);}
  if(o.noi!==0)spate23(540+(o.dx||0),1560+(o.dy||0),1.2,ROSIE,{noi:1,nr:'AG 03 NOI',fr:!!o.masini});snow(-200,-200,1500,2300,t);}
function tabla23(x,y,s,a,b,k='#2f8f5b',r=0){G(x,y,r,s,()=>{R(-9,40,18,330,4,'#a5633f',6);R(-190,-70,380,140,14,k,9,'#fff');txt(a,0,b?-26:2,46,{ol:0});if(b)txt(b,0,32,42,{ol:0,f:YEL});});}
function card23(u,f){G(540,700,-.02,back(prog(u,.1,.35)),()=>{R(-330,-170,660,340,30,'#fff',10);f();});}
/* același loc de pe DN1, la început și după scurtătură: aceleași mașini, același indicator */
function loc23(t,e,x=560){munte(t);sosea(1230,330);masina(-30,1420,1.35,CM[2],-1);masina(x,1420,1.5,ROSIE,-1,{bagaj:1,cap:()=>{capA(e,e==='tiny'?'o':'smile');capB(e,e==='tiny'?'wobble':'smile');}});masina(1160,1420,1.35,CM[4],-1);c.fillStyle='#f4f9ff';c.fillRect(-500,1564,2100,1000);P('M-500,1564 Q540,1530 1600,1564',null,8);R(300,1650,24,300,4,'#8a94a6',7);R(70,1600,484,190,18,'#2f8f5b',10,'#fff');txt('CABANĂ',312,1658,64,{ol:0});txt('5 km',312,1732,70,{ol:0,f:YEL});snow(-200,-200,1500,2300,t);}

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT;
  if(t<C.sti){cam(1.01+t*.012,540,1100,()=>loc23(t,'open'));timeTag('14:00',t,0);caption(['Mergem la CABANĂ.',{s:'Mai sunt 5 KM.',f:YEL}],t,0,330,96);}
  else if(t<C.gps){const u=t-C.sti;shotCam(u,540,1000,1.02,()=>habitaclu(t,{eye:['half','half'],gx:.7,mouth:'flat'},{eye:['open','open'],gx:-.4,mouth:'proud',brow:.7,browUp:12},{co:{judge:.8}}));caption(['Andru: „Știu',{s:'o SCURTĂTURĂ.”',f:YEL}],t,C.sti+.06,240,108);}
  else if(t<C.nimeni){const u=t-C.gps,k=u>1.2;shotCam(u,540,1000,1.01,()=>habitaclu(t,{eye:['open','open'],gx:.8,mouth:'flat',browUp:10},{eye:k?['closed','closed']:['half','half'],mouth:k?'proud':'flat',browUp:4},{vol:k?-.7*eo(prog(u,1.2,1.5)):0,co:{judge:.9}}));card23(u,()=>{c.save();c.beginPath();c.roundRect(-322,-162,644,324,24);c.clip();c.fillStyle='#dff0d8';c.fillRect(-330,-170,660,340);P('M-330,120 C-120,60 60,120 330,-60',null,44,'#fff');P('M-330,120 C-120,60 60,120 330,-60',null,26,'#ff5d4d');P('M-60,92 C-40,-20 60,-60 90,-170',null,20,'#fff');c.restore();E(-60,92,20,20,'#3f86d8',7);R(-300,-146,330,70,14,'#2b2438',0);txt('Mergeți ÎNAINTE',-135,-110,36,{ol:0});P('M226,-54 l34,-34 l34,34 l0,34 l-68,0Z','#a5633f',6);txt('CABANĂ',236,10,28,{ol:0,f:INK});});
    caption(['GPS: „Mergeți',{s:'ÎNAINTE.”',f:YEL}],t,C.gps+.06,240,116);}
  else if(t<C.toti){const u=t-C.nimeni;cam(1.02+u*.02,540,1040+sin(u*18)*3,()=>drum23(t,{dx:sin(u*2)*12}));caption(['Andru: „Vezi?',{s:'NIMENI.”',f:YEL}],t,C.nimeni+.06,240,120);}
  else if(t<C.tanti){const u=t-C.toti,sh=sin(u*60)*7*Math.exp(-u*4);cam(1.12-.1*eo(prog(u,0,.5)),540+sh,1040,()=>drum23(t,{masini:1}));caption(['Scurtătura o știe',{s:'TOATĂ LUMEA.',f:YEL}],t,C.toti+.06,240,104);}
  else if(t<C.loc){const u=t-C.tanti;shotCam(u,540,1050,1.02,()=>{munte(t);c.fillStyle='#f4f9ff';c.fillRect(-500,1240,2100,1400);R(560,760,620,640,8,'#f6e6c8',10);P('M510,780 L870,520 L1240,780Z','#a5483a',10);R(610,880,110,150,8,'#9fd0ee',8,'#8a5237');for(let i=0;i<7;i++)P(`M${-60+i*88},1420 l0,-150 l30,-34 l30,34 l0,150Z`,'#c98f5f',7);
      G(820,1250,0,1.02,()=>{person(5,0,0,1,{eye:['happy','happy'],mouth:'smile',brow:0});P('M-172,40 Q-196,-196 0,-208 Q196,-196 172,40 Q150,-96 0,-112 Q-150,-96 -172,40Z','#d9445a',9);for(const[x,y]of[[-120,-110],[-60,-155],[0,-165],[60,-155],[120,-110]])E(x,y,11,11,'#fff',0);});
      G(255,1000,-.03,back(prog(u,.3,.6)),()=>{R(-10,150,20,260,4,'#a5633f',6);R(-215,-140,430,290,14,'#a5633f',11);R(-192,-117,384,244,8,'#fffdf2',5);txt('TRECEREA',0,-56,60,{ol:0,f:INK});txt('10 LEI',0,48,100,{ol:0,f:RED});});
      masina(270,1660,1.3,ROSIE,1,{bagaj:1,cap:()=>{capA('tiny','o');capB('tiny','flat');}});snow(-200,-200,1500,2300,t);});
    caption(['Trece prin CURTEA',{s:'lui TANTI MARIA.',f:YEL}],t,C.tanti+.06,240,100);}
  else if(t<C.una){const u=t-C.loc;cam(1.01+u*.012,540,1100,()=>loc23(t,'tiny'));timeTag('16:00',t,C.loc);caption(['După 2 ORE:',{s:'tot 5 KM.',f:YEL}],t,C.loc+.06,330,120);}
  else{const u=t-C.una;cam(1.02+.2*eio(prog(u,.9,1.8)),540,1000,()=>habitaclu(t,{eye:['half','half'],gx:u>.9?.8:0,mouth:'flat',wild:1},{eye:['open','open'],gx:-.5,mouth:'proud',brow:.7,browUp:14},{spate:4,co:{judge:1,gx:u>.9?.8:0}}));caption(['Andru: „Mai știu',{s:'UNA.”',f:YEL}],t,C.una+.06,240,116);}
};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67],[59,62,65,68]],motor=(x,y,v=.12)=>{for(let r=RT(x);r<RT(y)-.05;r+=.24)raw.tone(r,58,.22,v,'sawtooth',54);},claxon=(x,f=392,d=.28,v=.14)=>{for(const k of[1,1.26])tone(x,f*k,d,v,'sawtooth');};
  motor(0,C.toti);claxon(.9,392);claxon(1.4,330,.4,.1);music(.05,C.sti-.05,112,1.3,or);music(C.sti+.05,C.gps-.05,132,1.4,or);
  for(let i=0;i<2;i++)tone(C.gps+.12+i*.16,i?1175:880,.2,.24,'triangle');music(C.gps+.5,C.nimeni-.05,96,1,pn);noise(C.gps+1.2,.4,.3,1800,2,1100);
  music(C.nimeni,C.toti-.02,150,1.5,or);noise(C.nimeni,1.9,.14,600,.5,900);
  tone(C.toti,520,.7,.32,'sawtooth',70);noise(C.toti,.4,.4,2400,3,1500);claxon(C.toti+.5,370);claxon(C.toti+.85,466,.2);claxon(C.toti+1.2,330,.5);music(C.toti+.8,C.tanti-.05,88,1,pn);
  music(C.tanti,C.loc-.05,108,1.4,[[57,60,64,69],[62,65,69,74],[64,68,71,76],[57,60,64,69]]);for(let i=0;i<3;i++)noise(C.tanti+.5+i*.25,.08,.35,2600,1.2,1700);for(let i=0;i<3;i++)tone(C.tanti+1.4+i*.07,2100+i*300,.12,.14,'triangle');
  motor(C.loc,DUR,.09);claxon(C.loc+.9,392);[67,63,60,55].forEach((n,i)=>tone(C.loc+.15+i*.17,mid(n),.4,.28,'triangle'));claxon(C.loc+1.4,330,.4,.1);music(C.loc+1,C.una-.05,84,1,pn);
  music(C.una+.1,DUR-.2,132,1.5,or);[72,76,79].forEach((n,i)=>tone(C.una+.7+i*.08,mid(n),.3,.18,'triangle'));
  for(const k of['sti','gps','nimeni','toti','tanti','loc','una'])noise(C[k]-.06,.2,.35,900,.8,4200);};
