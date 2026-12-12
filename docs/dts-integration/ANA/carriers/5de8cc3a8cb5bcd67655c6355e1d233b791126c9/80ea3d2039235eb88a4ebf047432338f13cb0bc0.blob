/* Shared offline teaching mesh renderer: perspective and material lighting.
   SVG painter ordering is approximate; not a ray tracer or depth-buffer renderer. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabMeshRender=api;})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 const materials=Object.freeze({
 stator:[118,144,160,.38,32],rotor:[89,112,126,.38,32],shaft:[178,194,204,.72,58],bars:[206,122,54,.56,42],rings:[184,100,38,.52,38],winding:[224,153,68,.25,18],bearing:[163,183,194,.7,52],ball:[213,224,231,.8,64],
 core:[125,146,158,.28,24],primary:[207,117,47,.35,28],secondary:[219,155,72,.35,28],insulation:[232,224,184,.04,8],terminal:[190,167,97,.55,35],washer:[177,186,190,.62,45],nut:[205,190,147,.52,35]
 });
 const rad=x=>x*Math.PI/180,sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),unit=a=>{const n=Math.hypot(...a);return n>1e-12?a.map(x=>x/n):null;},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const light=unit([-.45,.65,.9]);
 function camera(yaw,pitch,mode='perspective'){
  if(!Number.isFinite(yaw)||!Number.isFinite(pitch)||pitch<5||pitch>65||!['perspective','orthographic'].includes(mode))throw Error('Geçersiz kamera');
  const y=rad(yaw),p=rad(pitch),cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p),distance=10;
  const transform=([x,h,z])=>{const u=cy*x+sy*z,w=-sy*x+cy*z;return [u,cp*h-sp*w,sp*h+cp*w];};
  const flatten=([x,y,z])=>{if(![x,y,z].every(Number.isFinite)||distance-z<.5)throw Error('Kamera yakın düzlemi dışında');const k=mode==='perspective'?distance/(distance-z):1;return [x*k,-y*k];};
  return {transform,flatten,point:v=>flatten(transform(v)),distance};
 }
 function shade(part,normal,center,distance){
  const m=materials[part];if(!m||!normal)throw Error('Geçersiz yüzey malzemesi');
  const view=unit([-center[0],-center[1],distance-center[2]]);
  if(!view)throw Error('Geçersiz görüş');
  // Existing meshes are two-sided teaching surfaces; orient lighting to viewer.
  const n=dot(normal,view)<0?normal.map(x=>-x):normal;
  const half=unit(light.map((v,i)=>v+view[i]));
  const diffuse=.34+.60*Math.max(0,dot(n,light)),spec=half?m[3]*Math.pow(Math.max(0,dot(n,half)),m[4]):0;
  return 'rgb('+m.slice(0,3).map(v=>Math.round(Math.min(255,v*diffuse+255*spec))).join(',')+')';
 }
 function project(faces,yaw,pitch,mode){
  const c=camera(yaw,pitch,mode);
  return faces.map(f=>{
   const v=f.vertices.map(c.transform),n=unit(cross(sub(v[1],v[0]),sub(v[2],v[0])));
   if(!n)return null;
   const center=[0,1,2].map(i=>v.reduce((s,p)=>s+p[i],0)/v.length);
   return {part:f.part,depth:center[2],points:v.map(c.flatten),color:shade(f.part,n,center,c.distance)};
  }).filter(Boolean).sort((a,b)=>a.depth-b.depth);
 }
 return Object.freeze({camera,project,shade});
});
