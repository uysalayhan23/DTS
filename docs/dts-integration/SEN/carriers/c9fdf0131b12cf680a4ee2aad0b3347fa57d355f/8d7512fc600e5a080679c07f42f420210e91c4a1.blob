'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++};
const p={...M.defaults,auditReferenceBudget:true};
const d={kind:'exact',value:100,bound:0,ids:[1],target:8,decision:10,epoch:0,version:2,bt:2,u:1};
const packets=new Map([[1,{id:1,arrival:8.1,value:100,epoch:0,drop:false,status:{reason:null,version:2,stamp:8,bt:2}}]]);
const good=M.referenceBudgetProof(d,p,packets,10);ok(good.status==='verified');ok(Number.isFinite(good.total));
const cases=[[null,'parameters'],[[], 'parameters'],[42,'parameters'],[{...p,maxSlope:NaN},'component'],[{...p,maxSlope:Infinity},'component'],[{...p,maxSlope:-1},'component'],[{...p,refBound:NaN},'component'],[{...p,refBound:Infinity},'component'],[{...p,refBound:-1},'component'],[{...p,maxSlope:Number.MAX_VALUE},'overflow'],[{...p,maxSlope:Number.MAX_VALUE/2,refBound:Number.MAX_VALUE},'overflow']];
for(const [x,reason] of cases){const q=M.referenceBudgetProof(d,x,packets,10);ok(q.status==='invalid',reason);ok(q.reason===reason,JSON.stringify(q));ok(['interpolation','clock','reference','total'].every(k=>q[k]===null));ok(Object.isFrozen(q));if(x&&typeof x==='object'&&!Array.isArray(x)){const r=M.qualify(d,'A',x,packets,10);ok(r.value===null);ok(r.quality==='invalid-evidence');}}
ok(M.referenceBudgetProof({...d,value:null},null,packets,10).status==='not-applicable');
ok(M.referenceBudgetProof({...d,boundAssumptionValid:false},null,packets,10).status==='not-applicable');
console.log(JSON.stringify({checks,cases:cases.length}));
