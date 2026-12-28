'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync('dist/'+f,'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const by=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
test('thermal lessons are visible and measure signed EMF and series RTD',async()=>{
 const r=createTutorialRuntime(process.cwd()),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
 for(const n of ['033','034']){
  const id='sensor-analog-apps-outline-'+n,l=r.ctx.DTSTutorialLessons.byId[id];
  assert.ok(l&&r.ctx.DTSTutorialLessons.lessons.includes(l));assert.equal(l.kind,'wiring');
  assert.match(l.beginnerSteps.join(' '),/Tahmin.*Kanıt.*Neden-sonuç.*Öz değerlendirme/);
  const p=JSON.parse(JSON.stringify(l.project)),part=id=>p.components.find(c=>c.id===id),solve=()=>sim.solve(p,by,{now:1000});
  if(n==='033'){
   for(const [t,sign] of [[0,-1],[25,0],[50,1],[100,1]]){
    part('tc').temperature=t;solve();assert.equal(Math.sign(part('vm')._voltageValue),sign);
   }
  }else{
   part('sensor').temperature=0;solve();const a=part('am')._currentValue,v=part('vm')._voltageValue;
   part('sensor').temperature=50;solve();assert.ok(part('am')._currentValue<a);assert.ok(part('vm')._voltageValue>v);
  }
  p.wires.pop();solve();assert.equal(part('vm')._voltageValue,null);
 }
});
