'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
test('historical operator and reference presets exercise actual current model and cursor',()=>{
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='time'?'25':id==='calTarget'?'1':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,disabled:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 const buttons=[...html.matchAll(/<button data-preset="([^"]+)">/g)].map(x=>({dataset:{preset:x[1]}})),b=id=>buttons.find(x=>x.dataset.preset===id),doc={getElementById:el,querySelectorAll:()=>buttons,body:{classList:{toggle(){}}}};
 const runs=[],model={...M,simulate(p){const r=M.simulate(p);runs.push(r);return r;}};
 new Function('SEN14R18','document','clearInterval',s)(model,doc,()=>{});
 b('operator').onclick();assert.equal(el('time').value,'58');const r=runs.at(-1);
 assert.deepEqual(r.log.filter(e=>typeof e.accepted==='boolean').map(e=>[e.t,e.i,e.action,e.accepted]),[[10,1,'calibrate',true],[25,1,'exclude',true],[30,1,'accept',false],[58,1,'accept',true]]);
 assert.ok(r.rows[500].ch[1].excluded);assert.ok(!r.rows[1160].ch[1].excluded);
 assert.ok(el('actionFeedback').textContent.includes('58.00 s · P2 · Yeniden kabul · ONAY'));
 el('time').value=30;el('time').listeners.input();assert.ok(el('actionFeedback').textContent.includes('30.00 s · P2 · Yeniden kabul · RED'));
 el('time').value=9;el('time').listeners.input();assert.ok(el('actionFeedback').textContent.includes('işlemi yok'));
 b('ref').onclick();assert.equal(el('time').value,'35');const q=runs.at(-1).rows[700].ch[1];assert.ok(q.valid&&!q.referenceOK&&q.aligned===null);assert.ok(el('metrics').innerHTML.includes('Referans yok'));
 b('normal').onclick();assert.equal(runs.at(-1).p.events.length,0);assert.equal(runs.at(-1).p.referenceLoss,false);
 b('operator').onclick();assert.equal(runs.at(-1).p.events.length,4);
});
