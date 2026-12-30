// usage: node render.js content/<file>.json ...  (run voice.py first) -> out/<file>.mp4
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const FPS=30,W=4,run=(a,stdin)=>{const p=spawn('ffmpeg',['-y','-loglevel','error',...a],{stdio:[stdin?'pipe':'ignore','inherit','inherit']});p.done=new Promise((r,j)=>p.on('close',c=>c?j(new Error('ffmpeg exit '+c)):r()));return p};
(async()=>{const b=await chromium.launch();
for(const f of process.argv.slice(2)){
 const n=path.basename(f,'.json'),B=path.join(__dirname,'build',n),L=JSON.parse(fs.readFileSync(B+'.timing.json')),d=JSON.parse(fs.readFileSync(f)),out=path.join(__dirname,'out',n+'.mp4');
 const total=Math.round(L.reduce((a,x)=>a+x,0)*FPS),parts=[];
 await Promise.all([...Array(W).keys()].map(async w=>{
  const from=Math.floor(total*w/W),to=Math.floor(total*(w+1)/W),part=`${B}.part${w}.mp4`;parts[w]=part;
  const c=await b.newContext({viewport:{width:1080,height:1920}}),p=await c.newPage();
  await p.goto('file://'+path.join(__dirname,'template.html'));await p.evaluate(()=>document.fonts.ready);await p.evaluate(([d,L])=>setup(d,L),[d,L]);
  const ff=run(['-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',part],true);
  for(let i=from;i<to;i++){await p.evaluate(t=>seek(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await ff.done;await c.close()}));
 fs.writeFileSync(B+'.txt',parts.map(p=>`file '${p}'`).join('\n'));
 await run(['-f','concat','-safe','0','-i',B+'.txt','-i',B+'.wav','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-ac','2','-c:a','aac','-b:a','160k','-movflags','+faststart',out]).done;
 parts.forEach(p=>fs.unlinkSync(p));console.log('wrote',out)}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
