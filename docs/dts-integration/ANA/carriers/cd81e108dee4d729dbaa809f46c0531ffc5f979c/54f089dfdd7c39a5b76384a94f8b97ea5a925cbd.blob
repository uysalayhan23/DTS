'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R22=require('../dist/sensor-lab-sen14r22-model.js');
let checks=0;const ok=(v,msg)=>{assert.ok(v,msg);checks++},eq=(a,b,msg)=>ok(JSON.stringify(a)===JSON.stringify(b),msg),original=R22.simulate;
function mutate(cfg,source,fn){let n=0;try{R22.simulate=p=>{const r=original(p);return n++===source?fn(r):r;};return M.simulate(cfg);}finally{R22.simulate=original;}}
for(const auditUncertainty of [false,true]){
 const cfg={scenario:'normal',auditUncertainty,auditMatch:true,auditPacketContext:true},base=M.simulate(cfg),i=base.decisions.findIndex(d=>d.kind==='fused'&&d.ids.length===3&&Number.isFinite(d.plcU));ok(i>0);const d=base.decisions[i];
 for(const source of [0,1,2]){
  for(const reverse of [false,true])for(const time of [NaN,Infinity,-1]){
   const r=mutate(cfg,source,x=>({...x,decisions:x.decisions.flatMap((q,k)=>k===i?(reverse?[{...q,decision:time},q]:[q,{...q,decision:time}]):[q])}));const y=r.decisions.find(q=>q.target===d.target);
   ok(r.decisions.length===base.decisions.length);eq(y.ids,['A','B','C'].filter((_,j)=>j!==source),'malformed duplicate excluded');ok(y.sources[source].quality==='missing');ok(y.plc===d.plc&&Number.isFinite(y.plcU));
  }
  const reordered=mutate(cfg,source,x=>({...x,decisions:[...x.decisions].reverse()}));eq(reordered.decisions,base.decisions,'input order normalization');
  const inverted=mutate(cfg,source,x=>({...x,decisions:x.decisions.map((q,k)=>k===i?{...q,decision:x.decisions[i+1].decision+0.5}:q)}));ok(inverted.decisions.every((q,k,a)=>k===0||q.target>a[k-1].target&&q.decision>=a[k-1].decision),'chronology');
  const following=inverted.decisions.find(q=>q.target===base.decisions[i+1].target);
  if(source===0)ok(!following,'noncausal anchor not advanced');else ok(following&&following.sources[source].quality==='missing','noncausal source excluded');
  const q=base.runs[source].decisions[i],id=q.ids[0],packet=base.runs[source].packets.find(v=>v.id===id);ok(!!packet);
  for(const reverse of [false,true]){
   const dup=mutate(cfg,source,x=>({...x,packets:reverse?[{...packet,value:packet.value+1},...x.packets]:[...x.packets,{...packet,value:packet.value+1}]}));const y=dup.decisions.find(v=>v.target===d.target);eq(y.ids,['A','B','C'].filter((_,j)=>j!==source),'duplicate packet provenance');ok(y.sources[source].quality==='invalid-evidence');ok(y.plc===d.plc&&Number.isFinite(y.plcU));
   const future=mutate(cfg,source,x=>({...x,packets:reverse?[{...packet,arrival:q.decision+1,value:packet.value+1},...x.packets]:[...x.packets,{...packet,arrival:q.decision+1,value:packet.value+1}]}));eq(future.decisions.filter(v=>v.decision<q.decision+1),base.decisions.filter(v=>v.decision<q.decision+1),'future duplicate cannot alter past');
  }
 }
}
console.log(JSON.stringify({checks}));
