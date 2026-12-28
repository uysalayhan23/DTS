'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const Arduino=require('../dist/arduino-runtime.js');
const ROOT=path.resolve(__dirname,'..');
const soundIds=['sensor-analog-apps-outline-053','sensor-analog-apps-src-16','electronic-component-basics-outline-033'];
const pirId='sensor-analog-apps-outline-059';
let lessons,byId;
test.before(async()=>{
 const r=createTutorialRuntime(ROOT),m=await r.ctx.DTSTutorialBootstrap.ensure();
 await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 const context={window:{}};
 for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])
  vm.runInNewContext(fs.readFileSync(path.join(ROOT,'dist',f),'utf8'),context);
 const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([
  ...context.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
 byId=Object.fromEntries(defs.map(d=>[d.id,d]));lessons=r.ctx.DTSTutorialLessons;
});
const ep=(c,p)=>({c,p});
function fixture(id){
 const p=JSON.parse(JSON.stringify(lessons.byId[id].project)),s=p.components.find(c=>['arduino-sound-sensor','arduino-pir'].includes(c.typeId)),
 b=p.components.find(c=>c.typeId==='arduino-uno'),ps=p.components.find(c=>c.typeId==='arduino-bench-supply'),
 h=p.components.find(c=>['arduino-buzzer','arduino-led','arduino-relay-1ch'].includes(c.typeId));
 const original=p.wires.slice(),relay=h.typeId==='arduino-relay-1ch';let now=1000;
 function tick(count=4,step=100){for(let i=0;i<count;i++)Arduino.tick(p,byId,{now:now+=step})}
 const stimulus=on=>{if(id===pirId)s.state=on;else s.arduinoValue=on?800:120;};
 function expect(on,label){
  assert.equal(!!h._active,on,id+' '+label);
  if(h.typeId==='arduino-led')assert.equal(!!h._arduinoOn,on,id+' LED '+label);
  if(h.typeId==='arduino-buzzer')assert.equal(h._arduinoTone,on?440:0,id+' tone '+label);
  if(relay)assert.equal(!!h.state,on,id+' relay '+label);
 }
 return {p,s,b,ps,h,original,relay,tick,stimulus,expect};
}
function wireFor(original,id,pin){return original.find(w=>[w.from,w.to].some(e=>e.c===id&&e.p===pin));}
for(const id of soundIds){
 test(id+' threshold, enabled 5 V source and polarity',()=>{
  const f=fixture(id),{p,s,b,ps,tick,stimulus,expect,original}=f;
  assert.equal(ps.dcVoltage,5);
  assert.equal(typeof b.arduinoSketch,'string');
  stimulus(false);tick();expect(false,'120');
  stimulus(true);tick();expect(true,'800');
  ps.sourceEnabled=false;
  tick(1,1);expect(false,'disabled supply even during delay');
  assert.equal(s._sc471SoundPowered,false);
  assert.equal(Number(b._arduinoRuntime?.outputs.D9||0),0);
  ps.sourceEnabled=true;tick();expect(true,'restored supply');
  ps.dcVoltage=24;tick();expect(false,'wrong voltage');
  ps.dcVoltage=5;tick();expect(true,'restored 5 V');
  p.wires=original.map(w=>({...w,from:w.from.c===ps.id?{...w.from,p:w.from.p==='P'?'M':'P'}:w.from}));
  tick();expect(false,'reversed source');
  p.wires=original;tick();expect(true,'polarity restored');
  stimulus(false);tick();expect(false,'120 again');
 });
 test(id+' every sensor, board and load control wire must be electrical and closed',()=>{
  const {p,s,b,h,original,relay,tick,stimulus,expect}=fixture(id);
  stimulus(true);tick();expect(true,'baseline');
  const checked=original.filter(w=>!relay||![w.from,w.to].some(e=>e.c===h.id&&['COM','NO'].includes(e.p))&&![w.from,w.to].some(e=>e.c==='lamp'));
  for(const w of checked){
   p.wires=original.filter(x=>x!==w);tick();expect(false,'open '+w.id);
   p.wires=original;tick();expect(true,'restored '+w.id);
   p.wires=original.map(x=>x===w?{...x,mechanical:true,role:'MECHANICAL'}:x);
   tick();expect(false,'mechanical '+w.id);
   p.wires=original;tick();expect(true,'electrical '+w.id);
  }
 });
}
test('PIR motion, supply polarity and complete LED current path',()=>{
 const {p,s,b,h,original,tick,stimulus,expect}=fixture(pirId);
 stimulus(false);tick();expect(false,'no motion');
 stimulus(true);tick();expect(true,'motion');
 for(const w of original){
  p.wires=original.filter(x=>x!==w);tick();expect(false,'open '+w.id);
  p.wires=original;tick();expect(true,'restored '+w.id);
  p.wires=original.map(x=>x===w?{...x,mechanical:true,role:'MECHANICAL'}:x);
  tick();expect(false,'mechanical '+w.id);
  p.wires=original;tick();expect(true,'electrical '+w.id);
 }
 p.wires=original.map(w=>w===wireFor(original,s.id,'VCC')?{...w,from:ep(b.id,'GND')}:w===wireFor(original,s.id,'GND')?{...w,from:ep(b.id,'5V')}:w);
 tick();expect(false,'reversed VCC/GND');
 p.wires=original;tick();expect(true,'restored supply');
 const ret=wireFor(original,h.id,'K'),load=wireFor(original,h.id,'A');
 p.wires=original.map(w=>w===ret?{...w,from:ep(h.id,'A')}:w===load?{...w,to:ep(h.id,'K')}:w);
 tick();expect(false,'LED reversed');
 p.wires=original;tick();expect(true,'LED restored');
 stimulus(false);tick();expect(false,'no motion again');
});
test('PIR and sound reject shorted 5V/0V rails and ambiguous D2 bridges, recover after removal',()=>{
 for(const id of [pirId,...soundIds]){
  const {p,b,original,tick,stimulus,expect}=fixture(id);stimulus(true);tick();expect(true,'baseline');
  for(const [a,z] of [['5V','GND'],['D2','5V'],['D2','D3'],['D9','GND'],['D9','D3']]){
   p.wires=[...original,{id:'bad',from:ep(b.id,a),to:ep(b.id,z),role:'SIGNAL'}];
   tick();expect(false,a+'-'+z);
   p.wires=original;tick();expect(true,a+'-'+z+' restored');
  }
 }
});

test('PIR and sound permit a real supply junction but reject a missing junction',()=>{
 for(const id of [pirId,...soundIds]){
  const {p,s,original,tick,stimulus,expect}=fixture(id);stimulus(true);tick();expect(true,'baseline');
  const w=wireFor(original,s.id,'VCC'),j={id:'valid-junction',x:0,y:0};
  p.wires=[...original.filter(x=>x!==w),{...w,id:'a',to:{j:j.id}},{...w,id:'b',from:{j:j.id}}];
  p.junctions.push(j);tick();expect(true,'valid junction');
  p.junctions.pop();tick();expect(false,'absent junction');
  p.wires=original;tick();expect(true,'restored');
  Arduino.clear(p);
  assert.equal(s[id===pirId?'_sc709PirPowered':'_sc471SoundPowered'],undefined,id);
 }
});
test('PIR editor rejects independent net bridges and allows cable restoration',()=>{
 const {p,b,original}=fixture(pirId),conductors=require('../dist/conductors.js');
 for(const [a,z] of [['5V','GND'],['D2','D9']])assert.equal(conductors.check(p,byId,ep(b.id,a),ep(b.id,z)).ok,false);
 for(const c of ['limit','led']){const pins=byId[p.components.find(x=>x.id===c).typeId].pins;assert.equal(conductors.check(p,byId,ep(c,pins[0].id),ep(c,pins[1].id)).ok,false);}
 for(const w of original){p.wires=original.filter(x=>x!==w);assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,w.id);}
});
