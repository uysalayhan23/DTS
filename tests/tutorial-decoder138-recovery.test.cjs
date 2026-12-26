'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const Digital=require('../dist/digital-ic-runtime-v11920.js');

// Load the same real catalog that the application exposes, not a duplicate test definition.
const ctx=vm.createContext({COMPONENT_LIBRARY:[]});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/electronics-ics-v11920.js'),'utf8'),ctx);
const def=ctx.COMPONENT_LIBRARY.find(d=>d.id==='sn74hc138n');
const outputPins=['15','14','13','12','11','10','9','7'];
function fixture() {
  const comp={id:'u1',typeId:'sn74hc138n'};
  const v={1:0,2:0,3:0,4:0,5:0,6:5,8:0,16:5};
  const net={dcVoltage(_c,a,b){return v[a]===undefined||v[b]===undefined||v[a]===null||v[b]===null?null:v[a]-v[b]}};
  function address(n){for(let k=0;k<3;k++)v[k+1]=(n>>k&1)*5}
  function evaluate(){return Digital.evaluate(comp,def,net)}
  function seeds(){return Digital.outputSeeds(comp,def,net)}
  return {v,address,evaluate,seeds};
}

test('SN74HC138 catalog reserves supply pins independently of its eight physical output pins',()=>{
  assert.ok(def);
  assert.equal(def.supplyPins.negative,'8');
  assert.equal(def.supplyPins.positive,'16');
  assert.equal(def.digitalIc,'decoder138');
  for(let k=0;k<8;k++)assert.match(def.pins.find(p=>p.id===outputPins[k]).label,new RegExp('Y'+k+'$'));
});

test('SN74HC138 native decoder selects each active-low Y0–Y7 without driving GND',()=>{
  const f=fixture();
  for(let address=0;address<8;address++){
    f.address(address);
    const state=f.evaluate();
    assert.equal(state.powered,true);
    assert.deepEqual(Object.keys(state.outputs).sort(),[...outputPins].sort(),'only physical Y outputs may drive');
    for(let k=0;k<8;k++)assert.equal(state.outputs[outputPins[k]].logic,Number(k!==address),'selected Y'+k+' at address '+address);
    const seeds=f.seeds();
    assert.equal(seeds.length,8);
    assert.ok(seeds.every(s=>s.ground==='8'&&outputPins.includes(s.pin)&&s.voltage===(s.pin===outputPins[address]?0:5)));
  }
});

test('SN74HC138 native disable inputs G1, G2A and G2B independently force all eight Y outputs high',()=>{
  const f=fixture();
  f.address(7);
  for(const [pin,disabled,enabled] of [[6,0,5],[4,5,0],[5,5,0]]){
    f.v[pin]=disabled;
    const state=f.evaluate();
    assert.deepEqual(Object.keys(state.outputs).sort(),[...outputPins].sort());
    assert.ok(outputPins.every(p=>state.outputs[p].logic===1),'disable pin '+pin);
    assert.ok(f.seeds().every(s=>s.voltage===5&&s.pin!=='8'));
    f.v[pin]=enabled;
  }
  assert.equal(f.evaluate().outputs['7'].logic,0,'re-enabled Y7 should go low');
});

test('SN74HC138 native output seeds clear when supply is removed, including a missing return',()=>{
  const f=fixture();
  f.address(7);
  f.evaluate();
  assert.equal(f.seeds().length,8);
  for(const [pin,value,restore] of [[16,0,5],[16,null,5],[8,null,0]]){
    f.v[pin]=value;
    const state=f.evaluate();
    assert.equal(state.powered,false);
    assert.deepEqual(state.outputs,{});
    assert.deepEqual(f.seeds(),[]);
    f.v[pin]=restore;
    assert.equal(f.evaluate().powered,true);
  }
});

test('SN74HC138 lesson cards distinguish physical pin 7 Y7 and pin 8 GND without claiming wired demux',async()=>{
  const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
  const r=createTutorialRuntime(path.resolve(__dirname,'..')),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();
  assert.deepEqual(r.errors,[]);
  for(const id of ['digital-logic-apps-src-10','digital-logic-apps-src-13']){
    const l=r.ctx.DTSTutorialLessons.byId[id];
    assert.equal(l.kind,'quiz');assert.equal(l.project.wires.length,0);
    assert.match(l.explanation,/VCC 16, GND 8/);
    assert.match(l.explanation,/15, 14, 13, 12, 11, 10, 9 ve 7/);
    assert.ok(l.beginnerSteps.some(t=>t.includes('Y7 için pin 7, GND için pin 8')));
  }
});
