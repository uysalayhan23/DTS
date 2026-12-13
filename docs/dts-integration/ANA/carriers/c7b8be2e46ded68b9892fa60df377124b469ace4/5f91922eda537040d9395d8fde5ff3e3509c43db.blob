'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const {calibrationEvidence,calibrationCell}=new Function('fmt',s.slice(s.indexOf('function calibrationEvidence('),s.indexOf('function render(){'))+'return {calibrationEvidence,calibrationCell};')((v,n=2)=>Number.isFinite(v)?v.toFixed(n):'—');
let accepted=0,rejected=0;
for(const input of [{trim:false},{trim:true},{trim:true,telemetryFault:'open',events:[{t:10,i:1,action:'calibrate'},{t:25,i:1,action:'calibrate'},{t:50,i:1,action:'calibrate'},{t:12,i:0,action:'calibrate'}]},{trim:false,telemetryFault:'stale',events:[{t:25,i:1,action:'calibrate'}]}]){
 const sim=M.simulate(input);for(const row of sim.rows)for(const c of row.ch){const e=calibrationEvidence(c,sim.log,row.t),last=sim.log.filter(x=>x.action==='calibrate'&&x.i===c.i&&x.t<=row.t+1e-9).at(-1);assert.equal(e.attempt?.t,last?.t);assert.equal(e.attempt?.accepted,last?.accepted);assert.equal(e.time,c.calAt);assert.equal(e.slope,c.calibration?.slope??null);assert.equal(e.offset,c.calibration?.offset??null);assert.equal(e.mode,c.calibration?(c.calAt===null?'Başlangıç düzeltmesi':'Operatör kalibrasyonu'):'Düzeltme yok');if(c.calibration&&c.raw!==null)assert.ok(Math.abs((c.raw-e.offset)/e.slope-c.value)<1e-9);if(last?.accepted===false){rejected++;assert.ok(calibrationCell(c,sim.log,row.t).includes('RED'));}if(last?.accepted===true)accepted++;}
}
assert.ok(accepted>0&&rejected>0);assert.ok(h.includes('Kalibrasyon / son işlem'));assert.ok(s.includes('calibrationCell(a,sim.log,r.t)'));
