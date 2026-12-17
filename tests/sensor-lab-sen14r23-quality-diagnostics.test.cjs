'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,msg)=>{assert.ok(v,msg);checks++},eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg),original=R22.simulate,E=1e-8;
const duplicate=(r,i,f,reverse)=>({...r,decisions:r.decisions.flatMap((q,k)=>k===i?(reverse?[f(q),q]:[q,f(q)]):[q])});
const quality=(q,reason='ai',t=q.target,decision=q.decision,extra={})=>({...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,decision,qualityBlock:{reason,t,...extra}});
function mutate(cfg,fn){let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}}
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:''});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true,auditMajority:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>0);const d=base.decisions[i],at=r=>r.decisions.find(q=>q.target===d.target);
 const blocked=(q,reason)=>{ok(q.kind==='invalid-evidence'&&q.reason===reason,reason);ok(!q.qualityBlock&&q.plc===null&&q.plcU===null&&q.u===null&&q.residual===null);ok(q.ids.length===0&&q.events.length===0&&q.flag==='unavailable');ok(q.sources.every(r=>r.quality!=='eligible'));if(auditUncertainty)ok(q.plcBudgetProof.status==='invalid'&&q.plcBudgetProof.plcStandard===null);};
 for(const reverse of [false,true])for(const offset of [0,E/2,2*E]){
  const run=mutate(cfg,(r,n)=>n===1?duplicate(r,i,q=>quality(q,'ai'),reverse):n===2?duplicate(r,i,q=>quality(q,'dry',q.target+offset),!reverse):r),y=at(run);
  if(offset<=E){blocked(y,'shared-quality-conflict');ok(y.qualityEvidence.status==='conflict');eq(y.qualityEvidence.candidates.map(x=>x.id),['B','C']);const el=ui(run,d.decision);ok(el('consensusReason').textContent.includes('çelişen ortak kalite'));ok(el('consensusReason').textContent.includes('B / ai')&&el('consensusReason').textContent.includes('C / dry'));ok(el('plcBudgetStatus').textContent.includes('çelişkisi'));ok(el('packetProof').innerHTML.includes('birleşimde kullanılmadı'));ok(el('matchProof').innerHTML.includes('birleşimde kullanılmadı'));ok(el('referenceBudgetProof').innerHTML.includes('birleşimde kullanılmadı'));el('time').value=String(d.decision-2*E);el('time').oninput();ok(!el('consensusReason').textContent.includes('çelişen ortak kalite'));el('time').value=String(d.decision);el('time').oninput();ok(el('consensusReason').textContent.includes('çelişen ortak kalite'));}
  else {ok(y.qualityBlock?.reason==='ai');ok(y.qualityEvidence.status==='verified');eq(y.qualityEvidence.candidates.map(x=>x.id),['B']);}
 }
 for(const reverse of [false,true]){
  const different=at(mutate(cfg,(r,n)=>n===1?duplicate(r,i,q=>quality(q,'ai',q.target,q.decision,{liveQualityBlock:'live-invalid',liveQuality:'low'}),reverse):n===2?duplicate(r,i,q=>quality(q,'ai',q.target,q.decision,{liveQualityBlock:'live-invalid',liveQuality:'high'}),!reverse):r));blocked(different,'shared-quality-conflict');
  const identical=at(mutate(cfg,(r,n)=>n===1||n===2?duplicate(r,i,q=>quality(q,'ai'),reverse):r));ok(identical.qualityBlock?.reason==='ai'&&identical.qualityEvidence.status==='verified');
  for(const [delta,extra,expect] of [[0,0,'verified'],[E/2,0,'verified'],[2*E,0,'future'],[E/2,E,'uncertain'],[0,2*E,'uncertain']]){
   const run=mutate(cfg,(r,n)=>n===1?duplicate(r,i,q=>quality(q,'ai',q.decision+delta+extra,q.decision+delta),reverse):r),y=at(run);
   if(expect==='verified'){ok(y.qualityBlock?.reason==='ai'&&y.qualityEvidence.status==='verified');}
   else if(expect==='future'){ok(!y.qualityBlock&&!y.qualityEvidence);eq(y.ids,['A','C']);}
   else {blocked(y,'shared-quality-provenance');eq(y.qualityEvidence.uncertainSources,['B']);const el=ui(run,d.decision);ok(el('consensusReason').textContent.includes('gerçek AI arızası'));ok(el('consensusReason').textContent.includes('Belirsiz kaynak: B'));ok(el('plcBudgetStatus').textContent.includes('belirsiz'));ok(el('packetProof').innerHTML.includes('birleşimde kullanılmadı'));}
  }
  const poisoned=mutate(cfg,(r,n)=>n===1?duplicate(r,i,q=>quality(q,'ai',q.target,q.decision,{liveQualityBlock:'live-invalid',liveQuality:'<img src=x onerror=alert(1)>'}),reverse):r);const el=ui(poisoned,d.decision);ok(!el('evidence').innerHTML.includes('<img'));ok(el('evidence').innerHTML.includes('&lt;img'));ok(el('consensusReason').textContent.includes('<img'));
 }
 // Singleton claims also cannot cross the anchor deadline through a double epsilon.
 const singleton=at(mutate(cfg,(r,n)=>n===1?{...r,decisions:r.decisions.map((q,k)=>k===i?quality(q,'ai',q.decision+1.5*E,q.decision+0.5*E):q)}:r));blocked(singleton,'shared-quality-provenance');
}
console.log(JSON.stringify({checks}));
