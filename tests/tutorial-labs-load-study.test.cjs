'use strict';
function verify(M,S){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const near=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b));
 const a={volts:400,clock:0,kva:100,r:1,x:4},b={...a,kva:200},l={kva:100,pf:.8,kind:'lag'},snapshot=JSON.stringify([a,b,l]);
 const r=S.run(a,b,l,300,300),p=r.selected;
 check(JSON.stringify([a,b,l])===snapshot,'read only');check(r.points.length===41&&r.max===300,'sweep endpoints');
 check(near(r.baseVoltage,400)&&near(r.points[0].bus,400),'no load');
 check(r.points[0].loadP===0&&r.points[0].copper===0&&r.points[0].efficiency===0,'no load with core allowance');
 for(const pf of [.6,.8,1])for(const kind of ['lag','lead']){
  const load={...l,pf,kind},s=S.run(a,b,load,300,300);
  for(const q of s.points){
   const direct=M.parallel(a,b,{...load,kva:q.kva});
   check(near(q.bus,direct.busVolts)&&near(q.copper,direct.lossW)&&near(q.loadP,direct.loadP),'same solver');
   check(near(q.actualKva,Math.hypot(direct.loadP,direct.loadQ)/1000),'actual kVA');
   check(near(q.regulation,(s.baseVoltage-q.bus)/q.bus*100),'regulation');
   check(near(q.input,q.loadP+q.copper+600)&&near(q.efficiency,100*q.loadP/q.input),'energy allowance');
   check(q.eligible===direct.closeEligible,'same interlock');
  }
 }
 check(p.regulation>0,'lag drop');check(S.run(a,b,{...l,kind:'lead'},300,300).selected.regulation<0,'lead rise');
 const zero=S.run(a,b,{...l,kva:0},0,0).selected;check(zero.efficiency===null,'zero input undefined');
 const overload=S.run(a,b,{...l,kva:1000},300,300).selected;check(!overload.eligible,'overload flagged');
 for(const args of [[a,{...b,clock:1},l,300,300],[a,{...b,volts:410},l,300,300],[a,b,l,-1,300],[a,b,l,NaN,300],[a,b,{...l,kva:-1},0,0]]){
  let threw=false;try{S.run(...args)}catch{threw=true}check(threw,'invalid rejected');
 }
 const extra=S.run(a,b,l,1000,1000).selected;
 check(near(extra.bus,p.bus)&&near(extra.copper,p.copper)&&extra.efficiency<p.efficiency,'allowance does not change circuit');
 return {assertions:n,example:p,leading:S.run(a,b,{...l,kind:'lead'},300,300).selected};
}
if(typeof module!=='undefined'&&module.exports)console.log(JSON.stringify(verify(require('../dist/tutorial-labs-advanced-model.js'),require('../dist/tutorial-labs-load-study-model.js')),null,2));
