const test=require('node:test');
const assert=require('node:assert/strict');
const L=require('../dist/wire-layout.js');
test('wire numbers survive deletion, saving and duplicate imports',()=>{
 const owner={},w=[{id:'a'},{id:'b'},{id:'c'}];L.ensure(w,owner);
 assert.deepEqual(w.map(x=>L.label(x)),['W001','W002','W003']);
 w.splice(1,1);w.push({id:'d'});L.ensure(w,owner);
 assert.deepEqual(w.map(x=>x.wireNumber),[1,3,4]);
 const saved=JSON.parse(JSON.stringify({w,owner}));saved.w.push({wireNumber:3});L.ensure(saved.w,saved.owner);
 assert.deepEqual(saved.w.map(x=>x.wireNumber),[1,3,4,5]);
});
test('drag moves a segment and keeps terminal anchors and orthogonal corners',()=>{
 const points=[{x:0,y:0},{x:0,y:20},{x:80,y:20},{x:80,y:50}];
 assert.deepEqual(L.shift(points,1,{x:40,y:35}),[{x:0,y:0},{x:0,y:35},{x:80,y:35},{x:80,y:50}]);
 assert.deepEqual(points[1],{x:0,y:20});
 const straight=[{x:0,y:0},{x:30,y:0},{x:60,y:0},{x:90,y:0}];
 assert.deepEqual(L.shift(straight,1,{x:45,y:20}),[{x:0,y:0},{x:30,y:0},{x:30,y:20},{x:60,y:20},{x:60,y:0},{x:90,y:0}]);
});
test('picking and obstacle detection use the actual segment',()=>{
 const hit=L.nearest([{x:0,y:0},{x:0,y:40},{x:80,y:40}],{x:30,y:44});
 assert.equal(hit.segment,1);assert.equal(hit.distance,4);
 assert.equal(L.intersects({x:0,y:20},{x:80,y:20},{l:30,r:50,t:10,b:30}),true);
 assert.equal(L.intersects({x:0,y:0},{x:80,y:0},{l:30,r:50,t:10,b:30}),false);
});
