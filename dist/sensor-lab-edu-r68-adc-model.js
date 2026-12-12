/* SEN14 R68-R9: endpoint-inclusive ADC, affine calibration and quantization bounds. Educational model. */
(function(root){const api=(function makeModel(){
'use strict';
const defaults=Object.freeze({level:50,bits:12,vref:10,burden:250,offset:30,gain:2,calibrate:false,low:10,high:90,connected:true});
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
function solve(input={}){
 const p={...defaults,...input};
 for(const [k,lo,hi] of [['level',0,100],['bits',8,16],['vref',5,12],['burden',100,500],['offset',-100,100],['gain',-5,5],['low',0,40],['high',60,100]])if(!Number.isFinite(p[k])||p[k]<lo||p[k]>hi)throw RangeError(k);
 if(!Number.isInteger(p.bits)||typeof p.connected!=='boolean'||typeof p.calibrate!=='boolean')throw RangeError('settings');
 const maxCode=2**p.bits-1,lsb=p.vref/maxCode;
 function encode(level,connected=true){
  const current=connected?4+.16*level:0, voltage=current*p.burden/1000;
  const analog=voltage*(1+p.gain/100)+p.offset/1000;
  const saturated=analog<0||analog>p.vref;
  const code=Math.round(clamp(analog,0,p.vref)/lsb), reconstructed=code*lsb;
  return {level,current,voltage,analog,saturated,code,reconstructed,quantError:saturated?null:reconstructed-analog};
 }
 const low=encode(p.low),high=encode(p.high);
 const calValid=!low.saturated&&!high.saturated&&high.code>low.code;
 const slope=calValid?(p.high-p.low)/(high.code-low.code):null;
 const calOffset=calValid?p.low-slope*low.code:null;
 const z=encode(p.level,p.connected), raw=(z.reconstructed*1000/p.burden-4)/.16;
 const valid=p.connected&&!z.saturated&&(!p.calibrate||calValid);
 const indicated=valid?(p.calibrate?slope*z.code+calOffset:raw):null;
 const error=indicated===null?null:indicated-p.level;
 const halfStep=p.calibrate?(calValid?slope/2:null):lsb*1000/(p.burden*.16*2);
 // Quantization-only bound for independent unknown rounding of both references and target.
 // For interpolation, weighted endpoint rounding contributes <= 0.5 code;
 // extrapolation increases the endpoint contribution.
 const t=(p.level-p.low)/(p.high-p.low);
 const quantBound=p.calibrate?(calValid?slope*(1+Math.abs(1-t)+Math.abs(t))/2:null):halfStep;
 return {...z,params:p,maxCode,lsb,low,high,calValid,slope,calOffset,valid,indicated,error,halfStep,quantBound,
 status:!p.connected?'open':z.saturated?'saturated':p.calibrate&&!calValid?'calibration-invalid':'ok'};
}
return Object.freeze({defaults,solve,sweep:p=>Array.from({length:101},(_,level)=>solve({...p,level}))});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68ADC=api;})(globalThis);
