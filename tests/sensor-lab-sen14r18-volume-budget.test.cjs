'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
const budget=new Function(s.slice(s.indexOf('function volumeBudget('),s.indexOf('function render(){'))+';return volumeBudget;')();
test('actual R18 weighted volume variance reconstructs current total without reference or timing',()=>{
 for(const p of [{},{trim:true,referenceLoss:true},{level0:120,level1:25,levelMode:'ramp'},{level0:0,level1:0,levelMode:'fixed'},{drift:8,trim:true,refTau:0,events:[{t:25,i:1,action:'exclude'}]}]){
 const r=M.simulate(p);
 for(const t of [0,20,25,35,58,80]){const row=r.rows[Math.round(t/M.dt)],before=JSON.stringify(row),b=budget(row);
 if(row.u===null){assert.equal(b.length,0);continue;}
 assert.equal(b.length,4);assert.ok(Math.abs(b.reduce((a,e)=>a+e.pct,0)-100)<1e-8);assert.ok(Math.abs(Math.hypot(...b.map(e=>e.u))-row.u)<1e-10);assert.ok(b.every(e=>e.u>=0&&e.pct>=0));assert.equal(JSON.stringify(row),before);
 }}
});
test('actual R18 UI renders variance shares and clears unavailable estimate',()=>{
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='time'?'25':id==='calTarget'?'1':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,disabled:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 const buttons=[...html.matchAll(/<button data-preset="([^"]+)">/g)].map(x=>({dataset:{preset:x[1]}})),doc={getElementById:el,querySelectorAll:()=>buttons,body:{classList:{toggle(){}}}};
 new Function('SEN14R18','document','clearInterval',s)(M,doc,()=>{});
 assert.ok(html.includes('id="volumeBudget"'));assert.equal((el('volumeBudget').innerHTML.match(/<progress/g)||[]).length,4);
 buttons.find(b=>b.dataset.preset==='drain').onclick();assert.ok(el('volumeBudget').innerHTML.includes('Ortak'));assert.ok(el('metrics').innerHTML.includes('Engellendi'));
 const zero={...M,simulate:p=>M.simulate({...p,level0:0,level1:0,levelMode:'fixed'})};new Function('SEN14R18','document','clearInterval',s)(zero,doc,()=>{});
 assert.ok(el('volumeBudget').innerHTML.includes('Tahmin yok'));assert.ok(!el('volumeBudget').innerHTML.includes('<progress'));
});
