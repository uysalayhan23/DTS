'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js'),R18=require('../dist/sensor-lab-sen14r18-model.js'),fs=require('node:fs'),path=require('node:path');
let blocked=0,newBlocks=0,unchanged=0,preDeadline=0;
const cases=[{period:.25,phase:0,refPeriod:.25,wait:1,latency:0},{period:.25,phase:0,refPeriod:.25,wait:1.13,latency:0,telemetryFault:'open'},{period:.25,phase:0,refPeriod:.25,wait:1,latency:0,referenceLoss:true},{period:.25,phase:0,refPeriod:.25,wait:1,latency:0,events:[{t:20,i:1,action:'calibrate'}]},{period:1,wait:2,telemetryFault:'stale'},{level0:120,level1:25,levelMode:'ramp',period:.25,phase:0,wait:.75},{lossEvery:2,requireBracket:true}];
for(const input of cases)for(const mode of ['simulate','simulateMulti']){
 const old=M[mode](input),now=M[mode]({...input,decisionQualityGuard:true}),src=R18.simulate(mode==='simulate'?{...now.p,events:[]}:now.p);
 const before=mode==='simulate'?[old]:old.channels,after=mode==='simulate'?[now]:now.channels;
 for(let i=0;i<after.length;i++){const ch=mode==='simulate'?now.p.channel:i;assert.equal(after[i].decisions.length,before[i].decisions.length);
 for(let n=0;n<after[i].decisions.length;n++){const d=after[i].decisions[n],o=before[i].decisions[n],start=Math.round(d.stamp/M.dt),end=Math.floor((d.decision+1e-8)/M.dt),epoch=src.rows[start].ch[ch].calAt;
 let expected=null;for(let k=start;k<=end&&k<src.rows.length;k++){const c=src.rows[k].ch[ch];let reason=!c.wet?'dry':!c.valid?'ai':c.excluded?'excluded':!c.referenceOK?'reference':c.calAt!==epoch?'calibration':null;if(reason){expected={reason,t:src.rows[k].t};break;}}
 assert.equal(d.stamp,o.stamp);assert.equal(d.decision,o.decision);
 if(expected){blocked++;assert.equal(d.kind,'quality');assert.deepEqual(d.qualityBlock,expected);assert.equal(d.value,null);assert.equal(d.residual,null);assert.equal(d.u,null);assert.deepEqual(d.ids,[]);assert.ok(d.qualityBlock.t<=d.decision+1e-8);if(o.value!==null)newBlocks++;if(d.qualityBlock.t<d.decision-1e-8)preDeadline++;}
 else{unchanged++;assert.deepEqual(d,o);}
 }
 }
}
assert.ok(blocked>0&&newBlocks>0&&unchanged>0&&preDeadline>0);assert.throws(()=>M.simulate({decisionQualityGuard:'yes'}));assert.throws(()=>M.simulateMulti({decisionQualityGuard:1}));
const js=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r19.html'),'utf8');assert.ok(html.includes('id="decisionQualityGuard" checked'));const f=new Function('fmt',js.slice(js.indexOf('function qualityBlockText('),js.indexOf('function channelDecisionStatus('))+'return qualityBlockText;')(v=>v.toFixed(3));assert.ok(f({qualityBlock:{reason:'ai',t:20}}).includes('AI geçersiz @ 20.000 s'));assert.equal(f(null),'');console.log('R19 quality guard PASS',blocked,newBlocks,unchanged,preDeadline);
