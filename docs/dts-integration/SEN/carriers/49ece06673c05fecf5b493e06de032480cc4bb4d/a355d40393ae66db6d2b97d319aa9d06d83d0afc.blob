'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults},eq=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8;
const b=.7,bt=.1,bound=.2,u=Math.hypot(b,(bound+p.maxSlope*bt)/Math.sqrt(3)),q={plcStandard:b,bound,bt,u,value:2,kind:'exact',ids:[1],target:3,decision:5,epoch:0,version:1};
const invalid=x=>{const r=M.plcBudgetProof([x,q],p,false,5);ok(r.status==='invalid'&&r.plcStandard===null,JSON.stringify(r));ok(Object.isFrozen(r)&&Object.isFrozen(r.records));};
for(const x of [{...q,qualityBlock:{reason:'ai',t:4}},{...q,boundAssumptionValid:true,asymmetryViolationIds:[1]},{...q,target:-1},{...q,decision:6},{...q,decision:2},{...q,ids:[]},{...q,version:0},{...q,value:null},{...q,kind:'quality'}])invalid(x);
ok(M.plcBudgetProof([q],p,false,5).status==='verified');ok(M.plcBudgetProof([q],p,false,NaN).status==='invalid');
const {target,decision,value,kind,ids,epoch,version,...legacy}=q;ok(M.plcBudgetProof([legacy],p).status==='verified');
const block={kind:'quality',value:null,ids:[],bound:null,target:3,decision:5,bt:null,u:null,qualityBlock:{reason:'ai',t:4}};
for(const x of [{...block,target:-1},{...block,decision:2},{...block,bt:0},{...block,u:0}])ok(M.qualify(x,'A',p,new Map(),5).quality==='invalid-evidence');
const original=R22.simulate;
function mutate(cfg,index,change,source=0){let i=0;try{R22.simulate=(p)=>{const r=original(p),n=i++;return n===source?{...r,decisions:r.decisions.map((d,k)=>k===index?change(d):d)}:r;};return M.simulate(cfg);}finally{R22.simulate=original;}}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditMatch:true,auditPacketContext:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>=0);
 const ref=base.decisions[i];for(const [label,source,change] of [['contradictory',0,d=>({...d,qualityBlock:{reason:'ai',t:d.target}})],['value',0,d=>({...d,value:d.value+10,u:d.u+20})],['future',1,d=>({...d,decision:d.decision+10})],['future block',0,d=>({...d,qualityBlock:{reason:'ai',t:d.decision+10}})]]){
 const r=mutate(cfg,i,change,source).decisions[i],expected=['A','B','C'].filter((_,k)=>k!==source);ok(!r.qualityBlock,label+': '+JSON.stringify(r.qualityBlock));ok(r.kind==='fused'&&JSON.stringify(r.ids)===JSON.stringify(expected),label+': '+JSON.stringify(r.ids));ok(eq(r.plcU,ref.plcU),label+': '+JSON.stringify({actual:r.plcU,expected:ref.plcU}));ok(r.sources[source].quality!=='eligible');if(auditUncertainty){ok(r.plcBudgetProof.status==='verified');ok(r.plcBudgetProof.records.every(x=>x.id!=='ABC'[source]));}}
 const shared=mutate(cfg,i,d=>({...d,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,qualityBlock:{reason:'ai',t:d.target}})).decisions[i];ok(shared.qualityBlock?.reason==='ai');ok(shared.kind==='no-quorum'&&shared.plcU===null&&shared.u===null);ok(shared.events.length===0);
 const local=mutate(cfg,i,d=>({...d,kind:'quality',value:null,ids:[],bound:null,bt:null,u:null,qualityBlock:{reason:'reference',t:d.target}})).decisions[i];ok(!local.qualityBlock&&local.kind==='fused');ok(eq(local.plcU,ref.plcU));
}
console.log(JSON.stringify({checks}));
