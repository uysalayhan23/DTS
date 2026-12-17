'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const N=require('../dist/security-academy-notify-cutaway.js');
test('synthetic motion and independent optical observation',()=>{
 for(const t of [0,.5,1,1.5,2,3,6]){
  assert.equal(N.observe(0,t).motion,N.observe(2,t).motion);
  assert.equal(N.observe(1,t).motion,0);assert.equal(N.observe(3,t).motion,null);
  assert.equal(N.observe(3,t).light,true);
 }
 assert.equal(N.observe(0,.5).motion,.7);assert.equal(N.observe(0,1.5).motion,-.7);
});
test('unavailable motion is not visualized and optical example is steady',()=>{
 for(let i=0;i<5;i++){
  const s=N.drawing(i,.5),g=N.graph(i,.5);
  assert.equal(s.includes('data-notify-diaphragm="1"'),i!==3);
  assert.equal(g.includes('data-notify-motion="1"'),i!==3);
  assert.equal(s.includes('data-notify-light="1"'),[false,true,true,true,false][i]);
  assert.ok(g.includes('data-notify-optical="1"'));
 }
});
test('lesson scope and independent remote record',()=>{
 assert.equal(N.ids.join(','),'SEC-2-07,SEC-3-05,SEC-4-05');
 assert.equal(N.observe(0,0).remote,null);assert.equal(N.observe(4,0).remote,true);
 for(const id of N.ids)for(const i of N.options(id))assert.equal(N.interpretation(i,id).rows.length,2);
 for(const args of [[-1,0],[5,0],[0,-1],[0,7],[0,'2'],[0,NaN]])assert.throws(()=>N.observe(...args),RangeError);
 assert.throws(()=>N.interpretation(4,'SEC-3-05'),RangeError);
});

test('snapshot comparison preserves lesson-specific evidence and unknown motion',()=>{
 for(const id of N.ids)for(const a of N.options(id))for(const b of N.options(id))for(const t of [0,.5,1.5,6]){
  const x={index:a,t:.5},y={index:b,t},r=N.compare(id,x,y),v=N.observe(a,.5),w=N.observe(b,t);
  assert.equal(r.firstTime,.5);assert.equal(r.secondTime,t);
  assert.equal(r.rows.map(z=>z.key).join(','),id==='SEC-2-07'?'sound,remote':'sound,light');
  for(const z of r.rows){assert.equal(z.before,v[z.key]);assert.equal(z.after,w[z.key]);assert.equal(z.state,z.before===null||z.after===null?'unknown':z.before===z.after?'same':'changed');}
  assert.equal(r.motionDelta,v.motion===null||w.motion===null?null:w.motion-v.motion);
 }
 assert.equal(N.compare('SEC-2-07',{index:0,t:0},{index:4,t:0}).rows[1].state,'unknown');
 assert.equal(N.compare('SEC-3-05',{index:0,t:.5},{index:0,t:1.5}).motionDelta,-1.4);
 for(const args of [['SEC-2-07',{index:1,t:0},{index:0,t:0}],['SEC-3-05',{index:0,t:0},{index:4,t:0}],['SEC-4-05',{index:0,t:NaN},{index:0,t:0}],['SEC-4-05',null,{index:0,t:0}]])assert.throws(()=>N.compare(...args),RangeError);
});
