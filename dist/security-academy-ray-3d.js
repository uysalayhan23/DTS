/* Reusable offline SEC ray renderer, educational solids and materials. */
(function(root){'use strict';
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>mul(a,1/Math.hypot(...a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const materials={base:{rgb:[.12,.18,.22],spec:.18},copper:{rgb:[.64,.30,.10],spec:.65},silver:{rgb:[.65,.72,.77],spec:.85},steel:{rgb:[.27,.34,.39],spec:.55},poly:{rgb:[.08,.25,.23],spec:.16},white:{rgb:[.76,.80,.77],spec:.22},floor:{rgb:[.54,.60,.64],spec:.04},red:{rgb:[.60,.045,.035],spec:.28},black:{rgb:[.025,.032,.035],spec:.12},pcb:{rgb:[.035,.23,.12],spec:.18},lens:{rgb:[.67,.77,.84],spec:.65}};
function hit(o,p,d){
 if(o.type==='cylinder'){
 const q=sub(p,o.c),a=d[0]*d[0]+d[1]*d[1],b=q[0]*d[0]+q[1]*d[1],c=q[0]*q[0]+q[1]*q[1]-o.r*o.r;let best=null;
 const take=(t,n)=>{if(t>1e-4&&(!best||t<best.t))best={t,n,o};};
 if(a>1e-12&&b*b-a*c>=0){const s=Math.sqrt(b*b-a*c);for(const t of [(-b-s)/a,(-b+s)/a])if(Math.abs(q[2]+t*d[2])<=o.halfZ)take(t,norm([q[0]+t*d[0],q[1]+t*d[1],0]));}
 if(o.innerR>0&&a>1e-12){const ci=q[0]*q[0]+q[1]*q[1]-o.innerR*o.innerR,disc=b*b-a*ci;if(disc>=0){const s=Math.sqrt(disc);for(const t of [(-b-s)/a,(-b+s)/a])if(Math.abs(q[2]+t*d[2])<=o.halfZ)take(t,norm([-q[0]-t*d[0],-q[1]-t*d[1],0]));}}
 if(Math.abs(d[2])>1e-12)for(const sign of [-1,1]){const t=(sign*o.halfZ-q[2])/d[2],x=q[0]+t*d[0],y=q[1]+t*d[1],rr=x*x+y*y;if(rr<=o.r*o.r&&rr>=(o.innerR||0)**2)take(t,[0,0,sign]);}
 return best;
 }
 if(o.type==='sphere'){
 const oc=sub(p,o.c),b=dot(oc,d),q=b*b-dot(oc,oc)+o.r*o.r;if(q<0)return null;
 const s=Math.sqrt(q),t=-b-s>1e-4?-b-s:-b+s;if(t<=1e-4)return null;
 return {t,n:norm(sub(add(p,mul(d,t)),o.c)),o};
 }
 const a=o.angle||0,cs=Math.cos(a),sn=Math.sin(a),local=v=>[cs*v[0]+sn*v[2],v[1],-sn*v[0]+cs*v[2]],world=v=>[cs*v[0]-sn*v[2],v[1],sn*v[0]+cs*v[2]];
 const q=local(sub(p,o.c)),v=local(d);let lo=-Infinity,hi=Infinity,axis=0,sgn=0;
 for(let j=0;j<3;j++){
 if(Math.abs(v[j])<1e-9){if(Math.abs(q[j])>o.half[j])return null;continue;}
 let a=(-o.half[j]-q[j])/v[j],b=(o.half[j]-q[j])/v[j],sign=-1;
 if(a>b){[a,b]=[b,a];sign=1;}if(a>lo){lo=a;axis=j;sgn=sign;}hi=Math.min(hi,b);if(lo>hi)return null;
 }if(lo<=1e-4)return null;const n=[0,0,0];n[axis]=sgn;return {t:lo,n:world(n),o};
}
function closest(objects,p,d,max=Infinity){let best=null;for(const o of objects){const h=hit(o,p,d);if(h&&h.t<max&&(!best||h.t<best.t))best=h;}return best;}
function renderScene(objects,width=360,height=240,view=0){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<32||height<32||width>640||height>480||![0,1].includes(view))throw new RangeError('Geçersiz render boyutu veya kamera');
 if(!Array.isArray(objects)||!objects.length||objects.length>200)throw new RangeError('Geçersiz sahne');
 const eye=view?[-49,-65,39]:[43,-69,45],target=[0,0,10],forward=norm(sub(target,eye)),right=norm(cross(forward,[0,0,1])),up=norm(cross(right,forward)),light=[-35,-40,65],pixels=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
 const dx=(2*(x+.5)/width-1)*.36*width/height,dy=(1-2*(y+.5)/height)*.36,d=norm(add(forward,add(mul(right,dx),mul(up,dy))));
 let h=closest(objects,eye,d),floorT=d[2]<-1e-9?-eye[2]/d[2]:Infinity;if(floorT>0&&floorT<(h?.t??Infinity))h={t:floorT,n:[0,0,1],o:{mat:'floor',name:'floor'}};
 let rgb=[.64,.70,.74];
 if(h){const p=add(eye,mul(d,h.t)),n=h.n,mat=materials[h.o.mat],lv=sub(light,p),ld=norm(lv),shadow=closest(objects,add(p,mul(n,.005)),ld,Math.hypot(...lv)),diff=Math.max(0,dot(n,ld)),spec=Math.pow(Math.max(0,dot(n,norm(sub(ld,d)))),32)*mat.spec;
 const illumination=.28+(shadow?0:diff*.70)+.10*Math.max(0,dot(n,[0,0,1]));rgb=mat.rgb.map(v=>Math.min(1,v*illumination+(shadow?0:spec*.65)));
 }
 const k=(y*width+x)*4;for(let j=0;j<3;j++)pixels[k+j]=Math.round(255*Math.pow(Math.max(0,rgb[j]),1/2.2));pixels[k+3]=255;
 }return pixels;
}

// Studio rendering uses the same geometry, with a separate explicit legacy API.
// A small BVH accelerates both camera and shadow rays; no geometry is modified.
function bounds(o){
 const a=o.angle||0,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
 const e=o.type==='sphere'?[o.r,o.r,o.r]:o.type==='cylinder'?[o.r,o.r,o.halfZ]:[c*o.half[0]+s*o.half[2],o.half[1],s*o.half[0]+c*o.half[2]];
 return {lo:sub(o.c,e),hi:add(o.c,e),o};
}
function build(items){
 const lo=[0,1,2].map(i=>Math.min(...items.map(b=>b.lo[i]))),hi=[0,1,2].map(i=>Math.max(...items.map(b=>b.hi[i])));
 if(items.length<=4)return {lo,hi,items};
 const extent=sub(hi,lo),axis=extent.indexOf(Math.max(...extent)),sorted=[...items].sort((a,b)=>a.o.c[axis]-b.o.c[axis]),mid=sorted.length>>1;
 return {lo,hi,left:build(sorted.slice(0,mid)),right:build(sorted.slice(mid))};
}
function slab(b,p,d,max){
 let lo=0,hi=max;
 for(let j=0;j<3;j++){if(Math.abs(d[j])<1e-10){if(p[j]<b.lo[j]||p[j]>b.hi[j])return false;continue;}
 let a=(b.lo[j]-p[j])/d[j],z=(b.hi[j]-p[j])/d[j];if(a>z)[a,z]=[z,a];lo=Math.max(lo,a);hi=Math.min(hi,z);if(lo>hi)return false;}
 return true;
}
// Plane cut: retain z <= level, with an actual planar cap on each intersected solid.
function inside(o,p){
 const q=sub(p,o.c);
 if(o.type==='sphere')return dot(q,q)<=o.r*o.r+1e-8;
 if(o.type==='cylinder')return q[0]*q[0]+q[1]*q[1]<=o.r*o.r+1e-8&&q[0]*q[0]+q[1]*q[1]>=(o.innerR||0)**2-1e-8&&Math.abs(q[2])<=o.halfZ+1e-8;
 const a=o.angle||0,c=Math.cos(a),s=Math.sin(a),v=[c*q[0]+s*q[2],q[1],-s*q[0]+c*q[2]];
 return v.every((x,i)=>Math.abs(x)<=o.half[i]+1e-8);
}
function cutHit(o,p,d,level){
 if(level==null)return hit(o,p,d);
 let h=hit(o,p,d);
 if(h&&p[2]+h.t*d[2]>level+1e-8)h=null;
 if(Math.abs(d[2])>1e-10){
 const t=(level-p[2])/d[2];
 if(t>1e-4&&(!h||t<h.t)&&inside(o,add(p,mul(d,t))))h={t,n:[0,0,1],o,cut:true};
 }
 // A first hit on the removed side may conceal a retained exit surface.
 if(!h&&d[2]<0&&p[2]>level){const t=(level-p[2])/d[2];if(t>0){const q=add(p,mul(d,t+.0002)),v=hit(o,q,d);if(v&&q[2]+v.t*d[2]<=level+1e-8)h={...v,t:t+.0002+v.t};}}
 return h;
}
function trace(b,p,d,max=Infinity,level=null){
 if(!b||!slab(b,p,d,max)||(level!==null&&b.lo[2]>level))return null;
 if(b.items){let best=null;for(const v of b.items){const h=cutHit(v.o,p,d,level);if(h&&h.t<max){best=h;max=h.t;}}return best;}
 const a=trace(b.left,p,d,max,level),c=trace(b.right,p,d,a?a.t:max,level);return c||a;
}
const finish={
 base:[0,.65],copper:[.92,.29],silver:[.95,.22],steel:[.84,.39],poly:[0,.63],white:[0,.42],floor:[0,.8],red:[0,.39],black:[0,.64],pcb:[0,.47],lens:[0,.2]
};
function linearToSRGB(v){v=Math.max(0,Math.min(1,v));return v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055;}
function camera(view,width,height){
 const target=[0,0,10];let eye,zoom=1,ortho=false;
 if(view===0||view===1)eye=view?[-49,-65,39]:[43,-69,45];
 else {if(!view||!Number.isFinite(view.yaw)||!Number.isFinite(view.pitch)||!Number.isFinite(view.zoom)||Math.abs(view.pitch)>75||view.zoom<.65||view.zoom>2.5||!['perspective','orthographic'].includes(view.projection))throw new RangeError('Geçersiz kamera');
 const a=view.yaw*Math.PI/180,b=view.pitch*Math.PI/180;eye=add(target,[90*Math.cos(b)*Math.sin(a),-90*Math.cos(b)*Math.cos(a),90*Math.sin(b)]);zoom=view.zoom;ortho=view.projection==='orthographic';}
 const f=norm(sub(target,eye)),r=norm(cross(f,[0,0,1])),u=norm(cross(r,f));
 return (x,y)=>{const dx=(2*x/width-1)*.36*width/height/zoom,dy=(1-2*y/height)*.36/zoom,off=add(mul(r,dx),mul(u,dy));return ortho?{p:add(eye,mul(off,90)),d:f}:{p:eye,d:norm(add(f,off))};};
}
function pick(objects,w,h,view,x,y,options={}){
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>=w||y<0||y>=h)return null;
 const q=camera(view,w,h)(x,y),v=trace(objects.length?build(objects.map(bounds)):null,q.p,q.d,Infinity,options.cutZ??null),ft=q.d[2]<-1e-9?-q.p[2]/q.d[2]:Infinity;
 return v&&!(ft>0&&ft<v.t)?v.o.name:null;
}

// Optional studio finish: deterministic procedural microtexture, local AO and a single
// reflected visibility ray. It is an approximation, not measured material BRDF or full GI.
function surfaceTexture(mat,p){
 const [x,y,z]=p;
 const fine=Math.sin(x*19.1+y*7.3+z*13.7)*Math.sin(x*8.2-y*21.4+z*4.3);
 const brushed=Math.sin(x*29+z*1.8)*.65+fine*.35;
 if(['steel','silver','copper'].includes(mat))return {color:1+.035*brushed,roughness:.045*brushed};
 if(mat==='pcb')return {color:1+.024*fine,roughness:.025*fine};
 if(mat==='lens')return {color:1,roughness:0};
 return {color:1+.018*fine,roughness:.018*fine};
}
function localOcclusion(bvh,p,n,level){
 const axis=Math.abs(n[2])<.9?[0,0,1]:[1,0,0],t=norm(cross(axis,n)),u=cross(n,t);
 let occlusion=0;
 for(const [a,b] of [[.65,0],[-.65,0],[0,.65],[0,-.65]]){
 const dir=norm(add(n,add(mul(t,a),mul(u,b)))),h=trace(bvh,add(p,mul(n,.012)),dir,8,level);
 if(h)occlusion+=Math.max(0,1-h.t/8);
 }return 1-.55*occlusion/4;
}
function studioEnvironment(dir){
 // Large virtual studio softboxes, evaluated in reflection direction.
 const bands=[{d:norm([-1,-1,1.5]),power:.8,sharp:12},{d:norm([1,.5,1]),power:.65,sharp:20}];
 let e=.15+.15*Math.max(0,dir[2]);for(const b of bands)e+=b.power*Math.pow(Math.max(0,dot(dir,b.d)),b.sharp);
 return e;
}
function createStudioJob(objects,width=360,height=240,view=0,options={}){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<32||height<32||width>640||height>480)throw new RangeError('Geçersiz render boyutu veya kamera');
 if(!Array.isArray(objects)||(!objects.length&&!options.allowEmpty)||objects.length>200)throw new RangeError('Geçersiz sahne');
 const samples=options.samples??2;if(![1,2,4].includes(samples))throw new RangeError('Geçersiz örnekleme');
 if(objects.some(o=>!materials[o.mat]||!['box','sphere','cylinder'].includes(o.type)||!Array.isArray(o.c)||o.c.length!==3||!o.c.every(Number.isFinite)))throw new RangeError('Geçersiz geometri');
 if(objects.some(o=>o.innerR!==undefined&&(o.type!=='cylinder'||!Number.isFinite(o.innerR)||o.innerR<=0||o.innerR>=o.r)))throw new RangeError('Geçersiz iç yarıçap');
 const level=options.cutZ??null;if(level!==null&&!Number.isFinite(level))throw new RangeError('Geçersiz kesit');
 const bvh=objects.length?build(objects.map(bounds)):null,makeRay=camera(view,width,height);
 const offsets=samples===1?[[.5,.5]]:samples===2?[[.25,.25],[.75,.75]]:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]];
 const enhanced=options.studioEffects===true;
 const lights=enhanced?[{p:[-42,-46,62],e:.55},{p:[-22,-46,62],e:.55},{p:[-42,-26,70],e:.55},{p:[-22,-26,70],e:.55},{p:[40,26,55],e:.65}]:[{p:[-38,-42,65],e:1.1},{p:[-21,-42,65],e:1.1},{p:[40,26,55],e:.65}];
 const pixels=new Uint8ClampedArray(width*height*4);
 function shade(eye,d){
  let h=trace(bvh,eye,d,Infinity,level),ft=d[2]<-1e-9?-eye[2]/d[2]:Infinity;
  if(ft>0&&ft<(h?.t??Infinity))h={t:ft,n:[0,0,1],o:{mat:'floor'}};
  if(!h)return [.54,.60,.66];
  const p=add(eye,mul(d,h.t)),n=h.n,v=mul(d,-1),mat=materials[h.o.mat],mr=finish[h.o.mat],metal=mr[0],texture=enhanced?surfaceTexture(h.o.mat,p):{color:1,roughness:0},rough=Math.max(.08,Math.min(.95,mr[1]+texture.roughness)),nv=Math.max(.001,dot(n,v));
  // Approximate studio environment response; GGX direct BRDF, not full global illumination.
  const env=.13+.12*Math.max(0,n[2]),ao=enhanced?localOcclusion(bvh,p,n,level):1,rgb=mat.rgb.map(c=>(c*env*(1-metal)+(.035*(1-metal)+c*metal)*(.18+.22*Math.max(0,n[2])))*ao);
  if(enhanced&&metal>.5&&!h.cut){const rd=norm(sub(mul(n,2*dot(n,v)),v)),other=trace(bvh,add(p,mul(n,.012)),rd,60,level),e=studioEnvironment(rd);for(let j=0;j<3;j++){const reflected=other?materials[other.o.mat].rgb[j]*.22:e;rgb[j]+=metal*mat.rgb[j]*reflected*(1-rough*.7)*.55;}}
  const alpha=rough*rough,a2=alpha*alpha,k=(rough+1)*(rough+1)/8;
  for(const light of lights){
   const lv=sub(light.p,p),dist=Math.hypot(...lv),l=mul(lv,1/dist),nl=Math.max(0,dot(n,l));
   if(nl<=0||trace(bvh,add(p,mul(n,.006)),l,dist-.006,level))continue;
   const half=norm(add(v,l)),nh=Math.max(0,dot(n,half)),vh=Math.max(0,dot(v,half)),D=a2/(Math.PI*Math.pow(nh*nh*(a2-1)+1,2)),G=nv/(nv*(1-k)+k)*nl/(nl*(1-k)+k);
   const intensity=light.e*4500/(dist*dist);
   for(let j=0;j<3;j++){const f0=.04*(1-metal)+mat.rgb[j]*metal,F=f0+(1-f0)*Math.pow(1-vh,5),spec=D*G*F/(4*nv*Math.max(.001,nl)),diff=(1-F)*(1-metal)*mat.rgb[j]/Math.PI;rgb[j]+=(diff+spec)*nl*intensity;}
  }
  if(enhanced)for(let j=0;j<3;j++)rgb[j]*=texture.color;
  if(h.cut){const hatch=(Math.floor((p[0]+p[1])*1.2)%2+2)%2;for(let j=0;j<3;j++)rgb[j]=rgb[j]*.55+(.12+hatch*.07);}
  if(options.highlight&&h.o.name===options.highlight){rgb[0]=rgb[0]*.55+.35;rgb[1]=rgb[1]*.65+.18;rgb[2]*=.5;}
  return rgb;
 }
 let row=0;
 function step(rows=4){if(!Number.isInteger(rows)||rows<1)throw new RangeError('Geçersiz satır sayısı');const end=Math.min(height,row+rows);
 for(let y=row;y<end;y++)for(let x=0;x<width;x++){
  const sum=[0,0,0];for(const [ox,oy] of offsets){const q=makeRay(x+ox,y+oy),rgb=shade(q.p,q.d);for(let j=0;j<3;j++)sum[j]+=rgb[j];}
  const k=(y*width+x)*4;for(let j=0;j<3;j++){const c=sum[j]/samples;pixels[k+j]=Math.round(255*linearToSRGB(c/(1+c*.45)));}pixels[k+3]=255;
 }row=end;return row===height;}
 return {pixels,step,get progress(){return row/height;},get done(){return row===height;}};
}
function renderStudio(objects,width=360,height=240,view=0,options={}){const job=createStudioJob(objects,width,height,view,options);job.step(height);return job.pixels;}
const api={renderScene,renderStudio,createStudioJob,hit,camera,pick,cutHit,surfaceTexture};if(typeof module==='object'&&module.exports)module.exports=api;else root.SecAcademyRay3D={...api,renderLegacy:renderScene,renderScene:renderStudio};
})(typeof window==='object'?window:globalThis);
