// node run.js sheet t1,t2,... out.png | node run.js mp4 out.mp4 | node run.js check in.mp4 out.png
const http=require('http'),fs=require('fs'),os=require('os'),path=require('path'),{spawn}=require('child_process');
const [mode,a,b]=process.argv.slice(2),out=mode==='mp4'?a:b;
const times=mode==='sheet'?a.split(',').map(Number):process.env.T?process.env.T.split(',').map(Number):[0,1.2,2.6,3.6,5,6.5,8,9.2,10.3,11.8,13.2,17];
const page=`<!doctype html><meta charset=utf8><canvas id=v width=1080 height=1920></canvas><script>
const log=s=>fetch('/log',{method:'POST',body:String(s)});addEventListener('error',e=>fetch('/fail',{method:'POST',body:e.message+' '+e.filename+':'+e.lineno}));</script>
<script src=/scene.js></script><script src=/ritm.js></script><script src=/export.js></script>${(process.env.EP||'').split(',').filter(Boolean).map(e=>`<script src=/${e}.js></script>`).join('')}<script>
(async()=>{try{const cv=document.getElementById('v'),x=cv.getContext('2d',{willReadFrequently:true}),mode=${JSON.stringify(mode)},ts=${JSON.stringify(times)};let body,vd;
if(mode==='plan'){faRitm(x);await log(DUR+'s -> '+RT(DUR).toFixed(1)+'s\\n'+PLAN.join('\\n'));body='ok';}else if(mode==='mp4')body=await exportMp4(cv,x,log);else{
if(mode==='check'){faRitm(x);vd=document.createElement('video');vd.muted=true;vd.preload='auto';await new Promise((r,j)=>{vd.onloadeddata=r;vd.onerror=()=>j(vd.error.message);vd.src='/in.mp4'});await log('durata '+vd.duration+' '+vd.videoWidth+'x'+vd.videoHeight);
const ab=await new OfflineAudioContext(2,48000,48000).decodeAudioData(await (await fetch('/in.mp4')).arrayBuffer());const d=ab.getChannelData(0);let s='';for(let i=0;i<d.length;i+=48000){let q=0;for(const z of d.subarray(i,i+48000))q+=z*z;s+=Math.sqrt(q/48000).toFixed(2)+' ';}await log('audio '+ab.duration.toFixed(2)+'s RMS/s: '+s);}
if(vd){const T=16.5,p=new Promise(r=>vd.onseeked=r);vd.currentTime=RT(T)+.01;await p;render(x,T);const pts=[[60,60],[60,1400],[540,1700],[1000,1500]],g=()=>pts.map(p=>[...x.getImageData(p[0],p[1],1,1).data].slice(0,3).join(',')).join(' | '),A=g();x.drawImage(vd,0,0,1080,1920);await log('culori sursa '+A+' -> video '+g());}
const n=ts.length,co=Math.min(n,6),w=n>6?330:400,h=Math.round(w*16/9),S=document.createElement('canvas');S.width=co*w;S.height=Math.ceil(n/co)*h;const q=S.getContext('2d');
for(let i=0;i<n;i++){if(vd){const p=new Promise(r=>vd.onseeked=r);vd.currentTime=RT(ts[i])+.01;await p;}else render(x,ts[i]);q.drawImage(vd||cv,(i%co)*w,Math.floor(i/co)*h,w,h);}
body=await new Promise(r=>S.toBlob(r));}
await fetch('/save',{method:'POST',body});}catch(e){fetch('/fail',{method:'POST',body:String(e&&e.stack||e)})}})()</script>`;
let ch;const prof=fs.mkdtempSync(path.join(os.tmpdir(),'film-'));
const done=k=>{ch.kill();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true});}catch{}process.exit(k);},700);};
const s=http.createServer((q,r)=>{
  if(q.method==='POST'){const p=[];q.on('data',d=>p.push(d)).on('end',()=>{const d=Buffer.concat(p);r.end();if(q.url==='/save'){fs.writeFileSync(out,d);console.log('salvat',out,(d.length/1e6).toFixed(1)+' MB');done(0);}else{console.log(q.url,d.toString());if(q.url==='/fail')done(1);}});return;}
  if(q.url==='/'){r.setHeader('content-type','text/html');return r.end(page);}
  if(q.url==='/in.mp4'){const d=fs.readFileSync(a),m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');r.setHeader('content-type','video/mp4');r.setHeader('accept-ranges','bytes');if(m){const x=+m[1],y=m[2]?+m[2]:d.length-1;r.writeHead(206,{'content-range':`bytes ${x}-${y}/${d.length}`});return r.end(d.subarray(x,y+1));}return r.end(d);}
  const f=/^\/(scene|ritm|export|andru|viu|brate|ochi|ep\d+)\.js$/.test(q.url)&&q.url.slice(1);if(f){r.setHeader('content-type','text/javascript');return r.end(fs.readFileSync(path.join(__dirname,f)));}
  r.statusCode=404;r.end();});
s.listen(0,'127.0.0.1',()=>{ch=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-first-run','--mute-audio','--user-data-dir='+prof,`http://127.0.0.1:${s.address().port}/`],{stdio:'ignore'});setTimeout(()=>{console.log('timeout');done(2);},+process.env.TMO||100000);});
