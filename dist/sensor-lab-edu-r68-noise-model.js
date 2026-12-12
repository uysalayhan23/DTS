/* SEN14 R68-R11: seeded pseudo-random noise, moving average, EMA and settled error statistics. */
(function(root){const api=(function makeModel(){
 'use strict';
 const defaults=Object.freeze({seed:42,sigma:2,interference:1,noiseHz:50,sampleHz:100,window:10,alpha:.2,step:20});
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
 const rms=a=>Math.sqrt(mean(a.map(x=>x*x)));
 function solve(input={}){
  const p={...defaults,...input};
  for(const [k,l,h] of [['seed',1,4294967295],['sigma',0,10],['interference',0,10],['noiseHz',1,150],['sampleHz',10,250],['window',1,100],['alpha',.01,1],['step',1,40]])if(!Number.isFinite(p[k])||p[k]<l||p[k]>h)throw RangeError(k);
  for(const k of ['seed','sampleHz','window'])if(!Number.isInteger(p[k]))throw RangeError(k);
  let state=p.seed>>>0;
  const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state+.5)/4294967296};
  const gaussian=()=>Math.sqrt(-2*Math.log(random()))*Math.cos(2*Math.PI*random());
  const rows=[],stepAt=4*p.sampleHz,count=10*p.sampleHz;
  let sum=0,ema=0,cleanSum=0,cleanEma=0;const queue=[],cleanQueue=[];
  // Prefill at the known initial level, so the step response is separate from filter startup.
  for(let k=0;k<count;k++){
   const t=k/p.sampleHz,truth=k<stepAt?40:40+p.step;
   const randomNoise=p.sigma*gaussian(),periodic=p.interference*Math.sin(2*Math.PI*p.noiseHz*t),raw=truth+randomNoise+periodic;
   if(k===0){ema=40;cleanEma=40;for(let j=0;j<p.window-1;j++){queue.push(40);cleanQueue.push(40);sum+=40;cleanSum+=40}}
   queue.push(raw);sum+=raw;cleanQueue.push(truth);cleanSum+=truth;
   if(queue.length>p.window){sum-=queue.shift();cleanSum-=cleanQueue.shift()}
   ema+=p.alpha*(raw-ema);cleanEma+=p.alpha*(truth-cleanEma);
   rows.push({k,t,truth,randomNoise,periodic,raw,ma:sum/p.window,ema,cleanMA:cleanSum/p.window,cleanEMA:cleanEma});
  }
  // Compare identical settled plateau samples; exclude both startup and step transition.
  const start=stepAt+Math.max(p.window,Math.ceil(Math.log(.001)/Math.log(1-p.alpha)));
  const plateau=rows.slice(Math.min(count,start));
  const stats=key=>{
   if(!plateau.length)return null;
   const err=plateau.map(r=>r[key]-r.truth),bias=mean(err),errorRms=rms(err),sd=rms(err.map(e=>e-bias));
   return {bias,rms:errorRms,sd,snr:errorRms===0?null:20*Math.log10(rms(plateau.map(r=>r.truth))/errorRms)};
  };
  const crossing=key=>{const r=rows.find(q=>q.k>=stepAt&&q[key]>=40+.9*p.step-1e-10);return r?(r.k-stepAt)/p.sampleHz:null};
  return {params:p,rows,stepAt,plateauCount:plateau.length,plateauStart:start,raw:stats('raw'),ma:stats('ma'),ema:stats('ema'),ma90:crossing('cleanMA'),ema90:crossing('cleanEMA'),maWhiteRatio:1/Math.sqrt(p.window),emaWhiteRatio:Math.sqrt(p.alpha/(2-p.alpha)),alias:Math.abs(p.noiseHz-p.sampleHz*Math.round(p.noiseHz/p.sampleHz))};
 }
 return Object.freeze({defaults,solve});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68Noise=api;})(globalThis);
