'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults,auditMajority:true,auditReferenceBudget:true},H=Number.MAX_VALUE;
const rows=(lo,hi)=>['A','B','C'].map(id=>({id,lo,hi,quality:'eligible',epoch:0,version:1,packetIds:[1]}));
const step=(r,c,plc=0,plcU=1)=>M.step(r,M.initial(),c,plc,plcU,p).record;
let r=step(rows(H,H),0,H);ok(r.kind==='fused');ok(r.value===H);ok(r.total===0);ok(r.residual===0);ok(r.consensusBoundProof.status==='verified');
r=step(rows(-H,H),0,0);ok(r.kind==='fused');ok(r.value===0);ok(r.independent===H);ok(r.total===H);ok(r.consensusBoundProof.status==='verified');ok(r.consensusBoundProof.total===r.total);
for(const common of [NaN,Infinity,-1,null,'1',H]){r=step(rows(H,H),common);ok(r.kind==='invalid-evidence',String(common));ok(r.ids.length===0);ok(['value','independent','total','lo','hi','u','residual'].every(k=>r[k]===null));ok(r.flag==='unavailable');ok(r.events.length===0);ok(r.consensusBoundProof.status==='invalid');ok(r.nextState.every(s=>s.bad===0&&s.good===0));}
r=step(rows(H,H),0,-H);ok(r.kind==='fused');ok(r.residual===null);ok(r.flag==='unavailable');
for(const u of [-1,NaN,Infinity]){r=step(rows(1,2),.5,1,u);ok(r.kind==='fused');ok(r.u===null);ok(r.flag==='unavailable');}
r=step(rows(-H,H),0,0,H);ok(r.u===null);ok(r.flag==='unavailable');
const q={plcStandard:1,bound:0,bt:2,u:Math.hypot(1,p.maxSlope*2/Math.sqrt(3))};ok(M.plcBudgetProof([q],p).status==='verified');
for(const bad of [null,{}, {...p,maxSlope:-1},{...p,maxSlope:NaN},{...p,maxSlope:Infinity}]){const b=M.plcBudgetProof([q],bad);ok(b.status==='invalid');ok(b.plcStandard===null);}
const b=M.plcBudgetProof([q],{...p,maxSlope:H});ok(b.status==='invalid');ok(b.records[0].alignmentStandard===null);ok(b.records[0].reconstructed===null);ok(b.plcStandard===null);
ok(M.plcBudgetProof(null,p).status==='invalid');ok(M.plcBudgetProof([q],null,true).status==='quality-block');
console.log(JSON.stringify({checks}));
