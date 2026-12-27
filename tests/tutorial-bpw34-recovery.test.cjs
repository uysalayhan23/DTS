'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),native=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),sensors=require('../dist/sensors.js');
const ids=['electronic-component-basics-outline-028','electronic-component-basics-outline-113'];
const clone=p=>JSON.parse(JSON.stringify(p)),part=(p,id)=>p.components.find(c=>c.id===id),ep=(c,p)=>({c,p}),solve=p=>native.solve(p,byId,{now:1000});
const edge=(from,to,id='bpw-test',extra={})=>({id,from,to,color:'#43a047',role:'SIGNAL',points:[],...extra});
const parts=[['g1','arduino-bench-supply'],['pd','bpw34-photodiode'],['r1','resistor'],['v1','meter-voltmeter']];
const expected=[['g1','P','pd','K'],['pd','A','r1','1'],['r1','2','g1','M'],['r1','1','v1','1'],['r1','2','v1','2']];
const pair=(a,b)=>[a.c+'/'+a.p,b.c+'/'+b.p].sort().join('|'),pairs=w=>Array.from(w,x=>pair(x.from,x.to)).sort();
const expectedPairs=expected.map(([a,ap,b,bp])=>pair(ep(a,ap),ep(b,bp))).sort();
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[]);});
const project=id=>clone(L.byId[id].project);
const close=(actual,expected,tol,label)=>assert.ok(Number.isFinite(actual)&&Math.abs(actual-expected)<=tol,label+' got '+actual+' expected '+expected);
function assertHealthy(p,lux,label){
 const pd=part(p,'pd'),r=part(p,'r1'),v=part(p,'v1');assert.ok(pd&&r&&v,label+' actual circuit');pd.illuminationLux=lux;
 assert.equal(sensors.photoReady(p),true,label+' ready');
 const z=solve(p),photo=70e-6*lux/1000+2e-9,volts=photo/(1/10000+1/1e7);
 assert.equal(z.blocked,false,label+' blocked');assert.equal(z.shortCircuit,false,label+' short');
 close(v._voltageValue,volts,1e-7,label+' loaded V');close(pd._currentValue,photo,1e-11,label+' reverse current');
 close(r._currentValue+v._voltageValue/1e7,photo,1e-11,label+' KCL');
}
function assertInvalid(p,label){
 assert.equal(sensors.photoReady(p),false,label+' ready');solve(p);
 const v=part(p,'v1'),pd=part(p,'pd');
 assert.equal(v._voltageValue,undefined,label+' no valid/stale meter voltage');
 assert.ok(!pd._currentValue,label+' no stale reverse current');
}
for(const id of ids){
 test(id+' proper authored reverse-bias graph, catalog terminal validity, guided pedagogy',()=>{
  const l=L.byId[id],p=l.project;assert.equal(l.kind,'wiring',id);assert.notEqual(p.referenceOnly,true);
  assert.equal(p.tutorialLesson.id,id);assert.deepEqual(Array.from(p.components,c=>[c.id,c.typeId]),parts);assert.deepEqual(pairs(p.wires),expectedPairs);
  assert.deepEqual(pairs(l.steps),expectedPairs);assert.equal(l.materials.length,4);assert.equal(part(p,'g1').dcVoltage,5);assert.equal(part(p,'r1').resistance,10000);
  for(const w of p.wires)for(const t of [w.from,w.to])assert.ok(byId[part(p,t.c).typeId].pins.some(v=>v.id===t.p),t.c+'/'+t.p);
  assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.pedagogyReview.manufacturerCalibrationVerified,false);
  const guide=Array.from(l.beginnerSteps),markers=[/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].map(rx=>guide.findIndex(x=>rx.test(x)));assert.ok(markers.every((n,i)=>n>=0&&(i===0||n>markers[i-1])),'inquiry markers present and ordered');
  assert.match(l.explanation,/lux kalibrasyonu değildir|kalibre edilmiş BPW34 ölçümü değildir/i);assert.equal(l.quiz.answer,0);assert.equal(l.practiceGuide.method,'guided-wiring');
 });
 test(id+' native 0/100/500/1000 lux loaded voltage, reverse-current and KCL',()=>{
  const p=project(id);for(const lux of [0,100,500,1000,0])assertHealthy(p,lux,id+' '+lux+' lux');
  native.clear(p);assert.equal(part(p,'v1')._voltageValue,undefined,'STOP removes voltage');
  assert.equal(part(p,'pd')._currentValue,undefined,'STOP removes current');assert.equal(part(p,'pd')._photocurrentA,undefined,'STOP removes computed photocurrent');
 });
 test(id+' open each authored wire, source off, invalid settings and restored measurement',()=>{
  const p=project(id);assertHealthy(p,1000,'healthy');const pd=part(p,'pd'),g=part(p,'g1'),r=part(p,'r1');
  const original=p.wires.slice();for(const w of original){p.wires=original.filter(x=>x!==w);assertInvalid(p,'open '+pair(w.from,w.to));assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,'repair allowed');p.wires=original.slice();assertHealthy(p,1000,'restored');}
  g.sourceEnabled=false;assertInvalid(p,'supply disabled');g.sourceEnabled=true;
  for(const voltage of [0,12,-5,null,'5']){g.dcVoltage=voltage;assertInvalid(p,'bad voltage '+voltage);}g.dcVoltage=5;assertHealthy(p,1000,'supply restored');
  for(const lux of [-1,1001,null,'100',NaN,Infinity]){pd.illuminationLux=lux;assertInvalid(p,'bad lux '+lux);}assertHealthy(p,1000,'illumination restored');
  r.resistance=1000;assertInvalid(p,'wrong readout resistance');r.resistance=10000;assertHealthy(p,1000,'readout restored');
 });
 test(id+' direct, junction, spoofed measurement and polarity net bridges fail closed',()=>{
  const p=project(id);assertHealthy(p,1000,'healthy');
  const invalidEdges=[[ep('pd','K'),ep('pd','A')],[ep('r1','1'),ep('r1','2')],[ep('g1','P'),ep('v1','1')],[ep('g1','M'),ep('pd','K')],[ep('v1','1'),ep('v1','2')]];
  for(const [from,to] of invalidEdges){assert.equal(conductors.check(p,byId,from,to).ok,false,'editor rejects '+pair(from,to));p.wires.push(edge(from,to));assert.equal(solve(p).blocked,true,'saved bridge');assert.equal(part(p,'v1')._voltageValue,undefined,'cleared V');assert.ok(!part(p,'pd')._currentValue,'cleared I');p.wires.pop();assertHealthy(p,1000,'restored');}
  p.wires.push(edge(ep('g1','P'),ep('r1','1'),'fake-measure',{role:'MEASURE'}));assert.equal(solve(p).blocked,true,'forged role cannot bypass');p.wires.pop();
  p.components.push({...part(p,'g1'),id:'foreign',ref:'G2'});
  const foreign=ep('foreign','P'),node=ep('r1','1');assert.equal(conductors.check(p,byId,foreign,node).ok,false,'foreign supply rejected');
  p.wires.push(edge(foreign,node,'external'));assert.equal(solve(p).blocked,true,'foreign supply cannot force readout');p.wires.pop();p.components.pop();
  p.wires.push(edge(ep('g1','P'),ep('r1','1'),'mechanical',{mechanical:true,role:'MECHANICAL'}));assert.equal(sensors.photoWiring(p),true,'mechanical link excluded');p.wires.pop();
  p.junctions.push({id:'bpwj',x:0,y:0});p.wires.push(edge(ep('g1','P'),{j:'bpwj'},'j1'),edge({j:'bpwj'},ep('pd','A'),'j2'));assert.equal(solve(p).blocked,true,'junction short');p.wires.splice(-2);p.junctions.pop();
  const old=p.wires.slice();p.wires=old.filter(w=>![pair(ep('g1','P'),ep('pd','K')),pair(ep('pd','A'),ep('r1','1'))].includes(pair(w.from,w.to)));
  p.wires.push(edge(ep('g1','P'),ep('pd','A'),'bad-polarity'),edge(ep('pd','K'),ep('r1','1'),'reversed-path'));assertInvalid(p,'reversed diode');p.wires=old;assertHealthy(p,1000,'polarity restored');
 });
}
test('both BPW34 lessons open through actual tutorial mode',async()=>{
 const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const id of ids)await m.open(id);assert.deepEqual(opened,ids);assert.deepEqual(r.errors,[]);
});
test('ordinary photodiode circuit remains outside the lesson-specific net guard',()=>{
 const p=project(ids[0]);delete p.tutorialLesson;assert.equal(sensors.photoWiring(p,ep('pd','K'),ep('pd','A')),true);
 const pd=part(p,'pd'),v=part(p,'v1');pd.illuminationLux=1000;assert.equal(solve(p).blocked,false);
 close(v._voltageValue,(70e-6+2e-9)/(1/10000+1/1e7),1e-7,'ordinary solver output preserved');
});

test('BPW34 learner light presets recompute actual native measurement, reject invalid data and never report stale result',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();
 let renders=0;runtime.ctx.CCSSimulation=native;runtime.ctx.DTSEditor.byId=byId;runtime.ctx.DTSEditor.render=()=>renders++;
 for(const id of ids){
  const p=clone(runtime.ctx.DTSTutorialLessons.byId[id].project),pd=part(p,'pd'),v=part(p,'v1');
  for(const lux of [0,100,500,1000]){
   assert.equal(mode.setBpw34Lux(p,String(lux)),true,id+' control '+lux);
   assert.equal(pd.illuminationLux,lux);close(v._voltageValue,(70e-6*lux/1000+2e-9)/(1/10000+1/1e7),1e-7,id+' UI native V');
  }
  for(const bad of ['abc',-1,1001,50,null,'']){assert.equal(mode.setBpw34Lux(p,bad),false,id+' invalid control '+bad);assert.equal(pd.illuminationLux,1000,'invalid input does not mutate');}
  p.wires.pop();assert.equal(mode.setBpw34Lux(p,100),false,'open measurement rejected');
  assert.equal(v._voltageValue,undefined,'actual stale measurement cleared');
 }
 assert.ok(renders>=8);assert.deepEqual(runtime.errors,[]);
});
test('LDR 050/051 and 052 learner light presets drive real lamp behavior, not a static caption',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();
 runtime.ctx.CCSSimulation=native;runtime.ctx.DTSEditor.byId=byId;runtime.ctx.DTSEditor.render=()=>{};
 for(const id of ['sensor-analog-apps-outline-050','sensor-analog-apps-outline-051']){
  const p=clone(runtime.ctx.DTSTutorialLessons.byId[id].project),sensor=part(p,'s1'),lamp=part(p,'h1');
  assert.equal(mode.setLdrDarkLux(p,'1'),true,id+' dark');assert.equal(sensor.illuminationLux,1);assert.equal(!!lamp._active,true);
  assert.equal(mode.setLdrDarkLux(p,'1000'),true,id+' light');assert.equal(sensor.illuminationLux,1000);assert.equal(!!lamp._active,false);
  assert.equal(mode.setLdrDarkLux(p,-1),false,id+' reject bad lux');assert.equal(sensor.illuminationLux,1000);
  assert.equal(mode.setBpw34Lux(p,500),false,id+' unrelated BPW control rejected');
 }
 const id='sensor-analog-apps-outline-052',p=clone(runtime.ctx.DTSTutorialLessons.byId[id].project),sensor=part(p,'s1'),lamp=part(p,'h1');
 assert.equal(mode.setLdrDimmerLux(p,'1'),true,id+' dark');assert.equal(sensor.illuminationLux,1);const dim=lamp._dimmerBrightnessPct;
 assert.equal(mode.setLdrDimmerLux(p,'1000'),true,id+' light');assert.equal(sensor.illuminationLux,1000);assert.ok(lamp._dimmerBrightnessPct>dim);
 assert.equal(mode.setLdrDimmerLux(p,-1),false,id+' reject bad lux');assert.equal(sensor.illuminationLux,1000);
 assert.deepEqual(runtime.errors,[]);
});

test('BPW34 guided rebuild accepts each authored step in order and restores real measurement',async()=>{
 const runtime=createTutorialRuntime(root),mode=await runtime.ctx.DTSTutorialBootstrap.ensure();await mode.ensureCurriculumLoaded();
 runtime.ctx.DTSEditor.stop=()=>{};runtime.ctx.DTSEditor.render=()=>{};runtime.ctx.DTSEditor.toast=()=>{};
 for(const id of ids){
  const p=clone(runtime.ctx.DTSTutorialLessons.byId[id].project),authored=p.wires.slice();
  mode.startRebuild(p);assert.equal(p.tutorialLesson.phase,'rebuild',id);assert.equal(p.wires.length,0);assert.equal(mode.allowsGuidedWiring(p),true);
  assert.equal(mode.beforeWire(p,authored[1].from,authored[1].to).ok,false,'out of order rejected');
  for(const w of authored){
   assert.equal(mode.beforeWire(p,w.from,w.to).ok,true,'guided step accepted');
   assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,'electrical step accepted');
   p.wires.push(w);mode.afterWire(p,w);
  }
  assert.equal(p.tutorialLesson.phase,'complete');assert.equal(mode.allowsGuidedWiring(p),false);
  assertHealthy(p,1000,'native result rebuilt');mode.showExample(p);assert.equal(p.tutorialLesson.phase,'demo');assert.deepEqual(pairs(p.wires),expectedPairs);
 }
 assert.deepEqual(runtime.errors,[]);
});
test('B52/53 original source locks stay blocked; five LDR lesson comparisons recover truthful content',()=>{
 assert.equal(L._batch52SupplementStatus?.status,'BLOCKED_SOURCE_MISMATCH');assert.equal(L._batch53SupplementStatus?.status,'BLOCKED_SOURCE_MISMATCH');assert.notEqual(L._batch52Supplement,true);assert.notEqual(L._batch53Supplement,true);
 for(const [id,mode] of [['sensor-analog-apps-outline-050','divider'],['sensor-analog-apps-src-10','dark'],['sensor-analog-apps-outline-051','dark'],['sensor-analog-apps-src-11','dim'],['sensor-analog-apps-outline-052','dim']]){
  const l=L.byId[id],m=l.ldrBookComparisonV1;assert.ok(m,id);assert.equal(m.sourceTopologyEquivalenceVerified,false);assert.equal(m.physicalAcceptance,false);assert.equal(m.windowsVisualAcceptance,false);
  if(mode==='dim'){
   for(const rx of [/AC faz kontrolü/i,/0°, 90°, 180°/i,/%100, %50, %0/i,/12 V DC MOSFET/i,/gerçek lümen ölçümü değildir/i])assert.match(l.explanation,rx,id);
  }else{
   for(const rx of [/24×10k\/\(R_LDR\+10k\)/i,/2,18 V/i,/21,82 V/i,/12 V hesaplanır/i,/lux kalibrasyonu/i])assert.match(l.explanation,rx,id);
   if(mode==='dark')for(const rx of [/12 V BC237/i,/LDR alt koldadır/i,/karanlıkta düğüm gerilimi düşer/i,/baz yükü/i,/aynı topoloji değildir/i])assert.match(l.explanation,rx,id);
  }
 }
});
