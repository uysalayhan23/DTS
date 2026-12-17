'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const conditions=new Function(s.slice(s.indexOf('function readmissionConditions('),s.indexOf('function render(){'))+'return readmissionConditions;')();
const operator={channel:1,trim:true,drift:8,refTau:0,events:[{t:10,i:1,action:'calibrate'},{t:25,i:1,action:'exclude'},{t:30,i:1,action:'accept'},{t:58,i:1,action:'accept'}]};
for(const p of [operator,{...operator,referenceLoss:true},{...operator,telemetryFault:'stale'},{...operator,telemetryFault:'open'},{}, {trim:true}]){
 const sim=M.simulate(p);for(const row of sim.rows)for(const c of row.ch){const actual=conditions(c);assert.equal(actual.length,6);assert.equal(actual.every(x=>x[1]),c.excluded&&c.ready&&c.valid&&c.referenceOK&&c.aligned!==null&&!c.alarm);}}
const sim=M.simulate(operator),at=t=>sim.rows[Math.round(t/M.dt)].ch[1];
assert.equal(sim.log.find(x=>x.action==='accept'&&x.t===30).accepted,false);assert.equal(at(30).ready,false);assert.equal(sim.log.find(x=>x.action==='accept'&&x.t===58).accepted,true);assert.ok(conditions(at(57.95)).every(x=>x[1]));assert.equal(at(58).excluded,false);
const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?'0':'',checked:false,disabled:false,innerHTML:'',textContent:'',listeners:{},addEventListener(n,f){this.listeners[n]=f}});return nodes.get(id)};
const buttons=[...h.matchAll(/<button[^>]*data-preset="([^"]+)"[^>]*>/g)].map(x=>({dataset:{preset:x[1]}}));
new Function('SEN14R18','document','setInterval','clearInterval',s)(M,{getElementById:el,querySelectorAll:()=>buttons,body:{classList:{toggle(){}}}},()=>1,()=>{});
el('inspectRejected').onclick();assert.equal(Number(el('time').value),30);assert.equal(el('accept').disabled,true);assert.ok(el('actionFeedback').textContent.includes('RED'));assert.ok(el('readmissionSummary').textContent.includes('eksik'));
el('inspectRecovered').onclick();assert.equal(Number(el('time').value),57.95);assert.equal(el('accept').disabled,false);assert.ok(el('readmissionSummary').textContent.includes('operatör onayı'));
el('time').value=58;el('time').listeners.input();assert.equal(el('accept').disabled,true);assert.ok(el('actionFeedback').textContent.includes('ONAY'));
