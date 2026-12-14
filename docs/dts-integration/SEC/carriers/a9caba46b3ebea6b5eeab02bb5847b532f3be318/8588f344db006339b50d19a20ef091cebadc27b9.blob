/* SEC Academy: reusable ideal 3D component geometry, not a manufacturer's model. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-2-02','SEC-4-10','SEC-4-11','SEC-4-13']);
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return id==='SEC-2-02'?'reed':'relay';}
function geometry(id,pos){
 const type=kind(id);if(![0,1].includes(pos))throw new RangeError('Geçersiz konum');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),ball=(name,c,r,mat)=>o.push({type:'sphere',name,c,r,mat});
 const cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat});
 const ring=(name,c,r,innerR,halfZ,mat)=>o.push({type:'cylinder',name,c,r,innerR,halfZ,mat});
 if(type==='reed'){
  // Open educational cutaway: omit transparent glass from opaque ray engine.
  box('insulating cradle',[0,0,1.5],[23,9,1.5],'base');
  for(const x of [-17,17])box('glass cross-section support '+x,[x,0,4],[2,3,1],'poly');
  box('left lead',[-19,0,8],[5,1,1],'silver');box('right lead',[19,0,8],[5,1,1],'silver');
  box('fixed reed',[7,0,8],[7,1.25,.4],'steel');
  const endZ=pos?8.8:11.2,z=(8+endZ)/2,dx=14,dz=endZ-8;
  box('moving reed',[-7,0,z],[Math.hypot(dx,dz)/2,1.25,.4],'steel',Math.atan2(dz,dx));
  // Pads at contact surface, touching in the closed state.
  ball('fixed pad',[0,0,8],.4,'silver');ball('moving pad',[0,0,endZ],.4,'silver');
  box('left terminal',[-22,0,5],[2,2,2],'copper');box('right terminal',[22,0,5],[2,2,2],'copper');
  for(const x of [-17,17]){for(const y of [-2.2,2.2])cyl('glass cradle foot '+x+','+y,[x,y,3.3],.8,.3,'poly');ring('terminal insulating rim '+x,[x<0?-22:22,0,7.35],1.8,1.1,.35,'poly');}
 }else{
  box('insulating base',[0,0,1.5],[23,13,1.5],'base');
  box('magnetic yoke',[-11,0,5],[9,4,1.5],'steel');
  box('magnetic core',[-14,0,12],[2.5,2.5,7],'steel');
  box('coil former',[-14,0,11],[5,5,4.8],'poly');
  for(let j=0;j<9;j++){const z=7+j;for(const side of [-1,1]){box('winding X '+j+' '+side,[-14+side*5.15,0,z],[.35,5.5,.37],'copper');box('winding Y '+j+' '+side,[-14,side*5.15,z],[4.8,.35,.37],'copper');}}
  box('upper magnetic pole',[-10,0,20],[7,3,1],'steel');
  box('armature pivot',[1,0,17],[2,2,2],'steel');
  const z=pos?12:16,dx=14,dz=z-17;
  box('armature',[8,0,(17+z)/2],[Math.hypot(dx,dz)/2,2,.65],'steel',Math.atan2(dz,dx));
  box('contact terminal',[18,0,5],[3,3,2],'copper');
  box('fixed contact support',[18,0,8],[2,2,2],'copper');
  box('fixed contact blade',[16.5,0,10],[2.5,1.7,.4],'copper');
  ball('fixed contact',[15,0,10.8],.6,'silver');
  ball('moving contact',[15,0,z],.6,'silver');
  box('insulating partition',[4,8,10],[1.2,2,7],'poly');
  for(const x of [-19,19])for(const y of [-9,9])ring('base mounting washer '+x+','+y,[x,y,3.45],1.1,.5,.45,'steel');
  for(const y of [-4,4])box('former side support '+y,[-14,y,5.8],[4,.6,.6],'poly');
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {closed:pos===1,principle:kind(id),feedback:null};}
const api={ids,geometry,state,kind};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos));
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-device-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0;const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const reed=kind(id)==='reed';let pos=0,view=0;const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',reed?'Temsili reed kontak kesiti':'Temsili elektromanyetik röle kesiti');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Açık kontak gözlemi','Kapalı kontak gözlemi','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else pos=i;paint();};controls.append(b);return b;});
 function paint(){const ctx=canvas.getContext('2d');if(ctx){const key=kind(id)+'/'+pos+'/'+view;if(!cache.has(key))cache.set(key,ray.renderScene(geometry(id,pos),360,240,view));const im=ctx.createImageData(360,240);im.data.set(cache.get(key));ctx.putImageData(im,0,0);}read.textContent='İdeal kontak: '+(state(id,pos).closed?'Süreklilik var':'Süreklilik yok')+' · Harici cihaz gözlemi: bilinmiyor';buttons.slice(0,2).forEach((b,i)=>b.setAttribute('aria-pressed',String(pos===i)));}
 host.append(node('h3',reed?'Reed anahtarın üç boyutlu kesiti':'Elektromanyetik rölenin üç boyutlu kesiti'),node('p',reed?'İki metal yaprak ve uçlar gösterilir. Saydam cam zarf, içini görebilmek için bu açık kesitte çizilmemiştir; yeşil parçalar temsili yalıtkan desteklerdir. Gerçek manyetik alan hesabı yapılmaz.':'Bakır renkli sargı katmanları, çelik renkli manyetik nüve, hareketli armatür ve temas noktalarını karşılaştır. Sargı katmanları gerçek tel sarımı değil, temsili geometridir. Görüntüde seçilen konum ideal bir eğitim kaydıdır; bobin akımı, kuvvet veya gerçek mekanik tepki hesaplanmaz.'),controls,canvas,read,node('small','Yerel ışın izlemeli katı geometri. Temsili boyutlar; üretici CAD, gerçek cihaz kalibrasyonu ve fotogerçekçilik kabulü değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
