/* VISUAL16-C: controlled comparison of two existing lossless open-circuit solutions. */
(function(root,factory){const common=typeof module==='object'&&module.exports;const api=factory(common?require('./tutorial-labs-magnetics-model.js'):root.DTSLabMagnetics,common?require('./tutorial-labs-visual16-magnetic-energy-model.js'):root.DTSLabVisual16Magnetic);if(common)module.exports=api;else root.DTSLabVisual16Causal=api;})(typeof window==='object'?window:globalThis,function(M,H){'use strict';
const cache=new WeakMap();
function solve(reference,trial,secondaryTurns){if(!Number.isInteger(secondaryTurns)||secondaryTurns<1||secondaryTurns>2000)throw Error('Sekonder sarım sayısı 1–2000 tam sayı olmalı.');
 const one=c=>{const config=Object.freeze({...c}),h=H.solve(config);return {config,h,metrics:Object.freeze({...h,turns:config.turns,voltage:config.voltage,vf:config.voltage/config.frequency,voltsPerTurn:config.voltage/config.turns,secondaryRms:config.voltage/config.turns*secondaryTurns,knee:config.knee})};};
 const a=one(reference),b=one(trial),r=Object.freeze({a:a.metrics,b:b.metrics,secondaryTurns});cache.set(r,{a,b});return r;
}
function sample(r,phase,polarity=1){const pair=cache.get(r);if(!pair||![1,-1].includes(polarity)||!Number.isFinite(phase)||phase<0||phase>1)throw Error('Geçersiz deney, faz veya prob yönü');const one=({config,h})=>{const s=H.sample(h,phase),v=s.voltage/config.turns;return Object.freeze({...s,turns:config.turns,voltagePerTurn:v,dFluxDt:v,secondaryVoltage:polarity*r.secondaryTurns*v});};return Object.freeze({a:one(pair.a),b:one(pair.b)});}
return Object.freeze({solve,sample});});
