/* VISUAL09-D: ideal balanced RMS power meter; reads existing parallel solver only.
   No physical metering, real switching, tariff or safety certification. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabPower=api})(typeof window==='object'?window:globalThis,function(){'use strict';
const branches=Object.freeze(['A','B','load']),phases=Object.freeze(['a','b','c','total']),keys=['eA','eB','bus','iA','iB','iLoad'];
const requireValid=(ok,m)=>{if(!ok)throw Error(m)},finite=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite),clean=x=>Math.abs(x)<1e-9?0:x;
const mag=v=>Math.hypot(...v),rotate=(v,d)=>{const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180);return [v[0]*c-v[1]*s,v[0]*s+v[1]*c]};
function result(p,q){requireValid(Number.isFinite(p)&&Number.isFinite(q),'Geçersiz kompleks güç');p=clean(p);q=clean(q);const s=Math.hypot(p,q);requireValid(Number.isFinite(s),'Geçersiz görünür güç');return {p,q,s,pf:s===0?null:clean(p/s),angle:s===0?null:Math.atan2(q,p)*180/Math.PI,direction:p>0?'positive':p<0?'negative':'zero'};}
function complexPower(v,i){requireValid(finite(v)&&finite(i),'Geçerli RMS fazörleri gerekir');return result(v[0]*i[0]+v[1]*i[1],v[1]*i[0]-v[0]*i[1]);}
function at(v,i,phase,reverse=false){requireValid(phases.includes(phase)&&typeof reverse==='boolean','Geçersiz faz veya yön');const sign=reverse?-1:1;if(phase==='total'){const powers=phases.slice(0,3).map(ph=>at(v,i,ph,reverse));return result(powers.reduce((s,x)=>s+x.p,0),powers.reduce((s,x)=>s+x.q,0));}const d=-120*phases.indexOf(phase);return complexPower(rotate(v,d),rotate(i,d).map(x=>x*sign));}
const add=(a,b)=>result(a.p+b.p,a.q+b.q),sub=(a,b)=>result(a.p-b.p,a.q-b.q),close=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));
function balance(s){const p=s.phasors, busA=at(p.bus,p.iA,'total'),busB=at(p.bus,p.iB,'total'),load=at(p.bus,p.iLoad,'total'),internalA=at(p.eA,p.iA,'total'),internalB=at(p.eB,p.iB,'total');const zA=s.impedanceA,zB=s.impedanceB,lossA=result(3*mag(p.iA)**2*zA[0],3*mag(p.iA)**2*zA[1]),lossB=result(3*mag(p.iB)**2*zB[0],3*mag(p.iB)**2*zB[1]),loss=add(lossA,lossB),busResidual=sub(add(busA,busB),load),sourceResidual=sub(sub(add(internalA,internalB),load),loss);return {busA,busB,load,internalA,internalB,lossA,lossB,loss,busResidual,sourceResidual,kcl:Math.hypot(p.iA[0]+p.iB[0]-p.iLoad[0],p.iA[1]+p.iB[1]-p.iLoad[1])};}
function validated(s){if(!s||typeof s.closeEligible!=='boolean'||!keys.every(k=>finite(s.phasors?.[k]))||!finite(s.impedanceA)||!finite(s.impedanceB)||[...s.impedanceA,...s.impedanceB].some(x=>x<0))return null;try{const copy={eligible:s.closeEligible,phasors:Object.fromEntries(keys.map(k=>[k,s.phasors[k].slice()])),impedanceA:s.impedanceA.slice(),impedanceB:s.impedanceB.slice()},b=balance(copy),scale=Math.max(1,b.internalA.s,b.internalB.s,b.load.s,b.loss.s),iScale=Math.max(1,mag(copy.phasors.iA),mag(copy.phasors.iB),mag(copy.phasors.iLoad));if(!close(b.load.p,s.loadP)||!close(b.load.q,s.loadQ)||!close(b.loss.p,s.lossW)||b.busResidual.s>1e-7*scale||b.sourceResidual.s>1e-7*scale||b.kcl>1e-7*iScale)return null;return copy;}catch{return null;}}
const empty=()=>({seconds:0,kWh:0,kvarh:0,kVAh:0,forwardKWh:0,reverseKWh:0}),energySet=()=>Object.fromEntries(branches.map(k=>[k,empty()]));
class Analyzer{
 #solution=null;#on=false;#energy=energySet();
 get energized(){return this.#on}get eligible(){return this.#solution?.eligible===true}get available(){return this.#solution!==null}
 update(s){this.#on=false;this.#solution=validated(s);}
 sync(on){this.#on=on===true&&this.eligible;return this.#on;}
 read(branch,phase='total',reverse=false){requireValid(branches.includes(branch)&&phases.includes(phase)&&typeof reverse==='boolean','Geçersiz ölçüm seçimi');if(!this.#on)return null;const p=this.#solution.phasors;return at(p.bus,p[{A:'iA',B:'iB',load:'iLoad'}[branch]],phase,reverse);}
 balance(){return this.#on?balance(this.#solution):null;}
 energy(branch){requireValid(branches.includes(branch),'Geçersiz sayaç');return {...this.#energy[branch]};}
 advance(seconds){requireValid(Number.isSafeInteger(seconds)&&seconds>0&&seconds<=3600,'Sanal adım 1–3600 tam saniye olmalı');if(!this.#on)return false;requireValid(this.#energy.A.seconds+seconds<=1e9,'Oturum sanal zaman sınırı');const next={};for(const k of branches){const e=this.#energy[k],p=this.read(k,'total'),h=seconds/3600000;next[k]={seconds:e.seconds+seconds,kWh:e.kWh+p.p*h,kvarh:e.kvarh+p.q*h,kVAh:e.kVAh+p.s*h,forwardKWh:e.forwardKWh+Math.max(0,p.p)*h,reverseKWh:e.reverseKWh+Math.max(0,-p.p)*h};requireValid(Object.values(next[k]).every(Number.isFinite),'Enerji sayaç sınırı');}this.#energy=next;return true;}
 reset(){if(this.#on)return false;this.#energy=energySet();return true;}
}
return Object.freeze({Analyzer,complexPower,branches,phases});});
