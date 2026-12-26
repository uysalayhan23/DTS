'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const targets=[
 ['circuit-simulation-pcb-outline-015',['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb']],
 ...[136,137,138,139,140].map(n=>['workshop-safety-mechanics-outline-'+n,['tutorial-soldering','tutorial-soldering']]),
 ['circuit-simulation-pcb-outline-016',['tutorial-pcb-layout','tutorial-pcb']],
 ['circuit-simulation-pcb-outline-017',['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb']],
 ['workshop-safety-mechanics-outline-141',['tutorial-pcb-layout','tutorial-pcb']],
 ...[18,19].map(n=>['circuit-simulation-pcb-outline-0'+n,['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb']])
];
let lessons;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();
 await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);lessons=r.ctx.DTSTutorialLessons;assert.equal(lessons._solderPcbRepair,true);});
test('11 lessons keep original quiz type and material graphs, and explicitly state conceptual scope',()=>{
 for(const [id,types] of targets){
  const l=lessons.byId[id];assert.equal(l.kind,'quiz');assert.equal(l.project.wires.length,0);
  assert.deepEqual(Array.from(l.project.components,c=>c.typeId),types);
  assert.match(l.explanation,/ölçülmüş veri değildir/);assert.equal(l.practiceGuide.method,'reference-only');
  assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
  assert.equal(l.practiceGuide.canonicalGraphUnchanged,true);
 }
});
test('practice guide exposes distinct prediction, evidence, cause and self assessment',()=>{
 const questions=new Set();for(const [id] of targets){
  const l=lessons.byId[id];assert.equal(l.practiceGuide.steps.length,4);
  for(const [i,s] of ['Tahmin et','Örnek kanıt','Neden-sonuç','Kendini değerlendir'].entries())assert.ok(l.practiceGuide.steps[i].startsWith(s));
  assert.deepEqual(Array.from(l.beginnerSteps),Array.from(l.practiceGuide.steps));
  assert.ok(l.quiz.options[l.quiz.answer]);questions.add(l.quiz.question);
  assert.ok(l.materials.every(m=>m.why&&!m.why.includes('Başlığın anlattığı gerçek eleman')));
 }
 assert.equal(questions.size,11);
});
test('specific electrical misconceptions are tested without encouraging live measurements or chemical handling',()=>{
 const a=lessons.byId['workshop-safety-mechanics-outline-139'];assert.match(a.explanation,/kurşunsuz lehim mat/);
 assert.equal(a.quiz.options[a.quiz.answer],'İstenmeyen iletken köprüyü');assert.match(a.practiceGuide.observations[0],/paralel yollar/);
 const b=lessons.byId['workshop-safety-mechanics-outline-138'];assert.match(b.quiz.options[b.quiz.answer],/Enerji vermeden/);
 const c=lessons.byId['circuit-simulation-pcb-outline-018'];assert.match(c.safety,/Öğrenci bu derste kimyasal hazırlamaz/);
 assert.match(c.explanation,/kimyasal hazırlama veya gerçek banyo uygulaması içermez/);
 const d=lessons.byId['workshop-safety-mechanics-outline-141'];assert.match(d.quiz.options[d.quiz.answer],/aynı referans yönünde/);
 const e=lessons.byId['circuit-simulation-pcb-outline-019'];assert.equal(e.quiz.options[e.quiz.answer],'Yaklaşık 0 A');
});
test('overlay refuses altered canonical topology before changing any lesson',()=>{
 const copy=JSON.parse(JSON.stringify(Object.fromEntries(targets.map(([id])=>[id,lessons.byId[id]]))));
 const id=targets.at(-1)[0];copy[id].project.wires.push({from:{c:'pg0',p:'X'},to:{c:'pg1',p:'Y'}});
 const before=JSON.stringify(copy);const ctx={DTSTutorialLessons:{byId:copy}};
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist','tutorial-solder-pcb-lessons.js'),'utf8'),ctx);
 assert.equal(ctx.DTSTutorialLessons._solderPcbRepair,false);assert.equal(JSON.stringify(copy),before);
});
