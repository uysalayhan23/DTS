/* Existing motor workshop: sampled start-up trajectory and energy accounting.
   Quasi-steady RMS model, not electromagnetic inrush or a thermal model. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./tutorial-labs-dynamic-motor-model.js'));
  else root.DTSLabStartup=factory(root.DTSDynamicMotor);
})(typeof window==='object'?window:globalThis,function(M){
  'use strict';
  function run(config,duration){
    if(![1,2,5].includes(duration))throw Error('Deney süresi 1, 2 veya 5 saniye olmalı.');
    const c={...config},ws=M.synchronous(c);
    if(c.voltage<=0)throw Error('Kalkış deneyi için pozitif sanal besleme gerekir.');
    let state={omega:0,time:0},energy={input:0,stator:0,core:0,rotor:0,load:0,friction:0};
    const points=[],dt=.05,count=Math.round(duration/dt);
    function sample(s){
      const r=M.solve(c,s.omega,true);
      return {time:s.time,rpm:r.rpm,slip:r.slip,current:r.current,torque:r.torque,
        opposing:r.loadTorque+r.frictionTorque,net:r.netTorque,kinetic:c.J*s.omega**2/2};
    }
    points.push(sample(state));
    for(let i=0;i<count;i++){
      const mid=M.step(c,state,true,dt/2),r=M.solve(c,mid.omega,true);
      state=M.step(c,mid,true,dt/2);
      // Midpoint quadrature over the explicitly bounded output intervals.
      energy.input+=r.P*dt;energy.stator+=r.statorCopper*dt;energy.core+=r.coreLoss*dt;
      energy.rotor+=r.rotorCopper*dt;energy.load+=r.loadTorque*mid.omega*dt;
      energy.friction+=r.frictionTorque*mid.omega*dt;
      points.push(sample(state));
    }
    const start=points[0],end=points.at(-1),target=.9*ws*60/(2*Math.PI);
    const crossing=points.find(p=>p.rpm>=target);
    const accounted=energy.stator+energy.core+energy.rotor+energy.load+energy.friction+end.kinetic;
    return {duration,dt,points,start,end,target,first90:crossing?crossing.time:null,
      peakSampledCurrent:Math.max(...points.map(p=>p.current)),
      energy:{...energy,kinetic:end.kinetic,accounted,residual:energy.input-accounted}};
  }
  return Object.freeze({run});
});
