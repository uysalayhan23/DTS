'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,msg)=>{assert.ok(v,msg);checks++},eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg),original=R22.simulate,E=1e-8;
const edit=(r,i,f)=>({...r,decisions:r.decisions.flatMap((q,k)=>k===i?f(q):[q])});
const quality=(q,reason='ai',t=q.target,decision=q.decision)=>({...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,decision,qualityBlock:{reason,t}});
function mutate(cfg,fn){let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}}
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.html'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true,auditMajority:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>0);const d=base.decisions[i],at=r=>r.decisions.find(q=>q.target===d.target);
 ok(!base.anchorDiagnostics);
 for(const [fn,reason,sources] of [[()=>[],'missing-anchor',['B','C']],[q=>[{...q,decision:NaN}],'invalid-anchor-time',['A','B','C']],[q=>[{...q,decision:Infinity}],'invalid-anchor-time',['A','B','C']],[q=>[{...q,decision:-1}],'invalid-anchor-time',['A','B','C']],[q=>[{...q,decision:q.target-.1}],'invalid-anchor-time',['A','B','C']],[q=>[quality(q,'ai',q.target,NaN)],'invalid-anchor-time',['A','B','C']]]){
  const r=mutate(cfg,(x,n)=>n===0?edit(x,i,fn):n===1?edit(x,i,q=>[quality(q)]):x);ok(!at(r),'no invented deadline');ok(r.anchorDiagnostics?.length===1,'missing or invalid anchor must be diagnosed');const gap=r.anchorDiagnostics[0];eq(gap,{target:d.target,decision:null,reason,qualityStatus:'unobservable',targetSources:sources});ok(Object.isFrozen(gap)&&Object.isFrozen(gap.targetSources));eq(r.decisions.filter(q=>q.target<d.target),base.decisions.slice(0,i));ok(r.decisions.length===base.decisions.length-1);
  const el=ui(r,d.target-2*E);ok(el('anchorDiagnostics').hidden&&el('anchorDiagnostics').textContent==='');el('time').value=String(d.target);el('time').oninput();ok(!el('anchorDiagnostics').hidden);ok(el('anchorDiagnostics').textContent.includes('karar zamanı bilinmiyor'));ok(el('anchorDiagnostics').textContent.includes('kalite gözlemlenemedi'));ok(el('anchorDiagnostics').textContent.includes('son tamamlanmış karar'));ok(!el('anchorDiagnostics').textContent.includes('Ortak AI engeli'));el('time').value=String(d.target-2*E);el('time').oninput();ok(el('anchorDiagnostics').hidden);
 }
 const inversion=mutate(cfg,(r,n)=>n===0?edit(r,i,q=>[{...q,decision:r.decisions[i+1].decision+.5}]):r);const following=base.decisions[i+1];ok(!inversion.decisions.some(q=>q.target===following.target));ok(inversion.anchorDiagnostics.some(g=>g.target===following.target&&g.reason==='noncausal-anchor-time'&&g.decision===null));ok(inversion.decisions.every((q,k,a)=>k===0||q.decision>=a[k-1].decision));
 for(const source of [1,2]){
  const id='ABC'[source],remain=['A','B','C'].filter(x=>x!==id);
  for(const f of [()=>[],q=>[quality(q,'ai',q.target,q.decision+.1)],q=>[quality(q,'bad-reason',q.target,q.decision+.1)]]){
   const r=mutate(cfg,(x,n)=>n===source?edit(x,i,f):x),x=at(r);eq(x.ids,remain);ok(!x.qualityEvidence&&!x.qualityBlock);eq(x.qualityObservation,{unobservedSources:[id],invalidTimeSources:[]});ok(ui(r,d.decision)('consensusReason').textContent.includes('gözlemlenemeyen kaynak: '+id));
  }
  const r=mutate(cfg,(x,n)=>n===source?edit(x,i,q=>[quality(q,'bad-reason')]):x),x=at(r);ok(x.reason==='shared-quality-provenance'&&x.plcU===null);ok(!x.qualityObservation);eq(x.qualityEvidence.uncertainSources,[id]);ok(ui(r,d.decision)('consensusReason').textContent.includes('Belirsiz kaynak: '+id));
  const untimed=at(mutate(cfg,(x,n)=>n===source?edit(x,i,q=>[quality(q,'ai',q.target,NaN)]):x));ok(untimed.reason==='shared-quality-provenance');eq(untimed.qualityObservation,{unobservedSources:[],invalidTimeSources:[id]});
  const badMeasure=at(mutate(cfg,(x,n)=>n===source?edit(x,i,q=>[{...q,decision:NaN}]):x));eq(badMeasure.ids,remain);ok(!badMeasure.qualityEvidence);eq(badMeasure.qualityObservation,{unobservedSources:[],invalidTimeSources:[id]});
 }
 for(const [early,late] of [[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]]){
  const r=mutate(cfg,(x,n)=>n===early?edit(x,i,q=>[quality(q)]):n===late?edit(x,i,q=>[quality(q,'dry',q.target+.2)]):x),x=at(r);ok(x.qualityBlock?.reason==='ai'&&x.qualityEvidence?.status==='verified');eq(x.qualityEvidence.candidates.map(q=>q.id),['ABC'[early]]);eq(x.qualityEvidence.laterEvents.map(g=>g.status),['verified']);eq(x.qualityEvidence.laterEvents[0].candidates.map(q=>q.id),['ABC'[late]]);ok(x.u===null&&x.plcU===null);ok(ui(r,d.decision)('consensusReason').textContent.includes('Sonraki olaylar (ilk kararı değiştirmez)'));
 }
 const mixed=at(mutate(cfg,(x,n)=>n===1?edit(x,i,()=>[]):n===2?edit(x,i,q=>[quality(q,'bad-reason')]):x));ok(mixed.reason==='shared-quality-provenance');eq(mixed.qualityEvidence.uncertainSources,['C']);eq(mixed.qualityObservation.unobservedSources,['B']);
}
ok(html.includes('id="anchorDiagnostics"'));console.log(JSON.stringify({checks}));
