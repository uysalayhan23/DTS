'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
let lessons;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();
 await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);lessons=r.ctx.DTSTutorialLessons;assert.equal(lessons._bjtMeasureRepair,true);});
const part=(p,id)=>p.components.find(c=>c.id===id);
function project(n){const l=lessons.byId['electronic-switching-outline-0'+n],p=JSON.parse(JSON.stringify(l.project));
 p.tutorialLesson={id:l.id};return p;}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
function run(p){return sim.solve(p,byId,{now:1000});}
test('088 cutoff and saturation follow the supply and base switch',()=>{
 const p=project(88);
 for(const [on,region,vce] of [[false,'cutoff',24],[true,'saturation',.2],[false,'cutoff',24]]){
  part(p,'s1').state=on;assert.equal(run(p).stable,true);
  assert.equal(p._tutorialBjtDc.region,region);near(part(p,'v1')._meter.value,vce);
 }
 part(p,'g1').sourceEnabled=false;part(p,'s1').state=true;run(p);
 near(p._tutorialBjtDc.baseA,0);near(part(p,'v1')._meter.value,0);
});
test('089 uses real resistor voltage targets for current balance',()=>{
 const p=project(89);part(p,'s1').state=true;assert.ok(run(p).stable);
 const ib=part(p,'v2')._meter.value/part(p,'rb').resistance,ic=part(p,'v3')._meter.value/part(p,'rl').resistance;
 near(ib,.0049574468085106385);near(ic,.0238);near(ib+ic,p._tutorialBjtDc.emitterA);
 assert.equal(p._tutorialBjtDc.region,'saturation');
});
test('090 measures active gain, rejects cutoff as gain and distinguishes saturation',()=>{
 const p=project(90);part(p,'s1').state=true;run(p);
 const ib=part(p,'v2')._meter.value/part(p,'rb').resistance,ic=part(p,'v3')._meter.value/part(p,'rl').resistance;
 near(ib,.000233);near(ic,.01864);near(ic/ib,80);near(part(p,'v1')._meter.value,5.36);
 assert.equal(p._tutorialBjtDc.region,'active');
 part(p,'rb').resistance=4700;run(p);assert.equal(p._tutorialBjtDc.region,'saturation');
 part(p,'s1').state=false;run(p);near(p._tutorialBjtDc.baseA,0);assert.equal(p._tutorialBjtDc.region,'cutoff');
});
test('probes follow actual polarity and reject missing contacts and wrong mode',()=>{
 const p=project(90),red=part(p,'v2-red'),black=part(p,'v2-black');part(p,'s1').state=true;run(p);
 [red.probeTarget,black.probeTarget]=[black.probeTarget,red.probeTarget];run(p);near(part(p,'v2')._meter.value,-23.3);
 delete red.probeTarget;run(p);assert.equal(part(p,'v2')._meter.display,'OL');assert.equal(part(p,'v2')._meter.value,null);
 red.probeTarget={c:'rb',p:'1'};part(p,'v2').meterPosition=9;run(p);assert.equal(part(p,'v2')._meter.display,'OL');
});
test('missing, duplicate and bridged wiring cannot produce a valid reading',()=>{
 for(const mutate of [
  p=>p.wires.pop(),
  p=>p.wires.push(JSON.parse(JSON.stringify(p.wires[0]))),
  p=>p.wires.push({from:{c:'g1',p:'P'},to:{c:'g1',p:'M'}})
 ]){
  const p=project(90);part(p,'s1').state=true;run(p);mutate(p);
  assert.equal(run(p).blocked,true);assert.equal(p._tutorialBjtDc,undefined);
  assert.equal(part(p,'v1')._meter,undefined);
 }
});
test('lesson narration names assumptions, evidence and self assessment',()=>{
 for(const n of [88,89,90]){
  const l=lessons.byId['electronic-switching-outline-0'+n];assert.ok(l.beginnerSteps.length>=3);
  assert.ok(l.quiz.options[l.quiz.answer]);assert.match(l.explanation,/sanal/i);
  assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
 }
});
