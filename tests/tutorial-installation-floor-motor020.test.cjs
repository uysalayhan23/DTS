'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
const id=n=>'installation-systems-outline-'+String(n).padStart(3,'0'),mid='motor-special-outline-020',clone=p=>JSON.parse(JSON.stringify(p)),m=p=>p.components.find(c=>c.id==='motor');
let L,mode;
test.before(async()=>{const r=createTutorialRuntime(root);mode=await r.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;});
test('10 floor and concealed lessons have topic-specific quiz scenes without fake mounting',()=>{
 const questions=new Set();for(let n=58;n<=67;n++){const l=L.byId[id(n)],p=l.project;
 assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.tutorialLesson.id,l.id);assert.equal(p.tutorialLesson.phase,'quiz');assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);
 assert.ok(p.components.some(c=>c.typeId==='tutorial-conduit'));assert.ok(!p.components.some(c=>['terminal-2-array-4','cable-marker','phone-apartment-box'].includes(c.typeId)));
 assert.deepEqual(Array.from(l.pedagogyReview.componentIds),Array.from(p.components,c=>c.typeId));
 for(const c of p.components){assert.ok(byId[c.typeId]);assert.ok(l.materials.some(m=>m.componentId===c.id&&m.why));}
 assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.meb.appLearningGoal,l.learningGoal);
 assert.equal(l.practiceGuide.steps.length,4);for(const [i,s] of ['Tahmin et','Örnek kanıt','Neden-sonuç','Kendini değerlendir'].entries())assert.ok(l.practiceGuide.steps[i].startsWith(s));questions.add(l.quiz.question);assert.ok(l.quiz.options[l.quiz.answer]);
 const q=clone(p);q.tutorialLesson.phase='rebuild';assert.equal(mode.allowsGuidedWiring(q),false);
 }assert.equal(questions.size,10);
});
test('062 energy/data/phone references are distinct and 067 wall geometry is not claimed',()=>{
 const l=L.byId[id(62)],types=Array.from(l.project.components,c=>c.typeId);
 for(const t of ['socket-power','tutorial-data-outlet','phone-socket','tutorial-conduit'])assert.ok(types.includes(t),t);
 assert.match(l.explanation,/döşeme altı priz kutusu/i);assert.match(l.explanation,/modellenmemiştir/i);
 assert.match(L.byId[id(67)].explanation,/duvar/i);assert.match(L.byId[id(67)].explanation,/modellenmemiştir/i);
});
test('020 retains identity and angle exercise on correct single-phase auxiliary branch',()=>{
 const l=L.byId[mid],p=clone(l.project);assert.equal(l.kind,'wiring');assert.equal(p.tutorialLesson.id,mid);
 assert.deepEqual(p.components.map(c=>c.typeId),['supply-1p','motor-1p','capacitor']);assert.equal(p.wires.length,6);assert.equal(l.steps.length,6);
 assert.equal(p.motor020CapacitorModel,'MOTOR020-IDEAL-CAPACITOR-RUN-TOPOLOGY-V1');assert.equal(m(p).windingConnection,'external');
 for(const [i,w] of p.wires.entries()){const s=l.steps[i];assert.deepEqual(w.from,clone(s.from));assert.deepEqual(w.to,clone(s.to));for(const a of [w.from,w.to])assert.ok(byId[p.components.find(c=>c.id===a.c).typeId].pins.some(x=>x.id===a.p));}
 assert.equal(l.batch129Practice.model,'angle');for(const [[a,b],d] of l.batch129Practice.scenarios){const x=Math.abs(a-b)%360;assert.equal(Math.min(x,360-x),d);}
 assert.match(l.explanation,/varsayımsal/i);assert.equal(l.practiceGuide.physicalTestAccepted,false);
});
test('020 only ideal connection animation: missing main/aux/PE, marker, source or stale graph fail closed',()=>{
 const original=clone(L.byId[mid].project),r=sim.solve(original,byId,{now:1000});assert.equal(r.nativeModel,'motor020-virtual-capacitor-wiring');assert.equal(m(original)._active,true);assert.equal(m(original)._motorRPM,undefined);
 for(const k of ['physicalAcceptance','phaseShiftSolved','torqueSolved','rotorRpmSolved'])assert.equal(r[k],false);
 for(const modify of [p=>p.wires.splice(0,1),p=>p.wires.splice(2,1),p=>p.wires.splice(4,1),p=>p.wires[4].to.p='Z2',p=>p.wires[4].mechanical=true,p=>p.components.find(c=>c.id==='cap').capacitance=0,p=>p.components.find(c=>c.id==='g').sourceEnabled=false,p=>delete p.motor020CapacitorModel,p=>p.junctions.push({id:'j'})]){
 const p=clone(original);modify(p);const r=sim.solve(p,byId,{now:1001});assert.equal(r.nativeModel,'motor020-virtual-capacitor-wiring');assert.equal(r.auxiliaryWindingConnected,false);assert.equal(m(p)._active,false);assert.equal(m(p)._spin,0);}
 const stale=clone(L.byId['motor-forward-reverse-2'].project);assert.equal(stale.wires.length,30);stale.tutorialLesson.id=mid;for(const c of stale.components){c._active=true;c._lampActive=true;c._motorRPM=1500;c._voltageValue=230;}assert.equal(sim.solve(stale,byId,{now:1002}).nativeModel,'motor020-virtual-capacitor-wiring');assert.ok(stale.components.every(c=>!c._active&&!c._lampActive&&c._motorRPM===undefined&&c._voltageValue===undefined));
});
test('guided 020 accepts expected edge and rejects wrong edge; 019 and 049 remain active',()=>{
 const l=L.byId[mid],p=clone(l.project);p.tutorialLesson.phase='rebuild';p.tutorialLesson.step=0;p.wires=[];assert.equal(mode.allowsGuidedWiring(p),true);const s=l.steps[0];assert.equal(mode.beforeWire(p,s.from,s.to).ok,true);assert.equal(mode.beforeWire(p,s.from,{c:'motor',p:'PE'}).ok,false);
 for(const [id,name] of [['motor-special-outline-019','motor019-virtual-capacitor-wiring'],['motor-direct-power-outline-049','sc793-virtual-capacitor-wiring']]){const p=clone(L.byId[id].project);assert.equal(sim.solve(p,byId,{now:1000}).nativeModel,name);assert.equal(m(p)._active,true);}
});
