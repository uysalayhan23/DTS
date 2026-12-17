'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('../dist/security-academy-acoustic-cutaway.js');
test('synthetic acoustic and vibration observations remain independent',()=>{
 for(const t of [0,.5,1,1.5,2,3,6]){
  assert.equal(A.observe(0,t).b,0);assert.equal(A.observe(1,t).a,0);
  assert.equal(A.observe(0,t).a,A.observe(2,t).a);
  assert.equal(A.observe(1,t).b,A.observe(2,t).b);
  assert.equal(A.observe(3,t).a,0);assert.equal(A.observe(3,t).b,0);
  assert.equal(A.observe(4,t).a,null);assert.equal(A.observe(4,t).b,A.observe(2,t).b);
  assert.equal(A.observe(5,t).b,null);assert.equal(A.observe(5,t).a,A.observe(2,t).a);
 }
 assert.ok(A.observe(0,.5).a!==0&&A.observe(1,.5).b!==0);
});
test('unknown measurement is not plotted or depicted as a valid sensor response',()=>{
 for(let i=0;i<6;i++){
  const g=A.graph(i,1),s=A.drawing(i,1);
  assert.equal(g.includes('data-av-a="1"'),i!==4);
  assert.equal(g.includes('data-av-b="1"'),i!==5);
  assert.equal(s.includes('data-acoustic-diaphragm="1"'),i!==4);
  assert.equal(s.includes('data-piezo="1"'),i!==5);
  for(const label of ['Ses basıncı','Mikrofon','Piezo eleman','Temsili taşıyıcı yüzey'])assert.ok(s.includes(label));
 }
});
test('lesson identity and invalid inputs',()=>{
 assert.equal(A.id,'SEC-2-04');assert.equal(A.modes.length,6);
 for(const args of [[-1,0],[6,0],[0,-1],[0,7],[0,'2'],[0,NaN]])assert.throws(()=>A.observe(...args),RangeError);
});

test('marked interval computes independent discrete RMS and preserves unknown readings',()=>{
 for(let i=0;i<6;i++)for(const [a,b] of [[0,6],[.35,2.7],[2.7,.35],[.05,.1],[6,6]]){
  const r=A.interval(i,a,b);assert.equal(r.start,Math.min(a,b));assert.equal(r.end,Math.max(a,b));
  assert.equal(r.samples,a===b?0:121);
  for(const [key,out,valid] of [['a','rmsA','validA'],['b','rmsB','validB']]){
   if(a===b||!A.modes[i][valid]){assert.equal(r[out],null);continue;}
   const vals=Array.from({length:121},(_,j)=>A.observe(i,r.start+r.span*j/120)[key]);
   const expected=Math.sqrt(vals.reduce((n,v)=>n+v*v,0)/121);
   assert.ok(Math.abs(r[out]-expected)<1e-12);
  }
  const g=A.graph(i,1,a,b);
  assert.ok(g.includes('data-av-mark-first="1"')&&g.includes('data-av-mark-second="1"'));
  assert.equal(g.includes('data-av-interval="1"'),a!==b);
  assert.equal(g.includes('data-av-a="1"'),i!==4);assert.equal(g.includes('data-av-b="1"'),i!==5);
 }
 assert.ok(A.interval(2,0,6).rmsA>0);assert.equal(A.interval(0,0,6).rmsB,0);
 for(const args of [[0,-1,2],[0,1,7],[0,NaN,2],[6,1,2]])assert.throws(()=>A.interval(...args),RangeError);
});
