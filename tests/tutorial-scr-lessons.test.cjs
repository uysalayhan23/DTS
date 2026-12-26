'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._scrSourceRepair,true);});
const part=(p,id)=>p.components.find(c=>c.id===id);
const project=n=>JSON.parse(JSON.stringify(L.byId['electronic-switching-outline-'+String(n).padStart(3,'0')].project));
function solve(p){const r=sim.solve(p,byId,{now:1000});assert.ok(r.stable&&!r.blocked&&!r.shortCircuit);return r;}
test('080 SCR gate triggers and load holds after gate release',()=>{
 const p=project(80);solve(p);assert.equal(!!part(p,'h1')._active,false);
 part(p,'sw').state=true;solve(p);assert.equal(!!part(p,'h1')._active,true);
 part(p,'sw').state=false;solve(p);assert.equal(!!part(p,'h1')._active,true);
 const broken=project(80);broken.wires=broken.wires.filter(w=>!(w.to.c==='q1'&&w.to.p==='G'));
 part(broken,'sw').state=true;solve(broken);assert.equal(!!part(broken,'h1')._active,false);
});
test('081 STOP interrupts anode current and requires a fresh trigger',()=>{
 const p=project(81);solve(p);
 for(const [sg,sp,lit] of [[true,false,true],[false,false,true],[false,true,false],[false,false,false],[true,false,true]]){
  part(p,'sg').state=sg;part(p,'sp').state=sp;solve(p);assert.equal(!!part(p,'h1')._active,lit,sg+'/'+sp);
 }
});
test('082 voltage meters are parallel to the load and gate, with separate paths',()=>{
 const p=project(82);
 const linked=(a,ap,b,bp)=>p.wires.some(w=>w.from.c===a&&w.from.p===ap&&w.to.c===b&&w.to.p===bp||w.to.c===a&&w.to.p===ap&&w.from.c===b&&w.from.p===bp);
 assert.ok(linked('vl','1','h1','X1')&&linked('vl','2','h1','X2'));
 assert.ok(linked('vg','1','q1','G')&&linked('vg','2','q1','K'));
 solve(p);assert.equal(!!part(p,'h1')._active,false);
 part(p,'sg').state=true;solve(p);assert.equal(!!part(p,'h1')._active,true);
 part(p,'sg').state=false;part(p,'sp').state=true;solve(p);assert.equal(!!part(p,'h1')._active,false);
});
