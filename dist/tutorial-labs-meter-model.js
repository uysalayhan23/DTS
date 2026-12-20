/* VISUAL09-A: ideal high impedance virtual RMS voltmeter; no topology mutation.
   Independent probe endpoints; isolated domains have no defined common reference. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabMeter=api})(typeof window==='object'?window:globalThis,function(){'use strict';
const L=['L1','L2','L3'],O=['a','b','c'],P=[['U1','U2'],['V1','V2'],['W1','W2']],S=[['u1','u2'],['v1','v2'],['w1','w2']];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],scale=(a,k)=>a.map(v=>v*k),side=x=>/^[A-Z]/.test(x)?'primary':'secondary';
const reject=reason=>({ok:false,reason,rms:null,angleDeg:null,vector:null});
function measure(m,red,black){const pins=m.terminals;if(!pins.includes(red)||!pins.includes(black))return reject('probe');const s=m.status();if(!s.ready)return reject('invalid-circuit');if(!s.energized)return reject('off');if(side(red)!==side(black))return reject('isolated');
 const parent=new Map(pins.map(p=>[p,p]));const find=p=>{while(parent.get(p)!==p)p=parent.get(p);return p};for(const w of m.wires)parent.set(find(w.a),find(w.b));
 const pn=L.map(find),on=O.map(find),pw=P.map(w=>w.map(find)),sw=S.map(w=>w.map(find));const phase=m.config.supply/Math.sqrt(3),pv=new Map(pn.map((id,i)=>[id,[phase*Math.cos(-i*2*Math.PI/3),phase*Math.sin(-i*2*Math.PI/3)]]));
 if(s.primary==='Y'){const common=pw.flat().find(n=>!pn.includes(n));pv.set(common,[0,0])}
 const induced=pw.map(([a,b])=>scale(sub(pv.get(a),pv.get(b)),.1)),sv=new Map([[on[0],[0,0]]]);
 for(let pass=0;pass<4;pass++)for(const [i,[a,b]] of sw.entries()){if(sv.has(a)&&!sv.has(b))sv.set(b,sub(sv.get(a),induced[i]));else if(sv.has(b)&&!sv.has(a))sv.set(a,add(sv.get(b),induced[i]))}
 const map=side(red)==='primary'?pv:sv,a=map.get(find(red)),b=map.get(find(black));if(!a||!b)return reject('floating');const vector=sub(a,b),rms=Math.hypot(...vector);if(rms<1e-8)return {ok:true,reason:'same-potential',rms:0,angleDeg:null,vector:[0,0]};
 const ref=s.primaryLineVectors[0],deg=(Math.atan2(vector[1],vector[0])-Math.atan2(ref[1],ref[0]))*180/Math.PI;let angleDeg=((deg+180)%360+360)%360-180;if(Math.abs(angleDeg-180)<1e-8||Math.abs(angleDeg+180)<1e-8)angleDeg=-180;if(Math.abs(angleDeg)<1e-8)angleDeg=0;return {ok:true,reason:'measured',rms,angleDeg,vector};}
return Object.freeze({measure});});
