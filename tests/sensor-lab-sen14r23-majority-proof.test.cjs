'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=x=>{assert.ok(x);checks++};
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){const rows=[a,b,c].map((v,i)=>({id:'ABC'[i],lo:v,hi:v+2}));const d=M.consensus(rows),p=M.majorityProof(rows,d);ok(p.status==='verified');ok(p.groups.length===4);ok(Object.isFrozen(p.groups)&&p.groups.every(g=>Object.isFrozen(g)&&Object.isFrozen(g.ids)));ok(M.majorityProof(rows,{...d,kind:'bogus'}).status==='invalid');}
for(const scenario of ['normal','outlier','split','loss','late','coarse','common','reset','drift','ai-low','ai-high','ref-c-loss','c-asym-bound']){const a=M.simulate({scenario,auditMajority:true}),b=M.simulate({scenario});for(let i=0;i<a.decisions.length;i++){const {majorityProof:p,...d}=a.decisions[i];ok(p.status==='verified');ok(JSON.stringify(d)===JSON.stringify(b.decisions[i]));}}
console.log(JSON.stringify({checks}));
