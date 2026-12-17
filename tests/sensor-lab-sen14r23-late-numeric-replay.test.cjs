'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),fs=require('node:fs'),path=require('node:path');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const uiCode=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',uiCode)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty},base=M.simulate(cfg),tail=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>12),late=tail.decision+.01;
 const make=patch=>mutate(cfg,(r,n)=>n===0?{...r,decisions:r.decisions.filter(q=>q.target<=tail.target)}:n===1?edit(r,tail.target,q=>patch({...q,decision:late})):r);
 const record=run=>run.horizonRemainder.terminalReferences.records.find(x=>x.id==='B');
 const good=make(q=>[q]),b=record(good),last=good.decisions.at(-1);
 eq(last.target,tail.target);eq(last.decision,tail.decision);ok(!last.ids.includes('B'));eq(b.status,'not-yet-observed');eq(b.subsequent.status,'verified-reference');eq(b.subsequent.replay.status,'verified');ok(Object.isFrozen(b.subsequent.replay)&&Object.isFrozen(b.subsequent.replay.weights));
 for(const change of [q=>({...q,value:q.value+1}),q=>({...q,epoch:undefined}),q=>({...q,ids:[]})]){const bad=record(make(q=>[change(q)]));eq(bad.subsequent.status,'invalid-evidence');}
 for(const change of [q=>({...q}),q=>({...q,decision:late+.01}),q=>({...q,decision:NaN}),q=>({...q,decision:-1})]){const bad=record(make(q=>[q,change(q)]));eq(bad.subsequent.status,'ambiguous-record');ok(!bad.subsequent.replay);}
 const future=record(make(q=>[q,{...q,decision:M.duration+1}]));eq(future.subsequent.status,'verified-reference');eq(future.subsequent.replay.status,'verified');
 const end=ui(good,M.duration)('anchorDiagnostics').textContent;ok(end.includes('Sonraki gözlem'));ok(end.includes('Doğrulanmış referans'));
 ok(!ui(good,tail.decision)('anchorDiagnostics').textContent.includes('Sonraki gözlem'));
 const tamper=patch=>({...good,horizonRemainder:{...good.horizonRemainder,terminalReferences:{...good.horizonRemainder.terminalReferences,records:good.horizonRemainder.terminalReferences.records.map(x=>x.id==='B'?{...x,subsequent:patch(x.subsequent)}:x)}}});
 for(const change of [x=>({...x,decision:M.duration+1}),x=>({...x,decision:M.duration+1e-9}),x=>({...x,decision:NaN}),x=>({...x,decision:tail.decision}),x=>({...x,replay:undefined}),x=>({...x,replay:{status:'invalid'}})])ok(!ui(tamper(change),M.duration+10)('anchorDiagnostics').textContent.includes('Sonraki gözlem'));
 ok(!ui(good,Infinity)('anchorDiagnostics').textContent.includes('Sonraki gözlem'));eq(ui(good,M.duration+10)('clock').textContent,M.duration.toFixed(2)+' s');
}
console.log(JSON.stringify({checks}));