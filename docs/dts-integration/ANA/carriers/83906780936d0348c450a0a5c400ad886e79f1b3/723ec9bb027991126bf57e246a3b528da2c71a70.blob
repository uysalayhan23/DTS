'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R19=require('../dist/sensor-lab-sen14r19-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults},d={ids:[1],value:2,kind:'exact',target:3,decision:5,bt:.2,bound:0,u:1,epoch:0,version:1},q={id:1,value:2,arrival:4,epoch:0,status:{reason:null,version:1,stamp:3,bt:.2}},map=new Map([[1,q]]);
const strip=({packetProof,matchProof,referenceBudgetProof,...r})=>r;
for(const flags of [{},{auditMatch:true},{auditReferenceBudget:true},{auditMatch:true,auditPacketContext:true,auditReferenceBudget:true}]){
const cfg={...p,...flags},bad=(x,label)=>{const r=M.qualify(x,'A',cfg,map,5);ok(r.quality==='invalid-evidence',label+': '+JSON.stringify(r));ok(r.value===null&&r.lo===null&&r.hi===null&&r.independent===null);ok(!('qualityBlock'in r)&&!('asymmetryViolationIds'in r));};
const base=M.qualify(d,'A',cfg,map,5);ok(base.quality==='eligible'||base.quality==='bound');ok(JSON.stringify(strip(base))===JSON.stringify(strip(M.qualify(d,'A',p,map,5))));
for(const b of [{reason:'ai',t:4},{reason:'reference',t:4},{reason:'dry',t:9},[],true])bad({...d,qualityBlock:b},'contradictory quality');
for(const x of [{boundAssumptionValid:true,asymmetryViolationIds:[1]},{boundAssumptionValid:false,asymmetryViolationIds:[]},{boundAssumptionValid:false,asymmetryViolationIds:[1,1]},{boundAssumptionValid:false,asymmetryViolationIds:[0]},{boundAssumptionValid:true},{boundAssumptionValid:null,asymmetryViolationIds:[]},{asymmetryViolationIds:[]}])bad({...d,...x},'asymmetry metadata');
const good=M.qualify({...d,boundAssumptionValid:true,asymmetryViolationIds:[]},'A',cfg,map,5);ok(good.quality===base.quality);
const rejected=M.qualify({...d,boundAssumptionValid:false,asymmetryViolationIds:[9]},'A',cfg,map,5);ok(rejected.quality==='asymmetry-bound');ok(rejected.value===null&&Object.isFrozen(rejected.asymmetryViolationIds));
const block={kind:'quality',value:null,ids:[],bound:null,target:3,decision:5,bt:null,u:null,qualityBlock:{reason:'ai',t:4,liveQualityBlock:'live-invalid',liveQuality:'Arıza'}};
const blocked=M.qualify(block,'A',cfg,map,5);ok(blocked.quality==='quality'&&Object.isFrozen(blocked.qualityBlock));ok(blocked.value===null&&blocked.lo===null);
for(const b of [null,{reason:'fake',t:4},{reason:'ai',t:2},{reason:'ai',t:6},{reason:'reference',t:4,liveQualityBlock:'live-invalid',liveQuality:'bad'},{reason:'ai',t:4,liveQualityBlock:'fake'}])bad({...block,qualityBlock:b},'invalid quality block');
}
const original=R19.match;let calls=0;try{R19.match=(...args)=>{calls++;return original(...args)};const r=M.qualify(d,'A',{...p,auditMatch:true,auditPacketContext:true,auditReferenceBudget:true},map,5);ok(r.matchProof.status==='verified'&&r.referenceBudgetProof.status==='verified');ok(calls===1,'required replay must be reused, calls='+calls);}finally{R19.match=original;}
console.log(JSON.stringify({checks,replayCalls:calls}));
