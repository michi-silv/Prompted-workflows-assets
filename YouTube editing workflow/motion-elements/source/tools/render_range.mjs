// Render every frame of an animated HTML film to JPEGs.
// Usage: node render.mjs <film.html> <out_dir> <width> <height> [fps=30] [maxFrames]
// The page must define window.render(t_seconds) and window.TOTAL (seconds).
import puppeteer from 'puppeteer-core'; import fs from 'fs'; import path from 'path';
const [html,out,w,h,fps='30',maxF]=process.argv.slice(2);
const CH=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const b=await puppeteer.launch({executablePath:CH,headless:'new',args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:+w,height:+h,deviceScaleFactor:1});
p.on('pageerror',e=>console.log('PAGE ERROR',e.message));
await p.goto('file://'+path.resolve(html)); await p.evaluate(()=>document.fonts.ready); await new Promise(r=>setTimeout(r,800));
if(!process.env.START)fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out,{recursive:true});
const total=await p.evaluate(()=>window.TOTAL); let N=Math.round(total*(+fps)); if(maxF) N=Math.min(N,+maxF);
console.log('frames',N,'of',total,'s');
const S0=+process.env.START||0;for(let i=S0;i<N;i++){ await p.evaluate(t=>window.render(t),i/(+fps)); await p.screenshot({path:path.join(out,`f_${String(i).padStart(4,'0')}.jpg`),type:'jpeg',quality:94}); if(i%100==0)console.log(i); }
console.log('done',N); await b.close();
