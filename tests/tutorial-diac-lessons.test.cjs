'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._diacSourceRepair,true);});
const lesson=n=>L.byId['electronic-switching-outline-'+String(n).padStart(3,'0')];
const part=(p,id)=>p.components.find(c=>c.id===id);
test('086 explains bidirectional breakover and its limits without claiming a measurement',()=>{
 const l=lesson(86);assert.match(l.explanation,/her iki polaritede/);
 assert.match(l.explanation,/gerçek eşik/);assert.match(l.explanation,/fiziksel ölçüm yapılmaz/);
 assert.equal(l.quiz.answer,0);assert.ok(l.beginnerSteps.length>=3);
});
test('087 unpowered resistance checks both directions and rejects wrong probes or supply',()=>{
 const p=JSON.parse(JSON.stringify(lesson(87).project)),m=part(p,'pg1'),red=part(p,'pg1-red'),black=part(p,'pg1-black');
 m.meterPosition=14;
 const solve=()=>sim.solve(p,byId,{now:1000});
 for(const [a,b] of [['A1','A2'],['A2','A1']]){
  red.probeTarget.p=a;black.probeTarget.p=b;solve();assert.equal(m._meter.value,Infinity);assert.equal(m._meter.display,'OL');
 }
 part(p,'pg0').virtualFault='short';solve();assert.equal(m._meter.value,1.5);
 red.probeTarget.p='A1';solve();assert.equal(m._meter.value,null);
 red.probeTarget.p='A2';m.meterPosition=13;solve();assert.equal(m._meter.value,null);
 m.meterPosition=14;p.components.push({id:'g',typeId:'arduino-bench-supply',dcVoltage:5});
 solve();assert.equal(m._meter.value,null);assert.match(m._meter.warning,/Harici/);
});
