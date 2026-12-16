/* Episodul 9: Bradul și pisica */
DUR=20;
CUT={paw:2.6,dare:5.2,help:8,night:10.2,fall:11.9,morn:13.1,hang:15.2,end:17.4};
const GC=['#ff5d6c','#ffd769','#7fd0ff','#ff9ee0'];
/* globurile: rânduri perfecte, câte o culoare pe rând; indexul 0 = primul pe care îl dărâmă */
const GL=[];[[0,[-150,-50,50,150]],[-66,[-100,0,100]],[-134,[-100,0,100]],[-196,[-50,50]],[-262,[-80,0,80]],[-336,[0]]].forEach(([y,xs],r)=>xs.forEach(x=>GL.push([x,y,GC[r%4]])));
function steaua(x,y,s,r=0){G(x,y,r,s,()=>{c.beginPath();for(let q=0;q<10;q++){const b=q*PI/5-PI/2,z=q%2?14:34;c.lineTo(Math.cos(b)*z,sin(b)*z);}c.closePath();c.fillStyle=YEL;c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();});}
function brad(x,y,s,t,o={}){G(x,y,0,s,()=>G(0,190,o.rot||0,1,()=>{c.translate(0,-190);R(-34,0,68,110,8,'#8a5237');P('M-70,96 L70,96 L52,190 L-52,190Z',RED);
  for(const[yy,w,h]of[[20,230,230],[-120,186,210],[-250,138,190]])P(`M0,${yy-h} L${w},${yy} Q${w/2},${yy+34} 0,${yy+12} Q${-w/2},${yy+34} ${-w},${yy}Z`,'#2f8f5b');
  GL.forEach(([a,b,k],i)=>{if((o.fara||[]).includes(i))return;E(a,b,17,17,k,5);E(a-5,b-6,4,4,'#fff',0);if((Math.floor(t*3)+i)%3===0){c.globalAlpha=.35;E(a,b,32,32,k,0);c.globalAlpha=1;}});if(!o.nostea)steaua(0,-452,1.5);}));}
function glob(x,y,r,col,rot=0){G(x,y,rot,1,()=>{P(`M0,${-r-70} L0,${-r-18}`,null,6);R(-16,-r-22,32,26,6,'#e6c25a',6);E(0,0,r,r,col,9);E(-r*.35,-r*.38,r*.2,r*.13,'rgba(255,255,255,.8)',0,-.7);P(`M${-r*.94},${r*.2} Q0,${r*.5} ${r*.94},${r*.2}`,null,9,'#fff');});}
function cioburi(x,y,k,s=1,col='#ff5d6c'){for(let i=0;i<11;i++){const a=PI+i/10*PI,d=eo(k)*(130+i%3*60)*s;G(x+Math.cos(a)*d,y+sin(a)*d*.7+k*k*90*s*(1+i%2*.4),k*5+i,s,()=>P('M-18,12 L4,-20 L20,10Z',i%3?col:'#fff',5));}}
function laba(x1,y1,x2,y2,s=1){for(const[w,k]of[[72*s,INK],[58*s,'#9b9eb6']]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}E(x2,y2,42*s,36*s,'#dcdcea',7);P(`M${x2+10*s},${y2-14*s} l${20*s},0 M${x2+12*s},${y2+6*s} l${20*s},0`,null,5);}
function picioare9(col='#4a5a9a',b='#6b3f33'){for(const q of[-1,1]){R(q*105-62,700,124,230,20,col);P(`M${q*105-70},900 L${q*105+70},900 L${q*105+70+(q>0?34:0)},1010 L${q*105-70-(q<0?34:0)},1010Z`,b);}}
function rigla(x,y,w,r=0){G(x,y,r,1,()=>{R(0,-24,w,48,6,YEL,6);for(let i=1;i<w/16;i++)P(`M${i*16},-22 l0,${i%5?13:24}`,null,4);});}

render=function(ctx,t){start(ctx);const C=CUT;
  if(t<C.paw){const u=t;cam(1.02+u*.02,540,990,()=>{living(t,{notree:1});brad(760,1330,1.2,t);G(250,1080+sin(u*4)*5,0,.95,()=>{picioare9();torso();head({eye:u>1.5?['closed','closed']:['open','squeeze'],gx:.8,gy:.3,mouth:'proud',browUp:6,brow:.4});});
      const y=lerp(1172,1330,eio(prog(u,.5,1.1)));rigla(600,y-30,170);withArm(HOOD,()=>arm(470,1420,600,y-28,40,70));hand(606,y-28);if(u>1.5)for(const[a,b,d]of[[560,760,0],[1000,850,.2],[960,1120,.4]]){const q=prog(u,1.5+d,2.1+d);G(a,b,q,sin(q*PI)*1.3,()=>P('M0,-40 Q5,-5 40,0 Q5,5 0,40 Q-5,5 -40,0 Q-5,-5 0,-40Z','#fff6b8',5));}});
    caption(['Bradul PERFECT.',{s:'10 cm între globuri.',f:YEL}],t,0,250,100);}
  else if(t<C.paw+2.6){const u=t-C.paw,hit=1.75,k=u<hit?Math.max(0,sin(prog(u,.75,1.05)*PI))*.5+Math.max(0,sin(prog(u,1.15,1.45)*PI))*.7+prog(u,1.6,hit):1-prog(u,2,2.3),f=u-hit;
    shotCam(u,540,1000,1,()=>{living(t,{notree:1});P('M1300,420 L700,690 Q820,740 900,720 Q980,800 1300,760Z','#2f8f5b',9);P('M1300,1260 L860,1480 Q980,1560 1300,1540Z','#2f8f5b',9);
      cat(330,1330,1.75,{t,judge:f>0?.9:.35,gx:f>0?0:1,gy:f>0?.4:-.1});
      if(f<0)glob(790,930,105,GC[0],-k*.3);else{const y=930+2600*f*f;if(y<1800)glob(790+f*150,y,105,GC[0],-f*4);}
      laba(480,1400,lerp(610,712,k),lerp(1450,1000,k),1.5);if(f>.45)cioburi(850,1640,prog(f,.45,.85),1.5);});
    caption(['Pisica:',{s:'„Interesant.”',f:YEL}],t,C.paw+.06,250,112);}
  else if(t<C.help){const u=t-C.dare,hit=1.8,f=u-hit,k=prog(u,1.45,hit);cam((1.04+u*.012)*(1+(f>0?Math.exp(-f*6)*.04:0)),540,1010,()=>{living(t,{notree:1});brad(820,1330,1.2,t,{fara:f>0?[0,3]:[3]});
      G(235,1070,0,.95,()=>{picioare9();torso();head(f>.25?{eye:['tiny','tiny'],gx:.6,gy:.3,mouth:'wobble',wild:1,browUp:18,brow:-.5}:{eye:['half','half'],gx:.9,gy:.4,mouth:'flat',brow:-1,wild:.4});withArm(HOOD,()=>arm(232,350,262,f>.25?120:190+sin(u*16)*8,90,40));hand(264,(f>.25?120:190+sin(u*16)*8)-10);if(f<=.25)R(250,62+sin(u*16)*8,28,96,14,SKIN,7);});
      cat(500,1480,.95,{t,judge:1,gx:f>0?-1:-1,gy:-.6});laba(570,1530,lerp(615,640,k),lerp(1590,1362,k),.8);
      if(f>0&&f<.35)E(650-f*60,1330+1500*f*f*1.6,20,20,GC[0],6);if(f>.33)cioburi(700,1690,prog(f,.33,.75),.9);});
    caption(['Andra: „Să nu',{s:'ÎNDRĂZNEȘTI.”',f:YEL}],t,C.dare+.06,250,108);}
  else if(t<C.night){const u=t-C.help;shotCam(u,560,1030,1.06,()=>{living(t,{notree:1});G(215,1120,0,.95,()=>{picioare9();torso();head({eye:['half','half'],gx:.9,mouth:'flat',brow:-.7,wild:.8});withArm(HOOD,()=>arm(-222,330,-40,330,-40,120));R(-30,250,70,60,8,'#fff',5);cioburiMici();hand(0,320);});
      G(730,1000,sin(u*3)*.02,1.05,()=>{andruBody();andruHead({eye:['happy','happy'],mouth:'smile',gx:-.4,browUp:8});});const y=1370+sin(u*3)*6;catHappy(730,y,1.05,t);withArm(BLUE,()=>{arm(495,1370,650,y+170,-60,90);arm(965,1370,820,y+170,60,90);});hand(660,y+165);hand(812,y+165,PI);hearts(730,950,t,4);});
    caption(['Andru: „A vrut',{s:'să AJUTE.”',f:YEL}],t,C.help+.06,240,112);}
  else if(t<C.morn){const u=t-C.night,f=t-C.fall,k=prog(f,0,.5),sh=f<0?sin(u*38)*.035*prog(u,.7,1.5):0,q=f>.5?Math.exp(-(f-.5)*6)*sin((f-.5)*60)*22:0;
    cam(1.03+u*.015,540+q,1000+q,()=>{living(t,{night:1,notree:1});brad(800,1330,1.3,t,{fara:[0,3],rot:sh-1.5*k*k});grade(.95);
      if(f<.45){const r=sh-1.5*k*k;G(800,1577,r,1.3,()=>{c.translate(0,-190);for(const d of[-1,1]){const b=(u*1.1%1)<.1?.1:1;E(d*36,-160,27,26*b,'#ffe36b',5);E(d*36,-160,7,17*b,'#22182c',0);}});glow(800+r*300,1150,420,.35,'255,230,120');}
      if(f>.5){cioburi(400,1560,prog(f,.5,1.1),1.6);cioburi(190,1580,prog(f,.55,1.15),1.3,'#7fd0ff');stars(420,1500,prog(f,.5,1.1),9,160,460);}});
    if(f<.5)caption(['Ora 3',{s:'noaptea…',f:YEL}],t,C.night+.06,240,118);else caption([{s:'TRANC!!!',f:YEL}],t,C.fall+.5,300,170);}
  else if(t<C.hang){const u=t-C.morn;shotCam(u,540,1030,1.04,()=>{living(t,{notree:1});G(255,1010,0,.95,()=>{picioare9();torso();head({eye:['tiny','tiny'],gx:.3,gy:.7,mouth:'wobble',wild:1,browUp:20,brow:-.6});withArm(HOOD,()=>{arm(-232,350,-150,70,-110,20);arm(232,350,150,70,110,20);});hand(-150,60);hand(150,60);});
      G(800,960,0,.98,()=>{picioare9('#3b3550','#2b2438');andruBody();andruHead({eye:['open','open'],gx:-.4,gy:.5,mouth:'smile',browUp:14,brow:.6});});
      brad(880,1370,1.2,t,{fara:[0,3,5,8,12],rot:-PI/2-.03,nostea:1});cat(540,1330,.95,{t,judge:.9,gx:0,gy:-.3});steaua(540,1118,2,sin(t*5)*.1);cioburi(220,1720,.5,.9,'#ffd769');});
    caption(['Andru: „Măcar',{s:'STEAUA e bine.”',f:YEL}],t,C.morn+.06,240,106);}
  else{const fin=t>=C.end,u=t-(fin?C.end:C.hang);shotCam(u,540,1000,1.02,()=>{living(t,{notree:1});
      P('M820,-300 L820,530',null,20);P('M820,-300 L820,530',null,9,'#e6c98a');const sw=sin(t*2.2)*.03;G(820,0,fin?sw*.5:sw,1,()=>{G(0,740,PI,1.15,()=>brad(0,0,1,t,{fara:fin&&u>1.5?[0,3,9]:[0,3]}));});
      if(!fin){G(285,1080,0,1,()=>{picioare9();torso();head({eye:u>.8?['closed','closed']:['open','open'],gx:.8,gy:-.5,mouth:'proud',browUp:8,brow:.3,wild:.5});withArm(HOOD,()=>arm(232,350,285,190,80,50));hand(288,170);R(268,70,28,86,14,SKIN,7);});cat(640,1590,.85,{t,judge:1,gx:.6,gy:-1});}
      else{G(200,1130,0,.9,()=>{picioare9();torso();head({eye:['tiny','tiny'],gx:.8,gy:-.4,mouth:'flat',browUp:18,wild:.8});});const y=lerp(1130,960,back(prog(u,.05,.45))),k=Math.max(0,sin(prog(u,.8,1.1)*PI))*.6+Math.max(0,sin(prog(u,1.3,1.6)*PI))*.6;
        G(600,1330,0,1,()=>{andruBody();andruHead({eye:['happy','happy'],mouth:'laugh',browUp:8});});cat(540,y,.9,{t,judge:.35,gx:1,gy:-.1});withArm(BLUE,()=>{arm(370,1690,425,y+120,-70,0);arm(830,1690,655,y+130,110,60);});hand(430,y+110);hand(652,y+120,PI);laba(600,y+50,lerp(655,688,k),lerp(y+30,915,k),.85);if(u>1.5)E(705-(u-1.5)*90,894+1700*(u-1.5)**2,20,20,GC[2],6);}});
    if(fin)caption(['Pisica:',{s:'„Interesant.”',f:YEL}],t,C.end+.06,230,112);else caption(['Andra: „Acum',{s:'nu mai AJUNGE.”',f:YEL}],t,C.hang+.06,230,106);}
};
function cioburiMici(){for(let i=0;i<4;i++)G(-20+i*18,240-i%2*14,i,.9,()=>P('M-18,12 L4,-20 L20,10Z',i%2?'#ff5d6c':'#fff',5));}
score=function({a,env,raw,tone,noise,music,mid}){const C=CUT,or=[[60,64,67,72],[62,65,69,74],[64,67,71,76],[62,65,71,74]],pn=[[57,60,63,66],[58,61,64,67]];
  /* „O, brad frumos” (melodie populară, domeniu public) */
  const brd=(t0,t1,v)=>{let x=RT(t0)+.05;const e=RT(t1),B=.34;for(const[n,d]of[[67,.5],[72,.75],[72,.25],[72,1],[74,.5],[76,.75],[76,.25],[76,1.25],[76,.25],[74,.25],[76,.25],[77,1],[71,1],[74,1],[72,1.5]]){const L=d*B*2;if(x>e-.15)break;raw.tone(x,mid(n+12),Math.min(L*1.6,e-x),v,'triangle');raw.tone(x,mid(n),Math.min(L*1.2,e-x),v*.7);if(d>=.75)raw.tone(x,mid(48+(n%12?4:0)),.3,v);x+=L;}};
  brd(0,C.paw-.1,.3);brd(C.hang,C.end-.05,.3);music(C.help,C.night-.1,112,1.5,or);music(C.morn+.1,C.hang-.1,126,1.4,or);
  const tip=(t0,t1)=>{let x=RT(t0)+.1,i=0;for(const e=RT(t1);x<e;x+=.26,i++)raw.tone(x,mid([45,48,51,48,45,47,50,47][i%8]+12),.12,.42,'triangle');};
  tip(C.paw,C.paw+1.6);tip(C.dare,C.dare+1.4);tip(C.night,C.fall-.1);tip(C.end,DUR-.2);
  const sparge=(t,v)=>{noise(t,.3,v,5200,.7,2600);for(let i=0;i<7;i++)tone(t+i*.035,3600-(i*733)%1900,.14,.16*v,'triangle');};
  for(const k of['dare','help','morn','hang','end'])noise(C[k]-.06,.2,.4,900,.8,4200);
  for(const d of[.9,1.3])tone(C.paw+d,1800,.12,.2,'triangle',1500);tone(C.paw+1.75,900,.4,.25,'sine',200);sparge(C.paw+2.2,1);
  tone(C.dare+1.8,900,.3,.22,'sine',260);sparge(C.dare+2.13,.8);miau(a,env,C.help+.5,480,700,430,.5);
  for(let i=0;i<9;i++)noise(C.night+.75+i*.1,.07,.18+i*.03,2400,.8,1500);tone(C.fall,700,.5,.35,'triangle',130);tone(C.fall+.5,95,.5,1,'sine',38);noise(C.fall+.5,.5,.9,320,.6);sparge(C.fall+.52,1);sparge(C.fall+.75,.6);
  [84,88,91].forEach((n,i)=>tone(C.morn+1+i*.07,mid(n),.35,.14));for(let i=0;i<4;i++)tone(C.hang+.1+i*.1,320-i*20,.06,.2,'square');miau(a,env,C.end+.2,420,600,520,.45);for(const d of[.95,1.45])tone(C.end+d,1800,.12,.2,'triangle',1500);tone(C.end+1.5,900,.5,.22,'sine',200);sparge(C.end+2.2,.9);};
