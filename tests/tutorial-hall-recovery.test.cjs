'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),native=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),sensors=require('../dist/sensors.js');
const graphHashes={
 'sensor-analog-apps-src-20':'2e0d95925779d6beb82950614b537b1588d31b1eb73774e8cb35909728331b80',
 'sensor-analog-apps-src-07':'449369838c4d290ba0e56124155f61edcee19f36326bf068e58a3753ca7824d0',
 'sensor-analog-apps-outline-035':'acc29b8b8906c7477d7d80425922cce1c6771d8cf46fab077e27fcaf7c2ee744',
 'sensor-analog-apps-outline-037':'acc29b8b8906c7477d7d80425922cce1c6771d8cf46fab077e27fcaf7c2ee744',
 'sensor-analog-apps-outline-039':'0e62e0a8b62b13f6712763abdb045227661ed3cbad0e411c02f8093d9a75b737',
 'sensor-analog-apps-outline-083':'d86d5d5862cea11ebf05d9985ec5816dbd45781f4807d66b5f7414eb9a6f0894',
 'sensor-analog-apps-outline-112':'d819f56959765fc3373e02edefa06b543ce74d6f36a40ec2ccfaa9facb2c128c',
 'sensor-analog-apps-outline-129':'2144ecb2ef43864b28310c68cbc50008d8dcfbc34e23846b6969433f4109babd'
};
const ids=Object.keys(graphHashes),clone=p=>JSON.parse(JSON.stringify(p)),part=(p,id)=>p.components.find(c=>c.id===id),ep=(c,p)=>({c,p}),solve=p=>native.solve(p,byId,{now:1000});
const edge=(from,to,id='hall-test-fault',extra={})=>({id,from,to,color:'#43a047',role:'SIGNAL',points:[],...extra});
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[])});
function project(id){return clone(L.byId[id].project)}
function normal(p,on,label){const r=solve(p);assert.equal(r.blocked,false,label+' blocked');assert.equal(r.shortCircuit,false,label+' short');for(const id of ['k1','h1'])assert.equal(!!part(p,id)._active,on,label+' '+id);}
const setNear=(s)=>{s.sensing.target='magnet';s.sensing.distance=s.sensing.range;s.sensing.offset=0;};
test('eight Hall lessons preserve the authored topology, contain scoped markers and inquiry',()=>{
 for(const id of ids){const l=L.byId[id],p=l.project,s=part(p,'s1');
  assert.equal(l.kind,'wiring',id);assert.equal(l.steps.length,7,id);
  const digest=crypto.createHash('sha256').update(JSON.stringify({components:p.components.map(c=>[c.id,c.typeId]),wires:p.wires,junctions:p.junctions})).digest('hex');
  assert.equal(digest,graphHashes[id],id+' original graph');
  assert.equal(s.tutorialHallTarget,true,id);
  const guide=l.beginnerSteps.slice(-4);for(const [i,rx] of [/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].entries())assert.match(guide[i],rx,id);
 }
});
test('eight Hall lessons: boundary, far, wrong target, offset and invalid raw settings drive actual relay and lamp safely',()=>{
 for(const id of ids){const p=project(id),s=part(p,'s1'),d=byId[s.typeId];
  normal(p,false,id+' default far');
  setNear(s);assert.equal(sensors.actuated(s,d),true,id+' boundary');normal(p,true,id+' boundary');
  s.sensing.distance=s.sensing.range+.1;normal(p,false,id+' far');
  setNear(s);s.sensing.offset=7;normal(p,false,id+' offset');
  setNear(s);s.sensing.target='plastic';normal(p,false,id+' plastic');
  setNear(s);s.state=true;s.sensing.target='none';assert.equal(sensors.actuated(s,d),false,id+' stale manual');normal(p,false,id+' stale manual');
  for(const [field,bad] of [['distance',null],['distance','2'],['distance',-1],['offset',null],['range',null]]){
   const old={...s.sensing};setNear(s);s.sensing[field]=bad;
   assert.equal(sensors.actuated(s,d),false,id+' invalid '+field+' '+bad);normal(p,false,id+' invalid '+field+' '+bad);s.sensing=old;
  }
  setNear(s);normal(p,true,id+' restored');
 }
});
test('eight Hall lessons: missing supply/signal disables relay and load; missing switched branch is an independent load fault',()=>{
 for(const id of ids){const p=project(id),s=part(p,'s1');setNear(s);normal(p,true,id+' before');
  for(const terminal of ['BN','BU','BK']){
   const i=p.wires.findIndex(w=>[w.from,w.to].some(e=>e.c==='s1'&&e.p===terminal)),w=p.wires.splice(i,1)[0];
   normal(p,false,id+' open '+terminal);assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,id+' repair '+terminal);
   p.wires.splice(i,0,w);normal(p,true,id+' restored '+terminal);
  }
  const i=p.wires.findIndex(w=>[w.from,w.to].some(e=>e.c==='ka1'&&e.p==='14')),w=p.wires.splice(i,1)[0];
  const r=solve(p);assert.equal(r.blocked,false,id+' load open');assert.equal(!!part(p,'k1')._active,true,id+' K1 independent');assert.equal(!!part(p,'h1')._active,false,id+' H1 open');
  p.wires.splice(i,0,w);normal(p,true,id+' load restored');
 }
});
test('eight Hall lessons: editor rejects BK power/return and NO bypass; saved direct and junction bridges fail closed and restore',()=>{
 const pairs=[[ep('g1','P'),ep('s1','BK')],[ep('s1','BK'),ep('g1','M')],[ep('ka1','13'),ep('ka1','14')]];
 for(const id of ids){const p=project(id);setNear(part(p,'s1'));normal(p,true,id+' before');
  for(const [from,to] of pairs){
   assert.equal(conductors.check(p,byId,from,to).ok,false,id+' editor '+JSON.stringify([from,to]));
   p.wires.push(edge(from,to));const r=solve(p);
   assert.equal(r.blocked,true,id+' saved bridge');for(const key of ['k1','h1'])assert.equal(!!part(p,key)._active,false,id+' clear '+key);
   p.wires.pop();normal(p,true,id+' bridge removed');
  }
  p.junctions.push({id:'jHall',x:0,y:0});p.wires.push(edge(ep('g1','P'),{j:'jHall'},'jHall1'),edge({j:'jHall'},ep('h1','X1'),'jHall2'));
  assert.equal(solve(p).blocked,true,id+' saved junction bypass');
  p.wires.splice(-2);p.junctions.pop();normal(p,true,id+' restored after junction');
  p.wires.push(edge(ep('g1','P'),ep('h1','X1'),'mechanical',{mechanical:true,role:'MECHANICAL'}));assert.equal(sensors.hallWiring(p),true,id+' mechanical excluded');
 }
});
test('old saved Hall lesson without marker still rejects missing magnet; ordinary Hall manual mode is unchanged',()=>{
 const p=project(ids[0]),s=part(p,'s1');delete s.tutorialHallTarget;s.state=true;s.sensing.target='none';normal(p,false,'saved legacy lesson');
 const regular=project(ids[0]),c=part(regular,'s1');delete regular.tutorialLesson;delete c.tutorialHallTarget;c.state=true;c.sensing.target='none';
 assert.equal(sensors.actuated(c,byId[c.typeId]),true,'ordinary Hall manual mode');normal(regular,true,'ordinary circuit');
});
test('eight Hall cards open through the real tutorial mode',async()=>{
 const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const id of ids)await m.open(id);assert.deepEqual(opened,ids);assert.deepEqual(r.errors,[]);
});
test('saved extra power source cannot force the authored Hall output or load',()=>{
 const p=project(ids[0]),s=part(p,'s1');s.sensing.distance=s.sensing.range*2;
 p.components.push({...part(p,'g1'),id:'other',ref:'G2'});
 const from=ep('other','P'),to=ep('s1','BK');
 assert.equal(conductors.check(p,byId,from,to).ok,false);
 p.wires.push(edge(from,to,'externalP'),edge(ep('other','M'),ep('g1','M'),'externalM'));
 assert.equal(solve(p).blocked,true);
 assert.equal(!!part(p,'k1')._active,false);assert.equal(!!part(p,'h1')._active,false);
 p.wires.splice(-2);normal(p,false,'restored');
});
test('automatic Hall animation cannot normalize invalid raw distance into a detection; no-target art is absent',()=>{
 const p=project(ids[0]),s=part(p,'s1'),d=byId[s.typeId];s.tutorialHallTarget=true;
 s.sensing={...s.sensing,target:'magnet',distance:null,auto:true};
 assert.equal(sensors.advance(s,d,.05),false);assert.equal(s.sensing.distance,null);assert.equal(sensors.actuated(s,d),false);
 s.sensing.target='none';assert.equal(sensors.markup(s,d),'');
});

test('Hall saved forged probe flags cannot hide a supply-to-output bridge',()=>{
 for(const id of ids){
  const p=project(id);setNear(part(p,'s1'));normal(p,true,id);
  p.wires.push(edge(ep('g1','P'),ep('s1','BK'),'forged-probe',{probeLead:true,role:'MEASURE'}));
  assert.equal(solve(p).blocked,true,id);
  assert.equal(!!part(p,'h1')._active,false,id);
  p.wires.pop();normal(p,true,id+' restored');
 }
});
test('four later Hall cards ask distinct questions about their actual PNP circuit and model limits',()=>{
 const later=['039','083','112','129'].map(n=>L.byId['sensor-analog-apps-outline-'+n]);
 const questions=new Set();
 for(const l of later){
  assert.equal(l.quiz.options.length,3);assert.equal(l.quiz.answer,0);
  assert.ok(l.quiz.why&&l.quiz.why.length>20);
  assert.doesNotMatch(l.quiz.question,/hangi temel teknik ilke/i);
  assert.doesNotMatch(l.explanation,/Buton ve yardımcı kontaklar kumanda yolunu/i);
  assert.ok(l.beginnerSteps.some(x=>/öz değerlendirme/i.test(x)));
  questions.add(l.quiz.question);
 }
 assert.equal(questions.size,4);
});
