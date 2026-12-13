'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const dwell=new Function(s.slice(s.indexOf('function confirmedDwell('),s.indexOf('function render(){'))+'return confirmedDwell;')();
let held=0;
for(const p of [{},{period:4,trim:true,refTau:0},{period:4,trim:true,telemetryFault:'stale'},{telemetryFault:'open'},{referenceLoss:true},{trim:true,events:[{t:10,i:1,action:'calibrate'}]}]){
 const r=M.simulate(p),state=[null,null,null];for(const row of r.rows)for(const c of row.ch){const d=dwell(c),prev=state[c.i];assert.ok(d.high>=0&&d.low>=0);assert.ok(d.high<=c.high+1e-9&&d.low<=c.low+1e-9);
 if(!c.valid||c.aligned===null){assert.equal(d.high,0);assert.equal(d.low,0);}
 else{if(prev&&prev.c.valid&&prev.c.aligned!==null&&prev.c.stamp===c.stamp){assert.ok(Math.abs(d.high-prev.d.high)<1e-8);assert.ok(Math.abs(d.low-prev.d.low)<1e-8);}if(c.age>1e-8&&(c.high>d.high+1e-8||c.low>d.low+1e-8))held++;if(c.ready)assert.ok(d.low>=r.p.recovery-1e-8);}
 state[c.i]={c,d};}}
assert.ok(held>0);assert.ok(s.includes('fmt(dwell.high)')&&s.includes('fmt(dwell.low)'));assert.ok(h.includes('son geçerli yeni örneğe kadar'));
