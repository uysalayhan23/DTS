'use strict';
const assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r23-model.js'),R19=require('../dist/sensor-lab-sen14r19-model.js');
let checks=0;const ok=(x,m)=>{assert.ok(x,m);checks++},p={...M.defaults},q=(id,stamp,value)=>({id,arrival:stamp+.1,value,epoch:0,drop:false,status:{reason:null,version:2,stamp,bt:.05}}),packets=new Map([[1,q(1,8,99)],[2,q(2,9,101)]]);
const make=(ids,target)=>({...R19.match(ids.map(id=>({...packets.get(id),stamp:packets.get(id).status.stamp})),target,10,p),target,decision:10,epoch:0,version:2,bt:.05,u:1});
const strip=({packetProof,matchProof,...r})=>r;
const good=(r,d)=>{ok(r.quality==='eligible'||r.quality==='bound',JSON.stringify(r));ok(r.value===d.value);ok(Number.isFinite(r.lo)&&Number.isFinite(r.hi));};
const bad=(r,label)=>{ok(r.quality==='invalid-evidence',label+': '+JSON.stringify(r));ok(r.value===null&&r.lo===null&&r.hi===null&&r.independent===null);};
for(const d of [make([1],8),make([1],8.5),make([1,2],8.5)]){
 const off=M.qualify(d,'A',p,packets,10),on=M.qualify(d,'A',{...p,auditMatch:true,auditPacketContext:true},packets,10);good(off,d);good(on,d);ok(!('matchProof'in off));ok(on.matchProof.status==='verified');ok(JSON.stringify(strip(on))===JSON.stringify(off));
 const mutations=[{value:d.value+.25},{bound:d.bound+.2},{bt:d.bt+.01},{kind:d.kind==='exact'?'past':'exact'},{target:undefined},{target:d.target+3}];if(d.kind==='linear')mutations.push({slope:d.slope+.1},{ids:[2,1]});
 for(const mutation of mutations){for(const auditMatch of [false,true])bad(M.qualify({...d,...mutation},'A',{...p,auditMatch},packets,10),JSON.stringify(mutation));}
 for(const value of [undefined,null,NaN,Infinity,'99',98]){const changed=new Map(packets);changed.set(d.ids[0],{...changed.get(d.ids[0]),value});bad(M.qualify(d,'A',p,changed,10),'packet value');}
}
const exact=make([1],8),late=new Map(packets);late.set(1,{...late.get(1),arrival:11});ok(M.qualify(exact,'A',p,late,20).quality==='future');
const {target,...legacy}=exact,{value,...legacyPacket}=packets.get(1);good(M.qualify(legacy,'A',p,new Map([[1,legacyPacket]]),10),legacy);
bad(M.qualify(legacy,'A',p,packets,10),'missing target');bad(M.qualify(exact,'A',p,new Map([[1,legacyPacket]]),10),'missing value');
const past=make([1],8.5);bad(M.qualify(past,'A',{...p,requireBracket:true},packets,10),'required bracket');
console.log(JSON.stringify({checks}));
