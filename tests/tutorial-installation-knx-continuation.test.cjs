'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),clone=v=>JSON.parse(JSON.stringify(v));
const expected={
 115:['knx-power','knx-interface','knx-button','knx-actuator'],
 116:['knx-button','knx-logic','ceiling-light','blind-motor'],
 117:['knx-interface','knx-logic','knx-actuator'],
 118:['knx-button','knx-logic','knx-actuator'],
 119:['knx-button','knx-actuator','ceiling-light'],
 120:['knx-motion','knx-time','ceiling-light'],
 121:['knx-dimmer-button','knx-dimmer','ceiling-light'],
 122:['knx-logic','knx-actuator','ceiling-light','ceiling-light'],
 123:['knx-button','knx-logic','blind-motor'],
 124:['knx-wind','knx-logic','blind-motor'],
 125:['knx-temperature','knx-valve','tutorial-fancoil'],
 126:['knx-temperature','knx-interface','tutorial-vrf'],
 127:['knx-motion','knx-logic','siren']
};
const id=n=>'installation-systems-outline-'+n;
let runtime,L,m,byId;
test.before(async()=>{
 runtime=createTutorialRuntime(root);m=await runtime.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(runtime.errors,[]);L=runtime.ctx.DTSTutorialLessons;
 const ctx={window:{}};for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
 const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
 byId=Object.fromEntries(defs.map(x=>[x.id,x]));
});
test('115–127 KNX course titles, symbols and inquiry cards are specific and remain reference-only',()=>{
 const questions=new Set();
 for(const [n,types] of Object.entries(expected)){
  const l=L.byId[id(n)];assert.equal(l.kind,'quiz',l.id);assert.equal(l.project.referenceOnly,true,l.id);
  assert.equal(l.project.wires.length,0,l.id);assert.equal(l.steps.length,0,l.id);assert.equal(l.project.junctions.length,0,l.id);
  const actual=l.project.components.map(c=>c.typeId);assert.deepEqual(Array.from(actual),types,l.id);
  for(const t of actual)assert.ok(byId[t],l.id+' catalog '+t);
  assert.equal(l.beginnerSteps.length,4,l.id);
  for(const [i,rx] of [/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx,l.id);
  assert.ok(l.quiz.options[l.quiz.answer],l.id);assert.doesNotMatch(l.quiz.question,/hangi temel teknik ilke doğrudur/i,l.id);questions.add(l.quiz.question);
  assert.equal(l.practiceGuide.method,'reference-only',l.id);assert.equal(l.practiceGuide.physicalTestAccepted,false,l.id);
  assert.equal(l.pedagogyReview.windowsVisualAcceptance,false,l.id);
  assert.equal(l.topicReview.simulationAcceptance,false,l.id);
  const p=clone(l.project);p.tutorialLesson.phase='rebuild';p.tutorialLesson.step=0;
  const c=p.components[0].id;assert.equal(m.canStart(p,{c,p:'L'}),false,l.id);assert.equal(m.beforeWire(p,{c,p:'L'},{c,p:'N'}).ok,false,l.id);
 }
 assert.equal(questions.size,13);
});
test('115–127 reference-only lessons do not energize a stale unrelated saved circuit',()=>{
 const sim=require('../dist/simulation.js'),ordinary=clone(L.byId['motor-forward-reverse-2'].project);
 delete ordinary.tutorialLesson;ordinary.components.find(c=>c.id==='startF').state=true;
 assert.equal(sim.solve(ordinary,byId,{now:1000}).blocked,false);
 assert.equal(ordinary.components.find(c=>c.id==='motor')._active,true);
 for(const n of Object.keys(expected)){
  const p=clone(ordinary);p.tutorialLesson={id:id(n),phase:'demo',step:0};for(const c of p.components){c._active=true;c._motorRPM=1500;}
  const result=sim.solve(p,byId,{now:1000});assert.equal(result.blocked,true,id(n));assert.equal(result.reason,'reference-only',id(n));assert.ok(p.components.every(c=>!c._active&&c._motorRPM===undefined),id(n));
 }
});
test('all thirteen revised KNX cards actually open with their reference graphs',async()=>{
 const r=createTutorialRuntime(root),mode=await r.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();
 const loaded=[];r.ctx.DTSStudio={load(p){loaded.push({id:p.tutorialLesson.id,referenceOnly:p.referenceOnly,wires:p.wires.length})}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const n of Object.keys(expected))await mode.open(id(n));
 assert.deepEqual(loaded,Object.keys(expected).map(n=>({id:id(n),referenceOnly:true,wires:0})));assert.deepEqual(r.errors,[]);
});
