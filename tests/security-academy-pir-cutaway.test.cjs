'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const P=require('../dist/security-academy-pir-cutaway.js');
test('normalized differential response changes polarity; constant illumination has zero change',()=>{
 assert.ok(Math.abs(P.observe(0,0).signal-.5)<1e-12);
 assert.ok(Math.abs(P.observe(0,3).signal+.5)<1e-12);
 assert.ok(Math.abs(P.observe(0,1.5).difference-.5)<1e-12);
 assert.ok(Math.abs(P.observe(0,1.5).signal)<1e-12);
 assert.equal(P.observe(1,8).signal,0);
});
test('unavailable PIR measurement remains unknown with independent second channel',()=>{
 for(const mode of [0,1,2])for(const t of [0,1.5,3,4.5,6,9,12]){
  const a=P.observe(mode,t,false),b=P.observe(mode,t,true);
  assert.equal(a.signal,b.signal);assert.equal(a.difference,b.difference);assert.equal(a.second,false);assert.equal(b.second,true);
  if(mode===2){assert.equal(b.signal,null);assert.equal(b.a,null);assert.equal(b.b,null);assert.equal(b.valid,false);}
  else{assert.ok(Math.abs(b.difference-(b.a-b.b))<1e-12);assert.ok(Math.abs(b.signal)<=.5);}
 }
});
test('scope, visual labels, unavailable signal graph and invalid arguments',()=>{
 assert.equal(P.id,'SEC-2-03');
 for(let i=0;i<3;i++){
  assert.equal(P.graph(i,3).includes('data-pir-signal="1"'),i!==2);
  for(const name of ['Çevreden gelen IR','Fresnel optiği','Piroelektrik eleman çifti','Sinyal işleme devresi'])assert.ok(P.drawing(i,3).includes(name));
 }
 for(const args of [[-1,0],[3,0],[0,-1],[0,13],[0,'2'],[0,NaN],[0,0,1]])assert.throws(()=>P.observe(...args),RangeError);
});

test('quantity explanations and accessible observation rows preserve unknown values and independent evidence',()=>{
 for(const mode of [0,1,2])for(const t of [0,.1,1.5,3,6,12])for(const second of [false,true]){
  const s=P.observe(mode,t,second),r=P.observationRow(mode,t,second);
  assert.equal(r.valid,s.valid);assert.equal(r.independent,second);
  assert.equal(r.rows.length,4);
  [s.a,s.b,s.difference,s.signal].forEach((v,i)=>assert.equal(r.rows[i][1],v));
 }
 for(const key of ['difference','signal','second']){
  const q=P.explainQuantity(key);assert.ok(q.title&&q.formula&&q.explanation);
  q.title='changed';assert.ok(P.explainQuantity(key).title!=='changed');
 }
 for(const key of ['__proto__','constructor','invalid',null])assert.throws(()=>P.explainQuantity(key),RangeError);
 assert.throws(()=>P.observationRow(2,NaN),RangeError);
});

test('PIR cutaway keeps incoming radiation separate from differential AC evidence',()=>{
 const rays=svg=>[...svg.matchAll(/data-pir-ray="([AB])" opacity="([0-9.]+)"/g)].map(m=>[m[1],Number(m[2])]);
 for(const t of [0,1.5,3,4.5,6,9,12])for(const second of [false,true]){
  for(const mode of [0,1]){
   const s=P.observe(mode,t,second),svg=P.drawing(mode,t,second);
   assert.deepEqual(rays(svg),[['A',Number(s.a.toFixed(4))],['B',Number(s.b.toFixed(4))]]);
   assert.ok(svg.includes('data-pir-evidence="valid"'));
   assert.ok(svg.includes(mode===1?'Eşit ışınım ≠ ışınım yok':'Bağıl ışınım'));
   assert.equal(P.observationRow(mode,t,second).rows[0][1],s.a);
   assert.equal(P.observationRow(mode,t,second).rows[1][1],s.b);
  }
  const u=P.drawing(2,t,second);assert.deepEqual(rays(u),[]);assert.ok(u.includes('data-pir-evidence="unknown"'));assert.ok(u.includes('Işınım gözlemi bilinmiyor'));assert.doesNotMatch(u,/Eşit ışınım ≠ ışınım yok/);
 }
 assert.ok(rays(P.drawing(0,1.5))[0][1]>rays(P.drawing(0,1.5))[1][1]);
 assert.ok(rays(P.drawing(0,4.5))[0][1]<rays(P.drawing(0,4.5))[1][1]);
 assert.deepEqual(rays(P.drawing(1,3)),[['A',.5],['B',.5]]);
});
