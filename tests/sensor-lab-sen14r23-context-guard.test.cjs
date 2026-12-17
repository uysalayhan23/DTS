'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-lab-sen14r23-model.js');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},p={...M.defaults},d={ids:[1],value:2,kind:'exact',target:3,decision:5,bt:.2,bound:0,u:1,epoch:0,version:1},q={id:1,value:2,arrival:4,epoch:0,status:{reason:null,version:1,stamp:3,bt:.2}},map=new Map([[1,q]]);
for(const store of [{},[],{get:()=>q},Object.create(Map.prototype)]){const r=M.qualify(d,'A',p,store,5);ok(r.quality==='invalid-evidence');ok(r.reason==='packet-store');ok(r.value===null);ok(M.packetProof(d,store,5)[0].reason==='packet-store');}
for(const deadline of [NaN,null,'5',-Infinity,-1,Symbol('x')]){const r=M.qualify(d,'A',p,map,deadline);ok(r.quality==='invalid-evidence');ok(r.reason==='deadline');ok(M.packetProof(d,map,deadline)[0].reason==='record');}
for(const params of [null,[],1]){const r=M.qualify(d,'A',params,map,5);ok(r.reason==='parameters');ok(r.value===null);}
ok(M.qualify(d,'D',p,map,5).reason==='source');
ok(M.qualify(d,'A',p,new Map([[1,{...q,arrival:6}]]),10).quality==='future');
ok(M.qualify(d,'A',p,new Map([[1,{...q,id:2}]]),5).quality==='invalid-evidence');
ok(M.qualify(d,'A',p,new Map([[1,{...q,arrival:-1}]]),5).quality==='invalid-evidence');
ok(M.packetProof(d,new Map([[1,{...q,arrival:-1}]]),5)[0].reason==='arrival');
ok(M.packetProof({...d,ids:[Number.MAX_SAFE_INTEGER+1]},map,5)[0].reason==='record');
ok(M.packetProof({...d,ids:[1,2,3]},map,5).every(x=>x.reason==='record'));
const overridden=new Map([[1,q]]);overridden.get=()=>{throw Error('override')};overridden.values=()=>{throw Error('override')};ok(M.packetProof(d,overridden,5)[0].verified);ok(M.qualify(d,'A',p,overridden,5).value===2);
for(const bad of [{...d,value:Infinity},{...d,decision:NaN},{...d,bt:NaN},{...d,kind:'eligible',value:null}])ok(M.qualify(bad,'A',p).quality==='invalid-evidence');
const s=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r23.js'),'utf8'),status=new Function(s.slice(s.indexOf('function consensusStatus('),s.indexOf('function render(){'))+'return consensusStatus;')();
for(const reason of ['state','sources','parameters','common-bound','arithmetic']){const r=status({kind:'invalid-evidence',reason,sources:[]});ok(r.title==='Geçersiz kanıt');ok(r.reason.length>10);ok(r.available===0);}
ok(new Set(['state','sources','parameters','common-bound','arithmetic'].map(reason=>status({kind:'invalid-evidence',reason,sources:[]}).reason)).size===5);
console.log(JSON.stringify({checks}));
