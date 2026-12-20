/* VISUAL15-A: view adapter only; DTSDynamicMotor owns electrical and mechanical solution. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabVisual15Energy=api;})(typeof window==='object'?window:globalThis,function(){'use strict';
const powerKeys=['P','Q','S','statorCopper','coreLoss','airGap','rotorCopper','mechanical'];
const finite=z=>z&&Number.isFinite(z.re)&&Number.isFinite(z.im);
function phasor(re,im){const rms=Math.hypot(re,im);return {re,im,rms,degrees:rms>1e-12?Math.atan2(im,re)*180/Math.PI:null};}
function sample(c,state,r,on){if(!r||!state||!c||!Number.isFinite(state.omega)||state.omega<0||!Number.isFinite(state.time)||state.time<0||!Number.isFinite(c.J)||c.J<=0||!Number.isFinite(c.frequency)||c.frequency<=0||!powerKeys.every(k=>Number.isFinite(r[k]))||!Number.isFinite(r.voltage)||!finite(r.input)||!finite(r.node)||!finite(r.rotor)||!Number.isFinite(c.Rc)||c.Rc<=0||!Number.isFinite(r.Xm)||r.Xm<=0||typeof on!=='boolean')return null;
 const active=on&&r.voltage>0;const v={active,time:state.time,frequency:c.frequency,kinetic:c.J*state.omega**2/2,pf:r.pf};for(const k of powerKeys)v[k]=r[k];
 v.input=active?phasor(r.input.re,r.input.im):null;v.rotor=active?phasor(r.rotor.re,r.rotor.im):null;v.core=active?phasor(r.node.re/c.Rc,r.node.im/c.Rc):null;v.magnetizing=active?phasor(r.node.im/r.Xm,-r.node.re/r.Xm):null;
 v.electricalResidual=r.P-r.statorCopper-r.coreLoss-r.airGap;v.rotorResidual=r.airGap-r.rotorCopper-r.mechanical;return v;}
function project(v,degrees){if(!Number.isFinite(degrees)||degrees<0||degrees>360)throw Error('Faz açısı 0–360° olmalı');if(!v||!v.active)return null;const a=degrees*Math.PI/180,cs=Math.cos(a),sn=Math.sin(a),out={degrees,milliseconds:degrees/360*1000/v.frequency};for(const k of ['input','rotor','core','magnetizing']){const p=v[k];const x=p.re*cs-p.im*sn,y=p.re*sn+p.im*cs;out[k]={x,y,instant:Math.SQRT2*x};}return out;}
return Object.freeze({sample,project});});
