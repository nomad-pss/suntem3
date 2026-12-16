/* Ritm de citire: fiecare replică rămâne pe ecran cât e nevoie ca să fie citită.
   RT = timp din scenariu -> timp real; ST = invers. Reglaj: CIT. */
const CIT={baza:.75,carPeSec:15,minim:1.55,minimAdaos:1.4,panou:.9,intrare:.3};
let HARTA=[[0,0,1e9,1]],PLAN=[];
const RT=x=>{if(x<=0)return x;for(const[s,r,e,k]of HARTA)if(x<=e)return r+(x-s)*k;const[s,r,e,k]=HARTA.at(-1);return r+(x-s)*k;};
const ST=y=>{for(let i=HARTA.length-1;i>=0;i--){const[s,r,,k]=HARTA[i];if(y>=r)return s+(y-r)/k;}return y;};
function faRitm(ctx){let txtA='',pan=false;const c0=caption;caption=function(l,...r){txtA=l.map(q=>q.s||q).join(' ');return c0(l,...r);};
  const vechi={};for(const n of['panel','info','box5','bubble'])if(typeof globalThis[n]==='function'){vechi[n]=globalThis[n];globalThis[n]=function(...a){pan=true;return vechi[n](...a);};}
  const N=Math.round(DUR*FPS),B=[];for(let i=0;i<N;i++){txtA='';pan=false;render(ctx,i/FPS);const b=B.at(-1);if(b&&b.x===txtA){b.e=(i+1)/FPS;b.p=b.p||pan;}else B.push({x:txtA,s:i/FPS,e:(i+1)/FPS,p:pan});}
  caption=c0;for(const n in vechi)globalThis[n]=vechi[n];
  HARTA=[];PLAN=[];let r=0,prev='';for(const b of B){const d=b.e-b.s;let need=d;if(b.x||b.p){const ad=prev&&b.x!==prev&&b.x.startsWith(prev),L=q=>q.replace(/^(Andra|Andru|Pisica|Mama|Tata|Buni|Eu|Casiera|Colegii|Șeful):/,'xx').length,n=ad?b.x.length-prev.length:L(b.x),rep=prev.slice(0,4)===b.x.slice(0,4)&&!!prev;need=Math.max(d,ad?CIT.minimAdaos:CIT.minim,CIT.baza*(ad?.6:1)+n/CIT.carPeSec)+(b.p&&!ad&&!rep?CIT.panou:0);}
    const a=Math.min(CIT.intrare,d*.4);if(need>d+.01){HARTA.push([b.s,r,b.s+a,1],[b.s+a,r+a,b.e,(need-a)/(d-a)]);}else HARTA.push([b.s,r,b.e,1]);r+=need;PLAN.push(`${d.toFixed(2)} -> ${need.toFixed(2)}  ${b.x||'(fără text)'}${b.p?' [+panou]':''}`);prev=b.x;}
  return r;}
