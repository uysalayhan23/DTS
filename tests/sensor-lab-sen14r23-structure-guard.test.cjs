'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults,auditMajority:true,auditReferenceBudget:true};
const rows=()=>['A','B','C'].map(id=>({id,lo:99,hi:101,quality:'eligible',epoch:0,version:1,packetIds:[1]}));
const s=M.initial();s[2].quarantine=true;s[2].good=2;s[2].last='0:1:1';const before=JSON.stringify(s);
const step=(r,state=s,params=p)=>M.step(r,state,.5,100,1,params);
const reject=(x,reason)=>{ok(x.record.kind==='invalid-evidence',reason);ok(x.record.reason===reason);ok(x.record.flag==='unavailable');ok(x.record.events.length===0);ok(x.record.ids.length===0);ok(['value','lo','hi','total','u','residual'].every(k=>x.record[k]===null));ok(x.record.majorityProof?.status==='invalid'||reason==='parameters');ok(Object.isFrozen(x.record.nextState));};
for(const r of [null,{},Array(3),rows().slice(0,2),[rows()[0],rows()[0],rows()[2]],...['D',null].map(id=>[{...rows()[0],id},...rows().slice(1)]),...[null,{},[],Array(1),[1,1],[0],[1.5],[1,2,3]].map(packetIds=>[{...rows()[0],packetIds},...rows().slice(1)]),[{...rows()[0],epoch:-1},...rows().slice(1)],[{...rows()[0],version:0},...rows().slice(1)]]){const x=step(r);reject(x,'sources');ok(x.state[2].quarantine);ok(x.state.every(v=>v.bad===0&&v.good===0));ok(JSON.stringify(s)===before);}
for(const state of [null,{},Array(3),s.slice(0,2),[s[0],s[0],s[2]],[{...s[0],bad:-1},...s.slice(1)],[{...s[0],quarantine:'false'},...s.slice(1)],[{...s[0],good:1},...s.slice(1)],[{...s[0],last:1},...s.slice(1)]]){const x=step(rows(),state);reject(x,'state');ok(x.state===null);}
reject(step(rows(),s,null),'parameters');ok(step(rows(),M.initial()).record.kind==='fused');
const q={plcStandard:1,bound:0,bt:1,u:Math.hypot(1,p.maxSlope/Math.sqrt(3))};
for(const ds of [[q,42],[q,[]],[q,{...q,u:NaN}],[q,{...q,bt:Infinity}],[q,{...q,bound:'1'}]]){const b=M.plcBudgetProof(ds,p);ok(b.status==='invalid');ok(b.plcStandard===null);}
ok(M.plcBudgetProof([q,null],p).status==='verified');
const d={value:100,bt:.01,bound:.1,u:1,ids:Array(1),decision:10,kind:'linear'};const v=M.qualify(d,'A',{...M.defaults},null,10);ok(v.quality==='invalid-evidence');ok(v.value===null);
console.log(JSON.stringify({checks}));
