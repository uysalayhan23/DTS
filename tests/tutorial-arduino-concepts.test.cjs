'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),crypto=require('node:crypto');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
let lessons;
test.before(async()=>{
 const r=createTutorialRuntime(path.resolve(__dirname,'..')),mode=await r.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 assert.equal(r.ctx.DTSTutorialLessons._arduinoConceptRepair,true);
 assert.equal(r.ctx.DTSTutorialLessons._arduinoConceptRepairCount,16);
 lessons=Array.from({length:16},(_,i)=>r.ctx.DTSTutorialLessons.byId['microcontroller-apps-outline-'+String(i+17).padStart(3,'0')]);
});
test('Arduino concept lessons retain their original reference projects',()=>{
 const digest=crypto.createHash('sha256').update(JSON.stringify(lessons.map(l=>l.project))).digest('hex');
 assert.equal(digest,'e64ee36afa6aa6eea1d7945a6928493406b950d6de5ba4cba63fc94195b7755c');
 for(const l of lessons){
  assert.equal(l.kind,'quiz');assert.equal(l.project.referenceOnly,true);
  assert.equal(l.project.wires.length,0);assert.equal(l.practiceGuide.method,'reference-only');
  assert.equal(l.practiceGuide.physicalTestAccepted,false);
 }
});
test('each topic has its own explanation and a relevant question',()=>{
 const expected=[
  /İşlemci, bellek/,/pin, bellek/,/^ADC$/,/^setup\(\)$/,/Girişi oku/,
  /ortak GND/,/aynı yongada/,/arayüzler ve gerilim/,/analog giriş/,
  /^Verify$/,/kart paketinin/,/^Seri Monitör$/,/kart ve bağlantı noktası/,
  /SDA ve SCL/,/16 karakter ve 2 satır/,/setCursor\(0, 1\)/
 ];
 assert.equal(new Set(lessons.map(l=>l.quiz.question)).size,16);
 for(const [i,l] of lessons.entries()){
  assert.match(l.quiz.options[l.quiz.answer],expected[i],l.id);
  assert.ok(l.explanation.length>90&&l.quiz.why.length>20,l.id);
  assert.ok(!l.explanation.includes('görsel/konu çalışma alanıdır'),l.id);
  assert.ok(l.beginnerSteps.length>=3,l.id);
 }
});
test('a newer authored lesson is preserved while other baseline lessons are repaired',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const byId=Object.fromEntries(lessons.map(l=>{
  const copy=JSON.parse(JSON.stringify(l));
  copy.quiz={question:'Eski soru',options:['Giriş/çıkış ve besleme pinleri gerilim sınırı ve ortak referansla incelenir.'],answer:0};
  return [copy.id,copy];
 }));
 const changed=byId['microcontroller-apps-outline-017'];
 changed.quiz={question:'Yeni kaynak sorusu',options:['Yeni yanıt'],answer:0};
 const before=JSON.stringify(changed),L={byId};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/tutorial-arduino-concepts.js'),'utf8'),{window:{DTSTutorialLessons:L}});
 assert.equal(L._arduinoConceptRepairCount,15);
 assert.equal(JSON.stringify(changed),before);
 assert.notEqual(byId['microcontroller-apps-outline-018'].quiz.question,'Eski soru');
});
