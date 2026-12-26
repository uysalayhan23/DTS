'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
let L;
test.before(async()=>{let r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._bjtSourceRepair,true);});
function project(n){return JSON.parse(JSON.stringify(L.byId['electronic-switching-outline-'+String(n).padStart(3,'0')].project));}
const part=(p,id)=>p.components.find(c=>c.id===id);
const link=(p,a,ap,b,bp)=>p.wires.some(w=>w.from.c===a&&w.from.p===ap&&w.to.c===b&&w.to.p===bp||w.to.c===a&&w.to.p===ap&&w.from.c===b&&w.from.p===bp);
test('075 relay and contact follow NPN drive; flyback diode is reverse biased',()=>{
 const p=project(75);
 assert.equal(part(p,'k1').typeId,'coil-relay');
 assert.ok(link(p,'d1','K','k1','A1')&&link(p,'d1','A','k1','A2'));
 for(const on of [false,true,false]){
  part(p,'s1').state=on;const r=sim.solve(p,byId,{now:1000});
  assert.ok(r.stable&&!r.blocked&&!r.shortCircuit);
  assert.equal(!!part(p,'q1')._bjtOn,on);assert.equal(!!part(p,'k1')._active,on);
  assert.equal(!!part(p,'k1no')._closed,on);assert.equal(!!part(p,'h1')._active,on);
  assert.equal(!!part(p,'d1')._diodeForward,false);
 }
 p.wires=p.wires.filter(w=>!(w.from.c==='rb'&&w.to.c==='q1'));part(p,'s1').state=true;sim.solve(p,byId,{now:1000});
 assert.equal(!!part(p,'k1')._active,false);
});
test('076 optical transfer changes with LED and rejects broken isolation',()=>{
 const p=project(76);
 for(const [on,v] of [[false,5],[true,.2],[false,5]]){
  part(p,'sg').state=on;const r=sim.solveSc18OptocouplerCycle(p,byId,{now:1000});
  assert.ok(r.verified&&r.isolated);assert.ok(Math.abs(r.collectorVoltageV-v)<1e-6);
 }
 p.wires.push({from:{c:'g1',p:'M'},to:{c:'g2',p:'M'}});
 const bad=sim.solveSc18OptocouplerCycle(p,byId,{now:1000});assert.equal(bad.verified,false);assert.equal(bad.isolated,false);
});
test('091 PNP diode readings use actual probe targets and reject external circuits',()=>{
 const p=project(91),m=part(p,'pg1'),red=part(p,'pg1-red'),black=part(p,'pg1-black');
 assert.equal(part(p,'pg0').typeId,'bd140-pnp');
 for(const [a,b,value] of [['E','B',.65],['C','B',.65],['B','E',Infinity],['B','C',Infinity],['C','E',Infinity],['B','B',0]]){
  red.probeTarget.p=a;black.probeTarget.p=b;sim.solve(p,byId,{now:1000});assert.equal(m._meter.value,value,a+'/'+b);
 }
 delete red.probeTarget;sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');
 red.probeTarget={c:'pg0',p:'E'};black.probeTarget={c:'pg0',p:'B'};
 m.meterPosition=3;sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');
 m.meterPosition=13;p.components.push({id:'g',typeId:'arduino-bench-supply',dcVoltage:5});
 sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');assert.match(m._meter.warning,/harici/);
});

test('074 NPN diode readings follow probe polarity and reject external circuits',()=>{
 const p=project(74),m=part(p,'pg1'),red=part(p,'pg1-red'),black=part(p,'pg1-black');
 assert.equal(part(p,'pg0').typeId,'bd139-npn');
 for(const [a,b,value] of [['B','E',.65],['B','C',.65],['E','B',Infinity],['C','B',Infinity],['C','E',Infinity],['B','B',0]]){
  red.probeTarget.p=a;black.probeTarget.p=b;sim.solve(p,byId,{now:1000});assert.equal(m._meter.value,value,a+'/'+b);
 }
 delete black.probeTarget;sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');
 black.probeTarget={c:'pg0',p:'E'};m.meterPosition=3;sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');
 m.meterPosition=13;p.components.push({id:'g',typeId:'arduino-bench-supply',dcVoltage:5});
 sim.solve(p,byId,{now:1000});assert.equal(m._meter.display,'OL');assert.match(m._meter.warning,/harici/);
});

test('077 optocoupler transfers light without joining the supplies',()=>{
 const p=project(77);
 for(const [on,v] of [[false,5],[true,.2],[false,5]]){
  part(p,'sg').state=on;const r=sim.solveSc18OptocouplerCycle(p,byId,{now:1000});
  assert.ok(r.verified&&r.isolated);assert.ok(Math.abs(r.collectorVoltageV-v)<1e-6);
 }
 p.wires.push({from:{c:'g1',p:'M'},to:{c:'g2',p:'M'}});
 const r=sim.solveSc18OptocouplerCycle(p,byId,{now:1000});assert.equal(r.verified,false);assert.equal(r.isolated,false);
});

test('078 MOSFET gate switching follows the real load path',()=>{
 const p=project(78);
 for(const [on,expected] of [[false,0],[true,.012],[false,0]]){
  part(p,'s1').state=on;const r=sim.solve(p,byId,{now:1000});
  assert.ok(r.stable&&!r.blocked&&!r.shortCircuit);
  assert.equal(!!part(p,'q1')._mosfetOn,on);
  assert.ok(Math.abs(part(p,'rl')._currentValue-expected)<1e-6);
 }
 p.wires=p.wires.filter(w=>!(w.from.c==='rl'&&w.to.c==='q1'));
 part(p,'s1').state=true;sim.solve(p,byId,{now:1000});assert.equal(part(p,'rl')._currentValue,0);
});
test('079 compares gate voltage and base current without claiming live measurement',()=>{
 const l=L.byId['electronic-switching-outline-079'];
 assert.match(l.explanation,/gate.source/i);assert.match(l.explanation,/ölçümü yapılmaz/);
 assert.equal(l.quiz.options[l.quiz.answer],'Gate–source gerilimi');
});
