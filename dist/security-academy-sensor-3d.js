/* SEC Academy: thermal and PIR solid geometry, educational exploded/open sections. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-3-03','SEC-4-04','SEC-2-03']);
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return id==='SEC-2-03'?'pir':id==='SEC-4-04'?'multi':'heat';}
function geometry(id,pos){
 const k=kind(id);if(![0,1].includes(pos))throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat}),ball=(name,c,r,mat)=>o.push({type:'sphere',name,c,r,mat});
 if(k==='pir'){
  box('housing base',[0,0,2],[19,13,2],'white');
  for(const x of [-14,14])for(const y of [-8,8])cyl('PCB support '+x+','+y,[x,y,4],1,.65,'poly');
  for(const x of [-17.5,17.5])box('side enclosure edge '+x,[x,0,8],[.75,11,4],'white');
  box('PCB',[0,0,5],[16,10,1],'pcb');
  box('sensor package',[0,0,8],[4,3,2],'steel');
  for(const x of [-1.5,1.5])box('pyroelectric element '+x,[x,0,10.3],[1,.9,.3],'silver');
  box('processing IC',[9,2,7],[3,2,.9],'black');
  for(let j=0;j<6;j++)box('IC lead '+j,[6+j*1.2,-.6,6.6],[.3,.9,.2],'silver');
  for(const x of [-10,-7])box('generic passive component '+x,[x,-5,6.5],[1.1,.65,.5],'silver');
  // Lens is a separate illustrative array, not a calibrated Fresnel optic.
  const ly=pos?7:0,lz=pos?23:16;
  for(let j=0;j<5;j++)for(let i=0;i<5;i++)box('lens facet '+i+','+j,[(i-2)*3.5,ly+(j-2)*2.6,lz-Math.abs(i-2)*.65],[1.65,1.2,.45],'lens',(i-2)*.12);
  // Decorative non-electrical housing accents; no sensing or coverage inference.
  for(const x of [-17.5,17.5])box('side edge satin finish '+x,[x,-10.94,8],[.52,.06,3.6],'silver');
  box('rear enclosure edge',[0,12,9],[18,1,7],'white');
 }else{
  cyl('base',[0,0,2],21,2,'white');cyl('PCB',[0,0,5],18,1,'pcb');
  o.push({type:'cylinder',name:'base seating rim',c:[0,0,4.6],r:20.5,innerR:18.7,halfZ:.6,mat:'white'});
  for(const x of [-15,15])for(const y of [-5,5])cyl('PCB support '+x+','+y,[x,y,3.5],.8,.5,'poly');
  for(const x of [-6,6])box('generic passive component '+x,[x,-8,6.5],[1.1,.65,.5],'silver');
  const x=k==='multi'?-9:0;
  for(const dx of [-1.1,1.1])box('sensor lead '+dx,[x+dx,0,9],[.25,.25,3],'silver');
  ball('temperature sensitive bead',[x,0,12],1.8,'black');
  box('sensor guard base',[x,0,7],[4,3,.7],'white');
  for(const dx of [-4,4])box('guard upright '+dx,[x+dx,0,12],[.55,.7,5],'white');
  box('guard top',[x,0,17],[4.5,.7,.6],'white');
  box('processing IC',[0,-10,7],[3,2,1],'black');
  if(k==='multi'){cyl('optical compartment floor',[9,2,7],7,1,'black');for(let j=0;j<5;j++){const a=j*Math.PI/4;box('illustrative rib '+j,[9+6*Math.cos(a),2+6*Math.sin(a),10],[.8,.8,2],'black');}box('optical package A',[6,1,9],[1.5,1.5,1.5],'steel');box('optical package B',[10,5,9],[1.5,1.5,1.5],'steel');}
  // Lifted housing segment is for viewing, not a physical operating condition.
  const z=pos?23:12;
  // Separate lifted annular top rim; open center remains visible in both views.
  o.push({type:'cylinder',name:'housing upper rim',c:[0,0,z+5.6],r:19.4,innerR:17.2,halfZ:.6,mat:'white'});
  for(let j=0;j<6;j++){const a=(j+.5)*Math.PI/3;cyl('outer seating finish '+j,[19.7*Math.cos(a),19.7*Math.sin(a),5.27],.45,.07,'silver');}
  for(let j=0;j<9;j++){const a=j*Math.PI/8;box('housing rib '+j,[18*Math.cos(a),18*Math.sin(a),z],[1.2,1.2,5],'white');}
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {kind:kind(id),expanded:!!pos,measurement:null};}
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
 const d=root.document,host=d.getElementById('sec-sensor-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0,cancelRender=()=>{};const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){const id=selectedId();if(id===current)return;cancelRender();current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const k=kind(id);let pos=0,view=0,paintRevision=0;const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Algılayıcı bileşenlerinin temsili üç boyutlu görünümü');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Açık kesit','Parçaları ayır','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else{if(pos===i&&canvas.getAttribute('aria-busy')==='true')return;pos=i;}paint();};controls.append(b);return b;});
 function paint(){
  cancelRender();const ticket=++paintRevision,key=k+'/'+pos+'/'+view;
  const owned=()=>generation===revision&&ticket===paintRevision&&selectedId()===id&&canvas.parentNode===host;
  const label=(pos?'Ayrılmış eğitim görünümü':'Açık kesit')+' · Ölçüm: bu geometriden hesaplanmaz';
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
 const titles={pir:'PIR algılayıcının üç boyutlu bileşenleri',heat:'Isı algılayıcının üç boyutlu bileşenleri',multi:'Çoklu algılayıcının üç boyutlu bileşenleri'};
 const detail={pir:'Temsili optik yüzey dizisi, iki piroelektrik eleman ve işlemci kartını incele. Ayrılmış görünüm optik elemanı görünür kılar. Bu yüzeyler gerçek Fresnel optik hesabı veya algılama alanı değildir.',heat:'Isıya duyarlı temsili elemanı, uçları, koruyucu yapıyı ve elektronik kartı incele. Muhafaza parçasını kaldıran görünüm yalnız parçaların yerini öğretir.',multi:'Isıya duyarlı eleman ile ayrı optik bölmenin farklı görevlerini incele. Görsel, gerçek çoklu algılayıcının birleştirme algoritması veya duyarlılık ölçümü değildir.'};
 host.append(node('h3',titles[k]),node('p',detail[k]),controls,canvas,read,node('small','Yerel ışın izlemeli katı geometri, temsili boyut ve malzemeler. Ayrılmış görünüm fiziksel çalışma durumu değildir. Montaj destekleri ve açık muhafaza halkaları da temsili eğitim geometrileridir. Üretici CAD, optik/ısıl kalibrasyon ve fotogerçekçilik kabulü açık.'));paint();}
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
