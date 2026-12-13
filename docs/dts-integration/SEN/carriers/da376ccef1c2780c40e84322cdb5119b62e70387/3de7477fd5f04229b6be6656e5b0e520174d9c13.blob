'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const z=new Function(s.slice(s.indexOf('function normalizedResidual('),s.indexOf('function render(){'))+';return normalizedResidual;')();
test('normalized residual uses current matched budget and never substitutes missing or invalid evidence',()=>{
 for(const c of [{valid:false,referenceOK:true,aligned:1,b:{residual:1}},{valid:true,referenceOK:false,aligned:1,b:{residual:1}},{valid:true,referenceOK:true,aligned:null,b:{residual:1}},{valid:true,referenceOK:true,aligned:1,b:{residual:0}},{valid:true,referenceOK:true,aligned:1,b:null}])assert.equal(z(c),null);
 const p={trim:true,drift:8,refTau:0},a=M.simulate({...p,refU:.5}),b=M.simulate({...p,refU:3});
 const ca=a.rows[500].ch[1],cb=b.rows[500].ch[1];assert.equal(z(ca),ca.aligned/ca.b.residual);assert.ok(Math.abs(z(cb))<Math.abs(z(ca)));
 assert.deepEqual(a.log,b.log);
 for(const input of [{},{referenceLoss:true},{level0:120,level1:25,levelMode:'ramp'}]){const r=M.simulate(input);for(const t of [0,25,35,80])for(const c of r.rows[Math.round(t/M.dt)].ch){const before=JSON.stringify(c),v=z(c);assert.equal(v,c.valid&&c.referenceOK&&Number.isFinite(c.aligned)&&Number.isFinite(c.b?.residual)&&c.b.residual>0?c.aligned/c.b.residual:null);assert.equal(JSON.stringify(c),before);}}
});
test('actual R18 diagnostic panel follows cursor and preserves temperature thresholds',()=>{
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='time'?'25':id==='calTarget'?'1':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,disabled:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 const buttons=[...html.matchAll(/<button data-preset="([^"]+)">/g)].map(x=>({dataset:{preset:x[1]}})),doc={getElementById:el,querySelectorAll:()=>buttons,body:{classList:{toggle(){}}}};
 new Function('SEN14R18','document','clearInterval',s)(M,doc,()=>{});
 assert.ok(html.includes('id="residualDiagnostic"'));assert.ok(el('residualDiagnostic').textContent.includes('Alarm eşiği: 3.00 °C'));
 buttons.find(b=>b.dataset.preset==='ref').onclick();assert.ok(el('residualDiagnostic').textContent.includes('z: —'));
 buttons.find(b=>b.dataset.preset==='drain').onclick();assert.ok(el('residualDiagnostic').textContent.includes('z: —'));
 buttons.find(b=>b.dataset.preset==='operator').onclick();assert.ok(!el('residualDiagnostic').textContent.includes('z: —'));
});
