'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js');
const p={latency:.13,wait:.17,reorderEvery:3,extraDelay:1.31,lossEvery:5,duplicateEvery:2};
const r=M.simulateMulti(p);
test('three channels, same-channel unique sequence and physical deadline',()=>{
 assert.equal(r.channels.length,3);
 for(const c of r.channels){
  assert.ok(c.received.length>0);
  assert.equal(new Set(c.received.map(q=>q.seq)).size,c.received.length);
  assert.ok(c.log.some(q=>q.kind==='duplicate'));
  assert.ok(c.log.some(q=>q.kind==='reordered'));
  assert.ok(c.packets.some(q=>q.drop));
  assert.ok(c.decisions.some(d=>d.value!==null));
  for(const d of c.decisions){
   assert.ok(Math.abs(d.decision-d.stamp-p.wait)<1e-8);
   for(const id of d.ids){const q=c.received.find(q=>q.id===id);assert.equal(q.ch,c.ch);assert.ok(q.arrival<=d.decision+1e-8);assert.ok(q.stamp<=d.decision+1e-8);}
  }
 }
});
test('physical arrival times not rounded to display tick',()=>{for(const c of r.channels)for(const q of c.packets)assert.ok(Math.abs(q.arrival-q.stamp-p.latency-(q.seq%3===0?p.extraDelay:0)-(q.duplicate?.1:0))<1e-8);});
test('duplicates never alter completed measurement decisions',()=>{
 const a=M.simulateMulti({...p,duplicateEvery:0});
 for(let i=0;i<3;i++)assert.deepEqual(a.channels[i].decisions.map(({ids,...d})=>d),r.channels[i].decisions.map(({ids,...d})=>d));
});
test('uncertainty components reconcile and clock bound is explicit',()=>{
 for(const c of r.channels)for(const d of c.decisions.filter(d=>d.u!==null)){
  assert.ok(Math.abs(d.u-Math.hypot(...Object.values(d.components)))<1e-10);
  assert.ok(Math.abs(d.components.clock-r.p.maxSlope*r.p.clockBound/Math.sqrt(3))<1e-10);
 }
});
test('selected reference loss cannot generate valid comparisons',()=>{
 const x=M.simulateMulti({referenceLoss:true});
 assert.ok(x.channels[1].decisions.filter(d=>d.stamp>=30&&d.stamp<44).every(d=>d.value===null));
 assert.ok(x.channels[0].decisions.some(d=>d.stamp>=30&&d.stamp<44&&d.value!==null));
});
test('legacy API stays single-channel and invalid acquisition grid is rejected',()=>{
 const x=M.simulate();assert.ok(Array.isArray(x.packets));assert.equal(x.channels,undefined);
 assert.throws(()=>M.simulateMulti({refPeriod:.333}),RangeError);
});
