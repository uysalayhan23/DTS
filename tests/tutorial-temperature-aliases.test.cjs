'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/library.js'),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),native=require('../dist/simulation.js'),conductors=require('../dist/conductors.js');
const groups=[
 {id:'sensor-analog-apps-outline-029',sensor:'tc',terminals:['+','−'],inputs:['9','10'],source:'sensor-analog-apps-src-03'},
 {id:'electronic-component-basics-outline-025',sensor:'pt',terminals:['A','B1','B2'],inputs:['10','8','9'],source:'sensor-analog-apps-src-04'}
];
let curriculum;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);curriculum=r.ctx.DTSTutorialLessons});
const project=id=>{const l=curriculum.byId[id];assert.equal(l.kind,'wiring');const p=JSON.parse(JSON.stringify(l.project));p.tutorialLesson={id};return p};
const part=(p,id)=>p.components.find(c=>c.id===id);
const solve=p=>native.solve(p,byId,{now:1000});
const read=p=>part(p,'ctl')._controller;
const near=(value,expected,tag)=>assert.ok(Number.isFinite(value)&&Math.abs(value-expected)<1e-6,tag+': '+value+' ≈ '+expected);
const wire=(p,c,pin,d,q)=>p.wires.push({id:'virtual-fault',from:{c,p:pin},to:{c:d,p:q},role:'SIGNAL',color:'#43a047',points:[]});
const quiet=(s,label)=>{for(const f of ['main','alarm1','alarm2','ssr'])assert.ok(!s[f],label+' display-only must not actuate '+f);};
function good(p,temp,label){const result=solve(p),s=read(p);assert.ok(result.stable&&!result.blocked&&!result.shortCircuit,label);assert.equal(s.on,true,label);assert.equal(s.error,'',label);near(s.pv,temp,label);assert.equal(s.displayOnly,true,label);assert.equal(s.power,0,label);quiet(s,label);}
function bad(p,label){solve(p);const s=read(p);assert.ok(s.error,label+' must mark invalid');assert.equal(s.pv,undefined,label+' must not expose a valid process value');quiet(s,label);}
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
for(const g of groups){
 test(g.id+' live PV follows sensor instantly at fixed simulation time, with no control output',()=>{
  const p=project(g.id);
  for(const t of [25,0,50,100,200,25]){part(p,g.sensor).temperature=t;good(p,t,g.id);}
  const src=project(g.source);
  for(const t of [25,100,25]){part(src,g.sensor).temperature=t;good(src,t,g.source);}
 });
 test(g.id+' rejects all sensor-pair shorts and virtual AC input bridges, restores same-now',()=>{
  const failures=[...pairs(g.terminals).map(([a,b])=>[g.sensor,a,g.sensor,b]),...g.inputs.flatMap(i=>['L','N'].map(rail=>['g1',rail,'ctl',i]))];
  for(const [c,a,d,b] of failures){
   const label=g.id+' '+c+'/'+a+'→'+d+'/'+b,p=project(g.id);part(p,g.sensor).temperature=25;good(p,25,label+' normal');
   wire(p,c,a,d,b);bad(p,label);p.wires.pop();good(p,25,label+' restore');
  }
 });
 test(g.id+' editor refuses every invalid short or bridge but ordinary authored connections remain valid',()=>{
  const failures=[...pairs(g.terminals).map(([a,b])=>[g.sensor,a,g.sensor,b]),...g.inputs.flatMap(i=>['L','N'].map(rail=>['g1',rail,'ctl',i]))];
  for(const [c,a,d,b] of failures){
   const p=project(g.id),label=g.id+' '+c+'/'+a+'→'+d+'/'+b;
   assert.equal(conductors.check(p,byId,{c,p:a},{c:d,p:b}).ok,false,label);
  }
  const p=project(g.id),w=p.wires.shift();assert.equal(conductors.check(p,byId,w.from,w.to).ok,true,g.id+' normal signal wire');
 });
 test(g.id+' each open signal/supply cable is distinguished from valid zero and same-now recovery',()=>{
  const p=project(g.id),indices=p.wires.flatMap((w,i)=>[g.sensor,'g1'].includes(w.from.c)?[i]:[]);
  assert.equal(indices.length,g.terminals.length+2);
  part(p,g.sensor).temperature=0;good(p,0,g.id+' valid zero');
  for(const index of indices){const removed=p.wires.splice(index,1)[0],label=g.id+' open '+removed.from.c+'/'+removed.from.p;bad(p,label);p.wires.splice(index,0,removed);good(p,0,label+' restored');}
 });
}
test('TC K polarity and mV measurement agree; reversed TC leads cannot produce valid PV',()=>{
 const p=project(groups[0].id),tc=part(p,'tc'),meter=part(p,'v1');
 tc.temperature=100;
 good(p,100,'TC nominal');assert.equal(meter._meter.unit,'mV');assert.ok(Math.abs(meter._meter.value*1000-3.096)<.01);
 for(const w of p.wires.filter(w=>w.from.c==='tc'))w.to.p=w.to.p==='9'?'10':'9';
 bad(p,'TC reversed');
 for(const w of p.wires.filter(w=>w.from.c==='tc'))w.to.p=w.to.p==='9'?'10':'9';
 good(p,100,'TC restored');
});
test('PT100 equivalent B leads may exchange inputs, but A cannot replace either; missing B lead cannot be bridged',()=>{
 const p=project(groups[1].id),wires=p.wires.filter(w=>w.from.c==='pt'),temperature=100;part(p,'pt').temperature=temperature;
 const swap=(a,b)=>{const t=a.to.p;a.to.p=b.to.p;b.to.p=t};
 swap(wires[1],wires[2]);good(p,temperature,'PT100 B1/B2 swapped');
 swap(wires[0],wires[1]);bad(p,'PT100 A swapped with B');swap(wires[0],wires[1]);good(p,temperature,'PT100 correct A');
 p.wires=p.wires.filter(w=>w!==wires[2]);wire(p,'ctl','8','ctl','9');bad(p,'PT100 missing separate B lead replaced by bridge');
});
test('authored G1 phase OFF invalidates PV immediately; passive thermocouple remains measurable; ON restores',()=>{
 for(const g of groups){const p=project(g.id),s=part(p,g.sensor),source=part(p,'g1');
  s.temperature=100;good(p,100,g.id+' on');source.phaseEnabled={...source.phaseEnabled,L:false};
  bad(p,g.id+' phase off');assert.equal(read(p).on,false);
  if(g.sensor==='tc')assert.ok(Math.abs(part(p,'v1')._meter.value*1000-3.096)<.01,g.id+' independent passive mV');
  source.phaseEnabled.L=true;good(p,100,g.id+' on again');
 }
});
test('both lesson IDs still open from actual tutorial mode with their authored graphs',async()=>{
 const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
 const loaded=[];r.ctx.DTSStudio={load(p){loaded.push(p.tutorialLesson.id)}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(const g of groups)await m.open(g.id);
 assert.deepEqual(loaded,groups.map(g=>g.id));assert.deepEqual(r.errors,[]);
});
test('external independent DC rails never become valid thermocouple/RTD inputs, and removing fault restores PV',()=>{
 for(const g of groups)for(const input of g.inputs)for(const rail of ['P','M']){
  const p=project(g.id),label=g.id+' external DC '+rail+'→'+input;
  p.components.push({id:'g2',typeId:'supply-dc-plus',ref:'G2',state:false,x:0,y:0,dcVoltage:24});
  part(p,g.sensor).temperature=50;good(p,50,label+' before');
  assert.equal(conductors.check(p,byId,{c:'g2',p:rail},{c:'ctl',p:input}).ok,false,label+' editor');
  wire(p,'g2',rail,'ctl',input);bad(p,label+' native');
  p.wires.pop();good(p,50,label+' recovered');
 }
});
test('both temperature aliases have four age-appropriate inquiry steps without changing authored graph',()=>{
 for(const g of groups){
  const l=curriculum.byId[g.id],s=curriculum.byId[g.source];
  for(const field of ['components','wires','junctions'])assert.equal(JSON.stringify(l.project[field]),JSON.stringify(s.project[field]),g.id+' '+field);
  const guide=l.beginnerSteps.slice(-4);
  for(const [i,rx] of [/tahmin/i,/kanıt/i,/neden-sonuç/i,/öz değerlendirme/i].entries())assert.match(guide[i],rx,g.id);
 }
});
test('the authored TC sensor-short editor guard survives adding an unrelated catalog component',()=>{
 const g=groups[0],p=project(g.id);
 p.components.push({id:'extra',typeId:'lamp-green',ref:'H99',state:false,x:0,y:0});
 part(p,'tc').temperature=25;good(p,25,'normal with unrelated component');
 assert.equal(conductors.check(p,byId,{c:'tc',p:'+'},{c:'tc',p:'−'}).ok,false);
 wire(p,'tc','+','tc','−');bad(p,'saved TC short with unrelated component');p.wires.pop();good(p,25,'restored with unrelated component');
});
