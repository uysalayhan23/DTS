'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r19-model.js'),R18=require('../dist/sensor-lab-sen14r18-model.js');
let assertions=0,invalid=0,waiting=0,matched=0;
const ok=v=>{assert.ok(v);assertions++};
for(const fault of ['open','low','high'])for(const mode of ['simulate','simulateMulti'])for(const period of [1,4]){
 const p={telemetryFault:fault,period,phase:.35,wait:1.13,latency:.05,refPeriod:.25,decisionQualityGuard:true,liveQualityGuard:true,volumeAssessment:true,level0:120,level1:120,levelMode:'fixed'};
 const r=M[mode](p),src=R18.simulate(mode==='simulate'?{...r.p,events:[]}:r.p);
 for(const [i,c] of (mode==='simulate'?[r]:r.channels).entries()){
 const ch=mode==='simulate'?r.p.channel:i;
 for(const d of c.decisions){
 const begin=Math.round(d.stamp/M.dt),end=Math.floor((d.decision+1e-8)/M.dt),epoch=src.rows[begin].ch[ch].calAt;
 let expected=null;for(let k=begin;k<=end&&k<src.rows.length;k++){const a=src.rows[k].ch[ch],reason=!a.wet?'dry':!a.valid?'ai':a.excluded?'excluded':!a.referenceOK?'reference':a.calAt!==epoch?'calibration':null;if(reason){expected={reason,t:src.rows[k].t,...(reason==='ai'&&a.liveQualityBlock?{liveQualityBlock:a.liveQualityBlock,liveQuality:a.live.quality}:{})};break;}}
 if(expected){ok(d.kind==='quality'&&JSON.stringify(d.qualityBlock)===JSON.stringify(expected));ok(d.value===null&&d.u===null&&d.residual===null&&d.ids.length===0);ok(d.qualityBlock.t<=d.decision+1e-8);if(expected.liveQualityBlock==='live-invalid')invalid++;if(expected.liveQualityBlock==='await-fresh')waiting++;}
 else{ok(d.kind!=='quality');if(d.value!==null){matched++;for(const id of d.ids){const q=c.received.find(q=>q.id===id);ok(q.arrival<=d.decision+1e-8&&q.stamp<=d.decision+1e-8);}}}
 }
 }
}
ok(invalid>0&&matched>0);
console.log(JSON.stringify({assertions,invalid,waiting,matched}));