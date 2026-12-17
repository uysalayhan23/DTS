/* Independent frequency sweep using the existing lossless B-H solver. */
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory(require('./tutorial-labs-magnetics-model.js'));
 else root.DTSLabMagneticSweep=factory(root.DTSLabMagnetics);
})(typeof window==='object'?window:globalThis,function(M){
 'use strict';
 function run(config){
  const c={...config},base=M.solve(c);
  const kneeFrequency=Math.SQRT2*c.voltage/(2*Math.PI*c.turns*c.area*c.knee);
  function point(f,constantRatio){
   const v=constantRatio?c.voltage*f/c.frequency:c.voltage;
   // Explicit domain gaps, never extrapolate or silently clip the model.
   const b=Math.SQRT2*v/(2*Math.PI*f*c.turns*c.area);
   if(v>460||b>4)return {f,v,valid:false,reason:v>460?'voltage':'flux'};
   const r=M.solve({...c,frequency:f,voltage:v});
   return {f,v,valid:true,b:r.bPeak,rms:r.rms,peak:r.peak,thd:r.thd,
    crest:r.rms>0?r.peak/r.rms:null,kneeFraction:r.kneeFraction,saturated:r.saturated};
  }
  const frequencies=[...new Set([...Array.from({length:46},(_,i)=>10+2*i),c.frequency])].sort((a,b)=>a-b);
  const fixed=frequencies.map(f=>point(f,false)),ratio=frequencies.map(f=>point(f,true));
  return {fixed,ratio,kneeFrequency:c.mode==='nonlinear'&&c.voltage>0?kneeFrequency:null,
   reference:point(c.frequency,false),mode:c.mode,baseB:base.bPeak};
 }
 return Object.freeze({run});
});
