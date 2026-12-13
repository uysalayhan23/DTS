'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const {operatorFeedback,qualitySummary}=new Function('fmt',s.slice(s.indexOf('function operatorFeedback('),s.indexOf('function render(){'))+';return {operatorFeedback,qualitySummary};')((x,n=2)=>Number.isFinite(x)?x.toFixed(n):'—');
test('operator outcome ignores automatic events and future outcomes',()=>{
 const log=[{t:5,i:0,action:'calibrate',accepted:true},{t:6,i:1,action:'alarm'},{t:7,i:1,action:'accept',accepted:false}];
 assert.ok(operatorFeedback(log,4).includes('işlemi yok'));assert.equal(operatorFeedback(log,6),'5.00 s · P1 · Kalibrasyon · ONAY');assert.equal(operatorFeedback(log,7),'7.00 s · P2 · Yeniden kabul · RED');
 assert.ok(qualitySummary({quality:'Referans yok',alarm:false,excluded:false}).includes('Referans yok · Alarm yok'));
});
test('actual R18 model log and rendered UI preserve channel, time and quality',()=>{
 const r=M.simulate({channel:1,referenceLoss:true,telemetryFault:'open',events:[{t:5,i:0,action:'calibrate'},{t:25,i:1,action:'calibrate'},{t:26,i:1,action:'accept'}]});
 assert.ok(operatorFeedback(r.log,5).includes('P1 · Kalibrasyon · ONAY'));
 assert.ok(operatorFeedback(r.log,25).includes('P2 · Kalibrasyon · RED'));
 assert.ok(operatorFeedback(r.log,26).includes('P2 · Yeniden kabul · RED'));
 assert.ok(html.includes('id="actionFeedback"'));
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='time'?'25':id==='calTarget'?'0':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,disabled:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 const doc={getElementById:el,querySelectorAll:()=>[],body:{classList:{toggle(){}}}};
 new Function('SEN14R18','document','clearInterval',s)(M,doc,()=>{});
 el('time').value=5;el('calibrateChannel').onclick();assert.ok(el('actionFeedback').textContent.includes('P1 · Kalibrasyon · ONAY'));
 el('time').value=0;el('time').listeners.input();assert.ok(el('actionFeedback').textContent.includes('işlemi yok'));
 el('referenceLoss').checked=true;el('referenceLoss').listeners.change();el('time').value=35;el('time').listeners.input();assert.ok(el('metrics').innerHTML.includes('Referans yok'));
 assert.ok(el('channels').innerHTML.includes('class="warn">Referans yok'));
 el('clear').onclick();assert.ok(el('actionFeedback').textContent.includes('işlemi yok'));
});
