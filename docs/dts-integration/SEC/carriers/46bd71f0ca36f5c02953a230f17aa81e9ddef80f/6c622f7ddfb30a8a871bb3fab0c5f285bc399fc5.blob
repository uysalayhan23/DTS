/* SEC Academy: acoustic and light transducers, ideal educational solid geometry.
 * No device signatures, sound levels, flashing light or real alarm logic. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-2-04','SEC-2-07','SEC-3-05','SEC-4-05']);
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return id==='SEC-2-04'?'sense':id==='SEC-2-07'?'sound':'notify';}
function geometry(id,pos){
 const k=kind(id);if(pos!==0&&pos!==1)throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat}),ball=(name,c,r,mat)=>o.push({type:'sphere',name,c,r,mat});
 const ring=(name,c,r,innerR,halfZ,mat)=>o.push({type:'cylinder',name,c,r,innerR,halfZ,mat});
 box('insulating demonstration base',[0,0,1.5],[23,13,1.5],'base');
 if(k==='sense'){
  box('microphone PCB',[-12,0,4],[8,8,.8],'pcb');
  for(const x of [-18,-6])for(const y of [-6,6])cyl('microphone PCB support '+x+','+y,[x,y,3.1],.65,.3,'poly');
  cyl('microphone rear plate',[-12,0,6],5,1,'steel');
  ring('microphone diaphragm seating rim',[-12,pos?-4:0,pos?18:11.4],4.9,4.25,.35,'steel');
  for(const y of [-1.5,1.5])box('microphone terminal pad '+y,[-6,y,5.05],[.8,.6,.2],'copper');
  for(let j=0;j<8;j++){const a=j*Math.PI/4;box('microphone housing segment '+j,[-12+5*Math.cos(a),5*Math.sin(a),9],[1,1,2],'steel');}
  cyl('microphone diaphragm',[-12,pos? -4:0,pos?18:11.4],4.2,.15,'silver');
  cyl('microphone electrode',[-12,0,8.5],3.8,.25,'copper');
  box('acoustic processing IC',[-12,-6,5.4],[2.5,1.2,.6],'black');
  box('piezo PCB',[11,0,4],[8,8,.8],'pcb');
  for(const x of [5,17])for(const y of [-6,6])cyl('piezo PCB support '+x+','+y,[x,y,3.1],.65,.3,'poly');
  cyl('mechanical carrier',[11,0,6],6,1,'steel');
  ring('piezo substrate seating rim',[11,0,7.2],5.8,5.1,.3,'steel');
  for(const y of [-1.5,1.5])box('piezo terminal pad '+y,[17,y,5.05],[.8,.6,.2],'copper');
  cyl('piezo metal substrate',[11,pos?-4:0,pos?17:8],5,.35,'copper');
  cyl('piezo ceramic disk',[11,pos?-4:0,pos?17.65:8.65],4,.3,'white');
  cyl('piezo electrode',[11,pos?-4:0,pos?18:9],3.8,.05,'silver');
  box('piezo processing IC',[11,-6,5.4],[2.5,1.2,.6],'black');
 }else{
  const x=k==='sound'?0:-11;
  cyl('speaker mounting plate',[x,0,5],9,1,'steel');
  cyl('speaker magnet',[x,0,8],4.5,2,'black');
  cyl('speaker pole',[x,0,11],2,2,'steel');
  // Annular winding represented by segments, not an electrical winding calculation.
  for(let j=0;j<12;j++){const a=j*Math.PI/6;box('voice coil segment '+j,[x+3.3*Math.cos(a),3.3*Math.sin(a),12],[.75,.75,1],'copper');}
  const z=pos?20:14;
  cyl('speaker diaphragm',[x,0,z],8,.35,'silver');
  cyl('speaker central cap',[x,0,z+.7],3,.5,'black');
  ring('speaker diaphragm surround',[x,0,z],8.9,8.05,.4,'poly');
  ring('speaker cap decorative edge',[x,0,z+1.23],2.85,2.55,.04,'silver');
  ring('speaker fixed basket rim',[x,0,12.7],9,8.2,.4,'steel');
  for(const y of [-2,2])box('speaker terminal pad '+y,[x+9.7,y,5.2],[.65,.65,.25],'copper');
  for(let j=0;j<8;j++){const a=j*Math.PI/4;box('speaker basket strut '+j,[x+8*Math.cos(a),8*Math.sin(a),9],[.75,.75,3],'steel');}
  if(k==='notify'){
   box('optical PCB',[12,0,4],[8,8,.8],'pcb');
   for(const x of [6,18])for(const y of [-6,6])cyl('optical PCB support '+x+','+y,[x,y,3.1],.65,.3,'poly');
   ring('optical cover seating rim',[12,0,8.8],7.6,7.1,.4,'poly');
   for(const y of [-1.5,1.5])box('optical terminal pad '+y,[18,y,5.05],[.8,.6,.2],'copper');
   for(const dx of [-2,2])for(const y of [-2,2]){box('LED package '+dx+','+y,[12+dx,y,5.5],[1.3,1.3,.7],'white');ball('LED optical dome '+dx+','+y,[12+dx,y,6.7],.8,'lens');}
   const lz=pos?19:10;
   cyl('illustrative optical cover',[12,0,lz],7,.8,'lens');
   ring('optical cover exterior finish',[12,0,lz+.86],6.9,6.5,.06,'silver');
   box('driver IC',[12,-6,5.4],[2.6,1.2,.6],'black');
  }
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {kind:kind(id),expanded:pos===1,measurement:null};}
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
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos),'Ses ve ışık üreticisi');
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-transducer-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0,cancelRender=()=>{};const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;cancelRender();current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const k=kind(id);let pos=0,view=0,paintRevision=0;
 const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Ses ve ışık dönüştürücülerinin temsili üç boyutlu bileşenleri');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Açık kesit','Parçaları ayır','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else{if(pos===i&&canvas.getAttribute('aria-busy')==='true')return;pos=i;}paint();};controls.append(b);return b;});
 function paint(){
  cancelRender();const ticket=++paintRevision,key=k+'/'+pos+'/'+view;
  const owned=()=>generation===revision&&ticket===paintRevision&&selectedId()===id&&canvas.parentNode===host;
  const label=(pos?'Ayrılmış eğitim görünümü':'Açık kesit')+' · Gerçek ölçüm: hesaplanmıyor';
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
 const titles={sense:'Mikrofon ve piezoelektrik elemanın üç boyutlu yapısı',sound:'Elektromanyetik ses üreticisinin üç boyutlu yapısı',notify:'Ses ve ışık üreticilerinin üç boyutlu yapısı'};
 const detail={sense:'Soldaki mikrofonun metal gövdesi, diyaframı ve elektrodu; sağdaki piezoelektrik diskin metal altlığı, seramik katmanı ve elektrodu farklı fiziksel dönüşüm ilkelerini gösterir. Ayrılmış görünümde bu katmanları incele.',sound:'Mıknatıs, kutup parçası, temsili bobin katmanı, taşıyıcı ve diyaframı incele. Elektriksel enerjinin mekanik harekete ve ses oluşumuna dönüşmesi bir enerji dönüşümüdür.',notify:'Soldaki elektromanyetik ses dönüştürücü ve sağdaki LED optik birim farklı enerji dönüşümleri yapar. Ayrılmış görünüm diyaframı, bobini, LED paketlerini ve optik kapağı görünür kılar.'};
 host.append(node('h3',titles[k]),node('p',detail[k]),controls,canvas,read,node('small','Yerel ışın izlemeli katı geometri; temsili boyut ve malzemeler. Ayrılmış görünüm işletme durumu değildir. Gerçek ses, yanıp sönen ışık, algılama imzası, kalibre edilmiş optik/akustik ölçüm, üretici CAD veya fotogerçekçilik kabulü içermez.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
