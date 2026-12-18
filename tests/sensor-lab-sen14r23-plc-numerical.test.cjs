'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults},relative=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=Math.max(Number.MIN_VALUE,1e-8*Math.max(Math.abs(a),Math.abs(b)));
for(const [b,alignment] of [[1e-200,0],[1e-200,2e-200],[1e-12,1],[0,1],[1e150,1e150],[1e308,1e307],[1e-310,1e-310],[0,0]]){
 const q={plcStandard:b,bound:alignment*Math.sqrt(3),bt:0,u:Math.hypot(b,alignment)},r=M.plcBudgetProof([q,q],p);ok(r.status==='verified',JSON.stringify({b,alignment,r}));ok(r.plcStandard===b);ok(r.records.every(x=>x.verified&&relative(x.reported,x.reconstructed)));
}
const extreme={plcStandard:1e307,bound:1.7e308,bt:1e307,u:Math.hypot(1e307,1.7e308/Math.sqrt(3)+(p.maxSlope/Math.sqrt(3))*1e307)};
ok(M.plcBudgetProof([extreme],p).status==='verified');
const tiny={plcStandard:1e-200,bound:0,bt:0,u:1e-200};for(const q of [{...tiny,u:0},{...tiny,plcStandard:0},{...tiny,plcStandard:2e-200}])ok(M.plcBudgetProof([q],p).status==='invalid');
ok(M.plcBudgetProof([tiny,{...tiny,plcStandard:2e-200,u:2e-200}],p).status==='invalid');
const original=R22.simulate;
function mutate(cfg,index,source,change){let i=0;try{R22.simulate=(p)=>{const r=original(p),n=i++;return n===source||source===-1?{...r,decisions:r.decisions.flatMap((d,k)=>k===index?change(d):[d])}:r;};return M.simulate(cfg);}finally{R22.simulate=original;}}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditMatch:true,auditPacketContext:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>=0);const d=base.decisions[i];
 for(const source of [0,1,2])for(const reverse of [false,true]){
 const r=mutate(cfg,i,source,q=>{const x={...q,plc:q.plc+1};return reverse?[x,q]:[q,x]});
 ok(r.decisions.length===base.decisions.length);ok(r.decisions.filter(x=>x.target===d.target).length===1);const x=r.decisions[i];ok(x.kind==='fused'&&JSON.stringify(x.ids)===JSON.stringify(['A','B','C'].filter((_,j)=>j!==source)),JSON.stringify(x.ids));ok(x.plc===d.plc&&relative(x.plcU,d.plcU));ok(x.sources[source].quality==='missing');if(auditUncertainty)ok(x.plcBudgetProof.records.every(v=>v.id!=='ABC'[source]));
 }
 const all=mutate(cfg,i,-1,q=>[q,{...q}]).decisions[i];ok(all.kind==='no-quorum'&&all.plc===null&&all.plcU===null&&all.u===null);ok(all.events.length===0);
 for(const b of [0,1e-200,1e-12,1e150]){const r=mutate(cfg,i,-1,q=>[{...q,plcStandard:b,u:Math.hypot(b,(q.bound+p.maxSlope*q.bt)/Math.sqrt(3))}]).decisions[i];ok(r.kind==='fused'&&relative(r.plcU,b),JSON.stringify({b,u:r.plcU}));if(auditUncertainty)ok(r.plcBudgetProof.status==='verified');}
 ok(base.runs.every(r=>r.decisions.every(q=>Object.prototype.hasOwnProperty.call(q,'plcStandard')===auditUncertainty)));
}
console.log(JSON.stringify({checks}));
