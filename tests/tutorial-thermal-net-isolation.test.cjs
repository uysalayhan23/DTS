'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const QA=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs'),Lines=require('../dist/conductors.js');
const L=QA.curriculum(),defs=QA.catalog(),fresh=id=>structuredClone(L.byId[id].project);
const ep=(c,p)=>({c,p});
const add=(p,a,ap,b,bp,extra={})=>p.wires.push({id:'thermal-extra-'+p.wires.length,from:ep(a,ap),to:ep(b,bp),role:'SIGNAL',color:'#8b5cf6',size:'1.5',points:[],...extra});
for(const id of ['sensor-analog-apps-src-01','sensor-analog-apps-src-02']){
 test(id+' retains comparator net isolation after adding a material',()=>{
  const p=fresh(id);p.components.push({id:'extra',typeId:'resistor',resistance:10000});
  assert.equal(Lines.check(p,defs,ep('s1','2'),ep('r2','2')).ok,false);
  assert.equal(Lines.synchronize(p,defs).length,0);
  add(p,'s1','2','r2','2');
  assert.ok(Lines.synchronize(p,defs).length>0);
  assert.equal(p.wires.at(-1)._lineConflict,true);
 });
 test(id+' forged probe metadata cannot hide a wire bridge',()=>{
  const p=fresh(id);p.components.push({id:'extra',typeId:'resistor',resistance:10000});
  add(p,'s1','2','extra','1',{role:'MEASURE',probeLead:true});
  assert.equal(Lines.check(p,defs,ep('extra','1'),ep('r2','2')).ok,false);
 });
}
test('SC147 second source signal bridge is rejected and imported bridge visibly flagged',()=>{
 const p=fresh('sensor-analog-apps-src-05');
 p.components.push({id:'other',typeId:'arduino-bench-supply',dcVoltage:5});
 for(const pin of ['P','M'])assert.equal(Lines.check(p,defs,ep('s1','AO'),ep('other',pin)).ok,false);
 add(p,'other','M','u1','A0');assert.ok(Lines.synchronize(p,defs).length>0);
 assert.equal(p.wires.at(-1)._lineConflict,true);
});
