'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const ROOT=path.resolve(__dirname,'..');
const ids=['sensor-analog-apps-src-05','sensor-analog-apps-outline-030','electronic-component-basics-outline-027'];
let lessons,Arduino,byId,nativeById;
const native=require('../dist/simulation.js');
const part=(p,id)=>p.components.find(c=>c.id===id);
const clone=p=>JSON.parse(JSON.stringify(p));
test.before(async()=>{
 const runtime=createTutorialRuntime(ROOT),ctx=runtime.ctx,mode=await ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();assert.deepEqual(runtime.errors,[]);
 for(const n of ['sensors.js','library.js','electronics-library-v119.js','arduino-library.js','components.js','device-behavior.js','v20.js','acs800.js','simulation.js','arduino-runtime.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT,'dist',n),'utf8'),ctx,{filename:n});
 lessons=ctx.DTSTutorialLessons;Arduino=ctx.DTSArduino;
 byId=Object.fromEntries(ctx.COMPONENT_LIBRARY.map(d=>[d.id,d]));
 const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'dist/library.js'),'utf8'),context);
 const defs=require('../dist/symbols.js').prepareLibrary([...context.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
 nativeById=Object.fromEntries(defs.map(d=>[d.id,d]));
});
for(const id of ids){
 test(id+' LM35 +5 V switched supply: real Arduino and native agree; restore and open-wire negatives',()=>{
  const l=lessons.byId[id],p=clone(l.project),g=part(p,'ps'),s=part(p,'s1'),b=part(p,'u1'),wires=p.wires.slice();
  assert.equal(l.kind,'wiring');assert.equal(g.dcVoltage,5);assert.equal(wires.length,5);
  let now=1000;
  const tick=()=>{for(let n=0;n<4;n++)Arduino.tick(p,byId,{now:now+=100});};
  const verifyNative=(valid,volts)=>{
   const n=clone(p),s=part(n,'s1');const result=native.solve(n,nativeById,{now});
   assert.equal(result.blocked,false);
   assert.equal(s._mq07Lm35SupplyOk,valid);
   assert.equal(s._mq07Lm35AnalogV,volts);
  };
  const verifyArduino=(valid,adc,volts)=>{
   tick();assert.equal(b._mq07Lm35AdcValid,valid);
   assert.equal(s._mq07Lm35SupplyOk,valid);assert.equal(b._arduinoStatus,valid?'RUN':'HATA');
   assert.equal(b._arduinoRuntime?.vars.adc,adc);assert.equal(s._mq07Lm35OutputV,volts);
  };
  for(const [temperature,adc,volts] of [[0,0,0],[25,51,.25],[50,102,.5],[100,205,1],[125,256,1.25]]){
   s.arduinoValue=temperature;verifyNative(true,volts);verifyArduino(true,adc,volts);
  }
  // Opening the source switch does not change its configured 5 V setpoint.
  g.sourceEnabled=false;verifyNative(false,null);
  Arduino.tick(p,byId,{now}); // while sketch remains delayed
  assert.equal(b._mq07Lm35AdcValid,false,'disabled 5 V source must invalidate even before next analogRead');
  verifyArduino(false,0,0);
  g.sourceEnabled=true;verifyNative(true,1.25);verifyArduino(true,256,1.25);
  for(const w of wires){
   p.wires=wires.filter(x=>x!==w);verifyArduino(false,0,0);
  }
  p.wires=wires;verifyArduino(true,256,1.25);
  g.dcVoltage=4;verifyArduino(false,0,0);
  g.dcVoltage=5;s.arduinoValue=0;verifyArduino(true,0,0);
 });
 test(id+' positive 5 V wires and matching guide must not claim +24 V',()=>{
  const l=lessons.byId[id],p=l.project,positive=p.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P');
  assert.equal(positive.length,2);
  for(const w of positive){
   const step=l.steps.find(s=>s.from.c===w.from.c&&s.from.p===w.from.p&&s.to.c===w.to.c&&s.to.p===w.to.p);
   assert.ok(step,'matching guide step');assert.equal(w.role,'DC+');assert.equal(step.role,'DC+');
  }
 });
}
