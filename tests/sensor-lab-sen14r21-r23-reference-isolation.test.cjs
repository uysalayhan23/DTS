'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),R21=require('../dist/sensor-lab-sen14r21-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js'),R23=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0,isolated=0,fused=0,recovered=0,ui=0;
const ok=(v,m)=>{assert.ok(v,m);checks++};
for(const input of [{},{period:.25,wait:.75},{period:1,wait:2.5},{refPeriod:.25,quantum:.001,wait:1.5}]){
 const p={...input,scenario:'ref-c-loss'},r=R23.simulate(p);ok(r.runs[0].p.referenceLoss===false&&r.runs[1].p.referenceLoss===false&&r.runs[2].p.referenceLoss===true);
 for(const d of r.decisions){const c=d.sources[2];ok(!d.qualityBlock);ok(!d.events.some(e=>e.id==='C'&&e.action==='quarantine'&&c.quality!=='eligible'));
 if(c.qualityBlock?.reason==='reference'){isolated++;ok(c.quality==='quality'&&c.value===null&&c.packetIds.length===0);ok(c.qualityBlock.t<=d.decision+1e-8);if(d.kind==='fused'){fused++;ok(JSON.stringify(d.ids)===JSON.stringify(['A','B']));ok(Number.isFinite(d.residual)&&Number.isFinite(d.u));}}
 if(d.target>=47&&d.kind==='fused'&&d.ids.includes('C'))recovered++;
 }}
ok(isolated>0&&fused>0&&recovered>0);
const nodeFixture=()=>{const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:id==='time'?'60':'',checked:false,textContent:'',innerHTML:'',addEventListener(k,fn){this['on'+k]=fn;},classList:{toggle(){}}});return nodes.get(id)};return el;};
for(const [n,M] of [[21,R21],[22,R22]]){
 const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r'+n+'.js'),'utf8'),el=nodeFixture(),buttons=['normal','low','high'].map(preset=>({dataset:{preset},classList:{toggle(){}}}));
 new Function('SEN14R'+n,'document','setInterval','clearInterval','requestAnimationFrame','cancelAnimationFrame',s)(M,{getElementById:el,querySelectorAll:()=>buttons},()=>1,()=>{},()=>1,()=>{});
 for(const [key,label] of [['low','Düşük akım alarmı'],['high','Yüksek akım alarmı']]){
 buttons.find(b=>b.dataset.preset===key).onclick();const msg=()=>n===21?el('decision').innerHTML:el('decision').textContent;ok(msg().includes(label)&&msg().includes('İlk engel'),'UI '+n+' '+key+' '+msg());el('time').value=0;el('time').oninput();ok(!msg().includes('İlk engel'));el('time').value=24;el('time').oninput();ok(msg().includes(label));ui+=3;
 }
 if(n===21){buttons[0].onclick();const r=M.simulate(),j=r.rows.findIndex((q,i)=>i>0&&q.last!==r.rows[i-1].last&&q.last&&q.last.decision>r.rows[i-1].t+.03);ok(j>0);const prior=r.rows[j-1],future=r.rows[j];el('time').value=prior.t+.03;el('time').oninput();ok(!el('decision').innerHTML.includes('Karar '+future.last.decision.toFixed(3)+' s'));if(prior.last)ok(el('decision').innerHTML.includes('Karar '+prior.last.decision.toFixed(3)+' s'));ui++;}
}
const el=nodeFixture(),buttons=['normal','ai-low','ai-high','ref-c-loss'].map(scenario=>({dataset:{scenario},setAttribute(){}})),s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8');
new Function('SEN14R23','document','requestAnimationFrame','cancelAnimationFrame',s)(R23,{getElementById:el,querySelectorAll:()=>buttons},()=>1,()=>{});
for(const [key,label] of [['ai-low','Düşük akım alarmı'],['ai-high','Yüksek akım alarmı']]){buttons.find(b=>b.dataset.scenario===key).onclick();ok(el('consensusReason').textContent.includes(label));ok(el('consensusReason').textContent.includes('0/3'));el('time').value=0;el('time').oninput();ok(!el('consensusReason').textContent.includes(label));ui+=3;}
buttons.find(b=>b.dataset.scenario==='ref-c-loss').onclick();ok(el('evidence').innerHTML.includes('Referans kaybı'));ok(el('consensusReason').textContent.includes('2/3'));ok(!el('consensusReason').textContent.includes('Ortak ölçüm kalitesi engeli'));el('time').value=0;el('time').oninput();ok(!el('evidence').innerHTML.includes('Referans kaybı'));ui+=4;
console.log(JSON.stringify({checks,isolated,fused,recovered,ui}));