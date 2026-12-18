'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r19-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');
const {singleJournal}=new Function(s.slice(s.indexOf('function historicalAlarm('),s.indexOf('function renderSingleJournal('))+'return {singleJournal};')();
const d=(stamp,kind='exact',value=10,residual=4)=>({stamp,decision:stamp+1,kind,value,residual});
const f={p:{threshold:3,delay:.5},decisions:[d(0),d(.25),d(.5),d(.75,'missing',null,null)],received:[{id:4,arrival:1.6,outOfOrder:true},{id:5,arrival:2.5,outOfOrder:true},{id:6,arrival:1,outOfOrder:false}]};
assert.equal(singleJournal(f,1.49,2).alarm,null);
assert.equal(singleJournal(f,1.5,2).alarm.ch,2);
assert.equal(singleJournal(f,1.5,2).events.length,1);
assert.deepEqual(singleJournal(f,2,2).events.map(e=>e.kind),['rejected','reordered','alarm']);
assert.equal(singleJournal(f,.9,2).events.length,0);
assert.equal(singleJournal({...f,decisions:[d(0),d(.25,'past'),d(.5)]},2,2).alarm,null);
assert.equal(singleJournal({...f,decisions:[d(0),d(.5),d(.75)]},2,2).alarm,null);
assert.equal(singleJournal({...f,decisions:[d(0),d(.25,'exact',10,2),d(.5)]},2,2).alarm,null);
assert.ok(h.includes('id="singleAlarm"')&&h.includes('id="singleEvents"')&&s.includes('renderSingleJournal();renderMulti();'));
for(const p of [{},{channel:2,reorderEvery:3,extraDelay:2},{lossEvery:2},{latency:3,wait:.5},{telemetryFault:'open'},{period:.25,refPeriod:.25,phase:0,drift:8,wait:.5}]){
 const sim=M.simulate(p),before=JSON.stringify(sim.decisions);for(const r of sim.rows){const j=singleJournal(sim,r.t,sim.p.channel);assert.ok(j.events.length<=30);assert.ok(j.events.every(e=>e.t<=r.t+1e-8&&e.ch===sim.p.channel));assert.ok(j.events.every((e,i)=>i===0||j.events[i-1].t>=e.t));for(const e of j.events){if(e.kind==='reordered')assert.ok(sim.received.some(q=>q.outOfOrder&&q.id===e.seq&&q.arrival===e.t));if(e.kind==='rejected')assert.ok(sim.decisions.some(d=>d.value===null&&d.decision===e.t&&d.stamp===e.stamp));if(e.kind==='alarm')assert.equal(j.alarm.t,e.t);}if(j.alarm)assert.ok(sim.decisions.some(d=>d.decision===j.alarm.t&&d.stamp===j.alarm.stamp&&['exact','linear'].includes(d.kind)&&Math.abs(d.residual)>=sim.p.threshold));}
 assert.equal(JSON.stringify(sim.decisions),before);
}
console.log('R19 single-channel causal journal PASS');
