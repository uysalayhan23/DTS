'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const M=require('../dist/sensor-lab-sen14r19-model.js');
const source=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');
const start=source.indexOf('function multiObservationLog('),end=source.indexOf('function renderMulti(){',start);
const log=new Function(source.slice(start,end)+';return multiObservationLog;')();
test('historical selected-channel observation log uses only actual arrived events and completed rejected decisions',()=>{
 const r=M.simulateMulti({latency:.13,wait:.17,reorderEvery:3,extraDelay:1.31,lossEvery:5,duplicateEvery:2});
 for(const c of r.channels){
  const original=JSON.stringify({log:c.log,decisions:c.decisions});
  const times=[0,1.5,8,24,80];
  for(const t of times){
   const rows=log(c,t);
   assert.ok(rows.length<=30);
   assert.ok(rows.every((x,i)=>x.ch===c.ch&&x.t<=t+1e-8&&(i===0||rows[i-1].t>=x.t)));
   const expected=[...c.log.filter(x=>x.t<=t+1e-8).map(x=>[x.t,x.kind,x.seq]),...c.decisions.filter(x=>x.decision<=t+1e-8&&x.value===null).map(x=>[x.decision,'rejected',null])].sort((a,b)=>b[0]-a[0]).slice(0,30);
   assert.deepEqual(rows.map(x=>[x.t,x.kind,x.seq]),expected);
  }
  assert.ok(log(c,80).length===30);
  assert.equal(JSON.stringify({log:c.log,decisions:c.decisions}),original);
 }
});
test('actual R19 UI enables journal, switches channel, rewinds and clears stale rows',()=>{
 assert.ok(html.includes('id="multiEvents"')&&html.includes('id="multiEventTitle"'));
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='duplicateEvery'?'2':id==='clockBound'?'.02':'',get value(){return this._value},set value(x){this._value=String(x)},checked:false,hidden:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
 const document={getElementById:el,querySelectorAll:()=>[]};
 new Function('SEN14R19','document','cancelAnimationFrame',source)(M,document,()=>{});
 assert.ok(el('multiResults').hidden&&el('multiEvents').innerHTML==='');
 el('multiEnabled').checked=true;el('multiEnabled').listeners.change();
 el('time').value=80;el('time').oninput();
 assert.ok(el('multiEvents').innerHTML.includes('<td>P2</td>'));
 assert.ok(!el('multiEvents').innerHTML.includes('<td>P1</td>'));
 el('channel').value='0';el('channel').oninput();
 assert.ok(el('multiEventTitle').textContent.startsWith('P1'));
 assert.ok(el('multiEvents').innerHTML.includes('<td>P1</td>')&&!el('multiEvents').innerHTML.includes('<td>P2</td>'));
 el('time').value=0;el('time').oninput();
 assert.ok(el('multiEvents').innerHTML.includes('Bu imlece kadar kayıt yok.'));
 el('multiEnabled').checked=false;el('multiEnabled').listeners.change();
 assert.ok(el('multiResults').hidden&&el('multiEvents').innerHTML==='');
});
