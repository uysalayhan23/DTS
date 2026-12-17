'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=x=>{assert.ok(x);checks++};
const d={ids:[1],decision:5,bt:.2,epoch:0,version:1},q={id:1,arrival:4,epoch:0,status:{reason:null,version:1,stamp:3,bt:.1}},m=new Map([[1,q]]);
ok(M.packetProof(d,m,5)[0].verified);ok(M.packetProof(d,m)[0].verified);
for(const x of [{...d,decision:NaN},{...d,decision:-1},{...d,bt:NaN},{...d,bt:-1},{...d,version:0},{...d,epoch:-1},{...d,ids:[1,1]},{...d,ids:[0]},{...d,ids:Array(1)}]){const p=M.packetProof(x,m,5);ok(p.length>0&&p.every(z=>!z.verified&&z.reason==='record'&&z.arrival===null));}
for(const deadline of [NaN,null,'5',-Infinity])ok(M.packetProof(d,m,deadline)[0].reason==='record');
for(const store of [null,{},[],{get:()=>q}])ok(M.packetProof(d,store,5)[0].reason==='packet-store');
ok(M.packetProof(d,new Map([[1,{...q,id:2}]]),5)[0].reason==='packet');
ok(M.packetProof(d,new Map([[1,q],[2,null]]),5)[0].verified);
ok(M.packetProof(d,m,3)[0].reason==='arrival');
for(const scenario of ['normal','outlier','split','loss','late','coarse','common','reset','drift','ai-low','ai-high','ref-c-loss','c-asym-bound']){const r=M.simulate({scenario,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true,auditMajority:true});for(const z of r.decisions)for(const x of z.sources)if(x.quality==='eligible')ok(x.packetProof.every(y=>y.verified));}
console.log(JSON.stringify({checks,negativeCases:19}));
