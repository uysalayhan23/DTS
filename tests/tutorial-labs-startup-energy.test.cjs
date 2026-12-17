'use strict';
function verify(M,A){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const near=(a,b,t=1e-7)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
 const c={...M.defaults},snapshot=JSON.stringify(c),healthy=A.run(c,2);
 check(JSON.stringify(c)===snapshot,'configuration unchanged');
 check(healthy.points.length===41&&near(healthy.end.time,2),'50 ms samples');
 check(near(healthy.start.slip,1)&&healthy.start.rpm===0,'stationary start');
 const start=M.solve(c,0,true);check(near(start.current,healthy.start.current)&&near(start.torque,healthy.start.torque),'original solver RMS and torque');
 check(healthy.end.rpm>healthy.start.rpm,'accelerates');
 check(healthy.points.every(p=>p.slip>=0&&p.slip<=1&&Number.isFinite(p.current)),'physical speed range');
 check(near(healthy.energy.kinetic,c.J*(healthy.end.rpm*Math.PI/30)**2/2),'kinetic identity');
 check(Math.abs(healthy.energy.residual)<.03*healthy.energy.input,'midpoint energy approximation');
 check(healthy.energy.accounted===healthy.energy.stator+healthy.energy.core+healthy.energy.rotor+healthy.energy.load+healthy.energy.friction+healthy.energy.kinetic,'balance components');
 const blocked=A.run({...c,load:500},1);
 check(blocked.points.every(p=>p.rpm===0&&p.slip===1),'no self start');
 check(blocked.energy.load===0&&blocked.energy.friction===0&&blocked.energy.kinetic===0,'stationary mechanical energy');
 check(blocked.energy.input>0&&blocked.energy.rotor>0,'locked rotor electric loss');
 check(Math.abs(blocked.energy.residual)<1e-7*blocked.energy.input,'stationary balance');
 check(blocked.first90===null,'not reached');
 const heavy=A.run({...c,J:1.6},2);
 check(heavy.end.rpm<healthy.end.rpm,'inertia comparison');
 for(const r of [healthy,blocked,heavy]){
  check(r.points.every((p,i)=>i===0||p.time>r.points[i-1].time),'monotonic time');
  check(r.peakSampledCurrent>=r.start.current,'sample maximum');
  check(['input','stator','core','rotor','load','friction','kinetic'].every(k=>Number.isFinite(r.energy[k])&&r.energy[k]>=0),'finite nonnegative energy');
 }
 for(const [cfg,t] of [[{...c,voltage:0},1],[{...c,J:0},1],[c,0],[c,3]]){
  let thrown=false;try{A.run(cfg,t)}catch{thrown=true}check(thrown,'invalid input rejected');
 }
 if(healthy.first90!==null){const i=healthy.points.findIndex(p=>p.time===healthy.first90);check(healthy.points[i].rpm>=healthy.target&&(!i||healthy.points[i-1].rpm<healthy.target),'first sampled threshold');}
 return {assertions:n,healthy:{startA:healthy.start.current,endRpm:healthy.end.rpm,energy:healthy.energy},blocked:{rpm:blocked.end.rpm,input:blocked.energy.input,rotor:blocked.energy.rotor},heavy:{rpm:heavy.end.rpm}};
}
if(typeof module!=='undefined'&&module.exports)console.log(JSON.stringify(verify(require('../dist/tutorial-labs-dynamic-motor-model.js'),require('../dist/tutorial-labs-startup-model.js')),null,2));
