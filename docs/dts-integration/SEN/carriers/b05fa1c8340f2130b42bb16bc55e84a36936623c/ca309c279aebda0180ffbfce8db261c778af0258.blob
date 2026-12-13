'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const render=new Function('fmt',s.slice(s.indexOf('function channelReadout('),s.indexOf('function qualitySummary('))+'return channelReadout;')((v,n=2)=>Number.isFinite(v)?v.toFixed(n):'—');
assert.equal(render({live:{current:0},sampleCurrent:12,raw:150,value:145,stamp:20,age:1.5}),'<td>0.000 / 12.000</td><td>150.00 / 145.00</td><td>20.00 / 1.50</td>');
assert.equal(render({live:{current:null},sampleCurrent:null,raw:null,value:null,stamp:null,age:null}),'<td>— / —</td><td>— / —</td><td>— / —</td>');
assert.ok(h.includes('Canlı / örnek mA')&&h.includes('Ham / düzeltilmiş °C')&&h.includes('Örnek damgası / yaşı (s)'));
assert.ok(s.includes('${channelReadout(a)}'));
const r=M.simulate({trim:true,telemetryFault:'stale',period:1,phase:.35});let held=0;
for(let k=1;k<r.rows.length;k++){const c=r.rows[k].ch[1],p=r.rows[k-1].ch[1];if(c.stamp===null){assert.equal(c.sampleCurrent,null);continue;}assert.ok(Math.abs(c.age-(r.rows[k].t-c.stamp))<1e-8);if(c.stamp===p.stamp){assert.equal(c.sampleCurrent,p.sampleCurrent);held++;}else assert.equal(c.sampleCurrent,c.live.current);}
assert.ok(held>100);
const open=M.simulate({telemetryFault:'open',period:.25,phase:0});const c=open.rows[500].ch[1];assert.equal(c.live.current,0);assert.equal(c.sampleCurrent,0);assert.equal(c.valid,false);
console.log('R18 channel readout PASS; held samples '+held);
