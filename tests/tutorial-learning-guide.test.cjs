'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const guide=require('../dist/tutorial-learning-guide.js'),root=path.resolve(__dirname,'..');
let lessons,runtime;
test.before(async()=>{
 runtime=createTutorialRuntime(root);
 const mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 assert.deepEqual(runtime.errors,[]);
 assert.ok(runtime.ctx.DTSTutorialLearningGuide);
 lessons=runtime.ctx.DTSTutorialLessons.lessons;
});
test('every authored lesson receives grounded guidance without changing the curriculum',()=>{
 assert.equal(lessons.length,1655);
 const before=JSON.stringify(lessons);
 for(const l of lessons){
  const g=guide.build(l);
  assert.ok(g.question&&g.answer&&g.reason&&g.lens&&g.scope,l.id);
  assert.ok(g.evidence.length,l.id);
  assert.equal(g.question,l.quiz.question.trim());
  assert.equal(g.answer,l.quiz.options[l.quiz.answer].trim());
  assert.match(guide.render(l,{phase:'demo'}),/Öğrenme rehberi/);
 }
 assert.equal(JSON.stringify(lessons),before);
 assert.ok(new Set(lessons.map(l=>guide.build(l).question)).size>1000);
});
test('reference-only lessons do not claim measurements or require wiring',()=>{
 const refs=lessons.filter(l=>l.practiceGuide?.method==='reference-only');
 assert.ok(refs.length>800);
 for(const l of refs)assert.match(guide.build(l).scope,/ölçüm sonucu varsayma/,l.id);
});
test('quiz hides the worked answer and HTML is escaped',()=>{
 const l={id:'test',group:'Elektronik',kind:'quiz',quiz:{question:'<script>test</script>',options:['doğru','yanlış'],answer:0,why:'<b>gerekçe</b>'},materials:[]};
 const quiz=guide.render(l,{phase:'quiz'}),demo=guide.render(l,{phase:'demo'});
 assert.ok(!quiz.includes('Gerekçeyi karşılaştır'));
 assert.ok(demo.includes('Gerekçeyi karşılaştır')&&demo.includes('&lt;b&gt;gerekçe&lt;/b&gt;'));
 assert.ok(!demo.includes('<script>'));
 assert.match(guide.attach('<header>Başlık</header><p>Ders</p>',l,{}),/<\/header><section class="tutorial-learning-guide"/);
});
test('expanded evidence survives refresh only within the same lesson',()=>{
 const detail={dataset:{learningDetail:'evidence'},open:true};
 const coach={dataset:{learningLesson:'a'},innerHTML:'',querySelectorAll:s=>s.includes('[open]')?(detail.open?[detail]:[]):[detail]};
 const l={...lessons[0],id:'a'};
 guide.mount(coach,'<header>Başlık</header>',l,{});
 assert.equal(detail.open,true);
 detail.open=false;
 guide.mount(coach,'<header>Başlık</header>',{...l,id:'b'},{});
 assert.equal(coach.dataset.learningLesson,'b');
});
