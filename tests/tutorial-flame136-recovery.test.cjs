'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
test('flame lesson has functional supply, analog and digital inputs',async()=>{
 const r=createTutorialRuntime(process.cwd()),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 for(const n of ['sensors.js','library.js','electronics-library-v119.js','arduino-library.js','components.js','device-behavior.js','v20.js','acs800.js','simulation.js','arduino-runtime.js'])vm.runInContext(fs.readFileSync('dist/'+n,'utf8'),r.ctx,{filename:n});
 const l=r.ctx.DTSTutorialLessons.byId['sensor-analog-apps-outline-136'],p=JSON.parse(JSON.stringify(l.project)),defs=Object.fromEntries(r.ctx.COMPONENT_LIBRARY.map(d=>[d.id,d])),b=p.components.find(c=>c.id==='board'),s=p.components.find(c=>c.id==='flame'),w=p.wires.slice();let now=0;
 assert.equal(l.kind,'wiring');assert.equal(s.typeId,'arduino-flame');assert.equal(l.steps.length,6);assert.ok(r.ctx.DTSArduino.verify(b.arduinoSketch).ok);
 for(const wire of w)for(const end of [wire.from,wire.to])assert.ok(defs[p.components.find(c=>c.id===end.c).typeId].pins.some(pin=>pin.id===end.p));
 const tick=()=>{for(let i=0;i<8;i++)r.ctx.DTSArduino.tick(p,defs,{now:now+=100})};
 tick();assert.equal(b._flameInput.valid,true);assert.equal(s._flameADC,900);assert.equal(s._flameDO,0);assert.match(b._arduinoConsole,/900\s+0/);
 s.flamePresent=true;tick();assert.equal(s._flameADC,80);assert.equal(s._flameDO,1);assert.match(b._arduinoConsole,/80\s+1/);
 for(const wire of w){p.wires=w.filter(x=>x!==wire);tick();assert.equal(b._flameInput.valid,false,'open '+wire.id)}
 p.wires=w;tick();assert.equal(b._flameInput.valid,true);
});
