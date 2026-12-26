(function(root){
 'use strict';
 // Limited, steady-state teaching model. It does not characterize a real BD139.
 const ids=new Set([88,89,90].map(n=>'electronic-switching-outline-'+String(n).padStart(3,'0')));
 const key=(a,b)=>[a,b].sort().join('~');
 const core=[['g1/P','rl/1'],['rl/2','q1/C'],['q1/E','g1/M'],
  ['g1/P','s1/13'],['s1/14','rb/1'],['rb/2','q1/B']];
 const endpoint=e=>e&&typeof e.c==='string'&&typeof e.p==='string'?e.c+'/'+e.p:'';
 const own=p=>p?.tutorialBjtDc==='BJT-DC-V1'&&ids.has(p?.tutorialLesson?.id);
 function solve(p,byId,options,clear,meter,leads){
  const cs=Object.fromEntries(p.components.map(c=>[c.id,c]));
  const count=p.tutorialLesson.id.endsWith('088')?1:3;
  const meters=Array.from({length:count},(_,i)=>'v'+(i+1));
  const expected=[...core];
  for(const m of meters)expected.push([m+'/V',m+'-red/PLUG'],[m+'/COM',m+'-black/PLUG']);
  const actual=p.wires.map(w=>key(endpoint(w.from),endpoint(w.to)));
  const required=expected.map(([a,b])=>key(a,b));
  const types={g1:'arduino-bench-supply',s1:'push-no',rb:'resistor',rl:'resistor',q1:'bd139-npn'};
  for(const m of meters){types[m]='unit-ut33d-plus';types[m+'-red']='test-probe-red';types[m+'-black']='test-probe-black';}
  const v=Number(cs.g1?.dcVoltage),rb=Number(cs.rb?.resistance),rl=Number(cs.rl?.resistance);
  const valid=p.components.length===Object.keys(types).length&&Object.entries(types).every(([id,t])=>cs[id]?.typeId===t&&byId[t])&&
   actual.length===required.length&&new Set(actual).size===actual.length&&required.every(k=>actual.includes(k))&&
   Number.isFinite(v)&&v>=0&&v<=24&&Number.isFinite(rb)&&rb>=4700&&rb<=1000000&&
   Number.isFinite(rl)&&rl>=1000&&rl<=10000;
  clear(p);delete p._tutorialBjtDc;
  if(!valid)return {blocked:true,stable:false,shortCircuit:false,oscillating:false,timed:false,damaged:[],
   reason:'bjt-dc-topology-or-range',safetyWarning:'Sanal BJT devresinin bağlantılarını ve değerlerini kontrol edin.'};
  const supply=cs.g1.sourceEnabled===false?0:v, pressed=cs.s1.state===true||cs.s1._pressed===true;
  const vbe=0.7, sat=0.2, beta=80;
  const ib=pressed?Math.max(0,(supply-vbe)/rb):0;
  const limit=Math.max(0,(supply-sat)/rl),ic=Math.min(beta*ib,limit);
  const on=ib>0&&ic>0, saturated=on&&beta*ib>=limit;
  const b=pressed?Math.min(supply,vbe):0, c=supply-ic*rl;
  const voltages={'g1/P':supply,'g1/M':0,'s1/13':supply,'s1/14':pressed?supply:b,
   'rb/1':pressed?supply:b,'rb/2':b,'q1/B':b,'q1/C':c,'q1/E':0,'rl/1':supply,'rl/2':c};
  p._tutorialBjtDc={supplyV:supply,baseA:ib,collectorA:ic,emitterA:ib+ic,
   vbeV:b,vceV:c,region:!on?'cutoff':saturated?'saturation':'active',assumedBeta:beta};
  cs.q1._bjtOn=cs.q1._active=cs.q1._powered=on;
  cs.s1._active=pressed;cs.rb._currentValue=ib;cs.rl._currentValue=ic;
  cs.rb._active=ib>0;cs.rl._active=ic>0;cs.g1._active=supply>0;
  for(const [id,pins] of Object.entries({g1:['P'],s1:pressed?['13','14']:['13'],rb:pressed?['1','2']:[],
   q1:on?['B','C']:['C'],rl:['1','2']}))cs[id]._hot=supply>0?pins:[];
  for(const m of meters){
   const instrument=cs[m],red=cs[m+'-red']?.probeTarget,black=cs[m+'-black']?.probeTarget;
   const a=leads.resolve(p,byId,red),z=leads.resolve(p,byId,black);
   const av=a&&voltages[endpoint(a)],zv=z&&voltages[endpoint(z)];
   const [mode,range]=meter.setting(instrument,byId[instrument.typeId]);
   if(mode!=='DCV'||!Number.isFinite(av)||!Number.isFinite(zv)){
    instrument._meter={display:'OL',unit:'V',value:null,mode,range,beep:false,
     warning:mode!=='DCV'?'DC gerilim kademesini seçin.':'Probları geçerli devre uçlarına dokundurun.'};continue;
   }
   const value=av-zv,fmt=meter.format(value,mode,range);
   instrument._meter={...fmt,value,mode,range,beep:false,warning:fmt.display==='OL'?'DC gerilim kademesi yetersiz.':''};
  }
  return {blocked:false,stable:true,shortCircuit:false,oscillating:false,timed:false,damaged:[]};
 }
 const api={own,solve};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSTutorialBjtDc=api;
})(typeof window==='undefined'?globalThis:window);
