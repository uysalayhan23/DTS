'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..');
const context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/library.js'),'utf8'),context);
const arduino=require('../dist/arduino-library.js').components;
const defs=require('../dist/symbols.js').prepareLibrary([...context.window.COMPONENT_LIBRARY,...arduino]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d]));
const simulation=require('../dist/simulation.js');
let curriculum;
test.before(async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();assert.deepEqual(runtime.errors,[]);
 curriculum=runtime.ctx.DTSTutorialLessons;
 assert.equal(curriculum._twoWireLoopRepair,true);
});
function project(id){
 const p=JSON.parse(JSON.stringify(curriculum.byId[id].project));p.tutorialLesson={id};return p;
}
const part=(p,id)=>p.components.find(c=>c.id===id);
function solve(p){return simulation.solve(p,byId,{now:1000});}
function near(value,expected,tolerance=1e-5){assert.ok(Math.abs(value-expected)<tolerance, value+' ≈ '+expected);}
test('all ten two-wire lessons deliver temperature-dependent series current',()=>{
 for(const [group,variant] of [...['loop-420','loop-powered'].flatMap(g=>[1,2,3,4].map(v=>[g,v])),['active-passive',1],['active-passive',2]]){
  const p=project(group+'-'+variant);
  for(const [temperature,ma] of [[0,4],[25,8],[50,12],[100,20]]){
   part(p,'pt').temperature=temperature;
   const result=solve(p);assert.equal(result.blocked,false);
   assert.equal(part(p,'tx')._instrument.on,true);
   near(part(p,'m')._meter.value*1000,ma,.001);
   if(variant===4)near(part(p,'v-loop')._meter.value,ma/1000*250,.001);
  }
 }
});
test('open return, disabled supply, wrong polarity and wrong meter range cannot produce valid loop current',()=>{
 for(const fault of ['return','supply','polarity','range','probe']){
  const p=project('loop-420-1');
  if(fault==='return')delete part(p,'m-black').probeTarget;
  if(fault==='supply')part(p,'g1').sourceEnabled=false;
  if(fault==='polarity'){p.wires[0].from={c:'g1',p:'M'};part(p,'m-black').probeTarget={c:'g1',p:'P'};}
  if(fault==='range')part(p,'m').meterPosition=3;
  if(fault==='probe')part(p,'m-red').hmtLoopProbe=false;
  solve(p);assert.equal(part(p,'tx')._instrument.on,false,fault);
  assert.ok(!Number.isFinite(part(p,'m')._meter?.value)||Math.abs(part(p,'m')._meter.value)<1e-6,fault);
 }
});
test('missing PT100 and excessive burden do not claim a valid measurement',()=>{
 let p=project('loop-420-4');p.wires=p.wires.filter(w=>!(w.from.c==='pt'&&w.from.p==='A'));
 solve(p);assert.match(part(p,'tx')._instrument.error,/PT100/);
 p=project('loop-420-4');part(p,'r').resistance=10000;solve(p);
 assert.match(part(p,'tx')._instrument.error,/gerilim payı/i);
 assert.ok(!part(p,'tx')._instrument.current.length);
});
