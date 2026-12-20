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
