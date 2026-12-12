(function(root){'use strict';
const sequence=[0,2,3,1]; const mod=(n,m)=>((n%m)+m)%m;
const specs={encoder:{pins:['P','M','V','G','A','B','Z','IA','IB','IZ','COM'],ready:[['P','V'],['M','G'],['P','COM'],['A','IA'],['B','IB'],['Z','IZ']]},inductive:{pins:['P','M','BN','BU','BK','DI','COM'],ready:[['P','BN'],['M','BU'],['BK','DI'],['M','COM']]}};
const pair=(a,b)=>[a,b].sort().join('|');
function topology(kind,wires){const s=specs[kind];if(!s)throw Error('kind');const parent=Object.fromEntries(s.pins.map(p=>[p,p]));const find=p=>parent[p]===p?p:find(parent[p]);const seen=new Set();for(const w of wires){if(!Array.isArray(w)||w.length!==2||!w.every(p=>s.pins.includes(p))||w[0]===w[1]||seen.has(pair(...w)))return {ok:false,reason:'Geçersiz kablo'};seen.add(pair(...w));parent[find(w[0])]=find(w[1]);}const joined=(a,b)=>find(a)===find(b);if(joined('P','M'))return {ok:false,reason:'Besleme kısa devresi'};
const groups=kind==='encoder'?[['P','V','COM'],['M','G'],['A','IA','IB'],['B','IA','IB'],['Z','IZ']]:[['P','BN'],['M','BU','COM'],['BK','DI']];
// Each net must be a subset of a supported electrical net. A/B exchange is valid.
for(const p of s.pins){const net=s.pins.filter(q=>joined(p,q));if(!groups.some(g=>net.every(q=>g.includes(q)))||kind==='encoder'&&net.includes('IA')&&net.includes('IB'))return {ok:false,reason:'Uyumsuz uç / sinyal kısa devresi'};}
if(kind==='inductive'){const powered=joined('P','BN')&&joined('M','BU');return {ok:true,powered,valid:powered&&joined('BK','DI')&&joined('M','COM'),reason:'Bağlantı eksik'};}
const powered=joined('P','V')&&joined('M','G');const normal=joined('A','IA')&&joined('B','IB'),swapped=joined('B','IA')&&joined('A','IB');return {ok:true,powered,valid:powered&&joined('P','COM')&&(normal||swapped),swapped,z:powered&&joined('P','COM')&&joined('Z','IZ'),reason:'Bağlantı eksik'};}
function signals(step,ppr){if(!Number.isSafeInteger(step)||!Number.isInteger(ppr)||ppr<1)throw Error('step/PPR');const q=sequence[mod(step,4)];return {a:q>>1,b:q&1,z:Number(mod(step,4*ppr)===0)};}
function decode(prev,next,mode){if(![1,2,4].includes(mode)||![prev,next].every(v=>Number.isInteger(v)&&v>=0&&v<=3))throw Error('decoder');const d=mod(sequence.indexOf(next)-sequence.indexOf(prev),4);if(d===0)return {delta:0,error:false};if(d===2)return {delta:0,error:true};const a=(prev>>1)!==(next>>1);return {delta:(mode===4||a&&(mode===2||next>>1===1))?(d===1?1:-1):0,error:false};}
function observe(step,ppr,t){if(!t.ok||!t.valid)return null;const s=signals(step,ppr);return {a:t.swapped?s.b:s.a,b:t.swapped?s.a:s.b,z:t.z?s.z:null};}
function hysteresis(distance,previous,material='steel',voltage=24){if(!Number.isFinite(distance)||distance<0||!Number.isFinite(voltage)||!Object.hasOwn({steel:1,al:.5,cu:.4,ss:.8,plastic:0},material))throw Error('input');const factor={steel:1,al:.5,cu:.4,ss:.8,plastic:0}[material],on=4*factor,off=on*1.05;return {on,off,active:voltage>=10&&voltage<=30&&factor>0&&(previous?distance<off:distance<=on)};}
const api={specs,pair,topology,signals,decode,observe,hysteresis};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN07B=api;
})(typeof globalThis==='object'?globalThis:this);
