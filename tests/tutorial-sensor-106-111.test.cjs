'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}},id=n=>'sensor-analog-apps-outline-'+String(n).padStart(3,'0'),copy=v=>JSON.parse(JSON.stringify(v));
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js'),solve=p=>sim.solve(p,byId,{now:1000});
const cases=[
 [106,/ÇALIŞMA PRENSİPLERİ/,['proximity','capacitive-detector','photoeye'],/metal.*girdap akım.*kapasitans.*ışık.*BN.*BU.*BK/is,/metal/i],
 [107,/Duyu Organı/,['bpw34-photodiode','tutorial-microphone','sensor-ntc'],/göz.*ışık.*kulak.*ses.*deri.*sıcaklık.*sinir/is,/ses|mikrofon/i],
 [108,/Algılaması Sonucu Çıkış/,['proximity','sensor-level-analog','encoder-incremental'],/eşik.*4–20 mA.*4\/12\/20 mA.*A\/B\/Z.*30 darbe/is,/12 mA/i],
 [109,/Voltaj Değişimine/,['thermocouple','tutorial-piezo','potentiometer'],/sıcaklık farkı.*mV.*piezo.*geçici.*1\/3.*2,5.*7,5/is,/7,5 V/i],
 [110,/Kapasitans Değişimine/,['capacitor','capacitive-detector','sensor-capacitive-npn'],/C\s*≈\s*ε.*A.*d.*10.*20 pF.*osilatör.*PNP.*NPN/is,/20 pF/i],
 [111,/Manyetizma Etkisine/,['sensor-hall','reed-no','winding'],/Hall.*BN.*BU.*BK.*reed.*13\/14.*manyetik akı.*sabit/is,/sabit|değişen/i]
];
let r,m,L;
test.before(async()=>{r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[]);});
for(const [n,title,types,concept,q] of cases)test(id(n)+' topic-specific source, material identities, four-stage inquiry and reference boundary',()=>{
 const l=L.byId[id(n)],p=l.project;assert.match(l.title,title);assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.tutorialLesson.id,id(n));assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);assert.equal(l.powerSteps.length,0);
 assert.deepEqual(Array.from(p.components,c=>[c.id,c.y,c.ref]),[['pg0',170,'X1'],['pg1',170,'X2'],['pg2',170,'X3']]);assert.deepEqual(Array.from(p.components,c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,c=>c.typeId),types);
 for(const [i,c] of Array.from(p.components).entries()){assert.ok(byId[c.typeId]);assert.notEqual(byId[c.typeId].catalogHidden,true);assert.equal(l.materials[i].componentId,c.id);assert.equal(l.materials[i].label,c.label);assert.ok(l.materials[i].why.length>16);assert.doesNotMatch(l.materials[i].why,/bu eleman ders başlığındaki|sanal deneyde bileşen işlevini/i);if(i>0)assert.ok(p.components[i-1].x+byId[types[i-1]].w+20<=c.x);}
 assert.match(l.explanation,concept);assert.match(l.explanation,/canlı elektriksel ölçüm yapılmaz/i);assert.match(l.quiz.question+' '+l.quiz.options[l.quiz.answer]+' '+l.quiz.why,q);assert.equal(l.quiz.options.length,3);assert.equal(l.beginnerSteps.length,4);assert.deepEqual(Array.from(l.beginnerSteps),Array.from(l.practiceGuide.steps));
 for(const [i,rx] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx);
 assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.meb.outcome.status,'unverified');assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.practiceGuide.pedagogicalAcceptance,false);assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.topicReview.simulationAcceptance,false);assert.equal(l.topicReview.visualAcceptance,false);
 const p2=copy(p);p2.tutorialLesson.phase='rebuild';const a=p2.components[0],pin=byId[a.typeId].pins[0].id;assert.equal(m.canStart(p2,{c:a.id,p:pin}),false);assert.equal(m.beforeWire(p2,{c:a.id,p:pin},{c:p2.components[1].id,p:byId[types[1]].pins[0].id}).ok,false);
});
const activeExample=()=>{const p=copy(L.byId[id(89)].project),s=p.components.find(c=>c.id==='s1'),h=p.components.find(c=>c.id==='h1');s.sensing={target:'metal',distance:150,range:400,offset:0,auto:false};assert.equal(solve(p).blocked,false);assert.equal(h._active,true);return p;};
for(const [n] of cases)test(id(n)+' canonical plus both stale saved flags stop actual energized simulation and clear readouts',()=>{
 const canonical=copy(L.byId[id(n)].project);assert.equal(solve(canonical).reason,'reference-only');
 for(const referenceOnly of [true,false]){const p=activeExample();p.tutorialLesson.id=id(n);p.referenceOnly=referenceOnly;const result=solve(p);assert.equal(result.blocked,true);assert.equal(result.reason,'reference-only');assert.ok(p.components.every(c=>!c._active&&!c._powered&&c._sensorSupply===undefined));assert.ok(p.wires.every(w=>!w._active));}
});
test('106–111 actual opened references are distinct, canonical material terminal sets and quiz keys are accurate',async()=>{
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(copy(p))}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 const questions=new Set(),bodies=new Set();
 for(const [n,,types] of cases){await m.open(id(n));const l=L.byId[id(n)],p=opened.at(-1);assert.equal(p.tutorialLesson.id,id(n));assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);assert.deepEqual(p.components.map(c=>c.typeId),types);questions.add(l.quiz.question);bodies.add(l.explanation);}
 assert.equal(opened.length,6);assert.equal(questions.size,6);assert.equal(bodies.size,6);assert.deepEqual(r.errors,[]);
 for(const [type,pins] of [['bpw34-photodiode',['A','K']],['tutorial-microphone',['+','−']],['sensor-ntc',['1','2']],['encoder-incremental',['+','−','SHIELD','A','B','Z']],['sensor-level-analog',['+','−','Q']],['thermocouple',['+','−','+2','−2']],['tutorial-piezo',['+','−']],['potentiometer',['1','2','3']],['capacitor',['1','2']],['sensor-capacitive-npn',['BN','BU','BK']],['sensor-hall',['BN','BU','BK']],['reed-no',['13','14']],['winding',['1','2']]])assert.deepEqual(Array.from(byId[type].pins,p=>p.id),pins,type);
});
test('exact guard excludes similarly named IDs, ordinary projects, native 103–105 and Hall practice 112',()=>{
 const p=activeExample();for(const near of ['sensor-analog-apps-outline-0106','sensor-analog-apps-outline-1110','sensor-analog-apps-outline-1120']){p.tutorialLesson.id=near;assert.notEqual(solve(p).reason,'reference-only');}delete p.tutorialLesson;assert.equal(solve(p).blocked,false);
 for(const [n,target,distance,range] of [[103,'plastic',12,40],[104,'magnet',4,12],[112,'magnet',4,12]]){const q=copy(L.byId[id(n)].project),s=q.components.find(c=>c.id==='s1');s.sensing={target,distance,range,offset:0,auto:false};assert.equal(solve(q).blocked,false);assert.equal(q.components.find(c=>c.id==='h1')._active,true);}
 const q=copy(L.byId[id(105)].project);assert.equal(solve(q).blocked,false);assert.ok(Math.abs(q.components.find(c=>c.id==='vN')._voltageValue-11.994)<.02);
});
