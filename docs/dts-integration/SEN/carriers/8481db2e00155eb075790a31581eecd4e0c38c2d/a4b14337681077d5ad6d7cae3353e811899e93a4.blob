'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),fs=require('node:fs'),path=require('node:path');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++,p);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true},base=M.simulate(cfg),d=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>8),at=r=>r.decisions.find(q=>q.target===d.target),B=base.runs[1],raw=B.decisions.find(q=>q.target===d.target),cited=B.packets.find(q=>raw.ids.includes(q.id)),other=B.packets.find(q=>!raw.ids.includes(q.id)&&q.arrival<=d.decision&&q.status?.reason===null);
 ok(!!cited&&!!other);
 const future={...cited,arrival:d.decision+1,status:{...cited.status,stamp:cited.status.stamp+10}},collision={...other,epoch:raw.epoch,status:{...cited.status,reason:'collision'}};
 for(const reverse of [false,true]){const r=mutate(cfg,(x,n)=>{if(n!==1)return x;const packets=reverse?[...x.packets,future,collision]:[future,collision,...x.packets];return {...x,packets};});ok(!at(r).ids.includes('B'),'visible cited variant collides even if first variant is future');ok(at(r).sources[1].quality==='invalid-evidence');}
 for(const reverse of [false,true]){const r=mutate(cfg,(x,n)=>n===1?{...x,packets:reverse?[...x.packets,future]:[future,...x.packets]}:x);eq(at(r),d,'future variant alone cannot poison earlier proof');}
 const aDup=q=>[q,{...q,decision:q.decision+.1}];
 const peerDup=mutate(cfg,(x,n)=>n===0?edit(x,d.target,aDup):n===1?edit(x,d.target,q=>[q,{...q,decision:q.decision+.2}]):edit(x,d.target,()=>[]));ok(!at(peerDup));eq(peerDup.anchorDiagnostics.find(x=>x.target===d.target).reason,'conflicting-anchor-clock');
 const invalidPeer=mutate(cfg,(x,n)=>n===0?edit(x,d.target,aDup):n===1?edit(x,d.target,q=>[{...q,qualityBlock:{reason:'ai',t:q.target}}]):edit(x,d.target,()=>[]));ok(!at(invalidPeer));
 const validPeer=mutate(cfg,(x,n)=>n===0?edit(x,d.target,aDup):n===2?edit(x,d.target,()=>[]):x);eq(at(validPeer).anchorClockSupport,['B']);ok(Object.isFrozen(at(validPeer).anchorClockSupport));
 const tail=base.decisions.at(-1),end=mutate(cfg,(x,n)=>n===1?edit(x,tail.target,()=>[]):n===2?edit(x,tail.target,q=>[{...q,decision:NaN}]):x),e=end.horizonRemainder;
 eq(e.terminalObservation,{target:tail.target,decision:tail.decision,status:'incomplete-observation',unobservedSources:['B'],invalidTimeSources:['C']});ok(Object.isFrozen(e.terminalObservation));eq(e.unknownEvidence,[]);ok(end.decisions.length===base.decisions.length);ok(ui(end,M.duration)('anchorDiagnostics').textContent.includes('Son tamamlanmış kararda eksik gözlem'));ok(!ui(end,M.duration-.1)('anchorDiagnostics').textContent.includes('Son tamamlanmış kararda eksik gözlem'));
}
console.log(JSON.stringify({checks}));