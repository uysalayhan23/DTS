'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/library.js'),'utf8'),context);
const defs=require('../dist/symbols.js').prepareLibrary([...context.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),simulation=require('../dist/simulation.js');
let curriculum;
test.before(async()=>{
 const r=createTutorialRuntime(root),mode=await r.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);curriculum=r.ctx.DTSTutorialLessons;
});
const part=(p,id)=>p.components.find(c=>c.id===id);
function project(id){const p=JSON.parse(JSON.stringify(curriculum.byId[id].project));p.tutorialLesson={id};return p;}
function solve(p){const result=simulation.solve(p,byId,{now:1000});assert.equal(result.blocked,false);return part(p,'tx')._instrument;}
function near(a,b){assert.ok(Number.isFinite(a)&&Math.abs(a-b)<.0001,a+' ≈ '+b);}
function load(p,ohms){
 p.components.push({id:'r',typeId:'resistor',resistance:ohms,x:1050,y:500});
 part(p,'m-black').probeTarget={c:'r',p:'1'};
 p.wires.push({id:'return-load',from:{c:'r',p:'2'},to:{c:'tx',p:'8'},role:'SIGNAL'});
}
test('WAZ5 independent supply and input, both polarities and 0/5/10 V',()=>{
 for(const id of ['active-passive-3','active-passive-4']){
  const p=project(id);
  for(const [v,ma] of [[0,4],[5,12],[10,20]]){
   part(p,'g2').dcVoltage=v;const s=solve(p);assert.equal(s.error,'');near(s.output.value,ma);near(part(p,'m')._meter.value*1000,ma);
  }
  part(p,'m-red').probeTarget={c:'tx',p:'8'};part(p,'m-black').probeTarget={c:'tx',p:'7'};
  solve(p);near(part(p,'m')._meter.value*1000,-20);
  p.wires.filter(w=>w.from?.c==='g2').forEach(w=>{w.to.p=w.to.p==='2'?'3':'2';});
  const s=solve(p);assert.match(s.error,/Giriş/);assert.ok(!s.current.length);
 }
});
test('missing supply, missing input, open loop and wrong meter range never report valid output',()=>{
 for(const fault of ['supply','input','probe','range','jack']){
  const p=project('active-passive-3');
  if(fault==='supply')part(p,'g1').sourceEnabled=false;
  if(fault==='input')p.wires=p.wires.filter(w=>!(w.from?.c==='g2'&&w.from.p==='M'));
  if(fault==='probe')delete part(p,'m-black').probeTarget;
  if(fault==='range')part(p,'m').meterPosition=3;
  if(fault==='jack')p.wires.find(w=>w.to?.c==='m-red').from.p='10A';
  const s=solve(p);assert.ok(s.error,fault);assert.ok(!s.current.length,fault);
 }
});
test('WAZ5 load respects the 600 ohm total burden limit',()=>{
 for(const [r,valid] of [[250,true],[599,true],[600,false],[1000,false],[10000,false]]){
  const p=project('active-passive-4');part(p,'g2').dcVoltage=5;load(p,r);const s=solve(p);
  if(valid){assert.equal(s.error,'');near(part(p,'m')._meter.value*1000,12);}
  else {assert.match(s.error,/600/);assert.ok(!s.current.length);}
 }
});
