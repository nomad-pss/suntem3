/* Scheletul comun: corp întreg, cu brațe legate de umeri (umăr → cot → încheietură → palmă), picioare sau șezut.
   Se încarcă după viu.js. Brațele au lungime fixă; nimeni nu rămâne fără brațe: în repaus atârnă pe lângă corp.
   om('andra', x, y, s, {fata:{…}, st:[x,y,{m:'rel|pumn|arata|desch',cot:±1, cotul:[x,y] când mâna se mișcă mult prin fața corpului}], dr:[…], sezi, haina(), tine(), peste(), r})
   x,y = centrul capului; coordonatele mâinilor sunt ale personajului (umerii la ±198,305; tălpile la 905). */
const OM={andra:{col:HOOD,dk:HOODD,hood:1,skin:SKIN,pant:'#b79ad8',pf:'#fff'},andru:{col:BLUE,dk:BLUED,hood:1,skin:'#f6cda9',pant:'#3b3550',pf:'#e8eef6'}};
FOLK.forEach((f,i)=>OM[i]={col:f[3],dk:f[3],hood:0,skin:f[2],pant:['#4b4b55','#4a4470','#2f3448','#5b3a5e','#46503a','#6b5b8c'][i],pf:['#5b3a2e','#fff','#ffd34d','#fff','#2b2438','#8d4f36'][i]});
const BR1=172,BR2=196,UMX=198,UMY=305;
/* articulația: întoarce cotul și mâna (trasă înapoi dacă ținta e prea departe) */
function cot_(q,x,y,semn){const sx=q*UMX,sy=UMY;let dx=x-sx,dy=y-sy,d=Math.hypot(dx,dy)||1;const M=(BR1+BR2)*.985,m=70;if(d>M||d<m){const k=(d>M?M:m)/d;dx*=k;dy*=k;d*=k;}
  const a=(BR1*BR1-BR2*BR2+d*d)/(2*d),h=Math.sqrt(Math.max(0,BR1*BR1-a*a)),ux=dx/d,uy=dy/d,E1=[sx+ux*a-uy*h,sy+uy*a+ux*h],E2=[sx+ux*a+uy*h,sy+uy*a-ux*h],v=e=>q*(e[0]-sx)+.75*(e[1]-sy);let e=v(E1)>v(E2)?E1:E2;if(semn===-1)e=e===E1?E2:E1;return{sx,sy,ex:e[0],ey:e[1],hx:sx+dx,hy:sy+dy};}
/* palma: +x pornește din încheietură */
function palma(m,skin,deget){const D=(x,y,r,l)=>{G(x,y,r,1,()=>{P(`M0,0 L${l},0`,null,31);});},d=(x,y,r,l)=>G(x,y,r,1,()=>P(`M0,0 L${l},0`,null,18,skin));
  if(m==='desch'){const F=[[40,-22,-.42,34],[48,-8,-.13,40],[48,8,.13,40],[40,22,.42,32]],T=[16,deget*24,deget*1.05,32];for(const f of[...F,T])D(...f);E(24,0,35,33,skin,7);for(const f of[...F,T])d(...f);E(24,0,31,29,skin,0);}
  else if(m==='arata'){D(34,-deget*-6,0,52);d(34,-deget*-6,0,52);E(24,0,34,31,skin,7);d(38,-deget*-6,0,46);P(`M30,${-deget*8} q12,2 20,-2 M28,${-deget*20} q10,2 16,-2`,null,4);}
  else if(m==='pumn'){E(26,0,35,33,skin,7);P('M42,-14 q9,5 15,1 M46,2 q8,4 14,0 M42,16 q8,3 13,-1',null,4);D(20,deget*22,deget*-.25,14);d(20,deget*22,deget*-.25,14);}
  else{D(18,deget*22,deget*.5,24);E(30,0,40,30,skin,7);d(18,deget*20,deget*.5,24);P('M50,-9 q9,2 16,2 M50,7 q8,1 14,0',null,4);}}
function brat(q,t,p){const o=t[2]||{},b=o.cotul?{sx:q*UMX,sy:UMY,ex:o.cotul[0],ey:o.cotul[1],hx:t[0],hy:t[1]}:cot_(q,t[0],t[1],o.cot),L=(a,b2,k)=>a+(b2-a)*k,dx=b.hx-b.ex,dy=b.hy-b.ey,l=Math.hypot(dx,dy)||1,A=Math.atan2(dy,dx),wx=b.ex+dx/l*(l-38),wy=b.ey+dy/l*(l-38),k1=.72,k2=.3,
  d=`M${b.sx},${b.sy} L${L(b.sx,b.ex,k1)},${L(b.sy,b.ey,k1)} Q${b.ex},${b.ey} ${L(b.ex,wx,k2)},${L(b.ey,wy,k2)} L${wx},${wy}`;
  const sus=Math.sin(A)<-.45,deg=(q<0?-1:1)*(sus?-1:1)*(o.deg||1);
  G(wx,wy,A,1.24,()=>palma(o.m||'rel',o.skin||p.skin,deg));
  c.save();c.lineCap='round';c.lineJoin='round';const s=new Path2D(d);c.lineWidth=92;c.strokeStyle=INK;c.stroke(s);c.lineWidth=78;c.strokeStyle=o.col||p.mcol||p.col;c.stroke(s);c.restore();
  /* umărul se topește în corp: rămâne doar cuta de la subraț */
  E(q*(UMX-26),UMY+2,42,44,p.mcol||p.col,0,0);E(q*(UMX-6),UMY-2,39,39,p.mcol||p.col,0);
  G(wx,wy,A,1,()=>R(-16,-43,28,86,12,p.mdk||p.dk,7));}
function pantaloni(p,sezi,al){for(const q of[-1,1])G(0,al===undefined?0:-Math.max(0,q*sin(al))*110,0,1,()=>{if(sezi){R(q*112-54,690,108,230,30,p.pant,9);P(`M${q*112-62},948 Q${q*112-66},900 ${q*112},896 Q${q*112+66},900 ${q*112+62},948Z`,p.pf,9);R(q*108-84,585,168,150,66,p.pant,9);P(`M${q*108-40},712 q40,14 80,0`,null,5,'rgba(40,20,50,.35)');}
    else{R(q*92-66,590,132,280,24,p.pant,9);P(`M${q*98-72},905 Q${q*98-76},846 ${q*98},842 Q${q*98+76},846 ${q*98+72},905Z`,p.pf,9);}});}
function trunchi(p){const k=sin(VT*2.1+(p===OM.andru?1.7:0));G(0,640,0,[1+.005*k,1+.008*k],()=>G(0,-640,0,1,()=>{if(p.hood)P('M-165,235 C-185,110 185,110 165,235 Q0,300 -165,235Z',p.dk);R(-44,130,88,100,30,p.skin,6);P('M-40,196 Q0,226 40,196',null,14,'rgba(120,50,50,.18)');
  P('M-92,205 C-150,212 -206,226 -238,284 L-206,400 L-212,600 Q-212,642 -172,642 L172,642 Q212,642 212,600 L206,400 L238,284 C206,226 150,212 92,205 Q0,276 -92,205Z',p.col,9);P('M-210,602 Q0,620 210,602',null,6,p.hood?p.dk:'rgba(40,20,50,.3)');if(p.hood)P('M-46,246 q-6,50 2,86 M46,246 q8,46 0,74',null,7,'#fff3d0');}));}
function om(cine,x,y,s,o={}){const p={...OM[cine],...(o.p||{})},f={eye:['open','open'],mouth:'flat',...(o.fata||{})},id=sin(VT*1.7+x)*5;
  G(x,y,o.r||0,s,()=>{if(o.spate)o.spate();if(!o.sezi)pantaloni(p,0,o.alerg);trunchi(p);if(o.haina)o.haina();if(o.sezi)pantaloni(p,1);if(o.burta)o.burta(p);
    if(cine==='andra')head(f);else if(cine==='andru')andruHead(f);else{const F=FOLK[cine];head({style:F[0],hair:F[1],skin:F[2],lid:F[2],brow:0,stache:cine===0,glasses:cine===5,...f});}
    if(o.cap)o.cap();if(o.tine)o.tine();
    const jos=q=>o.sezi?[q*128,590+id*.4]:[q*262,676+id*.5];brat(-1,o.st||jos(-1),p);brat(1,o.dr||jos(1),p);if(o.peste)o.peste();});}
