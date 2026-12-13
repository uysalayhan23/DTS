'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r20-model.js'),R19=require('../dist/sensor-lab-sen14r19-model.js');
let checks=0,blocked=0,previouslyMatched=0,healthy=0,live=0;
const ok=v=>{assert.ok(v);checks++};
for(const input of [{telemetryFault:'open'},{telemetryFault:'low'},{telemetryFault:'high'},{telemetryFault:'stale'},{referenceLoss:true},{level0:120,level1:25,levelMode:'ramp'},{reorderEvery:2,extraDelay:3,policy:'retain',lateness:.1},{quantum:.5,anchorError:.15}]){
 const p={period:1,phase:.35,wait:1.5,latency:.05,refPeriod:.25,...input,decisionQualityGuard:true,liveQualityGuard:true},a=R19.simulate(p),r=M.simulate(p),legacy=M.simulate({...p,decisionQualityGuard:false});
 ok(r.decisions.length===a.decisions.length);
 for(const [i,d] of r.decisions.entries()){
 const s=a.decisions[i];ok(d.target===s.stamp&&d.decision===s.decision);
 if(s.kind==='quality'){blocked++;ok(d.kind==='quality'&&JSON.stringify(d.qualityBlock)===JSON.stringify(s.qualityBlock));ok(d.value===null&&d.residual===null&&d.u===null&&d.bound===null&&d.bc===null&&d.ids.length===0&&d.flag==='unavailable');ok(d.qualityBlock.t<=d.decision+1e-8);if(s.qualityBlock.liveQualityBlock==='live-invalid')live++;if(legacy.decisions[i]?.value!==null)previouslyMatched++;}
 else{ok(d.kind!=='quality');if(Number.isFinite(d.value)){healthy++;for(const id of d.ids){const q=r.packets.find(x=>x.id===id);ok(q.arrival<=d.decision+1e-8&&q.stamp<=d.decision+1e-8&&q.status.accept);}}}
 }
}
ok(blocked>0&&previouslyMatched>0&&healthy>0&&live>0);console.log(JSON.stringify({checks,blocked,previouslyMatched,healthy,live}));