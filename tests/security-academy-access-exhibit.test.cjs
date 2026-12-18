'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('../dist/security-academy-access-exhibit.js');
test('identity is not permission and neither implies passage',()=>{
 for(const id of ['SEC-5-01','SEC-5-06']){
  assert.equal(A.observe(id,1).read,true);assert.equal(A.observe(id,1).auth,false);
  assert.equal(A.observe(id,2).auth,null);assert.equal(A.observe(id,0).rows[2][1],'Bilinmiyor');
 }
});
test('interface, request, command and confirmed passage remain distinct',()=>{
 assert.equal(A.observe('SEC-5-02',2).rows[1][1],'Enerji');
 assert.equal(A.observe('SEC-5-03',2).position,null);assert.equal(A.drawing('SEC-5-03',2).includes('data-door-position'),false);
 assert.equal(A.observe('SEC-5-04',2).rows[2][1],'Bilinmiyor');
 assert.equal(A.observe('SEC-5-05',2).permits,2);assert.equal(A.observe('SEC-5-05',2).passes,1);assert.equal(A.observe('SEC-5-05',0).passes,0);
});
test('six lessons, 21 case choices and invalid arguments',()=>{
 assert.equal(A.ids.length,6);assert.equal(A.ids.reduce((n,id)=>n+A.model(id).cases.length,0),21);
 for(const id of A.ids)for(let i=0;i<A.model(id).cases.length;i++)assert.ok(A.drawing(id,i).startsWith('<svg'));
 for(const args of [['SEC-5-01',-1],['SEC-5-02',3],['SEC-5-05','1'],['SEC-3-02',0]])assert.throws(()=>A.observe(...args),RangeError);
});

test('anonymous classroom count bounds preserve unreadable observations',()=>{
 for(const x of [true,false,null])for(const y of [true,false,null]){
  const r=A.summarizeCounts([x,y]),choices=v=>v===null?[true,false]:[v],counts=choices(x).flatMap(a=>choices(y).map(b=>Number(a)+Number(b)));
  assert.equal(r.min,Math.min(...counts));assert.equal(r.max,Math.max(...counts));
  assert.equal(r.confirmed,[x,y].filter(v=>v===true).length);
  assert.equal(r.unknown,[x,y].filter(v=>v===null).length);
  assert.equal(r.exact,r.min===r.max?r.min:null);
 }
 for(const bad of [null,[],Array(2),[true,0],[undefined],Array(17).fill(true)])assert.throws(()=>A.summarizeCounts(bad),RangeError);
 for(const [i,confirmed,unknown,range] of [[0,0,0,'0'],[1,1,0,'1'],[2,1,0,'1'],[3,2,0,'2'],[4,1,1,'1–2'],[5,0,2,'0–2']]){
  const r=A.observe('SEC-5-05',i);assert.equal(r.passes,confirmed);assert.equal(r.bounds.unknown,unknown);assert.equal(r.rows[4][1],range);
  assert.ok(A.drawing('SEC-5-05',i).includes('doğrulanmış kayıt sayısı'));
 }
});
