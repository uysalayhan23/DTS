'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),fs=require('node:fs'),path=require('node:path');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++,p);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',js)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el;}
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty,auditPacketContext:true,auditMatch:true,auditReferenceBudget:true},base=M.simulate(cfg),d=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>8),at=r=>r.decisions.find(q=>q.target===d.target),B=base.runs[1],raw=B.decisions.find(q=>q.target===d.target),cited=B.packets.find(q=>raw.ids.includes(q.id)),other=B.packets.find(q=>!raw.ids.includes(q.id)&&q.arrival<=d.decision&&q.status?.reason===null);
 ok(!!cited&&!!other);const collision={...other,epoch:raw.epoch,status:{...cited.status,reason:'collision'}};
 const store=q=>new Map([[cited.id,cited],[q.id,q]]),proof=q=>M.packetProof({...raw,ids:[cited.id]},store(q),d.decision)[0];
 eq(proof(collision).reason,'collision');eq(M.packetProof({...raw,ids:[cited.id]},new Map([[cited.id,cited],[other.id+100000,collision]]),d.decision)[0].reason,'collision-metadata');for(const q of [{...collision,arrival:-1},{...collision,arrival:NaN},{...collision,status:{...collision.status,bt:NaN}},{...collision,status:{...collision.status,stamp:null}},{...collision,epoch:null},{...collision,status:{...collision.status,version:null}},{...collision,drop:'false'}])eq(proof(q).reason,'collision-metadata');
 for(const q of [{...collision,arrival:d.decision+1},{...collision,epoch:raw.epoch+1},{...collision,status:{...collision.status,stamp:cited.status.stamp+1}},{...collision,drop:true}])ok(proof(q).verified);
 const aDup=q=>[q,{...q,decision:q.decision+.1}];
 const unsupported=mutate(cfg,(x,n)=>n===0?edit(x,d.target,aDup):n===2?edit(x,d.target,()=>[]):{...x,packets:x.packets.map(q=>q.id===cited.id?{...q,arrival:d.decision+.5}:q)});
 ok(!at(unsupported));eq(unsupported.anchorDiagnostics.find(x=>x.target===d.target).reason,'conflicting-anchor-clock');
 const lateClaim=mutate(cfg,(x,n)=>n===0?edit(x,d.target,aDup):n===2?edit(x,d.target,()=>[]):edit(x,d.target,q=>[q,{...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,decision:M.duration+1,qualityBlock:{reason:'reference',t:M.duration+.5}}]));ok(!at(lateClaim));
 const supported=mutate(cfg,(x,n)=>n===0?edit(x,d.target,aDup):n===2?edit(x,d.target,()=>[]):x);eq(at(supported).anchorClockSupport,['B']);
 const tail=base.decisions.at(-1),quality=q=>({...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,qualityBlock:{reason:'reference',t:q.target}});
 const end=mutate(cfg,(x,n)=>n===1?edit(x,tail.target,q=>[quality(q)]):n===2?edit(x,tail.target,()=>[]):x),terminal=end.horizonRemainder.terminalReferences;
 eq(terminal.records.filter(q=>q.id!=='A').map(q=>[q.id,q.status]),[['B','reference-block'],['C','unobserved']]);const baselineA=base.horizonRemainder?.terminalReferences?.records.find(q=>q.id==='A')??null;eq(terminal.records.find(q=>q.id==='A')??null,baselineA,'independent A reference condition remains visible');ok(Object.isFrozen(terminal)&&terminal.records.every(Object.isFrozen));ok(end.decisions.length===base.decisions.length);ok(ui(end,M.duration)('anchorDiagnostics').textContent.includes('Terminal referans gözlemleri'));
}
console.log(JSON.stringify({checks}));