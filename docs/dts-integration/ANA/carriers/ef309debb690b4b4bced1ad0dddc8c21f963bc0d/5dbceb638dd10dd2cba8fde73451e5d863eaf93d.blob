'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=x=>{assert.ok(x);checks++};
const rows=[{id:'A',lo:1,hi:4},{id:'B',lo:2,hi:5}],c=M.consensus(rows);
for(const r of [null,undefined,{},[null],Array(2),[rows[0],rows[0]],[{id:'D',lo:0,hi:2}], [{id:'A',lo:NaN,hi:1}]])ok(M.consensusBoundProof(r,c,.5).status==='invalid');
for(const d of [null,undefined,{}, {...c,ids:null},{...c,ids:['A','A']},{...c,ids:['B','A']},{...c,lo:0},{...c,kind:'no-quorum'},{kind:'no-quorum',ids:[],lo:null,hi:null}])ok(M.consensusBoundProof(rows,d,.5).status==='invalid');
for(const b of [null,undefined,NaN,Infinity,-1,'0'])ok(M.consensusBoundProof(rows,c,b).status==='invalid');
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){const r=[a,b,c].map((v,i)=>({id:'ABC'[i],lo:v,hi:v+2}));const d=M.consensus(r),p=M.consensusBoundProof(r,d,.5);ok(p.status===(d.kind==='fused'?'verified':'not-applicable'));if(d.kind==='fused'){ok(p.lo===d.lo-.5&&p.hi===d.hi+.5);ok(p.total===(d.hi-d.lo)/2+.5);}}
for(const scenario of ['normal','outlier','split','loss','late','coarse','common','reset','drift','ai-low','ai-high','ref-c-loss','c-asym-bound']){const x=M.simulate({scenario,auditReferenceBudget:true,auditMajority:true});for(const d of x.decisions)ok(d.consensusBoundProof.status===(d.kind==='fused'?'verified':'not-applicable'));}
console.log(JSON.stringify({checks,negativeCases:23}));
