'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
test('termokupl 144 measures signed EMF and detects an open lead',async()=>{
 const r=createTutorialRuntime(process.cwd()),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 const ctx={window:{}};for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync('dist/'+f,'utf8'),ctx);
 const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components])),by=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
 const l=r.ctx.DTSTutorialLessons.byId['sensor-analog-apps-outline-144'],p=JSON.parse(JSON.stringify(l.project)),tc=p.components.find(c=>c.id==='tc'),meter=p.components.find(c=>c.id==='vm');
 assert.equal(l.kind,'wiring');assert.equal(p.wires.length,2);
 for(const [temp,sign] of [[0,-1],[25,0],[50,1]]){tc.temperature=temp;sim.solve(p,by,{now:1000});assert.equal(Math.sign(meter._voltageValue),sign)}
 p.wires.pop();sim.solve(p,by,{now:1000});assert.equal(meter._voltageValue == null,true);
});
