'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const R21=require('../dist/sensor-lab-sen14r21-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
for(const [name,M,reason] of [['R21',R21,'stamp-collision'],['R22',R22,'collision']]){
 test(name+' excludes every member of a known ambiguous stamp from future decisions',()=>{
  const r=M.simulate({quantum:.5,refPeriod:.25,wait:.75,policy:'retain',boundLimit:5});
  const collisions=r.packets.filter(q=>q.status?.reason===reason);
  assert.ok(collisions.length>0);
  const byId=new Map(r.packets.map(q=>[q.id,q]));
  let checked=0;
  for(const d of r.decisions)for(const id of d.ids){
   const q=byId.get(id);assert.ok(q.arrival<=d.decision+1e-8);
   assert.ok(!collisions.some(c=>c.arrival<=d.decision+1e-8&&c.epoch===d.epoch&&c.status.version===d.version&&Math.abs(c.status.stamp-q.status.stamp)<=1e-8));
   checked++;
  }
  assert.ok(checked>0);
  assert.ok(r.decisions.every(d=>Object.isFrozen(d)&&Object.isFrozen(d.ids)));
 });
 test(name+' preserves context isolation during delayed packets and reset',()=>{
  const r=M.simulate({quantum:.5,refPeriod:.25,reorderEvery:2,extraDelay:3,policy:'retain',boundLimit:5});
  const byId=new Map(r.packets.map(q=>[q.id,q]));
  for(const d of r.decisions)for(const id of d.ids){
   const q=byId.get(id);assert.equal(q.epoch,d.epoch);assert.equal(q.status.version,d.version);assert.ok(q.arrival<=d.decision+1e-8);
  }
 });
}
