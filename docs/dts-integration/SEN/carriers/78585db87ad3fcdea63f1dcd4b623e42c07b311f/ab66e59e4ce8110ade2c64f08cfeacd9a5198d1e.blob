'use strict';
const assert=require('node:assert/strict'),R19=require('../dist/sensor-lab-sen14r19-model.js'),R21=require('../dist/sensor-lab-sen14r21-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),R23=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0,blocked=0,consensusBlocks=0,healthy=0,formerlyMatched=0;
const ok=v=>{assert.ok(v);checks++};
for(const M of [R21,R22])for(const input of [{telemetryFault:'low'},{telemetryFault:'high'},{telemetryFault:'open'},{referenceLoss:true},{level0:120,level1:25,levelMode:'ramp'},{telemetryFault:'stale'}]){
 const p={...M.defaults,phase:.35,period:1,wait:1.5,refPeriod:.25,...input,decisionQualityGuard:true,liveQualityGuard:true},a=R19.simulate(p),r=M.simulate(p),legacy=M.simulate({...p,decisionQualityGuard:false});
 ok(a.decisions.length===r.decisions.length);
 for(const [i,d] of r.decisions.entries()){const q=a.decisions[i];ok(d.target===q.stamp&&d.decision===q.decision);
 if(q.kind==='quality'){blocked++;ok(d.kind==='quality'&&JSON.stringify(d.qualityBlock)===JSON.stringify(q.qualityBlock));ok(d.value===null&&d.residual===null&&d.u===null&&d.bt===null&&d.ids.length===0&&d.flag==='unavailable');ok(d.qualityBlock.t<=d.decision+1e-8);if(legacy.decisions[i].value!==null)formerlyMatched++;}
 else{ok(d.kind!=='quality');if(d.value!==null)healthy++;}
 }
}
for(const scenario of ['ai-low','ai-high']){const r=R23.simulate({scenario,period:1,phase:.35,wait:1.5});for(const d of r.decisions){if(d.qualityBlock){consensusBlocks++;ok(d.kind==='no-quorum'&&d.ids.length===0&&d.value===null&&d.residual===null&&d.u===null&&d.flag==='unavailable');ok(d.sources.every(s=>s.quality!=='eligible'));ok(d.events.length===0);ok(d.qualityBlock.t<=d.decision+1e-8);}else if(d.kind==='fused')healthy++;}}
ok(blocked>0&&consensusBlocks>0&&healthy>0);console.log(JSON.stringify({checks,blocked,consensusBlocks,healthy,formerlyMatched}));