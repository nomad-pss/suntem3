/* Andru și recuzita comună pentru episoadele cu el */
const BLUE='#4f74c4',BLUED='#3a579b',GEACA='#3c7a5c',AH='#33283a';
function andruHead(o={}){const sk=o.skin||'#f6cda9';head({...o,style:'andru',hair:AH,skin:sk,lid:o.lid||'#dfae8a',under:()=>P('M-143,14 C-148,98 -78,166 0,168 C78,166 148,98 143,14 C128,58 106,82 72,84 C40,74 -40,74 -72,84 C-106,82 -128,58 -143,14Z','rgba(70,45,55,.3)',0)});
  P('M-154,0 C-182,-150 -116,-216 -26,-204 C10,-250 120,-236 148,-170 C182,-130 168,-50 154,0 C146,-48 134,-74 112,-96 C60,-82 10,-90 -30,-112 C-60,-84 -108,-74 -128,-60 C-142,-44 -150,-24 -154,0Z',AH);P('M-26,-204 q-16,-34 6,-52 M60,-232 q6,-30 34,-34 M-92,-150 Q-60,-182 -20,-180 M30,-190 Q80,-200 112,-164',null,7,AH);P('M-90,-146 Q-60,-174 -24,-174 M34,-186 Q78,-194 106,-164',null,7,'#5d4b68');}
function andruBody(j){if(j)for(const q of[-1,1]){R(q*105-62,700,124,250,20,'#3b3550');P(`M${q*105-70},920 L${q*105+70},920 L${q*105+70+(q>0?34:0)},1030 L${q*105-70-(q<0?34:0)},1030Z`,'#2b2438');}j?torso(GEACA,'#2d5c45'):torso(BLUE,BLUED);if(j){P('M0,290 L0,760',null,7);}}
function withArm(col,f){ARM=col;f();ARM=HOOD;}
const ANDRA_IDLE=()=>{};
function heart(x,y,s,a=1){G(x,y,0,s,()=>{c.globalAlpha=a;P('M0,40 C-70,-8 -38,-56 0,-20 C38,-56 70,-8 0,40Z','#ff4d6d',7);c.globalAlpha=1;});}
function hearts(x,y,t,n=4){for(let i=0;i<n;i++){const q=(t*.6+i/n)%1;heart(x+sin(i*2.4)*210+sin(t*4+i)*14,y-q*260,.7+.4*sin(i+1),1-q);}}
function catHappy(x,y,s,t){cat(x,y,s,{t});G(x,y,0,s,()=>G(0,-70,0,1,()=>{for(const d of[-1,1]){E(d*62,-20,43,41,'#9b9eb6',0);P(`M${d*62-32},-8 Q${d*62},-48 ${d*62+32},-8`,null,10);E(d*96,22,22,13,'rgba(255,120,130,.5)',0);}}));}
function mushroom(x,y,s=1){G(x,y,0,s,()=>{c.globalAlpha=.3;E(0,-70,150,130,YEL,0);c.globalAlpha=1;P('M-34,-50 L34,-50 L46,50 L-46,50Z','#fff3d0');P('M-110,-46 C-110,-150 110,-150 110,-46 Q0,-22 -110,-46Z','#ff5d4d');E(-50,-78,18,14,'#fff',0);E(8,-98,22,16,'#fff',0);E(62,-72,15,12,'#fff',0);E(-12,0,5,7,INK,0);E(14,0,5,7,INK,0);P('M-8,16 q9,9 18,0',null,5);});}
function tag(label,val,bad,t,t0){const k=back(prog(t,t0,t0+.15));G(540,196,0,lerp(.85,1,k),()=>{R(-235,-56,470,112,24,'#fff',8);txt(label,-210,0,40,{ol:0,f:'#777',al:'left'});txt(val,210,0,54,{ol:0,f:bad?RED:'#2f8f5b',al:'right'});});}
function nerves(v,t){const sh=v>.9?sin(t*60)*5:0;G(540+sh,196,0,1,()=>{R(-290,-50,580,100,26,'#fff',8);txt('NERVI',-265,0,42,{ol:0,f:'#2b1b33',al:'left'});R(-100,-24,365,48,16,'#e6e3ee',5);const w=365*clamp(v);if(w>8)R(-100,-24,w,48,16,v<.4?'#59c27a':v<.75?'#ffb52e':'#ff3b4e',5);});}
function sweat(){P('M112,-70 q26,40 0,52 q-26,-12 0,-52','#a8e0ff',5);}
function miau(a,env,t,f0,f1,f2,v=.5){t=RT(t);const o=a.createOscillator(),f=a.createBiquadFilter(),g=env(t,v,.12,.6);o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+.22);o.frequency.linearRampToValueAtTime(f2,t+.72);f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(800,t);f.frequency.linearRampToValueAtTime(1900,t+.28);f.frequency.linearRampToValueAtTime(800,t+.75);o.connect(f);f.connect(g);o.start(t);o.stop(t+.8);}
function start(ctx){c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;ARM=HOOD;c.fillStyle='#1b1230';c.fillRect(0,0,W,H);}
function shotCam(u,cx,cy,z,f){cam(z*(1+.07*(1-eo(prog(u,0,.2)))+u*.018),cx,cy,f);}
