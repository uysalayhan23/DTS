'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r22-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r22.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r22.html'),'utf8');
const history=new Function(s.slice(s.indexOf('function calibrationHistory('),s.indexOf('function historyMarkup('))+'return calibrationHistory;')();
const cases=[{}, {anchorOutlier:true},{anchorLoss:2},{anchorLoss:1},{oldReply:true},{boundLimit:.05},{boundLimit:.25},{resetClock:false},{processDelay:1,jitter:0}];
let reject=0,epoch=0,expired=0;
for(const p of cases){const sim=M.simulate(p);for(const row of sim.rows){const hs=history(sim.events,row.t),expected=sim.events.filter(e=>e.t<=row.t+1e-8);assert.equal(hs.length,expected.length);for(let i=0;i<hs.length;i++){const e=hs[i],q=expected[i];assert.equal(e.version,q.version??null);assert.equal(e.reason,q.reason??null);assert.equal(e.bound,q.bound??null);assert.equal(e.received,q.received??null);assert.ok(e.time<=row.t+1e-8);}if(row.version&&!row.usable)expired++;}reject+=sim.events.filter(e=>e.kind==='rejected').length;epoch+=sim.events.filter(e=>e.kind==='epoch').length;}
assert.ok(reject>0&&epoch>0&&expired>0);
const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:'',checked:false,innerHTML:'',textContent:'',addEventListener(){}});return nodes.get(id)};const buttons=['normal','processing','outlier','loss','all','old','strict','expiry','collision','precise'].map(preset=>({dataset:{preset},classList:{toggle(){}}}));
new Function('SEN14R22','document','requestAnimationFrame','cancelAnimationFrame',s)(M,{getElementById:el,querySelectorAll:()=>buttons},()=>1,()=>{});
for(const b of buttons){b.onclick();for(const t of [0,20,40,60,80,0]){el('time').value=String(t);el('time').oninput();assert.ok(el('calibrationHistory').innerHTML.includes('<tr>'));}}
assert.ok(h.includes('id="calibrationHistory"'));