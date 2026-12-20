'use strict';
const finite=(x)=>Number.isFinite(x);
function adc(v,lo,hi,bits){if(![v,lo,hi].every(finite)||hi<=lo||![8,12,16].includes(bits))throw Error('Geçersiz ADC');const max=2**bits-1,code=Math.round(Math.max(0,Math.min(1,(v-lo)/(hi-lo)))*max);return {code,volts:lo+code/max*(hi-lo),clipped:v<lo||v>hi};}
function dac(code,lo,hi,bits){if(![8,12,16].includes(bits)||!Number.isInteger(code)||code<0||code>=2**bits||!finite(lo)||!finite(hi)||hi<=lo)throw Error('Geçersiz DAC');return lo+code/(2**bits-1)*(hi-lo);}
function filter(prev,input,dt,tau){if(![prev,input,dt,tau].every(finite)||dt<0||tau<0)throw Error('Geçersiz filtre');return dt===0?prev:tau===0?input:prev+(input-prev)*(-Math.expm1(-dt/tau));}
function hsc(rpm,ppr,mode,limit){if(![rpm,ppr,limit].every(finite)||!Number.isInteger(ppr)||ppr<=0||limit<=0||![1,2,4].includes(mode))throw Error('Geçersiz HSC');let hz=Math.abs(rpm)*ppr/60;return {hz,rate:rpm*ppr*mode/60,valid:hz<=limit};}
function input(v,r,threshold){if(![v,r,threshold].every(finite)||r<=0||threshold<0)throw Error('Geçersiz giriş');const ma=Math.max(0,(v-1.2)/r*1000);return {ma,on:ma>=threshold};}
const model={adc,dac,filter,hsc,input};if(typeof module!=='undefined')module.exports=model;else globalThis.SEN08=model;
