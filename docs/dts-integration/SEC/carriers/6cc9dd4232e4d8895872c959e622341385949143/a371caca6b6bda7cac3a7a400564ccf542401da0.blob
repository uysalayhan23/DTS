'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const R=require('../dist/security-academy-reed-cutaway.js');
test('ideal normally open reed example distinguishes field and continuity',()=>{
 assert.equal(R.observe(0).closed,false);assert.equal(R.observe(0).field,false);
 assert.equal(R.observe(1).closed,true);assert.equal(R.observe(1).field,true);
 assert.equal(R.observe(2).closed,null);assert.equal(R.observe(2).field,null);assert.equal(R.observe(2).valid,false);
});
test('diagram represents valid contacts and suppresses unknown contact geometry',()=>{
 for(let i=0;i<3;i++){
  const svg=R.drawing(i);assert.ok(svg.includes(R.observe(i).continuity));
  for(const label of ['Cam kapsül','Mıknatıs','Ferromanyetik yapraklar','Elektriksel uçlar'])assert.ok(svg.includes(label));
  assert.equal(svg.includes('Gözlem okunamıyor'),i===2);
  assert.equal(svg.includes('M392 130Q340 66 290 130'),i===1);
  assert.equal(svg.includes('M110 164H172L230'),i!==2);
 }
});
test('only magnetic contact lesson is targeted and invalid inputs are rejected',()=>{
 assert.equal(R.id,'SEC-2-02');
 for(const i of [-1,3,NaN,'1',1.5])assert.throws(()=>R.observe(i),RangeError);
});

test('prediction assessment covers all ideal bench observations and rejects invalid answers',()=>{
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const r=R.assess(i,j);
  assert.equal(r.correct,i===j);assert.equal(r.continuity,R.observe(i).continuity);
  assert.ok(r.explanation.length>0);
 }
 assert.ok(R.assess(2,2).explanation.includes('yorumlanamaz'));
 for(const args of [[0,-1],[0,3],[0,'1'],[0,NaN],[3,0]])assert.throws(()=>R.assess(...args),RangeError);
});
