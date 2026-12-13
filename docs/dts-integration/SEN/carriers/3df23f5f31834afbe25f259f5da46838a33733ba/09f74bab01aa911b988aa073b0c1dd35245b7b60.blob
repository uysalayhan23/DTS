'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.html'),'utf8');
const evidence=new Function(s.slice(s.indexOf('function sourceDecisionEvidence('),s.indexOf('function render(){'))+'return sourceDecisionEvidence;')();
let transitions=0;
for(const scenario of ['normal','outlier','split','loss','late','coarse','common','reset','drift']){
 const sim=M.simulate({scenario});for(let i=0;i<sim.decisions.length;i++){const d=sim.decisions[i],next=sim.decisions[i+1];for(const r of d.sources){const e=evidence(d,r),ns=d.nextState.find(x=>x.id===r.id),event=d.events.find(x=>x.id===r.id);assert.equal(e.bad,ns.bad);assert.equal(e.good,ns.good);if(r.quarantined)assert.equal(e.role,'Karantinada');else if(r.quality!=='eligible')assert.equal(e.role,'Kalite nedeniyle dışarıda');else if(d.ids.includes(r.id))assert.equal(e.role,'Birleşime katıldı');else assert.equal(e.role,d.kind==='fused'?'Birleşime katılmadı':'Geçerli ortak grup yok');if(event){transitions++;assert.equal(e.transition,event.action==='quarantine'?'Sonraki kararda karantina':'Sonraki kararda geri kabul');if(next)assert.equal(next.sources.find(x=>x.id===r.id).quarantined,event.action==='quarantine');}else assert.equal(e.transition,'—');}}
}
assert.ok(transitions>0);assert.ok(h.includes('Sonraki durum geçişi')&&s.includes('indeterminate:'));
