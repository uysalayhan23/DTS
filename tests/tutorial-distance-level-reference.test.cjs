'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),id=n=>'sensor-analog-apps-outline-'+n,ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d]));
const cases=[
 ['076','6.3.3. Mesafe Sensörleri',['sensor-linear-position','sensor-ultrasonic-analog','sensor-laser-distance'],/konum.*ultrasonik.*lazer/is,/temas.*mesafe|mesafe.*temas/is],
 ['077','6.3.3.1. Lazer Sensörleri',['sensor-laser-distance'],/L\+.*Qa.*M\b.*Q\b.*MF/is,/12 mA|10100 mm/is],
 ['078','6.3.3.2. Ultrasonik Sensörler',['sensor-ultrasonic-analog','ultrasonic-switch'],/gidiş.dönüş.*340.*0,34.*kör/is,/yankı.*iki|iki.*yankı/is],
 ['079','6.3.4. Seviye Sensörleri',['sensor-level-analog','float','capacitive-detector'],/4–20 mA.*12 mA.*eşik/is,/12 mA/i],
 ['080','6.3.4.1. Manyetik Şamandıralı Seviye Sensörleri',['float','reed-no','reed-nc'],/şamandıra.*mıknatıs.*reed.*C\/NO\/NC/is,/mıknatıs.*kontak|kontak.*mıknatıs/is]
];
let L,m,r;
test.before(async()=>{r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
for(const [n,title,types,concept,question] of cases)test(id(n)+' accurate concept card, real catalog and four inquiry steps',()=>{
 const l=L.byId[id(n)],p=l.project;assert.equal(l.title,title);assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);
 assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);
 assert.deepEqual(Array.from(p.components,c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,m=>m.typeId),types);
 for(const [i,c] of Array.from(p.components).entries()){assert.ok(byId[c.typeId],c.typeId);assert.notEqual(byId[c.typeId].catalogHidden,true,c.typeId);assert.equal(l.materials[i].componentId,c.id);assert.ok(l.materials[i].why);}
 assert.deepEqual(Array.from(l.pedagogyReview.componentIds),types);assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);
 assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
 assert.match(l.explanation,concept);assert.match(l.explanation,/ölçüm yapılmaz/i);assert.match(l.quiz.question+' '+l.quiz.why,question);
 assert.equal(l.quiz.options.length,3);assert.ok(l.quiz.options[l.quiz.answer]);assert.equal(l.meb.appLearningGoal,l.learningGoal);
 assert.deepEqual(Array.from(l.practiceGuide.steps),Array.from(l.beginnerSteps));assert.equal(l.beginnerSteps.length,4);
 for(const [i,rx] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx);
 const clone=JSON.parse(JSON.stringify(p));clone.tutorialLesson.phase='rebuild';const c=clone.components[0].id;
 assert.equal(m.canStart(clone,{c,p:'1'}),false);assert.equal(m.beforeWire(clone,{c,p:'1'},{c,p:'2'}).ok,false);
});
test('076–080 open through the actual tutorial mode with their reference components and no wires',async()=>{
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(JSON.parse(JSON.stringify(p)))}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const [n,,types] of cases){await m.open(id(n));const p=opened.at(-1);assert.equal(p.tutorialLesson.id,id(n));assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);assert.deepEqual(p.components.map(c=>c.typeId),types)}
 assert.equal(opened.length,cases.length);assert.deepEqual(r.errors,[]);
});
test('077/078/079/080 distinguish measured/ideal quantities and the actual terminal groups',()=>{
 const text=n=>L.byId[id(n)].explanation;
 const laser=byId['sensor-laser-distance'];assert.deepEqual(Array.from(laser.pins,p=>p.id),['L+','Qa','M','Q','MF']);
 assert.match(text('077'),/10–30 V.*4–20 mA.*NPN/is);assert.match(text('077'),/10100 mm.*12 mA.*250 Ω.*3 V/is);assert.match(text('077'),/açık.*akım/is);
 assert.match(text('078'),/analog eğitim uyarlaması/i);assert.match(text('078'),/Q1.*Q2/is);assert.match(text('078'),/sıcaklık/i);
 assert.match(text('079'),/\+24 V.*0 V.*Q/is);assert.match(text('079'),/0 mA.*arıza/is);
 assert.match(text('080'),/13–14.*21–22/is);assert.match(text('080'),/kendi başına gerilim üretmez/i);assert.match(text('080'),/temsili/i);
});
test('076–080 native reference safety rejects unrelated stale saved circuit and preserves wired 081–084',()=>{
 const sim=require('../dist/simulation.js'),clone=v=>JSON.parse(JSON.stringify(v));
 const ordinary=clone(L.byId['motor-forward-reverse-2'].project);delete ordinary.tutorialLesson;ordinary.components.find(c=>c.id==='startF').state=true;
 assert.equal(sim.solve(ordinary,byId,{now:1000}).blocked,false);assert.equal(ordinary.components.find(c=>c.id==='motor')._active,true);
 for(const [n] of cases){const p=clone(L.byId[id(n)].project);assert.equal(sim.solve(p,byId,{now:1000}).reason,'reference-only',id(n));
  for(const referenceOnly of [true,false]){const stale=clone(ordinary);stale.tutorialLesson={id:id(n),phase:'demo',step:0};stale.referenceOnly=referenceOnly;
   for(const c of stale.components){c._active=true;c._motorRPM=1500;}const result=sim.solve(stale,byId,{now:1000});
   assert.equal(result.blocked,true,id(n));assert.equal(result.reason,'reference-only',id(n));assert.ok(stale.components.every(c=>!c._active&&c._motorRPM===undefined),id(n));
  }
 }
 for(const [n,type,target] of [['081','proximity','metal'],['082','capacitive-detector','liquid'],['083','sensor-hall','magnet'],['084','sensor-through-beam','plastic']]){
  const l=L.byId[id(n)],p=clone(l.project);assert.equal(l.kind,'wiring');assert.equal(p.wires.length,7);assert.equal(p.components.find(c=>c.id==='s1').typeId,type);
  assert.notEqual(sim.solve(p,byId,{now:1000}).reason,'reference-only',n);
 }
});
test('analog level and ultrasonic educational catalog models: 4/12/20 mA, correct polarity, open loop and loss of supply',()=>{
 const sim=require('../dist/simulation.js'),devices=require('../dist/device-behavior.js');
 const example=JSON.parse(fs.readFileSync(path.join(root,'Ornekler/B6_DT50.odsdevre'),'utf8'));
 for(const [type,pins] of [['sensor-level-analog',['+','−','Q']],['sensor-ultrasonic-analog',['BN','BU','Q']]]){
  const [plus,minus,out]=pins,map={'L+':plus,'M':minus,'Qa':out};
  const fixture=()=>{const p=structuredClone(example);p.components=p.components.filter(c=>c.id!=='l');
   p.components.find(c=>c.id==='laser').typeId=type;
   p.wires=p.wires.filter(w=>Number(w.id.slice(1))<=4).map(w=>({...w,from:w.from.c==='laser'?{...w.from,p:map[w.from.p]}:w.from,to:w.to.c==='laser'?{...w.to,p:map[w.to.p]}:w.to}));return p};
  const p=fixture(),sensor=p.components.find(c=>c.id==='laser'),a=p.components.find(c=>c.id==='a'),r=p.components.find(c=>c.id==='r'),original=p.wires.slice();
  for(const pos of [0,50,100]){
   sensor.analogPosition=pos;const result=sim.solve(p,byId,{now:1000});assert.equal(result.stable,true,type);assert.equal(sensor._sensorSupply,'ok',type);
   const expect=4+16*pos/100;assert.ok(Math.abs(a._currentValue*1000-expect)<1e-4,type);assert.ok(Math.abs(r._voltageValue-expect/4)<1e-4,type);
   const v=devices.output({...sensor,analogMode:'voltage'},byId[type]);assert.equal(v.unit,'V');assert.equal(v.value,pos/10);
  }
  p.wires=original.filter(w=>w.id!=='w3');sim.solve(p,byId,{now:1000});assert.ok(Math.abs(a._currentValue)<1e-6,type+' open series path');
  p.wires=original.filter(w=>w.id!=='w0');sim.solve(p,byId,{now:1000});assert.equal(sensor._sensorSupply,'off',type);assert.ok(Math.abs(a._currentValue)<1e-6,type+' no supply');
  p.wires=original.map(w=>w.id==='w0'?{...w,to:{c:'laser',p:minus}}:w.id==='w1'?{...w,to:{c:'laser',p:plus}}:w);
  sim.solve(p,byId,{now:1000});assert.equal(sensor._sensorSupply,'reversed',type);assert.ok(Math.abs(a._currentValue)<1e-6,type+' reversed supply');
  p.wires=original;sim.solve(p,byId,{now:1000});assert.equal(sensor._sensorSupply,'ok',type);assert.ok(Math.abs(a._currentValue*1000-20)<1e-4,type+' restored');
 }
});
