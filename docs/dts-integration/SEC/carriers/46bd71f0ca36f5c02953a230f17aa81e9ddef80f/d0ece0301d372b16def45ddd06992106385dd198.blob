/* SEC Academy: generic electronics component families in educational 3D.
 * No manufacturer pinout, circuit schematic, protection topology or field control.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-4-01','SEC-4-02','SEC-4-06','SEC-4-07','SEC-4-08','SEC-4-09','SEC-4-12','SEC-4-14','SEC-4-15']);
const info={
 'SEC-4-01':['panel','Adresli panel ve çevrim arayüzü','Panelin işlemci kartı ve ayrı bilgi arayüzü farklı görevleri temsil eder.'],
 'SEC-4-02':['identity','Cihaz kimliği ve etiket','İki benzer cihazın fiziksel görünümü aynı olabilir. Kimlik ve mahal bilgisi ayrı kayıtlardır.'],
 'SEC-4-06':['isolation','Ayırma işlevi olan elektronik birim','Temsili anahtarlama elemanı ve değerlendirme kartı gösterilir. Arıza yolu veya ayırma davranışı modellenmez.'],
 'SEC-4-07':['single','Tek giriş modülü','Bir gözlem kanalı ve değerlendirme elemanı gösterilir.'],
 'SEC-4-08':['dual','Çift giriş modülü','İki bağımsız giriş işlevini temsil eden iki ayrı elektronik blok bulunur.'],
 'SEC-4-09':['compact','Kompakt giriş modülü','Küçük gövde, giriş değerlendirme elemanı ve haberleşme birimi gösterilir.'],
 'SEC-4-12':['zone','Bölge izleme arayüzü','Grup bilgisi ile tekil cihaz kimliği aynı şey değildir.'],
 'SEC-4-14':['roles','Çevrim kartı, repeater ve güç kaynağı','Solda bilgi arayüzü, ortada gösterge, sağda ayrı enerji birimi görülür.'],
 'SEC-4-15':['identity','Envanter ve cihaz kimliği','Cihaz gövdesinin benzerliği, kimliklerin benzersiz olduğunu kanıtlamaz.']
};
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return info[id][0];}
function geometry(id,pos){
 const k=kind(id);if(pos!==0&&pos!==1)throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat});
 const ring=(name,c,r,innerR,halfZ,mat)=>o.push({type:'cylinder',name,c,r,innerR,halfZ,mat});
 box('demonstration base',[0,0,1.5],[23,13,1.5],'base');
 function module(prefix,x,w,depth,blocks){
  box(prefix+' housing',[x,0,4],[w,depth,1],'white');
  for(const s of [-1,1]){box(prefix+' side wall '+s,[x+s*(w-.45),0,7.5],[.45,depth,2.5],'white');box(prefix+' end wall '+s,[x,s*(depth-.45),7.5],[w-.9,.45,2.5],'white');}
  for(const s of [-1,1])for(const t of [-1,1])cyl(prefix+' board support '+s+' '+t,[x+s*(w-1.7),t*(depth-1.7),6.05],.65,1.05,'poly');
  box(prefix+' PCB',[x,0,7.7],[w-.9,depth-.9,.6],'pcb');
  blocks.forEach((b,i)=>{
   const xx=x+b[1],yy=b[2];
   box(prefix+' '+b[0],[xx,yy,9.1],[b[3],b[4],.8],b[5]||'black');
   for(const side of [-1,1])for(let j=0;j<3;j++)box(prefix+' generic IC leg '+i+' '+side+' '+j,[xx+(j-1)*b[3]*.62,yy+side*(b[4]+.45),8.55],[.22,.5,.2],'silver');
  });
  for(const s of [-1,1])o.push({type:'cylinder',name:prefix+' mounting boss '+s,c:[x+s*(w-1.7),depth-1.7,8.7],r:.65,innerR:.3,halfZ:.4,mat:'steel'});
  box(prefix+' cover',[x,0,pos?23:16],[w,depth,.8],'white');
  for(const side of [-1,1])for(const end of [-1,1])ring(prefix+' cover retaining rim '+side+','+end,[x+side*(w-1.7),end*(depth-1.7),pos?24:17],.7,.32,.2,'steel');
  box(prefix+' front enclosure finish',[x,-depth-.06,7.5],[w-1.1,.06,1.8],'silver');
  box(prefix+' neutral cover inset',[x,0,(pos?23:16)+.86],[w-2,depth-2,.06],'poly');
  for(const side of [-1,1])box(prefix+' board edge spacer '+side,[x+side*(w-1.4),0,6.8],[.25,Math.max(1,depth-3),.3],'poly');
 }
 if(k==='panel'){
  module('panel',-9,12,11,[['processor',0,1,3.3,3],['memory',-6,-4,2,1.6]]);
  module('interface',13,8,9,[['information block',0,1,3,2.5]]);
 }else if(k==='identity'){
  for(const x of [-12,12]){cyl('device base '+x,[x,0,4.5],8,1.5,'white');cyl('device PCB '+x,[x,0,7],6.5,.7,'pcb');box('evaluation block '+x,[x,0,8.8],[2.6,2.6,.8],'black');cyl('device cover '+x,[x,pos?3:0,pos?20:11],8,.9,'white');}
  for(const x of [-12,12]){
   for(let j=0;j<4;j++){const a=j*Math.PI/2;cyl('device PCB support '+x+' '+j,[x+5*Math.cos(a),5*Math.sin(a),6.2],.6,.2,'poly');}
   ring('device cover seating rim '+x,[x,pos?3:0,pos?21.15:12.15],7.6,6.9,.25,'poly');
  }
 }else if(k==='roles'){
  module('information',-15,6,8,[['interface IC',0,0,2.3,2.5]]);
  box('display housing',[0,0,6],[6,8,3],'white');box('display board',[0,0,9.6],[5.4,7.2,.5],'pcb');
  box('display face',[0,pos?3:0,pos?21:11],[5.5,6,.7],'black');
  box('energy unit housing',[15,0,6],[6,8,3],'steel');box('energy board',[15,0,9.7],[5.2,7,.5],'pcb');
  box('generic magnetic component',[15,1,12],[2.7,2.7,1.7],'steel');cyl('generic capacitor',[12.3,-4,11.4],1.3,1.2,'black');cyl('generic capacitor 2',[17.7,-4,11.4],1.3,1.2,'black');
  box('energy unit cover',[15,pos?3:0,pos?23:16],[6,8,.7],'white');
  for(const x of [0,15])for(const dx of [-4,4])for(const y of [-5,5])cyl('auxiliary board support '+x+' '+dx+','+y,[x+dx,y,9.1],.6,.2,'poly');
  for(const x of [11,19])ring('energy cover retaining rim '+x,[x,pos?3:0,pos?23.9:16.9],.7,.3,.2,'steel');
 }else{
  const w=k==='compact'?8:15,depth=k==='compact'?8:10;
  const blocks=k==='dual'?[['observation A',-7,1,2.8,2.2],['observation B',7,1,2.8,2.2],['evaluation',0,-5,2.8,1.8]]:
    k==='zone'?[['group interface',-6,1,3,2.6],['evaluation',5,-3,3,2.3]]:
    k==='isolation'?[['generic switching element',-5,1,3,2.8,'steel'],['evaluation',5,-3,3,2.3]]:
    k==='compact'?[['observation',-3,1,1.6,1.7],['evaluation',3,-2,1.6,1.7]]:
    [['observation A',-5,1,3,2.6],['evaluation',5,-3,3,2.3]];
  module(k,0,w,depth,blocks);
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {kind:kind(id),expanded:pos===1,observation:null};}
function displayPixels(ctx,pixels,w,h,owns){
 if(!owns())return false;
 if(!(pixels instanceof Uint8ClampedArray)||pixels.length!==w*h*4)throw new TypeError('Geçersiz render verisi');
 const im=ctx.createImageData(w,h);im.data.set(pixels);
 if(!owns())return false;
 ctx.putImageData(im,0,0);return owns();
}
function renderQuality(ray,objects,w,h,view){return typeof ray.renderStudio==='function'?ray.renderStudio(objects,w,h,view,{samples:2,studioEffects:true}):ray.renderScene(objects,w,h,view);}
function renderSliced(ray,objects,w,h,view,schedule,owns,onProgress,onComplete,onError,now=()=>typeof performance==='object'&&typeof performance.now==='function'?performance.now():Date.now()){
 let cancelled=false,job;
 const valid=()=>!cancelled&&owns();
 const fail=e=>{if(valid())onError(e);};
 function tick(){
  if(!valid())return;
  try{
   if(!job){
    if(typeof ray.createStudioJob!=='function'){
     const pixels=renderQuality(ray,objects,w,h,view);if(valid())onComplete(pixels);return;
    }
    job=ray.createStudioJob(objects,w,h,view,{samples:2,studioEffects:true});
   }
   // Bound work by elapsed time and rows, retaining identical sampling and row order.
   const began=now();let done=false,rows=0;
   do{done=job.step(1);rows++;}while(!done&&valid()&&rows<6&&now()-began<8);
   if(!valid())return;
   if(done){onComplete(job.pixels);return;}
   onProgress(job.progress);
   if(valid())schedule(tick);
  }catch(e){fail(e);}
 }
 try{if(valid())schedule(tick);}catch(e){fail(e);}
 return ()=>{cancelled=true;};
}
const api={ids,kind,geometry,state,displayPixels,renderQuality,renderSliced};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos));
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-panel-modules-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0,cancelRender=()=>{};const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;cancelRender();current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const k=kind(id);let pos=0,view=0,paintRevision=0;
 const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',info[id][1]+' üç boyutlu eğitim görünümü');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Bileşen görünümü','Muhafazayı daha fazla ayır','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else{if(pos===i&&canvas.getAttribute('aria-busy')==='true')return;pos=i;}paint();};controls.append(b);return b;});
 function paint(){
  cancelRender();const ticket=++paintRevision,key=k+'/'+pos+'/'+view;
  const owned=()=>generation===revision&&ticket===paintRevision&&selectedId()===id&&canvas.parentNode===host;
  const label=(pos?'Ayrılmış eğitim görünümü':'Açık kesit')+' · Elektriksel durum: bu geometriden hesaplanmaz';
  buttons.slice(0,2).forEach((b,i)=>b.setAttribute('aria-pressed',String(pos===i)));
  let ctx;
  const fail=()=>{if(!owned())return;cache.delete(key);try{ctx?.clearRect(0,0,360,240);}catch{}canvas.setAttribute('aria-busy','false');read.textContent=label+' · Görüntü oluşturulamadı; yeniden deneyin';};
  try{
   ctx=canvas.getContext('2d');if(!ctx){fail();return;}
   const display=pixels=>{if(!displayPixels(ctx,pixels,360,240,owned))return false;canvas.setAttribute('aria-busy','false');read.textContent=label;return true;};
   if(cache.has(key)){display(cache.get(key));return;}
   ctx.clearRect(0,0,360,240);canvas.setAttribute('aria-busy','true');read.textContent=label+' · Görüntü hazırlanıyor %0';
   const schedule=fn=>typeof root.requestAnimationFrame==='function'?root.requestAnimationFrame(fn):root.setTimeout(fn,0);
   cancelRender=renderSliced(ray,geometry(id,pos),360,240,view,schedule,owned,
    progress=>{if(owned())read.textContent=label+' · Görüntü hazırlanıyor %'+Math.floor(progress*100);},
    pixels=>{if(display(pixels))cache.set(key,pixels);},
    fail);
  }catch(e){fail();}
 }
 host.append(node('h3',info[id][1]),node('p',info[id][2]),controls,canvas,read,node('small','Yerel ışın izlemeli temsili katı geometri. Gövde ve elektronik parçalar üretici CAD modeli değildir; gerçek devre, terminal, elektriksel ölçüm, koruma ayarı veya fotogerçekçilik kabulü içermez.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
