/* SEN14 R68-R10: sinusoidal steady-state RC and ideal uniform sampling. Educational only. */
(function(root){const api=(function makeModel(){
 'use strict';
 const defaults=Object.freeze({signalHz:2,noiseHz:50,signalAmp:1,noiseAmp:.8,cutoff:10,sampleHz:40,phase:0,bias:2.5});
 function solve(input={}){
  const p={...defaults,...input};
  for(const [k,l,h] of [['signalHz',1,20],['noiseHz',20,150],['signalAmp',0,2],['noiseAmp',0,2],['cutoff',1,200],['sampleHz',5,250],['phase',0,360],['bias',0,5]])if(!Number.isFinite(p[k])||p[k]<l||p[k]>h)throw RangeError(k);
  const tau=1/(2*Math.PI*p.cutoff),response=f=>({gain:1/Math.hypot(1,f/p.cutoff),lag:-Math.atan(f/p.cutoff),delay:Math.atan(f/p.cutoff)/(2*Math.PI*f)});
  const s=response(p.signalHz),n=response(p.noiseHz);
  const alias=f=>Math.abs(f-p.sampleHz*Math.round(f/p.sampleHz));
  const angle=p.phase*Math.PI/180;
  function at(t){
   if(!Number.isFinite(t)||t<0||t>10)throw RangeError('time');
   const ideal=p.bias+p.signalAmp*Math.sin(2*Math.PI*p.signalHz*t);
   const noise=p.noiseAmp*Math.sin(2*Math.PI*p.noiseHz*t+angle);
   const signalOut=p.bias+p.signalAmp*s.gain*Math.sin(2*Math.PI*p.signalHz*t+s.lag);
   const noiseOut=p.noiseAmp*n.gain*Math.sin(2*Math.PI*p.noiseHz*t+angle+n.lag);
   return {t,ideal,raw:ideal+noise,filtered:signalOut+noiseOut,signalOut,noiseOut};
  }
  const samples=Array.from({length:Math.floor(.5*p.sampleHz)+1},(_,i)=>({...at(i/p.sampleHz),index:i}));
  const curve=Array.from({length:1001},(_,i)=>at(i/2000));
  const aliasedSignal=alias(p.signalHz),aliasedNoise=alias(p.noiseHz);
  return {params:p,tau,signal:s,noise:n,aliasedSignal,aliasedNoise,signalAtOrAboveNyquist:p.signalHz>=p.sampleHz/2,noiseAtOrAboveNyquist:p.noiseHz>=p.sampleHz/2,noiseRms:p.noiseAmp*n.gain/Math.sqrt(2),signalLoss:1-s.gain,settling95:-Math.log(.05)*tau,at,samples,curve};
 }
 return Object.freeze({defaults,solve});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68RC=api;})(globalThis);
