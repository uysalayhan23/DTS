/* SEC Academy: elementary devices and panel families. Illustrative solids, no field wiring or security control. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-1-01','SEC-1-03','SEC-1-04','SEC-1-05','SEC-2-01','SEC-2-05','SEC-2-06','SEC-3-01','SEC-3-06','SEC-3-07']);
const info={
'SEC-1-01':['roles','Algılama, değerlendirme ve ihbar','Üç farklı cihaz ailesi, üç ayrı görev. Fiziksel görünüm tek başına olay veya ihbar kanıtı değildir.'],
'SEC-1-03':['battery','Akü ve enerji birimi','Temsili akü gövdesini, ayrı enerji kartını ve bileşenlerini incele. Akünün kimyasal iç yapısı gösterilmez; ideal kapasite grafiği aşağıdaki ayrı eğitimdir.'],
'SEC-1-04':['monitor','Hat gözetimi kavramı','Bir direnç örneği ile elektronik değerlendirme kartının farklı işlevleri bulunur. Gerçek hat sonlandırma bağlantısı, eşikleri ve değerleri bu modelde yoktur.'],
'SEC-1-05':['group','Cihaz kimliği ve gruplar','Benzer gövdeler farklı kimliklere sahip olabilir. Renkli taşıyıcılar yalnız örnek grup etiketleridir.'],
'SEC-2-01':['keypad','Keypad ve panel','Kullanıcı arayüzü ve ayrı değerlendirme kartını incele. Tuş dizisi veya gerçek işletme mantığı gösterilmez.'],
'SEC-2-05':['group','Bölge ve kural etiketi','Aynı tür cihazların mantıksal grupları ve kural bilgileri ayrı kayıtlardır. Gövde rengi gerçek bölge türü anlamına gelmez.'],
'SEC-2-06':['records','Bütünlük ve yardım kayıtları','İki ayrı temsili arayüzü karşılaştır. Bu görsel gerçek sabotaj algılama yöntemi veya yardım çağrısı kontrolü değildir.'],
'SEC-3-01':['firepanel','Konvansiyonel panel','Gösterge yüzü ve ayrı değerlendirme kartı farklı işlevler taşır. Bölge bilgisi tekil cihaz kimliğine eşit değildir.'],
'SEC-3-06':['group','Mahal ve bölge grupları','Üç boyutlu örnek sınıflandırma kartlarını incele. Gerçek bina planı, cihaz yerleşimi veya koruma alanı değildir.'],
'SEC-3-07':['firepanel','Alarm, bildirim ve arıza kayıtları','Gösterge ve değerlendirme birimlerinin farklı görevleri bulunur. Gösterge yüzü gerçek panelin işletme ekranı değildir.']
};
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return info[id][0];}
function geometry(id,pos){
 const k=kind(id);if(pos!==0&&pos!==1)throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat});
 box('demonstration base',[0,0,1.5],[23,13,1.5],'base');
 const ring=(name,c,r,innerR,halfZ,mat)=>o.push({type:'cylinder',name,c,r,innerR,halfZ,mat});
 function board(name,x,w,d){
  box(name+' enclosure',[x,0,5],[w,d,2],'white');box(name+' PCB',[x,0,8],[w-.8,d-.8,.5],'pcb');
  box(name+' processor',[x,1,9.4],[w*.3,d*.27,.7],'black');
  for(let j=0;j<4;j++)box(name+' passive '+j,[x+(j-1.5)*w*.35,-d*.55,9],[.6,.8,.4],'silver');
  box(name+' lid',[x,pos?3:0,pos?21:12],[w,d,.7],'white');
  for(const side of [-1,1])for(const end of [-1,1]){
   cyl(name+' PCB support '+side+','+end,[x+side*(w-1.8),end*(d-1.8),7.25],.6,.25,'poly');
   ring(name+' lid retaining rim '+side+','+end,[x+side*(w-1.3),(pos?3:0)+end*(d-1.3),pos?21.9:12.9],.75,.35,.2,'steel');
  }
 }
 if(k==='battery'){
  box('battery case',[-11,0,9],[9,9,6],'black');box('battery top',[-11,0,15.6],[9,9,.6],'poly');
  for(const x of [-16,-6])box('generic battery terminal '+x,[x,0,16.8],[1.5,1.5,.6],'silver');
  board('separate energy unit',12,8,8);
  for(const x of [-16,-6])ring('battery terminal insulating collar '+x,[x,0,16.3],2.2,1.6,.3,'poly');
 }else if(k==='monitor'){
  board('evaluation unit',10,10,9);
  box('resistor sample carrier',[-12,0,5],[8,5,2],'white');
  box('generic resistor body',[-12,0,9],[3.5,1.6,1.6],'poly');
  for(const x of [-17,-7])box('sample lead '+x,[x,0,9],[1.5,.25,.25],'silver');
  for(const x of [-17,-7])box('sample lead support '+x,[x,0,7.6],[.8,1.5,.6],'poly');
 }else if(k==='group'){
  for(let i=0;i<3;i++){const x=-14+14*i;
   box('abstract group card '+i,[x,0,5],[6,8,2],i===2?'white':'poly');
   cyl('sample device '+i,[x,0,pos?17:9],4,1.5,'white');
   box('abstract label '+i,[x,-5,7.2],[3,1.4,.2],'silver');
   ring('sample device retaining rim '+i,[x,0,pos?18.8:10.8],3.7,3.15,.3,'steel');
  }
 }else if(k==='roles'){
  cyl('sensor body',[-15,0,6],6,3,'white');cyl('sensor cap',[-15,0,pos?17:10],6,1,'white');
  board('evaluation unit',0,6,8);
  ring('sensor cap retaining rim',[-15,0,pos?18.25:11.25],5.4,4.7,.25,'poly');
  ring('notification face retaining rim',[15,0,pos?18.25:11.25],4.8,4.1,.25,'poly');
  cyl('notification body',[15,0,6],6,3,'red');cyl('notification face',[15,0,pos?17:10],5,1,'white');
 }else if(k==='keypad'){
  box('generic interface enclosure',[-12,0,5],[8,10,2],'white');
  box('blank display',[-12,5,8],[5,2,.5],'black');
  for(let j=0;j<9;j++)box('unmarked key '+j,[-16+(j%3)*4,-5+Math.floor(j/3)*3,8],[1.5,1,.5],'steel');
  board('separate panel',11,10,10);
  for(const x of [-18,-6])box('interface display bezel '+x,[x,5,8.6],[.45,2.4,.25],'steel');
 }else if(k==='records'){
  for(const x of [-11,11]){box('generic observation body '+x,[x,0,6],[8,8,3],'white');box('abstract record face '+x,[x,pos?3:0,pos?18:10],[6,6,.6],x<0?'poly':'red');}
  for(const x of [-11,11])for(const side of [-1,1])ring('record face retainer '+x+' '+side,[x+side*5,(pos?3:0)+5,pos?18.85:10.85],.65,.3,.25,'steel');
 }else{
  box('panel enclosure',[0,0,5],[20,11,2],'white');
  box('panel PCB',[0,0,8],[18,9,.6],'pcb');box('evaluation processor',[-6,0,9.5],[4,3,.9],'black');
  for(let j=0;j<6;j++)box('generic component '+j,[2+j*2,-4,9.1],[.7,1,.5],'silver');
  box('display face',[0,pos?5:0,pos?22:13],[20,11,.8],'white');
  box('blank status window',[0,pos?5:0,pos?23:14],[12,4,.35],'black');
  for(const x of [-16,16])for(const y of [-7,7])cyl('panel PCB support '+x+','+y,[x,y,7.2],.7,.25,'poly');
  for(const x of [-17,17])for(const y of [-8,8])ring('panel face retaining rim '+x+','+y,[x,(pos?5:0)+y,pos?23.1:14.1],.8,.35,.3,'steel');
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {kind:kind(id),expanded:pos===1,observation:null};}
const api={ids,kind,geometry,state};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos));
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-basics-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0;const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const k=kind(id);let pos=0,view=0;const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',info[id][1]+' üç boyutlu eğitim görünümü');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Bileşen görünümü','Parçaları ayır','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else pos=i;paint();};controls.append(b);return b;});
 function paint(){const ctx=canvas.getContext('2d');if(ctx){const key=k+'/'+pos+'/'+view;if(!cache.has(key))cache.set(key,ray.renderScene(geometry(id,pos),360,240,view));const im=ctx.createImageData(360,240);im.data.set(cache.get(key));ctx.putImageData(im,0,0);}read.textContent=(pos?'Ayrılmış eğitim görünümü':'Bileşen görünümü')+' · Gerçek cihaz durumu: hesaplanmıyor';buttons.slice(0,2).forEach((b,i)=>b.setAttribute('aria-pressed',String(pos===i)));}
 host.append(node('h3',info[id][1]),node('p',info[id][2]),controls,canvas,read,node('small','Temsili 3B katı geometri. Boyutlar üretici ölçüsü değildir. Gerçek saha bağlantısı, güvenlik kontrolü ve fotogerçekçilik kabulü içermez.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
