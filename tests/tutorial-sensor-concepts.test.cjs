'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),name=n=>'sensor-analog-apps-outline-'+n;
const cases=[
 ['058',['proximity','capacitive-detector','photoeye'],/metal.*plastik.*ışık/is,/varsayımsal/i],
 ['061',['sensor-through-beam'],/besleme.*çıkış.*menzil/is,/etiket|veri sayfası/i],
 ['062',['proximity','capacitive-detector','photoeye'],/PNP.*NPN.*NO.*NC/is,/akım/i],
 ['065',['sensor-hall','reed-no','reed-nc'],/Hall.*reed/is,/mıknatıs/i],
 ['066',['sensor-through-beam'],/karşılıklı.*reflektör.*yansıma/is,/dark-on.*light-on/is]
];
let L;test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
for(const [n,types,concept,question] of cases)test(name(n)+' topic-specific materials, reference limits and inquiry',()=>{
 const l=L.byId[name(n)],p=l.project;assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);assert.equal(l.steps.length,0);
 assert.deepEqual(Array.from(p.components,c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,m=>m.typeId),types);
 assert.deepEqual(Array.from(l.pedagogyReview.componentIds),types);assert.equal(l.practiceGuide.method,'reference-only');
 assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
 assert.match(l.explanation,concept);assert.match(l.quiz.question+' '+l.quiz.why,question);assert.match(l.explanation,/ölçüm yapılmaz/i);
 assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.quiz.options.length,3);assert.ok(l.quiz.options[l.quiz.answer]);
 assert.deepEqual(Array.from(l.practiceGuide.steps),Array.from(l.beginnerSteps));
 for(const [i,rx] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx);
});
test('060 source card teaches transducer and optical digital output rather than stale analog arithmetic',()=>{
 const l=L.byId[name('060')];assert.match(l.explanation,/transdüser/i);assert.match(l.quiz.question,/dark-on/i);assert.doesNotMatch(l.beginnerSteps.join(' ')+l.practiceGuide.steps.join(' ')+l.quiz.question,/0,1 V\/birim|2,5 V|B125/);
 assert.deepEqual(Array.from(l.practiceGuide.steps),Array.from(l.beginnerSteps));assert.equal(l.meb.appLearningGoal,l.learningGoal);
});
