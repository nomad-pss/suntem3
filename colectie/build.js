// Construiește ../Povesti-animate.html din episoadele din ../film:  node build.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const F=n=>fs.readFileSync(path.join(__dirname,'../film',n+'.js'),'utf8');
const EP=[
 {id:'azi-ma-culc-devreme',eps:[],p:11.9,cu:['andra'],t:'Azi mă culc devreme',d:'E 23:00, iar Andra e în pat. Apoi vibrează telefonul.'},
 {id:'cadourile-de-craciun',eps:['ep2'],p:8.6,cu:['andra','craciun'],t:'Cadourile de Crăciun',d:'Anul ăsta Andra ia cadourile din timp. Are timp. Are destul timp.'},
 {id:'doar-dupa-paine',eps:['ep2','ep3'],p:12.6,cu:['andra'],t:'Doar după pâine',d:'Andra intră în magazin pentru un singur lucru.'},
 {id:'el-e-andru',eps:['ep2','ep3','andru','ep4'],p:13.4,cu:['amandoi'],t:'El e Andru',d:'Andru are un plan, o listă și un buget. Andra a văzut o lampă ciupercuță.'},
 {id:'andru-e-calm',eps:['ep2','ep3','andru','ep5'],p:11.5,cu:['andru'],t:'Andru e calm',d:'A picat netul, USB-ul nu intră și cineva a lăsat o linguriță.'},
 {id:'andru-la-petrecerea-firmei',eps:['ep2','ep3','andru','ep6'],p:11.6,cu:['andru'],t:'Andru la petrecerea firmei',d:'Stă o oră, lângă mâncare, și pleacă. Acesta e planul.'},
 {id:'nu-sunt-nervos',eps:['ep2','ep3','andru','ep5','ep7'],p:1.8,cu:['amandoi'],t:'Nu sunt nervos',d:'Andra îl întreabă pe Andru ce are. Andru n-are nimic.'},
 {id:'andra-are-un-sistem',eps:['ep2','ep3','andru','ep8'],p:5.6,cu:['andra'],t:'Andra are un sistem',d:'Fiecare lucru din casă are locul lui. Mai puțin cheile.'},
 {id:'bradul-si-pisica',eps:['ep2','ep3','andru','ep9'],p:14,cu:['amandoi','craciun'],t:'Bradul și pisica',d:'Bradul e perfect, cu 10 cm între globuri. Pisica îl găsește interesant.'},
 {id:'suntem-doar-doi',eps:['ep2','ep3','andru','ep8','ep10'],p:5.2,cu:['amandoi','craciun'],t:'Suntem doar doi',d:'Masa de Crăciun e doar pentru doi, așa că Andra face puțin.'},
 {id:'revelion-pe-front',eps:['ep2','ep3','andru','ep8','ep11'],p:6.4,cu:['pisica','craciun'],t:'Revelion pe front',d:'E ora 18:00 și afară se aude un POC. Pisica știe ce are de făcut.'}];
const fnt=s=>s.replaceAll('"Segoe UI Black","Segoe UI"','"Segoe UI Black","Nunito","Segoe UI",sans-serif');
const scene=fnt(F('scene')),ritm=F('ritm'),audio=F('export').split('/* MP4 minimal')[0];
const harta=e=>{ // ritmul de citire, calculat o dată aici
  const g={addColorStop(){}},ctx=new Proxy({},{get:(_,k)=>/Gradient|Pattern/.test(String(k))?()=>g:k==='measureText'?()=>({width:100}):()=>{},set:()=>true});
  const s=vm.createContext({console,Path2D:class{constructor(){}},ctx});
  for(const x of[scene,ritm,...e.eps.map(F)])vm.runInContext(x,s);
  return JSON.parse(vm.runInContext('faRitm(ctx);JSON.stringify({h:HARTA.map(a=>a.map(v=>+v.toFixed(5))),r:RT(DUR)})',s));};
const HERO=`hero(x,t,m){c=x;ARM=HOOD;const bl=t%3.7<.13,b2=(t+1.6)%4.3<.13;
  G(345,470+sin(t*1.8)*5,-.02,1,()=>{torso();head({eye:bl?['closed','closed']:['open','open'],gx:m[0],gy:m[1],mouth:'laugh',browUp:8,bun:sin(t*1.8)*.03});withArm(HOOD,()=>arm(-232,350,-205,90+sin(t*5)*14,-120,60));hand(-205,78+sin(t*5)*14,1.4);});
  G(915,450-sin(t*1.8)*5,.02,1,()=>{andruBody();andruHead({eye:b2?['closed','closed']:['open','open'],gx:m[0],gy:m[1],mouth:'smile'});});
  cat(632,760,1.12,{t:t*.6,judge:.75,gx:m[0],gy:m[1]});},`;
let tot=0;const parts=EP.map((e,i)=>{const{h,r}=harta(e);tot+=r;e.s=Math.round(r);console.log(String(i+1).padStart(2),e.t,r.toFixed(1)+' s');
  return`S.push(function(){${scene}\n${ritm.split('function faRitm')[0]}\n${audio}\n${e.eps.map(x=>fnt(F(x))).join('\n')}\nHARTA=${JSON.stringify(h)};return{${i===8?HERO:''}draw:(x,y)=>render(x,Math.min(ST(y),DUR-.001)),still:(x,t)=>render(x,t),len:RT(DUR),audio:()=>makeAudio()};});`;});
const meta=EP.map(({eps,...m})=>m);
const html=fs.readFileSync(path.join(__dirname,'pagina.html'),'utf8').replace('/*POVESTI*/',()=>('const S=[];\n'+parts.join('\n')).replaceAll('</script','<\\/script')).replace('/*META*/[]',()=>JSON.stringify(meta));
fs.writeFileSync(path.join(__dirname,'../Povesti-animate.html'),html);console.log('total',Math.round(tot),'s,',(html.length/1024).toFixed(0)+' KB');
