'use strict';
const assert=require('node:assert/strict');
const M=require('../dist/sensor-lab-sen14r21-model.js');
const scenarios=[{"asymmetry":0.11,"asymBound":0.1},{"asymmetry":-0.11,"asymBound":0.1},{"asymmetry":0.6,"asymBound":0},{"asymmetry":-0.6,"asymBound":0},{"asymmetry":0.1,"asymBound":0.1},{"asymmetry":-0.1,"asymBound":0.1},{"asymmetry":0,"asymBound":0},{"asymmetry":0.05,"asymBound":0.2},{"asymmetry":0.6,"asymBound":0.6}];
for(const q of scenarios){
 const p={...q,quantum:.001,resetClock:false,update:false};
 const r=M.simulate(p),valid=Math.abs(q.asymmetry)<=q.asymBound+1e-8;
 assert.ok(r.decisions.some(d=>Number.isFinite(d.residual)&&Number.isFinite(d.u)));
 for(const d of r.decisions){
  assert.equal(d.boundAssumptionValid,valid);
  if(!valid)assert.equal(d.flag,'unavailable');
  else if(Number.isFinite(d.residual)&&Number.isFinite(d.u))assert.notEqual(d.flag,'unavailable');
 }
}
console.log('R21 9 asymmetry scenarios PASS');
