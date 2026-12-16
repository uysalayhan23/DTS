/* DTS ANA Energy08: read-only phasor observation; never changes solver state. */
(function(root){'use strict';
 const finite=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite);
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], magnitude=v=>Math.hypot(...v);
 const instant=(v,theta)=>Math.SQRT2*(v[0]*Math.cos(theta)-v[1]*Math.sin(theta));
 function snapshot(project,byId,state){
  const parts=project.components||[],source=parts.filter(c=>c.typeId==='supply-1p');
  if(project.tutorialLesson||source.length!==1||!state||parts.some(c=>c!==source[0]&&!['resistor','capacitor','reactor'].includes(byId[c.typeId]?.kind)))return null;
  const g=source[0],v1=state.voltages.get(state.pin(g,'L')),v2=state.voltages.get(state.pin(g,'N'));
  if(!finite(v1)||!finite(v2))return null;
  const voltage=sub(v1,v2),elements=[];
  for(const c of parts.filter(c=>c!==g)){
   const kind=byId[c.typeId]?.kind,bs=state.branches.filter(b=>b.c===c);
   if(bs.length!==1)return null;
   const b=bs[0],a=state.voltages.get(b.a),z=state.voltages.get(b.b),i=state.signedCurrent(b,state.voltages);
   if(!finite(a)||!finite(z)||!finite(i)||((kind==='capacitor'||kind==='reactor')&&!b.role.endsWith('-ac')))return null;
   elements.push({id:c.id,kind,voltage:sub(a,z),current:[...i],value:kind==='resistor'?b.r:b.value});
  }
  const wires=project.wires.map(w=>({id:w.id,current:w._flowCertainty==='exact'&&Number.isFinite(w._flowCurrentRe)&&Number.isFinite(w._flowCurrentIm)?[w._flowCurrentRe,w._flowCurrentIm]:w._flowCertainty==='exact'&&!w._flowActive?[0,0]:null}));
  // Derive source current from the actual signed cut currents at its L terminal.
  let input=[0,0];
  for(let n=0;n<wires.length;n++){const w=project.wires[n],i=wires[n].current;let sign=w.from?.c===g.id&&w.from.p==='L'?1:w.to?.c===g.id&&w.to.p==='L'?-1:0;if(sign){if(!i)return null;input=[input[0]+sign*i[0],input[1]+sign*i[1]]}}
  // Scope taps are passive observations of the same node solution, not new branches.
  // A wholly floating island has no source-referenced voltage: never publish its arbitrary numerical zero.
  const connected=new Set([state.pin(g,'L'),state.pin(g,'N')]),adj=new Map();
  for(const b of state.branches){for(const [a,z] of [[b.a,b.b],[b.b,b.a]]){if(!adj.has(a))adj.set(a,[]);adj.get(a).push(z)}}
  const queue=[...connected];for(let n=0;n<queue.length;n++)for(const z of adj.get(queue[n])||[])if(!connected.has(z)){connected.add(z);queue.push(z)}
  const terminals=[];for(const c of parts){for(const p of byId[c.typeId]?.pins||[]){const node=state.pin(c,p.id),v=state.voltages.get(node);terminals.push({key:JSON.stringify([c.id,p.id]),componentId:c.id,componentType:c.typeId,pinId:p.id,label:String(c.ref||c.id)+' · '+String(p.label||p.id),voltage:connected.has(node)&&finite(v)?sub(v,v2):null})}}
  return {frequencyHz:50,voltage,input,elements,wires,terminals,sourceId:g.id};
 }
 function sample(model,theta){if(!model||!Number.isFinite(theta))return null;
  const u=instant(model.voltage,theta),i=instant(model.input,theta);
  const elements=model.elements.map(e=>{const v=instant(e.voltage,theta),a=instant(e.current,theta),energy=e.kind==='capacitor'?.5*e.value*v*v:e.kind==='reactor'?.5*e.value*a*a:0;return {...e,v,a,power:v*a,energy}});
  const P=model.voltage[0]*model.input[0]+model.voltage[1]*model.input[1],Q=model.voltage[1]*model.input[0]-model.voltage[0]*model.input[1],S=magnitude(model.voltage)*magnitude(model.input);
  return {u,i,P,Q,S,pf:S>1e-9?P/S:null,phaseDeg:S>1e-9?Math.atan2(Q,P)*180/Math.PI:null,sourcePower:u*i,elements,wires:model.wires.map(w=>({...w,instant:w.current?instant(w.current,theta):null}))};
 }
 const api={snapshot,sample,instant,magnitude};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSRLCVisualModel=api;
})(typeof window==='undefined'?globalThis:window);
