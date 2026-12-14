/* SEC Academy: integrated systems and project exhibits, generic solid geometry.
 * No installation layout, physical safety control, or actual system performance calculation. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-6-01','SEC-6-02','SEC-6-03','SEC-6-04','SEC-7-01','SEC-7-02','SEC-7-03','SEC-7-04','SEC-7-05']);
const info={
 'SEC-6-01':['records','İlişki, komut ve gözlem','Üç ayrı kayıt kartı, tanımlanan ilişki ile gerçekleşme kanıtının farklı kavramlar olduğunu gösterir.'],
 'SEC-6-02':['pump','Pompa ve akış gözlem birimleri','Solda genel elektrik motoru ve pompa gövdesi, sağda ayrı kayıt birimi bulunur. Debi, basınç veya gerçek kumanda hesaplanmaz.'],
 'SEC-6-03':['fan','Fan ve hava kanalı bileşenleri','Temsili fan gövdesi, çark ve ayrı bilgi arayüzünü incele. Çark geometrisi gerçek hava debisi veya damper işletmesi değildir.'],
 'SEC-6-04':['lift','Asansör ve tahliye incelemeleri','Asansör kabini ve ayrı inceleme kartı, farklı işlevleri temsil eder. Gerçek bina veya tahliye yerleşimi değildir.'],
 'SEC-7-01':['roles','Algılama, değerlendirme ve ihbar','Üç cihaz ailesinin görevleri farklıdır. Tezgâh düzeni gerçek ofis yerleşimi değildir.'],
 'SEC-7-02':['groups','Kat ve mahal grupları','Üç boyutlu kayıt kartları mantıksal grupları temsil eder. Bu bir bina planı veya zonlama tasarımı değildir.'],
 'SEC-7-03':['inventory','Kimlik ve envanter kayıtları','Benzer cihazların farklı kimliklere sahip olabileceğini incele. Geometri gerçek haberleşme adresi üretmez.'],
 'SEC-7-04':['review','Erişim ve tahliye inceleme kayıtları','İki ayrı kayıt yüzeyi iki farklı incelemeyi temsil eder. Gerçek geçiş veya tahliye kontrolü yapılmaz.'],
 'SEC-7-05':['records','Test planı, gözlem ve inceleme','Plan, ölçüm ve inceleme ayrı kayıt türleridir. Üç kartın varlığı saha kabulü değildir.']
};
function kind(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return info[id][0];}
function geometry(id,pos){
 const k=kind(id);if(pos!==0&&pos!==1)throw new RangeError('Geçersiz görünüm');
 const o=[],box=(name,c,half,mat,angle=0)=>o.push({type:'box',name,c,half,mat,angle}),cyl=(name,c,r,halfZ,mat)=>o.push({type:'cylinder',name,c,r,halfZ,mat});
 box('demonstration base',[0,0,1.5],[23,13,1.5],'base');
 const ring=(name,c,r,innerR,halfZ,mat)=>o.push({type:'cylinder',name,c,r,innerR,halfZ,mat});
 function record(name,x,w=6){
  box(name+' carrier',[x,0,5],[w,8,2],'white');box(name+' sheet',[x,pos?3:0,pos?17:8],[w-.8,7,.35],'lens');
  for(let i=0;i<4;i++)box(name+' abstract line '+i,[x,pos?3+4-i*2:4-i*2,pos?17.45:8.45],[w*.6,.24,.1],'steel');
  for(const side of [-1,1])box(name+' sheet edge frame '+side,[x+side*(w-.55),pos?3:0,pos?17.55:8.55],[.3,7.2,.22],'poly');
 }
 function board(name,x,w=7){
  box(name+' shell',[x,0,5],[w,7,2],'white');box(name+' PCB',[x,0,8],[w-.7,6.2,.6],'pcb');
  box(name+' evaluation block',[x,0,9.4],[w*.45,2.5,.8],'black');
  box(name+' cover',[x,pos?4:0,pos?20:12],[w,7,.7],'white');
  for(const side of [-1,1])for(const end of [-1,1]){
   cyl(name+' PCB support '+side+','+end,[x+side*(w-1.8),end*5,7.2],.6,.25,'poly');
   ring(name+' cover retaining rim '+side+','+end,[x+side*(w-1.3),(pos?4:0)+end*5,pos?21:13],.7,.3,.3,'steel');
  }
 }
 if(k==='pump'){
  box('motor foot',[-12,0,4],[8,6,1],'steel');
  box('generic motor body',[-12,0,10],[7,5,5],'steel');
  for(let j=0;j<6;j++)box('motor cooling rib '+j,[-17+j*2,0,15.5],[.35,5, .6],'steel');
  box('motor end cover',[-4.5,0,10],[.6,4.5,4.5],'poly');
  box('pump mounting foot',[4,0,4],[4,5,1],'steel');
  cyl('generic pump housing',[4,0,9],5,4,'red');
  cyl('separate demonstration cover',[4,pos?4:0,pos?19:13.8],4.5,.6,'steel');
  record('independent observation',16,5);
  for(const x of [-18,-6])for(const y of [-4.5,4.5])ring('motor foot mounting washer '+x+','+y,[x,y,5.25],.9,.4,.25,'silver');
  ring('pump demonstration cover rim',[4,pos?4:0,pos?19.9:14.7],4.3,3.5,.3,'steel');
 }else if(k==='fan'){
  box('fan housing',[-9,0,6],[10,10,3],'steel');
  cyl('fan hub',[-9,0,10],2.5,1.5,'black');
  // Stylized solid segments represent a rotor, not a validated aerodynamic blade profile.
  for(let i=0;i<8;i++){const a=i*Math.PI/4;box('illustrative rotor segment '+i,[-9+5*Math.cos(a),5*Math.sin(a),12],[1.7,1.7,.6],'silver');}
  cyl('fan demonstration cover',[-9,pos?4:0,pos?21:14],8.5,.7,'white');
  board('independent information unit',14,6);
  ring('fan demonstration cover rim',[-9,pos?4:0,pos?22:15],8.1,7.3,.3,'steel');
 }else if(k==='lift'){
  box('abstract cabin floor',[-10,0,5],[8,7,1],'steel');
  box('cabin rear wall',[-10,6,13],[8,.5,7],'white');
  box('cabin side wall',[-18,0,13],[.5,6,7],'white');
  box('cabin roof',[-10,pos?3:0,pos?25:21],[8,7,.7],'steel');
  record('separate inspection record',12,8);
  for(const x of [-16,-4])box('cabin floor demonstration foot '+x,[x,0,3.5],[1.3,6,.5],'poly');
  for(const x of [-17,-3])box('cabin roof edge trim '+x,[x,pos?3:0,pos?26:22],[.5,7,.3],'steel');
 }else if(k==='roles'){
  cyl('generic sensor',[-15,0,6],5.5,3,'white');cyl('sensor cover',[-15,0,pos?18:10],5.5,.8,'white');
  board('evaluation',0,6);cyl('generic indicator',[15,0,6],5.5,3,'red');cyl('indicator face',[15,0,pos?18:10],5,.8,'lens');
  ring('sensor cover rim',[-15,0,pos?19.1:11.1],5.2,4.5,.3,'poly');
  ring('indicator face rim',[15,0,pos?19.1:11.1],4.8,4.1,.3,'poly');
 }else if(k==='inventory'){
  for(let i=0;i<3;i++){const x=-14+i*14;cyl('sample device '+i,[x,0,5.5],5,2.5,'white');cyl('sample cover '+i,[x,pos?3:0,pos?17:9],5,.8,'white');box('separate identifier card '+i,[x,-7,5],[5,2,.5],'poly');}
  for(let i=0;i<3;i++){const x=-14+i*14;ring('sample cover rim '+i,[x,pos?3:0,pos?18.1:10.1],4.8,4.1,.3,'steel');}
 }else if(k==='groups'){
  for(let i=0;i<3;i++){const x=-14+i*14;box('group carrier '+i,[x,0,5],[6,8,2],i===2?'white':'poly');box('room record '+i,[x,pos?3:0,pos?17:8],[5,6,.6],'lens');}
  for(let i=0;i<3;i++){const x=-14+i*14;for(const side of [-1,1])box('record edge support '+i+' '+side,[x+side*5.3,pos?3:0,pos?17.7:8.7],[.3,6.2,.25],'poly');}
 }else{
  const n=k==='review'?2:3;for(let i=0;i<n;i++)record('independent record '+i,n===2?-11+i*22:-14+i*14,n===2?9:6);
 }
 return o;
}
function state(id,pos){geometry(id,pos);return {kind:kind(id),expanded:pos===1,measurement:null,acceptance:null};}
const api={ids,kind,geometry,state};if(typeof module==='object'&&module.exports)module.exports=api;
if(root.SecAcademyRegisterGeometry)root.SecAcademyRegisterGeometry(ids,(pos,id)=>geometry(id,pos));
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-project-3d'),lessons=d.getElementById('lessons'),ray=root.SecAcademyRay3D;if(!host||!lessons||!ray)return;
 let current=undefined,revision=0;const cache=new Map(),node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const id=selectedId();
 if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const k=kind(id);let pos=0,view=0;const canvas=node('canvas');canvas.width=360;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',info[id][1]+' üç boyutlu eğitim görünümü');
 const controls=node('div');controls.className='buttons';const read=node('p');read.setAttribute('role','status');
 const buttons=['Bileşen görünümü','Parçaları ayır','Kamera açısını değiştir'].map((txt,i)=>{const b=node('button',txt);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;if(i===2)view=1-view;else pos=i;paint();};controls.append(b);return b;});
 function paint(){const ctx=canvas.getContext('2d');if(ctx){const key=k+'/'+pos+'/'+view;if(!cache.has(key))cache.set(key,ray.renderScene(geometry(id,pos),360,240,view));const im=ctx.createImageData(360,240);im.data.set(cache.get(key));ctx.putImageData(im,0,0);}read.textContent=(pos?'Ayrılmış eğitim görünümü':'Bileşen görünümü')+' · Gerçek ölçüm ve saha kabulü: belirlenemez';buttons.slice(0,2).forEach((b,i)=>b.setAttribute('aria-pressed',String(pos===i)));}
 host.append(node('h3',info[id][1]),node('p',info[id][2]),controls,canvas,read,node('small','Yerel ışın izlemeli temsili katı geometri. Üretici modeli, gerçek bina planı, güvenlik sistemi kontrolü, kalibre edilmiş ölçüm veya fotogerçekçilik kabulü değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
