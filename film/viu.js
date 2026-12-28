/* Viață între glume: clipit, respirat, gura care se mișcă și „limba de droid” a personajelor.
   Se încarcă imediat înaintea episodului. Episodul pune VT=RT(t) la începutul lui render și umple REPLICI cu
   [cine, când (timp din scenariu), emoția, câte secunde, {plin, tare}]. Gura se mișcă după emoție; personajele nu scot sunete. */
let VT=0,REPLICI=[];
const DECALAJ={andra:0,andru:1.7,mama:.9,pisica:2.3},
 /* f = înălțimea de bază (Hz), fm = cât de metalic sună, pas = ritmul (Andra ciripește, Andru bombăne) */
 VOCI={andra:{f:1250,fm:.35,pas:.095,v:.13},andru:{f:300,fm:1.5,pas:.15,v:.24},mama:{f:820,fm:.8,pas:.11,v:.15}},
 /* emoția: treptele melodiei (semitonuri), alunecarea fiecărei note, gestul final (semitonuri, durată) */
 EMOTII={intreaba:{m:[0,4,2,7],g:2,fin:[4,15,.26]},nedumerit:{m:[0,-3,0],g:-2,fin:[-3,5,.34]},explica:{m:[0,3,0,5,3,7,5,2,0,3],g:1,fin:[5,0,.2]},speriat:{m:[7,12,8,14,9,15,10,16],g:-5,fin:[18,6,.3]},linistit:{m:[4,2],g:-1,fin:[5,-4,.4]}};
/* notele unei replici: x = când, d = cât, a/b = frecvența la început și la sfârșit, tip = lunecare / tril / tremur */
const memo={};
function fraza(cine,t,em,dur){return memo[cine+t+em]||=(()=>{const V=VOCI[cine],M=EMOTII[em],h=q=>V.f*Math.pow(2,q/12),N=[];let x=0,s=Math.round(t*97)+7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;x<dur-M.fin[2]-.02&&i<40;i++){const m=M.m[i%M.m.length]+Math.round(r()*3-1.5),d=V.pas*(r()<.25?1.7:r()<.4?.6:1);N.push({x,d,a:h(m-M.g),b:h(m+M.g),tip:d>V.pas*1.5?'tremur':r()<.22?'tril':'lin',w:.5+r()*.7});x+=d*(r()<.18?1.9:1.12);}
  N.push({x,d:M.fin[2],a:h(M.fin[0]),b:h(M.fin[1]),tip:em==='speriat'?'tremur':'lin',w:.7});return N;})();}
function vorbeste(cine){for(const[q,t,em,dur]of REPLICI)if(q===cine){const u=VT-RT(t);if(u<0)continue;const z=fraza(cine,t,em,dur).find(n=>u>=n.x&&u<=n.x+n.d);if(z)return{o:.25+.75*sin((u-z.x)/z.d*PI),w:z.w};}return null;}
const clipeste=(id,p=3.3)=>{const n=VT+(DECALAJ[id]||0)+1.1,k=Math.floor(n/p),q=n-k*p-.5*Math.abs(sin(k*7.3));return q>=0&&q<.13||(k%3===1&&q>.24&&q<.35);};
function viu(id,o,f){const v=vorbeste(id),b=DECALAJ[id]||0,p={...o,eye:[...(o.eye||['open','open'])]};
  if(clipeste(id,p.eye[0]==='tiny'?4.6:3.3))p.eye=p.eye.map(e=>['open','half','tiny'].includes(e)?'closed':e);
  if(!p.eye.includes('closed')){const k=Math.floor((VT+b)/1.3);p.gx=(o.gx||0)+sin(k*12.9)*.1;p.gy=(o.gy||0)+sin(k*7.7)*.07;}
  p.browUp=(o.browUp||0)+(v?5*v.o:0);if(v)p.mouth='none';
  G(0,170,sin(VT*1.5+b)*.012+(v?sin(VT*9)*.018:0),1,()=>G(0,-170+sin(VT*2.1+b)*2.5-(v?v.o*7:0),0,1,()=>{f(p);
    if(v){const h=4+26*v.o,w=16+20*v.w;E(0,118,w,h,'#8c2c3c',7);if(v.o>.55)E(0,118+h*.55,w*.55,h*.3,'#ff8d8d',0);}}));}
{const h0=head,a0=andruHead,t0=torso,c0=cat;let in_=0;
 head=o=>{const id=o.style==='curly'?'mama':!o.style||o.style==='bun'?'andra':0;if(in_||!id)return h0(o);in_=1;viu(id,o,h0);in_=0;};
 andruHead=(o={})=>{if(in_)return a0(o);in_=1;viu('andru',o,a0);in_=0;};
 torso=(...r)=>{const s=sin(VT*2.1+(r[0]===BLUE||r[0]===GEACA?1.7:0));G(0,760,0,[1+.005*s,1+.009*s],()=>G(0,-760,0,1,()=>t0(...r)));};
 cat=(x,y,s,o={})=>G(x,y+200*s,0,[1,1+.014*sin(VT*2.6)],()=>{const p={...o,rot:(o.rot||0)+sin(VT*.9)*.025};c0(0,-200*s,s,p);
   if(clipeste('pisica',4.2)&&!o.shock){const k=(o.pal||['#9b9eb6'])[0];G(0,-200*s,0,s,()=>G(0,-70,p.rot,1,()=>{for(const d of[-1,1]){E(d*62,-20,43,41,k,0);P(`M${d*62-32},-20 Q${d*62},2 ${d*62+32},-20`,null,10);}}));}});}
/* NEFOLOSIT din 2026-12-28 (userul nu vrea voci deocamdată). droidul: un ton curat, cu puțină modulație metalică; alunecă, tremură sau face tril */
function droid(a,M){for(const[cine,t,em,dur,o={}]of REPLICI){const V=VOCI[cine],t0=RT(t);for(const n of fraza(cine,t,em,dur)){const x=t0+n.x,e=x+n.d,w=a.createOscillator(),m=a.createOscillator(),mg=a.createGain(),lp=a.createBiquadFilter(),g=a.createGain(),D=a.createGain();
    w.type='sine';w.frequency.setValueAtTime(n.a,x);if(n.tip==='tril')for(let k=0;k*.028<n.d;k++)w.frequency.setValueAtTime(k%2?n.b*1.26:n.a,x+k*.028);else w.frequency.exponentialRampToValueAtTime(n.b,e);
    m.type='sine';m.frequency.value=n.a*2;mg.gain.value=n.a*V.fm;m.connect(mg);mg.connect(w.frequency);
    if(n.tip==='tremur'){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=24;lg.gain.value=n.a*.09;l.connect(lg);lg.connect(w.frequency);l.start(x);l.stop(e+.05);}
    lp.type='lowpass';lp.frequency.value=o.plin?520:6500;const v=V.v*(o.tare||1)*(o.plin?.7:1);g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(1,x+.012);g.gain.setValueAtTime(1,Math.max(x+.013,e-.025));g.gain.linearRampToValueAtTime(0,e);
    w.connect(lp);lp.connect(g);g.connect(D);D.connect(M);D.gain.value=v;const q=a.createDelay(),qg=a.createGain();q.delayTime.value=.085;qg.gain.value=v*.22;g.connect(q);q.connect(qg);qg.connect(M);
    for(const z of[w,m]){z.start(x);z.stop(e+.05);}}}}
