'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r18-model.js');
let assertions=0,changed=0,waiting=0,invalid=0;
const ok=v=>{assert.ok(v);assertions++};
for(const channel of [0,1,2])for(const period of [1,4])for(const phase of [.35, .95, 2.15]){
 const input={channel,period,phase,telemetryFault:'open',levelMode:'fixed',level0:120,level1:120,refTau:0,drift:0};
 const old=M.simulate(input),on=M.simulate({...input,liveQualityGuard:true});
 let faultSeen=false,firstFresh=false;
 for(let k=0;k<on.rows.length;k++){
  const r=on.rows[k],c=r.ch[channel],previous=old.rows[k].ch[channel];
  ok(r.t===old.rows[k].t);
  for(let i=0;i<3;i++)if(i!==channel){const {liveQualityBlock,...rest}=r.ch[i];ok(JSON.stringify(rest)===JSON.stringify(old.rows[k].ch[i]));}
  if(c.live.value===null||c.live.quality!=='Geçerli'){faultSeen=true;firstFresh=false;ok(c.liveQualityBlock==='live-invalid');invalid++;}
  else if(faultSeen&&!firstFresh){if(c.stamp===r.t)firstFresh=true;else{ok(c.liveQualityBlock==='await-fresh');waiting++;}}
  if(c.liveQualityBlock){ok(!c.valid&&c.aligned===null&&c.naive===null&&c.b===null&&!c.ready);ok(r.alpha[channel]===0&&r.full===null);if(previous.valid)changed++;}
  else if(!faultSeen)ok(c.valid===previous.valid);
 }
}
ok(invalid>0);ok(waiting>0);ok(changed>0);
assert.throws(()=>M.simulate({liveQualityGuard:'true'}),RangeError);assertions++;
console.log(JSON.stringify({assertions,changed,waiting,invalid}));
