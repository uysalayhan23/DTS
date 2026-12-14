'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r19-model.js');
const p={...M.defaults,window:2,maxSlope:10},q=(id,stamp,arrival,value)=>({id,stamp,arrival,value,drop:false});
const left=q(1,1,1.1,10),right=q(2,3,3.1,20),exact=q(3,2,2.1,15),strict={...p,requireBracket:true};
assert.equal(M.match([left],2,2.5,p).kind,'past');
assert.deepEqual(M.match([left,right],2,2.5,strict),{kind:'bracket',value:null,ids:[1],bound:null});
assert.equal(M.match([left,right],2,3.2,strict).kind,'linear');
assert.equal(M.match([left,right],2,3.2,strict).value,15);
assert.equal(M.match([left,exact],2,2.1,strict).kind,'exact');
assert.equal(M.match([right],2,3.2,strict).kind,'missing');
assert.equal(M.match([left,q(2,3,3.1,100)],2,3.2,strict).kind,'slope');
assert.throws(()=>M.simulate({requireBracket:'true'}));assert.throws(()=>M.simulateMulti({requireBracket:1}));
const inputs=[{},{latency:3,wait:.5},{lossEvery:2},{reorderEvery:3,extraDelay:2,duplicateEvery:2},{referenceLoss:true},{telemetryFault:'open'},{period:.25,refPeriod:.25,phase:0,drift:8}];
let converted=0,retained=0;
for(const input of inputs)for(const method of ['simulate','simulateMulti']){
 const a=M[method](input),b=M[method]({...input,requireBracket:true});
 const aa=method==='simulate'?[a]:a.channels,bb=method==='simulate'?[b]:b.channels;
 for(let c=0;c<aa.length;c++){const x=aa[c].decisions,y=bb[c].decisions;assert.equal(x.length,y.length);
 for(let i=0;i<x.length;i++){const d=x[i],e=y[i];assert.equal(d.stamp,e.stamp);assert.equal(d.decision,e.decision);assert.deepEqual(d.ids,e.ids);
 if(d.kind==='past'){converted++;assert.equal(e.kind,'bracket');assert.equal(e.value,null);assert.equal(e.residual,null);assert.equal(e.u,null);assert.equal(e.bound,null);}
 else{retained++;assert.deepEqual(d,e);}
 for(const id of e.ids){const packet=bb[c].received.find(q=>q.id===id);assert.ok(packet&&packet.arrival<=e.decision+1e-8&&packet.stamp<=e.decision+1e-8);}
 }
 }
}
assert.ok(converted>0);assert.ok(retained>0);
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8'),h=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');
const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{_value:id==='duplicateEvery'?'7':id==='clockBound'?'.02':'',get value(){return this._value},set value(v){this._value=String(v)},checked:false,hidden:false,textContent:'',innerHTML:'',listeners:{},addEventListener(n,f){this.listeners[n]=f;}});return nodes.get(id)};
const buttons=[...h.matchAll(/<button data-preset="([^"]+)">/g)].map(x=>({dataset:{preset:x[1]}})),doc={getElementById:el,querySelectorAll:()=>buttons};let singles=[],multis=[];
new Function('SEN14R19','document','requestAnimationFrame','cancelAnimationFrame',s)({...M,simulate:p=>{singles.push({...p});return M.simulate(p)},simulateMulti:p=>{multis.push({...p});return M.simulateMulti(p)}},doc,()=>1,()=>{});
assert.ok(h.includes('id="requireBracket"'));assert.equal(singles.at(-1).requireBracket,undefined);
el('multiEnabled').checked=true;el('multiEnabled').listeners.change();el('requireBracket').checked=true;el('requireBracket').listeners.change();assert.equal(singles.at(-1).requireBracket,true);assert.equal(multis.at(-1).requireBracket,true);
buttons.find(b=>b.dataset.preset==='loss').onclick();assert.equal(singles.at(-1).requireBracket,true);
el('requireBracket').checked=false;el('requireBracket').listeners.change();assert.equal(singles.at(-1).requireBracket,undefined);assert.equal(multis.at(-1).requireBracket,undefined);
console.log('R19 strict historical bracket PASS');
