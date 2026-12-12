/* VISUAL08-A ideal independent voltage probes. Existing wiring solver owns
   topology and energization. No measurement of resistance or real equipment. */
(function(root,factory){
 const api=factory(typeof module==='object'&&module.exports?require('./tutorial-labs-terminal-trace-model.js'):root.DTSLabTerminalTrace);
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabWiringMeter=api;
})(typeof window==='object'?window:globalThis,function(T){
 'use strict';
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]);
 const reject=reason=>({ok:false,reason,rms:null,angleDeg:null,vector:null,peak:null});
 function measure(m,red,black){
  const pins=m.terminals;
  if(!pins.includes(red)||!pins.includes(black))return reject('probe');
  const s=m.status();if(!s.ready)return reject('invalid-circuit');if(!s.energized)return reject('off');
  const trace=T.analyze(pins,m.wires),net=p=>trace.groupOf(p).members[0],pv=new Map(),sv=new Map();
  let map=pv,reference;
  if(m.kind==='motor'){
   const lines=['L1','L2','L3'].map(net),u=m.config.supply/Math.sqrt(3);
   lines.forEach((p,i)=>pv.set(p,[u*Math.cos(-i*2*Math.PI/3),u*Math.sin(-i*2*Math.PI/3)]));
   if(s.topology==='star'){
    const common=['U1','U2','V1','V2','W1','W2'].map(net).find(p=>!lines.includes(p));
    pv.set(common,[0,0]);
   }
   reference=sub(pv.get(lines[0]),pv.get(lines[1]));
  }else if(m.kind==='transformer'){
   const primary=p=>['L','N','P1','P2'].includes(p);
   if(primary(red)!==primary(black))return reject('isolated');
   pv.set(net('L'),[230,0]);pv.set(net('N'),[0,0]);reference=[230,0];
   const sign=net('P1')===net('L')?1:-1;
   const edges=[['X1','X2'],['Y1','Y2']].map(([a,b])=>[net(a),net(b)]);
   sv.set(net('A'),[0,0]);
   for(let pass=0;pass<3;pass++)for(const [a,b] of edges){
    if(sv.has(a)&&!sv.has(b))sv.set(b,sub(sv.get(a),[12*sign,0]));
    else if(sv.has(b)&&!sv.has(a))sv.set(a,add(sv.get(b),[12*sign,0]));
   }
   map=primary(red)?pv:sv;
  }else return reject('invalid-circuit');
  const a=map.get(net(red)),b=map.get(net(black));if(!a||!b)return reject('floating');
  const vector=sub(a,b),rms=Math.hypot(...vector);
  if(rms<1e-8)return {ok:true,reason:'zero-voltage',rms:0,angleDeg:null,vector:[0,0],peak:0,sameNet:net(red)===net(black)};
  const deg=(Math.atan2(vector[1],vector[0])-Math.atan2(reference[1],reference[0]))*180/Math.PI;
  let angleDeg=((deg+180)%360+360)%360-180;if(Math.abs(angleDeg)<1e-8)angleDeg=0;
  return {ok:true,reason:'measured',rms,angleDeg,vector,peak:rms*Math.SQRT2,sameNet:false};
 }
 return Object.freeze({measure});
});
