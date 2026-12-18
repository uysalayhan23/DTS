'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js');
let checks=0,comparison=0,different=0,rejected=0;
const ok=v=>{assert.ok(v);checks++};
for(const mode of ['simulate','simulateMulti'])for(const input of [{},{reorderEvery:2,extraDelay:2,lossEvery:3},{wait:.37,latency:.43},{telemetryFault:'low',liveQualityGuard:true,decisionQualityGuard:true},{requireBracket:true,wait:0,latency:1}]){
 const base=M[mode](input),r=M[mode]({...input,naiveComparison:true});
 for(const [i,c] of (mode==='simulate'?[r]:r.channels).entries()){
 const orig=mode==='simulate'?base:base.channels[i];ok(c.decisions.length===orig.decisions.length);
 for(const [j,d] of c.decisions.entries()){
  const {naive,...rest}=d;ok(JSON.stringify(rest)===JSON.stringify(orig.decisions[j]));
  const eligible=c.received.filter(q=>!q.drop&&Number.isFinite(q.value)&&q.arrival<=d.decision+1e-8&&q.stamp<=d.decision+1e-8).sort((a,b)=>b.stamp-a.stamp||a.id-b.id);
  const q=eligible[0],good=Number.isFinite(d.plc)&&d.kind!=='invalid'&&d.kind!=='quality'&&!!q;
  if(good){ok(naive!==null&&naive.id===q.id&&naive.stamp===q.stamp&&naive.arrival===q.arrival);ok(Math.abs(naive.residual-(d.plc-q.value))<1e-10);comparison++;if(d.residual!==null&&Math.abs(naive.residual-d.residual)>1e-6)different++;if(d.value===null)rejected++;}
  else ok(naive===null);
 }
 }
 if(mode==='simulateMulti')ok(JSON.stringify(r.rows.map(x=>x.volume))===JSON.stringify(base.rows.map(x=>x.volume)));
}
ok(comparison>0&&different>0&&rejected>0);console.log(JSON.stringify({checks,comparison,different,rejected}));