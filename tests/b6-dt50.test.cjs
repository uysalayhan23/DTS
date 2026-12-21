'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const crypto=require('node:crypto');

const context={window:{}};
require('node:vm').runInNewContext(fs.readFileSync(require.resolve('../dist/library.js'),'utf8'),context);
const Symbols=require('../dist/symbols.js');
const Physical=require('../dist/physical-metadata.js');
const Devices=require('../dist/device-behavior.js');
const Simulation=require('../dist/simulation.js');
const Sensors=require('../dist/sensors.js');
const Lines=require('../dist/conductors.js');
const byId=Object.fromEntries(Symbols.prepareLibrary(context.window.COMPONENT_LIBRARY).map(d=>[d.id,d]));
const d=byId['sensor-laser-distance'];
const source=JSON.parse(fs.readFileSync(require.resolve('../Ornekler/B6_DT50.odsdevre'),'utf8'));
function solveAt(mm){
  const p=JSON.parse(JSON.stringify(source)),b=p.components.find(c=>c.id==='laser');
  b.distanceMeters=mm/1000;
  const result=Simulation.solve(p,byId,{now:1000});
  return {p,b,a:p.components.find(c=>c.id==='a'),r:p.components.find(c=>c.id==='r'),l:p.components.find(c=>c.id==='l'),result};
}

test('B6 renders the approved PNG at its physical size with five ordered bottom terminals',()=>{
  const image=fs.readFileSync(require.resolve('../dist/assets/products/b6-approved.png'));
  assert.equal(crypto.createHash('sha256').update(image).digest('hex'),'251e009b804fd74bda5f0455fcaa3ba0867548617f98e57989a06aa7a04c0206');
  const material=Physical.materialDefinition(d);
  assert.deepEqual([material.w,material.h,Physical.get(d).depthMm],[72.2,125.4,57.7]);
  const view=Symbols.markup(material,{id:'b6'},{mode:'material'});
  assert.match(view,/href="assets\/products\/b6-approved\.png"/);
  assert.deepEqual(Array.from(view.matchAll(/data-port="([^"]+)"/g),m=>m[1]),['L+','Qa','M','Q','MF']);
  assert.ok(material.pins.every(p=>p.side==='bottom'));
});

test('distance drives a live 4–20 mA loop and the NPN load across the Q threshold',()=>{
  for(const [mm,mA,q] of [[200,4,true],[1000,4+16*800/19800,true],[2000,4+16*1800/19800,true],[2010,4+16*1810/19800,false],[10100,12,false],[20000,20,false]]){
    const {b,a,r,l,result}=solveAt(mm);
    assert.equal(result.stable,true,`${mm} mm solver stable`);
    assert.ok(Math.abs(a._currentValue*1000-mA)<1e-4,`${mm} mm Qa current`);
    assert.ok(Math.abs(r._voltageValue-mA/4)<1e-4,`${mm} mm 250 ohm drop`);
    assert.equal(b._closed,q,`${mm} mm Q output`);
    assert.equal(l._active,q,`${mm} mm load state`);
    assert.equal(Devices.laserReadout(b,d).reading,(mm/1000).toFixed(3)+' m');
  }
});

test('open Qa loop removes current and an unpowered sensor clears its reading',()=>{
  const p=JSON.parse(JSON.stringify(source));
  p.wires=p.wires.filter(w=>w.id!=='w3');
  Simulation.solve(p,byId,{now:1000});
  const b=p.components.find(c=>c.id==='laser'),a=p.components.find(c=>c.id==='a');
  assert.equal(a._currentValue,0);
  assert.equal(Devices.laserReadout(b,d).current,'açık');
  p.wires=p.wires.filter(w=>w.id!=='w0');
  Simulation.solve(p,byId,{now:1001});
  assert.equal(b._sensorSupply,'off');
  assert.equal(Devices.laserReadout(b,d).reading,'');
});


test('B6 distance edits keep the obstacle, display, and simulated distance in sync',()=>{
  const b=JSON.parse(JSON.stringify(source.components.find(c=>c.id==='laser')));
  b._powered=true;b._sensorSupply='ok';
  assert.equal(Sensors.setDistance(b,d,1242),true);
  assert.equal(b.sensing.distance,1242);
  assert.equal(b.distanceMeters,1.242);
  assert.equal(Devices.laserReadout(b,d).reading,'1.242 m');
  assert.equal(Sensors.advance(b,d,.05),false,'manual movement is not advanced by the automatic loop');
  b.sensing.auto=true;
  assert.equal(Sensors.advance(b,d,.05),true);
  assert.equal(b.distanceMeters,b.sensing.distance/1000,'automatic motion feeds the same sensor value to the solver');
});

test('B6 M conductor remains blue 0 V after initialization and wire edits',()=>{
  const p=JSON.parse(JSON.stringify(source));
  Lines.initialize(p,byId);
  for(const id of ['w1','w4']){
    const wire=p.wires.find(w=>w.id===id);
    assert.equal(wire.color,'#1e88e5');
    assert.equal(wire.role,'0V');
  }
  const supply=p.wires.find(w=>w.id==='w5');
  assert.equal(supply.color,'#e53935');
  assert.equal(supply.role,'+24V');
  const m={c:'laser',p:'M'},other={c:'s',p:'M'};
  const plan=Lines.plan(p,byId,m,other,'#111827',1.5);
  assert.equal(plan.ok,true);
  assert.equal(plan.color,'#1e88e5');
  assert.equal(plan.role,'0V');
});

test('Arduino bench supplies have distinct voltage roles and cannot be paralleled',()=>{
  const bench={id:'arduino-bench-supply',arduinoRole:'bench-supply',pins:[{id:'P'},{id:'M'}]};
  const supplies={...byId,'arduino-bench-supply':bench};
  const p={version:7,name:'test',components:[
    {id:'g1',typeId:'arduino-bench-supply',dcVoltage:5},
    {id:'g2',typeId:'arduino-bench-supply',dcVoltage:12}
  ],wires:[]};
  const a=Lines.sourceLines(p.components[0],bench,p);
  const b=Lines.sourceLines({...p.components[1],dcVoltage:12},bench,p);
  assert.equal(a[0].role,'+5V');
  assert.equal(b[0].role,'+12V');
  assert.notEqual(a[0].domain,b[0].domain);
  p.components[1].dcVoltage=5;
  const result=Lines.check(p,supplies,{c:'g1',p:'P'},{c:'g2',p:'P'});
  assert.equal(result.ok,false);
  assert.match(result.reason,/Ayrı besleme kaynakları/);
});


test('B6 cable colors and labels stay stable across repeated obstacle-distance redraws',()=>{
  const p=JSON.parse(JSON.stringify(source));
  const b=p.components.find(c=>c.id==='laser');
  Lines.initialize(p,byId);
  for(const mm of [1242,2000,2010,1800]){
    Sensors.setDistance(b,d,mm);
    Lines.synchronize(p,byId);
    assert.deepEqual(p.wires.filter(w=>['w1','w4','w5'].includes(w.id)).map(w=>[w.id,w.color,w.role]),[
      ['w1','#1e88e5','0V'],['w4','#1e88e5','0V'],['w5','#e53935','+24V']
    ]);
  }
});

test('B6 obstacle drag and completion redraw explicitly skip conductor synchronization',()=>{
  const app=fs.readFileSync(require.resolve('../dist/app.js'),'utf8');
  assert.match(app,/if\(!preserveConductorColors\)Lines\.synchronize\(project,byId\);/);
  const drag=app.slice(app.indexOf('function beginSensorDrag('),app.indexOf('function syncSensorAnimation'));
  assert.equal((drag.match(/render\(true,false,null,!!\(d\.laserDistanceSensor\|\|d\.laser\)\)/g)||[]).length,2);
});
