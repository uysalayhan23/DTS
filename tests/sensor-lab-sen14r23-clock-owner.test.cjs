'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),fs=require('node:fs'),path=require('node:path');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++,p);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true},base=M.simulate(cfg),i=base.decisions.findIndex(q=>q.kind==='fused'&&q.ids.length===3&&q.target>8),d=base.decisions[i],prior=base.decisions[i-1],next=base.decisions[i+1],early=d.decision-.1;
 ok(early>prior.decision&&early>=d.target);
 for(const reverse of [false,true]){
  const r=mutate(cfg,(x,n)=>n===0?edit(x,d.target,q=>reverse?[{...q,decision:early},q]:[q,{...q,decision:early}]):x);
  ok(!r.decisions.some(q=>q.target===d.target));eq(r.anchorDiagnostics.find(x=>x.target===d.target).reason,'conflicting-anchor-clock');eq(r.duplicateDecisionDiagnostics.find(x=>x.id==='A').anchorTime,null);ok(r.duplicateDecisionDiagnostics.find(x=>x.id==='A').clockConflict);eq(r.decisions.filter(q=>q.target<d.target),base.decisions.slice(0,i));eq(r.decisions.find(q=>q.target===next.target).continuityGap,[d.target]);
  const supported=mutate(cfg,(x,n)=>n===0?edit(x,d.target,q=>reverse?[{...q,decision:q.decision+.1},q]:[q,{...q,decision:q.decision+.1}]):x);ok(supported.decisions.some(q=>q.target===d.target&&q.decision===d.decision));ok(!supported.duplicateDecisionDiagnostics.find(x=>x.id==='A').clockConflict);
 }
 const poisoned=mutate(cfg,(x,n)=>n===0?edit(x,d.target,q=>[{...q,decision:next.decision+.1},{...q,decision:next.decision+.2}]):x);ok(!poisoned.decisions.some(q=>q.target===d.target));ok(poisoned.decisions.some(q=>q.target===next.target));eq(poisoned.decisions.find(q=>q.target===next.target).continuityGap,[d.target]);ok(!poisoned.decisionTimeDiagnostics?.some(q=>q.id==='A'&&q.target===next.target));
 const tail=base.decisions.at(-1),r=mutate(cfg,(x,n)=>n===0?edit(x,tail.target,q=>[q,{...q,decision:q.decision-.1}]):x),end=r.horizonRemainder;
 ok(!r.decisions.some(q=>q.target===tail.target));ok(end.decision===null);eq(end.unknownEvidence,[{target:tail.target,decision:null,status:'unobservable',reason:'conflicting-anchor-clock',targetSources:['A','B','C']}]);ok(Object.isFrozen(end.unknownEvidence)&&Object.isFrozen(end.unknownEvidence[0]));ok(ui(r,M.duration)('anchorDiagnostics').textContent.includes('Bilinmeyen terminal kanıtı'));
 const B=base.runs[1],raw=B.decisions.find(q=>q.target===d.target),used=new Set(raw.ids),unrelated=B.packets.find(q=>!used.has(q.id)&&q.arrival<=d.decision&&q.status?.reason===null);ok(!!unrelated,'real unrelated packet');
 const inject=(pkt)=>mutate(cfg,(x,n)=>n===1?{...x,packets:[...x.packets,pkt]}:x),at=r=>r.decisions.find(q=>q.target===d.target);
 const unrelatedDuplicate=at(inject({...unrelated}));eq(unrelatedDuplicate, d,'unrelated duplicate must not poison target');
 const cited=B.packets.find(q=>used.has(q.id));ok(!!cited);const corrupt=at(inject({...cited}));ok(!corrupt.ids.includes('B'));ok(corrupt.sources[1].quality==='invalid-evidence');const future=at(inject({...cited,arrival:d.decision+1}));eq(future,d);const unknown=at(inject({...cited,arrival:NaN}));ok(!unknown.ids.includes('B'));const unrelatedUnknown=at(inject({...unrelated,arrival:NaN}));eq(unrelatedUnknown,d);
 const collision={...unrelated,epoch:raw.epoch,status:{...cited.status,reason:'collision'}};const ambiguous=at(inject(collision));ok(!ambiguous.ids.includes('B'));ok(ambiguous.sources[1].quality==='invalid-evidence');
}
console.log(JSON.stringify({checks}));