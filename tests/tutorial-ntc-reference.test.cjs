'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js'),conductors=require('../dist/conductors.js');
const ep=(c,p)=>({c,p}),clone=x=>JSON.parse(JSON.stringify(x)),part=(p,id)=>p.components.find(c=>c.id===id);
let lesson;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();lesson=r.ctx.DTSTutorialLessons.byId['sensor-analog-apps-outline-055'];assert.deepEqual(r.errors,[]);});
test('NTC reference and output respond to temperature, single open and restored wire',()=>{
 const p=clone(lesson.project),chip=part(p,'u1'),meter=part(p,'v1'),sensor=part(p,'s1');
 for(const [t,high] of [[15,false],[35,true],[15,false]]){
  sensor.temperature=t;assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);
  const s=chip._ntcComparator;assert.ok(s);assert.equal(s.inputV>s.referenceV,high);
  assert.ok(Math.abs(meter._meter.value-s.outputV)<.02);
 }
 sensor.temperature=35;
 const original=p.wires,wire=original.find(w=>w.from.c==='r2'&&w.from.p==='2'&&w.to.c==='u1'&&w.to.p==='2');
 assert.ok(wire);p.wires=original.filter(w=>w!==wire);
 assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);
 assert.equal(chip._ntcComparator.referenceOpen,true);
 assert.ok(chip._ntcComparator.referenceV>23&&meter._meter.value<.1);
 assert.equal(conductors.check(p,byId,wire.from,wire.to).ok,true);
 p.wires=original;assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);
 assert.equal(chip._ntcComparator.referenceOpen,false);assert.ok(meter._meter.value>21);
});
test('NTC rejects distinct-net bridges even with forged measurement flags',()=>{
 const p=clone(lesson.project),original=p.wires;
 for(const [a,b] of [[ep('g1','P'),ep('r2','2')],[ep('g1','M'),ep('s1','2')],[ep('u1','1'),ep('u1','3')],[ep('rb','1'),ep('u1','2')]]){
  assert.equal(conductors.check(p,byId,a,b).ok,false,JSON.stringify([a,b]));
  p.wires=[...original,{id:'bad',from:a,to:b,role:'MEASURE',probeLead:true}];
  assert.equal(sim.solve(p,byId,{now:1000}).blocked,true);assert.equal(part(p,'u1')._ntcComparator,undefined);
  p.wires=original;
 }
 assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);
});
test('NTC probe polarity and inquiry preserve native graph and limits',()=>{
 const p=clone(lesson.project);part(p,'v1-red').probeTarget=ep('g1','M');part(p,'v1-black').probeTarget=ep('u1','1');
 assert.equal(sim.solve(p,byId,{now:1000}).blocked,false);assert.ok(part(p,'v1')._meter.value<-.01);
 for(const [i,re] of [/Tahmin/i,/Kanıt/i,/Neden-sonuç/i,/Öz değerlendirme/i].entries())assert.match(lesson.beginnerSteps[i],re);
 assert.equal(lesson.pedagogyReview.physicalAcceptance,false);
});
