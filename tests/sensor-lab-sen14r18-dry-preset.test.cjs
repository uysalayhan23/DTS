'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r18-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r18.html'),'utf8');
test('dry channel historical preset preserves physical validity and distinguishes coverage from full estimate',()=>{
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='time'?'25':id==='calTarget'?'1':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,disabled:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 const buttons=[...html.matchAll(/<button data-preset="([^"]+)">/g)].map(x=>({dataset:{preset:x[1]}})),b=id=>buttons.find(x=>x.dataset.preset===id),doc={getElementById:el,querySelectorAll:()=>buttons,body:{classList:{toggle(){}}}};
 const runs=[],model={...M,simulate(p){const r=M.simulate(p);runs.push(r);return r;}};
 new Function('SEN14R18','document','clearInterval',s)(model,doc,()=>{});
 b('drain').onclick();assert.equal(el('time').value,'80');const r=runs.at(-1),last=r.rows.at(-1);
 assert.equal(last.depth,25);assert.equal(r.rows[0].depth,120);assert.equal(last.coverage,1);assert.equal(last.full,null);assert.ok(Number.isFinite(last.value)&&Number.isFinite(last.u));
 assert.ok(last.ch[0].wet&&last.ch[0].valid);for(const c of last.ch.slice(1)){assert.equal(c.wet,false);assert.equal(c.valid,false);assert.equal(c.aligned,null);assert.equal(c.b,null);}
 assert.ok(el('metrics').innerHTML.includes('Engellendi'));assert.ok(el('metrics').innerHTML.includes('Kullanılan bölge tahmini'));assert.ok(el('metrics').innerHTML.includes('100.0%'));assert.ok(el('channels').innerHTML.includes('Kuru'));
 el('time').value=20;el('time').listeners.input();assert.ok(r.rows[400].ch[1].wet&&!r.rows[400].ch[2].wet);
 b('normal').onclick();assert.equal(runs.at(-1).p.levelMode,M.defaults.levelMode);assert.equal(runs.at(-1).p.events.length,0);
});
