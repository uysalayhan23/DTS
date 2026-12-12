/* Interactive single-phase teaching geometry. Dimensionless, not manufacturer CAD.
   The electrical experiment remains an ideal imposed-flux, lossless B-H model. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabTransformerMesh=api;
})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 const palette={core:[125,146,158],primary:[207,117,47],secondary:[219,155,72],insulation:[232,224,184],terminal:[190,167,97],washer:[177,186,190],nut:[205,190,147]};
 const rad=x=>x*Math.PI/180;
 function mesh(explode=0,detail=false){
  if(!Number.isFinite(explode)||explode<0||explode>1)throw Error('Geçersiz ayırma');
  const faces=[],face=(part,vertices)=>faces.push({part,vertices});
  function box(part,x0,x1,y0,y1,z0,z1){
   const p=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
   for(const ids of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]])face(part,ids.map(i=>p[i]));
  }
  // Sixteen illustrative lamination slices, rectangular window and two limbs.
  for(let i=0;i<16;i++){
   const z=-.56+i*.07,e=z+.063;
   box('core',-1.65,1.65,1.05,1.55,z,e);box('core',-1.65,1.65,-1.55,-1.05,z,e);
   box('core',-1.65,-1.05,-1.05,1.05,z,e);box('core',1.05,1.65,-1.05,1.05,z,e);
  }
  // Rectangular annular coil cross sections: the hollow bobbin clears the limb.
  function collar(part,x,halfX,halfZ,wall,y0,y1){
   box(part,x-halfX,x+halfX,y0,y1,-halfZ,-halfZ+wall);
   box(part,x-halfX,x+halfX,y0,y1,halfZ-wall,halfZ);
   box(part,x-halfX,x-halfX+wall,y0,y1,-halfZ+wall,halfZ-wall);
   box(part,x+halfX-wall,x+halfX,y0,y1,-halfZ+wall,halfZ-wall);
  }
  for(const [part,x,shift] of [['primary',-1.35,-explode*1.25],['secondary',1.35,explode*1.25]]){
   // Lateral exploded view intentionally not a mechanical disassembly sequence.
   const c=x+shift;
   collar('insulation',c,.43,.69,.09,-.89,.89);
   for(let i=0;i<12;i++){const y=-.81+i*.147;collar(part,c,.59,.85,.14,y,y+.115);}
   // Two visible representative lead posts, at opposite ends of coil.
   for(const y of [-.83,.83]){
    box('terminal',c-.09,c+.09,y-.065,y+.065,.85,1.13);
    if(detail){
     // Hex nut and washer surround the representative post, with an open bore.
     function hardware(part,outer,inner,z0,z1,n){
      for(let j=0;j<n;j++){
       const a=2*Math.PI*j/n,b=2*Math.PI*(j+1)/n;
       const p=(r,t,z)=>[c+r*Math.cos(t),y+r*Math.sin(t),z];
       const A=p(outer,a,z0),B=p(outer,b,z0),C=p(outer,b,z1),D=p(outer,a,z1),
       E=p(inner,a,z0),F=p(inner,b,z0),G=p(inner,b,z1),H=p(inner,a,z1);
       face(part,[A,B,C,D]);face(part,[F,E,H,G]);face(part,[B,A,E,F]);face(part,[D,C,G,H]);
      }
     }
     hardware('washer',.185,.12,.99,1.025,16);
     hardware('nut',.17,.12,1.025,1.10,6);
    }
   }
  }
  return faces;
 }
 function camera(yaw,pitch){
  if(!Number.isFinite(yaw)||!Number.isFinite(pitch)||pitch<5||pitch>65)throw Error('Geçersiz kamera');
  const y=rad(yaw),p=rad(pitch),cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p);
  return ([x,h,z])=>{const u=cy*x+sy*z,w=-sy*x+cy*z;return [u,-(cp*h-sp*w),sp*h+cp*w];};
 }
 function project(faces,yaw=25,pitch=20){
  const tr=camera(yaw,pitch),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  return faces.map(f=>{
   const v=f.vertices.map(tr),n=cross(sub(v[1],v[0]),sub(v[2],v[0])),len=Math.hypot(...n);
   if(len<1e-10)return null;
   const light=.48+.52*Math.abs((-.35*n[0]-.65*n[1]+.67*n[2])/len);
   return {part:f.part,points:v.map(p=>p.slice(0,2)),depth:v.reduce((a,p)=>a+p[2],0)/v.length,color:'rgb('+palette[f.part].map(x=>Math.round(x*light)).join(',')+')'};
  }).filter(Boolean).sort((a,b)=>a.depth-b.depth);
 }
 function flux(c,r,s,on){
  if(!on||!c||!r||!s)return {active:false,direction:0,b:null,flux:null,current:null,strength:0,saturated:false};
  if(![s.b,s.flux,s.current,r.bPeak,c.knee].every(Number.isFinite)||r.bPeak<0)throw Error('Geçersiz akı durumu');
  return {active:true,direction:Math.sign(s.b),b:s.b,flux:s.flux,current:s.current,strength:r.bPeak>0?Math.min(1,Math.abs(s.b)/r.bPeak):0,saturated:c.mode==='nonlinear'&&Math.abs(s.b)>c.knee};
 }
 function fluxPath(direction,yaw,pitch){
  if(![-1,0,1].includes(direction))throw Error('Geçersiz yön');
  if(!direction)return [];
  const p=[[-1.35,1.3,0],[1.35,1.3,0],[1.35,-1.3,0],[-1.35,-1.3,0],[-1.35,1.3,0]];
  return (direction<0?p.slice().reverse():p).map(camera(yaw,pitch)).map(x=>x.slice(0,2));
 }
 return Object.freeze({mesh,project,flux,fluxPath});
});
