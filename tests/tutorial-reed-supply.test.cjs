'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const ROOT=path.resolve(__dirname,'..'),ids=['sensor-analog-apps-src-06','sensor-analog-apps-outline-036','sensor-analog-apps-outline-038'];
let lessons,Arduino,byId,nativeById;const native=require('../dist/simulation.js');
const part=(p,id)=>p.components.find(c=>c.id===id),clone=p=>JSON.parse(JSON.stringify(p));
test.before(async()=>{
 const r=createTutorialRuntime(ROOT),ctx=r.ctx,m=await ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);
 for(const n of ['sensors.js','library.js','electronics-library-v119.js','arduino-library.js','components.js','device-behavior.js','v20.js','acs800.js','simulation.js','arduino-runtime.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT,'dist',n),'utf8'),ctx,{filename:n});
 lessons=ctx.DTSTutorialLessons;Arduino=ctx.DTSArduino;byId=Object.fromEntries(ctx.COMPONENT_LIBRARY.map(d=>[d.id,d]));
 const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'dist/library.js'),'utf8'),context);
 const defs=require('../dist/symbols.js').prepareLibrary([...context.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);nativeById=Object.fromEntries(defs.map(d=>[d.id,d]));
});
for(const id of ids){
 test(id+' Reed: 5 V switch, threshold, open DO and recovery',()=>{
  const l=lessons.byId[id],p=clone(l.project),g=part(p,'ps'),s=part(p,'s1'),b=part(p,'u1'),wires=p.wires.slice();
  assert.equal(l.kind,'wiring');assert.equal(g.dcVoltage,5);assert.equal(wires.length,5);
  let now=1000;const tick=()=>{for(let n=0;n<4;n++)Arduino.tick(p,byId,{now:now+=100});};
  const check=(valid,doValue,powered,input=doValue)=>{
   tick();assert.equal(b._reedInputValid,valid);assert.equal(b._arduinoStatus,valid?'RUN':'HATA');assert.equal(s._mq07ReedPowered,powered);assert.equal(s._mq07ReedDO,doValue);assert.equal(b._arduinoRuntime?.vars.reed,input);
  };
  for(const [magnet,value] of [[0,0],[64,0],[65,1],[80,1]]){s.reedMagnet=magnet;check(true,value,true);}
  g.sourceEnabled=false;
  Arduino.tick(p,byId,{now});assert.equal(b._reedInputValid,false,'source off must invalidate before next read');
  check(false,0,false);const n=clone(p);native.solve(n,nativeById,{now});assert.equal(part(n,'s1')._mq07ReedPowered,false);
  g.sourceEnabled=true;check(true,1,true);
  const signal=wires.find(w=>w.from.c==='s1'&&w.from.p==='DO'||w.to.c==='s1'&&w.to.p==='DO');
  assert.ok(signal);p.wires=wires.filter(w=>w!==signal);check(false,1,true,0);p.wires=wires;check(true,1,true);
  g.dcVoltage=4;check(false,0,false);g.dcVoltage=5;check(true,1,true);
 });
 test(id+' 5 V rail roles and inquiry guide',()=>{
  const l=lessons.byId[id],positive=l.project.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P');assert.equal(positive.length,2);
  for(const w of positive){assert.equal(w.role,'DC+');assert.equal(l.steps.find(s=>s.from.c===w.from.c&&s.from.p===w.from.p&&s.to.c===w.to.c&&s.to.p===w.to.p)?.role,'DC+');}
  for(const marker of ['Tahmin','Kanıt','Neden-sonuç','Öz değerlendirme'])assert.ok(l.beginnerSteps.some(x=>x.includes(marker)),marker);
 });
}
test('mixed Reed and analog exercise cannot report magnet HIGH while external source is off',()=>{
 const p=clone(lessons.byId['sensor-analog-apps-outline-027'].project),g=p.components.find(c=>c.typeId==='arduino-bench-supply'),s=p.components.find(c=>c.typeId==='arduino-reed'),b=p.components.find(c=>c.typeId==='arduino-uno');
 s.reedMagnet=80;let now=1000;function tick(){for(let n=0;n<5;n++)Arduino.tick(p,byId,{now:now+=100})}
 tick();assert.equal(s._mq07ReedDO,1);assert.equal(b._arduinoRuntime.vars.magnet,1);
 g.sourceEnabled=false;tick();assert.equal(s._mq07ReedPowered,false);assert.equal(s._mq07ReedDO,0);assert.equal(b._arduinoRuntime.vars.magnet,0);
 const n=clone(p);native.solve(n,nativeById,{now});assert.equal(n.components.find(c=>c.typeId==='arduino-reed')._mq07ReedPowered,false);assert.equal(n.components.find(c=>c.typeId==='arduino-lm35')._mq07Lm35SupplyOk,false);
 g.sourceEnabled=true;tick();assert.equal(s._mq07ReedDO,1);assert.equal(b._arduinoRuntime.vars.magnet,1);
});
test('all four authored Reed lessons actually open through tutorial mode',async()=>{
 const r=createTutorialRuntime(ROOT),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
 const loaded=[];r.ctx.DTSStudio={load(p){loaded.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const id of [...ids,'sensor-analog-apps-outline-027'])await m.open(id);
 assert.deepEqual(loaded,[...ids,'sensor-analog-apps-outline-027']);assert.deepEqual(r.errors,[]);
});
test('Reed and LM35 5 V authored rail keeps DC+ brown during conductor synchronization',()=>{
 const C=require('../dist/conductors.js');
 for(const id of [...ids,'sensor-analog-apps-src-05','sensor-analog-apps-outline-030','electronic-component-basics-outline-027']){
  const p=clone(lessons.byId[id].project);
  C.synchronize(p,nativeById);
  for(const w of p.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P')){
   assert.equal(w.role,'DC+',id);assert.equal(w.color,'#8b5a2b',id);
  }
 }
});
test('Reed rejects a saved D2-to-other-pin bridge and restores after removal',()=>{
 const p=clone(lessons.byId[ids[0]].project),b=part(p,'u1'),s=part(p,'s1');s.reedMagnet=80;
 let now=1000;const tick=()=>{for(let n=0;n<4;n++)Arduino.tick(p,byId,{now:now+=100})};
 tick();assert.equal(b._reedInputValid,true);
 p.wires.push({id:'bad',from:{c:'u1',p:'D2'},to:{c:'u1',p:'D3'},role:'SIGNAL'});
 tick();assert.equal(b._reedInputValid,false,'D2 must not share an unrelated board pin');
 p.wires.pop();tick();assert.equal(b._reedInputValid,true);
});
test('Reed editor rejects cross-net and unrelated board pin bridges while allowing a broken wire to be rebuilt',()=>{
 const C=require('../dist/conductors.js'),p=clone(lessons.byId[ids[0]].project);
 const ep=(c,p)=>({c,p});
 assert.equal(C.check(p,nativeById,ep('u1','D2'),ep('u1','D3')).ok,false);
 assert.equal(C.check(p,nativeById,ep('ps','P'),ep('ps','M')).ok,false);
 const i=p.wires.findIndex(w=>w.from.c==='s1'&&w.from.p==='DO'),w=p.wires.splice(i,1)[0];
 assert.equal(C.check(p,nativeById,w.from,w.to).ok,true);
});
test('Reed bridge guard covers all lesson aliases, junctions, native solve and recovery',()=>{
 const C=require('../dist/conductors.js'),S=require('../dist/sensors.js');
 const ep=(c,p)=>({c,p}),wire=(from,to,id)=>({from,to,id,role:'SIGNAL',probeLead:true});
 for(const id of ids){
  const p=clone(lessons.byId[id].project),s=part(p,'s1');s.reedMagnet=80;
  p.junctions.push({id:'j1',x:0,y:0});
  p.wires.push(wire(ep('u1','D2'),{j:'j1'},'j-a'),wire({j:'j1'},ep('u1','D3'),'j-b'));
  assert.equal(S.reedWiring(p,undefined,undefined,undefined,nativeById),false,id);
  assert.equal(native.solve(p,nativeById,{now:1000}).blocked,true,id);
  assert.equal(C.check(p,nativeById,ep('ps','P'),ep('ps','M')).ok,false,id);
  p.wires.pop();p.wires.pop();assert.equal(S.reedWiring(p,undefined,undefined,undefined,nativeById),true,id);
  assert.notEqual(native.solve(p,nativeById,{now:1100}).blocked,true,id);
 }
});
