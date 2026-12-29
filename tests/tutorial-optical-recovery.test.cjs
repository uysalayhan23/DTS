'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),native=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),sensors=require('../dist/sensors.js');
const samples=[['060','sensor-through-beam','barrier','s1','h1'],['049','sensor-diffuse','diffuse','s1','h1'],['133','sensor-diffuse','diffuse','s1','h1'],['084','sensor-through-beam','barrier','s1','h1'],['131','sensor-retroreflective','retro','s1','h1'],['067','sensor-fiber','fiber','s','h']];
const name=n=>'sensor-analog-apps-outline-'+n,clone=v=>JSON.parse(JSON.stringify(v)),part=(p,id)=>p.components.find(c=>c.id===id),ep=(c,p)=>({c,p}),solve=p=>native.solve(p,byId,{now:1000});
const edge=(from,to,id='optical-test-fault',extra={})=>({id,from,to,color:'#43a047',role:'SIGNAL',points:[],...extra});
const pair=(a,b)=>[a.c+'/'+a.p,b.c+'/'+b.p].sort().join('|'),pairs=w=>Array.from(w,x=>pair(x.from,x.to)).sort();
const relayWires=[['g1','P','s1','BN'],['g1','M','s1','BU'],['s1','BK','k1','A1'],['k1','A2','g1','M'],['g1','P','ka1','13'],['ka1','14','h1','X1'],['h1','X2','g1','M']];
const fiberWires=[['g1','P','s','BN'],['s','BU','g1','M'],['s','BK','h','X1'],['h','X2','g1','M']];
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
const project=n=>clone(L.byId[name(n)].project);
const near=s=>{s.sensing={...s.sensing,target:'plastic',range:40,distance:20,offset:0,face:'right',auto:false};};
function normal(p,sample,on,label){const r=solve(p);assert.equal(r.blocked,false,label+' blocked');assert.equal(r.shortCircuit,false,label+' short');assert.equal(!!part(p,sample[4])._active,on,label+' load');if(sample[3]==='s1')assert.equal(!!part(p,'k1')._active,on,label+' relay');}
for(const sample of samples){const [n,type,mode,sid]=sample;
 test(name(n)+' authored optical mode, real catalog terminals, exact circuit graph and inquiry steps',()=>{
  const l=L.byId[name(n)],p=l.project,s=part(p,sid);assert.equal(l.kind,'wiring');assert.notEqual(p.referenceOnly,true);assert.equal(p.tutorialLesson.id,l.id);
  assert.ok(s);assert.equal(s.typeId,type);assert.equal(s.tutorialOpticalMode,mode);assert.equal(s.sensorOutput,'PNP');assert.equal(part(p,'g1').dcVoltage,24);
  const expected=(mode==='fiber'?fiberWires:relayWires).map(([a,ap,b,bp])=>pair(ep(a,ap),ep(b,bp))).sort();
  assert.deepEqual(pairs(p.wires),expected);assert.deepEqual(pairs(l.steps),expected);
  assert.equal(p.components.length,mode==='fiber'?3:5);assert.equal(l.materials.length,p.components.length);
  for(const w of p.wires)for(const t of [w.from,w.to])assert.ok(byId[part(p,t.c).typeId].pins.some(v=>v.id===t.p),t.c+'/'+t.p);
  assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.pedagogyReview.manufacturerCalibrationVerified,false);
  assert.ok(l.pedagogyReview.opticalModeGuide.includes(mode.toUpperCase()));
  const guide=l.beginnerSteps.slice(-4);for(const [i,rx] of [/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].entries())assert.match(guide[i],rx);
 });
 test(name(n)+' actual 24 V load behavior; reflection versus interruption, alignment, invalid and absent targets',()=>{
  const p=project(n),s=part(p,sid),d=byId[s.typeId],reflection=mode==='diffuse'||mode==='fiber';
  normal(p,sample,false,'far');assert.equal(sensors.detect(s,d).lightReturned,!reflection);assert.equal(sensors.detect(s,d).beamInterrupted,false);
  near(s);normal(p,sample,true,'near');const hit=sensors.detect(s,d);assert.equal(hit.beamInterrupted,!reflection);assert.equal(hit.lightReturned,reflection);assert.equal(hit.opticalValid,true);
  s.sensing.distance=40;normal(p,sample,true,'boundary');s.sensing.distance=40.1;normal(p,sample,false,'outside');
  near(s);s.sensing.offset=7;normal(p,sample,false,'lateral offset');near(s);s.sensing.target='reflector';normal(p,sample,reflection,'reflector distinction');
  near(s);s.sensing.target='liquid';normal(p,sample,false,'incompatible target');near(s);s.state=true;s.sensing.target='none';assert.equal(sensors.actuated(s,d),false,'stale manual must not trigger');normal(p,sample,false,'no target');
  for(const [field,value] of [['distance',null],['distance','20'],['distance',-1],['offset',null],['range',null]]){
   near(s);s.sensing[field]=value;assert.equal(sensors.detect(s,d).opticalValid,false,'invalid '+field);normal(p,sample,false,'invalid '+field);
  }
  near(s);s.sensing.distance=null;s.sensing.auto=true;assert.equal(sensors.advance(s,d,.05),false);assert.equal(s.sensing.distance,null,'invalid input cannot be silently normalized by animation');
  near(s);normal(p,sample,true,'restored');
 });
 test(name(n)+' optical geometry follows actual target and not a second ghost target',()=>{
  const p=project(n),s=part(p,sid),d=byId[s.typeId];near(s);const view=sensors.markup(s,d);
  assert.match(view,new RegExp('data-optical-mode="'+mode+'"'));assert.equal((view.match(/data-sensor-target=/g)||[]).length,1);
  if(mode==='barrier'||mode==='retro')assert.match(view,new RegExp('data-optical-fixture="'+mode+'"'));else assert.doesNotMatch(view,/data-optical-fixture=/);
  if(mode==='fiber')assert.match(view,/data-fiber-guides/);
  const start=sensors.beginDrag(s,d),before=s.sensing.distance;sensors.drag(s,d,start,{x:50,y:0});assert.ok(s.sensing.distance>before);
  const moved=sensors.markup(s,d);assert.notEqual(view,moved);s.sensing.target='none';s.state=true;const absent=sensors.markup(s,d);assert.doesNotMatch(absent,/data-sensor-target=/);
  if(mode==='barrier'||mode==='retro')assert.match(absent,new RegExp('data-optical-fixture="'+mode+'"'),'fixed optical counterpart remains while target absent');
 });
 test(name(n)+' electrical faults, independent relay/load, and editor/native bypass guards',()=>{
  const p=project(n),s=part(p,sid);near(s);normal(p,sample,true,'healthy');
  const wires=p.wires.slice();for(const terminal of ['BN','BU','BK']){
   const w=wires.find(w=>[w.from,w.to].some(e=>e.c===sid&&e.p===terminal));assert.ok(w);
   p.wires=wires.filter(x=>x!==w);normal(p,sample,false,'open '+terminal);assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,'repair '+terminal);
   p.wires=wires.slice();normal(p,sample,true,'restored '+terminal);
  }
  if(mode!=='fiber'){
   p.wires=wires.filter(w=>!(w.from.c==='ka1'&&w.from.p==='14'));assert.equal(solve(p).blocked,false);assert.equal(!!part(p,'k1')._active,true);assert.equal(!!part(p,'h1')._active,false,'open switched branch');p.wires=wires.slice();
  }
  part(p,'g1').sourceEnabled=false;normal(p,sample,false,'source off');part(p,'g1').sourceEnabled=true;normal(p,sample,true,'source restored');
  part(p,'g1').dcVoltage=0;normal(p,sample,false,'zero supply');part(p,'g1').dcVoltage=24;normal(p,sample,true,'voltage restored');
  p.wires=wires.map(w=>({...w,from:w.from.c==='g1'?ep('g1',w.from.p==='P'?'M':'P'):w.from,to:w.to.c==='g1'?ep('g1',w.to.p==='P'?'M':'P'):w.to}));
  assert.equal(!!solve(p).shortCircuit,false,'reversed supply is not a rail short');
  assert.equal(!!part(p,sample[4])._active,false,'reversed source must not energize load');
  if(mode!=='fiber')assert.equal(!!part(p,'k1')._active,false,'reversed source must not energize relay');
  p.wires=wires.slice();normal(p,sample,true,'polarity restored');

  const forbidden=[[ep('g1','P'),ep(sid,'BK')],[ep(sid,'BK'),ep('g1','M')]];if(mode!=='fiber')forbidden.push([ep('ka1','13'),ep('ka1','14')]);
  for(const [from,to] of forbidden){assert.equal(conductors.check(p,byId,from,to).ok,false,'editor bypass');p.wires.push(edge(from,to));assert.equal(solve(p).blocked,true,'saved bypass');assert.equal(!!part(p,sample[4])._active,false);p.wires.pop();normal(p,sample,true,'removed bypass');}
  delete s.tutorialOpticalMode;s.sensing.target='none';s.state=true;normal(p,sample,false,'old saved identity cannot fall back to manual target');
 });
}
test('ordinary optical manual indication and B6 single obstacle/measurement remain untouched',()=>{
 const d=byId['sensor-through-beam'],regular={id:'ordinary',typeId:d.id,state:true,sensing:{target:'none',range:40,distance:10,offset:0}};
 assert.equal(sensors.actuated(regular,d),true);assert.equal(sensors.markup(regular,d),'');
 const laser=byId['sensor-laser-distance'],b={id:'laser',typeId:laser.id,state:false,sensing:{target:'metal',range:20000,distance:1242,offset:0,face:'right',auto:false}};
 assert.equal(sensors.setDistance(b,laser,1242),true);assert.equal(b.distanceMeters,1.242);const art=sensors.markup(b,laser);
 assert.equal((art.match(/data-sensor-target=/g)||[]).length,1);assert.match(art,/1\.242 m/);assert.doesNotMatch(art,/data-optical-mode=/);
});

test('all optical lessons open through actual tutorial mode',async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();const opened=[];r.ctx.DTSStudio={load(p){opened.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;for(const [n] of samples)await m.open(name(n));assert.deepEqual(opened,samples.map(([n])=>name(n)));assert.deepEqual(r.errors,[]);});
test('fiber conversion updates its original reference guide and application learning goal',()=>{const l=L.byId[name('067')];assert.equal(l.practiceGuide.method,'guided-wiring');assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.topicReview.sourceCircuitPreserved,false);assert.doesNotMatch(l.practiceGuide.steps.join(' '),/kablolu deney şeması bulunmuyor/i);});
test('optical saved forged probe flags cannot hide a supply-to-BK or switched-load bridge',()=>{
 for(const [n,,mode,sid] of samples){
  const p=project(n);near(part(p,sid));normal(p,[n,,mode,sid,mode==='fiber'?'h':'h1'],true,'before');
  for(const [a,b] of [[ep('g1','P'),ep(sid,'BK')],[ep(sid,'BK'),ep('g1','M')]]){
   p.wires.push(edge(a,b,'forged',{probeLead:true,role:'MEASURE'}));
   assert.equal(solve(p).blocked,true,n+' forged bridge');p.wires.pop();
  }
  normal(p,[n,,mode,sid,mode==='fiber'?'h':'h1'],true,'restored');
 }
});
test('optical inquiry distinguishes dark-on interruption, reflected light and electrical faults',()=>{
 for(const [n,,mode] of samples){
  const l=L.byId[name(n)],steps=l.beginnerSteps.slice(-4),text=steps.join(' ');
  assert.match(text,mode==='barrier'?/verici.*alıcı/i:mode==='retro'?/reflektör/i:mode==='fiber'?/lif/i:/hedef.*yans/i,n);
  assert.match(text,/BK/,n);assert.match(text,/besleme/i,n);
  assert.deepEqual(Array.from(l.practiceGuide.steps.slice(-4)),Array.from(steps),n);
 }
});
