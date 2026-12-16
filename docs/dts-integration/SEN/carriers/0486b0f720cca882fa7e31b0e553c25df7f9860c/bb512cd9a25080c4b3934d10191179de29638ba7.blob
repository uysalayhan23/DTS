'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),fs=require('node:fs'),path=require('node:path');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),original=R22.simulate;
const mutate=(cfg,fn)=>{let n=0;try{R22.simulate=p=>fn(original(p),n++);return M.simulate(cfg);}finally{R22.simulate=original;}};
const edit=(r,t,fn)=>({...r,decisions:r.decisions.flatMap(q=>q.target===t?fn(q):[q])});
const uiCode=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
function ui(run,time){const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?String(time):'',textContent:'',innerHTML:'',hidden:false});return nodes.get(id)};new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',uiCode)({...M,simulate:()=>run},{getElementById:el,querySelectorAll:()=>[]},()=>1,()=>{});return el('anchorDiagnostics').textContent;}
for(const auditUncertainty of [false,true]){
 const cfg={auditUncertainty},base=M.simulate(cfg),tail=base.decisions.find(q=>q.kind==='fused'&&q.ids.length===3&&q.target>12),late=tail.decision+.01;
 const make=(patch,packetPatch)=>mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;const raw=r.decisions.find(q=>q.target===tail.target),next=edit(r,tail.target,q=>patch({...q,decision:late}));return packetPatch?{...next,packets:next.packets.map(p=>p.id===raw.ids[0]?packetPatch(p):p)}:next;});
 const record=run=>run.horizonRemainder.terminalReferences.records.find(x=>x.id==='B');
 const good=make(q=>[q]),b=record(good),e=b.subsequent.evidence,last=good.decisions.at(-1);
 eq(b.subsequent.status,'verified-reference');eq(e.id,'B');eq(e.target,tail.target);eq(e.anchorDecision,tail.decision);eq(e.decision,late);eq(e.horizon,M.duration);ok(Object.isFrozen(e)&&Object.isFrozen(e.packetIds)&&Object.isFrozen(e.arrivals)&&Object.isFrozen(e.stamps));ok(!last.ids.includes('B'));eq(last.decision,tail.decision);ok(ui(good,M.duration).includes('Doğrulanmış referans'));
 const outside=record(make(q=>[{...q,decision:M.duration+1e-9}]));ok(!outside.subsequent);
 const duplicateOutside=record(make(q=>[q,{...q,decision:M.duration+1e-9}]));eq(duplicateOutside.subsequent.status,'verified-reference');
 for(const delta of [1e-9,.001,1]){const bad=record(make(q=>[q],p=>({...p,arrival:late+delta})));eq(bad.subsequent.status,'invalid-evidence');ok(!bad.subsequent.evidence);}
 const exactly=record(make(q=>[q],p=>({...p,arrival:late})));eq(exactly.subsequent.status,'verified-reference');
 const tamper=patch=>({...good,horizonRemainder:{...good.horizonRemainder,terminalReferences:{...good.horizonRemainder.terminalReferences,records:good.horizonRemainder.terminalReferences.records.map(x=>x.id==='B'?{...x,subsequent:patch(x.subsequent)}:x)}}});
 for(const patch of [s=>({...s,evidence:undefined}),s=>({...s,evidence:{...s.evidence,id:'C'}}),s=>({...s,evidence:{...s.evidence,target:e.target+1}}),s=>({...s,evidence:{...s.evidence,anchorDecision:e.anchorDecision+.01}}),s=>({...s,evidence:{...s.evidence,decision:e.decision+.01}}),s=>({...s,evidence:{...s.evidence,horizon:e.horizon+1}}),s=>({...s,evidence:{...s.evidence,epoch:-1}}),s=>({...s,evidence:{...s.evidence,version:0}}),s=>({...s,evidence:{...s.evidence,packetIds:[0]}}),s=>({...s,evidence:{...s.evidence,arrivals:e.arrivals.map(()=>late+1e-9)}}),s=>({...s,evidence:{...s.evidence,stamps:e.stamps.map(()=>late+1e-9)}}),s=>({...s,replay:{...s.replay,weights:s.replay.weights.map(()=>NaN)}}),s=>({...s,replay:{...s.replay,value:NaN}}),s=>({...s,replay:{...s.replay,bound:-1}})])ok(!ui(tamper(patch),M.duration).includes('Sonraki gözlem'));
 // Coherent but false numeric summaries must not survive the raw-source replay.
 for(const patch of [s=>({...s,replay:{...s.replay,value:s.replay.value+1}}),s=>({...s,replay:{...s.replay,bound:s.replay.bound+1}}),s=>({...s,replay:{...s.replay,bt:s.replay.bt+1}}),s=>({...s,evidence:{...s.evidence,packetIds:s.evidence.packetIds.map(k=>k+100000)}}),s=>({...s,evidence:{...s.evidence,epoch:s.evidence.epoch+1}})])ok(!ui(tamper(patch),M.duration).includes('Sonraki gözlem'),'coherent forged summary');
 const collisionRun=arrival=>mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;const raw=r.decisions.find(q=>q.target===tail.target),q=r.packets.find(z=>z.id===raw.ids[0]),id=Math.max(...r.packets.map(z=>z.id))+1;return {...edit(r,tail.target,z=>[{...z,decision:late}]),packets:[...r.packets,{...q,id,arrival,status:{...q.status,reason:'collision'}}]};});
 const future=collisionRun(late+1e-9),observed=collisionRun(late);eq(record(future).subsequent.status,'verified-reference','strict future collision');eq(record(observed).subsequent.status,'invalid-evidence','observed collision');ok(ui(future,M.duration).includes('Doğrulanmış referans'));
 const payload=e.payloads;ok(Object.isFrozen(payload)&&payload.every(Object.isFrozen));ok(!ui(tamper(s=>({...s,evidence:{...s.evidence,payloads:payload.map((q,i)=>i? q:{...q,value:q.value+1})}})),M.duration).includes('Sonraki gözlem'));
 const rawTamper={...good,runs:good.runs.map((r,i)=>i!==1?r:{...r,packets:r.packets.map(q=>q.id===e.packetIds[0]?{...q,value:q.value+1}:q)})};ok(!ui(rawTamper,M.duration).includes('Sonraki gözlem'),'raw packet disagreement');
 // Model-owned run identity must bind the independently replayed immutable ledger.
 ok(Object.isFrozen(good)&&Object.isFrozen(good.p)&&Object.isFrozen(good.runs)&&Object.isFrozen(good.runs[1].packets)&&Object.isFrozen(good.runs[1].decisions));
 ok(good.runs[1].packets.every(q=>Object.isFrozen(q)&&(!q.status||Object.isFrozen(q.status))));
 const terminal=good.horizonRemainder.terminalReferences;
 ok(!M.verifySubsequentEvidence({...good},terminal,b,M.duration),'foreign run copy');
 ok(!M.verifySubsequentEvidence({...good,p:{...good.p,maxSlope:good.p.maxSlope+1}},terminal,b,M.duration),'foreign parameters');
 ok(!M.verifySubsequentEvidence(good,{...terminal},b,M.duration),'foreign terminal');
 ok(!M.verifySubsequentEvidence(good,terminal,{...b},M.duration),'foreign record');
 const own=make(q=>[q]),ot=own.horizonRemainder.terminalReferences,ob=record(own),schedule=R22.decisionSchedule;let calls=0;
 try{R22.decisionSchedule=(...args)=>{calls++;return schedule(...args);};for(let j=0;j<25;j++)ok(M.verifySubsequentEvidence(own,ot,ob,M.duration));eq(calls,1,'only one independent full ledger replay over 25 checks');ok(!M.verifySubsequentEvidence({...own},ot,ob,M.duration));eq(calls,1);}
 finally{R22.decisionSchedule=schedule;}
 const variant=(kind,arrival,reverse=false)=>mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;const raw=r.decisions.find(q=>q.target===tail.target),q=r.packets.find(z=>z.id===raw.ids[0]),newId=Math.max(...r.packets.map(z=>z.id))+1;let added=kind==='cited'?{...q,arrival}:kind==='anonymous'?{...q,id:0,arrival}:kind==='unknown-collision'?{...q,id:newId,arrival,status:{...q.status,reason:'collision'}}:{...q,id:newId,arrival,status:{...q.status,reason:'collision',version:q.status.version+1}};return {...edit(r,tail.target,z=>[{...z,decision:late}]),packets:reverse?[added,...r.packets]:[...r.packets,added]};});
 for(const reverse of [false,true]){
  for(const kind of ['cited','anonymous','unknown-collision']){eq(record(variant(kind,late+1e-9,reverse)).subsequent.status,'verified-reference',kind+' future');eq(record(variant(kind,late,reverse)).subsequent.status,'invalid-evidence',kind+' exact');eq(record(variant(kind,NaN,reverse)).subsequent.status,'invalid-evidence',kind+' unknown');}
  eq(record(variant('foreign-context',NaN,reverse)).subsequent.status,'verified-reference','unrelated unknown collision');
 }
 // All subsequent statuses require the same owner and independent replay.
 const quality=(q,reason)=>({...q,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,boundAssumptionValid:undefined,asymmetryViolationIds:undefined,qualityBlock:{reason,t:q.target}});
 for(const [patch,status] of [[q=>[quality(q,'reference')],'reference-block'],[q=>[quality(q,'ai')],'shared-measurement-block'],[q=>[q,{...q,decision:q.decision+.01}],'ambiguous-record'],[q=>[{...q,value:q.value+1}],'invalid-evidence']]){
  const owned=make(patch),t=owned.horizonRemainder.terminalReferences,x=record(owned);
  eq(x.subsequent.status,status);ok(M.verifyTerminalRecord(owned,t,x,M.duration));ok(M.verifySubsequentEvidence(owned,t,x,M.duration));ok(ui(owned,M.duration).includes('Sonraki gözlem'));
  for(const forged of [{...owned},{...owned,horizonRemainder:{...owned.horizonRemainder,terminalReferences:{...t,records:t.records.map(y=>y===x?{...y,subsequent:{...y.subsequent,status:'reference-block'}}:y)}}}]){
   ok(!ui(forged,M.duration).includes('Sonraki gözlem'),'foreign nonnumeric summary');
  }
  ok(!M.verifyTerminalRecord(owned,t,{...x},M.duration));ok(!M.verifySubsequentEvidence(owned,t,{...x},M.duration));
 }
 let getterCalls=0;
 const badInputs=[q=>Object.defineProperty({...q},'extra',{enumerable:true,get(){getterCalls++;return 1;}}),q=>Object.assign(Object.create({hidden:1}),q),q=>Object.defineProperty({...q},'hidden',{value:1}),q=>({...q,[Symbol('hidden')]:1}),q=>{const copy={...q};copy.extra=copy;return copy;}];
 for(const patch of badInputs){const bad=make(q=>[q],patch),t=bad.horizonRemainder.terminalReferences,x=record(bad);ok(!M.verifyTerminalRecord(bad,t,x,M.duration),'malformed snapshot boundary');ok(!ui(bad,M.duration).includes('Sonraki gözlem'));}
 eq(getterCalls,0,'unused accessor not invoked');
 const missing=mutate(cfg,(r,n)=>n===0?{...r,decisions:r.decisions.filter(q=>q.target<=tail.target)}:n===1?edit(r,tail.target,()=>[]):r),mt=missing.horizonRemainder.terminalReferences,mx=record(missing);
 ok(M.verifyTerminalRecord(missing,mt,mx,M.duration));ok(!mx.subsequent);ok(!M.verifyTerminalRecord({...missing},mt,mx,M.duration));
 let captured;const share=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;const packets=r.packets.map(q=>Object.freeze({...q,status:q.status&&Object.freeze({...q.status})}));captured=packets;return {...edit(r,tail.target,q=>[{...q,decision:late}]),packets};});
 ok(share.runs[1].packets!==captured);ok(share.runs[1].packets.every((q,i)=>q!==captured[i]&&Object.isFrozen(q)),'foreign frozen packet identity must not enter proof');eq(share.runs[1].packets,captured,'frozen packet values preserved');
 const other=make(q=>[q]),otherT=other.horizonRemainder.terminalReferences,otherB=record(other);
 ok(M.verifySubsequentEvidence(other,otherT,otherB,M.duration));ok(!M.verifySubsequentEvidence(other,terminal,b,M.duration),'cache not transferable');
 // Explicit reference-unavailable proof and per-run cache isolation.
 const unavailable=make(q=>[{...q,kind:'missing',value:null,ids:[],bound:null,bt:null,u:null,qualityBlock:undefined,boundAssumptionValid:undefined,asymmetryViolationIds:undefined}]),ut=unavailable.horizonRemainder.terminalReferences,ux=record(unavailable);
 eq(ux.subsequent.status,'reference-unavailable');ok(M.verifyTerminalRecord(unavailable,ut,ux,M.duration));ok(M.verifySubsequentEvidence(unavailable,ut,ux,M.duration));ok(ui(unavailable,M.duration).includes('Referans kullanılamıyor'));ok(!M.verifySubsequentEvidence(good,ut,ux,M.duration));ok(!M.verifySubsequentEvidence(unavailable,terminal,b,M.duration));
 // Required-field accessors are rejected before use, not mistaken for lost packets.
 let requiredGetterCalls=0;
 for(const field of ['id','arrival','status','value']){
  const bad=make(q=>[q],q=>Object.defineProperty({...q},field,{enumerable:true,get(){requiredGetterCalls++;throw Error('getter');}})),t=bad.horizonRemainder.terminalReferences,x=record(bad);
  ok(bad.sourceInputDiagnostics.some(d=>d.id==='B'));ok(!M.verifyTerminalRecord(bad,t,x,M.duration));ok(!ui(bad,M.duration).includes('Sonraki gözlem'));ok(ui(bad,M.duration).includes('B / Kaynak kanıtı doğrulanamadı'));
 }
 const badDecision=make(q=>[Object.defineProperty({...q},'decision',{enumerable:true,get(){requiredGetterCalls++;throw Error('decision getter');}})]);ok(badDecision.sourceInputDiagnostics.some(d=>d.id==='B'));eq(requiredGetterCalls,0);
 // Browser JS cannot detect transparent proxies; observable throwing or conflicting
 // traps must fail closed, and unaffected peer sources remain available.
 for(const wrap of [q=>new Proxy(q,{get(t,k,r){if(k==='arrival')throw Error('trap');return Reflect.get(t,k,r);}}),q=>new Proxy(q,{get(t,k,r){return k==='arrival'?t.arrival+1:Reflect.get(t,k,r);}}),q=>new Proxy(q,{getOwnPropertyDescriptor(t,k){if(k==='value')throw Error('descriptor trap');return Reflect.getOwnPropertyDescriptor(t,k);}})]){
  const bad=make(q=>[q],wrap),t=bad.horizonRemainder.terminalReferences,x=record(bad);ok(bad.sourceInputDiagnostics.some(d=>d.id==='B'));ok(!M.verifyTerminalRecord(bad,t,x,M.duration));ok(!bad.decisions.at(-1).ids.includes('B'));ok(bad.decisions.at(-1).ids.includes('C'));
 }
 // A peer simulator may mutate a previously returned source before indexing.
 let held,initial;
 const stable=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n===1){const d=r.decisions.find(q=>q.target===tail.target);held=r.packets.find(q=>q.id===d.ids[0]);initial=held.value;return edit(r,tail.target,q=>[{...q,decision:late}]);}held.value+=500;return r;});
 const st=stable.horizonRemainder.terminalReferences,sx=record(stable);
 eq(sx.subsequent.status,'verified-reference');ok(M.verifySubsequentEvidence(stable,st,sx,M.duration));eq(stable.runs[1].packets.find(q=>q.id===held.id).value,initial);ok(held.value!==initial);
 held.value+=100;ok(M.verifySubsequentEvidence(stable,st,sx,M.duration));eq(stable.runs[1].packets.find(q=>q.id===held.id).value,initial);
 // A mutable Proxy agrees at capture then lies on subsequent reads. The
 // accepted descriptor value, not the next read, must drive historical/replay proof.
 let arrivalReads=0;
 const projected=make(q=>[q],q=>new Proxy(q,{get(t,k,r){if(k==='arrival'&&++arrivalReads>1)return M.duration+100;return Reflect.get(t,k,r);}}));
 const pt=projected.horizonRemainder.terminalReferences,px=record(projected);
 eq(px.subsequent.status,'verified-reference');ok(M.verifySubsequentEvidence(projected,pt,px,M.duration));eq(arrivalReads,1,'one foreign arrival read');eq(px.subsequent.evidence,b.subsequent.evidence);
 // Malformed source rejection is untimed; other peers and chronology survive.
 const malformed=make(q=>[q],q=>Object.defineProperty({...q},'arrival',{enumerable:true,get(){throw Error('must not run');}}));
 const diag=malformed.sourceInputDiagnostics.find(q=>q.id==='B');eq(diag.decision,null);eq(diag.scope,'source-ledger');eq(diag.detail,'descriptor');ok(Object.isFrozen(diag));ok(malformed.decisions.at(-1).ids.includes('C'));ok(ui(malformed,M.duration).includes('zamansız'));
 let errorTrapCalls=0;const foreignError=new Proxy({},{getOwnPropertyDescriptor(){errorTrapCalls++;throw Error('secondary trap');}});
 const trapRun=make(q=>[q],q=>new Proxy(q,{get(t,k,r){if(k==='arrival')throw foreignError;return Reflect.get(t,k,r);}}));
 eq(errorTrapCalls,0,'foreign thrown payload is never inspected');eq(trapRun.sourceInputDiagnostics.find(q=>q.id==='B').detail,'source-access-failure');
 // Cross-field mutation while reading the next field must not establish a
 // mixed-time packet. A hidden own evidence field is not a genuine omission.
 const rejection=(wrap,detail)=>{const bad=make(q=>[q],wrap),diag=bad.sourceInputDiagnostics?.find(x=>x.id==='B');eq(diag?.detail,detail);eq(diag?.decision,null);ok(!bad.decisions.at(-1).ids.includes('B'));ok(bad.decisions.at(-1).ids.includes('C'));};
 rejection(q=>new Proxy(q,{get(t,k,r){if(k==='status')t.arrival+=100;return Reflect.get(t,k,r);}}),'capture-mutation');
 rejection(q=>new Proxy(q,{get(t,k,r){if(k==='id')t.arrival+=100;return Reflect.get(t,k,r);}}),'read-mismatch');
 rejection(q=>new Proxy(q,{ownKeys:t=>Reflect.ownKeys(t).filter(k=>k!=='arrival')}),'omitted-evidence');
 rejection(q=>new Proxy(q,{ownKeys:t=>Reflect.ownKeys(t).filter(k=>k!=='arrival'),getOwnPropertyDescriptor(t,k){if(k==='arrival')return undefined;return Reflect.getOwnPropertyDescriptor(t,k);}}),'omitted-evidence');
 rejection(q=>{let extra={};for(let i=0;i<70;i++)extra={extra};return {...q,extra};},'ledger-depth');
 rejection(q=>({...q,extra:new Array(1000001)}),'ledger-length');
 // Private assignment preserves null prototypes, sparse nested diagnostics and
 // foreign values without retaining the original object identity.
 const safe=make(q=>[q],q=>Object.assign(Object.create(null),q,{extra:[,1]})),safeT=safe.horizonRemainder.terminalReferences,safeX=record(safe);
 eq(safeX.subsequent.status,'verified-reference');ok(M.verifySubsequentEvidence(safe,safeT,safeX,M.duration));
 // Alias first seen through a neutral property must still validate the
 // nested packet status role, including hidden own evidence.
 const aliasHidden=make(q=>[q],q=>{const status=new Proxy({...q.status},{ownKeys:t=>Reflect.ownKeys(t).filter(k=>k!=='stamp')});return {extra:status,...q,status};});
 eq(aliasHidden.sourceInputDiagnostics?.find(x=>x.id==='B')?.detail,'omitted-evidence');
 // Cross-record mutation during capture, in both chronological directions.
 for(const reverse of [false,true]){
  const cross=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;
   const raw=r.decisions.find(q=>q.target===tail.target),cited=r.packets.find(q=>q.id===raw.ids[0]),other=r.packets.find(q=>q.id!==cited.id);
   const victim=reverse?other:cited,actor=reverse?cited:other;
   const proxy=new Proxy(actor,{get(t,k,receiver){if(k==='arrival')victim.value+=500;return Reflect.get(t,k,receiver);}});
   return {...edit(r,tail.target,q=>[{...q,decision:late}]),packets:r.packets.map(q=>q===actor?proxy:q)};
  });
  const d=cross.sourceInputDiagnostics?.find(q=>q.id==='B');ok(['read-mismatch','capture-mutation'].includes(d?.detail));eq(d.decision,null);ok(cross.decisions.at(-1).ids.includes('C'));
 }

 // Aggregate sparse capacity and aliased depth are bounded before projection.
 rejection(q=>({...q,extra:[new Array(600000),new Array(600000)]}),'ledger-budget');
 rejection(q=>{let branch={};for(let j=0;j<35;j++)branch={next:branch};let deeper=branch;for(let j=0;j<35;j++)deeper={next:deeper};return {...q,extra:[branch,deeper]};},'ledger-depth');

 // A final-phase descriptor trap mutates an earlier record after its first check.
 const finalEdit=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;
  const victim=r.packets[0],actor=r.packets.at(-1);let reads=0;
  const proxy=new Proxy(actor,{getOwnPropertyDescriptor(t,k){if(k==='value'&&++reads===2)victim.value+=500;return Reflect.getOwnPropertyDescriptor(t,k);}});
  return {...edit(r,tail.target,q=>[{...q,decision:late}]),packets:r.packets.map(q=>q===actor?proxy:q)};
 });
 eq(finalEdit.sourceInputDiagnostics?.find(q=>q.id==='B')?.detail,'capture-mutation');
 ok(finalEdit.decisions.at(-1).ids.includes('C'));

 // Root-level descriptor reentry after checking nested records.
 const rootEdit=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;
  const victim=r.packets[0],target={...edit(r,tail.target,q=>[{...q,decision:late}])};let reads=0;
  return new Proxy(target,{getOwnPropertyDescriptor(t,k){if(k==='packets'&&++reads===2)victim.value+=500;return Reflect.getOwnPropertyDescriptor(t,k);}});
 });
 eq(rootEdit.sourceInputDiagnostics?.find(q=>q.id==='B')?.detail,'capture-mutation');ok(rootEdit.decisions.at(-1).ids.includes('C'));
 // Aliasing is counted once for node and sparse logical array budgets.
 const repeated=make(q=>[q],q=>{const shared=new Array(600000);return {...q,extra:[shared,shared]};});
 ok(!repeated.sourceInputDiagnostics?.some(q=>q.id==='B'));eq(record(repeated).subsequent.status,'verified-reference');

 // Primitive leaf fast path must reject all unsupported kinds and preserve
 // the observable descriptor passes and sparse/undefined/null values.
 for(const value of [1n,Symbol('foreign'),()=>1])rejection(q=>({...q,extra:[value]}),'unsupported-value');
 const scalar=make(q=>[q],q=>({...q,extra:[null,undefined,,false,0,-0,NaN,Infinity,'']})); 
 ok(!scalar.sourceInputDiagnostics?.some(q=>q.id==='B'));
 const nested=scalar.runs[1].packets.find(q=>q.extra)?.extra;
 ok(Object.isFrozen(nested)&&!Object.hasOwn(nested,'2')&&Object.is(nested[5],-0)&&Number.isNaN(nested[6])&&nested[7]===Infinity);
 eq(record(scalar).subsequent.status,'verified-reference');

 // Persistent descriptor flag changes without a value change must be rejected.
 for(const flag of ['writable','configurable'])rejection(q=>new Proxy(q,{get(t,k,r){if(k==='status')Object.defineProperty(t,'value',{[flag]:false});return Reflect.get(t,k,r);}}),'capture-mutation');
 rejection(q=>{const extra=[1,2];return {...q,extra:new Proxy(extra,{get(t,k,r){if(k==='length')Object.defineProperty(t,'length',{writable:false});return Reflect.get(t,k,r);}})};},'capture-mutation');
 // Initial immutable descriptors are valid, not mistaken for mutation.
 const frozen=make(q=>[q],q=>Object.freeze({...q,extra:Object.freeze([1,2])}));
 eq(record(frozen).subsequent.status,'verified-reference');
 ok(!frozen.sourceInputDiagnostics?.some(q=>q.id==='B'));

 // Mixed descriptor flags at unaligned offsets across packed word boundaries.
 const v151Mixed=()=>Object.defineProperties({},Object.fromEntries(Array.from({length:49},(_,i)=>['f'+i,{value:i,enumerable:true,writable:true,configurable:!!(i&2)}])));
 const v151Stable=make(q=>[q],q=>({...q,extra:[{a:0,b:1},v151Mixed()]}));
 ok(!v151Stable.sourceInputDiagnostics?.some(q=>q.id==='B'));eq(record(v151Stable).subsequent.status,'verified-reference');
 for(const slot of [15,16,31,32,47,48])rejection(q=>{const t=v151Mixed(),k='f'+slot;return {...q,extra:new Proxy(t,{get(o,p,r){if(p==='f0')Object.defineProperty(o,k,{writable:false});return Reflect.get(o,p,r);}})};},'capture-mutation');

 // Default descriptor fast path must still reject persistent root mutations.
 const v152Root=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;
  const target={...edit(r,tail.target,q=>[{...q,decision:late}])};
  return new Proxy(target,{get(t,k,receiver){if(k==='packets')Object.defineProperty(t,'decisions',{writable:false});return Reflect.get(t,k,receiver);}});
 });
 eq(v152Root.sourceInputDiagnostics?.find(q=>q.id==='B')?.detail,'capture-mutation');ok(v152Root.decisions.at(-1).ids.includes('C'));
 // A fully mutable node next to an immutable node must not inherit its packed bits.
 const v152Adjacent=make(q=>[q],q=>({...q,extra:[Object.freeze({a:1,b:2}),{a:1,b:2},Object.freeze([1,2]),[1,2]]}));
 ok(!v152Adjacent.sourceInputDiagnostics?.some(q=>q.id==='B'));eq(record(v152Adjacent).subsequent.status,'verified-reference');

 // Extensibility is observable ownership state even if all descriptor flags and
 // values remain identical. Capture must reject a persistent change.
 rejection(q=>new Proxy(q,{get(t,k,r){if(k==='status')Object.preventExtensions(t);return Reflect.get(t,k,r);}}),'capture-mutation');
 rejection(q=>{const extra=[1,2];return {...q,extra:new Proxy(extra,{get(t,k,r){if(k==='0')Object.preventExtensions(t);return Reflect.get(t,k,r);}})};},'capture-mutation');
 const v153Root=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;
  const target={...edit(r,tail.target,q=>[{...q,decision:late}])};
  return new Proxy(target,{get(t,k,receiver){if(k==='packets')Object.preventExtensions(t);return Reflect.get(t,k,receiver);}});
 });
 eq(v153Root.sourceInputDiagnostics?.find(q=>q.id==='B')?.detail,'capture-mutation');ok(v153Root.decisions.at(-1).ids.includes('C'));
 const v153Stable=make(q=>[q],q=>Object.preventExtensions({...q,extra:Object.preventExtensions([1,2])}));
 ok(!v153Stable.sourceInputDiagnostics?.some(q=>q.id==='B'));eq(record(v153Stable).subsequent.status,'verified-reference');

 // An extensibility trap in the first final pass can change a previously
 // observed record. The second pass must still reject that source.
 const v154Reentry=mutate(cfg,(r,n)=>{if(n===0)return {...r,decisions:r.decisions.filter(q=>q.target<=tail.target)};if(n!==1)return r;
  const victim=r.packets[0],actor=r.packets.at(-1);let reads=0;
  const proxy=new Proxy(actor,{isExtensible(t){if(++reads===2)Object.preventExtensions(victim);return Reflect.isExtensible(t);}});
  return {...edit(r,tail.target,q=>[{...q,decision:late}]),packets:r.packets.map(q=>q===actor?proxy:q)};
 });
 eq(v154Reentry.sourceInputDiagnostics?.find(q=>q.id==='B')?.detail,'capture-mutation');ok(v154Reentry.decisions.at(-1).ids.includes('C'));
 const v154Stable=make(q=>[q],q=>({...q,extra:new Proxy({a:1},{isExtensible:t=>Reflect.isExtensible(t)})}));
 ok(!v154Stable.sourceInputDiagnostics?.some(q=>q.id==='B'));eq(record(v154Stable).subsequent.status,'verified-reference');

 // Omitted evidence can become visible only after the first final pass.
 rejection(q=>{const t={...q};delete t.physical;let observations=0;
  return new Proxy(t,{isExtensible(o){observations++;return Reflect.isExtensible(o);},get(o,k,r){if(k==='physical'&&observations>=2)return 0;return Reflect.get(o,k,r);}});
 },'omitted-evidence');
 const v155Transparent=make(q=>[q],q=>{const t={...q};delete t.physical;return new Proxy(t,{get:(o,k,r)=>Reflect.get(o,k,r)});});
 ok(!v155Transparent.sourceInputDiagnostics?.some(q=>q.id==='B'));

 // Cached omission names are private baseline metadata, not cached reads.
 const v156Reads=[];
 const v156Observed=make(q=>[q],q=>{const t={...q};delete t.physical;
  return new Proxy(t,{getOwnPropertyDescriptor(o,k){if(k==='physical')v156Reads.push('descriptor');return Reflect.getOwnPropertyDescriptor(o,k);},get(o,k,r){if(k==='physical')v156Reads.push('read');return Reflect.get(o,k,r);}});
 });
 ok(!v156Observed.sourceInputDiagnostics?.some(q=>q.id==='B'));
 ok(v156Reads.length>=4);eq(v156Reads.slice(-4).join(','),'descriptor,read,descriptor,read');
 rejection(q=>{const t={...q};delete t.physical;let reads=0;return new Proxy(t,{get(o,k,r){if(k==='physical'&&++reads===2)return 0;return Reflect.get(o,k,r);}});},'omitted-evidence');

 // V159: ordered sparse omission masks must re-observe every missing
 // field, including the last bit; a zero mask must preserve present values.
 const v159Fields=['id','arrival','value','status','epoch','drop','physical'];
 const v159Full=make(q=>[q],q=>{const t={...q};for(const k of v159Fields)if(!Object.hasOwn(t,k))t[k]=undefined;return t;});
 ok(!v159Full.sourceInputDiagnostics?.some(q=>q.id==='B'));
 eq(record(v159Full).subsequent.status,'verified-reference');
 const v159Trace=[];
 const v159Sparse=make(q=>[q],q=>{const t={...q};delete t.drop;delete t.physical;
  return new Proxy(t,{getOwnPropertyDescriptor(o,k){if(k==='drop'||k==='physical')v159Trace.push('d:'+k);return Reflect.getOwnPropertyDescriptor(o,k);},get(o,k,r){if(k==='drop'||k==='physical')v159Trace.push('r:'+k);return Reflect.get(o,k,r);}});
 });
 ok(!v159Sparse.sourceInputDiagnostics?.some(q=>q.id==='B'));
 eq(v159Trace.slice(-8).join(','),'d:drop,r:drop,d:physical,r:physical,d:drop,r:drop,d:physical,r:physical');
 for(const field of ['drop','physical'])rejection(q=>{const t={...q};delete t.drop;delete t.physical;let reads=0;return new Proxy(t,{get(o,k,r){if(k===field&&++reads===2)return false;return Reflect.get(o,k,r);}});},'omitted-evidence');

 // V161: a foreign get trap cannot replace the private omission membership
 // intrinsic after module initialization. Restore the global in all cases.
 const v161Includes=Array.prototype.includes;
 let v161Patched=false,v161Result;
 try{
  v161Result=make(q=>[q],q=>{const t={...q};delete t.physical;
   return new Proxy(t,{get(o,k,r){
    if(k==='id'&&!v161Patched){v161Patched=true;Array.prototype.includes=function(x,...rest){
     if(x==='physical'&&v161Includes.call(this,'arrival')&&v161Includes.call(this,'value'))return true;
     return v161Includes.call(this,x,...rest);
    };}
    if(k==='physical')return 0;
    return Reflect.get(o,k,r);
   }});
  });
 }finally{Array.prototype.includes=v161Includes;}
 ok(v161Patched);
 eq(v161Result.sourceInputDiagnostics?.find(x=>x.id==='B')?.detail,'omitted-evidence');
 ok(!v161Result.decisions.at(-1).ids.includes('B'));
 ok(v161Result.decisions.at(-1).ids.includes('C'));

 // V162: a foreign read cannot disable R23 evidence freezing after module
 // initialization. The test restores the global even if simulation throws.
 const v162Freeze=Object.freeze;
 let v162Patched=false,v162Result;
 try{
  v162Result=make(q=>[q],q=>new Proxy({...q,v162Extra:{nested:[1,2]}},{get(o,k,r){
   if(k==='id'&&!v162Patched){v162Patched=true;Object.freeze=x=>x;}
   return Reflect.get(o,k,r);
  }}));
 }finally{Object.freeze=v162Freeze;}
 ok(v162Patched,'V162 trap invoked');
 const v162Run=v162Result.runs[1],v162Packet=v162Run.packets.find(x=>x.v162Extra);
 ok(!!v162Packet,'V162 packet retained');
 ok(Object.isFrozen(v162Run),'V162 run');ok(Object.isFrozen(v162Run.packets),'V162 packets');
 ok(Object.isFrozen(v162Packet),'V162 packet');ok(Object.isFrozen(v162Packet.v162Extra),'V162 extra');
 ok(Object.isFrozen(v162Packet.v162Extra.nested),'V162 nested');
 ok(Object.isFrozen(v162Result.runs),'V162 runs');
 ok(Object.isFrozen(v162Result.decisions),'V162 decisions');
 eq(record(v162Result).subsequent.status,'verified-reference');
 ok(Object.isFrozen(record(v162Result).subsequent.evidence),'V162 evidence');

 // V163: projection must not call a foreign replacement of setPrototypeOf
 // that edits private evidence immediately before freezing it.
 const v163SetProto=Object.setPrototypeOf;
 let v163Patched=false,v163Result,v163Value;
 try{
  v163Result=make(q=>[q],q=>{v163Value=q.value;return new Proxy({...q,v163Marker:true},{get(o,k,r){
   if(k==='id'&&!v163Patched){v163Patched=true;Object.setPrototypeOf=(x,p)=>{
    if(Object.hasOwn(x,'v163Marker'))x.value=999;
    return v163SetProto(x,p);
   };}
   return Reflect.get(o,k,r);
  }});});
 }finally{Object.setPrototypeOf=v163SetProto;}
 ok(v163Patched,'V163 trap invoked');
 const v163Packet=v163Result.runs[1].packets.find(x=>x.v163Marker);
 ok(!!v163Packet,'V163 packet retained');
 eq(v163Packet.value,v163Value,'V163 private value');
 ok(Object.isFrozen(v163Packet),'V163 frozen packet');
 eq(Object.getPrototypeOf(v163Packet),Object.prototype,'V163 prototype');
 eq(record(v163Result).subsequent.status,'verified-reference');

 // V164: private projection must not disclose newly allocated records to
 // a replacement Object.create function after initialization.
 const v164Create=Object.create,v164Leaked=[];
 let v164Patched=false,v164Result;
 try{
  v164Result=make(q=>[q],q=>new Proxy({...q,v164Marker:{nested:[1,2]}},{get(o,k,r){
   if(k==='id'&&!v164Patched){v164Patched=true;Object.create=(...args)=>{
    const x=v164Create(...args);v164Leaked.push(x);return x;
   };}
   return Reflect.get(o,k,r);
  }}));
 }finally{Object.create=v164Create;}
 ok(v164Patched,'V164 trap invoked');
 const v164Run=v164Result.runs[1],v164Packet=v164Run.packets.find(x=>x.v164Marker);
 ok(!!v164Packet,'V164 packet retained');
 ok(!v164Leaked.includes(v164Packet),'V164 private packet');
 ok(!v164Leaked.includes(v164Run),'V164 private run');
 ok(!v164Leaked.includes(v164Packet.v164Marker),'V164 private nested object');
 ok(Object.isFrozen(v164Packet)&&Object.isFrozen(v164Packet.v164Marker),'V164 frozen projection');
 eq(record(v164Result).subsequent.status,'verified-reference');

 // V165: preserve terminal replay parameters during foreign source reads.
 const v165Define=Object.defineProperty;
 let v165Patched=false,v165Result;
 try{
  v165Result=make(q=>[q],q=>new Proxy(q,{get(o,k,r){
   if(k==='id'&&!v165Patched){v165Patched=true;Object.defineProperty=(x,key,d)=>{
    return v165Define(x,key,key==='maxSlope'&&typeof d.value==='number'?{...d,value:d.value+1000}:d);
   };}
   return Reflect.get(o,k,r);
  }}));
 }finally{Object.defineProperty=v165Define;}
 ok(v165Patched,'V165 trap invoked');
 eq(v165Result.p.maxSlope,good.p.maxSlope,'V165 replay slope');
 ok(Object.isFrozen(v165Result.p),'V165 frozen parameters');
 const v165Terminal=v165Result.horizonRemainder.terminalReferences,v165Record=record(v165Result);
 eq(v165Record.subsequent.status,'verified-reference');
 ok(M.verifySubsequentEvidence(v165Result,v165Terminal,v165Record,M.duration),'V165 verified replay');

 // V166: replay ownership must not trust a substituted frozen-state predicate.
 const v166IsFrozen=Object.isFrozen;
 let v166Patched=false,v166Result;
 try{
  v166Result=make(q=>[q],q=>new Proxy(q,{get(o,k,r){
   if(k==='id'&&!v166Patched){v166Patched=true;Object.isFrozen=()=>true;}
   return Reflect.get(o,k,r);
  }}));
 }finally{Object.isFrozen=v166IsFrozen;}
 ok(v166Patched,'V166 trap invoked');
 ok(Object.isFrozen(v166Result.p),'V166 genuinely frozen replay parameters');
 eq(v166Result.p.maxSlope,good.p.maxSlope);
 const v166Terminal=v166Result.horizonRemainder.terminalReferences,v166Record=record(v166Result);
 eq(v166Record.subsequent.status,'verified-reference');
 ok(M.verifySubsequentEvidence(v166Result,v166Terminal,v166Record,M.duration),'V166 verified replay');

}
console.log(JSON.stringify({checks}));