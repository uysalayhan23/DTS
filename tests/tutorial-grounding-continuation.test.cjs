'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
const id=n=>'installation-grounding-outline-'+String(n).padStart(3,'0'),clone=p=>JSON.parse(JSON.stringify(p));
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();
 await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._groundingContinuation,true);});
// Reconstruct only ideal conductive connections, using actual authored wire
// endpoints and the same catalog conductingPairs used by the simulator.
function connectivity(p){
 const nodes=new Map(),links=new Map();
 const key=(c,p)=>c+'/'+p;
 for(const c of p.components){
  const d=byId[c.typeId];assert.ok(d,c.typeId);
  for(const pin of d.pins){nodes.set(key(c.id,pin.id),true);links.set(key(c.id,pin.id),new Set());}
 }
 function add(a,b){assert.ok(nodes.has(a)&&nodes.has(b),a+' / '+b);links.get(a).add(b);links.get(b).add(a);}
 for(const c of p.components)for(const [a,b] of sim.conductingPairs(c,byId[c.typeId],new Map(),new Set()))add(key(c.id,a),key(c.id,b));
 for(const w of p.wires)add(key(w.from.c,w.from.p),key(w.to.c,w.to.p));
 return (a,b)=>{const todo=[a],seen=new Set();while(todo.length){const n=todo.pop();if(n===b)return true;if(seen.has(n))continue;seen.add(n);todo.push(...(links.get(n)||[]));}return false;};
}
const motorId='motor-special-outline-017';
test('029–041 and motor PE learning retain identities, modes and acceptance boundaries',()=>{
 const questions=new Set();
 for(const l of [...Array.from({length:13},(_,i)=>L.byId[id(i+29)]),L.byId[motorId]]){
  assert.equal(l.kind,l.id===motorId?'wiring':'quiz');
  assert.equal(l.practiceGuide.virtualOnly,true);assert.equal(l.practiceGuide.physicalTestAccepted,false);
  assert.equal(l.practiceGuide.pedagogicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
  assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.match(l.safety,/yetkili uzman/);
  assert.equal(l.practiceGuide.steps.length,4);
  for(const [i,s] of ['Tahmin et','Örnek kanıt','Neden-sonuç','Kendini değerlendir'].entries())assert.ok(l.practiceGuide.steps[i].startsWith(s));
  assert.equal(l.practiceGuide.canonicalGraphUnchanged,![motorId,id(33)].includes(l.id));
  assert.deepEqual(Array.from(l.pedagogyReview.componentIds),Array.from(l.project.components,c=>c.typeId));
  assert.equal(l.materials.length,l.project.components.length);
  assert.ok(l.quiz.options[l.quiz.answer]);questions.add(l.quiz.question);
 }
 assert.equal(questions.size,14);
});
test('colon, line and outlet exercise uses five real named references without pretending to measure',()=>{
 const l=L.byId[id(33)],p=l.project;
 assert.deepEqual(Array.from(p.components,c=>c.ref),['BPE','PE-K','PE-L','PE-S','ET']);
 assert.equal(p.wires.length,0);assert.equal(l.topicReview.referenceSceneSource,'installation-grounding-src-03');
 assert.equal(connectivity(p)('pg1/1','pg2/1'),false);
 assert.match(l.explanation,/bağlantısız kavram/);assert.match(l.quiz.why,/fiziksel test gösterilmez/);
});
test('panel and socket reference scenes acknowledge missing circuit and actual measurements',()=>{
 const p=L.byId[id(37)],s=L.byId[id(41)];
 assert.equal(p.project.wires.length,0);assert.match(p.explanation,/pano gövdesi.*çizilmemiştir/);
 assert.match(p.materials.find(m=>m.typeId==='mcb-3p').why,/PE kesicisi değildir/);
 assert.equal(s.project.wires.length,0);assert.match(s.explanation,/kutuplama veya PE sürekliliği ölçülmez/);
 assert.match(L.byId[id(39)].quiz.why,/kopukluk gizli kalabilir/);
});
test('single-phase motor lesson has actual catalog endpoints, exactly two PE wires and no live winding supply',()=>{
 const l=L.byId[motorId],p=clone(l.project);
 assert.equal(p.tutorialLesson.id,motorId);assert.equal(l.batch129Practice.version,'B129');assert.equal(l.batch129Practice.model,'pe');
 assert.deepEqual(p.components.map(c=>c.typeId),['supply-1p','terminal-pe','motor-1p']);assert.equal(p.wires.length,2);
 assert.equal(l.steps.length,2);
 for(const [i,w] of p.wires.entries()){
  assert.equal(w.role,'PE');assert.equal(w.color,'#16a34a');assert.equal(p.colorRoles[w.color],'PE');
  assert.deepEqual(w.from,clone(l.steps[i].from));assert.deepEqual(w.to,clone(l.steps[i].to));
 }
 const has=connectivity(p);assert.equal(has('g1/PE','motor/PE'),true);
 for(const n of ['g1/L','g1/N','motor/U','motor/N','motor/Z1','motor/Z2'])assert.equal(has('g1/PE',n),false,n);
 const result=sim.solve(p,byId,{now:1000});assert.equal(result.stable,true);assert.equal(result.shortCircuit,false);
 assert.equal(Boolean(p.components.find(c=>c.id==='motor')._active),false);
 assert.match(l.powerExplanation,/motor çalıştırılmaz/);
});
test('open PE, PE-to-winding and PE-to-phase scenarios are distinct topology failures',()=>{
 const p=clone(L.byId[motorId].project);
 const open=clone(p);open.wires.pop();assert.equal(connectivity(open)('g1/PE','motor/PE'),false);
 const winding=clone(p);winding.wires[1].to.p='U';
 assert.equal(connectivity(winding)('g1/PE','motor/PE'),false);assert.equal(connectivity(winding)('g1/PE','motor/U'),true);
 const phase=clone(p);phase.wires[0].from.p='L';
 assert.equal(connectivity(phase)('g1/PE','motor/PE'),false);assert.equal(connectivity(phase)('g1/L','motor/PE'),true);
});
test('previous grounding and single-phase PE fixes remain loaded',()=>{
 assert.equal(L._groundingRepair,true);assert.equal(L.byId[id(28)].project.wires.length,4);
 assert.equal(L.byId['motor-special-outline-017'].project.wires.length,2);
 assert.equal(L.byId[id(27)].project.wires.length,4);
});
