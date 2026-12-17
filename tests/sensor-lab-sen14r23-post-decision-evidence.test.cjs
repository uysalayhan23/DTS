'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const quality=(q,decision)=>({...q,decision,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,boundAssumptionValid:undefined,asymmetryViolationIds:undefined,qualityBlock:{reason:'reference',t:q.target}});
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty},base=M.simulate(cfg),d=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>8),target=d.target;
 const run=(patch)=>mutate(cfg,(r,n)=>n===0?edit(r,target,q=>[q,{...q,decision:q.decision+.1}]):n===1?edit(r,target,q=>[patch(quality(q,d.decision))]):edit(r,target,()=>[]));
 const valid=run(q=>q);eq(valid.decisions.find(q=>q.target===target)?.anchorClockSupport,['B']);
 for(const patch of [q=>({...q,value:undefined}),q=>({...q,bt:0}),q=>({...q,bound:0}),q=>({...q,u:0})])ok(!run(patch).decisions.some(q=>q.target===target));
 // Use a completed target with physical time remaining, deliberately remove later A decisions.
 const tail=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>12),late=tail.decision+.01;
 ok(late<M.duration);
 const make=(time)=>mutate(cfg,(r,n)=>n===0?{...r,decisions:r.decisions.filter(q=>q.target<=tail.target)}:n===1?edit(r,tail.target,q=>[quality(q,time)]):r);
 const end=make(late),last=end.decisions.at(-1),record=end.horizonRemainder.terminalReferences.records.find(q=>q.id==='B');
 eq(last.target,tail.target);eq(last.decision,tail.decision);eq(record.status,'not-yet-observed');eq(record.decision,null);eq(record.subsequent.status,'reference-block');eq(record.subsequent.decision,late);ok(Object.isFrozen(record.subsequent));ok(!last.ids.includes('B'));
 const beyond=make(M.duration+1),b=beyond.horizonRemainder.terminalReferences.records.find(q=>q.id==='B');ok(!b.subsequent);eq(b.status,'invalid-time');
}
console.log(JSON.stringify({checks}));