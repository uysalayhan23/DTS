/* Model-linked motor cutaway: explicit 3D mesh, orthographic SVG projection.
   All geometry is illustrative and dimensionless; not manufacturer CAD. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabMotorMesh=api;
})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 const TAU=2*Math.PI,N=48,rad=d=>d*Math.PI/180,point=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z];
 const palette={stator:[118,144,160],rotor:[89,112,126],shaft:[178,194,204],bars:[206,122,54],rings:[184,100,38],winding:[224,153,68],bearing:[163,183,194],ball:[213,224,231]};
 function mesh(rotorAngle=0,explode=0,detail=false){
  if(!Number.isFinite(rotorAngle)||!Number.isFinite(explode)||explode<0||explode>1)throw Error('Geçersiz 3B görünüm');
  const faces=[],angle=rad(rotorAngle%360),shift=explode*2.4;
  const face=(part,vertices)=>faces.push({part,vertices});
  // Annular segment: oriented outer, inner, axial faces and cut boundaries.
  function ring(part,inner,outer,z0,z1,start,end,segments){
   for(let i=0;i<segments;i++){
    const a=start+(end-start)*i/segments,b=start+(end-start)*(i+1)/segments;
    const A=point(outer,a,z0),B=point(outer,b,z0),C=point(outer,b,z1),D=point(outer,a,z1);
    const E=point(inner,a,z0),F=point(inner,b,z0),G=point(inner,b,z1),H=point(inner,a,z1);
    face(part,[A,B,C,D]);if(inner>0)face(part,[F,E,H,G]);
    face(part,[B,A,E,F]);face(part,[D,C,G,H]);
    if(end-start<TAU-1e-8){if(i===0)face(part,[A,D,H,E]);if(i===segments-1)face(part,[B,F,G,C]);}
   }
  }
  // Remove a 90-degree wedge to expose the bore and squirrel cage.
  ring('stator',1.12,1.62,-1,1,rad(45),rad(315),36);
  for(let i=0;i<18;i++){
   const a=rad(52.5+i*15);
   ring('winding',1.06,1.15,-1.09,1.09,a-rad(3),a+rad(3),1);
  }
  ring('rotor',.20,.91,-.92+shift,.92+shift,angle,angle+TAU,N);
  ring('shaft',0,.20,-1.64+shift,1.64+shift,angle,angle+TAU,24);
  ring('rings',.76,.99,-1.04+shift,-.94+shift,angle,angle+TAU,N);
  ring('rings',.76,.99,.94+shift,1.04+shift,angle,angle+TAU,N);
  for(let i=0;i<24;i++){
   const a=angle+i*TAU/24;
   ring('bars',.89,.97,-.98+shift,.98+shift,a-rad(2),a+rad(2),1);
  }
  if(detail){
   // Two illustrative bearing assemblies on the shaft. In exploded view they
   // move with the rotor group for inspection, not a real service sequence.
   for(const z of [-1.24+shift,1.24+shift]){
    ring('bearing',.20,.26,z-.09,z+.09,0,TAU,32);
    ring('bearing',.37,.44,z-.09,z+.09,0,TAU,32);
    for(let i=0;i<10;i++){
     const a=angle+i*TAU/10,c=point(.315,a,z),r=.055;
     const p=[[c[0]+r,c[1],z],[c[0],c[1]+r,z],[c[0]-r,c[1],z],[c[0],c[1]-r,z],[c[0],c[1],z+r],[c[0],c[1],z-r]];
     for(let j=0;j<4;j++){face('ball',[p[j],p[(j+1)%4],p[4]]);face('ball',[p[(j+1)%4],p[j],p[5]]);}
    }
   }
  }
  return faces;
 }
 function project(faces,yaw=0,pitch=20){
  if(!Number.isFinite(yaw)||!Number.isFinite(pitch)||pitch<5||pitch>65)throw Error('Geçersiz kamera');
  const y=rad(yaw),p=rad(pitch),cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p);
  const transform=([x,h,z])=>{const u=cy*x+sy*z,w=-sy*x+cy*z;return [u,cp*h-sp*w,sp*h+cp*w];};
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((v,i)=>v-b[i]);
  return faces.map(f=>{
   const vertices=f.vertices.map(transform),n=cross(sub(vertices[1],vertices[0]),sub(vertices[2],vertices[0])),len=Math.hypot(...n);
   if(len<1e-10)return null;
   const light=Math.max(.28,.45+.55*Math.abs((n[0]*-.35+n[1]*.65+n[2]*.67)/len));
   return {part:f.part,depth:vertices.reduce((s,v)=>s+v[2],0)/vertices.length,
    points:vertices.map(v=>[v[0],-v[1]]),color:'rgb('+palette[f.part].map(v=>Math.round(v*light)).join(',')+')'};
  }).filter(Boolean).sort((a,b)=>a.depth-b.depth);
 }
 return Object.freeze({mesh,project});
});
