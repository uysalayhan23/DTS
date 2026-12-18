'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const L=require('../dist/security-academy-loop-exhibit.js');
test('identity, room and group are distinct',()=>{
 assert.equal(L.observe('SEC-4-02',0).groups.length,1);assert.equal(L.observe('SEC-4-02',1).groups.length,2);
 assert.equal(L.observe('SEC-4-02',2).entries[0].address,L.observe('SEC-4-02',0).entries[0].address);
 assert.ok(L.observe('SEC-4-02',2).entries[0].room!==L.observe('SEC-4-02',0).entries[0].room);
});
test('unknown observations and independent inventory checks',()=>{
 const d=L.observe('SEC-4-15',1);assert.equal(d.duplicate.join(),'11');assert.equal(d.missing.join(),'12');
 assert.equal(L.observe('SEC-4-15',3).missing,null);assert.equal(L.observe('SEC-4-15',3).duplicate,null);
 assert.equal(L.observe('SEC-4-12',3).count,null);assert.equal(L.observe('SEC-4-12',2).count,2);
 assert.equal(L.observe('SEC-4-06',2).records[0],null);assert.equal(L.observe('SEC-4-06',2).records[1],true);
 assert.equal(L.observe('SEC-4-01',1).records[1],null);
 assert.equal(L.observe('SEC-4-14',2).rows[1][1],'Enerji sağlama');
});
test('six existing lessons expose 22 cases and valid diagram markup',()=>{
 assert.equal(L.ids.length,6);assert.equal(L.ids.reduce((n,id)=>n+L.model(id).cases.length,0),22);
 for(const id of L.ids)for(let i=0;i<L.model(id).cases.length;i++){
  const svg=L.drawing(id,i);assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>')&&!svg.includes('undefined')&&!svg.includes('NaN'));
 }
 for(const args of [['SEC-4-01',-1],['SEC-4-02',3],['SEC-4-15','1'],['SEC-3-02',0]])assert.throws(()=>L.observe(...args),RangeError);
});

test('three-state group bounds distinguish exact, bounded and unreadable evidence in all nine pairs',()=>{
 for(const a of [true,false,null])for(const b of [true,false,null]){
  const r=L.groupBounds([a,b]), possible=[a===null?[false,true]:[a],b===null?[false,true]:[b]];
  const counts=possible[0].flatMap(x=>possible[1].map(y=>Number(x)+Number(y)));
  assert.equal(r.min,Math.min(...counts));assert.equal(r.max,Math.max(...counts));
  assert.equal(r.unknown,[a,b].filter(x=>x===null).length);
  assert.equal(r.exact,r.min===r.max?r.min:null);
  const rev=L.groupBounds([b,a]);assert.equal(rev.min,r.min);assert.equal(rev.max,r.max);
 }
 for(const bad of [null,[],[true],[true,null,false],[true,0],[undefined,true],Array(2)])assert.throws(()=>L.groupBounds(bad),RangeError);
 for(let i=0;i<L.model('SEC-4-12').cases.length;i++){
  const r=L.observe('SEC-4-12',i),v=r.bounds;
  assert.equal(r.count,v.exact);assert.equal(r.rows[3][1],v.min===v.max?String(v.min):v.min+'–'+v.max);
  assert.equal(r.rows[4][1],String(v.unknown));
  assert.ok(L.drawing('SEC-4-12',i).includes(v.exact===null?'Olası grup sayısı: '+v.min+'–'+v.max:'Etkin grup: '+v.exact));
 }
 assert.equal(L.observe('SEC-4-12',4).count,null);assert.equal(L.observe('SEC-4-12',5).bounds.max,2);
 for(let i=0;i<3;i++)assert.ok(L.drawing('SEC-4-06',i).includes('Belirlenemez'));
});
