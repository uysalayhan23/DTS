'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
test('gas lesson uses powered MQ-2 analog path and rejects open connections',async()=>{
 const r=createTutorialRuntime(process.cwd()),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 for(const n of ['sensors.js','library.js','electronics-library-v119.js','arduino-library.js','components.js','device-behavior.js','v20.js','acs800.js','simulation.js','arduino-runtime.js'])vm.runInContext(fs.readFileSync('dist/'+n,'utf8'),r.ctx,{filename:n});
 const l=r.ctx.DTSTutorialLessons.byId['sensor-analog-apps-outline-138'],p=JSON.parse(JSON.stringify(l.project)),defs=Object.fromEntries(r.ctx.COMPONENT_LIBRARY.map(d=>[d.id,d])),b=p.components.find(c=>c.id==='board'),s=p.components.find(c=>c.id==='gas'),w=p.wires.slice();let now=0;
 assert.equal(s.typeId,'arduino-mq2');assert.equal(l.steps.length,5);
 for(const wire of w)for(const end of [wire.from,wire.to])assert.ok(defs[p.components.find(c=>c.id===end.c).typeId].pins.some(pin=>pin.id===end.p));
 const tick=()=>{for(let i=0;i<8;i++)r.ctx.DTSArduino.tick(p,defs,{now:now+=100})};
 tick();assert.equal(b._gas138.valid,true);assert.equal(b._gas138.adc,205);
 s.gasStimulus=100;tick();assert.equal(b._gas138.adc,818);
 for(const wire of w){p.wires=w.filter(x=>x!==wire);tick();assert.equal(b._gas138.valid,false,'open '+wire.id)}
 p.wires=w;tick();assert.equal(b._gas138.valid,true);
 assert.match(l.explanation,/ppm değildir/);
});
