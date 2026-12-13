'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r19-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8');
const alarm=new Function(s.slice(s.indexOf('function historicalAlarm('),s.indexOf('function multiObservationLog('))+';return historicalAlarm;')();
const d=(stamp,residual,kind='exact')=>({stamp,decision:stamp+1,ch:1,residual,kind});
test('historical alarm requires contiguous finalized two-sided high observations and latches',()=>{
 const seq=[d(0,4),d(.25,4),d(.5,4),d(.75,0),d(1,null,'missing')],snap=JSON.stringify(seq);
 assert.equal(alarm(seq,1.49,3,.5),null);assert.equal(alarm(seq,1.5,3,.5).t,1.5);assert.equal(alarm(seq,5,3,.5).t,1.5);assert.equal(JSON.stringify(seq),snap);
 for(const bad of [d(.25,null,'missing'),d(.25,5,'past'),d(.25,2)])assert.equal(alarm([d(0,4),bad,d(.5,4)],5,3,.5),null);
 assert.equal(alarm([d(0,4),d(.5,4),d(.75,4)],5,3,.5),null);
 assert.equal(alarm([d(0,-3),d(.25,-3,'linear'),d(.5,-3)],5,3,.5).stamp,.5);
});
test('actual model historical alarm is causal and selected-channel display is read only',()=>{
 const r=M.simulateMulti({channel:1,period:.25,refPeriod:.25,latency:.25,wait:1.5,drift:15}),c=r.channels[1],a=alarm(c.decisions,80,r.p.threshold,r.p.delay);
 assert.ok(a);assert.equal(alarm(c.decisions,a.t-.001,r.p.threshold,r.p.delay),null);assert.deepEqual(alarm(c.decisions,a.t,r.p.threshold,r.p.delay),a);assert.equal(a.ch,1);
 const n=M.simulateMulti();assert.equal(alarm(n.channels[1].decisions,80,n.p.threshold,n.p.delay),null);
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='duplicateEvery'?'7':id==='clockBound'?'.02':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,hidden:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 new Function('SEN14R19','document','cancelAnimationFrame',s)(M,{getElementById:el,querySelectorAll:()=>[]},()=>{});
 el('multiEnabled').checked=true;el('multiEnabled').listeners.change();
 for(const [k,v] of Object.entries({channel:1,period:.25,refPeriod:.25,latency:.25,wait:1.5,drift:15})){el(k).value=v;el(k).oninput();}
 el('time').value=80;el('time').oninput();assert.ok(el('multiAlarm').textContent.includes('Kilitli'));
 el('time').value=0;el('time').oninput();assert.ok(el('multiAlarm').textContent.includes('Henüz oluşmadı'));
 el('multiEnabled').checked=false;el('multiEnabled').listeners.change();assert.equal(el('multiAlarm').textContent,'');
});
