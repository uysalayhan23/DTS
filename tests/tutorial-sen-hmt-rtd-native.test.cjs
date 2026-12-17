'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {loadRuntimeCurriculum}=require('../scripts/qa-runtime-curriculum-v11920.cjs');
const {catalog}=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs');
const S=require('../dist/simulation.js');
const ids=['loop-420-1','loop-420-2','loop-420-3','loop-420-4','loop-powered-1','loop-powered-2','loop-powered-3','loop-powered-4','active-passive-1','active-passive-2'];
const get=(p,id)=>p.components.find(c=>c.id===id);
test('HMT-R ten actual runtime lessons: connected RTD, measured UNI-T current and missing paths',async()=>{
 const {curriculum:L}=await loadRuntimeCurriculum(),by=catalog();
 for(const id of ids){const l=L.byId[id],p=structuredClone(l.project);assert.equal(get(p,'pt').typeId,'sensor-pt100-2wire');
  for(const [t,ma] of [[0,4],[25,8],[50,12],[100,20]]){get(p,'pt').temperature=t;const r=S.solve(p,by,{now:1000+t});assert.ok(r.stable&&!r.shortCircuit&&!r.blocked,id);assert.equal(get(p,'tx')._instrument.error,'',id);assert.equal(get(p,'tx')._instrument.output.value,ma,id);assert.ok(Math.abs(get(p,'m')._meter.value-ma/1000)<1e-6,id);}
  for(const bad of ['sen-hmt-rtd-1','sen-hmt-rtd-2','sen-hmt-rtd-3','tw1','red-tip','black-tip','meter-off','low-voltage']){const q=structuredClone(l.project);if(bad==='red-tip')delete get(q,'m-red').probeTarget;else if(bad==='black-tip')delete get(q,'m-black').probeTarget;else if(bad==='meter-off')get(q,'m').meterPosition=0;else if(bad==='low-voltage')get(q,'g1').dcVoltage=5;else q.wires=q.wires.filter(w=>w.id!==bad);S.solve(q,by,{now:2000});assert.ok(get(q,'tx')._instrument.error,`${id} ${bad}`);assert.equal(get(q,'tx')._instrument.output,undefined);}
 }
});

test('HMT-R rejects shorted RTD and energized measurement input, then recovers',async()=>{
 const {curriculum:L}=await loadRuntimeCurriculum(),by=catalog();
 for(const id of ids){
  for(const [a,ap,b,bp] of [['tx','4','tx','5'],['pt','A','pt','B1'],['g1','P','tx','4'],['g1','M','tx','6']]){
   const p=structuredClone(L.byId[id].project),tx=get(p,'tx');
   p.wires.push({id:'sen-input-fault',from:{c:a,p:ap},to:{c:b,p:bp},points:[],role:'SIGNAL',color:'#43a047'});
   S.solve(p,by,{now:1000});assert.ok(tx._instrument.error,`${id} ${a}/${ap} to ${b}/${bp}`);assert.equal(tx._instrument.output,undefined);
   p.wires.pop();S.solve(p,by,{now:2000});assert.equal(tx._instrument.error,'',id);assert.equal(tx._instrument.output.value,8,id);
  }
 }
});
