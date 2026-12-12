/* SEN14 R68-R8: two-wire compliance and conditional current-limit demonstration. Educational only. */
(function(root){const api=(function makeModel(){
 'use strict';
 const defaults=Object.freeze({level:100,supply:24,length:200,area:0.5,temp:20,burden:250,txMin:10,extra:2,connected:true,policy:'invalid'});
 function solve(input={}){
  const p={...defaults,...input};
  const bounds={level:[0,100],supply:[0,36],length:[0,2000],area:[.1,2.5],temp:[-20,100],burden:[50,750],txMin:[5,15],extra:[0,5]};
  for(const [k,[l,h]] of Object.entries(bounds))if(!Number.isFinite(p[k])||p[k]<l||p[k]>h)throw RangeError(k);
  if(typeof p.connected!=='boolean'||!['invalid','limited'].includes(p.policy))throw RangeError('policy or connection');
  const rho=.0175*(1+.00393*(p.temp-20)),wire=2*p.length*rho/p.area,load=wire+p.burden;
  const command=4+.16*p.level,required=p.txMin+p.extra+command*load/1000,margin=p.supply-required;
  const available=Math.max(0,p.supply-p.txMin-p.extra);
  const ceiling=1000*available/load;
  const compliant=p.connected&&margin>=-1e-9;
  const status=!p.connected?'open':p.supply<p.txMin+p.extra?'unpowered':compliant?'regulated':'compliance';
  // Outside compliance actual transmitter behavior is unspecified. Optional bounded current is a hypothetical circuit, not a device prediction.
  const current=status==='open'?0:status==='unpowered'?null:compliant?command:p.policy==='limited'?Math.min(command,ceiling):null;
  const receiverV=current===null?null:current*p.burden/1000,wireV=current===null?null:current*wire/1000;
  const txV=current===null||status==='open'?null:p.supply-p.extra-receiverV-wireV;
  const indicated=current!==null&&current>=4-1e-9&&current<=20+1e-9?Math.max(0,Math.min(100,(current-4)/.16)):null;
  const error=indicated===null?null:indicated-p.level;
  const maxLoad=available/.020,remaining=maxLoad-p.burden, maxLength=remaining<0?null:remaining*p.area/(2*rho);
  return {params:p,rho,wire,load,command,required,margin,ceiling,compliant,status,current,receiverV,wireV,txV,indicated,error,maxLength,fullSpan:available>=.020*load-1e-9};
 }
 function sweep(p={}){return Array.from({length:101},(_,level)=>solve({...p,level}));}
 return Object.freeze({defaults,solve,sweep});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68Loop=api;})(globalThis);
