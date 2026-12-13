'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
for(const [v,reason] of [['21','stamp-collision'],['22','collision']]){
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r'+v+'.js'),'utf8');
const start=s.indexOf('function collisionExcluded('),end=s.indexOf('function render(){',start);
const excluded=new Function(s.slice(start,end)+';return collisionExcluded;')();
const q=(id,arrival,epoch,version,stamp,reason=null,drop=false)=>({id,arrival,epoch,drop,status:{version,stamp,reason}});
const packets=[q(1,1,0,1,3),q(2,2,0,1,3,reason),q(3,1,1,1,3),q(4,1,0,2,3),q(5,1,0,1,4),q(6,1,0,1,3,'late'),q(7,1,0,1,3,null,true),q(8,3,0,1,3,reason)];
test('R'+v+' collision display is causal, context-aware and preserves input',()=>{const before=JSON.stringify(packets);assert.deepEqual([...excluded(packets,1.9,reason)],[]);assert.deepEqual([...excluded(packets,2,reason)],[1]);assert.deepEqual([...excluded(packets,3,reason)],[1]);assert.deepEqual([...excluded(packets,1.9,reason)],[]);assert.equal(JSON.stringify(packets),before);assert.deepEqual([...excluded([q(9,1,0,1,3),q(10,2,0,1,3,reason,true)],2,reason)],[]);});
}
