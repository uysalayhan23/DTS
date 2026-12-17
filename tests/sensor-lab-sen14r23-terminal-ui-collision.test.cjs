'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),fs=require('node:fs'),path=require('node:path');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const uiCode=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',uiCode)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty},base=M.simulate(cfg),tail=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>12),B=base.runs[1],raw=B.decisions.find(q=>q.target===tail.target),cited=B.packets.find(q=>raw.ids.includes(q.id)),at=raw.decision;
 const alias={...cited,status:{...cited.status,reason:'collision'}},key=cited.id+100000,proof=q=>M.packetProof({...raw,ids:[cited.id]},new Map([[cited.id,cited],[key,q]]),at)[0];
 eq(proof(alias).reason,'collision-metadata');ok(proof({...alias,epoch:alias.epoch+1}).verified);ok(proof({...alias,arrival:at+1}).verified);ok(proof({...alias,status:{...alias.status,stamp:alias.status.stamp+1}}).verified);
 const late=tail.decision+.01,quality=(q,reason)=>({...q,decision:late,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,boundAssumptionValid:undefined,asymmetryViolationIds:undefined,qualityBlock:{reason,t:q.target}});
 for(const reason of ['reference','ai']){
 const run=mutate(cfg,(r,n)=>n===0?{...r,decisions:r.decisions.filter(q=>q.target<=tail.target)}:n===1?edit(r,tail.target,q=>[quality(q,reason)]):r),last=run.decisions.at(-1),b=run.horizonRemainder.terminalReferences.records.find(x=>x.id==='B');
 eq(last.target,tail.target);eq(last.decision,tail.decision);ok(!last.ids.includes('B'));eq(b.status,'not-yet-observed');eq(b.subsequent.status,reason==='reference'?'reference-block':'shared-measurement-block');ok(Object.isFrozen(b.subsequent));
 const end=ui(run,M.duration)('anchorDiagnostics').textContent;ok(end.includes('Sonraki gözlem'));ok(end.includes('geçmiş karara katılmaz'));ok(end.includes(reason==='reference'?'Referans kalite engeli':'Ortak ölçüm engeli'));ok(!ui(run,tail.decision)('anchorDiagnostics').textContent.includes('Sonraki gözlem'));
 }
}
console.log(JSON.stringify({checks}));