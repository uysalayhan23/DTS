(function(root){'use strict';
const common=typeof module==='object'&&module.exports;
const P=common?require('./sensor-lab-sen09c-model.js'):root.SEN09C;
const D=common?require('./sensor-lab-sen10-model.js'):root.SEN10;
// LT measurement loop replaces the three canonical LT connections. PT/FT/AO stay on SEN09C.
const processPairs=P.pairs.filter(p=>!P.channels.L.pairs.some(q=>D.key(...p)===D.key(...q)));
function initial(){return {plant:P.initial(),settings:P.defaults(),meter:D.defaults(),plantWires:processPairs.map(p=>p.slice()),meterWires:D.ready(),events:[],trend:[]};}
function evaluate(s,{reset=false}={}){
 const c={...s.meter,level:s.plant.level,pressure:s.plant.level*.0980665,pumpHz:0,flow:0};
 const pre=D.evaluate(c,s.meterWires);
 // Standalone calibration, bad measurement circuit or implausible LT/PT correlation inhibit this training plant.
 const ptWiring=P.wiring(s.plantWires);
 const ptValid=ptWiring.ok.P&&!ptWiring.bad.length&&!s.settings.failP;
 const measured=pre.raw===null?null:pre.raw/27648*100;
 const mismatch=ptValid&&measured!==null&&Math.abs(measured-s.plant.level)>5;
 const inhibit=c.mode!=='tx'||pre.raw===null||mismatch;
 const plantWires=[...s.plantWires,...(inhibit?[]:P.channels.L.pairs.map(p=>p.slice()))];
 // Automatic demand comes from measured LT (not the simulated physical tank level).
 const demand=s.settings.mode==='auto'?(measured===null?s.plant.demand:measured<=30?true:measured>=70?false:s.plant.demand):!!s.settings.run;
 const settings={...s.settings,mode:'manual',run:demand,failL:!!s.settings.failL||inhibit};
 const plant=P.evaluate(s.plant,settings,plantWires,{reset});
 if(!inhibit&&!s.settings.failL&&!plant.bad.length)plant.sig.L={value:measured,mA:pre.actual,raw:pre.raw};
 const meter=D.evaluate({...c,pumpHz:plant.hz,flow:plant.flow},s.meterWires);
 if(!ptValid)meter.diagnostics=meter.diagnostics.filter(x=>!x.startsWith('LT/PT'));
 return {...s,plant,measurement:meter,inhibit,mismatch,ptValid,plantWiresEffective:plantWires,settingsEffective:settings};
}
function update(s,action,fn,reset=false){const e=evaluate(fn(s),{reset});return {...e,events:D.record(s.events,e.plant.t,action,e.measurement)}}
function advance(s,dt=1){if(!Number.isInteger(dt)||dt<1||dt>10)throw Error('1–10 s');let e=s;for(let i=0;i<dt;i++){e=evaluate(e);e=evaluate({...e,plant:P.step(e.plant,e.settingsEffective,e.plantWiresEffective,1)});e={...e,trend:[...e.trend,{t:e.plant.t,level:e.plant.level,pressure:e.plant.pressure,flow:e.plant.flow,hz:e.plant.hz,measured:e.measurement.raw===null?null:e.measurement.raw/27648*100}].slice(-120)}}return {...e,events:D.record(s.events,e.plant.t,'Zaman adımı '+dt+' s',e.measurement)}}
function toggleWire(w,a,b,terminals){if(a===b||!terminals.includes(a)||!terminals.includes(b))throw Error('Geçersiz uç');const k=D.key(a,b);return w.some(p=>D.key(...p)===k)?w.filter(p=>D.key(...p)!==k):[...w,[a,b]]}
const api={initial,evaluate,update,advance,toggleWire,processPairs,processTerminals:[...new Set(processPairs.flat())],meterTerminals:D.terminals};if(common)module.exports=api;else root.SEN11=api;
})(globalThis);
