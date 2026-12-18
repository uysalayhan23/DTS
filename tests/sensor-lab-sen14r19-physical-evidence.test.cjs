'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js'),R18=require('../dist/sensor-lab-sen14r18-model.js');
let checks=0,invalidHeld=0,liveSampleMismatch=0,dry=0,unavailable=0;
const ok=v=>{assert.ok(v);checks++};
for(const input of [{},{telemetryFault:'low',liveQualityGuard:true,period:4,phase:.35},{telemetryFault:'high',liveQualityGuard:true},{telemetryFault:'open',liveQualityGuard:true},{telemetryFault:'stale',period:.25},{referenceLoss:true},{level0:120,level1:25,levelMode:'ramp'},{refU:2,threshold:2,delay:.5,period:.25,drift:8}]){
 const p={...input,volumeAssessment:true,naiveComparison:true,boundedBuffer:true},base=M.simulateMulti(p),r=M.simulateMulti({...p,physicalEvidence:true}),src=R18.simulate(r.p);
 ok(JSON.stringify(r.channels)===JSON.stringify(base.channels));
 for(const [k,row] of r.rows.entries()){
 const {physical,...rest}=row;ok(JSON.stringify(rest)===JSON.stringify(base.rows[k]));ok(physical.depth===src.rows[k].depth);
 for(const [i,c] of physical.ch.entries()){
 const a=src.rows[k].ch[i];ok(c.i===i&&c.liveCurrent===a.live.current&&c.liveQuality===a.live.quality);ok(c.sampleCurrent===a.sampleCurrent&&c.sampleQuality===a.sampleQuality&&c.stamp===a.stamp&&c.age===a.age);ok(c.value===(a.valid?a.value:null)&&c.heldValue===a.value);ok(c.valid===a.valid&&c.wet===a.wet&&c.excluded===a.excluded&&c.quality===a.quality&&c.referenceOK===a.referenceOK&&c.calAt===a.calAt);ok(c.stamp===null||c.stamp<=row.t+1e-8);
 if(!c.valid&&Number.isFinite(c.heldValue)){ok(c.value===null);invalidHeld++}if(c.liveCurrent!==c.sampleCurrent)liveSampleMismatch++;if(!c.wet)dry++;if(!c.referenceOK)unavailable++;
 }
 }
}
ok(invalidHeld>0&&liveSampleMismatch>0&&dry>0&&unavailable>0);assert.throws(()=>M.simulateMulti({physicalEvidence:1}));console.log(JSON.stringify({checks,invalidHeld,liveSampleMismatch,dry,unavailable}));