'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r20-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r20.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r20.html'),'utf8');
const budget=new Function(s.slice(s.indexOf('function decisionBudget('),s.indexOf('function render(){'))+'return decisionBudget;')();
const p={threshold:3,confidenceK:2},d={residual:4,u:1,baseU:.5,bound:.5,bc:.5,bt:.05};
assert.equal(budget(null,p),null);assert.equal(budget({...d,bc:null},p),null);assert.equal(budget({...d,u:-1},p),null);assert.equal(budget(d,p).timingBound,1);assert.equal(budget(d,p).timingU,1/Math.sqrt(3));assert.equal(budget(d,p).lower,2);assert.equal(budget(d,p).upper,6);
const presets=[{}, {calibrated:false},{quantum:.5,anchorError:.15},{reorderEvery:2,extraDelay:3,lateness:.1},{reorderEvery:2,extraDelay:3,lateness:.1,policy:'retain'},{drift:12,quantum:.01,anchorError:0},{lossEvery:1}];
for(const input of presets){const r=M.simulate(input);for(const d of r.decisions){const b=budget(d,r.p);if(!Number.isFinite(d.residual)||!Number.isFinite(d.u)){assert.equal(b,null);continue;}assert.ok(b);assert.ok(Math.abs(Math.hypot(d.baseU,b.timingU)-d.u)<1e-9);assert.equal(d.flag,b.lower>r.p.threshold?'review':b.upper<=r.p.threshold?'within':'indeterminate');}}
const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:'',checked:false,innerHTML:'',textContent:''});return nodes.get(id)};const buttons=[...h.matchAll(/<button data-preset="([^"]+)">/g)].map(x=>({dataset:{preset:x[1]}}));new Function('SEN14R20','document','requestAnimationFrame','cancelAnimationFrame',s)(M,{getElementById:el,querySelectorAll:()=>buttons},()=>1,()=>{});
assert.ok(h.includes('id="confidenceDetail"'));assert.ok(el('budget').innerHTML.includes('Birleşik zaman hata sınırı'));assert.ok(el('confidenceDetail').textContent.includes('Eşik:'));
buttons.find(b=>b.dataset.preset==='loss').onclick();assert.ok(el('confidenceDetail').textContent.includes('hesaplanamaz'));
buttons.find(b=>b.dataset.preset==='normal').onclick();el('time').value='0';el('time').oninput();assert.ok(el('confidenceDetail').textContent.includes('hesaplanamaz'));
el('time').value='24';el('time').oninput();assert.ok(el('confidenceDetail').textContent.includes('Eşik:'));
