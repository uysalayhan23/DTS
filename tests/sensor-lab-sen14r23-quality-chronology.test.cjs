'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,msg)=>{assert.ok(v,msg);checks++},eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg),original=R22.simulate,E=1e-8;
const edit=(r,i,f)=>({...r,decisions:r.decisions.flatMap((q,k)=>k===i?f(q):[q])});
const quality=(q,reason='ai',t=q.target,decision=q.decision,extra={})=>({...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,decision,qualityBlock:{reason,t,...extra}});
function mutate(cfg,fn){let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}}
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:''});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true,auditMajority:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>0);const d=base.decisions[i],at=r=>r.decisions.find(q=>q.target===d.target);
 const blocked=q=>{ok(q.kind==='invalid-evidence'&&q.reason==='shared-quality-provenance');ok(!q.qualityBlock&&q.plc===null&&q.plcU===null&&q.u===null&&q.residual===null);ok(q.ids.length===0&&q.events.length===0&&q.flag==='unavailable');if(auditUncertainty)ok(q.plcBudgetProof.status==='invalid'&&q.plcBudgetProof.plcStandard===null);};
 for(const reverse of [false,true]){
  for(const source of [0,1,2]){
   const run=mutate(cfg,(r,n)=>n===source?edit(r,i,q=>{const b=quality(q),same={...b,qualityBlock:{t:b.qualityBlock.t,reason:b.qualityBlock.reason}},z=[q,b,same,b];return reverse?z.reverse():z}):r),x=at(run);ok(x.qualityBlock?.reason==='ai');eq(x.qualityEvidence.candidates.map(c=>c.id),['ABC'[source]],'same source exact semantic repeats must be one');ok(x.qualityEvidence.status==='verified');ok(Object.isFrozen(x.qualityEvidence.candidates)&&Object.isFrozen(x.qualityEvidence.candidates[0]));
   const el=ui(run,d.decision);ok(el('consensusReason').textContent.split('ABC'[source]+' / ai').length===2);
  }
  const distinct=at(mutate(cfg,(r,n)=>n===1||n===2?edit(r,i,q=>{const b=quality(q),z=[q,b,b];return reverse?z.reverse():z}):r));eq(distinct.qualityEvidence.candidates.map(c=>c.id),['B','C']);ok(distinct.qualityEvidence.status==='verified');
  const run=mutate(cfg,(r,n)=>n===1?edit(r,i,q=>{const z=[q,quality(q),quality(q,'dry',q.target+.2),quality(q,'dry',q.target+.2)];return reverse?z.reverse():z}):n===2?edit(r,i,q=>{const z=[q,quality(q,'excluded',q.target+.2),quality(q,'calibration',q.target+.4)];return reverse?z.reverse():z}):r),x=at(run);
  ok(x.qualityBlock?.reason==='ai'&&x.qualityEvidence.status==='verified');eq(x.qualityEvidence.candidates.map(c=>c.id),['B']);eq(x.qualityEvidence.laterEvents.map(g=>g.status),['conflict','verified']);eq(x.qualityEvidence.laterEvents[0].candidates.map(c=>c.reason),['dry','excluded']);ok(x.qualityEvidence.laterEvents[1].candidates[0].reason==='calibration');ok(x.u===null&&x.events.length===0);ok(Object.isFrozen(x.qualityEvidence.laterEvents)&&Object.isFrozen(x.qualityEvidence.laterEvents[0]));
  const el=ui(run,d.decision);ok(el('consensusReason').textContent.includes('Sonraki olaylar (ilk kararı değiştirmez)'));ok(el('consensusReason').textContent.includes('Çelişki: B / dry'));el('time').value=String(d.decision-2*E);el('time').oninput();ok(!el('consensusReason').textContent.includes('Sonraki olaylar'));el('time').value=String(d.decision);el('time').oninput();ok(el('consensusReason').textContent.includes('Sonraki olaylar'));
  const future=at(mutate(cfg,(r,n)=>n===1?edit(r,i,q=>{const z=[q,quality(q),quality(q,'dry',q.decision+.25,q.decision+.5)];return reverse?z.reverse():z}):r));ok(future.qualityBlock?.reason==='ai');ok(!future.qualityEvidence.laterEvents);
  const chain=at(mutate(cfg,(r,n)=>n===1?edit(r,i,q=>{const z=[q,quality(q),quality(q,'ai',q.target+.75*E),quality(q,'dry',q.target+1.5*E)];return reverse?z.reverse():z}):r));ok(chain.qualityBlock?.reason==='ai'&&chain.qualityEvidence.candidates.length===2);ok(chain.qualityEvidence.laterEvents.length===1&&chain.qualityEvidence.laterEvents[0].candidates[0].reason==='dry');
 }
 for(const source of [0,1,2]){
  for(const f of [q=>({...quality(q),qualityBlock:null}),q=>quality(q,'bad-reason'),q=>({...quality(q),ids:[1]}),q=>quality(q,'ai',q.decision+.1),q=>({...quality(q),u:1}),q=>quality(q,'ai',q.target,q.decision,{liveQuality:'low'}),q=>quality(q,'reference',q.target-.1)]){
   const run=mutate(cfg,(r,n)=>n===source?edit(r,i,q=>[f(q)]):r),x=at(run);blocked(x);eq(x.qualityEvidence.uncertainSources,['ABC'[source]]);ok(x.qualityEvidence.candidates.length===0);const el=ui(run,d.decision);ok(el('consensusReason').textContent.includes('Belirsiz kaynak: '+'ABC'[source]));
  }
 }
 for(const source of [1,2]){
  const untimed=at(mutate(cfg,(r,n)=>n===source?edit(r,i,q=>[quality(q,'ai',q.target,NaN)]):r));blocked(untimed);eq(untimed.qualityEvidence.uncertainSources,['ABC'[source]]);
  const late=at(mutate(cfg,(r,n)=>n===source?edit(r,i,q=>[quality(q,'ai',q.target,q.decision+.1)]):r));ok(!late.qualityEvidence&&!late.qualityBlock);eq(late.ids,['A','B','C'].filter((_,j)=>j!==source));
 }
 const validLocal=at(mutate(cfg,(r,n)=>n===1?edit(r,i,q=>[quality(q,'reference')]):r));ok(!validLocal.qualityBlock&&!validLocal.qualityEvidence);eq(validLocal.ids,['A','C']);
 const mixed=at(mutate(cfg,(r,n)=>n===1?edit(r,i,q=>[quality(q)]):n===2?edit(r,i,q=>[quality(q,'bad-reason')]):r));ok(mixed.qualityBlock?.reason==='ai'&&mixed.qualityEvidence.status==='verified');eq(mixed.qualityEvidence.uncertainSources,['C']);ok(mixed.u===null);
}
console.log(JSON.stringify({checks}));
