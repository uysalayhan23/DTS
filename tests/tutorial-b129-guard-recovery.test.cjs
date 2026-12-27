'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const test=require('node:test'),assert=require('node:assert/strict');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const ROOT=path.resolve(__dirname,'..');
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const cases={
 AG:{file:'tutorial-active-filter-wired-batch-ag.js',marker:'_activeFilterWiredBatchAG',sha:'8acb0d7972455f498bbee3aee1c0e94156366600648dd4bc75812376db91cb90',count:4},
 AD:{file:'tutorial-modulation-concepts-batch-ad.js',marker:'_modulationConceptBatchAD',sha:'f7bc13467043e4e1e8ef0cb3eb3aaa7af666c11608f217ee7d827c42bef05756',count:7},
 AF:{file:'tutorial-ne555-filter-concepts-batch-af.js',marker:'_conceptBatchAF',sha:'a63beaa2df6678b3dcc601a99a320b9157683eab2cb74d6056b85f98feb578f6',count:9}
};
function fixture(key){
 const spec=cases[key],source=fs.readFileSync(path.join(ROOT,'dist',spec.file),'utf8');
 // The exact authored records are embedded in the historical production guards.
 // Freeze their independently computed digest from the B129 source blobs rather
 // than duplicating ~30 KB of fixtures or trusting whatever source says today.
 const literal=source.match(new RegExp('^const authored'+key+'=(.*);$','m'));
 assert.ok(literal,key+' historical source snapshot missing');
 const records=JSON.parse(literal[1]);
 assert.equal(Object.keys(records).length,spec.count);
 assert.equal(hash(records),spec.sha,key+' historical source snapshots must remain byte-equivalent');
 const byId=Object.fromEntries(Object.values(records).map(l=>[l.id,l]));
 const L={byId};
 return {L,source,spec,apply(){vm.runInNewContext(source,{DTSTutorialLessons:L},{filename:spec.file,timeout:15000});}};
}
for(const key of ['AG','AD','AF']){
 test('B129 '+key+' accepts exact historical authored concepts without activating unverified simulations',()=>{
  const f=fixture(key),before=JSON.parse(JSON.stringify(f.L.byId));
  f.apply();
  assert.equal(f.L[f.spec.marker],true);
  for(const [id,old] of Object.entries(before)){
   const current=f.L.byId[id];
   assert.equal(current.kind,'quiz');assert.equal(current.project.referenceOnly,true);
   assert.equal(current.project.wires.length,0);assert.equal(current.steps.length,0);
   assert.equal(current.pedagogyReview.physicalAcceptance,false);
   assert.equal(current.pedagogyReview.windowsVisualAcceptance,false);
   if(key==='AD'&&id.endsWith('060')){
    assert.equal(hash(current.quiz),hash(old.quiz),'Colpitts authored series-capacitance quiz must be retained');
    assert.equal(current.project.components.length,old.project.components.length+1);
    assert.equal(current.project.components.find(c=>c.ref==='C1').capacitance,10e-9);
    assert.equal(current.project.components.find(c=>c.ref==='C2').capacitance,10e-9);
    assert.match(current.beginnerSteps.at(-1),/5 nF/);
    assert.equal(current.practiceGuide.physicalTestAccepted,false);
   }else assert.equal(hash(current),hash(old),id+' historical source record must be preserved exactly');
   if(key==='AG'){
    const v=f.L.activeFilterWiredReviewVariantsAG[id];
    assert.equal(v.status,'REVIEW_UNACTIVATED');assert.equal(v.lesson.kind,'wiring');
    assert.ok(v.lesson.project.wires.length>0);assert.equal(v.lesson.project.referenceOnly,undefined);
    assert.equal(v.lesson.pedagogyReview.nativeIdealSmallSignalAcceptance,false);
    assert.equal(v.lesson.pedagogyReview.physicalAcceptance,false);
   }
  }
 });
 test('B129 '+key+' rejects a changed authored quiz before any source records mutate',()=>{
  const f=fixture(key),[id]=Object.keys(f.L.byId);f.L.byId[id].quiz.question+=' [unauthorized change]';
  const before=hash(f.L.byId);
  assert.throws(()=>f.apply(),new RegExp('Authored '+key+' (?:concept )?source changed '+id));
  assert.equal(hash(f.L.byId),before);assert.equal(f.L[f.spec.marker],undefined);
 });
}
test('B129 guard recovery preserves the live oscillator/filter/modulation lesson records and offline loader',async()=>{
 const r=createTutorialRuntime(ROOT);
 const mode=await r.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();
 assert.deepEqual(r.errors,[]);
 const L=r.ctx.DTSTutorialLessons;
 for(const marker of ['_activeFilterWiredBatchAG','_filterSourceBatchAC','_installationSafetyBatchR','_sensorBatchJ','_modulationConceptBatchAD','_oscillatorTemrinTruthBatchAE','_conceptBatchAF'])assert.equal(L[marker],true,marker);
 const ids=Array.from({length:30},(_,i)=>'oscillator-filter-apps-outline-'+String(47+i).padStart(3,'0'));
 assert.equal(hash(ids.map(id=>L.byId[id])),'f6b1c873e809f6686c12915ecd8aa981e31a8dbc625cfe1a54b9b5ebc68752aa','600490aa live oscillator records unchanged');
});
