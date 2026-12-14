'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,msg)=>{assert.ok(v,msg);checks++},eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg),original=R22.simulate;
function mutate(cfg,fn){let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}}
const duplicate=(r,i,f,reverse)=>({...r,decisions:r.decisions.flatMap((q,k)=>k===i?(reverse?[f(q),q]:[q,f(q)]):[q])});
const quality=(q,reason='ai')=>({...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,qualityBlock:{reason,t:q.target}});
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditMatch:true,auditPacketContext:true,auditMajority:true,auditReferenceBudget:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>0);const d=base.decisions[i];
 const at=r=>r.decisions.find(q=>q.target===d.target);
 const unavailable=(q)=>{ok(q.ids.length===0);ok(q.u===null&&q.plcU===null&&q.residual===null&&q.flag==='unavailable');ok(q.events.length===0);ok(q.sources.every(r=>r.quality!=='eligible'));if(auditUncertainty)ok(q.plcBudgetProof.plcStandard===null);};
 for(const source of [0,1,2,-1])for(const reverse of [false,true]){
  const all=source===-1,selected=n=>all||n===source;
  const mixed=at(mutate(cfg,(r,n)=>selected(n)?duplicate(r,i,q=>quality(q),reverse):r));unavailable(mixed);ok(mixed.qualityBlock?.reason==='ai'&&mixed.qualityBlock.t===d.target);ok(mixed.kind==='no-quorum');if(auditUncertainty)ok(mixed.plcBudgetProof.status==='quality-block');
  const local=at(mutate(cfg,(r,n)=>selected(n)?duplicate(r,i,q=>quality(q,'reference'),reverse):r));ok(!local.qualityBlock);eq(local.ids,all?[]:['A','B','C'].filter((_,j)=>j!==source),'local reference loss is not shared');
  const malformed=at(mutate(cfg,(r,n)=>selected(n)?duplicate(r,i,q=>({...quality(q),decision:NaN}),reverse):r));unavailable(malformed);ok(malformed.kind==='invalid-evidence'&&malformed.reason==='shared-quality-provenance'&&!malformed.qualityBlock&&malformed.plc===null);
  const future=at(mutate(cfg,(r,n)=>selected(n)?duplicate(r,i,q=>({...quality(q),decision:q.decision+1,qualityBlock:{reason:'ai',t:q.decision+0.5}}),reverse):r));ok(!future.qualityBlock);eq(future.ids,all?[]:['A','B','C'].filter((_,j)=>j!==source),'future quality cannot invent a current shared block');
  const broken=at(mutate(cfg,(r,n)=>selected(n)?duplicate(r,i,q=>({...q,decision:NaN}),reverse):r));ok(!broken.qualityBlock);eq(broken.ids,all?[]:['A','B','C'].filter((_,j)=>j!==source));if(all){unavailable(broken);ok(broken.plc===null);}
  const corrupt=at(mutate(cfg,(r,n)=>{if(!selected(n))return r;const id=r.decisions[i].ids[0],q=r.packets.find(p=>p.id===id);return {...r,packets:reverse?[{...q,arrival:NaN},...r.packets]:[...r.packets,{...q,arrival:NaN}]};}));eq(corrupt.ids,all?[]:['A','B','C'].filter((_,j)=>j!==source));if(all){unavailable(corrupt);ok(corrupt.plc===null);}else ok(corrupt.sources[source].quality==='invalid-evidence');
 }
 // Mixed valid common block and corrupt packets cannot be outvoted.
 for(const source of [0,1,2]){
  const y=at(mutate(cfg,(r,n)=>n===source?{...duplicate(r,i,q=>quality(q),true),packets:[...r.packets,{id:0,arrival:0}]}:r));unavailable(y);ok(y.qualityBlock?.reason==='ai');
 }
}
console.log(JSON.stringify({checks}));
