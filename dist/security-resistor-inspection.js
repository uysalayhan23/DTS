/* SEC Runtime R27 — controlled reconstruction, NOT original CGI-13.
 * Normalized illustrative axial film resistor. No manufacturer measurements,
 * measured BRDF, physical thickness or current/thermal prediction. */
(function(root){'use strict';
const TAU=Math.PI*2, N=64;
const layers=Object.freeze([
 Object.freeze({id:1,name:'Seramik göbek',role:'Direnç filmini taşıyan yalıtkan gövde.',color:[222,218,201],tech:[245,223,158],sigma:.48,metal:0}),
 Object.freeze({id:2,name:'Direnç filmi',role:'Sanal nominal direnci temsil eden dirençli tabaka; gerçek film yapısı doğrulanmadı.',color:[87,100,107],tech:[74,205,222],sigma:.32,metal:.18}),
 Object.freeze({id:3,name:'Koruyucu kaplama',role:'İç tabakayı dış ortamdan ayıran temsili kaplama.',color:[196,166,116],tech:[204,135,91],sigma:.44,metal:0}),
 Object.freeze({id:4,name:'Uç bağlantı metali',role:'Film ile bağlantı uçları arasındaki temsili iletken bağlantı.',color:[171,179,186],tech:[192,199,220],sigma:.19,metal:.8}),
 Object.freeze({id:5,name:'Bağlantı teli',role:'Sanal R1 ve R2 uçlarını temsil eder; kutupsuzdur.',color:[156,166,173],tech:[139,218,161],sigma:.17,metal:.85})
]);
const profiles=Object.freeze({exterior:{title:'Dış görünüm',start:0,sweep:TAU,maxX:Infinity},axial:{title:'Boyuna yarım kesit',start:Math.PI,sweep:Math.PI,maxX:Infinity},transverse:{title:'Enine kesit',start:0,sweep:TAU,maxX:0},quarter:{title:'Çeyrek açık kesit',start:Math.PI,sweep:TAU*.75,maxX:Infinity}});
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const norm=(x,y,z)=>{const n=Math.hypot(x,y,z)||1;return [x/n,y/n,z/n]};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const vec=(x,r,a)=>[x,r*Math.cos(a),r*Math.sin(a)];
// Shared normalized solid specification. Section geometry comes from these same volumes.
const volumes=Object.freeze([
 [-2,2,0,.46,1],[-2,2,.46,.50,2],[-2,2,.50,.64,3],
 [-2.22,-2,0,.60,4],[2,2.22,0,.60,4],[-3.55,-2.22,0,.085,5],[2.22,3.55,0,.085,5]
].map(Object.freeze));
const bandRanges=Object.freeze([[-1.35,-1.12,[57,110,62]],[-.64,-.41,[42,63,139]],[.08,.31,[137,60,43]],[1.18,1.41,[160,129,50]]]);
function rasterMesh(profile){
 if(!Object.hasOwn(profiles,profile))throw Error('Bilinmeyen kesit');
 const p=profiles[profile],out=[],steps=Math.round(N*p.sweep/TAU),partial=p.sweep<TAU;
 function tri(a,b,c,id,cut,n,paint){const v=cross(sub(b,a),sub(c,a));if(Math.hypot(...v)<1e-12)return;const normal=n||norm(...v),reversed=dot(v,normal)<0;out.push({v:reversed?[a,c,b]:[a,b,c],n:normal,id,cut,paint:paint||null,reversed});}
 function quad(a,b,c,d,id,cut,n,paint){tri(a,b,c,id,cut,n,paint);tri(a,c,d,id,cut,n,paint)}
 for(const [lo,hi,inner,outer,id] of volumes){const end=Math.min(hi,p.maxX);if(end<=lo)continue;
  const xs=[lo,end];if(id===3){for(const [a,b] of bandRanges)for(const k of [a,b])if(k>lo&&k<end)xs.push(k);xs.sort((a,b)=>a-b);}
  for(let i=0;i<steps;i++){const a=p.start+i*p.sweep/steps,b=p.start+(i+1)*p.sweep/steps,m=(a+b)/2,n=[0,Math.cos(m),Math.sin(m)];
   // Only visible outer radial faces; hidden interfaces remain in volume definition.
   if(id!==1&&id!==2)for(let j=0;j<xs.length-1;j++){const x=xs[j],y=xs[j+1],mid=(x+y)/2,paint=id===3?bandRanges.find(q=>mid>q[0]&&mid<q[1])?.[2]:null;quad(vec(x,outer,a),vec(y,outer,a),vec(y,outer,b),vec(x,outer,b),id,false,n,paint);}
   // End face is partitioned into the same material annuli. Cut face is not a decal.
   for(const x of [lo,end]){
    const cut=profile==='transverse'&&x===p.maxX&&end<hi;
    // Adjacent central cap contacts are geometrically internal, except exposed coating lip.
    if(!cut&&id<=2)continue;
    if(!cut&&id===3&&x!==lo&&x!==hi)continue;
    if(!cut&&id===4&&Math.abs(x)===2)continue;
    if(!cut&&id===5&&Math.abs(x)===2.22)continue;
    const r0=!cut&&id===4?.085:inner;const r1=!cut&&id===3?.64:outer;
    const rInner=!cut&&id===3?.60:r0;
    quad(vec(x,rInner,a),vec(x,r1,a),vec(x,r1,b),vec(x,rInner,b),id,cut,[x===lo?-1:1,0,0]);
   }
  }
  if(partial){for(const a of [p.start,p.start+p.sweep]){const n=a===p.start?[0,Math.sin(a),-Math.cos(a)]:[0,-Math.sin(a),Math.cos(a)];quad(vec(lo,inner,a),vec(end,inner,a),vec(end,outer,a),vec(lo,outer,a),id,true,n);}}
 }
 return out;
}
// Weld-compatible triangulation for interchange: split existing flat section edges
// at already existing boundary vertices. The original raster subdivision is
// intentionally retained for exact depth/ID and radiance replay.
function conformSections(tris){
 const key=v=>v.map(x=>Math.round(x*1e10)).join(','),edges=new Map();
 for(const t of tris)for(let i=0;i<3;i++){const a=t.v[i],b=t.v[(i+1)%3],k=[key(a),key(b)].sort().join('|'),e=edges.get(k);if(e)e.count++;else edges.set(k,{a,b,count:1});}
 const open=[...edges.values()].filter(e=>e.count===1),points=new Map(open.flatMap(e=>[[key(e.a),e.a],[key(e.b),e.b]]));
 if(!open.length)return tris;
 const result=[];
 for(const t of tris){if(!t.cut){result.push(t);continue;}let pieces=[t.v];
  for(const p of points.values()){const next=[];for(const v of pieces){let split=false;for(let i=0;i<3;i++){const a=v[i],b=v[(i+1)%3],c=v[(i+2)%3],d=b.map((x,k)=>x-a[k]),q=p.map((x,k)=>x-a[k]),f=q.reduce((s,x,k)=>s+x*d[k],0)/d.reduce((s,x)=>s+x*x,0);if(f<=1e-9||f>=1-1e-9||Math.hypot(...q.map((x,k)=>x-f*d[k]))>1e-9)continue;next.push([a,p,c],[p,b,c]);split=true;break;}if(!split)next.push(v);}pieces=next;}
  for(const v of pieces)result.push(v===t.v?t:{...t,v,reversed:false});
 }
 return result;
}
function mesh(profile){const tris=rasterMesh(profile);return profiles[profile].sweep<TAU?conformSections(tris):tris;}
function viewBasis(yaw,pitch){const a=(yaw%360)*Math.PI/180,b=(pitch%360)*Math.PI/180;const right=[Math.cos(a),0,-Math.sin(a)],up=[-Math.sin(a)*Math.sin(b),Math.cos(b),-Math.cos(a)*Math.sin(b)],front=cross(right,up);return {right,up,front};}
const LIGHT=norm(-.42,.78,.65),VIEW=[0,0,1];
// Illustrative linear shading. Rough diffuse uses Oren–Nayar approximation,
// not calibrated material measurements. Normal mode never applies ID outlines.
function diffuse(n,sigma,mode){const nl=Math.max(0,dot(n,LIGHT));if(mode==='lambert'||nl===0||sigma===0)return nl;const nv=Math.max(0,n[2]),s=sigma*sigma,A=1-.5*s/(s+.33),B=.45*s/(s+.09);const li=Math.acos(clamp(nl,0,1)),vi=Math.acos(clamp(nv,0,1));const lp=sub(LIGHT,n.map(x=>x*nl)),vp=sub(VIEW,n.map(x=>x*nv));const corr=Math.max(0,dot(norm(...lp),norm(...vp)));return nl*(A+B*corr*Math.sin(Math.max(li,vi))*Math.tan(Math.min(Math.min(li,vi),1.55)));}
// IEC sRGB transfer; illustrative lighting coefficients, not measured reflectance.
const srgbToLinear=v=>{const x=v/255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)};
const linearToSrgb=x=>Math.round(255*(x<=.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055));
const displayLUT=Uint8Array.from({length:4097},(_,i)=>linearToSrgb(i/4096));
function vertexNormal(t,v){return !t.cut&&Math.abs(t.n[0])<1e-9?norm(0,v[1],v[2]):t.n;}
// glTF 2.0 Appendix B: GGX distribution, correlated Smith visibility,
// Schlick Fresnel. Material inputs remain illustrative, not measured.
function microfacet(n,l,v,roughness,metal,base){
 const nl=clamp(dot(n,l),0,1),nv=clamp(dot(n,v),0,1);
 if(nl<=0||nv<=0)return {fresnel:[0,0,0],specular:[0,0,0]};
 const h=norm(l[0]+v[0],l[1]+v[1],l[2]+v[2]),nh=clamp(dot(n,h),0,1),vh=clamp(dot(v,h),0,1);
 const alpha=Math.max(.045,roughness)**2,a2=alpha*alpha,q=nh*nh*(a2-1)+1;
 const D=a2/(Math.PI*q*q),V=.5/(nl*Math.sqrt(nv*nv*(1-a2)+a2)+nv*Math.sqrt(nl*nl*(1-a2)+a2));
 const f=Math.pow(1-vh,5),fresnel=base.map(c=>{const f0=.04*(1-metal)+c*metal;return f0+(1-f0)*f;});
 return {fresnel,specular:fresnel.map(c=>D*V*c)};
}
function radiance(n,mat,base,lighting){
 const nl=Math.max(0,dot(n,LIGHT)),d=n[2]>0?diffuse(n,mat.sigma,lighting):0;
 const {fresnel,specular}=microfacet(n,LIGHT,VIEW,mat.sigma,mat.metal,base);
 // Ambient is a fixed illustrative fill, not global illumination. Direct
 // diffuse/specular share Fresnel weighting. Preserve existing diffuse modes.
 return base.map((v,i)=>clamp(.35*v+.61*((1-mat.metal)*(1-fresnel[i])*v*d+Math.PI*nl*specular[i]),0,1));
}
// Curved surfaces interpolate the normal before evaluating nonlinear radiance.
// Per-render tables share adjacent angular samples across axial strips. No
// extra pixel buffer; the cache is transient and separate from depth/ID memory.
const CURVE_STEPS=32;
function curveTable(a,b,mat,base,lighting){
 const table=new Float32Array((CURVE_STEPS+1)*3);
 for(let i=0;i<=CURVE_STEPS;i++){const t=i/CURVE_STEPS,n=norm(...a.map((x,k)=>x+(b[k]-x)*t));table.set(radiance(n,mat,base,lighting),i*3);}
 // At the viewing horizon the existing front-hemisphere gate is discontinuous.
 // Evaluate directly there rather than blending the two sides.
 if(a[2]*b[2]<=0)table.exact=t=>radiance(norm(...a.map((x,k)=>x+(b[k]-x)*t)),mat,base,lighting);
 return table;
}
function curveSample(table,t,ch){if(table.exact)return table.exact(clamp(t,0,1))[ch];const x=clamp(t,0,1)*CURVE_STEPS,i=Math.min(CURVE_STEPS-1,Math.floor(x)),f=x-i;return table[i*3+ch]*(1-f)+table[(i+1)*3+ch]*f;}
function raster(opts){const {width:w,height:h,profile='axial',mode='normal',lighting='rough',yaw=18,pitch=-22,selected=0}=opts;
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<32||h<32||w>1280||h>720||!Number.isFinite(yaw)||!Number.isFinite(pitch)||!['normal','technical'].includes(mode)||!['rough','lambert'].includes(lighting)||!Number.isInteger(selected)||selected<0||selected>5)throw Error('Geçersiz görünüm');
 const tris=rasterMesh(profile),{right,up,front}=viewBasis(yaw,pitch),scale=Math.min(w/8.1,h/3.0),cx=w/2,cy=h/2;
 const curveCache=new Map();let curveCacheBytes=0;
 const depth=new Float32Array(w*h);depth.fill(-Infinity);const ids=new Uint8Array(w*h),rgba=new Uint8ClampedArray(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=4*(y*w+x),v=Math.round(246-13*y/h);rgba[i]=v;rgba[i+1]=Math.min(255,v+3);rgba[i+2]=Math.min(255,v+6);rgba[i+3]=255;}
 const project=v=>[cx+dot(v,right)*scale,cy-dot(v,up)*scale,dot(v,front)];
 const edge=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
 for(const t of tris){let n=[dot(t.n,right),dot(t.n,up),dot(t.n,front)];if(n[2]<-1e-8)continue;const vertices=t.reversed?[t.v[0],t.v[2],t.v[1]]:t.v;const [a,b,c]=vertices.map(project),area=edge(a,b,c[0],c[1]);if(Math.abs(area)<1e-10)continue;
  const mat=layers[t.id-1],base=mode==='technical'?mat.tech:t.paint||mat.color;
  const d=diffuse(n,mat.sigma,lighting);
  const f=mode==='technical'?(t.cut?1:.72+.22*d):(.35+.61*d);
  const color=base.map(v=>Math.round(clamp(v*f,0,255)));
  const linearBase=mode==='normal'?base.map(srgbToLinear):null;
  let curve=null,weights=null,samples=null;
  if(linearBase){const ns=vertices.map(v=>vertexNormal(t,v)),toView=m=>[dot(m,right),dot(m,up),dot(m,front)];
   if(!t.cut&&Math.abs(t.n[0])<1e-9){const keys=ns.map(m=>m.map(x=>Math.round(x*1e12)).join(',')),ends=[...new Set(keys)].sort();
    if(ends.length===2){const key=t.id+'|'+base.join(',')+'|'+ends.join('|');curve=curveCache.get(key);
     if(!curve){curve=curveTable(toView(ns[keys.indexOf(ends[0])]),toView(ns[keys.indexOf(ends[1])]),mat,linearBase,lighting);curveCache.set(key,curve);curveCacheBytes+=curve.byteLength;}
     weights=keys.map(k=>Number(k===ends[1]));}
   }
   if(!curve)samples=ns.map(m=>radiance(toView(m),mat,linearBase,lighting));
  }
  const xa=clamp(Math.floor(Math.min(a[0],b[0],c[0])),0,w-1),xb=clamp(Math.ceil(Math.max(a[0],b[0],c[0])),0,w-1),ya=clamp(Math.floor(Math.min(a[1],b[1],c[1])),0,h-1),yb=clamp(Math.ceil(Math.max(a[1],b[1],c[1])),0,h-1);
  for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){const u=edge(b,c,x+.5,y+.5)/area,v=edge(c,a,x+.5,y+.5)/area,q=1-u-v;if(Math.min(u,v,q)<-1e-8)continue;const z=u*a[2]+v*b[2]+q*c[2],i=y*w+x;if(z<=depth[i])continue;depth[i]=z;ids[i]=t.id|(t.cut?128:0);if(curve){const k=i*4,t=u*weights[0]+v*weights[1]+q*weights[2],exact=curve.exact?curve.exact(clamp(t,0,1)):null;for(let ch=0;ch<3;ch++)rgba[k+ch]=displayLUT[Math.round(clamp(exact?exact[ch]:curveSample(curve,t,ch),0,1)*4096)];}else if(samples){const k=i*4;for(let ch=0;ch<3;ch++)rgba[k+ch]=displayLUT[Math.round(clamp(u*samples[0][ch]+v*samples[1][ch]+q*samples[2][ch],0,1)*4096)];}else rgba.set(color,i*4);}
 }
 // Invisible selections must not dim every visible surface.
 const effectiveSelection=selected&&(ids.includes(selected)||ids.includes(selected|128))?selected:0;
 let boundaries=0;const visible=new Set();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,id=ids[i]&127;if(!id)continue;visible.add(id);if(mode!=='technical')continue;
  // Depth-tested adjacent visible samples only. No hidden geometry x-ray.
  const neighbor=(j)=>{const k=ids[j]&127;return k!==0&&(k!==id||((ids[j]^ids[i])&128)!==0)};
  const boundary=(x>0&&neighbor(i-1))||(x+1<w&&neighbor(i+1))||(y>0&&neighbor(i-w))||(y+1<h&&neighbor(i+w));
  if(boundary){rgba.set([30,43,55],i*4);boundaries++;}else if(effectiveSelection&&effectiveSelection!==id){for(let c=0;c<3;c++)rgba[i*4+c]=Math.round(rgba[i*4+c]*.45+235*.55);}
 }
 return {rgba,ids,visible:[...visible].sort((a,b)=>a-b),boundaries,triangles:tris.length,workBytes:depth.byteLength+ids.byteLength,curveCacheBytes};
}
const states=new WeakMap();
function mount(doc,device,visual){const area=doc.getElementById('live-cutaway-content');if(!area)return;let state=states.get(area);if(device.type!=='resistor'){if(state){state.section.hidden=true;state.section.querySelector('details').open=false;state.clear();}return;}
 if(!state){const make=(tag,text)=>{const e=doc.createElement(tag);if(text!=null)e.textContent=text;return e;};const section=make('section');section.id='sec-resistor-inspection';section.style.cssText='grid-column:1/-1;min-width:0;max-width:100%;border:1px solid #92a5b5;border-radius:10px;padding:12px;margin-top:8px;background:#f7fafc;color:#172c3e';
  const details=make('details'),summary=make('summary','3B teknik inceleme · gözetim direnci');summary.style.cssText='font-size:18px;font-weight:700;cursor:pointer';details.append(summary);
  const help=make('p','Temsili, ölçeksiz yeniden oluşturulmuş katman modeli. Üretici kesiti veya ölçülmüş malzeme değildir. Film kalınlığı ve oranları öğretim amacıyla büyütülmüştür. Sınır çizgileri görünür katman ve kesit geçişlerini gösterir; çatlak veya ölçüm değildir. Metal film yapısına örnek: Vishay MRS16/MRS25 teknik belgesi (28724, s.1): seramik, metal alaşım filmi, koruyucu lak, uç kapak ve kalaylı bakır tel. Gerçek örnekte helisel film oluğu bulunur; bu modelde oluk ve ölçüler doğrulanmadığı için temsil edilmez. Örnek belge sanal 5,6 kΩ direncin üretici kimliğini kanıtlamaz. Malzeme yansıması GGX, Smith ve Schlick hesabıyla temsili olarak oluşturulur; ışık ve pürüzlülük ölçülmüş değerler değildir.');help.style.fontSize='14px';details.append(help);
  const controls=make('div');controls.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end';
  const select=(label,id,options,value)=>{const l=make('label',label),e=make('select');l.style.cssText='min-width:0;max-width:100%';e.id=id;e.style.cssText='display:block;max-width:100%;min-height:38px';for(const [v,t] of options){const o=make('option',t);o.value=v;e.append(o)}e.value=value;l.append(e);controls.append(l);return e;};
  const profile=select('Görünüm','sec-r-profile',Object.entries(profiles).map(([k,v])=>[k,v.title]),'axial'),mode=select('Gösterim','sec-r-mode',[['normal','Malzeme görünümü'],['technical','Katman ve sınır inceleme']],'normal'),light=select('Işık modeli','sec-r-light',[['rough','Pürüzlü difüz'],['lambert','Lambert']],'rough');
  const range=(label,id,min,max,val)=>{const l=make('label',label),e=make('input');l.style.cssText='min-width:0;max-width:100%';e.type='range';e.id=id;e.min=min;e.max=max;e.value=val;e.style.cssText='display:block;width:130px;max-width:100%';l.append(e);controls.append(l);return e;};
  const yaw=range('Yatay döndür','sec-r-yaw',-180,180,18),pitch=range('Dikey döndür','sec-r-pitch',-85,85,-22);const reset=make('button','Görünümü sıfırla');reset.type='button';controls.append(reset);details.append(controls);
  const canvas=make('canvas');canvas.id='sec-r-canvas';canvas.width=720;canvas.height=320;canvas.style.cssText='display:block;width:100%;max-width:840px;height:auto;margin:10px 0;border:1px solid #aab9c6;border-radius:6px;box-sizing:border-box;cursor:crosshair';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Gözetim direnci, etkileşimli 3B kesit');details.append(canvas);
  const legend=make('div');legend.style.cssText='display:flex;flex-wrap:wrap;gap:6px';const info=make('p','Katman seçerek işlevini öğrenin.');info.id='sec-r-info';info.setAttribute('role','status');const live=make('p');live.id='sec-r-live';live.setAttribute('role','status');const stats=make('p');stats.id='sec-r-stats';stats.style.fontSize='13px';let selected=0,last=null,frame=null,revision=0;
  function render(){if(!details.open||section.hidden)return;const opts={width:canvas.width,height:canvas.height,profile:profile.value,mode:mode.value,lighting:light.value,yaw:+yaw.value,pitch:+pitch.value,selected};const r=raster(opts);if(selected&&!r.visible.includes(selected)){selected=0;info.textContent='Seçilen katman bu bakışta görünmüyor. Seçim temizlendi.';}canvas.getContext('2d').putImageData(new ImageData(r.rgba,canvas.width,canvas.height),0,0);last=r;stats.textContent='Görünür katman: '+r.visible.length+' / '+layers.length+' · Sınır pikseli: '+r.boundaries+' (yalnız teknik mod)';for(const b of legend.children){const id=+b.dataset.layer;b.setAttribute('aria-pressed',String(id===selected));b.disabled=!r.visible.includes(id);}}
  const clear=()=>{last=null;revision++;if(frame!==null&&typeof root.cancelAnimationFrame==='function')root.cancelAnimationFrame(frame);frame=null;};const refresh=()=>{last=null;if(!details.open||section.hidden){clear();return;}if(frame===null){const token=revision;frame=root.requestAnimationFrame(()=>{if(token!==revision)return;frame=null;render();});}};
  function choose(id){if(!details.open||section.hidden)return;selected=id;mode.value='technical';info.textContent=id?layers[id-1].name+' — '+layers[id-1].role:'Katman seçilmedi.';refresh();}
  for(const m of layers){const b=make('button',m.name);b.type='button';b.dataset.layer=m.id;b.style.cssText='border-left:6px solid rgb('+m.tech.join(',')+');min-height:36px;max-width:100%;white-space:normal';b.onclick=()=>{if(!b.disabled&&last)choose(m.id);};legend.append(b)}
  canvas.addEventListener('click',e=>{if(!last||!details.open||section.hidden)return;const b=canvas.getBoundingClientRect(),left=b.left+(canvas.clientLeft||0),top=b.top+(canvas.clientTop||0),w=canvas.clientWidth??b.width,h=canvas.clientHeight??b.height;if(w<=0||h<=0||e.clientX<left||e.clientX>=left+w||e.clientY<top||e.clientY>=top+h)return;const x=Math.floor((e.clientX-left)*canvas.width/w),y=Math.floor((e.clientY-top)*canvas.height/h);choose(last.ids[y*canvas.width+x]&127)});
  for(const e of [profile,mode,light])e.addEventListener('change',()=>{if(!details.open||section.hidden)return;if(e===profile){selected=0;yaw.value=profile.value==='transverse'?55:18;pitch.value=profile.value==='transverse'?-14:-22;info.textContent='Kesit değişti; görünür katmanı seçin.';}refresh()});for(const e of [yaw,pitch])e.addEventListener('input',refresh);
  reset.onclick=()=>{if(!details.open||section.hidden)return;profile.value='axial';mode.value='normal';light.value='rough';yaw.value=18;pitch.value=-22;selected=0;info.textContent='Görünüm sıfırlandı.';refresh()};details.addEventListener('toggle',refresh);details.append(legend,info,live,stats);section.append(details);area.append(section);state={section,live,refresh,clear,deviceId:null};states.set(area,state);
 }
 const changed=state.deviceId!==device.id||state.section.hidden;if(changed){state.clear();state.deviceId=device.id;}state.section.hidden=false;if(changed)state.refresh();state.live.textContent='Canlı sanal motor · '+device.id+' · '+visual.detail;
}
const api=Object.freeze({layers,profiles,volumes,mesh,raster,mount,diffuse,vertexNormal,srgbToLinear,linearToSrgb,microfacet,radiance,curveTable,curveSample});if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSResistorInspection=api;
})(typeof window==='object'?window:globalThis);
