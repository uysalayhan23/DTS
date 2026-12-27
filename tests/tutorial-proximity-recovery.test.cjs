'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),native=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),sensors=require('../dist/sensors.js');
const rows=[
 ['inductive-capacitive-1','proximity','metal',4,'pnp'],
 ['inductive-capacitive-2','sensor-capacitive-npn','plastic',10,'npn'],
 ['inductive-capacitive-4','sensor-capacitive-nc','liquid',10,'nc'],
 ['bero-1','proximity','metal',4,'pnp'],
 ['sensor-analog-apps-src-13','proximity','metal',4,'relay'],
 ['sensor-analog-apps-outline-081','proximity','metal',4,'relay'],
 ['sensor-analog-apps-outline-082','capacitive-detector','liquid',10,'relay'],
 ['sensor-analog-apps-outline-063','proximity','metal',4,'pnp'],
 ['sensor-analog-apps-outline-064','capacitive-detector','plastic',10,'pnp'],
 ['sensor-analog-apps-outline-125','capacitive-detector','liquid',10,'pnp'],
 ['inductive-capacitive-3','sensor-inductive-4wire-pnp','metal',4,'dual'],
 ['bero-2','sensor-inductive-4wire-pnp','metal',4,'dual']
];
const originals={
 'inductive-capacitive-1':'25cac0cffc509cf6d1d160e7d542219b1c20e9a5bd0c8aa8cd8c35fa7c4ced1f',
 'inductive-capacitive-2':'bec23a56e70af1dd30f670f0d8a52a8edd16ed5d95180af8d8490b64dd712a50',
 'inductive-capacitive-3':'a0de28db0eab5ace14a761b2c39f90b19cb7d10c142a36447c58130b1b5ed643',
 'inductive-capacitive-4':'8e15681323205f4c2493e4e2753a56a8bf52629baaf8312999dc40a0f9e648e4',
 'bero-1':'25cac0cffc509cf6d1d160e7d542219b1c20e9a5bd0c8aa8cd8c35fa7c4ced1f',
 'bero-2':'a0de28db0eab5ace14a761b2c39f90b19cb7d10c142a36447c58130b1b5ed643',
 'sensor-analog-apps-src-13':'e9190dc5156ea817e7cb58a1d70d7d96b01631cb8799dd4df9e6feea1a12b6df',
 'sensor-analog-apps-outline-081':'30d3079bb3962c3761b9a2feaa06888a361fad3cb2447b0653a0918bf2a2fac2',
 'sensor-analog-apps-outline-082':'dc6f59c4deef8498ca399a1666ccc74915a957002e38a71c76e39a1e825395f0'
};
const clone=p=>JSON.parse(JSON.stringify(p)),part=(p,id)=>p.components.find(c=>c.id===id),ep=(c,p)=>({c,p}),solve=p=>native.solve(p,byId,{now:1000}),sid=mode=>mode==='relay'?'s1':'s';
const edge=(from,to,id='proximity-test-fault',extra={})=>({id,from,to,color:'#43a047',role:'SIGNAL',points:[],...extra});
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
const project=id=>clone(L.byId[id].project);
const active=(p,id)=>!!part(p,id)?._active;
function expectLoads(p,mode,detected,powered,label){
 const r=solve(p);assert.equal(r.blocked,false,label+' blocked');assert.equal(r.shortCircuit,false,label+' short');
 const load=powered&&(mode==='nc'?!detected:detected);
 if(mode==='relay'){assert.equal(active(p,'k1'),load,label+' K1');assert.equal(active(p,'h1'),load,label+' H1');}
 else {assert.equal(active(p,'h'),load,label+' H1');if(mode==='dual')assert.equal(active(p,'h2'),powered&&!detected,label+' H2, WH complementary');}
}
function setNear(s,target){const range=s.sensing?.range??byId[s.typeId].sensingRange;s.sensing={...s.sensing,target,range,distance:range,offset:0};}
test('twelve proximity cards preserve original wiring and restore B129 source target plus complete NO/NC graphs',()=>{
 for(const [id,type,target,range,mode] of rows){const l=L.byId[id],p=l.project,s=part(p,sid(mode));
  assert.equal(l.kind,'wiring',id);assert.notEqual(p.referenceOnly,true,id);assert.equal(p.tutorialLesson.id,id,id);
  assert.equal(p.components.length,mode==='relay'?5:mode==='dual'?4:3,id);
  assert.equal(p.wires.length,mode==='relay'?7:mode==='dual'?6:4,id);assert.equal(l.steps.length,p.wires.length,id);
  assert.equal(new Set(p.wires.map(w=>w.id)).size,p.wires.length,id);
  assert.equal(s.typeId,type,id);assert.equal(s.tutorialProximityTarget,true,id);
  assert.equal(s.sensing.target,target,id);assert.equal(s.sensing.range,range,id);assert.equal(s.sensing.distance,2*range,id);
  assert.equal(part(p,'g1').typeId,'arduino-bench-supply',id);assert.equal(part(p,'g1').dcVoltage,24,id);
  assert.equal(sensors.proximityMode(p),mode,id);assert.equal(sensors.proximityWiring(p),true,id);
  for(const w of p.wires)for(const terminal of [w.from,w.to])if(terminal.c)assert.ok(byId[part(p,terminal.c)?.typeId]?.pins.some(x=>x.id===terminal.p),id+' valid pin');
  if(mode==='dual'){assert.equal(part(p,'h2').typeId,'lamp-red',id);assert.ok(p.wires.some(w=>w.from.c==='s'&&w.from.p==='WH'&&w.to.c==='h2'&&w.to.p==='X1'),id+' independent WH');assert.ok(p.wires.some(w=>w.from.c==='h2'&&w.from.p==='X2'&&w.to.c==='g1'&&w.to.p==='M'),id+' NC return');}
  if(mode==='npn'){assert.ok(p.wires.some(w=>w.from.c==='g1'&&w.from.p==='P'&&w.to.c==='h'&&w.to.p==='X1'),id+' NPN positive load');assert.ok(p.wires.some(w=>w.from.c==='h'&&w.from.p==='X2'&&w.to.c==='s'&&w.to.p==='BK'),id+' NPN sinks');}
  if(originals[id]){const digest=crypto.createHash('sha256').update(JSON.stringify({components:p.components.filter(c=>c.id!=='h2').map(c=>[c.id,c.typeId]),wires:p.wires.filter(w=>![w.from.c,w.to.c].includes('h2')),junctions:p.junctions})).digest('hex');assert.equal(digest,originals[id],id+' existing graph untouched');}
 }
});
test('actual 24 V circuits: distance boundary, target distinction, stale manual state and invalid raw values',()=>{
 for(const [id,type,target,range,mode] of rows){const p=project(id),s=part(p,sid(mode)),d=byId[type];
  expectLoads(p,mode,false,true,id+' far');
  setNear(s,target);assert.equal(sensors.actuated(s,d),true,id+' boundary');expectLoads(p,mode,true,true,id+' boundary');
  s.sensing.distance=range+.1;expectLoads(p,mode,false,true,id+' outside');
  for(const material of ['metal','plastic','wood','liquid']){
   setNear(s,material);const seen=d.sensorPrinciple==='inductive'?material==='metal':true;
   assert.equal(sensors.actuated(s,d),seen,id+' '+material);expectLoads(p,mode,seen,true,id+' '+material);
  }
  setNear(s,target);s.sensing.offset=7;expectLoads(p,mode,false,true,id+' offset');
  setNear(s,target);s.state=true;s.sensing.target='none';assert.equal(sensors.actuated(s,d),false,id+' stale manual');
  expectLoads(p,mode,false,true,id+' missing target');assert.equal(sensors.markup(s,d),'',id+' no ghost target');
  for(const [field,bad] of [['distance',null],['distance','2'],['distance',-1],['offset',null],['range',null]]){const old={...s.sensing};setNear(s,target);s.sensing[field]=bad;assert.equal(sensors.actuated(s,d),false,id+' malformed '+field);expectLoads(p,mode,false,false,id+' malformed '+field+' — NO and NC both invalid');s.sensing=old;}
  setNear(s,target);expectLoads(p,mode,true,true,id+' restored');
 }
});
test('BN/BU loss disables BOTH NO and NC; independent BK/WH/open output and relay load paths recover',()=>{
 for(const [id,type,target,range,mode] of rows){const p=project(id),s=part(p,sid(mode)),g=part(p,'g1');setNear(s,target);
  for(const terminal of ['BN','BU'])for(const distance of [range,range*2]){s.sensing.distance=distance;const i=p.wires.findIndex(w=>[w.from,w.to].some(e=>e.c===s.id&&e.p===terminal)),w=p.wires.splice(i,1)[0];
   expectLoads(p,mode,false,false,id+' open '+terminal);
   assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,id+' repair '+terminal);p.wires.splice(i,0,w);expectLoads(p,mode,distance===range,true,id+' restored '+terminal);
  }
  for(const value of [0,24]){g.dcVoltage=value;s.sensing.distance=range*2;expectLoads(p,mode,false,value===24,id+' supply '+value);}
  g.sourceEnabled=false;expectLoads(p,mode,false,false,id+' switched off');g.sourceEnabled=true;
  const pins=mode==='dual'?['BK','WH']:['BK'];
  for(const pin of pins){s.sensing.distance=(mode==='nc'||pin==='WH')?range*2:range;const i=p.wires.findIndex(w=>[w.from,w.to].some(e=>e.c===s.id&&e.p===pin)),w=p.wires.splice(i,1)[0];
   const r=solve(p);assert.equal(r.blocked,false,id+' open '+pin);assert.equal(active(p,mode==='relay'?'k1':pin==='WH'?'h2':'h'),false,id+' open output');
   assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,id+' repair '+pin);p.wires.splice(i,0,w);expectLoads(p,mode,s.sensing.distance===range,true,id+' output restored');
  }
  if(mode==='relay'){setNear(s,target);const i=p.wires.findIndex(w=>[w.from,w.to].some(e=>e.c==='ka1'&&e.p==='14')),w=p.wires.splice(i,1)[0];
   assert.equal(solve(p).blocked,false,id);assert.equal(active(p,'k1'),true,id+' coil independent');assert.equal(active(p,'h1'),false,id+' load open');p.wires.splice(i,0,w);expectLoads(p,mode,true,true,id+' load restored');}
 }
});
test('editor rejects output-to-rail/NO bypass/complementary short and saved bridges fail closed and restore',()=>{
 for(const [id,type,target,range,mode] of rows){const p=project(id),s=part(p,sid(mode));setNear(s,target);
  const pairs=['P','M'].flatMap(rail=>(mode==='dual'?['BK','WH']:['BK']).map(pin=>[ep('g1',rail),ep(s.id,pin)]));
  if(mode==='dual')pairs.push([ep('s','BK'),ep('s','WH')]);if(mode==='relay')pairs.push([ep('ka1','13'),ep('ka1','14')]);
  expectLoads(p,mode,true,true,id+' before');
  for(const [from,to] of pairs){assert.equal(conductors.check(p,byId,from,to).ok,false,id+' rejected '+JSON.stringify([from,to]));p.wires.push(edge(from,to));assert.equal(solve(p).blocked,true,id+' saved bridge');
   for(const key of mode==='relay'?['k1','h1']:mode==='dual'?['h','h2']:['h'])assert.equal(active(p,key),false,id+' clear '+key);
   p.wires.pop();expectLoads(p,mode,true,true,id+' restored');
  }
  p.junctions.push({id:'jProx',x:0,y:0});p.wires.push(edge(ep('g1','P'),{j:'jProx'},'jProx1'),edge({j:'jProx'},ep(s.id,'BK'),'jProx2'));
  assert.equal(solve(p).blocked,true,id+' saved junction bridge');p.wires.splice(-2);p.junctions.pop();expectLoads(p,mode,true,true,id+' junction restored');
  p.wires.push(edge(ep('g1','P'),ep(s.id,'BK'),'mechanical',{mechanical:true,role:'MECHANICAL'}));assert.equal(sensors.proximityWiring(p),true,id+' mechanical excluded');
 }
});
test('older saved proximity marker missing cannot energize an absent target; ordinary manual circuits unchanged',()=>{
 const p=project('sensor-analog-apps-src-13'),s=part(p,'s1');delete s.tutorialProximityTarget;s.state=true;s.sensing.target='none';expectLoads(p,'relay',false,true,'legacy');
 const regular=project('sensor-analog-apps-src-13'),c=part(regular,'s1');delete regular.tutorialLesson;delete c.tutorialProximityTarget;c.state=true;c.sensing.target='none';
 assert.equal(sensors.actuated(c,byId[c.typeId]),true,'ordinary manual');expectLoads(regular,'relay',true,true,'ordinary manual');
});
test('proximity cards open through actual tutorial mode and inquiry stays concrete',async()=>{
 const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const [id] of rows){await m.open(id);const l=L.byId[id];const guide=l.beginnerSteps.slice(-4);for(const [i,rx] of [/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].entries())assert.match(guide[i],rx,id);}
 assert.deepEqual(opened,rows.map(row=>row[0]));assert.deepEqual(r.errors,[]);
});

test('extra source cannot force tutorial proximity output, direct/junction guard remains scoped',()=>{
 for(const [id,type,target,range,mode] of rows){const p=project(id),s=part(p,sid(mode));setNear(s,target);s.sensing.distance=range*2;p.components.push({...part(p,'g1'),id:'external',ref:'G2'});
  const from=ep('external','P'),to=ep(s.id,'BK');
  assert.equal(conductors.check(p,byId,from,to).ok,false,id+' foreign source');
  p.wires.push(edge(from,to,'extraP'),edge(ep('external','M'),ep('g1','M'),'extraM'));assert.equal(solve(p).blocked,true,id+' external bypass');
  for(const key of mode==='relay'?['k1','h1']:mode==='dual'?['h','h2']:['h'])assert.equal(active(p,key),false,id+' cleared '+key);
  p.wires.splice(-2);expectLoads(p,mode,false,true,id+' removed bypass');
 }
});
test('automatic proximity motion cannot normalize malformed raw data into valid detection',()=>{
 for(const [id,type,target,range,mode] of rows){const p=project(id),s=part(p,sid(mode)),d=byId[type];setNear(s,target);
  s.sensing={...s.sensing,distance:null,auto:true};assert.equal(sensors.advance(s,d,.05),false,id);assert.equal(s.sensing.distance,null,id);assert.equal(sensors.actuated(s,d),false,id);
  expectLoads(p,mode,false,false,id+' invalid distance and auto motion');
  setNear(s,target);expectLoads(p,mode,true,true,id+' restored');
 }
});
test('converted reference lesson guide describes the active graph and does not claim original circuit preservation',()=>{
 for(const id of ['sensor-analog-apps-outline-063','sensor-analog-apps-outline-064','sensor-analog-apps-outline-125']){const l=L.byId[id];assert.equal(l.practiceGuide.method,'guided-wiring');assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.topicReview.sourceCircuitPreserved,false);assert.doesNotMatch(l.practiceGuide.steps.join(' '),/bağlantı yerine kavram|kablolu deney şeması bulunmuyor/i);assert.doesNotMatch(l.practiceGuide.observations.join(' '),/Optik sensör:|Kapasitif sensör:/i);}
});
