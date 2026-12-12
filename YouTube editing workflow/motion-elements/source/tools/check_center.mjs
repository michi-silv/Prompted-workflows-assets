// Vertical centring check. Usage: node check_center.mjs <film.html> <width> <height> <t1,t2,...>
// Prints, for each time, the top/bottom/centre (% of frame height) of the visible content group. Centre must be about 50.
import puppeteer from 'puppeteer-core'; import path from 'path';
const [html,w,h,times]=process.argv.slice(2);const W=+w,Hh=+h;
const b=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']});
const p=await b.newPage();await p.setViewport({width:W,height:Hh});
await p.goto('file://'+path.resolve(html));await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,600));
for(const t of times.split(',').map(Number)){const r=await p.evaluate(t=>{render(t);const sc=scenes.find(s=>t>=s.t0&&t<s.t1).el;let top=1e9,bot=-1;
 sc.querySelectorAll('.hl,.hd,.ln,.bar,.wf,.chat,.tile,.wm,.url,.rwin,.rbars,.rrule,.w,.term,.pkg,.cal,.card2,.sym,.dial,.panel,.cards,.gcard,.race,.symc,.sym5,.tile,.cico,.skip,.s2c').forEach(e=>{const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity<.05||e.offsetParent===null)return;const q=e.getBoundingClientRect();if(q.height<2)return;top=Math.min(top,q.top);bot=Math.max(bot,q.bottom)});return [top,bot]},t);
 console.log(String(t).padEnd(6),'top %'+(r[0]/Hh*100).toFixed(1),'bottom %'+(r[1]/Hh*100).toFixed(1),'centre %'+((r[0]+r[1])/2/Hh*100).toFixed(1))}
await b.close();
