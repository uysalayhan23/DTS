'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}},id=n=>'sensor-analog-apps-outline-'+String(n).padStart(3,'0'),copy=v=>JSON.parse(JSON.stringify(v));
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
const cases=[
 [91,/Sensör ve Transdüser Kavramları/,['sensor-ntc','thermocouple','buzzer'],/sıcaklık.*direnç.*sıcaklık farkı.*gerilim.*elektrik.*ses/is,/buzzer/i],
 [92,/1\.1\.1\.1\. Sensör$/,['proximity','capacitive-detector','photoeye'],/metal.*dielektrik.*ışık.*BN.*BU.*BK/is,/metal/i],
 [93,/1\.1\.1\.2\. Transdüser$/,['thermocouple','load-cell','motor-dc'],/\+2.*−2.*EX\+.*SIG\+.*PE/is,/dönüşüm|dönüştür/i],
 [94,/Temel ve Türetilmiş Büyüklükler/,['sensor-pt100','sensor-linear-position','load-cell'],/kelvin.*kilogram|kilogram.*kelvin/is,/6 N/i],
 [95,/Transdüserlerin Sınıflandırılması/,['thermocouple','sensor-pt100','proximity'],/termokupl.*kendi.*PT100.*uyarma.*PNP/is,/uyarma|besleme/i],
 [96,/Dönüştürme Metotları/,['sensor-ntc','tutorial-piezo','sensor-hall'],/direnç.*piezo.*yük.*Hall/is,/piezo/i],
 [97,/Sensörlerin Gelişim Aşamaları/,['reed-no','proximity','encoder-absolute'],/13.*14.*BN.*BU.*BK.*CLK\+.*D\+.*tarih/is,/enkoder/i],
 [98,/Farklı Araç Gereçlerde Kullanılan Sensörler/,['sensor-temperature-humidity','load-cell','encoder-incremental'],/sıcaklık.*nem.*tartı.*motor.*A\/B\/Z/is,/tartı|kuvvet/i],
 [99,/Sensör Seçimi/,['proximity','capacitive-detector','photoeye'],/metal.*kapasitif.*optik.*PNP.*NPN.*NO.*NC/is,/endüktif/i],
 [100,/Sensörlerin Sınıflandırılması/,['sensor-ntc','proximity','sensor-level-analog'],/ölçülen büyüklük.*algılama ilkesi.*çıkış.*4–20 mA/is,/sınıflandır|analog/i]
];
let r,m,L;
test.before(async()=>{r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[]);});
for(const [n,title,types,concept,question] of cases)test(id(n)+' topic-specific evidence, catalog, inquiry and preserved unwired scene',()=>{
 const l=L.byId[id(n)],p=l.project;
 assert.match(l.title,title);assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.tutorialLesson.id,id(n));assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);assert.equal(l.powerSteps.length,0);
 assert.deepEqual(Array.from(p.components,c=>[c.id,c.y,c.ref]),[['pg0',170,'X1'],['pg1',170,'X2'],['pg2',170,'X3']]);
 // Authored scene bounds: a wider replacement must not intersect the next slot.
 for(let i=0;i<p.components.length-1;i++){const a=p.components[i],b=p.components[i+1];assert.ok(a.x+byId[a.typeId].w+20<=b.x,'reference component overlap: '+a.typeId+' / '+b.typeId);}
 assert.deepEqual(Array.from(p.components,c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,x=>x.typeId),types);
 for(const [i,c] of Array.from(p.components).entries()){assert.ok(byId[c.typeId],c.typeId);assert.notEqual(byId[c.typeId].catalogHidden,true);assert.equal(l.materials[i].componentId,c.id);assert.equal(l.materials[i].label,c.label);assert.ok(l.materials[i].why.length>16);assert.doesNotMatch(l.materials[i].why,/bu eleman ders başlığındaki|sanal deneyde bileşen işlevini/i);}
 assert.deepEqual(Array.from(l.pedagogyReview.componentIds),types);assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
 assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.practiceGuide.pedagogicalAcceptance,false);assert.equal(l.topicReview.simulationAcceptance,false);assert.equal(l.topicReview.visualAcceptance,false);
 assert.match(l.explanation,concept);assert.match(l.explanation,/canlı elektriksel ölçüm yapılmaz/i);assert.match(l.quiz.question+' '+l.quiz.options[l.quiz.answer]+' '+l.quiz.why,question);assert.equal(l.quiz.options.length,3);
 assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.meb.outcome.status,'unverified');assert.equal(l.beginnerSteps.length,4);assert.deepEqual(Array.from(l.practiceGuide.steps),Array.from(l.beginnerSteps));
 for(const [i,rx] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx);
 const q=copy(p);q.tutorialLesson.phase='rebuild';const c=q.components[0].id;assert.equal(m.canStart(q,{c,p:byId[types[0]].pins[0].id}),false);assert.equal(m.beforeWire(q,{c,p:'1'},{c,p:'2'}).ok,false);
});
for(const [n] of cases)test(id(n)+' native guard clears live stale wiring independent of saved reference flag',()=>{
 const canonical=copy(L.byId[id(n)].project);assert.equal(sim.solve(canonical,byId,{now:1000}).reason,'reference-only');
 for(const referenceOnly of [true,false]){
  const stale=copy(L.byId[id(89)].project),sensor=stale.components.find(c=>c.id==='s1'),h=stale.components.find(c=>c.id==='h1');sensor.sensing={target:'metal',distance:150,range:400,offset:0,auto:false};
  // Establish genuine powered state before changing identity, not a simulated mock.
  assert.equal(sim.solve(stale,byId,{now:1000}).blocked,false);assert.equal(h._active,true);
  stale.tutorialLesson.id=id(n);stale.referenceOnly=referenceOnly;
  const result=sim.solve(stale,byId,{now:1000});assert.equal(result.blocked,true);assert.equal(result.reason,'reference-only');assert.ok(stale.components.every(c=>!c._active&&!c._powered&&c._sensorSupply===undefined));assert.ok(stale.wires.every(w=>!w._active));
 }
});
test('091–100 actual open uses correct catalog reference scenes, no quiz repetition',async()=>{
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(copy(p))}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 const questions=new Set(),explanations=new Set();
 for(const [n,,types] of cases){await m.open(id(n));const p=opened.at(-1),l=L.byId[id(n)];assert.equal(p.tutorialLesson.id,id(n));assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);assert.deepEqual(p.components.map(c=>c.typeId),types);questions.add(l.quiz.question);explanations.add(l.explanation);}
 assert.equal(opened.length,10);assert.equal(questions.size,10);assert.equal(explanations.size,10);assert.deepEqual(r.errors,[]);
});
test('native guard is exact, does not block ordinary circuit or real 089 buzzer, and catalog terminal groups remain intact',()=>{
 const p=copy(L.byId[id(89)].project);p.components.find(c=>c.id==='s1').sensing={target:'metal',distance:150,range:400,offset:0,auto:false};
 const h=p.components.find(c=>c.id==='h1');assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);assert.equal(h._active,true);
 for(const nearId of ['sensor-analog-apps-outline-0091','sensor-analog-apps-outline-1000']){p.tutorialLesson.id=nearId;assert.notEqual(sim.solve(p,byId,{now:1000}).reason,'reference-only');}
 delete p.tutorialLesson;assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);assert.equal(h._active,true);
 for(const [t,pins] of [['thermocouple',['+','−','+2','−2']],['load-cell',['EX+','EX−','SIG+','SIG−']],['sensor-pt100',['A','B1','B2']],['sensor-linear-position',['1','3','2']],['encoder-absolute',['+','−','CLK+','CLK−','D+','D−']],['encoder-incremental',['+','−','SHIELD','A','B','Z']],['sensor-level-analog',['+','−','Q']]])assert.deepEqual(Array.from(byId[t].pins,x=>x.id),pins,t);
});
