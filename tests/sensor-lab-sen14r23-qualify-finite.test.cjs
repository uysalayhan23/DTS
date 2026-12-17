'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++};
const p={...M.defaults},d={kind:'exact',value:100,bound:0,ids:[1],target:8,decision:10,epoch:0,version:2,bt:2,u:1};
const q=M.qualify(d,'A',p);ok(q.value===100&&Number.isFinite(q.independent));ok(Number.isFinite(q.lo)&&Number.isFinite(q.hi));ok(q.quality==='eligible'||q.quality==='bound');
const bad=[
[d,{...p,maxSlope:Number.MAX_VALUE}],
[d,{...p,maxSlope:Number.MAX_VALUE/2,refBound:Number.MAX_VALUE}],
[{...d,value:Number.MAX_VALUE},{...p,maxSlope:0,refBound:Number.MAX_VALUE}],
[{...d,value:-Number.MAX_VALUE},{...p,maxSlope:0,refBound:Number.MAX_VALUE}],
[d,{...p,maxSlope:NaN}],[d,{...p,maxSlope:-1}],
[d,{...p,refBound:Infinity}],[d,{...p,refBound:-1}],
[d,{...p,maxSourceBound:NaN}],[d,{...p,maxSourceBound:-1}],
[d,{...p,maxSourceBound:Infinity}]
];
for(const [x,y] of bad){const r=M.qualify(x,'A',y);ok(r.quality==='invalid-evidence',JSON.stringify(r));ok(['value','bt','independent','lo','hi','lastArrival'].every(k=>r[k]===null));}
const bound=M.qualify(d,'A',{...p,maxSourceBound:0});ok(bound.quality==='bound'&&Number.isFinite(bound.independent));
const absent=M.qualify({...d,value:null},'A',p);ok(absent.value===null);
console.log(JSON.stringify({checks,cases:bad.length}));
