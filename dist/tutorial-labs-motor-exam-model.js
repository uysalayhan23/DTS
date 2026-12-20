/* VISUAL12-A: local formative assessment, based on the accepted VISUAL11-A model. */
(function(root,factory){const req=typeof module==='object'&&module.exports;const api=factory(req?require('./tutorial-labs-diagnostics-model.js'):root.DTSLabDiagnostics,req?require('./tutorial-labs-dynamic-motor-model.js'):root.DTSDynamicMotor);if(req)module.exports=api;else root.DTSMotorExam=api;})(typeof window==='object'?window:globalThis,function(D,M){'use strict';
const faults=['undervoltage','overload','resistance'],permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],keys=['resistance','voltage','running'],copy=x=>JSON.parse(JSON.stringify(x));
const ready=s=>!s.on&&keys.every(k=>Object.hasOwn(s.evidence,k))&&s.time===D.duration;
function create(seed=0){if(!Number.isSafeInteger(seed)||seed<0)throw Error('Geçersiz sınav dizisi');const order=permutations[seed%6].map(i=>faults[i]);let index=0,stage='collect',state=D.create(order[0]),feedback=null,history=[];const reference=D.reference(),synchronousRPM=M.synchronous(M.defaults)*60/(2*Math.PI);
 function allowed(){const active=stage==='collect'||stage==='verify';return {resistance:active&&!state.on&&state.omega===0,on:active&&!state.on&&state.time===0&&state.omega===0,off:active&&state.on,voltage:active&&state.on,run:active&&state.on&&state.time===0&&state.omega===0,running:active&&state.on&&state.time===D.duration,reset:active&&!state.on,submit:stage==='collect'&&ready(state),repair:stage==='review'&&!state.on&&state.solved,verify:stage==='verify'&&ready(state),advance:stage==='review'||stage==='verified'};}
 function view(){const status=D.status(state);return copy({number:Math.min(index+1,order.length),total:order.length,stage,on:state.on,time:status.time,rpm:status.rpm,evidence:state.evidence,reference,synchronousRPM,feedback,completed:history.length,earned:history.reduce((s,x)=>s+x.points.total,0),max:order.length*100,can:allowed()});}
 function act(k,arg){const can=allowed();if(!Object.hasOwn(can,k)||!can[k])throw Error('Bu adım için önce gerekli ölçüm ve sanal enerji koşullarını tamamlayın.');if(k!=='submit'&&arg!==undefined)throw Error('Bu adım ek parametre kabul etmez.');
  if(keys.includes(k))state=D.measure(state,k);
  else if(k==='on')state=D.energize(state);else if(k==='off')state=D.stop(state);else if(k==='run')state=D.run(state);else if(k==='reset')state=D.reset(state);
  else if(k==='submit'){
   if(!arg||!D.ids.includes(arg.diagnosis)||typeof arg.slip!=='number'||!Number.isFinite(arg.slip)||arg.slip<0||arg.slip>100)throw Error('Geçerli tanı ve 0–100 arasında kayma yüzdesi girin.');
   const g=D.grade(state,arg.diagnosis);if(g.status==='missing')throw Error('Ölçüm eksik');const actual=100*state.evidence.running.slip,diagnosis=g.status==='correct'?30:0,calculation=Math.abs(actual-arg.slip)<=.1+1e-12?20:0;feedback={number:index+1,expected:order[index],submitted:{diagnosis:arg.diagnosis,slip:arg.slip},observed:copy(state.evidence),actualSlip:actual,points:{evidence:30,diagnosis,calculation,verification:0,total:30+diagnosis+calculation}};state=g.state;stage='review';
  }else if(k==='repair'){state=D.repair(state);stage='verify';}
  else if(k==='verify'){
   const e=state.evidence;const metrics={resistance:e.resistance.value,voltage:e.voltage.value,rpm:e.running.rpm,current:e.running.current,power:e.running.power,load:e.running.load,slip:e.running.slip,torque:e.running.torque};const near=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b));if(!Object.entries(metrics).every(([n,x])=>near(x,reference[n])))throw Error('Sağlıklı referans yeniden doğrulanamadı.');const g=D.grade(state,'healthy');if(g.status!=='correct')throw Error('Sağlıklı doğrulama başarısız.');state=g.state;feedback={...feedback,verified:copy(e),points:{...feedback.points,verification:20,total:feedback.points.total+20}};stage='verified';
  }else if(k==='advance'){history.push(copy(feedback));index++;if(index===order.length){stage='done';feedback=null;}else{state=D.create(order[index]);stage='collect';feedback=null;}}
  return view();
 }
 function report(){if(stage!=='done')throw Error('Önce üç görevi tamamlayın.');const earned=history.reduce((s,x)=>s+x.points.total,0);return copy({schema:1,assessment:'DTS VISUAL12-A motor uygulama sınavı',model:'VISUAL11-A / VISUAL10-A dengeli sanal model',earned,max:300,percent:earned/3,cases:history});}
 return Object.freeze({view,act,report});
}
return Object.freeze({create});});
