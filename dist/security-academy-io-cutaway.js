/* SEC Academy — independent input, relay and feedback learning exhibit. No actual control interface. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-4-07','SEC-4-08','SEC-4-09','SEC-4-10','SEC-4-11','SEC-4-13']);
const inputCases=Object.freeze([
 {title:'İki bağımsız gözlem: A pasif, B pasif',a:false,b:false},
 {title:'A etkin, B pasif',a:true,b:false},
 {title:'A pasif, B etkin',a:false,b:true},
 {title:'A etkin, B etkin',a:true,b:true},
 {title:'A okunamıyor, B etkin',a:null,b:true}
].map(Object.freeze));
const relayCases=Object.freeze([
 {title:'Bobin enerjisiz, kontak gözlendi',coil:false,contact:false,feedback:null},
 {title:'Bobin enerjili, kontak gözlendi',coil:true,contact:true,feedback:null},
 {title:'Bobin enerjili, kontak okunamıyor',coil:true,contact:null,feedback:null},
 {title:'Bobin enerjili, kontak ve bağımsız geri bildirim kaydı',coil:true,contact:true,feedback:true}
].map(Object.freeze));
function family(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return ['SEC-4-07','SEC-4-08','SEC-4-09'].includes(id)?'input':'relay';}
function options(id){return family(id)==='relay'?relayCases:id==='SEC-4-08'?inputCases:[inputCases[0],inputCases[1],inputCases[4]];}
function observe(id,index){
 const list=options(id);
 if(!Number.isInteger(index)||index<0||index>=list.length)throw new RangeError('Geçersiz örnek');
 const c=list[index];
 if(family(id)==='input')return {kind:'input',a:c.a,b:id==='SEC-4-08'?c.b:null,dual:id==='SEC-4-08'};
 return {kind:'relay',coil:c.coil,contact:c.contact,feedback:c.feedback};
}
const label=v=>v===null?'Bilinmiyor':v?'Etkin':'Pasif';
const contactLabel=v=>v===null?'Bilinmiyor':v?'Kapalı':'Açık';
const observationLabel=(key,v)=>key==='contact'?contactLabel(v):key==='feedback'?(v===null?'Bilinmiyor':v?'Kayıt var':'Olumsuz kayıt'):label(v);
const color=v=>v===null?'#94a3b8':v?'#21845d':'#64748b';
function inputArt(s){
 const channel=(name,v,y)=>'<rect x="37" y="'+(y-24)+'" width="110" height="48" rx="8" fill="#dce6ec" stroke="#8da3af"/><text x="92" y="'+(y-4)+'" text-anchor="middle">Giriş '+name+'</text><text x="92" y="'+(y+14)+'" text-anchor="middle" fill="'+color(v)+'">'+label(v)+'</text><path d="M147 '+y+'H217" stroke="'+color(v)+'" stroke-width="3" fill="none" stroke-dasharray="5 4"/><rect x="217" y="'+(y-17)+'" width="48" height="34" rx="5" fill="#243b46" stroke="#91b0b4"/><circle cx="241" cy="'+y+'" r="7" fill="'+color(v)+'"/>';
 return '<rect x="190" y="47" width="332" height="236" rx="19" fill="#91a5b2"/><rect x="180" y="37" width="332" height="236" rx="19" fill="url(#secIoShell)" stroke="#8ca1ad"/><rect x="200" y="57" width="292" height="196" rx="12" fill="url(#secIoBoard)" stroke="#9ab7a2"/>'+
 '<g font-family="system-ui,sans-serif" font-size="14" font-weight="650" fill="#183344">'+channel('A',s.a,110)+(s.dual?channel('B',s.b,201):'<text x="35" y="201">Tek kanal örneği</text>')+
 '<rect x="310" y="99" width="80" height="108" rx="9" fill="#293b44" stroke="#c0ced4"/><path d="M265 110H310'+(s.dual?' M265 201H310':'')+' M390 151H460" fill="none" stroke="#a3bf95" stroke-width="3"/><rect x="428" y="125" width="48" height="52" rx="5" fill="#678391" stroke="#a4bac4"/><text x="350" y="89" text-anchor="middle">Değerlendirme</text><text x="452" y="234" text-anchor="middle">Bilgi arayüzü</text><text x="240" y="310" text-anchor="middle">Temsili giriş algılama</text><text x="540" y="310" text-anchor="end">Fiziksel terminal şeması değildir</text></g>';
}
function relayArt(s){
 const contact=s.contact===null?'<text x="408" y="138" text-anchor="middle" font-size="12" fill="#e1e8ed">Konum okunamadı</text>':'<path data-io-contact="1" d="M348 154L416 '+(s.contact?154:132)+' M416 154H455" stroke="#d7e2e8" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="416" cy="154" r="5" fill="'+color(s.contact)+'"/>';
 const armature=s.contact===null?'': '<path data-io-armature="1" d="M260 113L330 '+(s.contact?145:122)+'" stroke="#bdcad2" stroke-width="13" stroke-linecap="round"/>';
 return '<rect x="34" y="58" width="494" height="223" rx="20" fill="#8ca0af"/><rect x="24" y="48" width="494" height="223" rx="20" fill="url(#secIoShell)" stroke="#8299a8" stroke-width="2"/><rect x="44" y="68" width="454" height="183" rx="12" fill="#344b57"/>'+
 '<rect x="73" y="109" width="145" height="94" rx="10" fill="#8d9da6"/><rect x="87" y="121" width="117" height="70" rx="6" fill="'+(s.coil?'#c39557':'#886d4c')+'"/><path d="M90 124H198M90 188H198" stroke="#e7c99b" stroke-width="2" opacity=".55"/>'+
 Array.from({length:10},(_,i)=>'<path d="M'+(94+i*11)+' 126V185" stroke="#e5c28e" stroke-width="4"/>').join('')+
 '<path d="M74 157H250V112H265" stroke="#9daeb8" stroke-width="12" fill="none"/>'+armature+
 '<path d="M270 82V235" stroke="#9fb3be" stroke-width="2" stroke-dasharray="6 6"/><rect x="341" y="106" width="134" height="90" rx="11" fill="#243641"/>'+contact+'<text x="408" y="183" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="650" font-size="12" fill="#f1f5f9">Kontak: '+contactLabel(s.contact)+'</text>'+
 '<g font-family="system-ui,sans-serif" font-size="14" font-weight="650" fill="#183344"><text x="25" y="26">1 · Bobin</text><text x="535" y="26" text-anchor="end">2 · Nüve ve armatür</text><path d="M148 109L115 34H25" stroke="#466575" fill="none"/><path d="M285 114L360 34H535" stroke="#466575" fill="none"/><text x="25" y="308">3 · Temsili galvanik ayrım</text><path d="M270 235L180 290H25" stroke="#466575" fill="none"/><text x="535" y="308" text-anchor="end">4 · Kuru kontak</text><path d="M417 196L450 290H535" stroke="#466575" fill="none"/></g>';
}
function drawing(id,index){
 const s=observe(id,index);
 return '<svg viewBox="0 0 560 332" class="sec-io-svg" role="img" aria-label="'+(s.kind==='input'?'Temsili giriş izleme modülü':'Temsili elektromanyetik röle kesiti')+'"><defs><linearGradient id="secIoShell" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#8fa3af"/></linearGradient><linearGradient id="secIoBoard" x2="0" y2="1"><stop stop-color="#578b72"/><stop offset="1" stop-color="#244d3d"/></linearGradient></defs><rect width="560" height="332" rx="14" fill="#edf2f5"/>'+(s.kind==='input'?inputArt(s):relayArt(s))+'</svg>';
}
function interpretation(id,index){
 const s=observe(id,index);
 if(s.kind==='input')return {rows:[['A gözlemi',label(s.a)],...(s.dual?[['B gözlemi',label(s.b)]]:[]),['İşlev','Sahadan bilgi alma']],text:s.a===null?'Okunamayan giriş pasif kabul edilmez. Diğer kanalın kaydı bağımsızdır.':'Giriş bilgisi bir gözlemdir. Giriş modülü kendi başına harici yükün çalışmasını kanıtlamaz.'};
 return {rows:[['Bobin örneği',label(s.coil)],['Kontak gözlemi',contactLabel(s.contact)],['Bağımsız gerçekleşme kaydı',s.feedback===null?'Bilinmiyor':'Kayıt var']],text:s.contact===null?'Bobin bilgisi kontak hareketini kanıtlamaz. Kontağın durumu okunamadığında bilinmiyor olarak kalır.':s.feedback===null?'Kuru kontak kendi başına enerji üretmez. Kontağın gözlenmesi harici yükün gerçekleşmesini kanıtlamaz.':'Bu hayali kayıtta kontak ile gerçekleşme ayrı gözlenmiştir; gerçek cihaz kabulü değildir.'};
}
function compare(id,first,second){
 const a=observe(id,first),b=observe(id,second);
 const keys=a.kind==='relay'?[['coil','Bobin'],['contact','Kontak'],['feedback','Bağımsız gerçekleşme kaydı']]:a.dual?[['a','Giriş A'],['b','Giriş B']]:[['a','Giriş A']];
 return keys.map(([key,title])=>({key,title,before:a[key],after:b[key],beforeLabel:observationLabel(key,a[key]),afterLabel:observationLabel(key,b[key]),state:a[key]===null||b[key]===null?'unknown':a[key]===b[key]?'same':'changed'}));
}
const api={ids,family,options,observe,drawing,interpretation,compare};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-io-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id;
  let index=0;const input=family(id)==='input',controls=node('div');controls.className='buttons';
  const art=node('div'),table=node('table'),body=node('tbody'),read=node('p');read.setAttribute('role','status');table.append(body);
  const buttons=options(id).map((c,i)=>{const b=node('button',!input||id==='SEC-4-08'?c.title:c.a===null?'A okunamıyor':c.a?'A etkin':'A pasif');b.type='button';b.onclick=()=>{if(!valid())return;index=i;paint();};controls.append(b);return b;});
  let reference=null;
  const refControls=node('div');refControls.className='buttons';
  const setRef=node('button','Gözlemi referans al'),clearRef=node('button','Referansı temizle');setRef.type=clearRef.type='button';refControls.append(setRef,clearRef);
  const comparison=node('div'),refStatus=node('p');refStatus.setAttribute('role','status');comparison.append(refStatus);
  const evidenceTable=node('table'),head=node('thead'),header=node('tr'),evidenceBody=node('tbody');
  for(const title of ['Gözlem','Referans','Şimdi','Karşılaştırma']){const th=node('th',title);th.scope='col';header.append(th);}head.append(header);evidenceTable.append(head,evidenceBody);comparison.append(evidenceTable);
  function paintComparison(){
   clearRef.disabled=reference===null;evidenceTable.hidden=reference===null;evidenceBody.replaceChildren();
   refStatus.textContent=reference===null?'Karşılaştırmak için bir gözlemi referans al.':'Referans örnek '+(reference+1)+' · Şimdiki örnek '+(index+1);
   if(reference===null)return;
   for(const r of compare(id,reference,index)){const tr=node('tr'),th=node('th',r.title);th.scope='row';tr.append(th,node('td',r.beforeLabel),node('td',r.afterLabel),node('td',r.state==='unknown'?'Karşılaştırılamaz':r.state==='same'?'Aynı gözlem':'Değişti'));evidenceBody.append(tr);}
  }
  setRef.onclick=()=>{if(!valid())return;reference=index;paintComparison();};clearRef.onclick=()=>{if(!valid())return;reference=null;paintComparison();};
  function paint(){const v=interpretation(id,index);art.innerHTML=drawing(id,index);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));body.replaceChildren();for(const [key,value] of v.rows){const tr=node('tr'),th=node('th',key);th.scope='row';tr.append(th,node('td',value));body.append(tr);}read.textContent=v.text;paintComparison();}
  const detail=input?'Giriş algılama devresi bilgiyi alır. Elektronik değerlendirme ile haberleşme işlevleri farklıdır. Tek ve çift kanalın gözlemlerini karşılaştır.':'Bobinden geçen akım manyetik alan oluşturabilir; ideal rölede nüve ve hareketli armatür kontak konumunu değiştirir. Bobin ve kontak devresi arasındaki galvanik ayrım, doğrudan elektriksel bağlantı bulunmamasıdır. Gerçek izolasyon sınırları ürüne bağlıdır.';
  host.append(node('h3',input?'Giriş modülünün içine bakalım':'Rölenin içine bakalım'),node('p',detail),controls,art,table,read,refControls,comparison,node('p','Bilinmeyen değerler aynı ya da değişmiş kabul edilmez. Bobin, kontak ve bağımsız gerçekleşme kayıtları ayrı değerlendirilir; bu karşılaştırma gerçek saha kabulü değildir.'),node('small','Temsili perspektifli SVG, ideal örnek ve hayali gözlem kayıtları. Gerçek ürün pinout, gerilim, akım, sonlandırma, güvenlik kontrolü, bağlantı tasarımı veya fotogerçekçi CGI değildir.'));
  paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
