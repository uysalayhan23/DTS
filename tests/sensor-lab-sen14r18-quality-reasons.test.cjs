'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const reason=new Function(s.slice(s.indexOf('function qualityReasons('),s.indexOf('function qualitySummary('))+'return qualityReasons;')();
const base={sampleQuality:'Geçerli',age:.5,sampleAgeLimit:1.5,wet:true,value:123,referenceOK:true,stamp:20,matched:120,valid:true};
assert.equal(reason(base),'Geçerli');
assert.equal(reason({...base,sampleQuality:null,age:null,stamp:null,value:null,valid:false}),'Örnek yok');
assert.equal(reason({...base,sampleQuality:'Kopuk / 0 mA',value:null,valid:false}),'Kopuk / 0 mA');
assert.equal(reason({...base,age:2,wet:false,referenceOK:false,valid:false}),'Bayat örnek · Kuru kanal · Referans yok');
assert.equal(reason({...base,value:301,valid:false}),'Düzeltilmiş değer geçersiz');
assert.equal(reason({...base,matched:null}),'Örnek zamanında referans yok');
assert.equal(reason({...base,age:1.5+1e-10}),'Geçerli');
assert.ok(!reason({...base,alarm:true,excluded:true}).includes('Alarm'));
assert.ok(s.includes('${qualityReasons(a)}')&&html.includes('örnek iletim hatasını'));
const scenarios=[{},{telemetryFault:'stale',period:1},{telemetryFault:'open',period:.25,phase:0},{referenceLoss:true},{level0:120,level1:25,levelMode:'ramp'},{period:4}];let samples=0;
for(const input of scenarios){const r=M.simulate(input);for(const row of r.rows)for(const c of row.ch){const snapshot=JSON.stringify(c);const v=reason(c);assert.equal(JSON.stringify(c),snapshot);assert.ok(v.length>0);if(c.sampleQuality===null)assert.ok(v.includes('Örnek yok'));if(c.sampleQuality!==null&&c.sampleQuality!=='Geçerli')assert.ok(v.includes(c.sampleQuality));if(c.age!==null&&c.age>c.sampleAgeLimit+1e-9)assert.ok(v.includes('Bayat örnek'));if(!c.wet)assert.ok(v.includes('Kuru kanal'));if(!c.referenceOK)assert.ok(v.includes('Referans yok'));samples++;}}
console.log('R18 quality reasons PASS; rows/channels '+samples);
