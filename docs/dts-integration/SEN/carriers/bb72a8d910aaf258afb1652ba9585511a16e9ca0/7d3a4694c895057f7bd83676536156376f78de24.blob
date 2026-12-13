'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r19-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');
const {observationCounts,multiDecisionReadout}=new Function('fmt',s.slice(s.indexOf('function observationCounts('),s.indexOf('function renderMulti('))+'return {observationCounts,multiDecisionReadout};')((v,n=2)=>Number.isFinite(v)?v.toFixed(n):'—');
const sample=[{decision:1,plc:10,value:9,residual:1},{decision:2,plc:10,value:null,residual:null},{decision:3,plc:11,value:9,residual:2,kind:'past'}];
assert.equal(JSON.stringify(observationCounts(sample,.9)),JSON.stringify({matched:0,rejected:0}));
assert.equal(JSON.stringify(observationCounts(sample,2)),JSON.stringify({matched:1,rejected:1}));
assert.equal(JSON.stringify(observationCounts(sample,3)),JSON.stringify({matched:2,rejected:1}));
assert.equal(multiDecisionReadout({last:null,pending:2},{decisions:sample},.9),'<td>— / —</td><td>0 / 0 / 2</td>');
assert.equal(multiDecisionReadout({last:sample[1],pending:1},{decisions:sample},2),'<td>10.00 / —</td><td>1 / 1 / 1</td>');
assert.ok(h.includes('AI / eşleşen referans °C')&&h.includes('Eşleşen / ret / bekleyen')&&s.includes('multiDecisionReadout(c,multi.channels[i],row.t)'));
for(const p of [{},{lossEvery:2},{reorderEvery:3,duplicateEvery:2},{referenceLoss:true},{latency:3,wait:.5},{telemetryFault:'open'}]){
 const sim=M.simulateMulti(p);for(const row of sim.rows){for(const [i,c] of row.ch.entries()){const decisions=sim.channels[i].decisions.filter(d=>d.decision<=row.t+1e-8);const n=observationCounts(sim.channels[i].decisions,row.t);assert.equal(n.matched+n.rejected,decisions.length);assert.equal(n.matched,decisions.filter(d=>Number.isFinite(d.value)).length);assert.equal(c.last,decisions.at(-1)??null);assert.ok(c.pending>=0);}}
}
console.log('R19 causal decision readout PASS');
