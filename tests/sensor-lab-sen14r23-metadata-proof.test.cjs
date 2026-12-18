'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R19=require('../dist/sensor-lab-sen14r19-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++};
const p={...M.defaults},d={ids:[1],value:2,kind:'exact',target:3,decision:5,bt:.2,bound:0,u:1,epoch:0,version:1},q={id:1,value:2,arrival:4,epoch:0,status:{reason:null,version:1,stamp:3,bt:.2}},map=new Map([[1,q]]);
const badMatch=r=>{ok(r.status==='invalid'&&r.reason==='source-metadata',JSON.stringify(r));ok(r.kind===null&&r.value===null&&r.bound===null&&r.bt===null&&r.weights.length===0);ok(Object.isFrozen(r)&&Object.isFrozen(r.weights));};
const badBudget=r=>{ok(r.status==='invalid'&&r.reason==='source-metadata',JSON.stringify(r));ok(['interpolation','clock','reference','total'].every(k=>r[k]===null));ok(Object.isFrozen(r));};
const cases=[{...d,qualityBlock:{reason:'ai',t:4}},{...d,qualityBlock:{reason:'reference',t:4}},{...d,boundAssumptionValid:true,asymmetryViolationIds:[1]},{...d,boundAssumptionValid:true},{...d,boundAssumptionValid:false,asymmetryViolationIds:[]},{...d,boundAssumptionValid:false,asymmetryViolationIds:[1,1]},{...d,boundAssumptionValid:null,asymmetryViolationIds:[]},{...d,asymmetryViolationIds:[]},{kind:'quality',value:null,ids:[],bound:null,target:3,decision:5,bt:null,u:null,qualityBlock:{reason:'ai',t:6}}];
const original=R19.match;let calls=0;
try{R19.match=(...args)=>{calls++;return original(...args)};
for(const x of cases){badMatch(M.matchProof(x,map,p,5));badBudget(M.referenceBudgetProof(x,p,map,5));for(const flags of [{},{auditMatch:true},{auditReferenceBudget:true},{auditMatch:true,auditReferenceBudget:true,auditPacketContext:true}]){const r=M.qualify(x,'A',{...p,...flags},map,5);ok(r.quality==='invalid-evidence'&&r.value===null&&r.independent===null);if(flags.auditMatch)badMatch(r.matchProof);if(flags.auditReferenceBudget)badBudget(r.referenceBudgetProof);}}
ok(calls===0,'invalid metadata must not replay');
const good=M.qualify({...d,boundAssumptionValid:true,asymmetryViolationIds:[]},'A',{...p,auditMatch:true,auditReferenceBudget:true},map,5);ok(good.matchProof.status==='verified'&&good.referenceBudgetProof.status==='verified');ok(calls===1,'valid replay reused');
const blocked={kind:'quality',value:null,ids:[],bound:null,target:3,decision:5,bt:null,u:null,qualityBlock:{reason:'ai',t:4}};
ok(M.matchProof(blocked,map,p,5).status==='not-applicable');ok(M.referenceBudgetProof(blocked,p,map,5).status==='not-applicable');ok(M.qualify(blocked,'A',p,map,5).quality==='quality');
ok(M.referenceBudgetProof({...d,boundAssumptionValid:false},p,map,5).status==='not-applicable');ok(M.referenceBudgetProof({...d,boundAssumptionValid:false,asymmetryViolationIds:[9]},p,map,5).status==='not-applicable');
}finally{R19.match=original;}
console.log(JSON.stringify({checks,cases:cases.length,replayCalls:calls}));
