/* SEC: on-demand shared camera and part inspection. */
(function(root){'use strict';
const initial=()=>({yaw:32,pitch:25,zoom:1,projection:'perspective'});
function move(c,a){const n={...c};switch(a){case 'left':n.yaw=(n.yaw+345)%360;break;case 'right':n.yaw=(n.yaw+15)%360;break;case 'up':n.pitch=Math.min(75,n.pitch+10);break;case 'down':n.pitch=Math.max(-75,n.pitch-10);break;case 'in':n.zoom=Math.min(2.5,n.zoom*1.15);break;case 'out':n.zoom=Math.max(.65,n.zoom/1.15);break;case 'projection':n.projection=n.projection==='perspective'?'orthographic':'perspective';break;case 'reset':return initial();default:throw new RangeError('Geçersiz işlem');}return n;}
// Display changes do not alter source geometry or electrical state.
function visibleParts(objects,hidden){return objects.filter(o=>!hidden.has(o.name));}
// An isolated view changes visibility only, never the model or source positions.
function isolatePart(objects,selected){if(!selected||!objects.some(o=>o.name===selected))return null;return new Set(objects.filter(o=>o.name!==selected).map(o=>o.name));}
function cutRange(objects){let lo=Infinity,hi=-Infinity;for(const o of objects){const a=o.angle||0,e=o.type==='sphere'?o.r:o.type==='cylinder'?o.halfZ:Math.abs(Math.sin(a))*o.half[0]+Math.abs(Math.cos(a))*o.half[2];lo=Math.min(lo,o.c[2]-e);hi=Math.max(hi,o.c[2]+e);}return {lo,hi};}
function partLabel(name){
 const rules=[[/printed circuit board|electronics board|\bPCB\b|\bboard\b/gi,'devre kartı'],[/\bbase\b/gi,'taban'],[/\bcover\b|\blid\b/gi,'kapak'],[/\bhousing\b|\benclosure\b|\bshell\b/gi,'muhafaza'],[/\bprocessor\b|\bprocessing IC\b/gi,'işlemci'],[/\bdiaphragm\b/gi,'diyafram'],[/\belectrode\b/gi,'elektrot'],[/\bwinding\b/gi,'sargı'],[/\bcoil\b/gi,'bobin'],[/\bcontact\b/gi,'kontak'],[/\bterminal\b/gi,'terminal'],[/\bsupport\b/gi,'destek'],[/\bcore\b/gi,'nüve'],[/\blens\b/gi,'optik yüzey'],[/\bmagnet\b/gi,'mıknatıs'],[/\bguard\b/gi,'koruyucu'],[/\bcap\b/gi,'kapak'],[/\bmounting\b/gi,'montaj'],[/\bupper\b/gi,'üst'],[/\blower\b/gi,'alt'],[/\bleft\b/gi,'sol'],[/\bright\b/gi,'sağ'],[/\bmoving\b/gi,'hareketli'],[/\bfixed\b/gi,'sabit']];
 let label=name;for(const [p,t] of rules)label=label.replace(p,t);return label===name?name:label;
}

// Only interpolate a known pair of rigid translation views. Never interpolate a contact state,
// a resized object, or a particle appearance into a fictitious assembly sequence.
function translationPair(a,b){
 if(a.length!==b.length)return false;
 const byName=new Map(b.map(o=>[o.name,o]));if(byName.size!==b.length||new Set(a.map(o=>o.name)).size!==a.length)return false;
 let moved=false;for(const o of a){const q=byName.get(o.name);if(!q)return false;
 const shape=v=>JSON.stringify([v.type,v.mat,v.half||null,v.r??null,v.halfZ??null,v.innerR??null,v.angle||0]);
 if(shape(o)!==shape(q))return false;
 if(o.c.some((v,i)=>v!==q.c[i]))moved=true;
 }return moved;
}
function interpolate(a,b,f){
 if(!Number.isFinite(f)||f<0||f>1||!translationPair(a,b))throw new RangeError('Bu model için katı parça ayırma tanımlı değil');
 const byName=new Map(b.map(o=>[o.name,o]));
 return a.map(o=>({...o,c:o.c.map((v,i)=>f===0?v:f===1?byName.get(o.name).c[i]:v+(byName.get(o.name).c[i]-v)*f)}));
}
function partPurpose(o){
 const n=o.name.toLowerCase();
 if(/diaphragm/.test(n))return 'Mekanik titreşim ile enerji dönüşümüne katılan ince yüzeyi temsil eder.';
 if(/piezo.*ceramic/.test(n))return 'Mekanik ve elektriksel büyüklükler arasında dönüşüm yapan seramik elemanı temsil eder.';
 if(/winding|voice coil/.test(n))return 'Sargı geometrisini temsil eder; gerçek tel sarımı veya bobin hesabı değildir.';
 if(/contact|\bpad\b/.test(n))return 'İdeal elektriksel temas yüzeyini temsil eder.';
 if(/processor|processing ic|evaluation chip/.test(n))return 'Elektronik değerlendirme işlevini temsil eder.';
 if(/pcb|circuit board|electronics board|\bboard\b/.test(n))return 'Elektronik bileşenlerin mekanik taşıyıcısı ve elektriksel bağlantı ortamıdır.';
 if(/cover|lid|housing|enclosure|shell/.test(n))return 'Muhafaza veya koruyucu parçayı temsil eder.';
 if(/core|yoke|magnetic pole/.test(n))return 'Manyetik devrenin ferromanyetik parçasını temsil eder.';
 if(/record|identifier|label/.test(n))return 'Fiziksel cihaz ölçümü değil, kavramsal bilgi kaydını temsil eder.';
 return 'Bu eğitim geometrisindeki temsili bileşen; ayrıntılı işlevi ilgili ders anlatımında incelenir.';
}

// Local cache is bounded by bytes, not by number of views.
function rasterCache(limit=8*1024*1024){
 if(!Number.isInteger(limit)||limit<0)throw new RangeError('Geçersiz önbellek sınırı');
 const entries=new Map();let bytes=0;
 return {get(key){const v=entries.get(key);if(v){entries.delete(key);entries.set(key,v);}return v;},
 put(key,value){if(!(value instanceof Uint8ClampedArray))throw new TypeError('Geçersiz görüntü');
 if(entries.has(key)){bytes-=entries.get(key).byteLength;entries.delete(key);}
 if(value.byteLength>limit)return;
 while(bytes+value.byteLength>limit&&entries.size){const k=entries.keys().next().value;bytes-=entries.get(k).byteLength;entries.delete(k);}
 entries.set(key,value);bytes+=value.byteLength;},
 get bytes(){return bytes;},get size(){return entries.size;}};
}
const modes=Object.freeze({preview:{w:180,h:120,samples:1},standard:{w:300,h:200,samples:1},detail:{w:600,h:400,samples:2},studio:{w:600,h:400,samples:2,studioEffects:true}});
function rasterKey(objects,cam,cutZ,selected,mode){return JSON.stringify([objects,cam,cutZ,selected,mode]);}
function geometryRegistry(){
 const entries=new Map();
 return {register(ids,f,label='Temsili model'){if(!Array.isArray(ids)||typeof f!=='function')throw new TypeError('Geçersiz model kaydı');for(const id of ids){const list=entries.get(id)||[];if(!list.some(e=>e.source===f)){list.push({source:f,label:String(label),factory:pos=>f(pos,id)});entries.set(id,list);}}},list(id){return (entries.get(id)||[]).map(({label,factory})=>({label,factory}));}};
}
const api={initial,move,visibleParts,isolatePart,cutRange,partLabel,translationPair,interpolate,partPurpose,rasterCache,rasterKey,modes,geometryRegistry};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
const registry=geometryRegistry();root.SecAcademyRegisterGeometry=(ids,f,label)=>registry.register(ids,f,label);
const materials={base:'Taban',copper:'Bakır renkli metal',silver:'Gümüş renkli metal',steel:'Çelik renkli metal',poly:'Yalıtkan polimer',white:'Açık renkli polimer',red:'Kırmızı muhafaza',black:'Koyu yüzey',pcb:'Devre kartı',lens:'Temsili optik yüzey'};
function init(){
 const d=root.document,host=d.getElementById('sec-inspector-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,modelIndex=0,generation=0;const cache=rasterCache();
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){const id=selectedId();if(id===current)return;current=id;modelIndex=0;renderModel(id);}
 function renderModel(id){const token=++generation,owned=()=>current===id&&generation===token&&selectedId()===id;host.replaceChildren();const models=registry.list(id),factory=models[modelIndex]?.factory;host.hidden=!factory;if(!factory)return;
 let cam=initial(),pos=0,objects=factory(0),selected=null,ticket=0,shown=null,hidden=new Set(),cutZ=null;
 const first=objects,second=factory(1),canSeparate=translationPair(first,second);let separation=0,animation=0,quality='standard';
 const details=node('details'),canvas=node('canvas'),controls=node('div'),status=node('p'),info=node('p'),select=node('select'),label=node('label','Parça seçimi ');canvas.width=300;canvas.height=200;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Üç boyutlu parça incelemesi');controls.className='buttons';status.setAttribute('role','status');label.append(select);
 const visibility=node('p');visibility.setAttribute('role','status');
 function list(){visibility.textContent='Görünür parça: '+visibleParts(objects,hidden).length+' / '+objects.length+(hidden.size?' · Gizli parçalar var.':'');select.replaceChildren();const e=node('option','Parça seçilmedi');e.value='';select.append(e);objects.forEach((o,i)=>{const e=node('option',(i+1)+' · '+partLabel(o.name)+(hidden.has(o.name)?' (gizli)':''));e.value=o.name;select.append(e);});select.value=selected||'';}
 function draw(after){
 if(!owned())return;if(!after)animation++;const t=++ticket;shown=null;if(!details.open)return;
 const mode=after?'preview':quality,m=modes[mode],visible=visibleParts(objects,hidden),view={...cam},cut=cutZ,part=selected;
 const key=rasterKey(visible,view,cut,part,mode);status.textContent='Görüntü hesaplanıyor…';canvas.setAttribute('aria-busy','true');info.textContent='Güncel görüntü bekleniyor. Görüntü üzerinden seçim geçici olarak durduruldu.';
 const active=()=>t===ticket&&details.open&&owned();
 function fail(e){if(active()){shown=null;canvas.setAttribute('aria-busy','false');status.textContent='3D görüntü oluşturulamadı: '+e.message;info.textContent='Görüntü üzerinden seçim kullanılamıyor. Görünümü yeniden hesaplat.';}}
 function finish(pixels){if(!active())return;try{
 canvas.width=m.w;canvas.height=m.h;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas erişilemedi');
 const im=ctx.createImageData(m.w,m.h);im.data.set(pixels);ctx.putImageData(im,0,0);
 shown={objects:visible,cam:view,cutZ:cut,w:m.w,h:m.h};canvas.setAttribute('aria-busy','false');
 status.textContent=m.w+' × '+m.h+(m.studioEffects?' · Stüdyo yüzeyleri (temsili)':'')+' · Açı '+view.yaw+'° · Eğim '+view.pitch+'° · '+view.zoom.toFixed(2)+'× · '+(view.projection==='orthographic'?'Ortografik':'Perspektif');
 const p=objects.find(o=>o.name===part);info.textContent=p?'Parça: '+partLabel(p.name)+' · '+(materials[p.mat]||'Temsili malzeme')+(hidden.has(p.name)?' · Gizli':'')+' · '+partPurpose(p)+' · Kaynak adı: '+p.name:'Parçayı listeden veya görüntüden seç.';
 if(after)after();
 }catch(e){fail(e);}}
 const cached=cache.get(key);if(cached){finish(cached);return;}
 setTimeout(()=>{if(!active())return;try{
 const job=ray.createStudioJob(visible,m.w,m.h,view,{samples:m.samples,highlight:part,cutZ:cut,allowEmpty:true,studioEffects:m.studioEffects===true});
 function chunk(){if(!active())return;try{const start=Date.now();do{job.step(1);}while(!job.done&&Date.now()-start<12);
 if(job.done){cache.put(key,job.pixels);finish(job.pixels);}else{status.textContent='Görüntü hesaplanıyor: %'+Math.floor(job.progress*100);setTimeout(chunk,0);}}catch(e){fail(e);}}
 chunk();
 }catch(e){fail(e);}},0);
 }
 function button(txt,fn){const b=node('button',txt);b.type='button';b.onclick=()=>{if(owned()&&details.open)fn();};controls.append(b);return b;}
 for(const [a,txt] of [['left','Sola 15°'],['right','Sağa 15°'],['up','Yukarı'],['down','Aşağı'],['in','Yakınlaştır'],['out','Uzaklaştır'],['projection','Kamera türü'],['reset','Başlangıç görünümü']])button(txt,()=>{cam=move(cam,a);draw();});
 const qualityLabel=node('label','Görüntü kalitesi '),qualitySelect=node('select');for(const [value,txt] of [['preview','Hızlı (180 × 120)'],['standard','Standart (300 × 200)'],['detail','Ayrıntılı (600 × 400)'],['studio','Stüdyo yüzeyleri (600 × 400)']]){const opt=node('option',txt);opt.value=value;qualitySelect.append(opt);}qualitySelect.value=quality;qualitySelect.onchange=()=>{if(!owned()||!details.open)return;quality=qualitySelect.value;draw();};qualityLabel.append(qualitySelect);
 const alternate=button('Diğer eğitim konumu',()=>{animation++;pos=1-pos;separation=pos;distance.value=String(pos);distanceRead.textContent='%'+Math.round(pos*100)+' · Temsili inceleme yolu';objects=factory(pos);selected=null;shown=null;hidden.clear();cutZ=null;configureCut();alternate.setAttribute('aria-pressed',String(!!pos));list();draw();});alternate.setAttribute('aria-pressed','false');
 select.onchange=()=>{if(!owned()||!details.open)return;selected=select.value||null;draw();};canvas.onclick=e=>{if(!owned()||!details.open||!shown)return;const b=canvas.getBoundingClientRect();selected=ray.pick(shown.objects,shown.w,shown.h,shown.cam,(e.clientX-b.left)*shown.w/b.width,(e.clientY-b.top)*shown.h/b.height,{cutZ:shown.cutZ});select.value=selected||'';draw();};
 const cutLabel=node('label','Yatay kesit yüksekliği (temsili) '),slider=node('input'),cutToggle=button('Kesiti aç / kapat',()=>{cutZ=cutZ===null?Number(slider.value):null;cutToggle.setAttribute('aria-pressed',String(cutZ!==null));draw();});slider.type='range';slider.step='.5';slider.setAttribute('aria-label','Yatay kesit yüksekliği');cutLabel.append(slider);
 function configureCut(){const b=cutRange(objects);slider.min=String(b.lo);slider.max=String(b.hi);slider.value=String((b.lo+b.hi)/2);cutToggle.setAttribute('aria-pressed','false');}
 configureCut();slider.oninput=()=>{if(!owned()||!details.open)return;if(cutZ!==null){cutZ=Number(slider.value);draw();}};
 button('Seçili parçayı gizle / göster',()=>{if(!selected)return;if(hidden.has(selected))hidden.delete(selected);else hidden.add(selected);list();draw();});
 button('Yalnız seçili parçayı göster',()=>{const mask=isolatePart(objects,selected);if(!mask)return;hidden=mask;list();draw();});
 button('Tüm parçaları göster',()=>{hidden.clear();list();draw();});
 const assembly=node('div'),distance=node('input'),distanceLabel=node('label','Ayırma mesafesi (0–100%) '),distanceRead=node('p','%0');distance.type='range';distance.min='0';distance.max='1';distance.step='.05';distance.value='0';distanceLabel.append(distance);
 function setDistance(f,after){separation=f;pos=f>=.5?1:0;objects=interpolate(first,second,f);distance.value=String(f);distanceRead.textContent='%'+Math.round(f*100)+' · Temsili inceleme yolu';alternate.setAttribute('aria-pressed',String(!!pos));shown=null;cutZ=null;configureCut();list();draw(after);}
 distance.oninput=()=>{if(!owned()||!details.open)return;animation++;setDistance(Number(distance.value));};
 function animate(target){const token=++animation,viewGeneration=generation;function advance(){if(token!==animation||!details.open||!owned()||generation!==viewGeneration)return;if(Math.abs(target-separation)<1e-8){draw();return;}const next=target>separation?Math.min(target,separation+.2):Math.max(target,separation-.2);setDistance(next,()=>{if(token===animation)setTimeout(advance,180);});}advance();}
 if(canSeparate){assembly.append(distanceLabel,distanceRead);button('Parçaları kademeli ayır',()=>animate(1));button('Parçaları kademeli birleştir',()=>animate(0));button('Hareketi durdur',()=>{animation++;draw();});}
 else assembly.append(node('p','Bu dersin iki konumu farklı fiziksel durum veya farklı geometri içeriyor. Sürekli montaj hareketi tanımlanmadı.'));
 button('İncelemeyi baştan başlat',()=>{animation++;cam=initial();pos=0;separation=0;objects=factory(0);selected=null;hidden.clear();cutZ=null;shown=null;quality='standard';qualitySelect.value=quality;distance.value='0';distanceRead.textContent='%0 · Temsili inceleme yolu';alternate.setAttribute('aria-pressed','false');configureCut();list();draw();});
 details.addEventListener('toggle',()=>{if(!owned())return;if(details.open)draw();else {ticket++;animation++;shown=null;canvas.setAttribute('aria-busy','false');}});list();details.append(node('summary','Gelişmiş 3D inceleme'),node('p','Modeli farklı açılardan incele. Parça seç, gizle, yalnız seçili parçayı göster veya yatay kesitle incele. Tüm parçaları göster düğmesi görünürlüğü geri getirir. Türkçe terimler kısmen çevrilmiştir; kaynak adları korunur. Boyutlar ve malzemeler temsili.'),controls,qualityLabel,label,visibility,cutLabel,assembly,canvas,status,info);if(models.length>1){const modelLabel=node('label','3D eğitim modeli '),modelSelect=node('select');modelSelect.setAttribute('aria-label','3D eğitim modeli');models.forEach((m,i)=>{const opt=node('option',m.label);opt.value=String(i);modelSelect.append(opt);});modelSelect.value=String(modelIndex);modelSelect.onchange=()=>{if(!owned())return;const next=Number(modelSelect.value);if(!Number.isInteger(next)||!models[next]||next===modelIndex)return;modelIndex=next;renderModel(id);};modelLabel.append(modelSelect);host.append(modelLabel);}host.append(details);
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
