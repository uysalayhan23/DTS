/* VISUAL16-B: isolate all torque balance crossings of the existing RMS model.
   The denominator polynomial is used only to partition the root search; all
   reported torque, current, residual and trajectory values use DTSDynamicMotor. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./tutorial-labs-dynamic-motor-model.js'));else root.DTSLabVisual16Operating=factory(root.DTSDynamicMotor);})(typeof window==='object'?window:globalThis,function(M){'use strict';
const z=(re,im)=>({re,im}),add=(a,b)=>z(a.re+b.re,a.im+b.im),mul=(a,b)=>z(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re),norm2=a=>a.re*a.re+a.im*a.im;
function quadratic(a,b,c){if(a===0)return b===0?[]:[-c/b];const d=b*b-4*a*c;if(d<0)return [];const q=-.5*(b+(b<0?-1:1)*Math.sqrt(d));return q===0?[-b/(2*a)]:[q/a,c/q];}
function analyze(c){const ws=M.synchronous(c),v=M.solve(c,0,true);if(c.voltage===0)return {available:false,ws,points:[],roots:[],regions:[],canStart:false,startMargin:-c.load,startTorque:0,peak:null};
 const A=add(z(1,0),mul(z(c.R1,v.X1),z(1/c.Rc,-1/v.Xm))),u=mul(A,z(c.R2,0)),h=add(mul(A,z(0,v.X2)),z(c.R1,v.X1));const d0=norm2(u),d1=2*(u.re*h.re+u.im*h.im),d2=norm2(h),K=3*v.voltage*v.voltage*c.R2/ws;
 const b=c.B*ws,L=c.load+b,p=[-L*d0,K-L*d1+b*d0,-L*d2+b*d1,b*d2]; // F(s)D(s), D(s)>0
 const at=s=>M.solve(c,ws*(1-s),true),f=s=>at(s).netTorque,peakSlip=Math.min(1,Math.sqrt(d0/d2));const pv=at(peakSlip),tol=1e-9*Math.max(1,pv.torque,c.load+b);const cuts=[0,...quadratic(3*p[3],2*p[2],p[1]).filter(x=>Number.isFinite(x)&&x>0&&x<1).sort((a,b)=>a-b),1];
 const raw=[];const put=s=>{if(!raw.some(x=>Math.abs(x-s)<1e-10))raw.push(s)};for(const s of cuts)if(Math.abs(f(s))<=tol)put(s);
 for(let i=1;i<cuts.length;i++){let lo=cuts[i-1],hi=cuts[i],fl=f(lo),fh=f(hi);if(Math.abs(fl)<=tol||Math.abs(fh)<=tol||Math.sign(fl)===Math.sign(fh))continue;for(let j=0;j<64;j++){let mid=(lo+hi)/2,fm=f(mid);if(Math.sign(fm)===Math.sign(fl)){lo=mid;fl=fm}else hi=mid;}put((lo+hi)/2);}
 raw.sort((a,b)=>a-b);const roots=raw.map((s,i)=>{let kind='boundary';if(s>1e-10&&s<1-1e-10){const left=f(((raw[i-1]??0)+s)/2),right=f((s+(raw[i+1]??1))/2);kind=left<0&&right>0?'stable':left>0&&right<0?'unstable':'tangent';}const r=at(s);return {slip:s,rpm:r.rpm,torque:r.torque,opposing:r.loadTorque+r.frictionTorque,residual:r.netTorque,kind};});const stops=[0,...raw.filter(s=>s>1e-10&&s<1-1e-10),1];const regions=stops.slice(1).map((to,i)=>{const from=stops[i],net=f((from+to)/2);return {from,to,direction:Math.abs(net)<=tol?0:net>0?-1:1};});
 const ss=[...Array.from({length:201},(_,i)=>i/200),peakSlip,...raw].sort((a,b)=>a-b);const points=ss.map(s=>{const r=at(s);return {slip:s,torque:r.torque,opposing:r.loadTorque+r.frictionTorque,net:r.netTorque}});
 return {available:true,ws,points,roots,regions,startTorque:v.torque,startMargin:v.netTorque,canStart:v.netTorque>Math.max(tol,c.J*1e-7),peak:{slip:peakSlip,rpm:pv.rpm,torque:pv.torque},tolerance:tol};}
function initial(c,s){const ws=M.synchronous(c);if(!Number.isFinite(s)||s<0||s>1)throw Error('Başlangıç kayması %0–100 olmalı');return {omega:ws*(1-s),time:0};}
function advance(c,state,on,dt){return M.step(c,state,on,dt);}
return Object.freeze({analyze,initial,advance});});
