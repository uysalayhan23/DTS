(function(root){'use strict';
 const types={g:'supply-1p',v20:'sinamics-v20-1p',motor:'motor-3p',run:'selector-no',reverse:'selector-no',dc:'supply-dc-plus',sensor:'sensor-temperature-humidity',ao:'meter-ammeter'};
 const key=(a,b)=>JSON.stringify([a,b]);
 const end=e=>e&&typeof e.c==='string'&&typeof e.p==='string'?key(e.c,e.p):null;
 const edge=(a,b)=>[a,b].sort().join('|');
 const ep=(c,p)=>key(c,p);
 const expected=[['g','L','v20','L1'],['g','N','v20','N'],['g','PE','v20','PE'],['v20','PE2','motor','PE'],['v20','U','motor','U'],['v20','V','motor','V'],['v20','W','motor','W'],['v20','12','v20','14'],['v20','13','run','13'],['run','14','v20','8'],['v20','13b','reverse','13'],['reverse','14','v20','9'],['dc','P','sensor','+'],['dc','M','sensor','−'],['sensor','T','v20','2'],['sensor','−','v20','5']];
 const allowed=new Set([...expected,['v20','4','ao','1'],['ao','2','v20','5'],['v20','4','ao','2'],['ao','1','v20','5']].map(([a,b,c,d])=>edge(ep(a,b),ep(c,d))));
 const get=(p,id)=>p.components.find(c=>c.id===id);
 function inspect(p){
  if(!p||!Array.isArray(p.components)||!Array.isArray(p.wires)||p.components.length!==8||(p.junctions||[]).length||!Object.entries(types).every(([id,t])=>p.components.filter(c=>c.id===id&&c.typeId===t).length===1))return {supported:false,reason:'SEN V20 örneği dışında topoloji'};
  const params=get(p,'v20').v20?.params;const required={P0700:2,P0701:1,P0702:12,P0703:9,P0704:10,P1000:2,'P0756.0':3,P0771:21,P1300:0,P2200:0};if(!params||!Object.entries(required).every(([k,v])=>params[k]===v))return {supported:false,reason:'Özgün SEN V20 kumanda/analog parametreleri değişmiş; deney kapsamı dışında'};
  const es=new Set(),adj=new Map();for(const w of p.wires){const a=end(w.from),b=end(w.to),e=edge(a,b);if(!a||!b||a===b||w.mechanical||w.role==='MECHANICAL'||w.probeLead||!allowed.has(e)||es.has(e))return {supported:false,reason:'Bilinmeyen, kısa veya tekrarlı bağlantı; SEN çalıştırma engellendi'};es.add(e);for(const [x,y] of [[a,b],[b,a]]){if(!adj.has(x))adj.set(x,[]);adj.get(x).push(y)}}
  const linked=(a,b)=>{const seen=new Set(),q=[a];while(q.length){const n=q.pop();if(n===b)return true;if(seen.has(n))continue;seen.add(n);q.push(...(adj.get(n)||[]))}return false};
  const ref=linked(ep('sensor','−'),ep('v20','5')),supply=linked(ep('dc','P'),ep('sensor','+'))&&linked(ep('dc','M'),ep('sensor','−')),signal=linked(ep('sensor','T'),ep('v20','2'));
  const forward=linked(ep('v20','4'),ep('ao','1'))&&linked(ep('ao','2'),ep('v20','5')),reverse=linked(ep('v20','4'),ep('ao','2'))&&linked(ep('ao','1'),ep('v20','5'));
  const ambiguous=forward&&reverse||linked(ep('ao','1'),ep('ao','2'))||linked(ep('v20','4'),ep('v20','5'));
  return {supported:!ambiguous,reason:ambiguous?'AO kısa / belirsiz bağlantı':'',ref,supply,signal,aiValid:ref&&supply&&signal,ao:ambiguous?'ambiguous':forward?'forward':reverse?'reverse':'open'};
 }
 function signed(p,r){const topology=inspect(p);if(!topology.supported||!r?.stable||r.blocked||r.shortCircuit||r.oscillating)return {valid:false,value:null,reason:'Geçersiz çözüm'};if(topology.ao==='open')return {valid:false,value:null,reason:'AO devresi açık'};
  const meter=get(p,'ao'),m=Math.abs(meter._currentValue);if(!Number.isFinite(m))return {valid:false,value:null,reason:'Native ölçüm yok'};
  const reads=['1','2'].map(pin=>{const k=ep('ao',pin),ws=p.wires.filter(w=>end(w.from)===k||end(w.to)===k);if(ws.length!==1)return null;const w=ws[0];if(w._flowMode!=='dc'||w._flowCertainty!=='exact')return null;if(m<1e-9&&w._flowDirection===0)return 0;if(!Number.isFinite(w._flowCurrentRe)||!Number.isFinite(w._flowCurrentIm)||Math.abs(w._flowCurrentIm)>1e-8)return null;return w._flowCurrentRe*(end(w.to)===k?1:-1)});
  if(reads.some(v=>v===null)||Math.abs(reads[0]+reads[1])>1e-7||Math.abs(Math.abs(reads[0])-m)>1e-7)return {valid:false,value:null,reason:'Akım yönü kesin değil'};
  return {valid:true,value:reads[0]*1000,reason:'Native exact DC kablo akımı, pin 1 giriş yönü'};
 }
 function runV20(input,store,native,defs){const p=store.parse(JSON.stringify(store.clean(input))),t=inspect(p);if(!t.supported)return {topology:t,executed:false,reason:t.reason};
  // Native motor değişmez; ayrı eğitim oturumu RUN/REVERSE talebini güvenli şekilde engeller.
  const requested=!!get(p,'run').state; if(!t.aiValid){get(p,'run').state=false;get(p,'reverse').state=false;}
  let r;for(let now=1000;now<=16000;now+=1000){r=native.solve(p,defs,{now});if(!r.stable||r.shortCircuit||r.blocked||r.oscillating)break;}
  const v=get(p,'v20')._v20||{},valid=!!r?.stable&&!r.blocked&&!r.shortCircuit&&!r.oscillating;
  return {executed:true,topology:t,requested,inhibited:!t.aiValid||!valid,valid,rawAI:v.ai?.[0]?.raw??null,ai:t.aiValid&&valid?v.ai?.[0]?.raw??null:null,hz:v.hz??null,fault:v.fault??'',motorHz:get(p,'motor')._motorHz??0,rawMagnitude:Number.isFinite(get(p,'ao')._currentValue)?Math.abs(get(p,'ao')._currentValue):null,signed:signed(p,r),nativeResult:r};
 }
 const api={inspect,signed,runV20};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN11BGuard=api;
})(typeof window==='undefined'?globalThis:window);
