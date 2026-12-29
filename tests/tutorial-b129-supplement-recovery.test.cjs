'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');

const outlines=(prefix,numbers)=>numbers.map(n=>prefix+String(n).padStart(3,'0'));
const batches=[
 [13,outlines('electronic-component-basics-outline-',[1,2,3,4,5,88,89,90,92,93,96,97,99,100,101,102,104,105,107,111,114]),
  '25da9d7bf9fc5477232ec188687fcc5e92aae03ccb2c8977e9fb1c7fb52e6972'],
 [14,[
  'installation-grounding-src-03','installation-systems-src-07','sensor-analog-apps-src-15','sensor-analog-apps-src-21','oscillator-filter-apps-src-27',
  'motor-direct-power-src-01','motor-direct-power-src-11','motor-braking-src-03','motor-braking-src-04','motor-braking-src-06','motor-braking-src-07',
  'motor-braking-src-08','motor-special-src-03','motor-special-src-04','motor-special-src-05','motor-special-src-06','motor-special-src-07',
  'motor-special-src-08','panel-power-systems-src-02','panel-power-systems-src-09'],
  'afa058e8f8a560353057ceb8213e17c330cab697568608e88670ab450bffdb5d'],
 [15,outlines('electronic-component-basics-outline-',[79,98,115,116,118,119,120,121,122,123,124,125,127,128,129]),
  '44870ad423d3aad7e4268444c24d2f296c1c409835293d970cd58aae4638396f'],
 [16,outlines('installation-systems-outline-',[14,15,17,18]),
  'e8ebf285878b245f0fa8badbf3102d154556b0339d9ad4af207f88f1c2fbfb2f'],
 [17,[
  ...outlines('installation-systems-outline-',[16]),
  ...outlines('panel-power-systems-outline-',[58,59,60,61,62,63,64]),
  ...outlines('sensor-analog-apps-outline-',[119,126,130,132]),
  ...outlines('workshop-safety-mechanics-outline-',[37,38,51,52,53]),
  'circuit-simulation-pcb-outline-003',
  ...outlines('workshop-safety-mechanics-outline-',[114,115,124,131])],
  '1107f5cb7b1900226ae011790627b578aa18b64584d1a6fc93400a5085434e37']
];

// Freeze the real topology from the pre-integration 5b16b7e3 curriculum loader.
// Reference cards can contain representative lines; do not erase or reinterpret them.
function topologyHash(lessons,ids){
 const graphs=ids.map(id=>{
  const l=lessons[id];
  assert.ok(l,id+' still exists');
  const p=l.project;
  // Lesson 126 deliberately replaces the three unconnected reference images.
  // Check the exact approved replacement before comparing the original graph.
  if(id==='sensor-analog-apps-outline-126'){
   assert.deepEqual(Array.from(p.components,c=>c.typeId),['tutorial-microphone','arduino-sound-sensor','bpw34-photodiode']);
   assert.equal(p.referenceOnly,true);
   assert.equal(p.wires.length,0);
  }
  const originalTypes=['proximity','capacitive-detector','photoeye'];
  return [id,l.kind,p.referenceOnly,p.components.map((c,i)=>[c.id,id==='sensor-analog-apps-outline-126'?originalTypes[i]:c.typeId,c.ref]),p.wires,p.junctions??[],l.steps??[]];
 });
 return crypto.createHash('sha256').update(JSON.stringify(graphs)).digest('hex');
}

test('B129 batches 13–17 retain all 82 authored supplemental lesson markers without changing lesson topology or claiming acceptance',async()=>{
 const r=createTutorialRuntime(path.resolve(__dirname,'..'));
 const mode=await r.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 assert.deepEqual(r.errors,[],'actual offline loader must not report script errors');
 const L=r.ctx.DTSTutorialLessons;
 for(const [n,types] of [
  [126,['tutorial-microphone','arduino-sound-sensor','bpw34-photodiode']],
  [127,['arduino-rain','sensor-ntc','capacitive-detector']],
  [128,['sensor-hall','bpw34-photodiode','arduino-mq2']]
 ]){
  const l=L.byId['sensor-analog-apps-outline-'+n];
  assert.deepEqual(Array.from(l.project.components,c=>c.typeId),types);
  assert.equal(l.project.referenceOnly,true);
  assert.equal(l.project.wires.length,0);
  for(const phrase of ['Tahmin et','Kanıt topla','Neden-sonuç','Öz değerlendirme'])
   assert.ok(Array.from(l.beginnerSteps).some(s=>s.startsWith(phrase)),n+' '+phrase);
  assert.equal(l.practiceGuide.physicalTestAccepted,false);
 }
 const all=batches.flatMap(([,ids])=>ids);
 assert.equal(all.length,82);
 assert.equal(new Set(all).size,82);
 for(const [batch,ids,expectedGraph] of batches){
  assert.equal(topologyHash(L.byId,ids),expectedGraph,'batch '+batch+' graph must match pre-integration source');
  assert.equal(L['_batch'+batch+'Supplement'],true,'batch '+batch+' must have actually been applied');
  for(const id of ids){
   const l=L.byId[id],record=l['batch'+batch+'Supplement'];
   assert.ok(record,id+' supplemental source missing');
   assert.equal(record.kind,'supplemental-engineering');
   assert.equal(record.sourcePageVerified,false);
   assert.equal(record.physicalAcceptance,false);
   assert.equal(record.nativeAcceptance,false);
   assert.ok(record.previousQuiz?.question,id+' retains prior quiz evidence');
   assert.equal(l.kind,'quiz');
   assert.equal(l.project.referenceOnly,true);
   assert.ok(l.quiz.question&&Number.isInteger(l.quiz.answer)&&l.quiz.options[l.quiz.answer],id+' valid supplemental quiz');
   assert.ok(l.beginnerSteps.length>0,id+' supplemental guidance exists');
  }
 }
});
