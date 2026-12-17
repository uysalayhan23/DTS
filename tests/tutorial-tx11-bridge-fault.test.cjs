'use strict';
const test=require('node:test'),a=require('node:assert/strict');
const {loadRuntimeCurriculum}=require('../scripts/qa-runtime-curriculum-v11920.cjs');
const by=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs').catalog(),S=require('../dist/simulation.js');
const ids=['sensor-analog-apps-src-09','sensor-analog-apps-outline-046','sensor-analog-apps-outline-048'];
const part=(p,id)=>p.components.find(c=>c.id===id),near=(x,y)=>a.ok(Number.isFinite(x)&&Math.abs(x-y)<1e-6,`${x} != ${y}`);
const solve=p=>S.solve(p,by,{now:1000}),read=p=>part(p,'tx')._instrument;
test('TX11 three actual lessons: true zero and five normal mass measurements',async()=>{
 const {curriculum:L}=await loadRuntimeCurriculum();for(const id of ids){const l=L.byId[id],p=structuredClone(l.project);a.equal(l.practiceGuide.steps.filter(x=>x.startsWith('Kaynak bağlantısı ')).length,p.wires.length,id);a.ok(l.practiceGuide.steps.some(x=>x.includes('geçerli 0 kg')));for(const kg of [0,250,500,750,1000]){part(p,'lc').loadWeight=kg;const r=solve(p);a.ok(r.stable&&!r.blocked&&!r.shortCircuit,id);a.equal(read(p).error,'',id);near(read(p).input,kg/100);near(read(p).weight,kg);near(read(p).output.value,4+kg*.016);if(part(p,'rout')){near(part(p,'rout')._voltageValue,1+kg*.004);a.ok(!read(p).loadWarning);}else a.ok(read(p).loadWarning);}}
});
test('TX11 three lessons reject bridged input, excitation or supply pairs and recover',async()=>{
 const {curriculum:L}=await loadRuntimeCurriculum();for(const id of ids){for(const [c,p,d,q] of [['lc','SIG+','lc','SIG−'],['lc','EX+','lc','EX−'],['tx','S+','tx','EX+'],['tx','S−','g1','M'],['tx','EX−','g1','M'],['tx','S+','g1','P']]){const x=structuredClone(L.byId[id].project);x.wires.push({id:'tx11-fault',from:{c,p},to:{c:d,p:q},points:[],role:'SIGNAL',color:'#43a047'});solve(x);a.ok(read(x).error,`${id} ${c}/${p} to ${d}/${q}`);a.equal(read(x).weight,undefined);a.equal(read(x).output,undefined);a.equal(read(x).current.length,0);x.wires.pop();solve(x);a.equal(read(x).error,'');near(read(x).weight,500);near(read(x).output.value,12);}}
});
