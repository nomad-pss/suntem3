/* sunet: sintetizat integral, fără mostre externe */
async function makeAudio(){const sr=48000,a=new OfflineAudioContext(2,Math.ceil(RT(DUR)*sr),sr),M=a.createGain(),lim=a.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;M.connect(lim);lim.connect(a.destination);M.gain.value=.9;
  const nb=a.createBuffer(1,sr*4,sr),nd=nb.getChannelData(0);let s=7;for(let i=0;i<nd.length;i++){s=(s*16807)%2147483647;nd[i]=s/1073741823-1;}
  const env=(t,pk,at,dec)=>{const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+at);g.gain.exponentialRampToValueAtTime(.0008,t+at+dec);g.connect(M);return g;};
  const tone=(t,f,d,v,type='sine',f2)=>{const o=a.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(env(t,v,.005,d));o.start(t);o.stop(t+d+.05);};
  const noise=(t,d,v,f,q=1,f2)=>{const n=a.createBufferSource();n.buffer=nb;n.loop=true;const b=a.createBiquadFilter();b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);n.connect(b);b.connect(env(t,v,d*.3,d*.7));n.start(t,(t*.37)%2);n.stop(t+d+.1);};
  const C=CUT,mid=m=>440*Math.pow(2,(m-69)/12);
  const music=(t0,t1,bpm,v,ch)=>{const b=60/bpm/2;let i=0;for(let t=t0;t<t1-.05;t+=b,i++){const q=ch[Math.floor(i/8)%ch.length],n=q[[0,2,1,3,2,1,3,2][i%8]];if(i%8!==5){tone(t,mid(n),.32,.13*v,'triangle');tone(t,mid(n+12),.12,.04*v);}
      if(i%4===0){tone(t,mid(q[0]-24),.34,.3*v);tone(t,120,.13,.4*v,'sine',45);}if(i%4===2)noise(t,.1,.22*v,1900,.7);noise(t,.035,.09*v,8000,1);}};
  const ch=[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]];
  const raw={tone,noise},dd=(t,d)=>Math.max(.02,RT(t+d)-RT(t)),tn=(t,f,d,...r)=>tone(RT(t),f,dd(t,d),...r),ns=(t,d,...r)=>noise(RT(t),dd(t,d),...r),mu=(x,y,...r)=>music(RT(x),RT(y),...r);
  if(score){score({a,M,nb,env,raw,tone:tn,noise:ns,music:mu,ch,mid});return a.startRendering();}
  {const tone=tn,noise=ns,music=mu;
  music(.5,1.65,112,1.3,ch);music(C.min,C.drop,132,2,ch);music(C.bus+1.75,DUR,112,1.6,ch);
  noise(0,.5,.5,2400,.8,400);tone(.5,150,.28,.9,'sine',42);noise(.5,.2,.5,500,.6);for(let i=0;i<3;i++)tone(.5+i*.07,300+i*70,.07,.12,'triangle');noise(.75,.35,.22,1500,.7,3500);
  [84,88,91,96].forEach((n,i)=>tone(1.1+i*.07,mid(n),.35,.1));
  for(const t of[1.65,2.0].map(RT)){const o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='square';o.frequency.value=150;f.type='lowpass';f.frequency.value=700;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.01);g.gain.setValueAtTime(.3,t+.24);g.gain.linearRampToValueAtTime(0,t+.26);o.connect(f);f.connect(g);g.connect(M);o.start(t);o.stop(t+.3);}
  tone(2.35,500,.16,.35,'triangle',1500);
  for(const t of[C.min,C.rug,C.ex,C.doc,C.house]){noise(t-.06,.2,.4,900,.8,4200);tone(t+.06,900,.06,.2,'sine',1400);}
  noise(C.rug+.1,1.15,.2,3000,.6,5200);tone(C.ex+.57,1100,.1,.3,'sine',1700);tone(C.ex+.75,320,.4,.28,'sawtooth',120);
  for(let i=0;i<16;i++)noise(C.doc+.03+i*.038,.025,.26,2600+(i%3)*500,3);
  tone(C.house+.65,392,.16,.25,'triangle');tone(C.house+.82,330,.34,.25,'triangle',260);
  tone(C.drop+.02,1300,.4,.22,'sine',350);const h=C.drop+.42;tone(h,210,.2,1,'sine',60);noise(h,.09,.7,1200,.6);tone(h,740,.35,.28,'triangle',690);noise(h+.75,.12,.3,400,.7);
  tone(C.fr,70,1.7,.6,'sawtooth',52);tone(C.fr,mid(71),1.5,.1,'sawtooth');tone(C.fr,mid(72),1.5,.1,'sawtooth');for(let i=0;i<3;i++){tone(C.fr+.35+i*.5,65,.12,.8,'sine',45);tone(C.fr+.5+i*.5,60,.12,.5,'sine',42);}
  {const t=RT(C.fr+1.95),o=a.createOscillator(),f=a.createBiquadFilter(),g=env(t,.5,.12,.6);o.type='sawtooth';o.frequency.setValueAtTime(430,t);o.frequency.linearRampToValueAtTime(590,t+.2);o.frequency.linearRampToValueAtTime(330,t+.75);f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(800,t);f.frequency.linearRampToValueAtTime(1900,t+.25);f.frequency.linearRampToValueAtTime(700,t+.75);o.connect(f);f.connect(g);o.start(t);o.stop(t+.85);}
  for(let i=0;i<6;i++)tone(C.bus+i*.1+(i>2?.08:0),1900,.07,.24,'square');
  {const n=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();n.buffer=nb;n.loop=true;f.type='lowpass';f.frequency.value=170;{const b=RT(C.bus),e=RT(DUR);g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(.75,b+.2);g.gain.setValueAtTime(.75,e-.2);g.gain.linearRampToValueAtTime(0,e);}n.connect(f);f.connect(g);g.connect(M);n.start(RT(C.bus));}
  noise(C.bus+.7,.4,.16,300,2,180);tone(C.bus+1.15,400,.14,.35,'triangle',1300);[67,71,74,79].forEach((n,i)=>tone(C.bus+1.75+i*.07,mid(n),.3,.14,'triangle'));}
  return a.startRendering();}

/* MP4 minimal (H.264 + AAC), moov înaintea datelor */
function mux(v,au){const te=new TextEncoder(),cat=(...p)=>{p=p.flat(9).map(x=>typeof x==='string'?te.encode(x):x);const o=new Uint8Array(p.reduce((n,x)=>n+x.length,0));let i=0;for(const x of p){o.set(x,i);i+=x.length;}return o;};
  const u32=(...a)=>{const b=new DataView(new ArrayBuffer(a.length*4));a.forEach((x,i)=>b.setUint32(i*4,x));return new Uint8Array(b.buffer);},u16=(...a)=>new Uint8Array(a.flatMap(x=>[x>>8&255,x&255])),z=n=>new Uint8Array(n);
  const box=(t,...p)=>{const d=cat(...p);return cat(u32(d.length+8),t,d);},MX=u32(65536,0,0,0,65536,0,0,0,0x40000000);
  const esds=(d,id)=>{const L=d.length;return cat(u32(0),new Uint8Array([3,23+L,0,id,0,4,15+L,0x40,0x15,0,0,0]),u32(192000,192000),new Uint8Array([5,L]),d,new Uint8Array([6,1,2]));};
  const trk=(T,id,off)=>{const n=T.s.length,vd=T.video,dur=Math.round(n*T.d/T.ts*1000),per=T.per,nc=Math.ceil(n/per);
    const entry=vd?box('avc1',z(6),u16(1),z(16),u16(W,H),u32(0x480000,0x480000,0),u16(1),z(32),u16(24,65535),box('avcC',T.desc),box('colr','nclx',u16(1,1,1),z(1))):box('mp4a',z(6),u16(1),z(8),u16(2,16,0,0),u32(48000*65536),box('esds',esds(T.desc,id)));
    const stsc=n%per&&nc>1?[[1,per,1],[nc,n%per,1]]:[[1,nc>1?per:n,1]];
    return box('trak',box('tkhd',u32(3,0,0,id,0,dur,0,0),u16(0,0,vd?0:256,0),MX,u32(vd?W*65536:0,vd?H*65536:0)),box('mdia',box('mdhd',u32(0,0,0,T.ts,n*T.d),u16(0x55c4,0)),box('hdlr',u32(0,0),vd?'vide':'soun',z(12),'x\0'),
      box('minf',vd?box('vmhd',u32(1),z(8)):box('smhd',z(8)),box('dinf',box('dref',u32(0,1),box('url ',u32(1)))),box('stbl',box('stsd',u32(0,1),entry),box('stts',u32(0,1,n,T.d)),vd?box('stss',u32(0,T.s.filter(x=>x.key).length),u32(...T.s.flatMap((x,i)=>x.key?[i+1]:[]))):[],box('stsc',u32(0,stsc.length),u32(...stsc.flat())),box('stsz',u32(0,0,n),u32(...T.s.map(x=>x.b.length))),box('stco',u32(0,nc),u32(...off))))));};
  const order=[],tr=[v,au];for(let k=0;k<Math.max(...tr.map(T=>Math.ceil(T.s.length/T.per)));k++)tr.forEach((T,i)=>{const q=T.s.slice(k*T.per,(k+1)*T.per);if(q.length)order.push([i,q]);});
  const ftyp=box('ftyp','isom',u32(512),'isomiso2avc1mp41');
  const build=base=>{const off=[[],[]];let p=base;for(const[i,q]of order){off[i].push(p);for(const x of q)p+=x.b.length;}return box('moov',box('mvhd',u32(0,0,0,1000,Math.round(RT(DUR)*1000),65536),u16(256,0),z(8),MX,z(24),u32(3)),trk(v,1,off[0]),trk(au,2,off[1]));};
  const m=build(ftyp.length+build(0).length+8);return cat(ftyp,m,box('mdat',order.map(([,q])=>q.map(x=>x.b))));}
const buf=x=>{const b=new Uint8Array(x.byteLength);x.copyTo(b);return b;},desc=d=>d.buffer?new Uint8Array(d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength)):new Uint8Array(d.slice(0));
const I420=new Uint8Array(W*H*1.5);
function yuv(ctx){const d=ctx.getImageData(0,0,W,H).data,o=I420,n=W*H;let u=n,v=n*1.25;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,r=d[i],g=d[i+1],b=d[i+2];o[y*W+x]=16.5+.18259*r+.61423*g+.06201*b;if(!(y&1)&&!(x&1)){const j=i+4,k=i+W*4,l=k+4,R=(r+d[j]+d[k]+d[l])/4,Gg=(g+d[j+1]+d[k+1]+d[l+1])/4,B=(b+d[j+2]+d[k+2]+d[l+2])/4;o[u++]=128.5-.10064*R-.33857*Gg+.43922*B;o[v++]=128.5+.43922*R-.39894*Gg-.04027*B;}}return o;}
async function exportMp4(cv,ctx,log){
  const v={video:1,s:[],d:512,ts:FPS*512,per:15},au={s:[],d:1024,ts:48000,per:24};let err=null,last=-1;
  const ve=new VideoEncoder({output:(k,m)=>{if(m.decoderConfig?.description)v.desc=desc(m.decoderConfig.description);if(k.timestamp<last)err='B-frames';last=k.timestamp;v.s.push({b:buf(k),key:k.type==='key'});},error:e=>err=e});
  ve.configure({codec:'avc1.640028',width:W,height:H,bitrate:9e6,framerate:FPS,latencyMode:'realtime',avc:{format:'avc'}});
  faRitm(ctx);const N=Math.round(RT(DUR)*FPS);for(let i=0;i<N;i++){render(ctx,Math.min(ST(i/FPS),DUR-.001));const f=new VideoFrame(yuv(ctx),{format:'I420',codedWidth:W,codedHeight:H,colorSpace:{primaries:'bt709',transfer:'bt709',matrix:'bt709',fullRange:false},timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(f,{keyFrame:i%30===0});f.close();while(ve.encodeQueueSize>4&&!err)await new Promise(r=>setTimeout(r,2));if(err)throw err;}
  await ve.flush();if(v.s.length!==N)throw'cadre pierdute '+v.s.length+'/'+N;
  const ab=await makeAudio(),L=ab.getChannelData(0),Rr=ab.getChannelData(1);let pk=0;for(const x of L)pk=Math.max(pk,Math.abs(x));const g=.89/pk;
  const ae=new AudioEncoder({output:(k,m)=>{if(m.decoderConfig?.description)au.desc=desc(m.decoderConfig.description);au.s.push({b:buf(k)});},error:e=>err=e});ae.configure({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000});
  for(let i=0;i<L.length;i+=4800){const n=Math.min(4800,L.length-i),d=new Float32Array(n*2);for(let q=0;q<n;q++){d[q]=L[i+q]*g;d[n+q]=Rr[i+q]*g;}const x=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/48000*1e6),data:d});ae.encode(x);x.close();}
  await ae.flush();if(err)throw err;await log(`video ${v.s.length} cadre, audio ${au.s.length}, varf ${pk.toFixed(2)}`);return mux(v,au);}
