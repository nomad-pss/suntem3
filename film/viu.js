/* Viață între glume: clipit, respirat, privire, gură. Se încarcă imediat înaintea episodului.
   Episodul pune VT=RT(t) la începutul lui render și umple REPLICI cu [cine, când (timp din scenariu), câte secunde].
   Personajele nu au voci, așa că gura NU articulează: expresia rămâne, doar tresare lent. La o replică se mișcă puțin mai mult. */
let VT=0,REPLICI=[];
const DECALAJ={andra:0,andru:1.7,mama:.9,pisica:2.3};
function vorbeste(cine){for(const[q,t,dur]of REPLICI)if(q===cine){const u=VT-RT(t);if(u>=0&&u<=dur)return sin(u/dur*PI);}return 0;}
const clipeste=(id,p=3.3)=>{const n=VT+(DECALAJ[id]||0)+1.1,k=Math.floor(n/p),q=n-k*p-.5*Math.abs(sin(k*7.3));return q>=0&&q<.13||(k%3===1&&q>.24&&q<.35);};
function viu(id,o,f){const v=vorbeste(id),b=DECALAJ[id]||0,p={...o,eye:[...(o.eye||['open','open'])]};
  if(clipeste(id,p.eye[0]==='tiny'?4.6:3.3))p.eye=p.eye.map(e=>['open','half','tiny'].includes(e)?'closed':e);
  if(!p.eye.includes('closed')){const k=Math.floor((VT+b)/1.3);p.gx=(o.gx||0)+sin(k*12.9)*.1;p.gy=(o.gy||0)+sin(k*7.7)*.07;}
  p.browUp=(o.browUp||0)+4*v;const A=.35+.65*v;
  G(0,170,sin(VT*1.5+b)*(.012+.01*v),1,()=>G(0,-170+sin(VT*2.1+b)*2.5,0,1,()=>{GURA=[1+.07*A*sin(VT*3.1+b),1+.2*A*sin(VT*4.3+b*2),.05*A*sin(VT*2.3+b)];f(p);GURA=[1,1,0];}));}
{const h0=head,a0=andruHead,t0=torso,c0=cat;let in_=0;
 head=o=>{const id=o.style==='curly'?'mama':!o.style||o.style==='bun'?'andra':0;if(in_||!id)return h0(o);in_=1;viu(id,o,h0);in_=0;};
 andruHead=(o={})=>{if(in_)return a0(o);in_=1;viu('andru',o,a0);in_=0;};
 torso=(...r)=>{const s=sin(VT*2.1+(r[0]===BLUE||r[0]===GEACA?1.7:0));G(0,760,0,[1+.005*s,1+.009*s],()=>G(0,-760,0,1,()=>t0(...r)));};
 cat=(x,y,s,o={})=>G(x,y+200*s,0,[1,1+.014*sin(VT*2.6)],()=>{const p={...o,rot:(o.rot||0)+sin(VT*.9)*.025};c0(0,-200*s,s,p);
   if(clipeste('pisica',4.2)&&!o.shock){const k=(o.pal||['#9b9eb6'])[0];G(0,-200*s,0,s,()=>G(0,-70,p.rot,1,()=>{for(const d of[-1,1]){E(d*62,-20,43,41,k,0);P(`M${d*62-32},-20 Q${d*62},2 ${d*62+32},-20`,null,10);}}));}});}
