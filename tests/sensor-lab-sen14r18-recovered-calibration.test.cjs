'use strict';
const assert=require('node:assert/strict'),test=require('node:test');
const M=require('../dist/sensor-lab-sen14r18-model.js');
const at=(r,t)=>r.rows[Math.round(t/M.dt)];
test('independent calibration events do not modify other channels or past rows',()=>{
 const r=M.simulate({events:[{t:10,i:0,action:'calibrate'},{t:12,i:1,action:'calibrate'}]});
 assert.equal(at(r,9).ch[0].calAt,null);
 assert.deepEqual(at(r,15).ch.map(c=>c.calAt),[10,12,null]);
 assert.equal(r.log.filter(e=>e.action==='calibrate'&&e.accepted).length,2);
});
test('lost reference suppresses residual and comparison uncertainty, not other channels',()=>{
 const r=M.simulate({referenceLoss:true,trim:true}),c=at(r,35).ch[1];
 assert.equal(c.reference,null);assert.equal(c.aligned,null);
 assert.equal(c.b?.residual,null);assert.equal(at(r,35).ch[0].referenceOK,true);
 assert.equal(at(r,35).full,null);
 assert.equal(at(r,45).ch[1].matched,null);
 assert.ok(Number.isFinite(at(r,47).ch[1].aligned));
});
test('stale or open telemetry rejects calibration',()=>{
 for(const telemetryFault of ['stale','open']){
  const r=M.simulate({telemetryFault,events:[{t:25,i:1,action:'calibrate'}]});
  assert.ok(r.log.some(e=>e.action==='calibrate'&&!e.accepted));
  assert.equal(at(r,26).ch[1].calAt,null);
 }
});
test('calibration never takes effect before requested time',()=>{
 const r=M.simulate({events:[{t:10.012,i:0,action:'calibrate'}]});
 assert.equal(at(r,10).ch[0].calAt,null);
 assert.ok(Math.abs(at(r,10.05).ch[0].calAt-10.05)<1e-8);
});
