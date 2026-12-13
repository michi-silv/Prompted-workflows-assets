// Molecular brain geometry (normalized side view, facing left). Shared by the prototype and Remotion.
(function(root){
const OUT=[[-0.80,0.22],[-0.93,0.05],[-0.95,-0.15],[-0.86,-0.35],[-0.70,-0.52],[-0.48,-0.64],[-0.22,-0.71],[0.05,-0.72],[0.30,-0.67],[0.52,-0.56],[0.72,-0.40],[0.87,-0.20],[0.93,0.00],[0.88,0.17],[0.72,0.25],[0.50,0.26],[0.38,0.32],[0.20,0.40],[0.00,0.42],[-0.20,0.40],[-0.38,0.33],[-0.48,0.22],[-0.62,0.26]];
function spline(pts,closed,n){const out=[];const L=pts.length;const g=i=>pts[closed?((i%L)+L)%L:Math.max(0,Math.min(L-1,i))];
 const segs=closed?L:L-1;for(let i=0;i<segs;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);for(let t=0;t<n;t++){const u=t/n,u2=u*u,u3=u2*u;
 out.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*u3),
           0.5*((2*p1[1])+(-p0[1]+p2[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*u3)])}}if(!closed)out.push(pts[L-1]);return out}
const CEREBRUM=spline(OUT,true,12);
const ell=(cx,cy,rx,ry,rot,n)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;const x=Math.cos(a)*rx,y=Math.sin(a)*ry;return[cx+x*Math.cos(rot)-y*Math.sin(rot),cy+x*Math.sin(rot)+y*Math.cos(rot)]});
const CEREBELLUM=ell(0.64,0.40,0.26,0.15,-0.12,80);
const STEM=spline([[0.26,0.36],[0.30,0.52],[0.34,0.70],[0.46,0.70],[0.44,0.52],[0.42,0.36]],true,10);
const SULCI=[[[-0.48,0.21],[-0.2,0.12],[0.15,0.06],[0.48,0.02]], // lateral
 [[0.02,-0.72],[-0.04,-0.45],[-0.10,-0.2],[-0.14,0.06]],                // central
 [[0.22,-0.66],[0.18,-0.42],[0.10,-0.18]],
 [[-0.70,-0.40],[-0.50,-0.36],[-0.30,-0.48]],
 [[-0.82,-0.08],[-0.60,-0.12],[-0.38,-0.22]],
 [[0.40,-0.48],[0.52,-0.26],[0.70,-0.18]],
 [[0.36,-0.08],[0.56,0.06],[0.80,0.08]],
 [[-0.28,0.28],[0.0,0.26],[0.25,0.22]]].map(s=>spline(s,false,10));
function inPoly(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if(((yi>y)!=(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function distPoly(x,y,pl){let m=9;for(let i=0;i<pl.length-1;i++){const[ax,ay]=pl[i],[bx,by]=pl[i+1];const dx=bx-ax,dy=by-ay;const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-ax-t*dx,y-ay-t*dy))}return m}
function build(seed){let s=seed||3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const pts=[];
 const add=(x,y,kind)=>{pts.push({x,y,kind,k1:1+Math.floor(rnd()*3),k2:1+Math.floor(rnd()*3),p1:rnd()*6.283,p2:rnd()*6.283,a:0.010+rnd()*0.016,big:rnd()<0.09})};
 const along=(pl,step,kind,closed)=>{let acc=0;const P=closed?pl.concat([pl[0]]):pl;for(let i=0;i<P.length-1;i++){const d=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);acc+=d;if(acc>=step){acc=0;add(P[i][0],P[i][1],kind)}}};
 along(CEREBRUM,0.052,'edge',true);along(CEREBELLUM,0.05,'edge',true);along(STEM,0.06,'edge',true);
 const near=(x,y,m)=>pts.some(p=>Math.hypot(p.x-x,p.y-y)<m);
 let tries=0;while(tries<60000){tries++;const x=rnd()*2-1,y=rnd()*1.5-0.75;
  const inC=inPoly(x,y,CEREBRUM),inB=inPoly(x,y,CEREBELLUM)&&!inC,inS=inPoly(x,y,STEM)&&!inC&&!inB;if(!inC&&!inB&&!inS)continue;
  if(inC&&(distPoly(x,y,CEREBRUM.concat([CEREBRUM[0]]))<0.03))continue;
  if(inC&&SULCI.some(sc=>distPoly(x,y,sc)<0.032))continue;
  if(Math.hypot((x-0.0)*0.82,y+0.18)<0.25)continue; // room for the logo
  if(inB&&Math.abs(((y-0.40)*14)%1)<0.18)continue; // cerebellum folia
  if(near(x,y,0.058))continue;add(x,y,inC?'in':inB?'cb':'st')}
 return pts}
root.Brain={build,CEREBRUM,CEREBELLUM,STEM,SULCI};
})(typeof window!=='undefined'?window:globalThis);
