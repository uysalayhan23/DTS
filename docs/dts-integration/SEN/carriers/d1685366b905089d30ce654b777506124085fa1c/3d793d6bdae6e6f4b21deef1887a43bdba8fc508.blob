'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js'),R18=require('../dist/sensor-lab-sen14r18-model.js'),fs=require('node:fs'),path=require('node:path');
let full=0,blocked=0,partial=0,stale=0,alarms=0;
for(const input of [{period:.25,refPeriod:.25,phase:0,wait:.25,latency:0,duplicateEvery:0},{period:.25,refPeriod:.25,phase:0,wait:.25,latency:0,drift:8},{},{referenceLoss:true,period:.25,refPeriod:.25,phase:0,wait:.25,latency:0},{telemetryFault:'open',period:.25,refPeriod:.25,phase:0,wait:.25,latency:0},{level0:120,level1:25,levelMode:'ramp',period:.25,refPeriod:.25,phase:0,wait:.25,latency:0},{level0:0,level1:0,levelMode:'fixed'},{period:.25,refPeriod:.25,phase:0,wait:.25,latency:0,events:[{t:20,i:1,action:'calibrate'}]},{lossEvery:2,requireBracket:true,wait:.5,latency:.25}]){
 const sim=M.simulateMulti({...input,volumeAssessment:true}),src=R18.simulate(sim.p);const plain=M.simulateMulti(input);
 assert.deepEqual(sim.channels,plain.channels);assert.equal(sim.rows.length,src.rows.length);
 for(let k=0;k<sim.rows.length;k++){const r=sim.rows[k],s=src.rows[k],v=r.volume;assert.deepEqual(r.ch,plain.rows[k].ch);assert.equal(v.ageLimit,Math.min(1,sim.p.wait+.35));
 const w=s.w.map((w,i)=>v.status[i].reason==='accepted'?w:0),total=s.w.reduce((a,b)=>a+b,0),used=w.reduce((a,b)=>a+b,0);
 assert.equal(v.coverage,total?used/total:null);assert.equal(v.count,w.filter(x=>x>0).length);assert.deepEqual(v.alpha,w.map(x=>used?x/used:0));
 for(const c of v.status){const d=r.ch[c.i].last,a=s.ch[c.i];if(c.reason==='accepted'){assert.ok(d&&d.decision<=r.t+1e-8&&['exact','linear'].includes(d.kind));assert.ok(a.wet&&a.valid&&!a.excluded&&a.referenceOK&&!c.alarm);assert.ok(c.age<=v.ageLimit+1e-8);assert.equal(src.rows[Math.round(d.stamp/M.dt)].ch[c.i].calAt,a.calAt);assert.equal(c.value,d.plc);}else assert.equal(c.value,null);if(c.reason==='stale')stale++;if(c.reason==='alarm')alarms++;}
 const val=used?v.status.reduce((a,c,i)=>a+(w[i]?w[i]/used*c.value:0),0):null;assert.equal(v.value,val);const gate=v.coverage!==null&&v.coverage>=1-1e-10&&v.count>=2&&s.ch.every((c,i)=>!c.wet||v.status[i].reason==='accepted');assert.equal(v.full,gate?val:null);if(v.full!==null)full++;else blocked++;if(v.value!==null&&v.full===null)partial++;
 }
}
assert.ok(full>0&&blocked>0&&partial>0&&stale>0&&alarms>0);
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');
const render=new Function('fmt',js.slice(js.indexOf('function volumeQualityMarkup('),js.indexOf('function renderMulti('))+'return volumeQualityMarkup;')(x=>Number.isFinite(x)?x.toFixed(2):'—');const v=M.simulateMulti({volumeAssessment:true}).rows[480].volume;assert.ok(render(v).includes('Tam tank: Engellendi'));assert.ok(html.includes('id="multiVolume"'));assert.ok(js.includes("$('multiVolume').textContent=volumeQualityMarkup(row.volume)"));
console.log('R19 volume gate PASS');
