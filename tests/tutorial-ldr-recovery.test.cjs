'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),sensors=require('../dist/sensors.js');
const rows=[['sensor-analog-apps-src-10','dark','dff969c15bf21267c2f5a2202e8417f42d7c50d7afdb5ba9beeaad4e7a1920aa'],['sensor-analog-apps-outline-050','dark','dff969c15bf21267c2f5a2202e8417f42d7c50d7afdb5ba9beeaad4e7a1920aa'],['sensor-analog-apps-outline-051','dark','e767b6af36c022ec037c0b663a805d7ef7a8f9f30ccfd554457ebd293547fca7'],['sensor-analog-apps-src-11','dim','b4dbf36d9ca46a5ea328d5fb01277bf50738fa65bd0c8757ba0f86b009e14017'],['sensor-analog-apps-outline-052','dim','b4dbf36d9ca46a5ea328d5fb01277bf50738fa65bd0c8757ba0f86b009e14017'],['opamp-apps-src-07','compare','22e949c75829dd3c049e0a5633a323251e8cbba9fb22b4d02aae70fc2f3c4845'],['sensor-analog-apps-outline-054','compare','1d58f8cd4ae1aecc993b759a73828c0a6025fd06a6eed5b1edc024342d3d88de']];
const clone=p=>JSON.parse(JSON.stringify(p)),part=(p,id)=>p.components.find(c=>c.id===id),ep=(c,p)=>({c,p}),solve=p=>sim.solve(p,byId,{now:1000}),edge=(from,to,id,extra={})=>({id,from,to,color:'#43a047',role:'SIGNAL',points:[],...extra});
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
const project=id=>clone(L.byId[id].project);
test('LDR native projects, original graphs and distinct function scopes stay intact',()=>{for(const [id,mode,hash] of rows){const p=project(id);assert.equal(L.byId[id].kind,'wiring',id);assert.equal(sensors.ldrMode(p),mode,id);const actual=crypto.createHash('sha256').update(JSON.stringify({components:p.components.map(c=>[c.id,c.typeId]),wires:p.wires,junctions:p.junctions})).digest('hex');assert.equal(actual,hash,id);assert.equal(sensors.ldrWiring(p),true,id);}});
test('actual source and outline LDR cards load',async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();const opened=[];r.ctx.DTSStudio={load(p){opened.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;for(const [id] of rows)await m.open(id);assert.deepEqual(opened,rows.map(r=>r[0]));assert.deepEqual(r.errors,[]);});
test('dark and DC dimmer respond to lux and power, comparator neighbours remain solvable',()=>{for(const [id,mode] of rows){const p=project(id),ldr=part(p,'s1'),h=part(p,'h1'),g=part(p,'g1');for(const lux of [1,1000]){ldr.illuminationLux=lux;const r=solve(p);assert.equal(r.blocked,false,id+' '+lux);assert.equal(r.shortCircuit,false,id);if(h)assert.equal(!!h._active,mode==='dark'?lux===1:lux===1000,id+' '+lux);}g.sourceEnabled=false;assert.equal(solve(p).blocked,false,id);if(h)assert.equal(!!h._active,false,id);}});
test('separate LDR, reference, gate and load nodes reject editor, saved and junction bridges',()=>{for(const [id,mode] of rows){const p=project(id),pins=[[ep('g1','P'),ep('s1','2')],[ep('g1','M'),ep('s1','2')]];if(mode==='dark')pins.push([ep('u1','1'),ep('q1','G')],[ep('g1','P'),ep('q1','G')],[ep('h1','X1'),ep('h1','X2')]);if(mode==='dim')pins.push([ep('g1','P'),ep('q1','G')],[ep('h1','X1'),ep('h1','X2')]);if(mode==='compare')pins.push([ep('u1','3'),ep('u1','2')],[ep('u1','1'),ep('g1','P')]);for(const [a,b] of pins){assert.equal(conductors.check(p,byId,a,b).ok,false,id+' editor '+JSON.stringify([a,b]));p.wires.push(edge(a,b,'bad'));assert.equal(solve(p).blocked,true,id+' saved bridge');if(part(p,'h1'))assert.equal(!!part(p,'h1')._active,false,id+' cleared');p.wires.pop();assert.equal(solve(p).blocked,false,id+' repaired');}p.junctions.push({id:'testJ',x:0,y:0});p.wires.push(edge(ep('g1','P'),{j:'testJ'},'j1'),edge({j:'testJ'},ep('s1','2'),'j2'));assert.equal(solve(p).blocked,true,id+' junction bridge');p.wires.splice(-2);p.junctions.pop();assert.equal(solve(p).blocked,false,id+' junction removed');}});
test('authored wire repairs, mechanical and probe measurements remain allowed',()=>{for(const [id,mode] of rows){const p=project(id),i=p.wires.findIndex(w=>w.from.c==='g1'&&w.from.p==='P'&&w.to.c==='s1'&&w.to.p==='1');assert.ok(i>=0,id);const w=p.wires.splice(i,1)[0];assert.equal(solve(p).blocked,false,id+' open');assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,id+' restore');p.wires.splice(i,0,w);assert.equal(solve(p).blocked,false,id+' restored');p.wires.push(edge(ep('g1','P'),ep('s1','2'),'mechanical',{mechanical:true,role:'MECHANICAL'}));assert.equal(sensors.ldrWiring(p),true,id);p.wires.pop();if(mode!=='dim'){part(p,'v1-red').probeTarget=ep('s1','2');part(p,'v1-black').probeTarget=ep('g1','M');assert.equal(solve(p).blocked,false,id+' probes');assert.equal(sensors.ldrWiring(p),true,id+' probe measurement');}}});
test('ordinary project without tutorial identity remains outside guard',()=>{const p=project(rows[0][0]);delete p.tutorialLesson;assert.equal(sensors.ldrMode(p),null);assert.equal(sensors.ldrWiring(p,ep('g1','P'),ep('s1','2')),true);});
test('measured sensor node responds to illumination using real DC voltmeter probes',()=>{const p=project('sensor-analog-apps-outline-050');const red=part(p,'v1-red'),black=part(p,'v1-black'),meter=part(p,'v1'),ldr=part(p,'s1');red.probeTarget=ep('s1','2');black.probeTarget=ep('g1','M');meter.meterPosition=4;ldr.illuminationLux=1;assert.equal(solve(p).blocked,false);const dark=meter._meter.value;ldr.illuminationLux=1000;assert.equal(solve(p).blocked,false);const light=meter._meter.value;assert.ok(dark>3&&dark<4);assert.ok(light>21&&light<23);assert.ok(light>dark);assert.equal(meter._meter.mode,'DCV');assert.equal(meter._meter.warning,'');});
test('the 12 V DC dimmer is honestly distinguished from AC phase control and inquiry is present',()=>{for(const id of ['sensor-analog-apps-outline-050','sensor-analog-apps-outline-051','sensor-analog-apps-outline-052']){const l=L.byId[id];for(const [i,re] of [/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].entries())assert.match(l.beginnerSteps.slice(-4)[i],re,id);}const l=L.byId['sensor-analog-apps-outline-052'];assert.match(l.explanation,/12 V DC/i);assert.match(l.explanation,/AC faz/i);assert.match(l.explanation,/modellenmez/i);});
test('external source and a forged MEASURE role cannot bypass the LDR net guard',()=>{const p=project('sensor-analog-apps-outline-050');p.wires.push(edge(ep('g1','P'),ep('s1','2'),'forged',{role:'MEASURE'}));assert.equal(solve(p).blocked,true);p.wires.pop();p.components.push({...part(p,'g1'),id:'foreign',ref:'G2'});p.wires.push(edge(ep('foreign','P'),ep('s1','2'),'foreign+'));assert.equal(solve(p).blocked,true);});

test('comparator lux control solves both authored lessons and reports native reference and output',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=sim;
 runtime.ctx.DTSEditor.byId=byId;
 runtime.ctx.DTSEditor.render=()=>{};
 for(const [id,kind] of rows.filter(([,kind])=>kind==='compare')){
  const p=project(id),chip=part(p,'u1'),meter=part(p,'v1'),red=part(p,'v1-red'),black=part(p,'v1-black');
  assert.equal(mode.setLdrComparatorLux(p,'1'),true,id);
  const dark=chip._ldrComparator;
  assert.ok(dark.inputV<dark.referenceV&&dark.outputV<.1,id);
  assert.ok(Math.abs(dark.referenceV-12)<.02&&Math.abs(dark.spareV)<.1,id);
  assert.equal(mode.setLdrComparatorLux(p,'1000'),true,id);
  const light=chip._ldrComparator;
  assert.ok(light.inputV>light.referenceV&&light.outputV>21&&light.outputV<24,id);
  assert.ok(Math.abs(light.referenceV-dark.referenceV)<.02,id);
  assert.ok(Math.abs(meter._meter.value-light.outputV)<.02,id);
  red.probeTarget=ep('g1','M');black.probeTarget=ep('u1','1');
  assert.equal(mode.setLdrComparatorLux(p,1000),true,id);
  assert.ok(meter._meter.value < -21,id);
  delete black.probeTarget;
  assert.equal(mode.setLdrComparatorLux(p,1000),true,id);
  assert.equal(meter._meter.display,'OL',id);
  assert.equal(mode.setLdrComparatorLux(p,11),false,id);
  part(p,'g1').sourceEnabled=false;
  assert.equal(mode.setLdrComparatorLux(p,1000),false,id);
  assert.equal(chip._ldrComparator,undefined,id);
  part(p,'g1').sourceEnabled=true;
  p.wires=p.wires.filter(w=>!(w.from.c==='u1'&&w.from.p==='7'));
  assert.equal(mode.setLdrComparatorLux(p,1000),false,id);
  assert.equal(chip._ldrComparator,undefined,id);
  assert.equal(meter._meter.display,'OL',id);
  sim.clear(p);
  assert.equal(chip._ldrComparator,undefined,id);
  assert.equal(runtime.ctx.DTSTutorialLessons.byId[id].beginnerSteps.length,4);
 }
});

test('NTC lessons show native threshold crossings and distinguish the 055 reference-open experiment',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=sim;
 runtime.ctx.DTSEditor.byId=byId;
 runtime.ctx.DTSEditor.render=()=>{};
 runtime.ctx.setTimeout=()=>0;
 const opened=[];
 runtime.ctx.DTSStudio={load:p=>opened.push(p.tutorialLesson.id)};
 for(const id of ['opamp-apps-src-08','sensor-analog-apps-outline-055']){
  await mode.open(id);
  const p=clone(runtime.ctx.DTSTutorialLessons.byId[id].project),chip=part(p,'u1'),meter=part(p,'v1');
  const biased=id.endsWith('055');
  const originalGraph=crypto.createHash('sha256').update(JSON.stringify({
   components:p.components.map(c=>[c.id,c.typeId]),wires:p.wires,junctions:p.junctions
  })).digest('hex');
  assert.equal(originalGraph,biased?'6aa6755bdb67a41a493a1e10f645a56751f4991add9697207920450666556cdb':
   '5bcbc56272dfc71db5bd2e86466ec3f9ca7faedc71992b6df2549b6b5bace206',id);
  for(const [temperature,high] of [[15,false],[35,true],[15,false]]){
   assert.equal(mode.setNtcComparatorTemperature(p,temperature),true,id);
   const sample=chip._ntcComparator;
   assert.equal(sample.inputV>sample.referenceV,high,id);
   assert.ok(Math.abs(sample.referenceV-(biased?12.5714:12))<.02,id);
   assert.ok(sample.spareV<.1,id);
   assert.ok(high?meter._meter.value>21:meter._meter.value<.1,id);
  }
  assert.equal(mode.setNtcComparatorTemperature(p,35),true,id);
  part(p,'v1-red').probeTarget=ep('g1','M');
  part(p,'v1-black').probeTarget=ep('u1','1');
  solve(p);
  assert.ok(meter._meter.value < -21,id);
  delete part(p,'v1-red').probeTarget;
  solve(p);
  assert.equal(meter._meter.display,'OL',id);
  part(p,'v1-red').probeTarget=ep('u1','1');
  part(p,'v1-black').probeTarget=ep('g1','M');
  const original=p.wires;
  p.wires=original.filter(w=>!(w.from.c==='r2'&&w.from.p==='2'&&w.to.c==='u1'));
  assert.equal(mode.setNtcComparatorTemperature(p,35),biased,id);
  if(biased){
   assert.equal(chip._ntcComparator.referenceOpen,true,id);
   assert.ok(chip._ntcComparator.referenceV>23&&meter._meter.value<.1,id);
  }else assert.equal(meter._meter.display,'OL',id);
  for(const [from,pin,to] of [['u1','7','u1'],['u1','5','g1'],['s1','2','u1'],['g1','M','u1']]){
   p.wires=original.filter(w=>!(w.from.c===from&&w.from.p===pin&&w.to.c===to));
   assert.equal(mode.setNtcComparatorTemperature(p,35),false,id+'/'+from+'/'+pin);
   assert.equal(meter._meter.display,'OL',id);
  }
  p.wires=original;
  part(p,'g1').sourceEnabled=false;
  assert.equal(mode.setNtcComparatorTemperature(p,35),false,id);
  assert.equal(chip._ntcComparator,undefined,id);
  assert.equal(meter._meter.display,'OL',id);
  assert.match(runtime.ctx.DTSTutorialLessons.byId[id].beginnerSteps.join(' '),/Tahmin.*Kanıt.*Neden-sonuç.*Öz değerlendirme/);
 }
 assert.deepEqual(opened,['opamp-apps-src-08','sensor-analog-apps-outline-055']);
});

test('NTC lamp lessons separate a warm gate command from current through the lamp',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=sim;
 runtime.ctx.DTSEditor.byId=byId;
 runtime.ctx.DTSEditor.render=()=>{};
 runtime.ctx.setTimeout=()=>0;
 const opened=[];
 runtime.ctx.DTSStudio={load:p=>opened.push(p.tutorialLesson.id)};
 const ids=['src-01','outline-031','outline-085'].map(id=>'sensor-analog-apps-'+id);
 for(const id of ids){
  await mode.open(id);
  const p=clone(runtime.ctx.DTSTutorialLessons.byId[id].project),lamp=part(p,'h1'),chip=part(p,'u1'),meter=part(p,'v1');
  assert.equal(p.components.length,13,id);
  const hash=crypto.createHash('sha256').update(JSON.stringify({
   components:p.components.map(c=>[c.id,c.typeId]),wires:p.wires,junctions:p.junctions
  })).digest('hex');
  assert.equal(hash,id.endsWith('031')?'1f94b62d69b53af908fb002d4c631f5a92917f42a78ade8a1cbbeef9a1298289':
   '3fcbb11d1899c783941cf647b192c97dd3710e95db77b52848ec12041287c871',id);
  for(const [temperature,lit] of [[15,false],[35,true],[15,false]]){
   assert.equal(mode.setNtcComparatorTemperature(p,temperature),true,id);
   assert.equal(lamp._active,lit,id);
   assert.equal(chip._ntcComparator.lampCurrentA,lit?.1:0,id);
   assert.ok(Math.abs(chip._ntcComparator.referenceV-12)<.02,id);
  }
  part(p,'v1-red').probeTarget=ep('g1','M');
  part(p,'v1-black').probeTarget=ep('u1','1');
  assert.equal(mode.setNtcComparatorTemperature(p,35),true,id);
  assert.ok(meter._meter.value < -21,id);
  delete part(p,'v1-red').probeTarget;
  solve(p);
  assert.equal(meter._meter.display,'OL',id);
  part(p,'v1-red').probeTarget=ep('u1','1');
  part(p,'v1-black').probeTarget=ep('g1','M');
  if(id.endsWith('085')){
   const model=runtime.ctx.DTSTutorialLessons.byId[id].batch125Practice;
   assert.equal(model.observe(5000,10000,24),16);
   assert.equal(model.observe(20000,10000,24),8);
  }
  const original=p.wires;
  p.wires=original.filter(w=>!(w.from.c==='h1'&&w.from.p==='X2'));
  assert.equal(mode.setNtcComparatorTemperature(p,35),true,id);
  assert.ok(chip._ntcComparator.gateV>10,id);
  assert.equal(chip._ntcComparator.lampCurrentA,0,id);
  assert.equal(lamp._active,false,id);
  p.wires=original;
  const bridge=edge(ep('g1','P'),ep('s1','2'),'ntc-test-bridge',{role:'MEASURE',probeLead:true});
  assert.equal(conductors.check(p,byId,bridge.from,bridge.to).ok,false,id);
  p.wires=[...original,bridge];
  assert.equal(solve(p).blocked,true,id);
  assert.equal(lamp._active,false,id);
  p.wires=original;
  part(p,'g1').sourceEnabled=false;
  assert.equal(mode.setNtcComparatorTemperature(p,35),false,id);
  assert.equal(meter._meter.display,'OL',id);
  assert.match(runtime.ctx.DTSTutorialLessons.byId[id].beginnerSteps.join(' '),/Tahmin.*Kanıt.*Neden-sonuç.*Öz değerlendirme/);
 }
 assert.deepEqual(opened,ids);
});

test('PTC lamp separates inverted sensing from the switched load and rejects fault readings',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=sim;
 runtime.ctx.DTSEditor.byId=byId;
 runtime.ctx.DTSEditor.render=()=>{};
 runtime.ctx.setTimeout=()=>0;
 const id='sensor-analog-apps-src-02',opened=[];
 runtime.ctx.DTSStudio={load:p=>opened.push(p.tutorialLesson.id)};
 await mode.open(id);
 assert.deepEqual(opened,[id]);
 const lesson=runtime.ctx.DTSTutorialLessons.byId[id],p=clone(lesson.project);
 const chip=part(p,'u1'),lamp=part(p,'h1'),meter=part(p,'v1');
 const original=p.wires;
 const graph=crypto.createHash('sha256').update(JSON.stringify({
  components:p.components.map(c=>[c.id,c.typeId]),wires:p.wires,junctions:p.junctions
 })).digest('hex');
 assert.equal(graph,'8aab66621898a9ba14f95d397c6e338eb2162573c95c1bb27569fa11b86d7f3d');
 for(const [temp,lit] of [[35,false],[65,true],[35,false]]){
  assert.equal(mode.setPtcLampTemperature(p,temp),true);
  const sample=chip._ptcLamp;
  assert.equal(sample.inputV<sample.referenceV,lit);
  assert.ok(Math.abs(sample.referenceV-12)<.02);
  assert.equal(lamp._active,lit);
  assert.equal(sample.lampCurrentA,lit?.1:0);
 }
 part(p,'v1-red').probeTarget=ep('g1','M');
 part(p,'v1-black').probeTarget=ep('u1','1');
 assert.equal(mode.setPtcLampTemperature(p,65),true);
 assert.ok(meter._meter.value<-21);
 delete part(p,'v1-red').probeTarget;
 solve(p);
 assert.equal(meter._meter.display,'OL');
 part(p,'v1-red').probeTarget=ep('u1','1');
 part(p,'v1-black').probeTarget=ep('g1','M');
 p.wires=original.filter(w=>!(w.from.c==='h1'&&w.from.p==='X2'));
 assert.equal(mode.setPtcLampTemperature(p,65),true);
 assert.ok(chip._ptcLamp.gateV>10);
 assert.equal(chip._ptcLamp.lampCurrentA,0);
 p.wires=original;
 assert.equal(mode.setPtcLampTemperature(p,35),true);
 const bridge=edge(ep('g1','M'),ep('s1','2'),'ptc-forged',{role:'MEASURE',probeLead:true});
 assert.equal(conductors.check(p,byId,bridge.from,bridge.to).ok,false);
 p.wires=[...original,bridge];
 assert.equal(solve(p).blocked,true);
 assert.equal(lamp._active,false);
 p.wires=original;
 part(p,'g1').sourceEnabled=false;
 assert.equal(mode.setPtcLampTemperature(p,65),false);
 assert.equal(meter._meter.display,'OL');
 assert.match(lesson.beginnerSteps.join(' '),/Tahmin.*Kanıt.*Neden-sonuç.*Öz değerlendirme/);
});

const ptcDualId='sensor-analog-apps-outline-032';
test('PTC dual comparator preserves its own graph and native observable supply-open experiment',()=>{
 const p=project(ptcDualId),meter=part(p,'v1'),sensor=part(p,'s1'),chip=part(p,'u1'),original=p.wires;
 assert.equal(p.components.length,13);
 assert.equal(p.wires.length,21);
 assert.equal(part(p,'h1'),undefined);
 assert.equal(part(p,'q1'),undefined);
 assert.equal(crypto.createHash('sha256').update(JSON.stringify({
  components:p.components.map(c=>[c.id,c.typeId]),wires:p.wires,junctions:p.junctions
 })).digest('hex'),'c4fe55071fe86f359a2d8153f2c755b405494c437278b7c7087265923d117c4a');
 assert.deepEqual(part(p,'v1-red').probeTarget,ep('u1','7'));
 assert.deepEqual(part(p,'v1-black').probeTarget,ep('g1','M'));
 for(const [temperature,high] of [[35,false],[65,true],[35,false]]){
  sensor.temperature=temperature;
  const result=solve(p);
  assert.equal(result.blocked,false);
  assert.equal(result.shortCircuit,false);
  assert.equal(chip._opampChannels['1'].powered,true);
  assert.equal(chip._opampChannels['7'].powered,true);
  assert.ok(Math.abs(meter._meter.value-(high?21.4543:.02))<.08);
 }
 sensor.temperature=65;
 const feed=original.find(w=>w.from.c==='g1'&&w.from.p==='P'&&w.to.c==='s1'&&w.to.p==='1');
 assert.ok(feed);
 p.wires=original.filter(w=>w!==feed);
 assert.equal(solve(p).blocked,false);
 assert.ok(chip._opampChannels['1'].output>21);
 assert.ok(chip._opampChannels['7'].output<.1);
 assert.ok(meter._meter.value<.1);
 assert.equal(conductors.check(p,byId,feed.from,feed.to).ok,true);
 p.wires=original;
 assert.equal(solve(p).blocked,false);
 assert.ok(meter._meter.value>21);
});

test('PTC dual comparator rejects distinct-net shorts and forged measurement leads while permitting true probes',()=>{
 const p=project(ptcDualId),original=p.wires,sensor=part(p,'s1');
 sensor.temperature=35;
 assert.equal(solve(p).blocked,false);
 const crossPairs=[
  [ep('g1','M'),ep('s1','2')],
  [ep('g1','P'),ep('s1','2')],
  [ep('u1','2'),ep('u1','3')],
  [ep('u1','1'),ep('u1','7')],
  [ep('r5','1'),ep('r5','2')],
  [ep('u1','5'),ep('u1','6')]
 ];
 for(const [a,b] of crossPairs){
  assert.equal(conductors.check(p,byId,a,b).ok,false,JSON.stringify([a,b]));
  for(const extra of [{},{role:'MEASURE',probeLead:true}]){
   p.wires=[...original,edge(a,b,'bad',extra)];
   assert.equal(solve(p).blocked,true,JSON.stringify([a,b,extra]));
   p.wires=original;
   assert.equal(solve(p).blocked,false);
  }
 }
 assert.equal(sensors.ldrMode(p),'ptc-dual');
 assert.equal(sensors.ldrWiring(p),true);
 p.junctions.push({id:'testJ',x:0,y:0});
 p.wires=[...original,edge(ep('g1','M'),{j:'testJ'},'j1'),edge({j:'testJ'},ep('s1','2'),'j2')];
 assert.equal(solve(p).blocked,true);
 p.junctions.pop();
 p.wires=original;
 // A meter's V jack is not a license to conductively join a lesson node.
 const fake=[ep('v1','V'),ep('g1','P')];
 assert.equal(conductors.check(p,byId,...fake).ok,false);
 p.wires=[...original,edge(...fake,'bad',{role:'MEASURE',probeLead:true})];
 assert.equal(solve(p).blocked,true);
 p.wires=original;
 const lead=original.find(w=>w.from.c==='v1'&&w.from.p==='V');
 p.wires=original.filter(w=>w!==lead);
 assert.equal(conductors.check(p,byId,lead.from,lead.to).ok,true);
 p.wires=original;
 part(p,'v1-red').probeTarget=ep('s1','2');
 assert.equal(solve(p).blocked,false);
 assert.equal(sensors.ldrWiring(p),true);
});

test('PTC dual comparator exposes both channels, supports temperature controls and authentic DCV observations',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=sim;
 runtime.ctx.DTSEditor.byId=byId;
 runtime.ctx.DTSEditor.render=()=>{};
 runtime.ctx.setTimeout=()=>0;
 const opened=[];
 runtime.ctx.DTSStudio={load:p=>opened.push(p.tutorialLesson.id)};
 await mode.open(ptcDualId);
 assert.deepEqual(opened,[ptcDualId]);
 const lesson=runtime.ctx.DTSTutorialLessons.byId[ptcDualId],p=clone(lesson.project),chip=part(p,'u1'),meter=part(p,'v1'),original=p.wires;
 for(const [temperature,high] of [[35,false],[65,true],[35,false]]){
  assert.equal(mode.setPtcDualTemperature(p,temperature),true);
  const sample=chip._ptcDual;
  assert.equal(sample.inputV<sample.referenceV,high);
  assert.ok(Math.abs(sample.referenceV-12)<.03);
  assert.equal(sample.monitorInputV>sample.monitorReferenceV,high);
  assert.ok(Math.abs(sample.monitorReferenceV-12)<.03);
  assert.ok(Math.abs(sample.monitorOutputV-meter._meter.value)<.02);
  assert.equal(sample.supplyOpen,false);
 }
 assert.equal(mode.setPtcDualTemperature(p,65),true);
 p.wires=original.filter(w=>!(w.from.c==='g1'&&w.from.p==='P'&&w.to.c==='s1'&&w.to.p==='1'));
 assert.equal(mode.setPtcDualTemperature(p,65),true);
 assert.equal(chip._ptcDual.supplyOpen,true);
 assert.ok(chip._ptcDual.outputV>21);
 assert.ok(chip._ptcDual.monitorInputV<chip._ptcDual.monitorReferenceV);
 assert.ok(chip._ptcDual.monitorOutputV<.1);
 assert.ok(meter._meter.value<.1);
 p.wires=original;
 part(p,'v1-red').probeTarget=ep('g1','M');
 part(p,'v1-black').probeTarget=ep('u1','7');
 assert.equal(mode.setPtcDualTemperature(p,65),true);
 assert.ok(meter._meter.value<-21);
 delete part(p,'v1-red').probeTarget;
 solve(p);
 assert.equal(meter._meter.display,'OL');
 part(p,'v1-red').probeTarget=ep('u1','7');
 part(p,'v1-black').probeTarget=ep('g1','M');
 const lead=original.find(w=>w.from.c==='v1'&&w.from.p==='COM');
 p.wires=original.filter(w=>w!==lead);
 solve(p);
 assert.equal(meter._meter.display,'OL');
 p.wires=original;
 assert.equal(mode.setPtcDualTemperature(p,65),true);
 part(p,'g1').sourceEnabled=false;
 assert.equal(mode.setPtcDualTemperature(p,65),false);
 assert.equal(chip._ptcDual,undefined);
 assert.equal(meter._meter.display,'OL');
 part(p,'g1').sourceEnabled=true;
 assert.equal(mode.setPtcDualTemperature(p,65),true);
 sim.clear(p);
 assert.equal(chip._ptcDual,undefined);
 assert.match(lesson.beginnerSteps.join(' '),/Tahmin.*Kanıt.*Neden-sonuç.*Öz değerlendirme/);
});

test('PTC dual protected lesson samples the upper-feed fault in a clone and keeps real other-fault readings',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();
 await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=sim;
 runtime.ctx.DTSEditor.byId=byId;
 runtime.ctx.DTSEditor.render=()=>{};
 const lesson=runtime.ctx.DTSTutorialLessons.byId[ptcDualId];
 const p=clone(lesson.project),chip=part(p,'u1'),meter=part(p,'v1'),original=p.wires;
 assert.equal(mode.setPtcDualTemperature(p,35),true);
 const before=JSON.stringify({wires:p.wires,components:p.components});
 assert.equal(mode.samplePtcDualSupplyOpen(p),true);
 assert.match(p.tutorialLesson.lastFeedback,/65 °C.*U1A OUT 21\.99 V, U1B OUT 0\.02 V/);
 assert.equal(JSON.stringify({wires:p.wires,components:p.components}),before);
 assert.equal(part(p,'s1').temperature,35);
 assert.ok(meter._meter.value<.1);
 // Losing R6 return can produce HIGH even when cold; do not fake safe LOW.
 p.wires=original.filter(w=>!(w.from.c==='g1'&&w.from.p==='M'&&w.to.c==='r6'));
 assert.equal(solve(p).blocked,false);
 assert.ok(meter._meter.value>21);
 assert.equal(chip._ptcDual,undefined);
 p.wires=original.filter(w=>!(w.from.c==='g1'&&w.from.p==='M'&&w.to.c==='u1'&&w.to.p==='4'));
 assert.equal(solve(p).blocked,false);
 assert.equal(meter._meter.display,'OL');
 assert.equal(chip._ptcDual,undefined);
 p.wires=original;
 assert.equal(mode.setPtcDualTemperature(p,35),true);
 assert.match(lesson.quiz.question,/PTC üst/);
 assert.match(lesson.quiz.options[lesson.quiz.answer],/0,02 V/);
 assert.match(lesson.practiceGuide.steps.join(' '),/Tahmin.*Kanıt.*Neden-sonuç.*Öz değerlendirme/);
 assert.equal(lesson.practiceGuide.physicalTestAccepted,false);
 assert.equal(lesson.pedagogyReview.physicalAcceptance,false);
});
