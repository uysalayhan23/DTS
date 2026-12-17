'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {observe,drawing,ids}=require('../dist/security-academy-optical-cutaway.js');
test('optical cutaway distinguishes low scattering, increased scattering and invalid observation',()=>{
 assert.equal(observe(0).valid,true);assert.equal(observe(1).valid,true);assert.equal(observe(2).valid,false);
 for(let i=0;i<3;i++){
  const svg=drawing(i);assert.ok(svg.includes(observe(i).signal));
  assert.equal(svg.includes('M188 184 H368'),i!==2);
  assert.equal(svg.includes('M239 184 L280 275'),i===1);
  assert.equal(svg.includes('class="sec-opt-particle"'),i!==0);
 }
});
test('all five functional parts are labelled and animation can pause',()=>{
 for(let i=0;i<3;i++){
  const svg=drawing(i,true);assert.ok(svg.includes('sec-opt-paused'));
  for(const t of ['IR LED','Işık labirenti','Optik algılama odası','Fotodiyot','Elektronik devre'])assert.ok(svg.includes(t));
 }
});
test('only the two existing optical smoke detector lessons use the cutaway; invalid data is rejected',()=>{
 assert.equal(ids.join(','),'SEC-3-02,SEC-4-03');
 for(const i of [-1,3,'1',NaN])assert.throws(()=>observe(i),RangeError);
});

test('reference comparison is ordinal, independent of order and fails closed for invalid observation',()=>{
 const {compare}=require('../dist/security-academy-optical-cutaway.js');
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const r=compare(a,b),rev=compare(b,a);
  assert.equal(r.valid,a!==2&&b!==2);
  if(!r.valid){assert.equal(r.change,null);assert.ok(r.summary.includes('geçersiz'));assert.equal(rev.change,null);}
  else{assert.equal(r.change,b-a);assert.equal(r.change===0?0:r.change,rev.change===0?0:-rev.change);assert.ok(r.summary.length>0);}
 }
 for(const pair of [[-1,0],[0,3],['1',0],[0,NaN]])assert.throws(()=>compare(...pair),RangeError);
});


test('optical receiver evidence and drawn scattering share one observation; unknown is not low',()=>{
 const {evidence}=require('../dist/security-academy-optical-cutaway.js');
 for(let i=0;i<3;i++)for(const paused of [false,true]){
  const e=evidence(i),svg=drawing(i,paused);
  assert.equal(e.valid,observe(i).valid);
  assert.equal(e.source,i===2?'Işık üretmiyor':'Işık üretiyor');
  assert.equal(e.receiver,i===2?'Bilinmiyor':observe(i).signal);
  assert.ok(svg.includes('data-opt-receiver="'+['low','increased','unknown'][i]+'"'));
  const rays=[...svg.matchAll(/data-opt-scatter="1" d="M(\d+) (\d+) L280 275"/g)];
  assert.equal(rays.length,i===1?3:0);
  for(const r of rays)assert.ok(svg.includes('cx="'+r[1]+'" cy="'+r[2]+'"'));
  assert.equal(svg.includes('fill="#fff">?</text>'),i===2);
 }
 for(const i of [-1,3,NaN,'1'])assert.throws(()=>evidence(i),RangeError);
});


test('illustrative scattering origins stay fixed while unrelated particles drift',()=>{
 const svg=drawing(1);
 const fixed=[...svg.matchAll(/class="sec-opt-particle" style="animation:none;[^"]*"><circle cx="(\d+)" cy="(\d+)"/g)].map(m=>m[1]+','+m[2]);
 assert.equal(fixed.join(';'),'239,184;309,184;326,184');
 assert.equal((svg.match(/class="sec-opt-particle"/g)||[]).length,10);
 assert.equal((drawing(2).match(/data-opt-scatter="1"/g)||[]).length,0);
});
