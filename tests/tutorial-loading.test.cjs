'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..');

test('offline tutorial bootstrap opens all topic cards even when supplementary guides are pending',async()=>{
 const runtime=createTutorialRuntime(root);
 const mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.openHub();
 const lessons=runtime.ctx.DTSTutorialLessons;
 assert.equal(lessons.lessons.length,1655);
 assert.equal(lessons.topics.length,43);
 assert.equal((runtime.nodes['#tutorialTopicGrid'].innerHTML.match(/tutorial-topic-card/g)||[]).length,43);
 assert.deepEqual(runtime.errors,[]);
 assert.equal(lessons.tutorialSupplementAvailability.complete,false);
 assert.ok(lessons.tutorialSupplementAvailability.pending.includes('B27'));
 assert.equal(lessons._batch27SupplementStatus.status,'BLOCKED_SOURCE_MISMATCH');
 assert.match(runtime.nodes['#tutorialTopicGrid'].innerHTML,/henüz doğrulanamadı/);
 assert.equal(lessons._ana771LateSourceReconciliation,true);
});

test('a missing required script fails visibly and a subsequent retry can load the curriculum',async()=>{
 let fail=true;
 const runtime=createTutorialRuntime(root,{failFile:f=>{
  if(f==='tutorial-expanded-lessons.js'&&fail){fail=false;return true}return false;
 }});
 const mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.openHub();
 assert.match(runtime.nodes['#tutorialTopicGrid'].innerHTML,/yüklenemedi/);
 await mode.openHub();
 assert.equal((runtime.nodes['#tutorialTopicGrid'].innerHTML.match(/tutorial-topic-card/g)||[]).length,43);
});
