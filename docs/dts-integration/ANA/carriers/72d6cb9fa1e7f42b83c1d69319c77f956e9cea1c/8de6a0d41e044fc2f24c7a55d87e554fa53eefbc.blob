'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=x=>{assert.ok(x);checks++};
const rows=[{id:'A',lo:1,hi:4},{id:'B',lo:2,hi:5}],c=M.consensus(rows);
const badRows=[null,undefined,{},'AB',[null],[undefined],Array(2),[1],[{}],[{id:'D',lo:0,hi:1}],[{id:'A',lo:NaN,hi:1}],[{id:'A',lo:0,hi:Infinity}],[{id:'A',lo:2,hi:1}],[rows[0],rows[0]],[...rows,...rows]];
const badDecisions=[null,undefined,{},1,'fused',{...c,ids:null},{...c,ids:'A,B'},{...c,ids:Array(2)},{...c,ids:['A','A']},{...c,ids:['A','D']},{...c,ids:[['A'],['B']]},{...c,ids:['A','B','C','D']},{...c,ids:['B','A']},{...c,lo:NaN},{...c,hi:Infinity},{...c,kind:'no-quorum'},{...c,lo:0}];
for(const [r,d] of [...badRows.map(r=>[r,c]),...badDecisions.map(d=>[rows,d])]){const p=M.majorityProof(r,d);ok(p.status==='invalid');ok(Object.isFrozen(p));ok(Object.isFrozen(p.groups)&&Object.isFrozen(p.winningGroups));}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){const r=[a,b,c].map((v,i)=>({id:'ABC'[i],lo:v,hi:v+2}));ok(M.majorityProof(r,M.consensus(r)).status==='verified');}
console.log(JSON.stringify({checks,negativeCases:badRows.length+badDecisions.length}));
