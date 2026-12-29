'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
test('LDR 143 lesson circuit responds to light, power and invalid bridges',async()=>{
 const r=createTutorialRuntime(process.cwd()),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 const ctx={window:{}};for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync('dist/'+f,'utf8'),ctx);
 const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components])),by=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
 const l=r.ctx.DTSTutorialLessons.byId['sensor-analog-apps-outline-143'],p=JSON.parse(JSON.stringify(l.project)),ldr=p.components.find(c=>c.id==='s1'),lamp=p.components.find(c=>c.id==='h1'),ps=p.components.find(c=>c.id==='g1');
 assert.equal(l.kind,'wiring');assert.equal(ldr.typeId,'ldr-gl5528');
 ldr.illuminationLux=1;assert.equal(sim.solve(p,by,{now:1000}).blocked,false);assert.equal(!!lamp._active,true);
 ldr.illuminationLux=1000;assert.equal(sim.solve(p,by,{now:1000}).blocked,false);assert.equal(!!lamp._active,false);
 ps.sourceEnabled=false;sim.solve(p,by,{now:1000});assert.equal(!!lamp._active,false);
 ps.sourceEnabled=true;p.wires.push({id:'fault',from:{c:'g1',p:'P'},to:{c:'s1',p:'2'},role:'SIGNAL',points:[]});assert.equal(sim.solve(p,by,{now:1000}).blocked,true);
});
