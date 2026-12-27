'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/library.js'),'utf8'),context);
const defs=require('../dist/symbols.js').prepareLibrary([...context.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),simulation=require('../dist/simulation.js');
const hmtIds=[...['loop-420','loop-powered'].flatMap(g=>[1,2,3,4].map(v=>g+'-'+v)),'active-passive-1','active-passive-2'];
const tx11Ids=['sensor-analog-apps-src-09','sensor-analog-apps-outline-046','sensor-analog-apps-outline-048'];
let curriculum;
test.before(async()=>{
 const r=createTutorialRuntime(root),mode=await r.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);curriculum=r.ctx.DTSTutorialLessons;
});
const part=(p,id)=>p.components.find(c=>c.id===id);
const project=id=>{const p=JSON.parse(JSON.stringify(curriculum.byId[id].project));p.tutorialLesson={id};return p;};
const solve=p=>simulation.solve(p,byId,{now:1000});
const read=p=>part(p,'tx')._instrument;
const near=(a,b,label)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<1e-5,label+': '+a+' ≈ '+b);
const bridge=(p,c,a,d,b)=>p.wires.push({id:'fault-bridge',from:{c,p:a},to:{c:d,p:b},role:'SIGNAL',color:'#43a047',points:[]});
function invalid(p,label){
 const s=read(p);
 assert.ok(s?.error,label+' must reject fault as invalid measurement');
 assert.equal(s.output,undefined,label+' must not produce a live current output');
 assert.equal(s.current.length,0,label+' current source must not be emitted');
}
test('HMT-R ten real lesson graphs: distinguish valid zero temperature from a failed measurement',()=>{
 for(const id of hmtIds){
  const p=project(id);
  for(const [t,mA] of [[0,4],[25,8],[50,12],[100,20]]){
   part(p,'pt').temperature=t;const r=solve(p);
   assert.ok(r.stable&&!r.blocked&&!r.shortCircuit,id);assert.equal(read(p).error,'',id);
   near(read(p).temperature,t,id);near(read(p).output.value,mA,id);
   near(part(p,'m')._meter.value*1000,mA,id+' actual series current');
  }
 }
});
test('HMT-R ten real lesson graphs: reject shorted RTD and external DC on input, recover at same now',()=>{
 for(const id of hmtIds)for(const [c,a,d,b] of [['tx','4','tx','5'],['pt','A','pt','B1'],['g1','P','tx','4'],['g1','M','tx','6']]){
  const p=project(id),label=id+' '+c+'/'+a+' to '+d+'/'+b;
  part(p,'pt').temperature=25;solve(p);assert.equal(read(p).error,'',label);near(read(p).output.value,8,label);
  bridge(p,c,a,d,b);solve(p);invalid(p,label);
  assert.equal(read(p).temperature,undefined,label+' temperature is not valid');
  p.wires.pop();solve(p);assert.equal(read(p).error,'',label+' recovery');near(read(p).temperature,25,label);near(read(p).output.value,8,label);
  near(part(p,'m')._meter.value*1000,8,label+' recovered series current');
 }
});
test('TX11 three real lesson graphs: valid zero and 4–20 mA, separate from bridge faults',()=>{
 for(const id of tx11Ids){
  const p=project(id);
  assert.ok(curriculum.byId[id].practiceGuide.steps.some(x=>x.includes('geçerli 0 kg')),id);
  for(const kg of [0,250,500,750,1000]){
   part(p,'lc').loadWeight=kg;
   const r=solve(p);assert.ok(r.stable&&!r.blocked&&!r.shortCircuit,id);assert.equal(read(p).error,'',id);
   near(read(p).weight,kg,id);near(read(p).input,kg/100,id);near(read(p).output.value,4+kg*.016,id);
   if(part(p,'rout'))near(part(p,'rout')._voltageValue,1+kg*.004,id+' burden');
  }
 }
});
test('TX11 three real lesson graphs: reject shorted signal/excitation and cross-rail bridges, recover at same now',()=>{
 for(const id of tx11Ids)for(const [c,a,d,b] of [['lc','SIG+','lc','SIG−'],['lc','EX+','lc','EX−'],['tx','S+','tx','EX+'],['tx','S−','g1','M'],['tx','EX−','g1','M'],['tx','S+','g1','P']]){
  const p=project(id),label=id+' '+c+'/'+a+' to '+d+'/'+b;
  part(p,'lc').loadWeight=500;solve(p);near(read(p).weight,500,label);
  bridge(p,c,a,d,b);solve(p);invalid(p,label);
  assert.equal(read(p).weight,undefined,label+' must not report valid 0 kg');
  p.wires.pop();solve(p);assert.equal(read(p).error,'',label+' recovery');near(read(p).weight,500,label);near(read(p).output.value,12,label);
 }
});
