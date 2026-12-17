'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=x=>{assert.ok(x);checks++};
const bad=[null,undefined,{},'ABC',Array(2),[null],[1],[{}],[{id:'D',lo:0,hi:1}],[{id:'A',lo:0,hi:Infinity}],[{id:'A',lo:NaN,hi:1}],[{id:'A',lo:2,hi:1}],Array(4).fill({id:'A',lo:0,hi:1}),Array(2).fill({id:'A',lo:0,hi:1})];
for(const r of bad){const d=M.consensus(r);ok(d.kind==='invalid-evidence'&&d.ids.length===0&&d.lo===null&&d.hi===null);ok(M.majorityProof(r,d).status==='invalid');ok(M.consensusBoundProof(r,d,0).status==='invalid');}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){const r=[a,b,c].map((v,i)=>({id:'ABC'[i],lo:v,hi:v+2}));for(const x of [r,[],r.slice(0,1),r.slice(0,2)]){const d=M.consensus(x);ok(M.majorityProof(x,d).status==='verified');ok(M.consensusBoundProof(x,d,.5).status===(d.kind==='fused'?'verified':'not-applicable'));}}
console.log(JSON.stringify({checks,negativeCases:bad.length}));
