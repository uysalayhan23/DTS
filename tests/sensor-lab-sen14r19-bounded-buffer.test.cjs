'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js');
let checks=0,evicted=0,peak=0,comparisons=0;
const ok=v=>{assert.ok(v);checks++};
for(const input of [{},{refPeriod:.25,period:.25,wait:0,window:.25},{refPeriod:.25,period:4,wait:5,window:5,reorderEvery:2,extraDelay:5,lossEvery:3,duplicateEvery:2},{refPeriod:.5,period:.25,wait:.37,latency:.43,window:.25,reorderEvery:3,extraDelay:4},{requireBracket:true,wait:0,latency:1},{telemetryFault:'low',liveQualityGuard:true,decisionQualityGuard:true},{referenceLoss:true},{refPeriod:.25,period:.25,phase:0,wait:2,window:1.5}]){
 const p={...input,volumeAssessment:true,naiveComparison:true},base=M.simulateMulti(p),r=M.simulateMulti({...p,boundedBuffer:true});
 for(const [i,c] of r.channels.entries()){
 const o=base.channels[i];ok(JSON.stringify(c.decisions)===JSON.stringify(o.decisions));ok(JSON.stringify(c.received)===JSON.stringify(o.received));ok(JSON.stringify(c.log)===JSON.stringify(o.log));
 for(const [j,s] of c.states.entries()){const {buffer,...rest}=s;ok(JSON.stringify(rest)===JSON.stringify(o.states[j]));ok(buffer.active+buffer.evicted===s.received);ok(buffer.peak>=buffer.active);ok(j===0||buffer.evicted>=c.states[j-1].buffer.evicted);ok(j===0||buffer.peak>=c.states[j-1].buffer.peak);}
 const end=c.states.at(-1).buffer;evicted+=end.evicted;peak=Math.max(peak,end.peak);comparisons+=c.decisions.length;
 }
 ok(JSON.stringify(r.rows.map(x=>x.volume))===JSON.stringify(base.rows.map(x=>x.volume)));
}
ok(evicted>0&&comparisons>0);assert.throws(()=>M.simulateMulti({boundedBuffer:1}));console.log(JSON.stringify({checks,evicted,peak,comparisons}));