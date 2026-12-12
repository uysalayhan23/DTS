'use strict';
function verify(M,S){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const near=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b));
 const c={...M.defaults},snapshot=JSON.stringify(c),r=S.run(c);
 check(JSON.stringify(c)===snapshot,'read only');
 check(r.fixed.length===46&&r.ratio.length===46,'frequency range');
 check(r.fixed[0].f===10&&r.fixed.at(-1).f===100,'endpoints');
 const base=M.solve(c);
 for(const mode of ['nonlinear','linear','ideal']){
  const cfg={...c,mode},s=S.run(cfg);
  for(const [points,ratio] of [[s.fixed,false],[s.ratio,true]])for(const p of points){
   if(!p.valid){check(p.v>460||Math.SQRT2*p.v/(2*Math.PI*p.f*cfg.turns*cfg.area)>4,'explicit domain gap');continue;}
   const direct=M.solve({...cfg,frequency:p.f,voltage:p.v});
   check(near(p.b,direct.bPeak)&&near(p.rms,direct.rms)&&near(p.peak,direct.peak),'authoritative solver');
   check(p.thd===direct.thd&&p.saturated===direct.saturated,'harmonics and saturation');
   check(p.crest===(p.rms>0?p.peak/p.rms:null),'crest semantics');
   if(ratio)check(near(p.b,base.bPeak),'constant V/f');
   if(mode==='ideal')check(p.rms===0&&p.thd===null&&p.crest===null,'ideal no current');
   if(mode==='linear')check(p.thd===0&&!p.saturated,'linear no distortion');
  }
  check(mode==='nonlinear'?near(s.kneeFrequency,Math.SQRT2*c.voltage/(2*Math.PI*c.turns*c.area*c.knee)):s.kneeFrequency===null,'knee semantics');
 }
 const f25=r.fixed.find(p=>p.f===26),f50=r.fixed.find(p=>p.f===50);
 check(f25.valid&&f25.b>f50.b&&f25.rms>f50.rms,'lower frequency increases flux and current');
 check(r.fixed.some(p=>!p.valid),'4 T domain enforced');
 const zero=S.run({...c,voltage:0});check(zero.fixed.every(p=>p.valid&&p.thd===null&&p.crest===null),'zero current undefined distortion');
 let threw=false;try{S.run({...c,frequency:0})}catch{threw=true}check(threw,'invalid base');
 return {assertions:n,knee:r.kneeFrequency,reference:r.reference,at26:f25,ratio26:r.ratio.find(p=>p.f===26)};
}
if(typeof module!=='undefined'&&module.exports)console.log(JSON.stringify(verify(require('../dist/tutorial-labs-magnetics-model.js'),require('../dist/tutorial-labs-magnetic-sweep-model.js')),null,2));
