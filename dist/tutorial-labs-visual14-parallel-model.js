/* VISUAL14-C: visual sampling only; original RMS circuit, current and power models remain authoritative. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSVisual14Parallel=api})(typeof window==='object'?window:globalThis,function(){'use strict';
const valid=(phase,ms)=>['a','b','c'].includes(phase)&&Number.isFinite(ms)&&ms>=0&&ms<=20;
const finite=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite);
const sample=(v,ms)=>Math.SQRT2*(v[0]*Math.cos(ms*Math.PI/10)-v[1]*Math.sin(ms*Math.PI/10));
const wave=(v,ms)=>({rms:Math.hypot(...v),instant:sample(v,ms),vector:v.slice(),trace:Array.from({length:81},(_,i)=>sample(v,i/4))});
function parallel(s,on,phase,ms,P,C){if(on!==true||!valid(phase,ms))return null;const meter=new C.Meter(),power=new P.Analyzer();meter.update(s);power.update(s);if(!meter.start()||!power.sync(true))return null;const branches={};for(const k of ['A','B','load']){meter.select(k+':'+phase);const r=meter.read();if(!finite(r.vector))return null;branches[k]={...wave(r.vector,ms),power:power.read(k,'total'),relativeAngle:r.relativeAngle};}return {phase,ms,branches,residual:branches.A.instant+branches.B.instant-branches.load.instant,balance:power.balance()};}
function zigzag(s,phase,ms,configValid){if(configValid!==true||s?.energized!==true||s.ready!==true||!valid(phase,ms))return null;const b=s.branches?.['abc'.indexOf(phase)];if(!b||!Array.isArray(b.coils)||b.coils.length!==2||!b.components?.every(finite)||b.components.length!==2||!finite(b.voltage))return null;return {phase,ms,coils:b.coils.slice(),parts:b.components.map(v=>wave(v,ms)),total:wave(b.voltage,ms)};}
return Object.freeze({parallel,zigzag});});
