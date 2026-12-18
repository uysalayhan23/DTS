'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
const content=require('../dist/tutorial-labs-edu14.js');
test('EDU15 probe reversal teaching states 180 degree phase displacement, not angle sign inversion',()=>{
 const topic=content.profiles['transformer-exam'].find(x=>x.id==='examTrafo');
 assert.match(topic.middle,/faz açısı 180° kayar/);
 assert.match(topic.middle,/işaretini terslemekle aynı değildir/);
 assert.match(topic.middle,/RMS oranı aynı kalır/);
 const main=fs.readFileSync(require.resolve('../dist/tutorial-labs.js'),'utf8');
 assert.ok(main.includes(topic.middle));
 assert.ok(!main.includes('Prob terslenince RMS oranı aynı kalır, faz işareti değişir.'));
 const wrap=x=>((x+180)%360+360)%360-180;
 assert.equal(wrap(30+180),-150);assert.notEqual(wrap(30+180),-30);
 assert.equal(wrap(-60+180),120);
});
