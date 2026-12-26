'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
const id=n=>'installation-systems-outline-'+String(n).padStart(3,'0'),mid='motor-special-outline-019',clone=p=>JSON.parse(JSON.stringify(p)),m=p=>p.components.find(c=>c.id==='motor');
let L,mode;
test.before(async()=>{const r=createTutorialRuntime(root);mode=await r.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;});
test('13 surface route lessons have topic-specific references, no false electrical or physical acceptance',()=>{
 const questions=new Set();for(let n=45;n<=57;n++){const l=L.byId[id(n)],p=l.project;
 assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.tutorialLesson.id,l.id);assert.equal(p.tutorialLesson.phase,'quiz');
 assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);assert.equal(l.powerSteps.length,0);
 assert.ok(p.components.some(c=>c.typeId==='tutorial-conduit'),l.id);assert.ok(!p.components.some(c=>['terminal-2-array-4','cable-marker','panel-duct','supply-1p'].includes(c.typeId)),l.id);
 assert.deepEqual(Array.from(l.pedagogyReview.componentIds),Array.from(p.components,c=>c.typeId));
 for(const c of p.components){assert.ok(byId[c.typeId],c.typeId);assert.ok(l.materials.some(x=>x.componentId===c.id&&x.why));}
 assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.practiceGuide.pedagogicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.topicReview.simulationAcceptance,false);
 assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.meb.outcome.status,'unverified');assert.equal(l.practiceGuide.steps.length,4);
 for(const [i,s] of ['Tahmin et','Örnek kanıt','Neden-sonuç','Kendini değerlendir'].entries())assert.ok(l.practiceGuide.steps[i].startsWith(s));assert.ok(l.quiz.options[l.quiz.answer]);questions.add(l.quiz.question);}
 assert.equal(questions.size,13);
});
test('support, bends, ceiling, ties, transition, socket and data scenes identify limitations',()=>{
 for(const n of [50,51,52,53,54])assert.match(L.byId[id(n)].explanation,/modellenmemiştir/);
 for(const [n,s] of [[50,'konsol'],[51,'dönüş'],[52,'tavan'],[53,'kapak']])assert.ok(L.byId[id(n)].explanation.toLocaleLowerCase('tr').includes(s));
 assert.equal(L.byId[id(54)].project.components.filter(c=>c.typeId==='tutorial-conduit').length,2);
 assert.ok(L.byId[id(56)].project.components.some(c=>c.typeId==='socket-power'));assert.ok(L.byId[id(57)].project.components.some(c=>c.typeId==='tutorial-data-outlet'));assert.ok(L.byId[id(57)].project.components.some(c=>c.typeId==='phone-socket'));
 for(const n of [45,50,56,57]){const p=clone(L.byId[id(n)].project);p.tutorialLesson.phase='rebuild';assert.equal(mode.allowsGuidedWiring(p),false);assert.equal(mode.canStart(p,{c:p.components[0].id,p:'1'}),false);}
});
test('019 uses catalog 1-phase/auxiliary terminals and six real endpoint-defined wires',()=>{
 const l=L.byId[mid],p=clone(l.project);assert.equal(l.kind,'wiring');assert.equal(p.tutorialLesson.id,mid);assert.equal(p.tutorialLesson.phase,'demo');
 assert.deepEqual(p.components.map(c=>c.typeId),['supply-1p','motor-1p','capacitor']);assert.equal(m(p).windingConnection,'external');
 assert.equal(p.wires.length,6);assert.equal(l.steps.length,6);assert.equal(p.motor019CapacitorModel,'MOTOR019-IDEAL-CAPACITOR-RUN-TOPOLOGY-V1');
 for(let i=0;i<p.wires.length;i++){const w=p.wires[i],s=l.steps[i];for(const a of [w.from,w.to])assert.ok(byId[p.components.find(c=>c.id===a.c).typeId].pins.some(x=>x.id===a.p));assert.deepEqual(w.from,clone(s.from));assert.deepEqual(w.to,clone(s.to));assert.equal(w.role,s.role);assert.equal(w.color,s.color);}
 assert.ok(p.wires.some(w=>w.from.c==='g'&&w.from.p==='PE'&&w.to.c==='motor'&&w.to.p==='PE'&&w.role==='PE'));
 assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.batch129Practice.model,'slip');
 for(const [[ns,n],expected] of l.batch129Practice.scenarios)assert.equal(Math.round((ns-n)/ns*100),expected);
 assert.match(l.explanation,/1350/);assert.match(l.explanation,/varsayımsal/i);assert.equal(l.meb.appLearningGoal,l.learningGoal);
});
test('019 complete teaching topology only enables animation, no physical phase, torque, RPM acceptance',()=>{
 const p=clone(L.byId[mid].project),r=sim.solve(p,byId,{now:1000});assert.equal(r.nativeModel,'motor019-virtual-capacitor-wiring');assert.equal(r.stable,true);assert.equal(r.auxiliaryWindingConnected,true);assert.equal(m(p)._active,true);assert.equal(m(p)._spin,1);assert.equal(m(p)._motorRPM,undefined);
 for(const k of ['physicalAcceptance','phaseShiftSolved','torqueSolved','rotorRpmSolved'])assert.equal(r[k],false,k);
});
test('019 missing or wrong wires, disabled source, marker mismatch, junction or capacitor faults fail closed',()=>{
 const original=clone(L.byId[mid].project);
 for(const modify of [p=>p.wires.splice(4,1),p=>p.wires.splice(2,1),p=>p.wires.splice(1,1),p=>p.wires[4].to.p='Z2',p=>p.wires[4].mechanical=true,p=>p.components.find(c=>c.id==='cap').capacitance=0,p=>p.components.find(c=>c.id==='g').sourceEnabled=false,p=>delete p.motor019CapacitorModel,p=>p.junctions.push({id:'j',x:1,y:1})]){
 const p=clone(original);sim.solve(p,byId,{now:1000});assert.equal(m(p)._active,true);modify(p);const r=sim.solve(p,byId,{now:1001});assert.equal(r.nativeModel,'motor019-virtual-capacitor-wiring');assert.equal(r.auxiliaryWindingConnected,false);assert.equal(m(p)._active,false);assert.equal(m(p)._spin,0);assert.equal(m(p)._motorRPM,undefined);}
 const p=clone(L.byId['motor-forward-reverse-2'].project);assert.equal(p.wires.length,30);p.tutorialLesson.id=mid;m(p)._active=true;m(p)._motorRPM=1500;for(const c of p.components){c._lampActive=true;c._actuated=true;c._hot=['L'];c._voltageValue=230;c._currentValue=2;}const r=sim.solve(p,byId,{now:1002});assert.equal(r.nativeModel,'motor019-virtual-capacitor-wiring');assert.equal(m(p)._active,false);assert.equal(m(p)._motorRPM,undefined);assert.ok(p.components.every(c=>!c._active&&!c._lampActive&&!c._actuated&&!c._hot.length&&c._voltageValue===undefined&&c._currentValue===undefined));
});
test('019 guided wiring accepts expected endpoints, rejects wrong ones; 049 and earlier lessons preserved',()=>{
 const l=L.byId[mid],p=clone(l.project);assert.equal(mode.ensureGuidedLesson(l).kind,'wiring');p.tutorialLesson.phase='rebuild';p.tutorialLesson.step=0;p.wires=[];
 assert.equal(mode.allowsGuidedWiring(p),true);const s=l.steps[0];assert.equal(mode.canStart(p,s.from),true);assert.equal(mode.beforeWire(p,s.from,s.to).ok,true);assert.equal(mode.beforeWire(p,s.from,{c:'motor',p:'PE'}).ok,false);
 const other=clone(L.byId['motor-direct-power-outline-049'].project),r=sim.solve(other,byId,{now:1000});assert.equal(r.nativeModel,'sc793-virtual-capacitor-wiring');assert.equal(m(other)._active,true);assert.equal(L.byId['motor-special-outline-017'].project.wires.length,2);assert.equal(L.byId['motor-special-outline-018'].kind,'quiz');
});
