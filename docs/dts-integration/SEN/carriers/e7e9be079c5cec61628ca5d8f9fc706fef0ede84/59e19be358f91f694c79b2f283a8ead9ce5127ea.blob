'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.html'),'utf8');
const status=new Function(s.slice(s.indexOf('function consensusStatus('),s.indexOf('function render(){'))+'return consensusStatus;')();
const row=(id,value,b=.2,quality='eligible')=>({id,value,lo:value-b,hi:value+b,quality,epoch:0,version:1,packetIds:[1]});
const step=rows=>M.step(rows,M.initial(),.6,100,1,M.defaults).record;
assert.equal(status(null).title,'Karar bekleniyor');
assert.equal(status(step([row('A',0,1),row('B',1,1),row('C',2.5,1)])).title,'Belirsiz çoğunluk');
assert.equal(status(step([row('A',100),row('B',100),row('C',103)])).title,'A + B');
assert.ok(status(step([row('A',0),row('B',2),row('C',4)])).reason.includes('aralıkları'));
assert.ok(status(step([row('A',0),row('B',2,.2,'missing'),row('C',4,.2,'missing')])).reason.includes('İki uygun kaynak yok'));
const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?'60':'',innerHTML:'',textContent:''});return nodes.get(id)};
const buttons=['normal','outlier','split','loss','late','coarse','common','reset','drift'].map(scenario=>({dataset:{scenario},setAttribute(){}}));
new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',s)(M,{getElementById:el,querySelectorAll:()=>buttons},()=>1,()=>{});
for(const b of buttons){b.onclick();const sim=M.simulate({scenario:b.dataset.scenario});for(const t of [0,20,60,80,0]){el('time').value=String(t);el('time').oninput();const d=sim.decisions.filter(q=>q.decision<=t+1e-8).at(-1),x=status(d);assert.ok(el('scene').innerHTML.includes(x.title));assert.ok(el('consensusReason').textContent.includes(x.reason));assert.ok(el('consensusReason').textContent.includes(x.available+'/3'));}}
assert.ok(h.includes('id="consensusReason"'));
