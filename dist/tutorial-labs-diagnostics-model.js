/* VISUAL11-A: evidence-based, balanced motor teaching scenarios. No physical fault simulation. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./tutorial-labs-dynamic-motor-model.js'):root.DTSDynamicMotor);if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabDiagnostics=api;})(typeof window==='object'?window:globalThis,function(M){'use strict';
const cases=Object.freeze({healthy:Object.freeze({}),undervoltage:Object.freeze({voltage:320}),overload:Object.freeze({load:15}),resistance:Object.freeze({R1:4})}),ids=Object.freeze(Object.keys(cases)),duration=20;
const config=id=>{if(!Object.hasOwn(cases,id))throw Error('Bilinmeyen sanal senaryo');return {...M.defaults,...cases[id]};};
const seal=s=>Object.freeze({...s,evidence:Object.freeze({...s.evidence})});
function create(id){config(id);return seal({id,on:false,omega:0,time:0,evidence:{},solved:false,repaired:false});}
function energize(s){if(s.on||s.time!==0||s.omega!==0)throw Error('Yeni kalkış için enerjisiz deney başlangıcına dönün');M.solve(config(s.id),s.omega,true);return seal({...s,on:true});}
function stop(s){return seal({...s,on:false});}
function reset(s){if(s.on)throw Error('Önce sanal enerjiyi kesin');return seal({...create(s.id),repaired:s.repaired});}
function run(s){if(!s.on||s.time!==0||s.omega!==0)throw Error('20 saniyelik deney yalnızca enerjili durgun başlangıçta yapılır');let x={time:s.time,omega:s.omega},c=config(s.id);for(let i=0;i<duration;i++)x=M.step(c,x,true,1);return seal({...s,...x});}
function measure(s,kind){const c=config(s.id);let reading;if(kind==='resistance'){if(s.on||s.omega!==0)throw Error('Direnç deneyi yalnız enerjisiz ve durgun sanal motorda');reading={value:2*c.R1,unit:'Ω'};}
 else if(kind==='voltage'){if(!s.on)throw Error('Sanal besleme açık değil');reading={value:M.solve(c,s.omega,true).voltage*Math.sqrt(3),unit:'V RMS'};}
 else if(kind==='running'){if(!s.on||s.time!==duration)throw Error('Önce enerjili 20 saniye deneyini tamamlayın');const r=M.solve(c,s.omega,true);reading={rpm:r.rpm,current:r.current,power:r.P,load:r.loadTorque,slip:r.slip,torque:r.torque};}
 else throw Error('Bilinmeyen ölçüm');return seal({...s,evidence:{...s.evidence,[kind]:Object.freeze(reading)}});}
function grade(s,answer){if(!ids.includes(answer))throw Error('Tanı seçin');if(!['resistance','voltage','running'].every(k=>Object.hasOwn(s.evidence,k)))return {status:'missing',state:s};if(answer!==s.id)return {status:'incorrect',state:seal({...s,solved:false})};return {status:'correct',state:seal({...s,solved:true})};}
function repair(s){if(s.on||!s.solved||s.id==='healthy')throw Error('Önce arızayı ölçümlerle teşhis edin ve sanal enerjiyi kesin');return seal({...create('healthy'),repaired:true});}
let ref;function reference(){if(!ref){let s=create('healthy');s=measure(s,'resistance');s=measure(energize(s),'voltage');s=measure(run(s),'running');ref=Object.freeze({...s.evidence.running,resistance:s.evidence.resistance.value,voltage:s.evidence.voltage.value});}return ref;}
function status(s){const r=M.solve(config(s.id),s.omega,s.on);return {time:s.time,rpm:r.rpm,on:s.on};}
return Object.freeze({ids,duration,create,energize,stop,reset,run,measure,grade,repair,reference,status});});
