// Capture still frames at chosen times, for storyboards and quick checks.
// Usage: node capture.mjs <film.html> <rows.json> <out_dir> <width> <height>
// rows.json = [[t,t,t,t],[...]] one list of times per scene (in the film's ORIGINAL scene timeline).
// If the page defines window.M(t) (time remap), times are passed through it. Files: r<scene>_<t>.jpg
import puppeteer from 'puppeteer-core'; import fs from 'fs'; import path from 'path';
const [html,rowsf,out,w,h]=process.argv.slice(2);
const rows=JSON.parse(fs.readFileSync(rowsf,'utf8'));
const CH=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const b=await puppeteer.launch({executablePath:CH,headless:'new',args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:+w,height:+h,deviceScaleFactor:1});
p.on('pageerror',e=>console.log('PAGE ERROR',e.message));
await p.goto('file://'+path.resolve(html)); await p.evaluate(()=>document.fonts.ready); await new Promise(r=>setTimeout(r,800));
fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out,{recursive:true});
for(const [i,ts] of rows.entries()) for(const t of ts){ await p.evaluate(t=>window.render(window.M?window.M(t):t),t); await p.screenshot({path:path.join(out,`r${i+1}_${t.toFixed(2)}.jpg`),type:'jpeg',quality:82}); }
await b.close();
