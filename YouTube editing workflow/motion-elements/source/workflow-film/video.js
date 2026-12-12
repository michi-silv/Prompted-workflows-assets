const V=!!window.REEL; const W=V?1080:1920,H=V?1920:946;
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
 const sx=t=>((ax*t+bx)*t+cx)*t,sy=t=>((ay*t+by)*t+cy)*t,dx=t=>(3*ax*t+2*bx)*t+cx;
 return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<10;i++){const e=sx(t)-x;if(Math.abs(e)<1e-5)break;const d=dx(t);if(Math.abs(d)<1e-6)break;t-=e/d}return sy(t)}}
const EO=bez(.16,1,.3,1),EI=bez(.7,0,.84,0),EIO=bez(.65,0,.35,1),EX=bez(.87,0,.13,1),LIN=x=>x;
const cl=x=>Math.max(0,Math.min(1,x));
const tw=(t,a,b,e=LIN)=>e(cl((t-a)/(b-a)));
const mix=(a,b,p)=>a+(b-a)*p;
function rnd(i){const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function S(el,o){ if(!el)return; const {a=1,x=0,y=0,s=1,sx,sy,r=0,b=0,base=''}=o;
 el.style.opacity=a; const tx=`${base} translate(${x}px,${y}px) rotate(${r}deg) scale(${sx??s},${sy??s})`; el.style.transform=tx;
 const f=el.dataset.f||''; el.style.filter=(b>0.05?`blur(${b}px) `:'')+f; el.style.visibility=a<=0.001?'hidden':'visible'; }
function typeTo(el,full,p){el.textContent=full.slice(0,Math.round(full.length*cl(p)))}
const GL='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function decode(from,to,p,seed){ // left-to-right glyph scramble
 const n=Math.max(from.length,to.length); let out='';
 for(let i=0;i<n;i++){const r=i/n; const done=p>r*0.7+0.3; if(p>=1||done){out+=to[i]??''} else if(to[i]===' '){out+=' '} else {out+=GL[Math.floor(rnd(seed+i*7)*GL.length)]}}
 return out}
const scenes=[];const $=id=>document.getElementById('sc'+id);
function def(n,t0,t1,init,fn){scenes.push({n,t0,t1,init,fn,el:$(n)})}
const q=(n,s)=>$(n).querySelector(s), qa=(n,s)=>[...$(n).querySelectorAll(s)];
const fadeIn=(t,a,d=.1)=>tw(t,a,a+d,EO);

/* ---------------- 1 */
def(1,0,1.35,null,(t)=>{
 const g=q(1,'.ghostw'),w=q(1,'.w1');
 const f=tw(t,0,.1);
 S(g,{a:.16*f*tw(t,.2,.4),s:1+t*.08,b:0});
 const m=tw(t,.1,.4,EO);
 w.style.clipPath=`inset(0 ${(1-m)*100}% 0 0)`;
 const out=tw(t,1.2,1.35,EI);
 S(w,{a:f*(1-out),x:out*90,b:out*14});
});
/* ---------------- 2 */
const FULL2='already did the setup.';
def(2,1.35,3.30,()=>{ for(const e of qa(2,'.tile')){const l=parseFloat(e.style.left)/100*W,tp=parseFloat(e.style.top)/100*H;e._dx=W/2-l;e._dy=H/2-tp;e.dataset.f=e.style.filter;e._i=qa(2,'.tile').indexOf(e);} },(t)=>{
 const w=q(2,'.w2');
 const a=tw(t,.05,.15,EO);
 let txt;
 if(t<.1){txt='already'} else if(t<1.55){txt='already'+FULL2.slice(7,7+Math.round((FULL2.length-7)*tw(t,.1,.9)))} else {txt=FULL2.slice(0,Math.round(FULL2.length*(1-tw(t,1.55,1.9)))); if(txt.length<7)txt='already'}
 w.textContent=txt; S(w,{a:1,x:(1-tw(t,0,.1,EO))*-60,b:(1-tw(t,0,.1,EO))*8});
 for(const e of qa(2,'.tile')){const p=tw(t,.05,.3,EO); const i=e._i; const bob=Math.sin(t*2.2+i*1.7)*12*p;
  S(e,{a:p,x:e._dx*(1-p),y:e._dy*(1-p)+bob,s:.2+.8*p,base:'translate(-50%,-50%)'});}
});
/* ---------------- 3 */
def(3,3.30,5.25,()=>{ const tl=qa(3,'.tile'); const R=[[36,38],[13,22]]; tl.forEach((e,i)=>{const a=2*Math.PI*i/10-Math.PI/2;e._a=a;e.dataset.f=e.style.filter;e._i=i;e._b=parseFloat((e.style.filter.match(/[\d.]+/)||[0])[0]);}); },(t)=>{
 const w=q(3,'.w2'); const dec=tw(t,.05,.6);
 w.textContent= dec>=1?'FOR YOU':decode('already','FOR YOU',dec,Math.floor(t*30));
 const out=tw(t,1.7,1.95,EI); S(w,{a:1-out,s:1-out*.6,b:out*16});
 const coll=tw(t,0,.2,EI);
 qa(3,'.tile').forEach(e=>{const i=e._i; const ang=e._a+t*.9; const rx=mix(V?39:41,V?38:25,coll)*W/100,ry=mix(V?24:35,V?20:31,coll)*H/100; const sz=mix(1,.85,coll);
  const x=W/2+rx*Math.cos(ang)-parseFloat(e.style.left)/100*W,y=H/2+ry*Math.sin(ang)-parseFloat(e.style.top)/100*H;
  S(e,{a:(1-out)*(1),x:x,y:y,s:sz*(1-out*.7),base:'translate(-50%,-50%)',b:e._b*2+out*10});});
});
/* ---------------- 4 */
const SP4=[5.35,5.95,6.55,7.15,7.35,7.50,7.65];
def(4,5.30,8.0,()=>{ const st=q(4,'.tstack'); qa(4,'.tcard').forEach((c,i)=>{c.dataset.i=i;c.style.top='0px';}); },(t)=>{
 const T=t+5.30; const cards=qa(4,'.tcard'); const pitch=V?400:270;
 const g=q(4,'.glow2'); S(g,{a:tw(t,0,.45,EO)});
 const exit=tw(T,7.88,8.0,EI);
 let cnt=0; SP4.forEach(ts=>cnt+=tw(T,ts,ts+.25,EO));
 cards.forEach((c,i)=>{ const ts=SP4[i]; const spawned=T>=ts; if(!spawned){S(c,{a:0});return}
  const pop=tw(T,ts,ts+.15,EO); const k=cnt-1-i; const y=H*(V?.62:.60)-k*pitch; // newest sits lower third
  const d=Math.abs(y-H*.5)/(H*.5); const fade=1-cl((d-.55)/.5);
  c.style.top=y-(V?160:118)+'px';
  S(c,{a:pop*fade,s:.4+.6*pop,r:-1.2+(i%2)*1.6,b:(1-pop)*8+cl((d-.6)/.6)*7,y:-exit*900});
  const tt=c.querySelector('.tt'); });
 const cu=q(4,'.cur'); const newest=Math.min(SP4.length-1,SP4.filter(x=>T>=x).length-1);
 const cy=H*.60+20; S(cu,{a:tw(T,5.3,5.4)*(1-tw(T,7.9,8.0)),x:tw(T,5.3,5.6,EO)*0+(T>7.9?(T-7.9)*900:0),y:cy-H*.5-tw(T,5.3,5.6,EO)*0,base:'translate(0,0) rotate(0deg)'});
 cu.style.left=(66-(1-tw(T,5.3,5.6,EO))*40)+'%'; cu.style.top=H*.5+'px';
});
/* ---------------- 5 */
def(5,8.0,9.3,()=>{ },(t)=>{
 const ap=q(5,'.app'); const p=tw(t,0,1.0,EO);
 const gl=q(5,'.glow2'); S(gl,{a:1});
 S(ap,{a:fadeIn(t,0,.1),s:mix(.5,1,p)*(1+tw(t,1,1.3)*.01),y:mix(V?420:260,0,p),base:`perspective(1600px) rotateX(${mix(38,0,p)}deg)`});
 const cards=qa(5,'.wc'); cards.forEach((c,i)=>{S(c,{a:tw(t,.25+i*.1,.4+i*.1,EO),y:(1-tw(t,.25+i*.1,.45+i*.1,EO))*12})});
 const sw=tw(t,.2,.35,EO); cards[0].style.boxShadow=`0 0 ${sw*46}px rgba(61,90,254,${.4*sw})`;
 qa(5,'.sb .nv').forEach((n,i)=>S(n,{a:tw(t,.2+i*.04,.35+i*.04,EO)}));
});
/* ---------------- 6 */
def(6,9.3,10.0,null,(t)=>{
 const items=qa(6,'.nv.m'); const idx=t<.2?0:t<.3?1:t<.4?2:t<.5?3:4; // hops: 0.2,0.3,0.4(+0.1)
 items.forEach((n,i)=>{const on=i===idx;n.style.background=on?'#17181f':'transparent';n.style.color=on?'#fff':'#8d91a3';n.style.boxShadow=on?'0 0 56px rgba(61,90,254,.4)':'none';});
 const b=(1-tw(t,0,.05))*14; const z=1.02+t*.03;
 S(q(6,'.mac'),{a:1,s:z,b});
 qa(6,'.rings i').forEach((r,i)=>{r.style.transform=`rotate(${t*360+i*90}deg)`});
 const ex=q(6,'.rings'); S(ex,{a:1,b});
 q(6,'.rings .al').style.transform='none';
});
/* ---------------- 7 */
def(7,10.0,11.05,()=>{const g=q(7,'.giant');g._tn=g.firstChild; g._full='Here is th';},(t)=>{
 const g=q(7,'.giant'); const cr=q(7,'.caret');
 const ty=tw(t,.5,1.0); g._tn.textContent=g._full.slice(0,Math.round(g._full.length*ty));
 cr.style.opacity=t<.1?0:(ty>0&&ty<1?1:(Math.floor(t*2.2)%2?0:1));
 S(g,{a:fadeIn(t,.1,.1),x:-ty*30+(1-tw(t,.1,.2,EO))*10,b:(1-tw(t,.1,.2,EO))*10,base:'translateY(-62%)'});
 S(q(7,'.glow2'),{a:tw(t,0,.3)});
});
/* ---------------- 8 */
def(8,11.05,12.2,()=>{const p=q(8,'.pbt'); p._tn=p.firstChild; p._full=p._tn.textContent; p._chip=p.querySelector('.chip'); p._cb=p.querySelector('.cb');},(t)=>{
 const p=q(8,'.pbt'); const full=p._full; const start=38; const ty=tw(t,0,.85,LIN);
 p._tn.textContent=full.slice(0,Math.round(mix(start,full.length,ty)));
 p._chip.style.display=t>.7?'inline-flex':'none'; p._chip.style.opacity=tw(t,.7,.9,EO);
 p._cb.style.opacity=Math.floor(t*4)%2?0:1;
 const sc=1+t*.12; S(q(8,'.pb'),{x:-t*40,s:sc});
 const sd=q(8,'.sd'); sd.style.transform=`rotate(${tw(t,.65,1.15,EIO)*120}deg)`;
 S(q(8,'.glow2'),{a:1});
});
/* ---------------- 9 */
def(9,12.2,13.7,()=>{},(t)=>{
 const hl=q(9,'.halo'); const cam=tw(t,0,.45,EIO);
 const press=t>1.4?(t<1.45?tw(t,1.4,1.45,EI):1):0; const s=mix(.55,1.0,cam)*(1+tw(t,.8,1.2,EO)*.18)*(1-press*.2);
 S(hl,{a:1,s,x:mix(V?-300:-500,0,cam),y:mix(220,0,cam),base:'translate(-50%,-56%)'});
 const arrow=q(9,'.sbtn'); arrow.style.transform=`rotate(${mix(120,360,tw(t,0,1.2,EIO))}deg)`;
 const cu=q(9,'.cur'); const c=tw(t,.3,.5,EO); cu.style.left=mix(60,55,c)+'%'; cu.style.top=mix(130,52,c)+'%';
 S(cu,{a:tw(t,.3,.4),s:(1+tw(t,.8,1.2,EO)*.15)*(1-press*.2),r:mix(-20,0,c),b:(1-c)*10});
 S(q(9,'.glow2'),{a:1});
});
/* ---------------- 10 */
def(10,13.7,14.3,null,(t)=>{
 const w=q(10,'.wk'); const dots=['.','..','...'][Math.floor(t/.15)%3]; w.textContent='Working'+dots;
 w.style.backgroundPosition=`${-t*300}px 0`; w.style.backgroundSize='200% 100%';
 const out=tw(t,.5,.6,EI); S(w,{a:1-out,y:-out*60,b:out*14});
 qa(10,'.orb').forEach((o,i)=>S(o,{a:1,x:Math.sin(t*1.5+i)*30,y:Math.cos(t*1.2+i*2)*20}));
});
/* ---------------- 11 */
const L11=['Worked for 6 seconds ›','Video edited fully.','Posts ready to be published.'];
def(11,14.3,16.3,()=>{ const ps=qa(11,'.out p'); ps.forEach((p,i)=>{p._full=L11[i]}); },(t)=>{
 const T=t+14.3; const sl=q(11,'.slab2');
 const arr=tw(T,14.35,14.60,EO), drain=tw(T,14.40,14.60,EO), pull=tw(T,14.7,14.8,EIO);
 const base=mix(1.9,1,arr);
 sl.style.background=`linear-gradient(135deg,rgb(${mix(61,19,drain)|0},${mix(90,20,drain)|0},${mix(254,26,drain)|0}),rgb(${mix(42,19,drain)|0},${mix(63,20,drain)|0},${mix(192,26,drain)|0}))`;
 sl.style.boxShadow=`0 0 ${mix(70,0,drain)}px rgba(61,90,254,${mix(.5,0,drain)})`;
 S(sl,{a:tw(T,14.35,14.42),x:mix(300,0,arr),y:mix(-150,0,arr)+mix(130,0,pull),s:base,b:(1-arr)*14});
 const ps=qa(11,'.out p'); const st=[14.8,14.85,15.2]; const du=[.2,.7,1.0];
 ps.forEach((p,i)=>{typeTo(p,p._full,tw(T,st[i],st[i]+du[i]));});
 const ag=q(11,'.agent'); const ap=tw(T,15.55,15.75,EO);
 ag.style.background=`linear-gradient(135deg,rgb(${mix(61,19,tw(T,15.55,15.7))|0},${mix(90,20,tw(T,15.55,15.7))|0},${mix(254,30,tw(T,15.55,15.7))|0}),#111218 80%)`;
 S(ag,{a:ap,x:(1-ap)*-120});
 const scroll=tw(T,15.2,15.6,EO)*-40; q(11,'.out').style.transform=`translateY(${scroll}px)`;
});
/* ---------------- 12 */
def(12,16.3,17.4,()=>{},(t)=>{
 const T=t+16.3; const code=q(12,'.code'); const z=mix(1.7,1.0,tw(T,16.3,17.4,LIN)*.2+tw(T,17.2,17.4,EIO)*.0);
 S(code,{s:V?1.0:1.22-tw(t,0,1.1)*.1,y:V?0:70,x:V?0:-30});
 const cnt=q(12,'.cnt'); const ticks=[[7,5],[9,3],[10,2],[11,1]]; const k=Math.min(3,Math.max(0,Math.floor((T-16.4)/.1))); cnt.innerHTML=T<16.4?'<b class="p">+0</b> <b class="m">-0</b>':`<b class="p">+${ticks[k][0]}</b> <b class="m">-${ticks[k][1]}</b>`;
 const rd=qa(12,'.rd'); rd.forEach((r,i)=>S(r,{a:tw(T,16.55+i*.05,16.7+i*.05)}));
 const gn=qa(12,'.gn'); gn.forEach((r,i)=>{const w=tw(T,16.75+i*.1,17.0+i*.1,EO);r.style.clipPath=`inset(0 ${(1-w)*100}% 0 0)`;const fl=tw(T,17.0,17.4,EO);
  r.style.background=`linear-gradient(90deg,rgb(${mix(110,50,fl)|0},${mix(135,75,fl)|0},255),rgb(${mix(80,35,fl)|0},${mix(105,60,fl)|0},${mix(255,200,fl)|0}))`;});
 qa(12,'.cl').forEach((r,i)=>{if(!r.classList.contains('rd')&&!r.classList.contains('gn'))S(r,{a:tw(t,0,.1)})});
 S(q(12,'.ch'),{a:1});
});
/* ---------------- 13 */
def(13,17.4,19.8,()=>{},(t)=>{
 const T=t+17.4; const wnd=q(13,'.wnd');
 const out=tw(t,0,.5,EO); const dol=0;
 const z=mix(1.7,1,out)*(1+t*.006);
 const ox=mix(0,-.34*W,dol), oy=mix(0,-.22*H,dol);
 S(wnd,{a:1,s:z,x:ox*1+ (1-out)*0,y:oy,base:''});
 wnd.style.transformOrigin=`${mix(50,78,dol)}% ${mix(50,70,dol)}%`;
 const ch=q(13,'.chatp'); const sl=tw(t,.1,.25,EO); S(ch,{a:sl,x:(1-sl)*260});
 const ed=q(13,'.ed'); S(ed,{a:1-dol*.7,x:-dol*80});
 S(q(13,'.top .btns'),{a:tw(t,.3,.45)});
 S(q(13,'.glow2'),{a:tw(t,.6,1.0)});
});
/* ---------------- 14 */
const L14=['Seven layers of know-how.','One finished result.'];
def(14,19.8,21.2,()=>{ const pn=q(14,'.panel'); const w=document.createElement('div'); w.className='wrk14'; w.style.cssText='font-size:1.25cqw;color:#7d8294;font-family:var(--sans)'; pn.insertBefore(w,pn.firstChild); pn._w=w; pn.style.gridTemplateRows='auto auto auto 1fr'; },(t)=>{
 const pn=q(14,'.panel'); const w=pn._w; w.innerHTML=`Working <span style="color:#fff">00:0${t<.4?3:4}</span> &#9662;`;
 S(w,{a:0});
 const l1=q(14,'.l1'),l2=q(14,'.l2'); const a1=tw(t,.6,.85,EO),a2=tw(t,.78,1.05,EO);
 S(l1,{a:a1,y:(1-a1)*20,b:(1-a1)*10}); S(l2,{a:a2,y:(1-a2)*20,b:(1-a2)*12});
 const pc=q(14,'.prc'); const ap=tw(t,1.0,1.2,EO); S(pc,{a:ap,y:(1-ap)*70});
 S(pn,{a:1,s:1.03-t*.01}); S(q(14,'.glow2'),{a:1});
});
/* ---------------- 15 */
def(15,21.2,22.45,()=>{},(t)=>{
 const ap=q(15,'.ap'); const cu=q(15,'.cur'); const a=tw(t,0,.1,EO);
 const click=tw(t,.65,.7); const fill=tw(t,.7,1.05,EO);
 const press=t>.65?(t<.7?tw(t,.65,.7,EI):1-tw(t,.7,.9,EO)*.0):0;
 ap.style.background=`linear-gradient(180deg,rgb(${mix(5,111,fill)|0},${mix(5,134,fill)|0},${mix(5,255,fill)|0}),rgb(${mix(5,61,fill)|0},${mix(5,90,fill)|0},${mix(5,254,fill)|0}))`;
 ap.style.borderColor=`rgba(${mix(58,111,fill)|0},${mix(61,134,fill)|0},${mix(74,255,fill)|0},1)`;
 ap.style.boxShadow=`0 0 ${fill*70}px rgba(61,90,254,${fill*.6})`;
 S(ap,{a,s:1-press*.04,b:(1-a)*10,base:'translate(-50%,-50%)'});
 const m=tw(t,.05,.25,EO); const g=tw(t,.35,.6,EIO);
 cu.style.left=mix(mix(75,58,m),53.5,g)+'%'; cu.style.top=mix(mix(95,62,m),51.5,g)+'%';
 S(cu,{a:tw(t,.05,.12)*(1-tw(t,.75,1.0)),s:1-press*.15,b:(1-m)*12});
});
/* ---------------- 16 */
def(16,22.45,24.1,()=>{ const nm=q(16,'.num'); const r=nm.getBoundingClientRect(); nm._cx=r.left+r.width/2; nm._cy=r.top+r.height/2; nm._txt=nm.firstChild; nm._w=r.width;
 const gh=q(16,'.ghostn');gh._tn=gh.firstChild; nm.appendChild(gh); gh.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(1.8);font-size:inherit;color:#3D5AFE;filter:blur(18px);white-space:nowrap;z-index:-1;line-height:1;opacity:.25'; nm.style.position='absolute'; const bb=q(16,'.bb');bb.dataset.h='1'; },(t)=>{
 const T=t+22.45; const nm=q(16,'.num'); const em=nm.querySelector('em'); const gh=q(16,'.ghostn');
 const sq=tw(t,0,.15,EI); const pop=tw(t,.15,.25,EO);
 // button collapsing to a blue square, then pop
 let sqEl=q(16,'.sqb'); if(!sqEl){sqEl=document.createElement('div');sqEl.className='sqb';sqEl.style.cssText='position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;background:#3D5AFE;border-radius:12px;box-shadow:0 0 60px rgba(61,90,254,.8)';$(16).appendChild(sqEl);}
 const sqA=(t<.25)?1:1-tw(t,.25,.33); S(sqEl,{a:sqA,s:t<.15?mix(8,1,sq):(1+Math.sin(pop*Math.PI)*.5),b:0});
 // counter
 const num=tw(T,22.8,23.6,EX); const vh=mix(12,10/60,num);
 let txt=vh>=1?`${vh.toFixed(1)} hrs`:`${Math.max(10,Math.round(vh*60))} min`; if(num>=1)txt='10 min';
 nm._txt.textContent=txt; gh._tn.textContent=txt;
 const col=tw(T,22.7,23.0); nm.style.color=`rgb(${mix(143,255,col)|0},${mix(164,255,col)|0},255)`;
 const slide=tw(T,23.25,23.4,EO); const ca=tw(t,.25,.33);
 const cx=W/2-nm._cx, cy=H/2-nm._cy; const sc=mix(V?1.2:2.0,1,slide);
 em.style.opacity=tw(T,23.4,23.55);
 S(nm,{a:ca,x:cx*(1-slide)*1,y:cy*(1-slide),s:sc,b:(1-ca)*14});
 gh.style.opacity=.3*(1-slide*.5);
 const ch=q(16,'.chart'); const ga=tw(T,23.25,23.4,EO); const out=tw(T,24.0,24.1,EI);
 const bk=q(16,'.bk'),bb=q(16,'.bb'); bk.style.height=(ga*100)+'%'; bb.style.height=(ga*mix(100,14,num>=1?1:0)*1)+'%';
 const steps=[1,.5,.3,.2,.14]; const stp=Math.floor(cl((T-23.4)/.2)*4.99); bb.style.height=(ga*(T<23.4?100:steps[stp]*100*1))+'%'; if(T<23.4)bb.style.height=(ga*14)+'%';
 S(ch,{a:ga*(1-out),b:out*14});
 if(T>=24.0)S(nm,{a:1-out,b:out*14,x:0,y:0,s:1});
});
/* ---------------- 17 */
def(17,24.1,25.55,()=>{},(t)=>{
 const tg=q(17,'.tag3'); const sp=qa(17,'.tag3 span'); const a1=tw(t,0,.05,EO),a2=tw(t,.4,.5,EO);
 const ex1=tw(t,1.2,1.3,EI),ex2=tw(t,1.28,1.38,EI);
 S(sp[0],{a:a1*(1-ex1),x:ex1*-60,b:(1-a1)*12+ex1*14});
 S(sp[1],{a:a2*(1-ex2),x:ex2*-60,y:(1-a2)*10,b:(1-a2)*12+ex2*14});
 tg.style.transform=`translateY(${mix(34,0,tw(t,.4,.5,EO))}px)`;
 qa(17,'.frag').forEach((f,i)=>S(f,{a:tw(t,.4,.8)*.9*(1-tw(t,1.2,1.4)),x:Math.sin(t*1.2+i)*18+t*(i%2?-20:20),y:Math.cos(t+i)*10}));
});
/* ---------------- 18 */
def(18,25.40,27.22,()=>{},(t)=>{
 const lg=q(18,'.lg'); const wm=q(18,'.wm2'); const p=tw(t,0,.2,EO);
 S(lg,{a:mix(.1,1,tw(t,.05,.25,EO)),r:mix(-35,0,p),s:mix(.85,1,p),b:(1-p)*6});
 const w1=tw(t,.25,.4,EO); const sh=tw(t,.35,.5,EO);
 const spanEl=wm.querySelector('span'); spanEl.style.opacity=sh; spanEl.style.color=`rgb(${mix(125,255,sh)|0},${mix(130,255,sh)|0},${mix(148,255,sh)|0})`;
 S(wm,{a:mix(0,1,w1)*(.55+.45*w1),y:(1-w1)*14});
 const ar=q(18,'.arcs'); S(ar,{a:tw(t,.4,1.0)*.9,s:mix(.7,1.15,tw(t,.4,1.8,EO))});
});

/* master */
function inv(To){let o=0;for(const [a,b,f] of window.SEG){const d=(b-a)*f;if(To<o+d)return a+(To-o)/f;o+=d}return 27.22}
function render(To){const T=inv(To);
 for(const sc of scenes){ const on=T>=sc.t0&&T<sc.t1; if(!sc._init){sc._init=true; sc.el.style.display='block'; if(sc.init)sc.init();} sc.el.style.display=on?'block':'none'; if(on)sc.fn(T-sc.t0); }
 // fade-up from black at start
}
window.render=render;
