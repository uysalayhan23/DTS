'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r18-model.js');
let assertions=0,invalid=0,waiting=0;
const ok=v=>{assert.ok(v);assertions++};
for(const fault of ['low','high'])for(const channel of [0,1,2])for(const liveQualityGuard of [false,true]){
 const input={channel,period:4,phase:1,telemetryFault:fault,liveQualityGuard,levelMode:'fixed',level0:120,level1:120,refTau:0,offset:0,gainError:0,drift:0,events:[{t:10,i:channel,action:'calibrate'},{t:25,i:channel,action:'calibrate'},{t:55,i:channel,action:'calibrate'}]};
 const r=M.simulate(input),normal=M.simulate({...input,telemetryFault:'none',events:[input.events[0],input.events[2]]});
 ok(JSON.stringify(r.log.filter(e=>e.action==='calibrate').map(e=>e.accepted))==='[true,false,true]');
 for(let k=0;k<r.rows.length;k++){const row=r.rows[k],c=row.ch[channel],n=normal.rows[k];
 for(let i=0;i<3;i++)if(i!==channel)ok(JSON.stringify(row.ch[i])===JSON.stringify(n.ch[i]));
 if(row.t<20){ok(JSON.stringify(c)===JSON.stringify(n.ch[channel]));continue}
 if(row.t<45){
  ok(c.live.current===(fault==='low'?3.5:21.5));ok(c.live.value===null);ok(c.live.quality===(fault==='low'?'Düşük akım alarmı':'Yüksek akım alarmı'));invalid++;
  if(liveQualityGuard||c.stamp>=20){ok(!c.valid&&c.aligned===null&&c.b===null&&row.alpha[channel]===0&&row.full===null);}
 }else if(c.stamp<45){ok(!c.valid);waiting++;}
 }
}
ok(invalid===6000);ok(waiting>0);
for(const fault of ['low','high']){
 const r=M.simulate({telemetryFault:fault,liveQualityGuard:true,supply:12,burden:750,cable:250});
 for(const row of r.rows.filter(x=>x.t>=20&&x.t<45)){const c=row.ch[1];ok(c.live.current===null&&c.live.quality==='Uyum gerilimi belirsiz'&&!c.valid);}
}
console.log(JSON.stringify({assertions,invalid,waiting}));
