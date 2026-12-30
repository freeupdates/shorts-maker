const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),S=process.argv[2];
await Promise.all(['gaming','music','sports','anime'].map(async n=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(n,e.message));await p.goto('file://'+__dirname+'/template.html');
const f='2026-12-30-'+n;await p.evaluate(([d,L])=>setup(d,L),[JSON.parse(fs.readFileSync(`content/${f}.json`)),JSON.parse(fs.readFileSync(`build/${f}.timing.json`))]);
let i=0;for(const t of process.argv.slice(3).map(Number)){await p.evaluate(t=>seek(t),t);await p.screenshot({path:`${S}/${n}-${i++}.png`})}}));await b.close()})()
