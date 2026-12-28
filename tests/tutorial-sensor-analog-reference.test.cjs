'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),id=n=>'sensor-analog-apps-outline-'+n,ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d]));
const cases=[
 ['069','6.2.6. Renk Sensörler',['sensor-color'],/renk.*aydınlatma.*PNP/is,/renk.*BK|BK.*renk/is],
 ['070','6.3. ANALOG ÇIKIŞLI SENSÖRLER',['sensor-ultrasonic-analog','sensor-linear-position','sensor-laser-distance'],/4–20 mA.*12 mA.*0–10 V/is,/12 mA/i],
 ['071','6.3.1. Sıcaklık Sensörler',['sensor-ntc','sensor-ptc','sensor-pt100'],/NTC.*azal.*PTC.*art.*PT100/is,/NTC.*PT100/is],
 ['072','6.3.1.4. Termokupl',['thermocouple'],/sıcaklık farkı.*mV.*referans/is,/sıcaklık.*aynı|aynı.*sıcaklık/is],
 ['073','6.3.2. Basınç Sensörler',['pressure','capacitor','resistor'],/basınç.*membran.*kapasit.*direnç.*şalter/is,/şalter.*analog|analog.*şalter/is],
 ['074','6.3.2.1. Gerilme (Strain Gauge) Sensörleri',['load-cell','tutorial-concept','resistor'],/gerinim.*direnç.*köprü.*uyartım/is,/gerinim.*direnç|direnç.*gerinim/is],
 ['075','6.3.2.2. Yük Hücresi (Load Cell) Sensörü',['load-cell','weighing-indicator'],/EX\+.*EX−.*SIG\+.*SIG−.*2 mV\/V.*10 mV/is,/2 mV\/V.*5 V|5 V.*2 mV\/V/is]
];
let L,m,r;
test.before(async()=>{r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
for(const [n,title,types,concept,question] of cases)test(id(n)+' correct reference materials, inquiry and quiz without invented measurement',()=>{
 const l=L.byId[id(n)],p=l.project;assert.equal(l.title,title);assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);
 assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);
 assert.deepEqual(Array.from(p.components,c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,m=>m.typeId),types);
 for(const [i,c] of Array.from(p.components).entries()){assert.ok(byId[c.typeId],c.typeId);assert.notEqual(byId[c.typeId].catalogHidden,true,c.typeId);assert.notEqual(c.typeId,'strain-gauge');assert.equal(l.materials[i].componentId,c.id);assert.ok(l.materials[i].why);}
 assert.deepEqual(Array.from(l.pedagogyReview.componentIds),types);assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);
 assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
 assert.match(l.explanation,concept);assert.match(l.explanation,/ölçüm yapılmaz/i);assert.match(l.quiz.question+' '+l.quiz.why,question);assert.equal(l.quiz.options.length,3);assert.ok(l.quiz.options[l.quiz.answer]);
 assert.doesNotMatch(l.quiz.question,/hangi temel teknik ilke doğrudur/i);assert.equal(l.meb.appLearningGoal,l.learningGoal);
 assert.deepEqual(Array.from(l.practiceGuide.steps),Array.from(l.beginnerSteps));assert.equal(l.beginnerSteps.length,4);
 for(const [i,rx] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx);
 const clone=JSON.parse(JSON.stringify(p));clone.tutorialLesson.phase='rebuild';
 const c=clone.components[0].id;assert.equal(m.canStart(clone,{c,p:'1'}),false);assert.equal(m.beforeWire(clone,{c,p:'1'},{c,p:'2'}).ok,false);
});
test('069–075 open in the real tutorial mode with exactly their authored no-wire reference parts',async()=>{
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(JSON.parse(JSON.stringify(p)))}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const [n,,types] of cases){await m.open(id(n));const p=opened.at(-1);assert.equal(p.tutorialLesson.id,id(n));assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);assert.deepEqual(p.components.map(c=>c.typeId),types)}
 assert.equal(opened.length,cases.length);assert.deepEqual(r.errors,[]);
});
test('070/072/075 reference guidance distinguishes actual pin groups and examples from calibration',()=>{
 const analog=L.byId[id('070')],tc=L.byId[id('072')],load=L.byId[id('075')];
 assert.match(analog.explanation,/Qa.*Q.*NPN/is);assert.match(analog.explanation,/seri.*paralel/is);assert.match(analog.explanation,/0 mA.*arıza/is);
 assert.match(tc.explanation,/1\+.*1−.*2\+.*2−/is);assert.match(tc.explanation,/uyartım gerekmez/i);
 assert.match(load.explanation,/EX\+.*SIG\+/s);assert.match(load.explanation,/24 V.*uyartım/is);assert.match(load.explanation,/dara.*kalibrasyon/is);
});
test('069–075 are native reference-only even if a stale saved copy contains an energized unrelated graph',()=>{
 const sim=require('../dist/simulation.js'),clone=v=>JSON.parse(JSON.stringify(v));
 const ordinary=clone(L.byId['motor-forward-reverse-2'].project);delete ordinary.tutorialLesson;ordinary.components.find(c=>c.id==='startF').state=true;
 assert.equal(sim.solve(ordinary,byId,{now:1000}).blocked,false);assert.equal(ordinary.components.find(c=>c.id==='motor')._active,true);
 for(const [n] of cases){
  const ref=clone(L.byId[id(n)].project);assert.equal(sim.solve(ref,byId,{now:1000}).reason,'reference-only',id(n));
  for(const referenceOnly of [true,false]){
   const stale=clone(ordinary);stale.tutorialLesson={id:id(n),phase:'demo',step:0};stale.referenceOnly=referenceOnly;
   for(const c of stale.components){c._active=true;c._motorRPM=1500;}
   const result=sim.solve(stale,byId,{now:1000});assert.equal(result.blocked,true,id(n));assert.equal(result.reason,'reference-only',id(n));
   assert.ok(stale.components.every(c=>!c._active&&c._motorRPM===undefined),id(n));
  }
 }
});
