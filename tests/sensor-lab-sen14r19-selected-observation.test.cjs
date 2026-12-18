'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r19-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');
const get=new Function(s.slice(s.indexOf('function selectedObservation('),s.indexOf('function observationDetail('))+'return selectedObservation;')();
const d={ids:[1,2],stamp:1,decision:2,kind:'linear',slope:3},c={last:d},channel={received:[{id:1,seq:1,stamp:0,arrival:1},{id:2,seq:2,stamp:1.5,arrival:2.1}]};
assert.equal(get(c,channel,1.9),null);assert.equal(get({last:null},channel,3),null);assert.equal(get(c,channel,3).packets[1],null);assert.equal(get(c,channel,3).age,2);
assert.ok(h.includes('id="multiDetail"')&&s.includes('observationDetail(row.ch[p.channel],channel,row.t)'));
for(const p of [{},{lossEvery:2},{reorderEvery:3,duplicateEvery:2},{referenceLoss:true},{latency:3,wait:.5},{telemetryFault:'open'}]){const r=M.simulateMulti(p);for(const row of r.rows)for(const [i,c] of row.ch.entries()){const d=get(c,r.channels[i],row.t);if(!c.last){assert.equal(d,null);continue;}assert.ok(d.decision<=row.t+1e-8);assert.equal(d.age,row.t-c.last.stamp);assert.equal(d.packets.length,c.last.ids.length);for(const q of d.packets){assert.ok(q!==null);assert.ok(q.arrival<=d.decision+1e-8);assert.ok(q.stamp<=d.decision+1e-8);}}}
