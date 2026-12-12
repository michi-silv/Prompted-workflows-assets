function buildChars(el,text){el.innerHTML='<div class="in"></div>';const P=el.firstChild;el._chars=[];for(const c of text){if(c==='\n'){P.appendChild(document.createElement('br'));continue}const s=document.createElement('span');s.className='cx';s.textContent=c;P.appendChild(s);el._chars.push(s)}}
function reveal(el,p){const n=el._chars.length,k=Math.round(n*cl(p));el._chars.forEach((s,i)=>{s.style.opacity=i<k?1:0})}
function hilite(el,from,to,p,c0,c1){el._chars.forEach((s,i)=>{if(i>=from&&i<to){s.style.color=`rgb(${mix(c0[0],c1[0],p)|0},${mix(c0[1],c1[1],p)|0},${mix(c0[2],c1[2],p)|0})`}})}
const WH=[232,234,242],BL=[111,134,255];
/* 1 */
const T1=V?'Spending hours\nediting your\nvideos?':'Spending hours editing\nyour videos?';
def(1,0,3.4,()=>{const el=q(1,'#qq');buildChars(el,T1);const a=el._chars[9].getBoundingClientRect(),b2=el._chars[13].getBoundingClientRect();const w=b2.right-a.left;let d='M0,10';const n=7;for(let i=0;i<n;i++){const x0=w*i/n,x1=w*(i+1)/n;d+=` Q${(x0+x1)/2},${i%2?17:3} ${x1},10`}
 const sc=q(1,'#scrib');sc.style.left=a.left+'px';sc.style.top=(a.bottom+2)+'px';sc.style.width=w+'px';sc.style.height='20px';sc.innerHTML=`<svg width="${w}" height="20" viewBox="0 0 ${w} 20"><path d="${d}" fill="none" stroke="#D4F04A" stroke-width="5" stroke-linecap="round"/></svg>`},(t)=>{
 const el=q(1,'#qq'); reveal(el,tw(t,.2,1.9)); hilite(el,9,14,tw(t,1.5,1.8),WH,BL);
 const o=tw(t,2.7,3.2,EI); S(el,{a:1-o,b:o*14,y:-o*24});
 const sp=q(1,'#scrib'); const w=tw(t,1.6,2.1,EO); sp.style.clipPath=`inset(0 ${(1-w)*100}% 0 0)`; S(sp,{a:(1-o)*(w>0?1:0),y:-o*24,b:o*14});
});
/* 2 */
def(2,3.4,4.8,()=>{},(t)=>{
 const nm=q(2,'#nm'),clk=q(2,'.clk3'),pul=q(2,'.cpulse');
 const pop=tw(t,0,.2,EO);
 // 3D tilt settles flat as the clock turns into a check
 const flat=tw(t,.8,1.2,EO);
 // ticking: second hand jumps in steps, minute and hour hands run faster and faster
 const steps=t<.18?0:Math.floor((t-.18)/.065); const run=tw(t,.15,.82,EI);
 const alive=1-tw(t,.8,1.0,EI);
 q(2,'#cS').setAttribute('transform',`rotate(${Math.min(steps,10)*36} 100 100)`);
 q(2,'#cM').setAttribute('transform',`rotate(${run*900} 100 100)`); q(2,'#cH').setAttribute('transform',`rotate(${run*75} 100 100)`);
 const hands=q(2,'#cHands'); hands.style.opacity=alive; hands.setAttribute('transform',`translate(100 100) scale(${alive}) translate(-100 -100)`);
 q(2,'#cTicks').style.opacity=alive;
 const ck=tw(t,.85,1.15,EO); q(2,'#cCk').setAttribute('stroke-dashoffset',(1-ck)*200);
 q(2,'#cRing').setAttribute('opacity',tw(t,.8,1.0)); q(2,'#cTint').setAttribute('opacity',tw(t,.82,1.05)*.95); q(2,'#cGl').setAttribute('opacity',tw(t,.85,1.1)*.9);
 S(clk,{a:pop,s:mix(.55,1,pop)+Math.sin(tw(t,.85,1.1)*Math.PI)*.07,b:(1-pop)*8,base:`perspective(900px) rotateX(${mix(18,0,flat)}deg) rotateY(${mix(-24,0,flat)}deg)`});
 const pr=tw(t,.9,1.3,EO); S(pul,{a:(t>.9?(1-pr)*.8:0),s:1+pr*1.4});
 const w=tw(t,.25,.5,EO); const ex=tw(t,1.2,1.4,EI);
 S(nm,{a:w*(1-ex),y:(1-w)*18,b:(1-w)*14+ex*14,s:mix(.94,1,w)+ex*.05});
 const o=tw(t,1.2,1.4,EI); clk.style.opacity=pop*(1-o);
});
/* 3 */
def(3,4.8,6.0,()=>{},(t)=>{
 const p=tw(t,0,.25,EO); S(q(3,'.lg3'),{a:tw(t,0,.08),s:.2+.8*p,r:(1-p)*-120,b:(1-p)*8});
 const w=tw(t,.15,.5,EO); const mt=q(3,'.mt2'); mt.style.clipPath=`inset(0 ${(1-w)*100}% 0 0)`; S(mt,{a:w>0?1:0,x:(1-w)*-40});
 const o=tw(t,1.05,1.2,EI); S(q(3,'.meet2'),{a:1-o,b:o*14,s:1+o*.05}); S(q(3,'.glow2'),{a:tw(t,0,.5,EO)*(1-o)});
});
/* 4 */
const T4='Get the setup behind\nthe result of the most\nproductive creators';
def(4,6.0,9.0,()=>{buildChars(q(4,'#prm'),T4)},(t)=>{
 const el=q(4,'#prm'); reveal(el,tw(t,.1,1.7)); const flat=T4.replace(/\n/g,''); const i0=flat.lastIndexOf('the most'); const hp=tw(t,1.6,1.95,EO);
 el._chars.forEach((s,i)=>{if(i>=i0){s.style.background=`rgba(212,240,74,${hp})`;s.style.color=`rgb(${mix(217,10,hp)|0},${mix(220,10,hp)|0},${mix(234,10,hp)|0})`;s.style.fontWeight=hp>.5?700:600;s.style.padding='.2cqw 0';if(i===i0)s.style.borderRadius='.8cqw 0 0 .8cqw';if(i===flat.length-1)s.style.borderRadius='0 .8cqw .8cqw 0'}});
 const o=tw(t,2.85,3.0,EI); S(el,{a:1-o,b:o*14,y:-o*16});
 qa(4,'.fimg').forEach((f,i)=>S(f,{a:.1*tw(t,.3,.8)*(1-o),x:Math.sin(t*.9+i)*14,y:Math.cos(t*.7+i*2)*10,base:f.style.transform||''}));
});
/* 5 stack */
const SP5=[.1,.5,.9,1.25,1.5,1.7];
def(5,9.0,11.2,()=>{qa(5,'.agc').forEach(c=>{c.style.top='0px'})},(t)=>{
 const cards=qa(5,'.agc'); const pitch=V?340:300; let cnt=0; SP5.forEach(s=>cnt+=tw(t,s,s+.25,EO));
 S(q(5,'.glow2'),{a:tw(t,0,.4,EO)}); const exit=tw(t,2.08,2.2,EI);
 cards.forEach((c,i)=>{const ts=SP5[i]; if(t<ts){S(c,{a:0});return}
  const pop=tw(t,ts,ts+.15,EO); const k=cnt-1-i; const y=H*.60-k*pitch; const d=Math.abs(y-H*.5)/(H*.5); const fade=1-cl((d-.62)/.45);
  c.style.top=(y-(V?150:134))+'px'; S(c,{a:pop*fade,s:.45+.55*pop,r:0,x:(i%2?1:-1)*(V?40:70),b:(1-pop)*8+cl((d-.65)/.5)*7,y:-exit*900});});
 qa(5,'.agc')[0].querySelectorAll('.bulb3d').forEach((e,i)=>{e.style.setProperty('--l',tw(t,.28+i*.13,.42+i*.13,EO))});
 const cu=q(5,'.cur'); cu.style.left=mix(60,80,tw(t,.05,.3,EO))+'%'; cu.style.top=(H*.60)+'px';
 S(cu,{a:tw(t,.05,.12)*(1-tw(t,2.0,2.1)),x:t>2?(t-2)*900:0});
});
/* 6 pipeline */
def(6,11.2,12.4,()=>{ const cs=qa(6,'.pc'); const pr=q(6,'.pipe').getBoundingClientRect(); const w=q(6,'#wires'); let d='';
  for(let i=0;i<cs.length-1;i++){const a=cs[i].getBoundingClientRect(),b=cs[i+1].getBoundingClientRect(); const y=(a.top+a.bottom)/2; d+=`<path d="M${a.right},${y} C${a.right+20},${y} ${b.left-20},${y} ${b.left},${y}"/>`;}
  w.innerHTML=V?'':d; },(t)=>{
 const pipe=q(6,'.pipe'); const p=tw(t,0,1.0,EO);
 S(pipe,{a:fadeIn(t,0,.1),s:mix(.55,1,p),y:mix(260,0,p),base:`perspective(1600px) rotateX(${mix(36,0,p)}deg)`});
 qa(6,'.pc').forEach((c,i)=>S(c,{a:tw(t,.2+i*.07,.35+i*.07,EO),y:(1-tw(t,.2+i*.07,.4+i*.07,EO))*14}));
 qa(6,'.pc')[0].querySelectorAll('.bulb3d').forEach((e,i)=>{e.style.setProperty('--l',tw(t,.45+i*.1,.6+i*.1,EO))});
 S(q(6,'#wires'),{a:tw(t,.7,1.0)}); S(q(6,'.glow2'),{a:1});
});
/* 7 macro: centred list that scrolls past a fixed selection bar */
def(7,12.4,13.2,null,(t)=>{
 const items=qa(7,'.nv.m'); const PITCH=V?190:135; let pos=0; [0.1,0.2,0.3].forEach(s=>pos+=tw(t,s,s+.12,EO));
 items.forEach((n,i)=>{const d=Math.abs(i-pos); const a=1-cl((d-.6)/1.9); const on=d<.5;
  n.style.color=on?'#fff':'#8d91a3'; S(n,{a:a*(on?1:.75),y:(i-pos)*PITCH,s:1-cl(d/4)*.12,b:cl((d-1.2)/2)*5,base:''});});
 S(q(7,'.mac6'),{a:1,s:1.0+t*.04,b:(1-tw(t,0,.05))*14}); S(q(7,'.glow2'),{a:1});
});
/* 8 terminal typing */
def(8,13.2,14.2,()=>{},(t)=>{
 const tx=q(8,'#tx'),full='Edit my raw cut'; const ty=tw(t,.2,.8); tx.textContent=full.slice(0,Math.round(full.length*ty));
 q(8,'.blk').style.opacity=(ty>0&&ty<1)?1:(Math.floor(t*2.6)%2?0:1);
 S(q(8,'.term'),{a:fadeIn(t,.02,.1),x:(1-tw(t,.02,.3,EO))*-70,b:(1-tw(t,.02,.15,EO))*10,base:'translateY(-62%)'});
 S(q(8,'.tline'),{a:1,sx:tw(t,.2,.95,EO),base:''}); S(q(8,'.glow2'),{a:tw(t,0,.3)});
});
/* 9 prompt */
def(9,14.2,15.5,()=>{},(t)=>{
 const cx=q(9,'#ctx'),full='Edit my raw cut and make it ready to publish.'; const ty=tw(t,.05,.85); cx.textContent=full.slice(0,Math.round(mix(14,full.length,ty)));
 q(9,'.cb2').style.opacity=Math.floor(t*4)%2?0:1;
 const rb=q(9,'.run'); const lit=tw(t,.85,1.05,EO); rb.style.boxShadow=`0 0 ${lit*50}px rgba(212,240,74,${lit*.7})`; rb.style.transform=`scale(${1+Math.sin(lit*Math.PI)*.12})`;
 S(q(9,'.comp'),{a:fadeIn(t,0,.1),s:1+t*.05,y:(1-tw(t,0,.2,EO))*30}); S(q(9,'.tagc'),{a:tw(t,.1,.3,EO)}); S(q(9,'.glow2'),{a:1});
});
/* 10 send */
def(10,15.5,16.2,()=>{},(t)=>{
 const rb=q(10,'.runbig'); const cam=tw(t,0,.3,EIO); const press=t>.55?(t<.6?tw(t,.55,.6,EI):1):0;
 S(rb,{a:1,x:mix(-420,0,cam),y:mix(240,0,cam),s:mix(.5,1,cam)*(1+tw(t,.3,.55,EO)*.1)*(1-press*.16)});
 const r1=tw(t,.55,.95,EO),r2=tw(t,.65,1.0,EO); S(q(10,'.r1'),{a:(t>.55?(1-r1)*.8:0),s:1+r1*1.6}); S(q(10,'.r2'),{a:(t>.65?(1-r2)*.6:0),s:1+r2*2.2});
 const cu=q(10,'.tap'),c=tw(t,.1,.3,EO); cu.style.left=mix(62,52,c)+'%'; cu.style.top=mix(120,54,c)+'%'; S(cu,{a:tw(t,.1,.2),s:1-press*.25,b:(1-c)*8});
 S(q(10,'.glow2'),{a:1});
});
/* 11 wait: six-agent relay */
def(11,16.2,16.7,()=>{},(t)=>{
 qa(11,'.rl').forEach((e,i)=>{const l=tw(t,.03+i*.06,.1+i*.06,EO); S(e,{a:.3+.7*l,s:1+Math.sin(l*Math.PI)*.18}); e.style.boxShadow=`0 0 ${l*34}px var(--c)`});
 const pg=tw(t,.03,.4); q(11,'.rline').style.background=`linear-gradient(90deg,#D4F04A ${pg*100}%,#2a2e45 ${pg*100}%)`;
 const o=tw(t,.4,.5,EI); S(q(11,'.relay'),{a:1-o,y:-o*40,b:o*12});
});
/* 12 agents deliver, inside a real AI-chat layout */
const L12=['Worked for a moment \u203a','Video edited.','Ready to publish.'];
def(12,16.7,18.8,()=>{qa(12,'.ab > p').forEach((p,i)=>p._full=L12[i]);const fl=q(12,'.flow'),ms=q(12,'.msgs');fl._max=Math.max(0,fl.offsetHeight-ms.clientHeight+26)},(t)=>{
 S(q(12,'.chtop'),{a:tw(t,0,.12)}); S(q(12,'.cmp2'),{a:tw(t,0,.15,EO)});
 const ua=tw(t,.05,.3,EO); S(q(12,'.um'),{a:ua,y:(1-ua)*34,s:.97+.03*ua});
 S(q(12,'.av'),{a:tw(t,.3,.42,EO)});
 const dots=q(12,'.dots'); dots.style.display=(t>.3&&t<.46)?'flex':'none'; [...dots.children].forEach((d,i)=>{d.style.opacity=.35+.65*Math.abs(Math.sin(t*14+i*1.1))});
 const ps=qa(12,'.ab > p'); const st=[.38,.46,.86],du=[.12,.38,.55]; ps.forEach((p,i)=>typeTo(p,p._full,tw(t,st[i],st[i]+du[i])));
 qa(12,'.rcol .agc').forEach((c,i)=>{const a=tw(t,.7+i*.4,.95+i*.4,EO);S(c,{a,y:(1-a)*44,s:.97+.03*a})});
 const fl=q(12,'.flow'); const sc=-(tw(t,1.1,1.45,EO)*.4+tw(t,1.5,1.85,EO)*.6)*fl._max; fl.style.transform=`translateY(${sc}px)`;
});
/* 13 slide to publish */
def(13,18.8,19.6,()=>{const pub=q(13,'.pub'),hd=q(13,'.phd');const pr=pub.getBoundingClientRect(),hr=hd.getBoundingClientRect();pub._travel=pr.width-hr.width-2*(hr.left-pr.left);pub._hx=hr.left+hr.width/2;pub._hy=hr.top+hr.height/2;pub._pad=hr.left-pr.left},(t)=>{
 const pub=q(13,'.pub'),hd=q(13,'.phd'),fill=q(13,'.pfill'),lab=q(13,'.plab'),tp=q(13,'.tap');
 const a=tw(t,0,.1,EO),m=tw(t,.05,.28,EO),d=tw(t,.33,.65,EIO);
 S(pub,{a,b:(1-a)*10});
 const x=d*pub._travel; hd.style.transform=`translateX(${x}px)`; fill.style.width=(x+pub._pad*2+hd.offsetWidth)+'px';
 const done=d>.94; lab.textContent=done?'Published':'Slide to publish'; lab.style.color=d>.55?'#0A0A0A':'#9a9eb2';
 hd.querySelector('.ic').style.opacity=done?0:1; hd.querySelector('.tkm').style.opacity=done?1:0;
 tp.style.left=(mix(pub._hx+360,pub._hx,m)+x)+'px'; tp.style.top=mix(pub._hy+260,pub._hy,m)+'px';
 S(tp,{a:tw(t,.05,.12)*(1-tw(t,.7,.8)),s:(d>0&&d<1)?.85:1,b:(1-m)*8});
});
/* 14 comparison */
def(14,19.6,22.2,()=>{const A=q(14,'.cmpA');const r=A.getBoundingClientRect();A._cx=r.left+r.width/2;A._cy=r.top+r.height/2; const sq=document.createElement('div');sq.className='sqb';sq.style.cssText='position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;background:#3D5AFE;border-radius:50%;box-shadow:0 0 60px rgba(212,240,74,.8)';$(14).appendChild(sq);},(t)=>{
 const sq=q(14,'.sqb'); const sa=t<.2?1:1-tw(t,.2,.3); S(sq,{a:sa,s:t<.15?mix(8,1,tw(t,0,.15,EI)):1+Math.sin(tw(t,.15,.25,EO)*Math.PI)*.5});
 const A=q(14,'.cmpA'),B=q(14,'.cmpB'); const aa=tw(t,.22,.4,EO),slide=tw(t,.65,1.0,EO),o=tw(t,2.5,2.6,EI);
 S(A,{a:aa*(1-o),x:V?0:(W/2-A._cx)*(1-slide),y:V?(H/2-A._cy)*(1-slide):0,s:mix(.8,1,aa),b:(1-aa)*8+o*14});
 const ba=tw(t,.85,1.2,EO); S(B,{a:ba*(1-o),s:mix(.7,1,ba),b:(1-ba)*8+o*14});
 const vp=tw(t,1.0,1.3,EO); S(q(14,'.vs'),{a:vp*(1-o),s:mix(.4,1,vp)+Math.sin(vp*Math.PI)*.18,r:(1-vp)*-40,b:o*14,base:''});
 B.querySelector('.n').textContent=Math.round(5*tw(t,.9,1.2));
 qa(14,'.stk img').forEach((im,i)=>{const p=tw(t,1.2+i*.12,1.4+i*.12,EO);S(im,{a:p,y:(1-p)*-40})});
});
/* 15 tagline */
def(15,22.2,23.4,()=>{},(t)=>{
 const l1=q(15,'.tl1'),l2=q(15,'.tl2'),vl=q(15,'.tvl'); const a1=tw(t,0,.1,EO),a2=tw(t,.4,.6,EO),o=tw(t,1.1,1.2,EI);
 S(l1,{a:a1*(1-o),x:(1-a1)*-60-o*40,b:(1-a1)*12+o*14}); S(vl,V?{a:tw(t,.15,.25)*(1-o),sx:tw(t,.15,.45,EO),base:''}:{a:tw(t,.15,.25)*(1-o),sy:tw(t,.15,.45,EO),base:''}); S(l2,{a:a2*(1-o),x:(1-a2)*60+o*40,b:(1-a2)*12+o*14});
 qa(15,'.frag').forEach((f,i)=>S(f,{a:tw(t,.3,.7)*.9*(1-o),x:Math.sin(t*1.2+i)*18,y:Math.cos(t+i)*10}));
});
/* 16 logo: colours spiral into the symbol, pop, shine, breathe */
def(16,23.4,25.0,()=>{},(t)=>{
 const lk=q(16,'.lk3'),rg=q(16,'.ring2'),sh=q(16,'.shine'); const cs=qa(16,'.od');
 const conv=tw(t,.05,.6,EI), spin=tw(t,0,.6,EIO);
 cs.forEach((d,i)=>{const ang=(i*60+spin*300-90)*Math.PI/180; const r=mix(V?W*.36:W*.2,0,conv); const vis=tw(t,0,.08)*(1-tw(t,.52,.62));
  S(d,{a:vis,x:Math.cos(ang)*r,y:Math.sin(ang)*r*.8,s:mix(1.1,.5,conv)})});
 const p=tw(t,.52,.78,EO); const breath=t>1.2?1+Math.sin((t-1.2)*2.2)*.014:1;
 S(lk,{a:tw(t,.5,.56),s:(mix(.45,1,p)+Math.sin(p*Math.PI)*.12)*breath,r:mix(-25,0,p),b:(1-p)*6});
 const r=tw(t,.55,1.15,EO); S(rg,{a:(t>.55?(1-r)*.85:0),s:mix(.9,2.6,r)});
 sh.style.backgroundPosition=`${mix(150,-50,tw(t,.8,1.3,EIO))}% 0`;
});
window.SEG=[[0,16.7,1.0],[16.7,18.8,1.5],[18.8,19.6,1.6],[19.6,22.2,1.0],[22.2,23.4,1.4],[23.4,25.0,1.0]];
function inv(To){let o=0;for(const [a,b,f] of window.SEG){const d=(b-a)*f;if(To<o+d)return a+(To-o)/f;o+=d}return 25.0}
function M(t){let o=0;for(const [a,b,f] of window.SEG){if(t<=a)return o;if(t<b)return o+(t-a)*f;o+=(b-a)*f}return o}
function render(To){const T=inv(To);for(const sc of scenes){const on=T>=sc.t0&&T<sc.t1; if(!sc._init){sc._init=true;sc.el.style.display='block';if(sc.init)sc.init()} sc.el.style.display=on?'block':'none'; if(on)sc.fn(T-sc.t0)}}
window.render=render; window.M=M; window.TOTAL=M(25.0);
