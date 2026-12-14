/* Offline 3D ray-rendered ideal changeover contact.
 * Illustrative mm-scale geometry, not a manufacturer's relay.
 * Uses actual ray/solid intersections, point-light shadowing and material highlights.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-1-02']);
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>mul(a,1/Math.hypot(...a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const materials={base:{rgb:[.12,.18,.22],spec:.18},copper:{rgb:[.64,.30,.10],spec:.65},silver:{rgb:[.65,.72,.77],spec:.85},steel:{rgb:[.27,.34,.39],spec:.55},poly:{rgb:[.08,.25,.23],spec:.16},white:{rgb:[.76,.80,.77],spec:.22},floor:{rgb:[.54,.60,.64],spec:.04}};
function geometry(position){
 if(position!==0&&position!==1)throw new RangeError('Geçersiz kontak konumu');
 const objects=[],box=(name,c,half,mat,angle=0)=>objects.push({type:'box',name,c,half,mat,angle}),ball=(name,c,r,mat)=>objects.push({type:'sphere',name,c,r,mat});
 // Two copper fixed contacts and one moving contact on an ideal lever.
 // Contact centres share x=13, y=0; moving pad sits at z=10 or z=18.
 box('base',[0,0,1.5],[23,13,1.5],'base');
 for(const x of [-19,19])for(const y of [-10,10]){
  box('base fastening plate '+x+','+y,[x,y,3.3],[1.6,1.6,.3],'steel');
  box('base fastening head '+x+','+y,[x,y,3.9],[.85,.85,.3],'silver');
 }
 box('rear insulating support',[0,9,8],[21,2,5],'poly');
 for(const x of [-15,0,15])box('rear support reinforcing rib '+x,[x,7.3,5.7],[.6,1.2,2.2],'poly');
 box('left terminal',[-19,0,4.5],[3,3,1.5],'copper');
 box('COM terminal bridge',[-16,0,5.5],[3.5,2.4,.7],'copper');
 box('COM support',[-13,0,8],[2,2.4,4],'copper');
 box('COM pivot',[-13,0,13.5],[2.8,2.8,1.5],'silver');
 for(const y of [-3.4,3.4])box('COM pivot retaining plate '+y,[-13,y,13.5],[2.3,.5,1.8],'steel');
 box('NC terminal',[18,0,4.5],[3,3,1.5],'copper');
 box('NC support',[18,0,7],[2,2.6,2],'copper');
 box('NC fixed blade',[15.5,0,8.5],[4.5,2.6,.7],'copper');
 ball('NC pad',[13,0,9.5],1,'silver');
 box('NO terminal',[18,8,4.5],[3,2.5,1.5],'copper');
 box('NO insulated support',[18,11,13],[2.5,1.1,7],'poly');
 box('NO support foot',[18,10.5,5],[3,2,2],'poly');
 box('NO vertical conductor',[18,8,12.5],[1.5,1.5,7],'copper');
 box('NO conductor',[18,4,19.5],[2,4,.7],'copper');
 box('NO fixed blade',[15.5,0,19.5],[4.5,2.6,.7],'copper');
 ball('NO pad',[13,0,18.5],1,'silver');
 const z=position?16.5:11.5,dx=26,dz=z-13.5,len=Math.hypot(dx,dz);
 box('moving COM blade',[0,0,(z+13.5)/2],[len/2,2,.65],'copper',Math.atan2(dz,dx));
 ball('moving pad',[13,0,z],1,'silver');
 // Contact mechanism only; no unsupported floating actuator geometry.
 return objects;
}
function hit(o,p,d){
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
function render(position,width=480,height=320,view=0){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<32||height<32||width>640||height>480||![0,1].includes(view))throw new RangeError('Geçersiz render boyutu veya kamera');
 const objects=geometry(position);if(root.SecAcademyRay3D)return root.SecAcademyRay3D.renderScene(objects,width,height,view);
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
function state(position){geometry(position);return {nc:position===0,no:position===1};}
const api={ids,geometry,render,state,hit};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,pos=>geometry(pos));
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-contact-3d'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let active=undefined,revision=0;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){const selected=selectedId()===ids[0];if(active===selected)return;active=selected;const generation=++revision;host.replaceChildren();host.hidden=!active;if(!active)return;
 let pos=0,view=0;const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','İdeal değiştirici kontak üç boyutlu kesiti');const read=node('p');read.setAttribute('role','status');const controls=node('div');controls.className='buttons';
 const buttons=['Normal konum','İşletilmiş konum','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==ids[0])return;if(i===2)view=1-view;else pos=i;paint();};controls.append(b);return b;});
 function paint(){const ctx=canvas.getContext('2d');if(ctx){const im=ctx.createImageData(canvas.width,canvas.height);im.data.set(render(pos,canvas.width,canvas.height,view));ctx.putImageData(im,0,0);}const s=state(pos);read.textContent='COM–NC: '+(s.nc?'Süreklilik var':'Süreklilik yok')+' · COM–NO: '+(s.no?'Süreklilik var':'Süreklilik yok');buttons[0].setAttribute('aria-pressed',String(pos===0));buttons[1].setAttribute('aria-pressed',String(pos===1));}
 host.append(node('h3','Üç boyutlu değiştirici kontak'),node('p','Bakır renkli hareketli COM yaprağı sol destekten sağdaki iki sabit temas yüzeyine uzanır. Sağ alttaki sabit kontak NC, sağ üstteki NO. Gümüş renkli küçük yüzeyler temas noktalarıdır. İki ideal konum arasında geçerek elektriksel sürekliliği karşılaştır.'),controls,canvas,read,node('small','Yerel ışın izlemeli 3B render. Boyutlar temsili; üretici CAD modeli, dinamik mekanik bağlantı veya doğrulanmış fotogerçekçilik değildir.'));paint();}
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
