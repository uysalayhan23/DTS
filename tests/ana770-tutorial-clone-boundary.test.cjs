'use strict';
const {test}=require('node:test'),a=require('node:assert/strict');
const {curriculum:L}=require('./helpers/tutorial-opening-gate.cjs').openingGate();
test('all 1655 lesson descriptors are clone-safe without loss of serializable content',()=>{
 a.equal(L.lessons.length,1655);
 for(const l of L.lessons){const copy=structuredClone(l);a.equal(JSON.stringify(copy),JSON.stringify(l),l.id);}
});
test('analytic and practice contracts retain live methods and cloneable metadata',()=>{
 let contracts=0,methods=0;
 for(const l of L.lessons)for(const [key,data] of Object.entries(l)){
  if(!/^batch(?:8[2-9]|9[0-9]|1[012][0-9])(?:Analytic|Practice)$/.test(key)||!data)continue;
  const names=Object.getOwnPropertyNames(data).filter(k=>typeof data[k]==='function');if(!names.length)continue;
  contracts++;methods+=names.length;a.ok(Object.isFrozen(data));
  for(const name of names)a.equal(Object.getOwnPropertyDescriptor(data,name).enumerable,false);
  a.equal(structuredClone(l)[key].version,data.version);
 }
 a.equal(contracts,461);a.equal(methods,940);
 const mixer=L.byId['oscillator-filter-apps-src-25'].batch82Analytic;
 a.equal(mixer.dc().reference,6);a.ok(Math.abs(mixer.channel(1,1000).magnitude-.9590361683)<1e-9);a.throws(()=>mixer.channel(3,1000),/channel/);
 const motor=L.byId['motor-direct-power-src-02'];a.equal(motor.batch100Practice.inspect(motor.project).match,true);
 const missing=structuredClone(motor.project);missing.components.pop();a.equal(motor.batch100Practice.inspect(missing).match,false);
});
