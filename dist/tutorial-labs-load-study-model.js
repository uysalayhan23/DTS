/* Existing parallel transformer RMS solver; constant core loss is a separate
   accounting assumption, not a modeled magnetizing branch. */
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory(require('./tutorial-labs-advanced-model.js'));
 else root.DTSLabLoadStudy=factory(root.DTSLabAdvanced);
})(typeof window==='object'?window:globalThis,function(M){
 'use strict';
 function run(a,b,load,coreA,coreB){
  if(![coreA,coreB].every(x=>Number.isFinite(x)&&x>=0&&x<=1000000))throw Error('Demir kaybı varsayımı 0–1.000.000 W olmalı.');
  const base=M.parallel(a,b,{...load,kva:0});
  if(!base.sameClock||!base.sameVoltage)throw Error('Bu deney eş saat ve eş boşta gerilim gerektirir.');
  if(!Number.isFinite(load.kva)||load.kva<0||load.kva>10000)throw Error('Nominal yük 0–10.000 kVA olmalı.');
  function point(kva){
   const r=M.parallel(a,b,{...load,kva});
   // With exactly equal source phasors at zero load, the ideal series loss is
   // mathematically zero; suppress floating point residual only in that case.
   const copper=kva===0&&a.volts===b.volts&&a.clock===b.clock?0:r.lossW;
   const core=coreA+coreB,input=r.loadP+copper+core;
   return {kva,bus:r.busVolts,loadP:r.loadP,loadQ:r.loadQ,
    actualKva:Math.hypot(r.loadP,r.loadQ)/1000,current:r.loadCurrent,
    utilizationA:r.utilizationA,utilizationB:r.utilizationB,copper,core,input,
    efficiency:input>0?r.loadP/input*100:null,
    regulation:(base.busVolts-r.busVolts)/r.busVolts*100,
    eligible:r.closeEligible,balance:r.balanceW};
  }
  const max=Math.min(10000,a.kva+b.kva);
  return {points:Array.from({length:41},(_,i)=>point(max*i/40)),selected:point(load.kva),baseVoltage:base.busVolts,max};
 }
 return Object.freeze({run});
});
