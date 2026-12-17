'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const P=require('../dist/security-academy-panel-exhibit.js');
test('interface, rule and event evidence remain distinct',()=>{
 assert.equal(P.observe('SEC-2-01',0).panel,null);
 assert.equal(P.observe('SEC-2-01',2).keypad,null);assert.equal(P.observe('SEC-2-01',2).panel,true);
 assert.equal(P.observe('SEC-2-05',1).groups[0].rule,P.observe('SEC-2-05',1).groups[1].rule);
 assert.equal(P.observe('SEC-2-06',3).integrity,null);assert.equal(P.observe('SEC-2-06',3).help,true);
});
test('zone grouping and independent journal observations',()=>{
 assert.equal(P.observe('SEC-3-01',3).a,null);assert.equal(P.observe('SEC-3-01',3).b,true);
 assert.equal(P.observe('SEC-3-06',0).count,1);assert.equal(P.observe('SEC-3-06',1).count,2);
 assert.equal(P.observe('SEC-3-06',2).rooms[0].group,P.observe('SEC-3-06',0).rooms[0].group);
 assert.equal(P.observe('SEC-3-07',2).alarm,true);assert.equal(P.observe('SEC-3-07',2).fault,true);assert.equal(P.observe('SEC-3-07',2).notice,null);
});
test('six lessons, 21 choices, finite diagram markup',()=>{
 assert.equal(P.ids.length,6);assert.equal(P.ids.reduce((n,id)=>n+P.model(id).cases.length,0),21);
 for(const id of P.ids)for(let i=0;i<P.model(id).cases.length;i++){const svg=P.drawing(id,i);assert.ok(svg.startsWith('<svg')&&!svg.includes('undefined')&&!svg.includes('NaN'));}
 for(const args of [['SEC-2-01',-1],['SEC-2-05',3],['SEC-3-07','1'],['SEC-3-02',0]])assert.throws(()=>P.observe(...args),RangeError);
});
