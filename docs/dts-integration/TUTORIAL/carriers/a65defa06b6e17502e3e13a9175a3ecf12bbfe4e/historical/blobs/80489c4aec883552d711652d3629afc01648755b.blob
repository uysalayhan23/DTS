'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const Simulation=require('../dist/simulation.js');
const dist=path.join(__dirname,'../dist');
const read=name=>fs.readFileSync(path.join(dist,name),'utf8');
const copy=value=>JSON.parse(JSON.stringify(value));

function loadLesson(){
 const lessons=copy(require('../dist/tutorial-source-outline.js'));
 const ctx={window:{DTSTutorialLessons:lessons}};
 let beforeSpecific;
 for(const name of ['tutorial-pedagogy.js','tutorial-dc-batch-e.js','tutorial-dc-native-batch-o.js','tutorial-source-first20-specific.js']){
  if(name==='tutorial-source-first20-specific.js')beforeSpecific=copy(lessons.byId['dc-circuits-src-01']);
  vm.runInNewContext(read(name),ctx,{filename:name});
 }
 return {lesson:lessons.byId['dc-circuits-src-01'],beforeSpecific};
}
function loadCatalog(){
 const ctx={window:{}};
 for(const name of ['library.js','clamp-meter.js','installation-v118.js','design-library.js','electronics-library-v119.js','electronics-ics-v11920.js','arduino-library.js','dold-library.js','hcfa-library.js','tutorial-components.js'])
  vm.runInNewContext(read(name),ctx,{filename:name});
 return Object.fromEntries(ctx.window.DTSDesignLibrary.extend(ctx.window.COMPONENT_LIBRARY).map(d=>[d.id,d]));
}
const {lesson,beforeSpecific}=loadLesson(),defs=loadCatalog();
const part=(p,id)=>p.components.find(c=>c.id===id);
const target=(p,id,c,pin)=>{part(p,id).probeTarget={c,p:pin}};
const simulate=p=>{const result=Simulation.solve(p,defs,{now:1000});assert.equal(result.blocked,false);return {result,meter:part(p,'m')._meter}};

test('SC082 verified free-probe laboratory retains its authored live experiment after final source overlay',()=>{
 assert.equal(lesson.kind,'explore');
 assert.equal(lesson.project.tutorialExplore?.type,'dc-usage');
 assert.equal(lesson.project.components.length,5);
 assert.equal(lesson.project.wires.length,4);
 assert.equal(lesson.beginnerSteps.length,4,'four native probe exercises must not be overwritten by 3 generic quiz steps');
 assert.deepEqual(copy(lesson.beginnerSteps),beforeSpecific.beginnerSteps);
 assert.equal(lesson.explanation,beforeSpecific.explanation);
 assert.match(lesson.explanation,/24 V|G1|R1/i);
 assert.doesNotMatch(lesson.explanation,/konuya özel kablolu deney olarak doğrulanmış değildir/);
 assert.notEqual(lesson.pedagogyReview?.sourceOutlineConceptual,true);
 assert.notEqual(lesson.pedagogyReview?.simulationAcceptance,false);
});

test('SC082 native baseline, correct polarity, reverse polarity and same-node voltage',()=>{
 const p=copy(lesson.project),baseline=simulate(p);
 assert.equal(baseline.result.shortCircuit,false);
 assert.ok(Math.abs(part(p,'r')._currentValue-.24)<.001);
 for(const [r,b,expected] of [['P','M',24],['M','P',-24],['P','P',0]]){
  const q=copy(lesson.project);target(q,'m-red','g',r);target(q,'m-black','g',b);
  const {meter}=simulate(q);
  assert.equal(meter.warning,'');assert.ok(Math.abs(meter.value-expected)<.02,`${r}/${b}: ${meter.display}`);
 }
});

for(const [caseName,contacts] of [
 ['both tips free',[]],
 ['red tip free',[['m-black','g','M']]],
 ['black tip free',[['m-red','g','P']]],
 ['red tip has invalid pin',[['m-red','g','INVALID'],['m-black','g','M']]],
 ['black tip has missing component',[['m-red','g','P'],['m-black','missing','M']]]
]){
 test(`SC082 detached probe negative: ${caseName} is OL, never a valid 0 V`,()=>{
  const p=copy(lesson.project);
  for(const [id,c,pin] of contacts)target(p,id,c,pin);
  const {meter}=simulate(p);
  assert.equal(meter.display,'OL');assert.equal(meter.value,null);
  assert.match(meter.warning,/prob|temas|ölçüm/i);
 });
}

test('SC082 open load return stops current, but intact source can still be measured',()=>{
 const p=copy(lesson.project);
 p.wires=p.wires.filter(w=>!([w.from,w.to].some(e=>e.c==='r'&&e.p==='2')));
 target(p,'m-red','g','P');target(p,'m-black','g','M');
 const {meter}=simulate(p);
 assert.ok(Math.abs(part(p,'r')._currentValue||0)<.001);
 assert.ok(Math.abs(meter.value-24)<.02,'open resistor return does not remove supply voltage');
});

test('SC082 movable probes can still contact actual power wires, not only terminals',()=>{
 const p=copy(lesson.project);
 const feed=p.wires.find(w=>w.from?.c==='g'&&w.from?.p==='P');
 const ret=p.wires.find(w=>w.to?.c==='g'&&w.to?.p==='M');
 assert.ok(feed?.id&&ret?.id);
 part(p,'m-red').probeTarget={w:feed.id};
 part(p,'m-black').probeTarget={w:ret.id};
 const {meter}=simulate(p);
 assert.equal(meter.warning,'');assert.ok(Math.abs(meter.value-24)<.02);
});

test('SC082 missing V jack cable warns OL but does not change physical load',()=>{
 const p=copy(lesson.project);
 p.wires=p.wires.filter(w=>!([w.from,w.to].some(e=>e.c==='m'&&e.p==='V')));
 target(p,'m-red','g','P');target(p,'m-black','g','M');
 const {meter}=simulate(p);
 assert.equal(meter.display,'OL');assert.match(meter.warning,/yuva|prob/i);
 assert.ok(Math.abs(part(p,'r')._currentValue-.24)<.001);
});

test('SC082 changed scripts are reachable through the offline cache chain',()=>{
 const html=read('index.html'),boot=read('tutorial-bootstrap.js'),mode=read('tutorial-mode.js');
 assert.match(html,/multimeter\.js\?rev=20261201-sc144-probe-contact1/);
 assert.match(html,/tutorial-bootstrap\.js\?rev=20261201-sc146-lesson1/);
 assert.match(boot,/tutorial-mode\.js\?v=20261201-sc146-lesson1/);
 assert.match(mode,/tutorial-source-first20-specific\.js\?v=20261129-sc084-sc101-source-verified1/);
 assert.ok(mode.indexOf('tutorial-source-first20-specific.js?v=')>mode.indexOf('tutorial-curriculum.js?v='));
});
