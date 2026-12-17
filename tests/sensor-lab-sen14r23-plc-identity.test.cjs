'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults},eq=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8;
const b=.7,bt=.1,bound=.2,u=Math.hypot(b,(bound+p.maxSlope*bt)/Math.sqrt(3)),q={plcStandard:b,bound,bt,u,value:2,plc:2.1,kind:'exact',ids:[1],target:3,decision:5,epoch:0,version:1};
const other={...q,bt:.2,bound:.1,u:Math.hypot(b,(.1+p.maxSlope*.2)/Math.sqrt(3)),value:2.2};
ok(M.plcBudgetProof([q,other],p,false,5).status==='verified');
for(const x of [{...other,plc:2.2},{...other,target:3.1},{...other,plc:NaN},{...other,plc:null},{...other,plc:undefined},{...other,plcStandard:.9,u:Math.hypot(.9,(other.bound+p.maxSlope*other.bt)/Math.sqrt(3))}]){
const r=M.plcBudgetProof([q,x],p,false,5);ok(r.status==='invalid'&&r.plcStandard===null,JSON.stringify(r));ok(Object.isFrozen(r)&&Object.isFrozen(r.records));}
const {plc,...noPlc}=q;ok(M.plcBudgetProof([q,noPlc],p,false,5).status==='invalid');ok(M.plcBudgetProof([noPlc,noPlc],p,false,5).status==='verified');
const original=R22.simulate;
function mutate(cfg,index,source,change){let i=0;try{R22.simulate=(p)=>{const r=original(p),n=i++;return n===source?{...r,decisions:r.decisions.map((d,k)=>k===index?change(d):d)}:r;};return M.simulate(cfg);}finally{R22.simulate=original;}}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditMatch:true,auditPacketContext:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU)&&Number.isFinite(d.plc));ok(i>=0);const ref=base.decisions[i];
 for(const source of [0,1,2]){
 for(const change of [d=>({...d,plc:d.plc+1}),d=>({...d,plc:undefined}),d=>({...d,plc:null})]){
 const r=mutate(cfg,i,source,change).decisions[i];ok(r.kind==='fused'&&r.ids.length===3);ok(r.plc===null&&r.plcU===null&&r.u===null&&r.residual===null&&r.flag==='unavailable',JSON.stringify(r));if(auditUncertainty)ok(r.plcBudgetProof.status==='invalid');
 }
 for(const change of [d=>({...d,u:d.u+1}),d=>({...d,u:Math.hypot(3,(d.bound+p.maxSlope*d.bt)/Math.sqrt(3)),...(auditUncertainty?{plcStandard:3}:{})})]){
 const r=mutate(cfg,i,source,change).decisions[i];ok(r.kind==='fused'&&r.ids.length===3);ok(r.plc===ref.plc&&r.plcU===null&&r.u===null&&r.flag==='unavailable',JSON.stringify(r));if(auditUncertainty)ok(r.plcBudgetProof.status==='invalid');
 }}
 const recovered=mutate(cfg,i,0,d=>({...d,plc:d.plc+100,value:d.value+100})).decisions[i];
 ok(recovered.kind==='fused'&&JSON.stringify(recovered.ids)===JSON.stringify(['B','C']));ok(recovered.plc===ref.plc&&eq(recovered.plcU,ref.plcU));ok(eq(recovered.residual,recovered.plc-recovered.value));if(auditUncertainty)ok(recovered.plcBudgetProof.status==='verified');
}
console.log(JSON.stringify({checks}));
