/* SEC Academy: generic access component educational 3D exhibits.
 * No real credentials, security configuration, wiring, lock defeat or control.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-5-01','SEC-5-02','SEC-5-03','SEC-5-04','SEC-5-05','SEC-5-06']);
const kinds=['reader','interface','position','actuator','counter','identity'];
function kind(id){const i=ids.indexOf(id);if(i<0)throw new RangeError('Geçersiz ders');return kinds[i];}
function geometry(id,pos){
 const k=kind(id);if(pos!==0&&pos!==1)throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat});
 const ring=(name,c,r,innerR,halfZ,mat)=>o.push({type:'cylinder',name,c,r,innerR,halfZ,mat});
 box('demonstration base',[0,0,1.5],[23,13,1.5],'base');
 if(k==='reader'||k==='identity'){
  box('reader housing',[-12,0,5],[8,9,2],'black');box('reader PCB',[-12,0,8],[6.8,7.8,.5],'pcb');
  box('reader interface IC',[-12,1,9],[2.8,2,.5],'black');
  box('reader face',[-12,pos?-5:0,pos?18:11],[8,9,.8],'white');
  box('controller housing',[10,0,5],[10,10,2],'white');box('controller PCB',[10,0,8],[8.8,8.8,.5],'pcb');
  box('controller processor',[10,0,9.4],[3.2,3.2,.8],'black');
  for(let j=0;j<5;j++)box('generic board component '+j,[4+j*3,-6,9.2],[.8,.8,.7],'silver');
  box('controller cover',[10,pos?5:0,pos?22:13],[10,10,.8],'white');
  // Non-electrical surface detail, no modeled wiring or manufacturer dimensions.
  for(const x of [-19,-5])box('reader housing edge '+x,[x,-8.6,5],[.3,.3,1.7],'poly');
  for(const x of [2,18])box('controller cover lip '+x,[x,(pos?5:0)-9.7,pos?21.1:12.1],[.45,.25,.28],'poly');
  box('controller matte label field',[10,(pos?5:0)-3,(pos?22:13)+.85],[4.8,2.1,.08],'black');
  // Isolated decorative component solids: no inferred pinout or conductive routes.
  for(let j=0;j<3;j++)box('reader face bevel '+j,[-12,pos?-5:0,(pos?18:11)+.83+j*.12],[7.6-j*.2,8.6-j*.2,.08],'black');
  box('reader indicator window',[-12,(pos?-5:0)-6.8,(pos?18:11)+1.3],[2,.55,.17],'poly');
  for(let j=0;j<4;j++)box('controller enclosure rib '+j,[1.1+j*5.9,8.8,5.1],[.35,.5,1.2],'poly');
  for(const x of [-17,-7])for(const y of [-6,6])cyl('reader PCB support '+x+','+y,[x,y,7.25],.55,.25,'poly');
  for(const x of [3,17])for(const y of [-7,7])cyl('controller PCB support '+x+','+y,[x,y,7.25],.55,.25,'poly');
  box('reader outer face satin inset',[-12,(pos?-5:0)+2,(pos?18:11)+1.19],[6.8,4.2,.04],'poly');
  for(const y of [-4,4])ring('controller cover fastener recess '+y,[18,(pos?5:0)+y,pos?23:14],.8,.35,.2,'steel');
 }else if(k==='interface'){
  for(let i=0;i<3;i++){
   const x=-14+i*14;box('generic module '+i,[x,0,5],[6,8,2],'white');box('board '+i,[x,0,8],[5,7,.5],'pcb');
   box('functional block '+i,[x,0,9.4],[3,3,.8],i===2?'steel':'black');
   box('cover '+i,[x,pos?4:0,pos?18:12],[6,8,.7],'white');
   for(const dx of [-4,4])for(const y of [-5,5])cyl('module PCB support '+i+' '+dx+','+y,[x+dx,y,7.25],.55,.25,'poly');
   for(const side of [-1,1])box('module exterior trim '+i+' '+side,[x+side*5.7,-7.7,5.6],[.2,.25,1.3],'poly');
   box('module top identification field '+i,[x,(pos?4:0)-2,(pos?18:12)+.76],[3,1.4,.06],'black');
   ring('module cover fastener recess '+i,[x+4,(pos?4:0)+5,pos?18.9:12.9],.7,.3,.2,'steel');
  }
 }else if(k==='position'){
  box('door sample',[-8,3,12],[9,1,9],'white');box('frame sample',[9,3,12],[2,2,9],'steel');
  box('generic position sensor body',[-1,-2,12],[2,2,3],'poly');box('generic request interface',[13,-7,6],[5,4,3],'white');
  box('interface face',[13,pos?-9:-7,pos?15:9.6],[4,3,.6],'black');
  box('request interface button rim',[13,pos?-9:-7,(pos?15:9.6)+.75],[2.5,1.8,.16],'steel');
  box('request interface button cap',[13,pos?-9:-7,(pos?15:9.6)+1.03],[2.15,1.45,.23],'poly');
  box('request housing lower finish',[13,-10.94,4.6],[4.5,.06,1.2],'silver');
  box('frame exterior trim',[9,.85,12],[1.8,.15,8.7],'silver');
  box('position sensor housing face',[-1,-4.05,12],[1.8,.1,2.6],'white');
  for(const x of [-14,-2])box('door demonstration support '+x,[x,3,3.3],[1.4,2,.3],'poly');
  for(const x of [10,16])ring('interface face retaining rim '+x,[x,pos?-9:-7,pos?15.8:10.4],.65,.3,.2,'steel');
 }else if(k==='actuator'){
  // Separate principle demonstration, not internal geometry of an installed lock.
  box('electromagnetic sample base',[-11,0,5],[9,8,2],'poly');
  box('ferromagnetic core',[-11,0,10],[2,2,3],'steel');
  for(let j=0;j<5;j++)for(const side of [-1,1]){
   box('winding X '+j+' '+side,[-11+side*4,0,8+j],[.4,4.4,.35],'copper');
   box('winding Y '+j+' '+side,[-11,side*4,8+j],[3.6,.4,.35],'copper');
  }
  box('separate ferromagnetic specimen',[-11,pos?4:0,pos?20:15],[6,6,1],'steel');
  box('generic electromechanical module',[12,0,6],[7,7,3],'steel');
  box('module cover',[12,pos?4:0,pos?18:10],[7,7,.6],'white');
  for(const x of [-17,-5])for(const y of [-6,6])cyl('demonstration mounting support '+x+','+y,[x,y,3.25],.8,.25,'poly');
  for(let j=0;j<4;j++)box('external module housing rib '+j,[6.4+j*3.7,6.6,6],[.32,.4,2.2],'steel');
  box('specimen brushed top',[-11,pos?4:0,(pos?20:15)+1.08],[5.65,5.65,.08],'silver');
  box('module cover identification field',[12,(pos?4:0)-2,(pos?18:10)+.67],[3.8,1.6,.07],'black');
  for(const x of [7,17])ring('generic enclosure cover recess '+x,[x,pos?4:0,pos?18.8:10.8],.8,.35,.2,'steel');
 }else{
  // External turnstile form only: no internal release or blocking mechanism.
  for(const x of [-13,13]){box('pedestal '+x,[x,0,9],[5,8,6],'steel');box('top '+x,[x,0,16],[5.5,8.5,.7],'black');}
  box('fixed illustrative barrier',[-5,0,13],[3, .7,.7],'steel');
  box('separate display body',[0,-5,5],[5,3,2],'poly');
  box('display face',[0,pos?-7:-5,pos?13:7.7],[4,2,.5],'black');
  for(const x of [-13,13])box('external pedestal foot '+x,[x,0,3.25],[5.7,8.7,.25],'steel');
  for(const x of [-13,13]){
   box('pedestal front brushed panel '+x,[x,-8.06,9],[4.5,.06,5.4],'silver');
   box('pedestal upper trim '+x,[x,-8.11,15],[4.8,.08,.25],'black');
  }
  for(const x of [-13,13])box('pedestal exterior side finish '+x,[x+4.98,0,9],[.06,7.4,5.2],'steel');
  box('display neutral glass',[0,pos?-7:-5,(pos?13:7.7)+.57],[3.2,1.45,.07],'lens');
  for(const x of [-3.5,3.5])ring('display face bezel recess '+x,[x,pos?-7:-5,pos?13.7:8.4],.6,.25,.2,'steel');
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {kind:kind(id),expanded:pos===1,authorization:null,physicalObservation:null};}
const descriptions={
 reader:['Okuyucu ve kontrolör','İki elektronik birimin gövdesi, devre kartı ve değerlendirme elemanlarını karşılaştır. Okuyucu bilgi alır; kontrolör değerlendirme işlevini üstlenir.'],
 interface:['Bilgi ve enerji arayüzleri','Üç ayrı kavramsal elektronik birimi incele. Veri arayüzü ve enerji kaynağı farklı görevler yapar. Bu kartlar gerçek terminal veya protokol modeli değildir.'],
 position:['Konum ve istek bilgisi','Temsili kapı ve çerçeve, konum algılayıcı gövdesi ve ayrı istek arayüzünü incele. Konum ve istek birbirinden bağımsız gözlemlerdir.'],
 actuator:['Elektromanyetik etkileşim ve elektromekanik birim','Ayrı tezgâh örneğinde bakır renkli sargı katmanları ve ferromanyetik malzeme gösterilir. Sağdaki elektromekanik birimin dış gövdesi ayrı cihaz ailesini temsil eder. Gerçek kilit mekanizması gösterilmez.'],
 counter:['Turnike dış yapısı ve olay sayacı','Temsili turnike gövdesi ve bağımsız göstergeyi incele. İzin ile doğrulanmış geçiş farklı kayıtlardır. Görsel bariyer hareketi veya gerçek geçiş kontrolü üretmez.'],
 identity:['Kimlik ve yetki değerlendirme birimleri','Okuyucu ve kontrolör kartlarının farklı görevlerini incele. Kimlik doğrulama ve yetki ayrı değerlendirmelerdir. Gerçek kimlik bilgisi kullanılmaz.']
};
// Use existing studio renderer only for this exhibit; shared renderer remains unchanged.
function displayPixels(ctx,pixels,w,h,owns){
 if(!owns())return false;
 if(!(pixels instanceof Uint8ClampedArray)||pixels.length!==w*h*4)throw new TypeError('Geçersiz render verisi');
 const im=ctx.createImageData(w,h);im.data.set(pixels);
 if(!owns())return false;
 ctx.putImageData(im,0,0);return owns();
}
function renderQuality(ray,objects,w,h,view){
 return typeof ray.renderStudio==='function'?ray.renderStudio(objects,w,h,view,{samples:2,studioEffects:true}):ray.renderScene(objects,w,h,view);
}
// Render the exact same studio pixels in short, cancellable row slices.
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
const api={ids,kind,geometry,state,renderQuality,renderSliced,displayPixels};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos));
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-access-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0,cancelRender=()=>{};const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;cancelRender();current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const k=kind(id);let pos=0,view=0,paintRevision=0;
 const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',descriptions[k][0]+' üç boyutlu eğitim görünümü');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Bileşen görünümü','Parçaları ayır','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else {if(pos===i&&canvas.getAttribute('aria-busy')==='true')return;if(pos===i&&cache.has(k+'/'+pos+'/'+view))return;pos=i;}paint();};controls.append(b);return b;});
 function paint(){
  cancelRender();const ticket=++paintRevision,key=k+'/'+pos+'/'+view;
  const owned=()=>generation===revision&&ticket===paintRevision&&selectedId()===id&&canvas.parentNode===host;
  const label=(pos?'Ayrılmış eğitim görünümü':'Bileşen görünümü')+' · Yetki ve fiziksel gerçekleşme: bu geometriden belirlenemez';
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
 host.append(node('h3',descriptions[k][0]),node('p',descriptions[k][1]),controls,canvas,read,node('small','Temsili üç boyutlu katı geometri. Ayrılmış görünüm işletme durumu değildir; gerçek cihaz ölçüsü, kurulum, kilit kontrolü, güvenlik performansı veya fotogerçekçilik kabulü içermez.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
