'use strict';
const test=require('node:test'),a=require('node:assert/strict');
const {loadRuntimeCurriculum}=require('../scripts/qa-runtime-curriculum-v11920.cjs');
const by=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs').catalog(),S=require('../dist/simulation.js');
const ids=['active-passive-3','active-passive-4'],get=(p,id)=>p.components.find(c=>c.id===id);
const solve=p=>S.solve(p,by,{now:1000}),near=(x,y)=>a.ok(Math.abs(x-y)<1e-7,`${x} != ${y}`);
test('WAZ5 runtime lessons measure the actual wired 0–10 V input and UNI-T output',async()=>{
 const {curriculum:L}=await loadRuntimeCurriculum();
 for(const id of ids){const l=L.byId[id],p=structuredClone(l.project),tx=get(p,'tx'),g2=get(p,'g2'),m=get(p,'m');
  a.equal(tx.instrumentSettings.source,'wire');a.equal(g2.dcVoltage,id.endsWith('3')?5:10);a.equal(l.steps.length,p.wires.length);a.equal(get(p,'g1').dcVoltage,24);
  for(const [v,ma] of [[0,4],[2.5,8],[5,12],[7.5,16],[10,20]]){g2.dcVoltage=v;const r=solve(p);a.ok(r.stable&&!r.shortCircuit&&!r.blocked,id);a.equal(tx._instrument.error,'');near(tx._instrument.input,v);near(tx._instrument.output.value,ma);near(m._meter.value,ma/1000);}
  for(const bad of ['input-plus','input-minus','overrange','reverse','supply-plus','supply-minus']){const q=structuredClone(l.project),t=get(q,'tx');
   if(bad==='overrange')get(q,'g2').dcVoltage=12;
   else if(bad==='reverse'){const w=q.wires.filter(x=>x.id.startsWith('lesson-waz-input-'));[w[0].to.p,w[1].to.p]=[w[1].to.p,w[0].to.p];}
   else {const wid={'input-plus':'lesson-waz-input-1','input-minus':'lesson-waz-input-2','supply-plus':'tw1','supply-minus':'tw2'}[bad];q.wires=q.wires.filter(w=>w.id!==wid);}
   solve(q);a.ok(t._instrument.error,`${id} ${bad}`);a.equal(t._instrument.output,undefined);near(get(q,'m')._meter.value,0);
   q.wires=structuredClone(l.project.wires);get(q,'g2').dcVoltage=5;solve(q);a.equal(t._instrument.error,'');near(t._instrument.output.value,12);near(get(q,'m')._meter.value,.012);
  }
  for(const pr of ['m-red','m-black']){const q=structuredClone(l.project);delete get(q,pr).probeTarget;solve(q);near(get(q,'m')._meter.value,0);}
 }
});
