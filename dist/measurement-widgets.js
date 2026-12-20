/* DTS ANA Energy09: visual measurement helpers for the standalone RLC lab. */
(function(root){'use strict';
 const V=(typeof require==='function'&&typeof module==='object'&&module.exports)?require('./rlc-visual-model.js'):root.DTSRLCVisualModel;
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 function gaugeAngle(value,min,max,start=-130,end=130){
  if(!(Number.isFinite(min)&&Number.isFinite(max))||max<=min)return start;
  const t=Number.isFinite(value)?clamp((value-min)/(max-min),0,1):0;
  return start+(end-start)*t;
 }
 function gaugePath(angleDeg,length=54){
  const a=angleDeg*Math.PI/180;
  return {x:70+length*Math.cos(a),y:78+length*Math.sin(a)};
 }
 function phaseStats(model){
  const s=V&&model?V.sample(model,0):null;
  return {
   vrms:model?V.magnitude(model.voltage):0,
   irms:model?V.magnitude(model.input):0,
   frequencyHz:model?.frequencyHz||50,
   P:s?.P??0,Q:s?.Q??0,S:s?.S??0,pf:s?.pf??null,phaseDeg:s?.phaseDeg??null
  };
 }
 function waveform(model,key,points=240,cycles=1){
  const out=[]; if(!model||!V||!Number.isFinite(points)||points<2)return out;
  const phasor=key==='u'?model.voltage:model.input;
  const span=Math.PI*2*cycles;
  for(let i=0;i<points;i++){
   const theta=span*i/(points-1);
   out.push({theta,value:V.instant(phasor,theta)});
  }
  return out;
 }
 function waveformStats(samples){
  if(!samples.length)return {min:0,max:0,vpp:0,rms:0};
  let min=Infinity,max=-Infinity,sum=0;
  for(const s of samples){const v=s.value; if(v<min)min=v; if(v>max)max=v; sum+=v*v;}
  return {min,max,vpp:max-min,rms:Math.sqrt(sum/samples.length)};
 }
 function buildTrace(samples,width,height,maxAbs){
  if(!samples.length||!(maxAbs>1e-12))return '';
  return samples.map((s,i)=>{
   const x=24+(width-48)*i/(samples.length-1);
   const y=height/2-(height*0.34)*(s.value/maxAbs);
   return `${i?'L':'M'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
 }
 function scopeData(model,opt={}){
  const points=opt.points||240,cycles=opt.cycles||2;
  const u=waveform(model,'u',points,cycles),i=waveform(model,'i',points,cycles);
  const su=waveformStats(u),si=waveformStats(i);
  return {
   points,cycles,u,i,statsU:su,statsI:si,
   traceU:buildTrace(u, opt.width||520, opt.height||220, Math.max(Math.abs(su.min),Math.abs(su.max),1e-12)),
   traceI:buildTrace(i, opt.width||520, opt.height||220, Math.max(Math.abs(si.min),Math.abs(si.max),1e-12))
  };
 }
 const api={clamp,gaugeAngle,gaugePath,phaseStats,waveform,waveformStats,scopeData};
 if(typeof module==='object'&&module.exports)module.exports=api; else root.DTSMeasurementWidgets=api;
})(typeof window==='undefined'?globalThis:window);
