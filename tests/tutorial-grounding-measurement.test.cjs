'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
const id=n=>'installation-grounding-outline-'+String(n).padStart(3,'0'),sys=n=>'installation-systems-outline-'+String(n).padStart(3,'0'),motorId='motor-special-outline-018',clone=p=>JSON.parse(JSON.stringify(p));
let L,mode;
test.before(async()=>{const r=createTutorialRuntime(root);mode=await r.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._groundingMeasurementRepair,true);});
test('nine source identities, teaching stages, quiz modes and explicit physical acceptance boundaries',()=>{
 const questions=new Set();
 for(const l of [...Array.from({length:6},(_,i)=>L.byId[id(i+42)]),L.byId[sys(43)],L.byId[sys(44)],L.byId[motorId]]){
  assert.equal(l.project.tutorialLesson.id,l.id);assert.equal(l.project.tutorialLesson.phase,'quiz');
  assert.equal(l.kind,'quiz');assert.equal(l.project.referenceOnly,true);assert.equal(l.project.wires.length,0);assert.equal(l.steps.length,0);
  assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.virtualOnly,true);assert.equal(l.practiceGuide.physicalTestAccepted,false);
  assert.equal(l.practiceGuide.pedagogicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
  assert.equal(l.topicReview.simulationAcceptance,false);assert.equal(l.topicReview.visualAcceptance,false);
  assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.meb.outcome.status,'unverified');assert.match(l.safety,/yetkili uzman/);
  assert.equal(l.practiceGuide.steps.length,4);
  for(const [i,s] of ['Tahmin et','Örnek kanıt','Neden-sonuç','Kendini değerlendir'].entries())assert.ok(l.practiceGuide.steps[i].startsWith(s));
  assert.equal(l.practiceGuide.canonicalGraphUnchanged,![motorId,id(42),id(47),sys(43),sys(44)].includes(l.id));
  assert.deepEqual(Array.from(l.pedagogyReview.componentIds),Array.from(l.project.components,c=>c.typeId));
  assert.equal(l.materials.length,l.project.components.length);
  assert.equal(l.powerSteps.length,0);
  for(const c of l.project.components){assert.ok(byId[c.typeId],c.typeId);assert.ok(l.materials.some(m=>m.componentId===c.id&&m.why));}
  assert.ok(l.quiz.options[l.quiz.answer]);questions.add(l.quiz.question);
 }
 assert.equal(questions.size,9);
});
test('earth versus insulation measurement: actual catalog model has no physical measurement engine',()=>{
 const e=byId['tutorial-earth-tester'],i=byId['tutorial-insulation-tester'];
 assert.deepEqual(Array.from(e.pins,p=>p.id),[]);assert.deepEqual(Array.from(i.pins,p=>p.id),['L','E']);
 for(const d of [e,i]){assert.equal(d.diagramOnly,true);assert.equal(d.visualOnly,true);assert.equal(d.kind,'diagram');
 assert.deepEqual(sim.conductingPairs({id:'a',typeId:d.id},d,new Map(),new Set()),[]);}
 assert.deepEqual(Array.from(L.byId[id(42)].project.components,c=>c.typeId),['tutorial-insulation-tester','terminal-2','ground','tutorial-earth-tester']);
 assert.match(L.byId[id(43)].explanation,/her megohmmetre topraklama direncini ölçemez/);
 assert.match(L.byId[id(44)].explanation,/değerler sahneden ölçülmemiştir/);
 assert.equal(L.byId[id(45)].quiz.options[L.byId[id(45)].quiz.answer],'8.000.000 Ω');
 assert.equal(8*1e6,8000000);
});
test('lightning scene is distinct from current protection and references the actual head assembly',()=>{
 const l=L.byId[id(46)],p=L.byId[id(47)],d=byId['tutorial-lightning-protection'];
 assert.equal(d.diagramOnly,true);assert.equal(d.pins.length,0);
 assert.match(l.explanation,/aşırı akım kesicisi veya kaçak akım koruma cihazı değildir/);
 assert.match(l.materials[0].why,/aşırı akım kesicisi veya RCD değildir/);
 assert.deepEqual(Array.from(p.project.components,c=>c.typeId),['tutorial-lightning-protection','tutorial-conductor-cable','terminal-2','ground']);
 assert.match(p.quiz.why,/uzman kontrolü/);
 assert.deepEqual(Array.from(L.byId[sys(43)].project.components,c=>c.typeId),['tutorial-lightning-protection','tutorial-conductor-cable','ground']);
 assert.deepEqual(Array.from(L.byId[sys(44)].project.components,c=>c.typeId),['tutorial-lightning-protection','tutorial-conductor-cable','terminal-2','ground']);
 assert.match(L.byId[sys(43)].quiz.why,/sembol tek başına yeterli değildir/);
 assert.match(L.byId[sys(44)].quiz.why,/uygunluk ayrıca değerlendirilir/);
});
test('wrong three-phase 30-wire motor project replaced by isolated single-phase insulation reference',()=>{
 const l=L.byId[motorId],p=clone(l.project);
 assert.deepEqual(p.components.map(c=>c.typeId),['tutorial-insulation-tester','terminal-2','terminal-2','ground']);
 assert.deepEqual(p.components.map(c=>c.ref),['MET1','XL','XN','PE']);
 assert.equal(p.junctions.length,0);assert.equal(p.wires.length,0);
 assert.equal(l.topicReview.measurementModelAvailable,false);assert.match(l.topicReview.previousTopology,/30 wires/);
 assert.equal(l.batch129Practice.version,'B129');assert.equal(l.batch129Practice.model,'divide');
 assert.equal(l.batch129Practice.prior.quiz.answer,0);assert.match(l.batch129Practice.topologyCorrection,/historical/);
 for(const [[v,a],r] of l.batch129Practice.scenarios)assert.ok(Math.abs(v/a-r)<1e-7);
 assert.equal(l.quiz.options[l.quiz.answer],'10 MΩ');assert.match(l.quiz.why,/matematik örneği/);
 const result=sim.solve(p,byId,{now:1000});
 assert.equal(result.stable,true);assert.equal(result.shortCircuit,false);assert.equal(p.components[0]._powered,false);
 assert.equal(p.components[0]._active,false);assert.equal(p.wires.length,0);
});
test('measurement quiz rejects wiring and stale rebuild attempts through actual editor-facing API',()=>{
 const l=L.byId[motorId],p=clone(l.project),a={c:'pg0',p:'L'},b={c:'pg0',p:'E'};
 assert.equal(mode.ensureGuidedLesson(l).kind,'quiz');
 assert.equal(mode.locksEditing(p),true);assert.equal(mode.allowsGuidedWiring(p),false);
 assert.equal(mode.canStart(p,a),false);assert.equal(mode.beforeWire(p,a,b).ok,false);
 p.tutorialLesson.phase='rebuild';p.tutorialLesson.step=0;
 assert.equal(mode.allowsGuidedWiring(p),false);assert.equal(mode.canStart(p,a),false);assert.equal(mode.beforeWire(p,a,b).ok,false);
});
test('previous grounding candidate remains preserved',()=>{
 assert.equal(L._groundingRepair,true);assert.equal(L._groundingContinuation,true);
 assert.equal(L.byId[id(28)].project.wires.length,4);assert.equal(L.byId['motor-special-outline-017'].project.wires.length,2);
 assert.equal(L.byId[id(27)].project.wires.length,4);
});
