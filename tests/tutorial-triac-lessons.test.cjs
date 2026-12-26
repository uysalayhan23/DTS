'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._triacSourceRepair,true);});
const part=(p,id)=>p.components.find(c=>c.id===id);
const project=n=>JSON.parse(JSON.stringify(L.byId['electronic-switching-outline-'+String(n).padStart(3,'0')].project));
test('083 AC conduction follows both half-cycles and stops on broken gate',()=>{
 const p=project(83);
 const sample=now=>sim.solveSc17TriacDimmerCycle(p,byId,{now});
 let a=sample(5),b=sample(15);
 assert.ok(a.verified&&b.verified);assert.ok(a.currentA>0&&b.currentA<0);
 p.wires=p.wires.filter(w=>!(w.to.c==='q1'&&w.to.p==='G'));
 a=sample(5);assert.equal(a.verified,false);assert.equal(a.currentA,0);
});
test('084 earlier firing increases resistive RMS; bypass rejected',()=>{
 const p=project(84),driver=part(p,'trg1');
 driver.triggerAngleDeg=45;let early=sim.solveSc17TriacDimmerCycle(p,byId,{now:5});
 driver.triggerAngleDeg=135;let late=sim.solveSc17TriacDimmerCycle(p,byId,{now:5});
 assert.ok(early.verified&&late.verified&&early.rmsV>late.rmsV);
 p.wires.push({from:{c:'ac1',p:'AC'},to:{c:'ac1',p:'RET'}});
 assert.equal(sim.solveSc17TriacDimmerCycle(p,byId,{now:5}).verified,false);
});
test('085 resistance depends on probe targets and rejects external supply',()=>{
 const p=project(85),m=part(p,'pg1'),red=part(p,'pg1-red'),black=part(p,'pg1-black');
 m.meterPosition=14;
 sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');assert.equal(m._meter.value,Infinity);
 part(p,'pg0').virtualFault='mt-shorted';red.probeTarget.p='MT2';black.probeTarget.p='MT1';
 sim.solve(p,byId,{now:1000});assert.equal(m._meter.value,1.5);
 red.probeTarget.p='G';sim.solve(p,byId,{now:1000});assert.equal(m._meter.value,null);
 red.probeTarget.p='MT2';p.components.push({id:'g',typeId:'arduino-bench-supply',dcVoltage:5});
 sim.solve(p,byId,{now:1000});assert.equal(m._meter.value,null);assert.match(m._meter.warning,/Harici/);
});
