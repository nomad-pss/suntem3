/* Episodul 47: Noi plecăm (Andra, Andru și doi musafiri; de la 22:00 până dimineața, în hol, lângă ușă).
   Musafirii zic „noi plecăm” și nu mai pleacă. După ce scapă de ei, sub pătura de pe canapea e vecinul venit la 00:30: „Hai că plec și eu!”
   Umbrela stă lângă ușă de la început.
   Folosește ep2, ep3, andru, viu, brate (corpurile întregi). */
DUR=40.4;
CUT={vorba:3,usa:6,poze:9,alu:12,comod:14.6,pic:17.2,dim:20.4,ding:23.6,umb:25.4,tot:28.4,plec:31.6,fin:34.6};
REPLICI=[];
/* ---------- MUSAFIRII ---------- */
const HAI47=['#7a5a3c','#3f7a68'];
/* hainele respiră odată cu trunchiul (aceeași transformare ca în trunchi), altfel alunecă pe corp */
const resp47=f=>{const k=sin(VT*2.1);G(0,640,0,[1+.005*k,1+.008*k],()=>G(0,-640,0,1,f));};
const fular47=f=>{P('M34,250 L18,430 Q48,444 80,430 L84,250Z',f,8);P('M24,384 L82,384',null,5);P('M-104,188 Q0,262 104,188 Q124,236 98,262 Q0,330 -98,262 Q-124,236 -104,188Z',f,8);P('M-70,232 Q0,276 78,228',null,5);};
/* paltonul acoperă tot trunchiul, din umeri până sub șold; stând jos se oprește la talie */
const palt47=(k,f,jos)=>()=>resp47(()=>{const h=jos?642:772;P('M-92,205 C-150,212 -206,226 -238,284 L-214,420 L-236,'+h+' Q0,'+(h+(jos?14:34))+' 236,'+h+' L214,420 L238,284 C206,226 150,212 92,205 Q0,276 -92,205Z',k,9);P('M-96,206 L-128,300 L-8,404 L0,330 L8,404 L128,300 L96,206 Q0,286 -96,206Z',k,8);P('M0,396 L0,'+(h+(jos?10:28)),null,7);for(let y=450;y<h-20;y+=84)E(-30,y,12,12,'#ffe9b8',5);if(!jos)for(const q of[-1,1])P('M'+q*92+',612 L'+q*176+',600',null,8);fular47(f);});
const caciula47=(k,coc)=>()=>{const v=coc?-316:-236;P('M-164,-34 C-176,'+(v+40)+' -90,'+v+' '+(coc?14:0)+','+v+' C100,'+v+' 176,'+(v+40)+' 164,-34Z',k,9);R(-178,-76,356,64,30,'#fff',8);for(let x=-130;x<=130;x+=52)P('M'+x+',-62 L'+x+',-28',null,5,'#cfd3e2');E(coc?14:0,v-6,40,40,'#fff',8);};
const caschim47=coc=>()=>{const v=coc?-312:-240;P('M-164,-44 C-172,'+(v+50)+' -80,'+v+' 24,'+v+' Q170,'+(v+8)+' 244,-120 L204,-82 Q166,-128 164,-44Z','#6f8fd6',9);for(const[x,y]of[[-90,-120],[-20,-180],[60,-120],[120,-170]])E(x,y,13,13,'#fff',0);R(-176,-80,352,60,28,'#fff',8);E(232,-94,34,34,'#fff',8);};
/* mișcarea de om viu: se leagănă din tălpi, se lasă pe genunchi când vorbește; v = cât de tare */
const viata47=(x,y,s,v,ph,jos,f)=>{const h=(jos?640:905)*s,b=Math.abs(sin(VT*4.2+ph));G(x,y+h,sin(VT*2.1+ph)*.035*v,[1+.012*b*v,1-.022*b*v],()=>f(0,-h));};
const gz47=(cine,x,y,s,o={})=>viata47(x,y,s,o.v===undefined?.3:o.v,cine==='andra'?.4:2,o.sezi,(a,b)=>om(cine,a,b,s,o));
/* mâinile povestitorului: „uite-așa pește am prins” (0), respectiv o mână care tot explică (1) */
const gest47=(t,k)=>{const q=.5+.5*sin(t*2.6+k*1.9);if(k===0){const x=lerp(120,318,q),y=lerp(440,350,q);return{st:[-x,y,{m:'desch',cotul:[-lerp(318,345,q),lerp(470,505,q)]}],dr:[x,y,{m:'desch',cotul:[lerp(318,345,q),lerp(470,505,q)]}]};}
  return{dr:[lerp(210,268,q),lerp(330,130,q),{m:'desch',cotul:[lerp(338,348,q),lerp(420,280,q)]}],st:[-150,500+q*14,{m:'pumn',cotul:[-322,455]}]};};
/* i: 0 = el, 1 = ea; b = îmbrăcat de stradă */
function mus47(i,x,y,s,b,o={}){viata47(x,y,s,o.v===undefined?.8:o.v,i*2.2,o.sezi,(a,d)=>om(i?3:0,a,d,s,{...o,p:b?{col:HAI47[i],dk:HAI47[i]}:o.p,haina:()=>{if(b)palt47(HAI47[i],i?'#f2b632':'#d9344a')();else if(o.haina)o.haina();},cap:()=>{if(b)caciula47(i?'#d96c80':'#4a6fa5')();if(o.cap)o.cap();}}));}
const zice47=t=>sin(t*15)+sin(t*9.3)>.1?'laugh':'o';
const pijama47=(k)=>()=>resp47(()=>{P('M-92,206 L-30,310 L0,268 L30,310 L92,206 Q0,276 -92,206Z',k,7);for(let x=-150;x<=150;x+=60)P(`M${x},${x*x<8000?325:300} L${x*1.1},628`,null,11,k);P('M0,276 L0,632',null,6);for(const y of[330,430,530])E(0,y,10,10,'#fff',5);});
/* balonul de vorbă plin cu prostioare: crește cât se vorbește */
function balon47(x,y,k,t,d=1){G(x,y,0,k,()=>{P(`M-190,-90 Q-190,-150 -120,-150 L120,-150 Q190,-150 190,-90 L190,-20 Q190,40 120,40 L${d*60},40 L${d*96},104 L${d*4},40 L-120,40 Q-190,40 -190,-20Z`,'#fff',9);for(let r=0;r<3;r++){const w=[270,220,250][r]*clamp((t*2.2+3-r)%4);if(w>12)P(`M-135,${-104+r*50} l${w},0`,null,15,'#b9b2c9');}});}
/* ---------- HOLUL ---------- */
const ceas47=(h,x=270,y=690)=>{R(x-150,y-62,300,124,24,'#2b2438',10);led(h,x,y,74,'#ff5d6c');};
const umbr47=(x,y,s,r=0)=>G(x,y,r,s,()=>{P('M0,-330 L0,-20 q0,34 32,30 q24,-6 20,-30',null,20);P('M0,-330 L0,-20 q0,34 32,30 q24,-6 20,-30',null,8,'#a5633f');P('M0,-340 Q-58,-220 -34,-60 L34,-60 Q58,-220 0,-340Z','#d9344a',9);P('M-4,-330 Q-14,-200 -8,-66 M4,-330 Q24,-200 16,-66',null,5,'#8f1f33');});
/* ușa: x 700–1010; dl = deschisă (se vede afară), z = zi, f() = ce e afară */
function hol47(t,o={}){const g=c.createLinearGradient(0,300,0,1700);g.addColorStop(0,o.noapte?'#5b4a78':'#e9a67c');g.addColorStop(1,o.noapte?'#7a668f':'#f6cf9d');c.fillStyle=g;c.fillRect(-500,-500,2100,3000);c.fillStyle='rgba(255,255,255,.09)';for(let x=-460;x<1500;x+=150)c.fillRect(x,-500,70,2300);c.fillStyle=o.noapte?'#54385a':'#a86a4b';c.fillRect(-500,1640,2100,1000);R(-500,1600,2100,44,0,o.noapte?'#8d7aa8':'#fff0d8',8);
  R(672,772,366,870,12,'#fff0d8',10);if(o.dl){c.save();c.beginPath();c.rect(702,802,306,838);c.clip();c.fillStyle='#e6ead8';c.fillRect(690,790,330,860);c.fillStyle='#9cc0a4';c.fillRect(690,1240,330,400);P('M690,1240 L1020,1240',null,5);R(800,850,190,190,6,o.zi?'#a9d8f7':'#26315c',7);if(o.zi)E(945,895,26,26,'#ffe27a',0);P('M895,850 L895,1040',null,6);if(o.f)o.f();c.fillStyle='#b9b2a8';c.fillRect(690,1530,330,120);P('M690,1530 L1020,1530 M690,1580 L1020,1580',null,6);c.restore();R(702,802,306,838,0,null,9);P('M702,802 L640,770 L640,1700 L702,1640Z','#8f4a3a',9);E(656,1250,9,15,'#ffd34d',5);}
  else{R(702,802,306,838,6,'#b5604a',9);R(742,850,226,300,10,null,7,'#8f4a3a');R(742,1220,226,350,10,null,7,'#8f4a3a');E(985,1370,17,17,'#ffd34d',7);}
  if(o.h)ceas47(o.h);}
/* umbrela uitată: stă în față, pe podea, în toate scenele din hol */
const uit47=()=>umbr47(1000,1880,.8,.09);
/* vecinul, în halat: întâi se plânge, apoi rămâne la povești */
const vecin47=(x,y,s,t,z,o={})=>viata47(x,y,s,z?1:.5,.9,o.sezi,(a,b)=>om(2,a,b,s,{p:{col:'#a34f7a',dk:'#7d3759',pant:'#e6dff0'},haina:()=>resp47(()=>{P('M-92,206 L0,400 L92,214 L52,214 L0,320 L-52,214Z','#7d3759',7);R(-206,440,412,46,10,'#7d3759',7);P('M-10,486 l-26,90 M10,486 l26,90',null,20);P('M-10,486 l-26,90 M10,486 l26,90',null,10,'#7d3759');}),fata:{eye:z?['happy','happy']:['open','open'],gx:-.8,mouth:z?zice47(t+1.1):'det',brow:z?0:1.2,wild:0},st:z?[-250,190+sin(t*6+1)*40,{m:'desch',cotul:[-345,330]}]:[-215,120+sin(t*16)*26,{m:'arata',cotul:[-345,270]}],...o}));
/* pătura cu cineva sub ea: k = 1 întreagă, 0 = alunecată jos */
const patura47=(x,y,t,k)=>{if(k<=.02)return;const b=sin(t*2.4)*8;G(x,y+(1-k)*620,0,[1+(1-k)*.25,k],()=>{P(`M-250,520 Q-262,250 -214,120 Q-190,40 -140,${20-b} Q-150,${-150-b} 0,${-168-b} Q150,${-150-b} 140,${20-b} Q190,40 214,120 Q262,250 250,520 Q200,556 150,524 Q100,556 50,524 Q0,556 -50,524 Q-100,556 -150,524 Q-200,556 -250,520Z`,'#4f9a8b',10);c.save();const p=new Path2D(`M-250,520 Q-262,250 -214,120 Q-190,40 -140,${20-b} Q-150,${-150-b} 0,${-168-b} Q150,${-150-b} 140,${20-b} Q190,40 214,120 Q262,250 250,520Z`);c.clip(p);c.fillStyle='rgba(255,236,170,.5)';for(let i=-3;i<4;i++)c.fillRect(i*88-14,-200,28,760);c.fillStyle='rgba(30,70,70,.28)';for(let i=0;i<8;i++)c.fillRect(-300,-130+i*92,600,28);c.restore();});};

render=function(ctx,t){start(ctx);VT=RT(t);const C=CUT,hap=['happy','happy'],tiny=['tiny','tiny'],half=['half','half'],op=['open','open'],inc=['closed','closed'],S=.68,Y=1130;
  if(t<C.vorba){const u=t,b=Math.abs(sin(clamp(u-.5,0,1.05)*PI*3))*70;shotCam(u,540,1080,1.02,()=>{living(t,{notree:1,night:1});sofa();ceas47('22:00',540);const L=[[-128,590-b,{m:'desch',cotul:[-300,470]}],[128,590-b,{m:'desch',cotul:[300,470]}]];
      gz47('andra',135,1120,.6,{sezi:1,fata:{eye:u>.6?hap:half,mouth:u>.6?'laugh':'flat',gx:.6,browUp:u>.6?10:0}});gz47('andru',945,1110,.6,{sezi:1,fata:{eye:u>.6?hap:half,mouth:u>.6?'smile':'flat',gx:-.6,glasses:1}});
      mus47(0,400,1100,.66,0,{sezi:1,fata:{eye:hap,mouth:zice47(t),brow:.2},st:L[0],dr:L[1]});mus47(1,675,1100,.66,0,{sezi:1,fata:{eye:op,gx:-.5,mouth:'smile',brow:0},st:L[0],dr:L[1]});});caption(['Musafirii:',{s:'„Noi PLECĂM!”',f:YEL}],t,.06,240,118);}
  else if(t<C.usa){const u=t-C.vorba;shotCam(u,540,1080,1.02,()=>{hol47(t,{h:'23:00'});gz47('andra',112,Y-50,.58,{fata:{eye:u>1.6?half:hap,mouth:'smile',gx:.6}});
      gz47('andru',860,Y-50,.6,{fata:{eye:u>1.6?half:hap,mouth:'smile',glasses:1,gx:-.7},dr:[206,483+sin(t*7)*8,{m:'pumn',cotul:[314,425]}]});
      mus47(1,640,Y+4,.64,1,{fata:{eye:hap,mouth:zice47(t+.7),brow:0},...gest47(t,1)});mus47(0,372,Y+40,.66,1,{fata:{eye:op,gx:.8,mouth:zice47(t),brow:.2},...gest47(t,0)});balon47(330,840,back(prog(u,.3,.6))*.72,t,1);balon47(590,905,back(prog(u,.9,1.2))*.6,t+.8,-1);uit47();});caption(['La ușă, încă',{s:'O VORBĂ.',f:YEL}],t,C.vorba+.06,240,128);}
  else if(t<C.poze){const u=t-C.usa,z=u>1.35,k=eo(prog(u,.1,.45)),V=.64;shotCam(u,540,1080,1.02,()=>{hol47(t,{h:'00:30',dl:1});vecin47(lerp(1180,940,k),Y-40,V,t,z);gz47('andra',100,Y-60,V*.88,{fata:{eye:z?half:tiny,mouth:z?'flat':'wobble',gx:.7,bags:z?1:0}});gz47('andru',748,Y-50,V*.92,{fata:{eye:z?half:tiny,mouth:z?'flat':'wobble',glasses:1,gx:z?-.2:.8}});
      mus47(1,555,Y+16,.62,1,{v:z?.8:.1,fata:{eye:op,gx:.8,mouth:z?zice47(t+.7):'o',brow:0},...(z?gest47(t,1):{})});mus47(0,320,Y+50,.64,1,{v:z?.9:.1,fata:{eye:z?hap:op,gx:.8,mouth:z?zice47(t):'o',brow:.2},...(z?gest47(t,0):{})});
      if(z){balon47(300,850,.6,t,1);balon47(880,850,back(prog(u,1.45,1.75))*.66,t+1.3,1);}uit47();});caption(z?['Rămâne și el',{s:'LA POVEȘTI.',f:YEL}]:['Vecinul vine',{s:'să se PLÂNGĂ.',f:YEL}],t,z?C.usa+1.4:C.usa+.06,240,z?118:112);}
  else if(t<C.alu){const u=t-C.poze,n=Math.min(4,Math.floor(u/.55)),f=eo(prog(u-n*.55,0,.18));shotCam(u,540,1080,1.02,()=>{hol47(t,{h:'02:00'});gz47('andra',150,1010,.56,{v:1.6,fata:{eye:half,mouth:'flat',gx:.7,gy:.5,bags:1}});gz47('andru',935,1000,.56,{v:1.6,fata:{eye:half,mouth:'flat',glasses:1,gx:-.7,gy:.5}});
      mus47(0,540,1010,.6,0,{fata:{eye:hap,mouth:zice47(t),brow:.2}});
      G(540,1430,-.03,1,()=>{R(-300,-360,600,720,60,'#2b2438',12);R(-262,-310,524,560,22,'#8fd0f5',6);c.save();c.beginPath();c.rect(-260,-308,520,556);c.clip();const poza=(k)=>{c.fillStyle='#8fd0f5';c.fillRect(-262,-310,524,560);E(150,-220,44,44,'#ffe27a',0);c.fillStyle='#3f8fc4';c.fillRect(-262,20,524,90);c.fillStyle='#f2d79a';c.fillRect(-262,100,524,160);G(-30+k*5,40,(k%2?.04:-.03),.88,()=>{torso('#ff8f5d','#e07440',false);head({style:'short',hair:'#4b4b55',skin:'#eec29e',lid:'#eec29e',stache:1,brow:0,eye:k%3===1?inc:hap,mouth:k%2?'laugh':'smile'});});};
        G(-540*f,0,0,1,()=>{if(f<1)poza(n);});G(540*(1-f),0,0,1,()=>poza(n+1));c.restore();R(-262,-310,524,560,22,null,8);txt((n+1)+' din 3.482',0,302,54,{ol:0});});
      for(const[x,r]of[[250,.1],[830,-.1]])G(x,1490,r,1.35,()=>{E(0,0,42,52,'#eec29e',9);E(x<540?18:-18,-22,34,18,'#eec29e',7,x<540?.3:-.3);});});caption(['Mai stau, să',{s:'arate POZE.',f:YEL}],t,C.poze+.06,240,120);}
  else if(t<C.pic){const z=t>=C.comod,u=t-(z?C.comod:C.alu),st=z||u>1.25;shotCam(u,540,1080,1.02,()=>{hol47(t,{h:z?'03:30':'03:00',noapte:st});
      const casc=sin(t*3)>-.2,PA={col:'#9fc3ea',dk:'#6f8fd6',pant:'#9fc3ea',hood:0},PB={col:'#f3b6c8',dk:'#d9809b',pant:'#f3b6c8',hood:0},K=eio(prog(u,.85,1.2)),D=[lerp(262,205,K),lerp(676,10,K),{m:'arata',cotul:[lerp(300,342,K),lerp(480,170,K)]}];
      if(!z){R(246,1000,68,100,12,'#fff',8);R(266,1020,28,58,8,st?'#8d8798':'#ffe27a',6);gz47('andra',112,Y-40,.6,{p:PB,haina:pijama47('#fff'),fata:{eye:half,mouth:casc?'o':'flat',bags:1,gx:.6},cap:caschim47(1),dr:D});}
      else gz47('andra',112,Y-40,.6,{p:PB,haina:pijama47('#fff'),fata:{eye:tiny,mouth:'wobble',bags:1,gx:.8},cap:caschim47(1)});
      const per=()=>{P('M-150,-90 Q0,-120 150,-90 Q178,0 150,96 Q0,122 -150,96 Q-178,0 -150,-90Z','#fff',9);P('M-110,-50 q30,10 40,40 M110,60 q-30,-10 -40,-40',null,5,'#b9b2c9');};
      gz47('andru',880,Y,S,{p:PA,haina:pijama47('#fff'),fata:{eye:z?tiny:half,mouth:z?'o':casc?'flat':'o',glasses:1,gx:-.7},cap:caschim47(),tine:()=>{if(!z)G(0,430,sin(t*2)*.03,1.1,per);},...(z?{st:[-190,420,{m:'desch',cotul:[-325,420]}],dr:[120,430,{m:'desch',cotul:[322,440]}]}:{st:[-150,440,{m:'pumn',cotul:[-322,440]}],dr:[150,440,{m:'pumn',cotul:[322,440]}]})});
      if(z){const k=eo(prog(u,.1,.5));mus47(1,345,Y+18,.64,0,{...gest47(t,1),fata:{eye:hap,mouth:zice47(t+.7),brow:0}});mus47(0,615,Y+14,S,0,{r:.05,spate:()=>G(lerp(330,40,k),lerp(420,-60,k),-.3*k,1.5,per),fata:{eye:u>.8?inc:hap,mouth:u>.8?'smile':'laugh',brow:0},st:[-150,-20,{m:'pumn',cotul:[-330,150]}],dr:[150,-20,{m:'pumn',cotul:[330,150]}]});}
      else{mus47(1,665,Y+6,.64,0,{fata:{eye:hap,mouth:zice47(t+.7),brow:0},...gest47(t,1)});mus47(0,420,Y+44,.64,0,{fata:{eye:op,gx:.8,mouth:zice47(t),brow:.2},...gest47(t,0)});}
      uit47();if(st){c.fillStyle='rgba(30,16,70,.28)';c.fillRect(-500,-500,2100,3000);}});
    caption(z?['Musafirul: „Ce',{s:'COMOD e!”',f:YEL}]:['Gazdele fac',{s:'ALUZII.',f:YEL}],t,(z?C.comod:C.alu)+.06,240,z?122:136);}
  else if(t<C.dim){const u=t-C.pic;shotCam(u,540,1080,1.02,()=>{hol47(t,{h:'05:00',noapte:1});const leg=.02+.13*Math.pow((t*.55)%1,2),PA={col:'#9fc3ea',dk:'#6f8fd6',pant:'#9fc3ea',hood:0},PB={col:'#f3b6c8',dk:'#d9809b',pant:'#f3b6c8',hood:0};
      const panza=(x,y,s,q)=>G(x,y,0,[s*q,s],()=>{P('M0,0 L190,20 M0,0 L150,130 M0,0 L20,190 M95,10 Q96,50 75,65 Q50,90 10,95 M150,16 Q150,84 118,102 Q80,140 16,150',null,5,'#e9e4f5');});
      gz47('andra',112,Y-40,.6,{p:PB,haina:pijama47('#fff'),fata:{eye:op,mouth:'flat',bags:1,gx:.2,wild:0},cap:()=>{caschim47(1)();for(const q of[-1,1])G(q*62,26,q*.08,1,()=>{R(-8,-62,16,124,5,'#e0b070',6);E(0,-62,11,10,'#d9344a',5);});}});
      G(850,1760,leg,1,()=>gz47('andru',0,Y-1760,S,{p:PA,haina:pijama47('#fff'),fata:{eye:inc,mouth:'drool',glasses:1},cap:caschim47(),dr:[196,360,{m:'pumn',cotul:[322,420]}],peste:()=>{panza(236,-30,1,-1);}}));panza(30,820,1.1,1);
      for(let i=0;i<3;i++){const q=(t*.45+i/3)%1;c.globalAlpha=sin(q*PI);txt('Z',800-q*70+sin(q*7)*20,990-q*230,54+q*50,{f:'#cfe2ff'});c.globalAlpha=1;}
      mus47(1,632,Y+4,.63,0,{fata:{eye:op,gx:.9,mouth:zice47(t+.7),brow:0},...gest47(t,1)});mus47(0,365,Y+44,.65,0,{fata:{eye:op,gx:.9,mouth:zice47(t),brow:.2},...gest47(t,0)});balon47(330,840,.72,t,1);balon47(590,905,.6,t+.8,-1);uit47();});caption(['Andru doarme',{s:'în PICIOARE.',f:YEL}],t,C.pic+.06,240,116);}
  else if(t<C.umb){const z=t>=C.ding,u=t-(z?C.ding:C.dim),q=prog(u,.2,2.6),J=(p,h)=>z?0:-Math.abs(sin(t*6+p))*h,PA={col:'#9fc3ea',dk:'#6f8fd6',pant:'#9fc3ea',hood:0},PB={col:'#f3b6c8',dk:'#d9809b',pant:'#f3b6c8',hood:0},sh=z?sin(u*60)*5*Math.exp(-u*3):0;
    cam(1.02+(z?eio(prog(u,.2,.9))*.12:0),540+sh,1080,()=>{hol47(t,{h:'08:00',dl:!z,zi:1,f:()=>{const s=.42,y=lerp(1270,1500,q);mus47(0,785,y,s,1,{fata:{eye:hap,mouth:'laugh',brow:0},st:[-236,60+sin(t*9)*40,{m:'desch',cotul:[-345,240]}]});mus47(1,928,y,s,1,{fata:{eye:hap,mouth:'smile',brow:0},dr:[236,60+sin(t*9)*40,{m:'desch',cotul:[345,240]}]});}});
      const F=z?{eye:tiny,mouth:'wobble',browUp:20}:{eye:hap,mouth:'laugh'},A=[[-236,40,{m:'desch',cotul:[-345,220]}],[236,40,{m:'desch',cotul:[345,220]}]];
      gz47('andra',180,Y+20+J(0,90),S,{p:PB,haina:pijama47('#fff'),fata:{...F,bags:1,gx:.8},cap:caschim47(1),st:A[0],dr:A[1]});gz47('andru',490,Y+20+J(1.2,90),S,{p:PA,haina:pijama47('#fff'),fata:{...F,glasses:1,gx:.8},cap:caschim47(),st:A[0],dr:A[1]});
      uit47();if(!z)confetti47(t);else for(let i=0;i<3;i++){const k=(u*1.6+i/3)%1;c.globalAlpha=1-k;E(855,1220,120+k*170,120+k*170,null,12,0,YEL);c.globalAlpha=1;}});caption(z?[{s:'DING-DONG!',f:YEL}]:['Dimineața, în',{s:'sfârșit, PLEACĂ!',f:YEL}],t,(z?C.ding:C.dim)+.06,z?300:240,z?140:112);}
  else if(t<C.plec){const z=t>=C.tot,u=t-(z?C.tot:C.umb),PA={col:'#9fc3ea',dk:'#6f8fd6',pant:'#9fc3ea',hood:0},PB={col:'#f3b6c8',dk:'#d9809b',pant:'#f3b6c8',hood:0};
    if(!z)shotCam(u,540,1080,1.02,()=>{hol47(t,{h:'08:01',dl:1,zi:1,f:0});gz47('andra',130,Y,S*.94,{p:PB,haina:pijama47('#fff'),fata:{eye:tiny,mouth:'wobble',bags:1,gx:.8},cap:caschim47(1)});gz47('andru',395,Y,S,{p:PA,haina:pijama47('#fff'),fata:{eye:tiny,mouth:'flat',glasses:1,gx:.8},cap:caschim47()});
      const k=eo(prog(u,1.2,1.55));const E0=eo(prog(u,.05,.55))*(1-eio(prog(u,2.15,2.75)));mus47(1,lerp(800,682,E0),lerp(1187,Y+4,E0),lerp(.5,.65,E0),1,{fata:{eye:hap,mouth:'smile',brow:0}});mus47(0,lerp(925,905,E0),lerp(1205,Y+30,E0),lerp(.48,.66,E0),1,{fata:{eye:hap,mouth:zice47(t),brow:.1},tine:()=>{if(u>=1.2)umbr47(lerp(140,-196,k),lerp(1000,230,k),1.2,lerp(.09,-.08,k));},...(u>=1.2?{st:[lerp(-262,-190,k),lerp(676,120,k),{m:'pumn',cotul:[-335,300]}]}:{})});if(u<1.2)uit47();});
    else shotCam(u,540,1080,1.02,()=>{living(t,{notree:1});sofa();ceas47('08:05',540);const k=eo(prog(u,.05,.4)),w=u>2.2,F=w?{eye:tiny,mouth:'o',browUp:18}:{eye:inc,mouth:'smile'},dy=(1-k)*-160+sin(prog(u,.4,.75)*PI)*14;
      patura47(540,1050,t,1);gz47('andra',185,1100+dy,.68,{sezi:1,p:PB,haina:pijama47('#fff'),fata:{...F,bags:1,gx:.9},cap:caschim47(1)});gz47('andru',895,1095+dy,.68,{sezi:1,p:PA,haina:pijama47('#fff'),fata:{...F,glasses:1,gx:-.9},cap:caschim47()});
      if(u>.7)for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=sin(q*PI);txt('Z',690+q*60+sin(q*7)*14,900-q*110,44+q*40,{f:'#cfe2ff'});c.globalAlpha=1;}});
    caption(z?['În sfârșit,',{s:'SINGURI.',f:YEL}]:['Au uitat',{s:'UMBRELA.',f:YEL}],t,(z?C.tot:C.umb)+.06,240,132);}
  else{const z=t>=C.fin,u=t-(z?C.fin:C.plec),PA={col:'#9fc3ea',dk:'#6f8fd6',pant:'#9fc3ea',hood:0},PB={col:'#f3b6c8',dk:'#d9809b',pant:'#f3b6c8',hood:0},q=z?eio(prog(u,.3,3.1)):0,min=z?Math.round(lerp(490,1320,q)/5)*5:485,ora=String(min/60|0).padStart(2,'0')+':'+String(min%60).padStart(2,'0');
    const bate=z?u>3.5:u>.75,b=bate?Math.abs(sin(clamp(u-(z?3.6:.85),0,1.05)*PI*3))*70:0,L=[[-128,590-b,{m:'desch',cotul:[-300,470]}],[128,590-b,{m:'desch',cotul:[300,470]}]],sus=z?0:sin(prog(u,.05,.5)*PI)*-60,obos=z&&u>.9;
    shotCam(u,540,1080,1.02,()=>{living(t,{notree:1,night:min>=1020});sofa();ceas47(ora,540);
      vecin47(540,1080+sus,.74,t,1,{sezi:1,fata:{eye:hap,mouth:!z&&u<.7?'laugh':zice47(t+1.1),brow:0},...(bate||!z?{st:L[0],dr:L[1]}:gest47(t*1.3,0))});if(!z)patura47(540,1050,t,1-eo(prog(u,.02,.35)));
      const f=obos?{eye:u>2.6?inc:half,mouth:u>2.6?'drool':'flat'}:{eye:tiny,mouth:z?'wobble':'o',browUp:18},cad=z?eio(prog(u,2.2,2.9))*.1:0;
      G(165,1535,cad,1,()=>gz47('andra',0,-440,.66,{sezi:1,p:PB,haina:pijama47('#fff'),fata:{...f,bags:1,gx:.9},cap:caschim47(1)}));G(915,1535,-cad,1,()=>gz47('andru',0,-445,.66,{sezi:1,p:PA,haina:pijama47('#fff'),fata:{...f,glasses:1,gx:-.9},cap:caschim47()}));
      if(z&&!bate)balon47(560,880,back(prog(u,.3,.6))*.62,t,1);if(min>=1020){c.fillStyle='rgba(30,16,70,.2)';c.fillRect(-500,-500,2100,3000);}});
    caption(z?['Vecinul încă',{s:'PLEACĂ.',f:YEL}]:['Vecinul: „Hai că',{s:'PLEC și eu!”',f:YEL}],t,(z?C.fin:C.plec)+.06,240,z?136:116);}
};
const confetti47=t=>{for(let i=0;i<34;i++){const q=(t*.5+i*.137)%1;G((i*397)%1080,520+q*1300,q*9+i,1,()=>R(-12,-7,24,14,3,['#ff5d6c','#ffd769','#7fd0ff','#8ff0a4'][i%4],4));}};
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],vb=[[57,60,64,67],[55,59,62,65]],lul=[[60,64,67,64],[57,60,64,60],[53,57,60,57],[55,59,62,59]];
  const jos=x=>[67,63,60].forEach((n,i)=>tone(x+i*.15,mid(n),.35,.26,'triangle')),sus=x=>[60,64,67,72].forEach((n,i)=>tone(x+i*.07,mid(n),.45,.17,'triangle')),pal=x=>noise(x,.05,.8,900,.9,400),pas=(a,b)=>{for(let x=a;x<b;x+=.42)noise(x,.08,.3,500,.8,230);};
  for(let i=0;i<3;i++)pal(C.vorba-3+.72+i*.34);sus(1.75);
  music(C.vorba+.05,C.usa-.05,104,1.1,or);jos(C.vorba+2);
  noise(C.usa+.02,.2,.5,350,.8,140);for(let i=0;i<3;i++)noise(C.usa+.1+i*.14,.06,.9,260,.9,140);for(let i=0;i<4;i++)tone(C.usa+.5+i*.2,mid(41-i%2),.15,.3,'triangle');sus(C.usa+1.4);music(C.usa+1.7,C.poze-.05,104,1,or);
  for(let i=0;i<5;i++){noise(C.poze+i*.55+.02,.09,.35,1800,1,3200);tone(C.poze+i*.55+.1,mid(76+i%2*3),.12,.13,'sine');}music(C.poze+.05,C.alu-.05,88,.9,or);
  music(C.alu+.05,C.alu+1.2,72,1,lul);noise(C.alu+1.25,.03,1,2600,1.5,1500);tone(C.alu+1.4,mid(45),.8,.2,'sine');
  tone(C.comod+.12,300,.25,.18,'sine',620);noise(C.comod+.45,.2,.45,420,.7,200);music(C.comod+.7,C.pic-.05,72,1,lul);
  music(C.pic+.05,C.dim-.1,60,1,lul);for(const x of[.5,1.9])tone(C.pic+x,95,.75,.2,'sawtooth',62);for(let i=0;i<6;i++)noise(C.pic+.2+i*.5,.02,.35,3200,2,3000);
  noise(C.dim+.02,.2,.5,350,.8,140);[60,64,67,72,76].forEach((n,i)=>tone(C.dim+.2+i*.08,mid(n),.6,.17,'triangle'));music(C.dim+.7,C.ding-.05,138,1.4,or);
  tone(C.ding+.05,mid(76),.9,.3,'sine');tone(C.ding+.5,mid(72),1.2,.3,'sine');tone(C.ding+1.1,mid(41),.7,.25,'triangle');
  noise(C.umb+.02,.2,.5,350,.8,140);jos(C.umb+.4);tone(C.umb+1.25,420,.22,.16,'sine',860);music(C.umb+1.6,C.tot-.05,104,1,or);
  music(C.tot+.3,C.tot+2.1,66,1,lul);noise(C.tot+.38,.2,.6,320,.7,130);for(const x of[1,2])tone(C.tot+x,92,.6,.16,'sawtooth',62);tone(C.tot+2.25,mid(41),.8,.25,'triangle');
  noise(C.plec+.03,.3,.4,1200,.8,3000);tone(C.plec+.08,260,.3,.22,'sine',720);for(let i=0;i<3;i++)pal(C.plec+1.02+i*.34);jos(C.plec+2.2);
  music(C.fin+.1,C.fin+3.3,150,1.1,or);for(let i=0;i<20;i++)noise(C.fin+.35+i*.14,.02,.35,3200,2,3000);tone(C.fin+3.35,mid(72),.5,.16,'sine');for(let i=0;i<3;i++)pal(C.fin+3.77+i*.34);tone(C.fin+4.95,mid(43),.7,.26,'triangle');
  for(const k of['vorba','usa','poze','alu','comod','pic','dim','umb','tot','plec','fin'])noise(C[k]-.06,.2,.18,900,.8,4200);};
