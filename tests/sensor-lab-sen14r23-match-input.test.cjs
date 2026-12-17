'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=x=>{assert.ok(x);checks++};
const p=M.params({}),d={ids:[1],value:2,kind:'exact',target:3,decision:5,bt:.2,bound:.1,epoch:0,version:1},q={id:1,value:2,arrival:4,epoch:0,status:{reason:null,version:1,stamp:3,bt:.2}},m=new Map([[1,q]]);
for(const x of [{...d,ids:Array(1)},{...d,ids:[1,2,3]},{...d,ids:[0]},{...d,ids:[1,1]},{...d,ids:['1']},{...d,bt:NaN},{...d,bt:-1},{...d,bound:NaN},{...d,bound:-1}])ok(M.matchProof(x,m,p,5).reason==='record');
for(const t of [NaN,null,'5',-Infinity])ok(M.matchProof(d,m,p,t).reason==='record');
for(const x of [null,undefined,1,'x'])ok(M.matchProof(d,m,x,5).reason==='parameters');
ok(M.matchProof(d,null,p,5).reason==='context');ok(M.matchProof(d,m,p,2).reason==='record');
for(const scenario of ['normal','outlier','split','loss','late','coarse','common','reset','drift','ai-low','ai-high','ref-c-loss','c-asym-bound']){const r=M.simulate({scenario,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true,auditMajority:true});for(const z of r.decisions)for(const x of z.sources)if(x.quality==='eligible')ok(x.matchProof.status==='verified');}
console.log(JSON.stringify({checks,negativeCases:19}));
