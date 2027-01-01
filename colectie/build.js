// Construiește ../index.html din episoadele din ../film:  node build.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const F=n=>fs.readFileSync(path.join(__dirname,'../film',n+'.js'),'utf8');
// Ordinea e cronologică în poveste (când se petrece), nu ordinea în care au fost făcute episoadele.
const EP=[
 {id:'suntem-3',eps:['ep2','ep3','andru','ep8','ep13','ep14','ep16'],p:20,cu:['amandoi','pisica'],nou:'2026-12-23',t:'Suntem 3',d:'Genericul, ca la serialele de altădată. Toți se întorc spre cameră. Aproape toți.'},
 {id:'azi-ma-culc-devreme',eps:[],p:11.9,cu:['andra'],t:'Azi mă culc devreme',d:'E 23:00, iar Andra e în pat. Apoi vibrează telefonul.'},
 {id:'doar-dupa-paine',eps:['ep2','ep3'],p:12.6,cu:['andra'],t:'Doar după pâine',d:'Andra intră în magazin pentru un singur lucru.'},
 {id:'el-e-andru',eps:['ep2','ep3','andru','ep4'],p:13.4,cu:['amandoi'],t:'El e Andru',d:'Andru are un plan, o listă și un buget. Andra a văzut o lampă ciupercuță.'},
 {id:'andru-e-calm',eps:['ep2','ep3','andru','ep5'],p:11.5,cu:['andru'],t:'Andru e calm',d:'A picat netul, USB-ul nu intră și cineva a lăsat o linguriță.'},
 {id:'nu-sunt-nervos',eps:['ep2','ep3','andru','ep5','ep7'],p:1.8,cu:['amandoi'],t:'Nu sunt nervos',d:'Andra îl întreabă pe Andru ce are. Andru n-are nimic.'},
 {id:'andra-are-un-sistem',eps:['ep2','ep3','andru','ep8'],p:5.6,cu:['andra'],t:'Andra are un sistem',d:'Fiecare lucru din casă are locul lui. Mai puțin cheile.'},
 {id:'andru-la-petrecerea-firmei',eps:['ep2','ep3','andru','ep6'],p:11.6,cu:['andru'],t:'Andru la petrecerea firmei',d:'Stă o oră, lângă mâncare, și pleacă. Acesta e planul.'},
 {id:'alerta-extrema',eps:['ep2','ep3','andru','ep8','ep12'],p:11,cu:['amandoi','pisica'],nou:'2026-12-17',t:'Alertă extremă',d:'Marți seara sună telefoanele. Andru știe ce e de făcut. Andra salvează lampa.'},
 {id:'aspiratorul',eps:['ep2','ep3','andru','ep8','ep13'],p:9,cu:['amandoi','pisica'],nou:'2026-12-18',t:'Aspiratorul',d:'Aspiratorul face PUF. Andru îl repară. Apoi merge la Smart Bazar.'},
 {id:'bradul-si-pisica',eps:['ep2','ep3','andru','ep9'],p:14,cu:['amandoi','craciun'],t:'Bradul și pisica',d:'Bradul e perfect, cu 10 cm între globuri. Pisica îl găsește interesant.'},
 {id:'singura-acasa-1',eps:['ep2','ep3','andru','ep8','ep14'],p:14.6,cu:['pisica','craciun'],nou:'2026-12-23',t:'Singură acasă (1)',d:'Andra și Andru pleacă la cumpărături pentru o oră. A trecut o oră și un minut.'},
 {id:'singura-acasa-2',eps:['ep2','ep3','andru','ep8','ep13','ep14','ep15'],p:9,cu:['pisica','craciun'],nou:'2026-12-23',t:'Singură acasă (2)',d:'Pisica s-a resemnat. Acum are casa liberă, un telefon și mulți prieteni.'},
 {id:'aveti-cash',eps:['ep2','ep3','andru','ep6','ep8','ep19'],p:14.2,cu:['amandoi','craciun'],nou:'2026-12-26',t:'Aveți cash?',d:'E Ajunul, coșul e plin și nu merge cardul. Andru așteaptă ziua asta de 7 ani.'},
 {id:'cadourile-de-craciun',eps:['ep2'],p:8.6,cu:['andra','craciun'],t:'Cadourile de Crăciun',d:'Anul ăsta Andra ia cadourile din timp. Are timp. Are destul timp.'},
 {id:'suntem-doar-doi',eps:['ep2','ep3','andru','ep8','ep10'],p:5.2,cu:['amandoi','craciun'],t:'Suntem doar doi',d:'Masa de Crăciun e doar pentru doi, așa că Andra face puțin.'},
 {id:'ai-simtit',eps:['ep2','ep3','andru','ep8','ep12','viu','ep18'],p:13.6,y:740,cu:['amandoi','pisica'],nou:'2026-12-26',t:'Ai simțit?',d:'Se mișcă lustra. Andra anunță 14 grupuri. Andru așteaptă datele oficiale.'},
 {id:'37-cu-1',eps:['ep2','ep3','andru','ep5','ep8','ep13','ep14','ep17'],p:5.9,cu:['amandoi','pisica'],nou:'2026-12-26',t:'37 cu 1',d:'Andru a strănutat o dată. Urmează testamentul.'},
 {id:'scurtatura',eps:['ep2','ep3','andru','viu','ep22','ep23'],p:10.8,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Scurtătura',d:'Mai sunt 5 km până la cabană, iar Andru știe o scurtătură. Ca toată lumea.'},
 {id:'regina-partiei',eps:['ep2','ep3','andru','ep8','viu','ep22','ep24'],p:1.5,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Regina pârtiei',d:'Andra are tot echipamentul de schi. Andru numără coborârile.'},
 {id:'un-loc-de-parcare',eps:['ep2','ep3','andru','ep8','viu','ep22','ep23','ep24','ep25'],p:6.6,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Un loc de parcare',d:'O zi la Poiana Brașov. Mai exact, în parcare.'},
 {id:'5-minute',eps:['ep2','ep3','andru','viu','ep22'],p:17.5,cu:['amandoi','pisica'],nou:'2026-12-28',t:'5 minute',d:'Întoarcerea de la munte, pe DN1. Au plecat devreme, ca toată lumea.'},
 {id:'50-de-metri',eps:['ep2','ep3','andru','viu','ep26'],p:15,cu:['amandoi','pisica'],nou:'2026-12-28',t:'50 de metri',d:'Magazinul e peste drum. Strada e patinoar.'},
 {id:'returul',eps:['ep2','ep3','andru','ep6','ep8','viu','ep20'],p:23.6,cu:['amandoi','pisica','craciun'],nou:'2026-12-28',t:'Returul',d:'Andra returnează puloverul primit de la Andru. Apoi vede reducerile de după Crăciun.'},
 {id:'milionarii',eps:['ep2','ep3','andru','viu','ep26','ep27'],p:7.4,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Milionarii',d:'Andra a jucat la Loto. Extragerea e abia joi, dar banii s-au dus deja.'},
 {id:'stinge-lumina',eps:['ep2','ep3','andru','viu','ep28'],p:24.5,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Stinge lumina',d:'Se scumpește curentul, așa că Andru stinge tot. Factura vine oricum uriașă.'},
 {id:'ca-la-restaurant',eps:['ep2','ep3','andru','viu','ep29'],p:14.6,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Ca la restaurant',d:'Revelionul la restaurant e scump, iar acasă e gratis. Până vine nota.'},
 {id:'politia-blocului',eps:['ep2','ep3','andru','viu','ep26','ep30'],p:4.8,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Poliția blocului',d:'Pisica dă amendă pentru orice zgomot. Până vede o vază.'},
 {id:'vine-in-5-minute',eps:['ep2','ep3','andru','viu','ep26','ep31'],p:11.6,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Vine în 5 minute',d:'Andru așteaptă autobuzul. Atât de mult, încât bunica îi pune morcov.'},
 {id:'planul',eps:['ep2','ep3','andru','viu','ep32'],p:11.6,cu:['amandoi','pisica'],nou:'2026-12-29',t:'Planul',d:'Pisica pune ceva la cale. Andra își încuie rochia neagră în seif.'},
 {id:'100-de-sarmale',eps:['ep2','ep3','andru','ep10','viu','ep28','ep32','ep33'],p:17,cu:['amandoi','pisica'],nou:'2026-12-29',t:'100 de sarmale',d:'Sarmalele de Crăciun nu se mai termină. Andru a calculat și cât mai durează.'},
 {id:'caserolele-mamei',eps:['ep2','ep3','andru','ep10','viu','ep28','ep32','ep33','ep34'],p:14.4,cu:['amandoi','pisica'],nou:'2026-12-29',t:'Caserolele mamei',d:'Mama își vrea caserolele înapoi. Sunt 47, iar una e ocupată.'},
 {id:'ce-mancam',eps:['ep2','ep3','andru','viu','brate','ep48'],p:19.8,cu:['amandoi'],nou:'2026-12-30',t:'Ce vrei să mâncăm?',d:'Andra vrea „orice”. Andru propune tot. Nu, nu asta.'},
 {id:'fara-mine',eps:['ep2','ep3','andru','viu','brate','ep49'],p:16.6,cu:['amandoi'],nou:'2026-12-30',t:'Fără mine nu te uiți!',d:'Serialul se vede doar împreună, au jurat. Apoi se face ora 01:00.'},
 {id:'parola',eps:['ep2','ep3','andru','viu','brate','ep50'],p:20,cu:['amandoi'],nou:'2026-12-30',t:'Parola greșită',d:'La cafenea, Andru își ascunde parola de toată lumea. Toată lumea o știe, mai puțin el.'},
 {id:'curierul',eps:['ep2','ep3','andru','viu','brate','ep51'],p:22.9,cu:['amandoi'],nou:'2026-12-30',t:'Curierul',d:'Andra așteaptă un colet toată ziua. Curierul vine fix când e la duș.'},
 {id:'plapuma',eps:['ep2','ep3','andru','viu','brate','ep52'],p:27.1,cu:['amandoi'],nou:'2026-12-30',t:'Plapuma',d:'Doi oameni, o plapumă. Noaptea, Andra se întoarce și o ia pe toată.'},
 {id:'blugii',eps:['ep2','ep3','andru','viu','ep26','ep32','ep36'],p:10.6,cu:['amandoi','pisica'],nou:'2026-12-29',t:'Blugii',d:'Andra vrea să intre în blugii ei preferați. Nasturele are altă părere.'},
 {id:'noi-plecam',eps:['ep2','ep3','andru','viu','brate','ep47'],p:22,cu:['amandoi'],nou:'2026-12-30',t:'Noi plecăm',d:'E 22:00 și musafirii se ridică să plece. Mai au doar o vorbă, la ușă.'},
 {id:'grupul',eps:['ep2','ep3','andru','viu','ep26','ep37'],p:39.6,cu:['amandoi','pisica'],nou:'2026-12-29',t:'Ce facem de Revelion?',d:'Vor să stea liniștiți acasă. Grupul înțelege că petrecerea e la ei.'},
 {id:'locsigur',eps:['ep2','ep3','andru','viu','ep39'],p:27,cu:['amandoi'],nou:'2026-12-29',t:'La loc sigur',d:'Rezoluția nr. 1 a Andrei: nu mai uită. Lista e pusă bine. Unde, nu mai știe.'},
 {id:'abonamentul',eps:['ep2','ep3','andru','viu','ep40'],p:28.2,cu:['amandoi'],nou:'2026-12-29',t:'Abonamentul',d:'Un an la sală, un singur antrenament. Trebuie scos din bani cumva, numai prin sport nu.'},
 {id:'mihaela',eps:['ep2','ep3','andru','viu','brate','ep42'],p:31.5,cu:['amandoi'],nou:'2026-12-29',t:'Mihaela',d:'Andra copiază o urare superbă și o trimite la 148 de oameni. Cu tot cu semnătură.'},
 {id:'maine',eps:['ep2','ep3','andru','viu','brate','ep43'],p:28.4,cu:['amandoi'],nou:'2026-12-29',t:'Îl scot mâine',d:'Brad la ghiveci, de plantat afară în ianuarie. Andru zice „mâine”. Bradul crește.'},
 {id:'cantarul',eps:['ep2','ep3','andru','viu','brate','ep44'],p:30.8,cu:['amandoi'],nou:'2026-12-29',t:'Cântarul e stricat',d:'Fiecare îl dă cu 3 kile înapoi, pe ascuns. Apoi își cântăresc valiza.'},
 {id:'pestele',eps:['ep2','ep3','andru','viu','brate','ep26','ep45'],p:31,cu:['amandoi'],nou:'2026-12-29',t:'Peștele de sticlă',d:'Dau cadoul mai departe. Mătușa îl aduce înapoi, ca pereche.'},
 {id:'cutia',eps:['ep2','ep3','andru','ep8','viu','ep21'],p:24.6,cu:['amandoi','pisica'],nou:'2026-12-28',t:'Cutia',d:'Andra ia un pat nou pentru pisică. Pisica preferă cutia, iar patul se returnează doar în ea.'},
 {id:'revelion-pe-front',eps:['ep2','ep3','andru','ep8','ep11'],p:6.4,cu:['pisica','craciun'],t:'Revelion pe front',d:'E ora 18:00 și afară se aude un POC. Pisica știe ce are de făcut.'},
 {id:'fermoarul',eps:['ep2','ep3','andru','ep11','viu','brate','ep22','ep46'],p:28.5,cu:['amandoi'],nou:'2026-12-30',t:'Fermoarul',d:'Două benzi devin una. Andru lasă politicos pe cineva în față. Apoi pe toată lumea.'},
 {id:'a-50-a',eps:['ep2','ep3','andru','viu','brate','ep26','ep53'],p:20.3,cu:['amandoi','pisica'],nou:'2027-01-01',t:'A 50-a poveste',d:'Vor o poză cu toți. Andru are 10 secunde să ajungă și el în ea.'}];
const fnt=s=>s.replaceAll('"Segoe UI Black","Segoe UI"','"Segoe UI Black","Nunito","Segoe UI",sans-serif');
const scene=fnt(F('scene')),ritm=F('ritm'),audio=F('export').split('/* MP4 minimal')[0];
const harta=e=>{ // ritmul de citire, calculat o dată aici
  const g={addColorStop(){}},ctx=new Proxy({},{get:(_,k)=>/Gradient|Pattern/.test(String(k))?()=>g:k==='measureText'?()=>({width:100}):()=>{},set:()=>true});
  const s=vm.createContext({console,Path2D:class{constructor(){}},ctx});
  for(const x of[scene,ritm,...e.eps.map(F)])vm.runInContext(x,s);
  return JSON.parse(vm.runInContext('faRitm(ctx);JSON.stringify({h:HARTA.map(a=>a.map(v=>+v.toFixed(5))),r:RT(DUR)})',s));};
// Antetul: pe perete scrie „SUNTEM 2”, iar pisica îl corectează în 3 (se reia la 9 secunde).
const HERO=`hero(x,t,m){c=x;ARM=HOOD;const bl=t%3.7<.13,b2=(t+1.6)%4.3<.13,u=t%9,s=u>1.5&&u<2.9;G(600,960,0,.9,()=>{c.translate(-600,-960);
  G(620,268,sin(t*1.3)*.012,1,()=>{P('M-90,-150 L0,-215 L90,-150',null,7);E(0,-215,9,9,'#ffd769',5);R(-182,-150,364,292,18,'#a5633f',8);R(-156,-124,312,240,8,'#fffaf0',6);txt('SUNTEM',0,-66,62,{ol:0,f:INK});
    const a=prog(u,1.6,1.9),b=back(prog(u,2.2,2.5)),d=-62*clamp(b);txt('2',d,40,140,{ol:0,f:INK});
    if(a>0)P('M'+(d-58)+',74 L'+lerp(d-58,d+58,a)+','+lerp(74,6,a),null,15,'#d9344a');if(b>.02)G(66,38,.08,b,()=>txt('3',0,0,165,{ol:0,f:'#d9344a'}));
    if(u>2.9)G(122,92,.5,.62,()=>{E(0,8,20,16,'#d9344a',0);for(const q of[-1.5,-.5,.5,1.5])E(q*15,-14+Math.abs(q)*5,7,9,'#d9344a',0);});});
  G(262,480+sin(t*1.8)*5,-.02,.95,()=>{torso();head({eye:bl?['closed','closed']:['open','open'],gx:m[0],gy:m[1],mouth:'laugh',browUp:8,bun:sin(t*1.8)*.03});withArm(HOOD,()=>arm(-232,350,-205,90+sin(t*5)*14,-120,60));hand(-205,78+sin(t*5)*14,1.4);});
  G(962,460-sin(t*1.8)*5,.02,.95,()=>{andruBody();andruHead({eye:b2?['closed','closed']:['open','open'],gx:m[0],gy:m[1],mouth:'smile'});});
  cat(620,768,1.1,{t:t*.6,judge:s?.3:.8,gx:s?0:m[0],gy:s?-1:m[1],rot:s?-.05:0});});},
  pisoi(x,t){c=x;ARM=HOOD;cat(230,250,.95,{t:t*.8,judge:.55+.15*sin(t*1.3),gx:sin(t*.9)*.5,gy:-.6,rot:sin(t*1.1)*.06});},`;
let tot=0;const parts=EP.map((e,i)=>{const{h,r}=harta(e);tot+=r;e.s=Math.round(r);console.log(String(i+1).padStart(2),e.t,r.toFixed(1)+' s');
  return`S.push(function(){${scene}\n${ritm.split('function faRitm')[0]}\n${audio}\n${e.eps.map(x=>fnt(F(x))).join('\n')}\nHARTA=${JSON.stringify(h)};return{${e.id==='bradul-si-pisica'?HERO:''}draw:(x,y)=>render(x,Math.min(ST(y),DUR-.001)),still:(x,t)=>render(x,t),len:RT(DUR),audio:()=>makeAudio()};});`;});
const SITE='https://suntem3.run.place/',NR=['','o','două','trei','patru','cinci','șase','șapte','opt','nouă','zece','unsprezece','douăsprezece','treisprezece','paisprezece','cincisprezece','șaisprezece','șaptesprezece','optsprezece','nouăsprezece','douăzeci de'];
for(const e of EP)e.data=e.nou||'2026-12-16';
const meta=EP.map(({eps,...m})=>m),nr=NR[EP.length]||EP.length+' de',Nr=nr[0].toUpperCase()+nr.slice(1);
const x=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),zi=d=>new Date(d+'T09:00:00+02:00').toUTCString();
const noi=[...EP].sort((a,b)=>b.data.localeCompare(a.data));
fs.writeFileSync(path.join(__dirname,'../feed.xml'),`<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Povești animate cu Andra, Andru și pisica</title><link>${SITE}</link><language>ro</language>
<atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
<description>Povești scurte, animate, despre viața de zi cu zi.</description><lastBuildDate>${zi(noi[0].data)}</lastBuildDate>
${noi.map(e=>`<item><title>${x(e.t)}</title><link>${SITE}#${e.id}</link><guid isPermaLink="false">suntem3-${e.id}</guid><pubDate>${zi(e.data)}</pubDate><description>${x(e.d)}</description></item>`).join('\n')}
</channel></rss>
`);
const html=fs.readFileSync(path.join(__dirname,'pagina.html'),'utf8').replace('/*POVESTI*/',()=>('const S=[];\n'+parts.join('\n')).replaceAll('</script','<\\/script')).replace('/*META*/[]',()=>JSON.stringify(meta)).replaceAll('{NR}',nr).replaceAll('{Nr}',Nr).replaceAll('{SITE}',SITE);
fs.writeFileSync(path.join(__dirname,'../index.html'),html);console.log('total',Math.round(tot),'s,',(html.length/1024).toFixed(0)+' KB');
