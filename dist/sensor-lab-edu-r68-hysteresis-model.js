/* R68-R7: educational sensor-distance Schmitt trigger, persistence filter and PLC sample model. */
(function(root){const api=(function makeModel(){
'use strict';
const defaults=Object.freeze({distance:5,amplitude:2,period:24,on:4,hysteresis:2,filter:3,scan:10,phase:0});
function simulate(input={}){
 const p={...defaults,...input};const {distance:d,amplitude:A,period:V,on:S,hysteresis:H,filter:F,scan:T,phase:P}=p;
 const bounds={distance:[0,20],amplitude:[0,10],period:[4,60],on:[1,15],hysteresis:[0,10],filter:[0,20],scan:[1,30],phase:[0,29]};
 for(const [k,[lo,hi]] of Object.entries(bounds))if(!Number.isInteger(p[k])||p[k]<lo||p[k]>hi)throw RangeError(k);
 if(P>=T)throw RangeError('phase');
 const off=S+H,horizon=V*4,rows=[];let sensor=false,di=false,pending=null,lastPLC=false,plc=false,physicalRises=0,physicalFalls=0,diRises=0,plcRises=0;
 for(let t=0;t<=horizon;t++){
  const x=Math.max(0,d+A*Math.sin(2*Math.PI*t/V));
  const prev=sensor;
  // A deterministic Schmitt trigger: at coincident thresholds equality retains state.
  if(x<S)sensor=true;else if(x>off)sensor=false;
  if(sensor&&!prev)physicalRises++;if(!sensor&&prev)physicalFalls++;
  // Symmetric persistence filter; a run must remain unchanged through the deadline.
  if(sensor===di)pending=null;
  else{
   if(pending===null||pending.value!==sensor)pending={value:sensor,start:t};
   if(t-pending.start>=F){di=sensor;pending=null;if(di)diRises++;}
  }
  const sampled=t>=P&&(t-P)%T===0;
  if(sampled){plc=di;if(plc&&!lastPLC)plcRises++;lastPLC=plc;}
  rows.push({t,x,sensor,di,plc,sampled,physicalRises,physicalFalls,diRises,plcRises});
 }
 return {params:p,off,horizon,rows,summary:{physicalRises,physicalFalls,diRises,plcRises}};
}
return Object.freeze({defaults,simulate});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68Hysteresis=api;})(globalThis);
