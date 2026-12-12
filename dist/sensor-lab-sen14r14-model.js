(function(root){'use strict';
const node=typeof module==='object'&&module.exports,R13=node?require('./sensor-lab-sen14r13-model.js'):root.SEN14R13,R11=node?require('./sensor-lab-sen14r11-model.js'):root.SEN14R11;
const defaults={depth:60,velocity:.6,well:true,k:16,gap:120,contact:18,ambient:25,start:25,end:180,exc:2,kind:'pt',profile:'step',open:false};
const duration=80,dt=.05,L=.12,N=12;
function h(v){return 40+450*Math.sqrt(v);} // illustrative monotonic relation, not a validated flow correlation
function setup(input={},n=N){const p={...defaults,...input};if(!['pt','tc'].includes(p.kind)||!['step','ramp'].includes(p.profile)||!Number.isInteger(n)||n<6||n>48||![p.depth,p.velocity,p.k,p.gap,p.contact,p.ambient,p.start,p.end,p.exc].every(Number.isFinite)||p.depth<5||p.depth>120||p.velocity<0||p.velocity>3||p.k<5||p.k>60||p.gap<10||p.gap>5000||p.contact<2||p.contact>150||p.exc<0||p.exc>5||[p.ambient,p.start,p.end].some(t=>t<0||t>300))throw RangeError('Geçersiz eğitim parametresi');
 const D=p.kind==='pt'?.006:.003,d=D*2/3,Wo=.012,Wi=.008,dx=L/n,A=Math.PI*(D*D-d*d)/4,Aw=Math.PI*(Wo*Wo-Wi*Wi)/4,head=n,element=n+1,wellStart=n+2,count=n+2+(p.well?n:0),C=Array(count).fill(0),edges=[],bounds=[],wet=[];
 function edge(a,b,g){edges.push({a,b,g});}function bound(a,g,kind){bounds.push({a,g,kind});}
 for(let i=0;i<n;i++){
  C[i]=A*dx*3.8e6;const frac=Math.min(1,Math.max(0,(p.depth/1000-i*dx)/dx));wet.push(frac);
  if(i)edge(i-1,i,p.k*A/dx);
  const out=p.well?wellStart+i:i,diam=p.well?Wo:D,inner=p.well?Wi:d;
  if(p.well){C[out]=Aw*dx*3.8e6;if(i)edge(out-1,out,p.k*Aw/dx);edge(i,out,p.gap*Math.PI*D*dx);}
  const area=Math.PI*diam*dx,rad=Math.log(diam/inner)/(2*Math.PI*p.k*dx);
  if(frac>0)bound(out,1/(1/(h(p.velocity)*area*frac)+rad/frac),'process');
  if(frac<1)bound(out,1/(1/(8*area*(1-frac))+rad/(1-frac)),'ambient');
 }
 // Axial metal conduction to mounting head, plus well base fixed to ambient.
 C[head]=p.kind==='pt'?2.4:1.5;C[element]=p.kind==='pt'?.11:.025;
 edge(n-1,head,2*p.k*A/dx);edge(0,element,1/p.contact);bound(head,.045,'ambient');if(p.well)bound(wellStart+n-1,2*p.k*Aw/dx,'ambient');
 // Backward Euler symmetric positive definite matrix; constant Cholesky factorization.
 const M=Array.from({length:count},(_,i)=>Array.from({length:count},(_,j)=>i===j?C[i]/dt:0));
 for(const {a,b,g} of edges){M[a][a]+=g;M[b][b]+=g;M[a][b]-=g;M[b][a]-=g;}for(const {a,g} of bounds)M[a][a]+=g;
 const chol=Array.from({length:count},()=>Array(count).fill(0));for(let i=0;i<count;i++)for(let j=0;j<=i;j++){let v=M[i][j];for(let k=0;k<j;k++)v-=chol[i][k]*chol[j][k];chol[i][j]=i===j?Math.sqrt(v):v/chol[j][j];}
 return {p,n,dx,C,edges,bounds,wet,head,element,wellStart,count,chol,h:h(p.velocity),D,Wo};}
function solve(g,b){const y=[],x=Array(g.count);for(let i=0;i<g.count;i++){let v=b[i];for(let j=0;j<i;j++)v-=g.chol[i][j]*y[j];y[i]=v/g.chol[i][i];}for(let i=g.count-1;i>=0;i--){let v=y[i];for(let j=i+1;j<g.count;j++)v-=g.chol[j][i]*x[j];x[i]=v/g.chol[i][i];}return x;}
function simulate(input={},n=N){const g=setup(input,n),p=g.p,rows=[];let x=Array(g.count).fill(p.start);const target=t=>t<2?p.start:p.profile==='ramp'?p.start+(p.end-p.start)*Math.min(1,(t-2)/20):p.end;
 const lump=R13.simulate({ambient:p.ambient,start:p.start,end:p.end,depth:p.depth,h:g.h,k:p.k,ptContact:p.contact,tcContact:p.contact,exc:p.exc,openPt:p.open,openTc:p.open,profile:p.profile});
 for(let step=0;step<=duration/dt;step++){const t=step*dt,process=target(t),prev=x;const power=p.kind==='pt'&&!p.open?p.exc*p.exc*R11.R(x[g.element])/1e6:0;
  if(step){const b=x.map((v,i)=>v*g.C[i]/dt);for(const {a,g:conduct,kind} of g.bounds)b[a]+=conduct*(kind==='process'?process:p.ambient);b[g.element]+=power;x=solve(g,b);}
  const qProcess=g.bounds.filter(b=>b.kind==='process').reduce((s,b)=>s+b.g*(process-x[b.a]),0),qAmbient=g.bounds.filter(b=>b.kind==='ambient').reduce((s,b)=>s+b.g*(x[b.a]-p.ambient),0),stored=step?x.reduce((s,v,i)=>s+g.C[i]*(v-prev[i])/dt,0):null;
  const valid=!p.open&&(p.kind!=='pt'||p.exc>0),element=x[g.element],head=x[g.head],signal=valid?(p.kind==='pt'?R11.R(element):R11.emf(element)-R11.emf(head)):null,read=valid?(p.kind==='pt'?R11.T(signal):R11.inv(signal+R11.emf(head))):null;
  rows.push({t,process,element,head,read,signal,sheath:x.slice(0,n),well:p.well?x.slice(g.wellStart):null,axial:Array.from({length:n-1},(_,i)=>g.edges.find(e=>e.a===i&&e.b===i+1).g*(x[i]-x[i+1])),qProcess,qAmbient,power,energyResidual:step?stored-qProcess+qAmbient-power:null,lump:lump.rows[step][p.kind].read,error:read===null?null:read-process});
 }return {g,rows};}
function stats(s){const p=s.g.p,span=p.end-p.start,first=f=>!span?null:s.rows.find(r=>r.t>=2&&r.read!==null&&(r.read-p.start)/span>=f)?.t??null;const t63=first(.632),t90=first(.9);return {t63:t63===null?null:t63-2,t90:t90===null?null:t90-2,finalError:s.rows.at(-1).error};}
const api={defaults,N,L,dt,duration,h,setup,simulate,stats};if(node)module.exports=api;else root.SEN14R14=api;})(globalThis);
