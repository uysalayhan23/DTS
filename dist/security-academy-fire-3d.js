/* SEC Academy: actual solid geometry for two educational fire components.
 * Open cutaway, illustrative dimensions; no certified device or actual alarm model.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-3-02','SEC-4-03','SEC-3-04','SEC-4-05']);
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return ['SEC-3-02','SEC-4-03'].includes(id)?'optical':'manual';}
function geometry(id,pos){
 const k=kind(id);if(![0,1].includes(pos))throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat}),ball=(name,c,r,mat)=>o.push({type:'sphere',name,c,r,mat});
 if(k==='optical'){
  // Open sector view of a schematic round optical chamber, not an airflow/coverage model.
  cyl('mounting base',[0,0,2],22,2,'white');
  cyl('printed circuit board',[0,0,5],18,1,'pcb');
  for(const y of [-15,15])for(const x of [-5,5])cyl('PCB support '+x+','+y,[x,y,3.9],.7,.3,'poly');
  cyl('optical chamber floor',[0,0,7],13,1,'black');
  for(let j=0;j<10;j++){const a=(j-1)*Math.PI/8;box('illustrative chamber rib '+j,[12*Math.cos(a),12*Math.sin(a),12],[1.1,1.1,4],'black');}
  box('emitter package',[-6,0,10],[2.8,2.1,2],'black');
  ball('emitter optical surface',[-3.5,0,10],1.3,'lens');
  box('receiver package',[0,6,10],[2.1,2.8,2],'black');
  ball('receiver optical surface',[0,3.5,10],1.3,'lens');
  box('evaluation chip',[0,-15,6.7],[3.1,1.6,.7],'black');
  for(const side of [-1,1])for(let j=0;j<4;j++)box('generic evaluation package leg '+side+','+j,[(j-1.5)*1.3,-15+side*2,6.35],[.23,.45,.2],'silver');
  o.push({type:'cylinder',name:'chamber floor seating collar',c:[0,0,8.1],r:13.3,innerR:12.6,halfZ:.25,mat:'steel'});
  for(const x of [-15,15]){o.push({type:'cylinder',name:'mounting boss '+x,c:[x,0,7.5],r:1.7,innerR:.8,halfZ:1.5,mat:'white'});o.push({type:'cylinder',name:'annular collar '+x,c:[x,0,9.2],r:1.9,innerR:.8,halfZ:.2,mat:'steel'});}
  // Generic seating rim and hollow bosses; no production dimensions or airflow claims.
  o.push({type:'cylinder',name:'mounting perimeter rim',c:[0,0,4.5],r:21.5,innerR:19.5,halfZ:.5,mat:'white'});
  // Exterior finish only: no inferred circuit or airflow geometry.
  for(const x of [-15,15])cyl('decorative boss face '+x,[x,0,9.45],.68,.05,'steel');
  for(const [x,y] of [[-17,-6],[17,-6],[-17,6],[17,6]])cyl('base surface detail '+x+','+y,[x,y,4.05],.55,.08,'poly');
  // Decorative molding accents on the existing outer rim, not a physical pinout.
  for(let j=0;j<6;j++){const a=(j+.5)*Math.PI/3;cyl('outer rim finish '+j,[20.4*Math.cos(a),20.4*Math.sin(a),5.05],.52,.05,'silver');}
  if(pos)for(const [x,y,z] of [[-2,-2,13],[2,1,14],[-1,3,15],[3,-2,13],[-4,-4,15],[4,0,16]])ball('enlarged illustrative particle '+x+','+y,[x,y,z],.9,'white');
 }else{
  box('back plate',[0,0,1.5],[22,14,1.5],'red');
  box('rear wall',[0,12,10],[22,1.5,8.5],'red');
  box('left wall',[-20.5,0,10],[1.5,12,8.5],'red');
  box('right wall',[20.5,0,10],[1.5,12,8.5],'red');
  box('electronics board',[11,5,4],[7,5,.8],'pcb');
  for(const x of [6,16])for(const y of [1,9])cyl('board mounting support '+x+','+y,[x,y,3.1],.65,.3,'poly');
  box('evaluation chip',[11,5,5.2],[2.4,2,.5],'black');
  for(const side of [-1,1])for(let j=0;j<3;j++)box('generic package leg '+side+','+j,[11+(j-1)*1.2,5+side*2.4,5],[.25,.45,.2],'silver');
  box('actuator support',[-9,5,5],[6,5,2],'steel');
  box('illustrative plunger',[-9,5,pos?9:12],[1.6,1.6,pos?2:5],'white');
  box('actuation surface',[-9,5,pos?12:18],[8,6,1.5],'white');
  for(const x of [-16,-2])box('illustrative surface edge trim '+x,[x,5,pos?13.75:19.75],[.5,5.5,.25],'steel');
  box('switch housing',[-9,5,7],[3,3,1.5],'black');
  for(const x of [-19,19])box('housing exterior edge '+x,[x,-11.8,10],[.28,.18,7.8],'black');
  box('neutral actuation label field',[-9,5,pos?13.56:19.56],[4.4,2.5,.06],'white');
  for(const x of [-20.5,20.5])box('outer side wall top trim '+x,[x,0,18.56],[1.25,10.8,.06],'red');
  box('rear wall upper finish',[0,12,18.56],[18.8,1.15,.06],'red');
  // Position illustrates the actuator only; no real switch state inferred.
  for(const x of [7,15])box('board component '+x,[x,1,5.4],[1.2,1.1,.6],'silver');
 }
 return o;
}
function state(id,pos){geometry(id,pos);return kind(id)==='optical'?{particles:pos===1,observation:null}:{operated:pos===1,observation:null};}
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
const api={ids,kind,geometry,state,renderQuality,renderSliced,displayPixels};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos),'Manuel ihbar / optik algılama');
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-fire-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0,cancelRender=()=>{};const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;cancelRender();current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const optical=kind(id)==='optical';let pos=0,view=0,paintRevision=0;const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',optical?'Temsili optik algılama odası 3B kesiti':'Temsili manuel ihbar noktası 3B kesiti');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const labels=optical?['Parçacık çizimi yok','Temsili parçacıkları göster']:['Normal yüzey','İşletilmiş yüzey'];
 const buttons=[...labels,'Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else{if(pos===i&&canvas.getAttribute('aria-busy')==='true')return;pos=i;}paint();};controls.append(b);return b;});
 function paint(){
  cancelRender();const ticket=++paintRevision,key=kind(id)+'/'+pos+'/'+view;
  const owned=()=>generation===revision&&ticket===paintRevision&&selectedId()===id&&canvas.parentNode===host;
  const s=state(id,pos),label=(optical?'Parçacık çizimi: '+(s.particles?'var':'yok'):'Yüzey: '+(s.operated?'işletilmiş':'normal'))+' · Cihaz çıkışı: bu görüntüden belirlenemez';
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
 host.append(node('h3',optical?'Optik odanın üç boyutlu açık kesiti':'Manuel ihbar noktasının üç boyutlu açık kesiti'),node('p',optical?'Yuvarlak taban, yeşil devre kartı, siyah temsili optik oda ve iki optik eleman görülür. Beyaz küreler görünürlük için büyütülmüş temsili parçacıklardır; gerçek boyut veya yoğunluk göstermez. Saçılma ve gerçek hava akışı hesaplanmaz.':'Kırmızı muhafaza, beyaz işletme yüzeyi, temsili itici, anahtar gövdesi ve elektronik kartı incele. Yüzey hareketi tek başına panel kaydını veya kontak durumunu kanıtlamaz.'),controls,canvas,read,node('small','Yerel ışın izlemeli katı geometri. Açık kesit, temsili boyut ve malzemeler; üretici geometrisi, optik kalibrasyon, gerçek anahtar mekanizması veya fotogerçekçilik kabulü değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
