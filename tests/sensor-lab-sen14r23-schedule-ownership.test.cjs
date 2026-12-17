'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js'),R18=require('../dist/sensor-lab-sen14r18-model.js'),R19=require('../dist/sensor-lab-sen14r19-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,msg)=>{assert.ok(v,msg);checks++},eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg),original=R22.simulate;
function reject(f){let e;try{f()}catch(x){e=x}ok(e instanceof RangeError,'invalid input must reject');}
const edit=(r,target,f)=>({...r,decisions:r.decisions.flatMap(q=>q.target===target?f(q):[q])});
function mutate(cfg,fn){let n=0;try{R22.simulate=p=>fn(original(p),n++,p);return M.simulate(cfg);}finally{R22.simulate=original;}}
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
ok(typeof R18.sampleGrid==='function'&&typeof R18.sampleDisposition==='function'&&typeof R19.decisionSchedule==='function'&&R22.decisionSchedule===R19.decisionSchedule,'one canonical schedule owner');
for(const k of ['period','phase','wait'])for(const v of [NaN,Infinity,-Infinity,-1,null,undefined,'1',k==='period'?0:99]){reject(()=>M.scheduledTargets({[k]:v}));reject(()=>R19.decisionSchedule({...R19.defaults,[k]:v}));}
for(const v of [null,undefined,'bad',1])reject(()=>M.scheduledTargets({telemetryFault:v}));
for(const v of [-1,3,NaN,1.5])reject(()=>M.scheduledTargets({channel:v}));
for(const cfg of [{},{period:.25,phase:.1,wait:.13},{period:.73,phase:3.9,wait:4.91},{period:4,phase:4,wait:5},{telemetryFault:'stale',period:1.17,phase:.33,wait:.12},{scenario:'ai-low',telemetryFault:'stale',period:.33,phase:.11,wait:.06},{telemetryFault:'stale',period:4,phase:3.9,wait:5}]){
 const p=M.params(cfg),q=M.sourceParams(p,0),plan=R19.decisionSchedule(q),r=R22.simulate(q),raw=R18.simulate({...q,events:[]});eq(plan.targets,r.decisions.map(d=>d.target));eq(M.scheduledTargets(cfg),plan.targets);ok(Object.isFrozen(plan)&&Object.isFrozen(plan.targets)&&Object.isFrozen(plan.pauses));const g=R18.sampleGrid(q);for(let k=0;k<raw.rows.length;k++){const x=raw.rows[k],stamp=x.ch[q.channel].stamp,prior=k?raw.rows[k-1].ch[q.channel].stamp:null;ok((stamp!==null&&stamp!==prior)===(R18.sampleDisposition(k,x.t,g)==='sample'),'actual R18 tick parity');}const sim=M.simulate(cfg);eq(sim.decisions.map(d=>d.target),plan.targets);ok(!sim.anchorDiagnostics&&!sim.targetDiagnostics);if(plan.pauses.length){eq(sim.plannedPauses,plan.pauses);const d=sim.decisions.find(d=>d.plannedPause);ok(d&&d.plannedPause.length===plan.pauses.length);ok(!d.continuityGap);const el=ui(sim,plan.pauses[0]-.01);ok(el('anchorDiagnostics').hidden);el('time').value=String(plan.pauses[0]);el('time').oninput();ok(!el('anchorDiagnostics').hidden&&el('anchorDiagnostics').textContent.includes('Kasıtlı örnekleme duraklaması'));el('time').value=String(d.decision);el('time').oninput();ok(el('consensusReason').textContent.includes('Kasıtlı örnekleme duraklaması sonrası'));}else ok(!sim.plannedPauses);
}
// Real R22 packet replay: select an eligible old past packet, recompute its cited arithmetic
// for a later target after a missing A deadline, and ensure it is not a new streak sample.
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',period:.25,refPeriod:1,wait:.5,window:5,maxSlope:.5,refBound:.05,maxSourceBound:10,auditUncertainty,auditMatch:true,auditPacketContext:true,auditReferenceBudget:true},base=M.simulate(cfg);
 const c=base.runs[2],p=M.sourceParams(M.params(cfg),2);let fixture=null;
 for(let i=2;i<base.decisions.length-5&&!fixture;i++){
  const prior=base.decisions[i],row=prior.sources[2];if(row.quality!=='eligible'||!row.packetIds.length)continue;
  const packets=row.packetIds.map(id=>c.packets.find(q=>q.id===id));if(packets.length!==1)continue;
  for(let j=i+3;j<Math.min(i+14,base.decisions.length);j++){const d=base.decisions[j],q=c.decisions.find(q=>q.target===d.target),gap=base.decisions[j-1];if(!q||q.epoch!==row.epoch||q.version!==row.version||gap.sources[2].packetIds.join(',')===row.packetIds.join(','))continue;
   const pack=packets.map(q=>({...q,stamp:q.status.stamp,bt:q.status.bt})),match=R19.match(pack,q.target,q.decision,p);if(match.value===null||match.ids.join(',')!==row.packetIds.join(','))continue;
   const bt=Math.max(...pack.map(x=>x.bt)),plcStandard=Number.isFinite(q.plcStandard)?q.plcStandard:original({...p,auditUncertainty:true}).decisions.find(x=>x.target===q.target)?.plcStandard;
   if(!Number.isFinite(plcStandard))continue;
   const rec={...q,...match,bt,u:Math.hypot(plcStandard,(match.bound+p.maxSlope*bt)/Math.sqrt(3)),plcStandard,residual:q.plc-match.value};
   const proof=M.qualify(rec,'C',p,new Map(c.packets.map(x=>[x.id,x])),q.decision);if(proof.quality==='eligible'){fixture={prior,d,gap,rec};break;}
  }
 }
 ok(!!fixture,'real replay fixture');const {prior,d,gap,rec}=fixture,r=mutate(cfg,(x,n)=>n===0?edit(x,gap.target,()=>[]):n===2?edit(x,d.target,()=>[rec]):x),after=r.decisions.find(x=>x.target===d.target);eq(after.continuityGap,[gap.target]);ok(after.sources[2].quality==='eligible');ok(after.replayedSources.includes('C'));ok(after.nextState.find(x=>x.id==='C').bad===0&&after.nextState.find(x=>x.id==='C').good===0);ok(after.sources[2].packetIds.join(',')===prior.sources[2].packetIds.join(','));ok(ui(r,after.decision)('consensusReason').textContent.includes('yinelenen paket kanıtı'));
}
console.log(JSON.stringify({checks}));
