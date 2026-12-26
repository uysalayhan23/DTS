'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),arduino=require('../dist/arduino-runtime.js');
let lessons;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();
 await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);lessons=r.ctx.DTSTutorialLessons;assert.equal(lessons._scopeRelayRepair,true);});
const part=(p,id)=>p.components.find(c=>c.id===id);
function project(id){return JSON.parse(JSON.stringify(lessons.byId[id].project));}
test('scope measures actual generator frequency and amplitude and detects missing ground',()=>{
 const p=project('measurement-workshop-outline-045'),fg=part(p,'fg'),osc=part(p,'osc');
 for(const f of [50,1000,10000]){
  fg.generatorFrequency=f;arduino.tick(p,byId,{now:1000});
  assert.equal(osc._scopeGrounded,true);assert.equal(osc._scopeStats1.freq,f);
  assert.ok(Math.abs(osc._scopeStats1.vpp-5)<1e-8);
 }
 osc.scopeTimeMs=2;arduino.tick(p,byId,{now:1000});assert.equal(osc._scopeSpan,2);
 p.wires=p.wires.filter(w=>w.from.p!=='GND'&&w.to.p!=='GND');
 arduino.tick(p,byId,{now:1000});assert.equal(osc._scopeGrounded,false);
 assert.equal(osc._scopeStats1.vpp,0);assert.equal(osc._scopeStats1.freq,0);
});
test('scope and concept lessons distinguish observation from physical experiment',()=>{
 for(const id of ['workshop-safety-mechanics-outline-132','workshop-safety-mechanics-outline-133','workshop-safety-mechanics-outline-134']){
  const l=lessons.byId[id];assert.equal(l.project.wires.length,0);assert.equal(l.beginnerSteps.length,3);
  assert.match(l.explanation,/görsel çalışma/i);assert.ok(l.quiz.options[l.quiz.answer]);
 }
});
test('regulation lessons describe block measurements without claiming internal waveforms',()=>{
 for(const id of ['oscillator-filter-apps-outline-085','workshop-safety-mechanics-outline-135']){
  const l=lessons.byId[id];assert.equal(part(l.project,'ps1').typeId,'smps');
  assert.match(l.explanation,/göstermez/);assert.equal(l.quiz.options[l.quiz.answer],'24 mA');
 }
});
test('24 V block measures output with mains present and absent',()=>{
 const sim=require('../dist/simulation.js');
 for(const id of ['oscillator-filter-apps-outline-085','workshop-safety-mechanics-outline-135']){
  const p=project(id);assert.equal(sim.solve(p,byId,{now:1000}).stable,true);
  assert.equal(part(p,'v1')._meter.value,24);
  p.wires=p.wires.filter(w=>!(w.from.c==='g1'&&w.from.p==='L'));
  sim.solve(p,byId,{now:1000});assert.equal(part(p,'v1')._meter.value,0);
 }
});
