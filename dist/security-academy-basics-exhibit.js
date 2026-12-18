/* SEC Academy: elementary electrical learning exhibits; ideal bench models only. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-1-01','SEC-1-02','SEC-1-03','SEC-1-04','SEC-1-05']);
const data={
 'SEC-1-01':{title:'Algılama, değerlendirme ve ihbar',intro:'Sensör fiziksel olayı bilgiye dönüştürür. Panel bilgiyi değerlendirir; ihbarcı insana bildirim yapar. Bunlar ayrı görevlerdir.',cases:['Algı ve panel kaydı yok; ihbar kaydı bilinmiyor','Algı ve panel kaydı var','Algı var, panel kaydı bilinmiyor','Algı, panel ve bağımsız ihbar kaydı var','Üç eğitim kaydı da okunamıyor']},
 'SEC-1-02':{title:'Değiştirici kuru kontağın içi',intro:'COM ortak hareketli uçtur. NC normalde kapalı, NO normalde açık demektir. Normal, bu ideal anahtarın işletilmemiş konumudur; güvenlik sisteminin durum adı değildir.',cases:['İşletilmemiş konum','İşletilmiş konum']},
 'SEC-1-03':{title:'İdeal akü kapasitesi ve sabit yük',intro:'Amper akım, amper-saat kapasite birimidir. Aynı ideal kapasiteden daha büyük sabit akım çekildiğinde ideal süre kısalır. Grafik kimyasal akü modeli değil, kapasite hesabıdır.',cases:['0,1 A ideal sabit yük','0,2 A ideal sabit yük','0,4 A ideal sabit yük']},
 'SEC-1-04':{title:'Hat gözetim kayıtlarının anlamı',intro:'Bir izleme sistemi olay bilgisinin yanı sıra hattın durumunu değerlendirebilir. EOL ve DEOL sonlandırma yöntemleridir; gerçek sınıflandırma ürün ve projeye bağlıdır.',cases:['Normal sınıfı kaydı','Algı sınıfı kaydı','Hat arızası sınıfı kaydı','Gözlem okunamıyor','İki hayali belge aynı etiketi taşıyor','İki hayali belge farklı etiket taşıyor']},
 'SEC-1-05':{title:'Kimlik, bölge ve haberleşme yolu',intro:'Adres cihazın kimliğini, zone olayın grubunu, loop ise kavramsal haberleşme yolunu temsil eder. Bu üç bilgi aynı değildir.',cases:['Ayrı kimlik, ortak bölge','Ayrı kimlik, ayrı bölge','Ortak bölgenin etiketi değişti','Bir cihaz başka bölgeye atandı']}
};
function model(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return {...data[id],cases:[...data[id].cases]};}
const fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:2});
const label=v=>v===null?'Bilinmiyor':v?'Kayıt var':'Kayıt yok';
// A classroom record is not a measurement of the actual physical event.
function summarizeRecords(records){
 if(!Array.isArray(records)||records.length!==3||Array.from(records).some(v=>v!==true&&v!==false&&v!==null))throw new RangeError('Geçersiz eğitim gözlemi');
 const present=records.filter(v=>v===true).length,absent=records.filter(v=>v===false).length,unknown=records.filter(v=>v===null).length;
 return {present,absent,unknown,known:present+absent,complete:unknown===0};
}
function battery(i,t){
 if(!Number.isInteger(i)||i<0||i>2||typeof t!=='number'||!Number.isFinite(t)||t<0||t>10)throw new RangeError('Geçersiz ideal kapasite hesabı');
 const capacity=1,current=[.1,.2,.4][i],hours=capacity/current,empty=t>=hours;
 const supplied=empty?capacity:Math.min(capacity,current*t),remaining=capacity-supplied;
 return {capacity,current,hours,t,remaining,percent:remaining*100,empty,supplied,remainingHours:remaining/current};
}
// Comparison of fictional classroom document labels, not physical system classification.
function compareMonitorLabels(a,b){
 const allowed=['Normal','Algı','Hat arızası',null];
 if(!allowed.includes(a)||!allowed.includes(b))throw new RangeError('Geçersiz eğitim etiketi');
 return a===null||b===null?'Karşılaştırılamaz':a===b?'Etiketler aynı':'Etiketler farklı';
}
function observe(id,i,t=0){
 const m=model(id);if(!Number.isInteger(i)||i<0||i>=m.cases.length)throw new RangeError('Geçersiz örnek');
 if(id==='SEC-1-01'){const detect=[false,true,true,true,null][i],panel=[false,true,null,true,null][i],notice=i===3?true:null,summary=summarizeRecords([detect,panel,notice]);
 return {kind:'chain',detect,panel,notice,summary,rows:[['Algı kaydı',label(detect)],['Panel kaydı',label(panel)],['Bağımsız ihbar kaydı',label(notice)],['Okunabilen kayıt',summary.known+' / 3'],['Okunamayan kayıt',String(summary.unknown)],['Fiziksel olay hakkında kesin sonuç','Bu örnekten çıkarılamaz']],why:'Kayıt yok ile kayıt okunamıyor aynı değildir. Üç kayıt okunmuş olsa bile yalnız bu hayali belgelerin durumunu biliyoruz; fiziksel olayı, nedenini veya sistemin performansını doğrulamış değiliz.'};}
 if(id==='SEC-1-02'){const nc=i===0,no=i===1;return {kind:'contact',nc,no,rows:[['COM–NC',nc?'Süreklilik var':'Süreklilik yok'],['COM–NO',no?'Süreklilik var':'Süreklilik yok'],['Kontağın enerji üretimi','Yok']],why:'Bu ideal değiştirici anahtarın bir konumunda COM–NC, diğerinde COM–NO süreklidir. Kuru kontak harici ölçüm enerjisi gerektirir.'};}
 if(id==='SEC-1-03'){const s=battery(i,t);return {kind:'battery',...s,rows:[['İdeal kapasite','1 Ah'],['Varsayılan yük',fmt(s.current)+' A'],['İdeal toplam süre',fmt(s.hours)+' saat'],['Kalan ideal kapasite',fmt(s.remaining)+' Ah'],['Modelde verilen yük miktarı',fmt(s.supplied)+' Ah'],['Kalan ideal süre',fmt(s.remainingHours)+' saat'],['İdeal kapasite durumu',s.empty?'Tükendi':'Kapasite mevcut']],why:'Q = I × t, verilen elektrik yükünü amper-saat cinsinden ifade eder. Verilen ve kalan yük miktarlarının toplamı 1 Ah ile sınırlıdır; tüketim sonrasında verilen miktar artmaz. Bu ideal matematik örneği, gerçek akü çalışma süresi veya enerji hesabı değildir.'};}
 if(id==='SEC-1-04'){
 const state=['Normal','Algı','Hat arızası',null,'Algı','Algı'][i],second=[null,null,null,null,'Algı','Hat arızası'][i],comparison=compareMonitorLabels(state,second);
 return {kind:'monitor',state,second,comparison,rows:[['Hayali gözetim kaydı',state??'Bilinmiyor'],['Gerçek direnç','Ölçülmedi'],['Gerçek sistem durumu','Bu kayıttan belirlenemez'],['İkinci hayali belge',second??'Bilinmiyor'],['Belge etiketlerinin karşılaştırması',comparison]],why:'Bu örnekte yalnızca iki hayali belgenin etiketleri karşılaştırılır. Aynı etiket fiziksel doğruluk kanıtı değildir; farklı etiketler neden veya arıza yeri göstermez. Okunamayan belge normal kabul edilmez.'};
 }
 const entries=[{address:11,zone:i>=2?'C':'A'},{address:12,zone:i===2?'C':i===1?'B':'A'}],groups=[...new Set(entries.map(e=>e.zone))],sameGroup=entries[0].zone===entries[1].zone;
 const explanation=['İki farklı kimlik aynı grupta bulunur.','İki farklı kimlik ayrı gruplarda bulunur.','Ortak grubun etiketi A yerine C oldu; üyelik ve grup sayısı değişmedi.','Yalnız bir kayıt başka gruba atandı; kimlikler aynı kaldı, grup sayısı değişti.'][i];
 return {kind:'group',entries,groups,sameGroup,rows:entries.map(e=>['Kimlik '+e.address,'Bölge '+e.zone]).concat([['Grup sayısı',String(groups.length)],['Grup ilişkisi',sameGroup?'Aynı grup':'Ayrı grup']]),why:explanation+' Bu örnek hayali bilgi kayıtlarıdır; gerçek sistem yapılandırması değildir.'};
}
const card=(x,y,w,h,title,detail)=>'<rect x="'+(x+4)+'" y="'+(y+5)+'" width="'+w+'" height="'+h+'" rx="12" fill="#92a5b0" opacity=".3"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="url(#secBasicsShell)" stroke="#8fa5b2"/><text x="'+(x+w/2)+'" y="'+(y+33)+'" text-anchor="middle" font-weight="700">'+title+'</text><text x="'+(x+w/2)+'" y="'+(y+57)+'" text-anchor="middle" font-size="12">'+detail+'</text>';
function drawing(id,i,t=0){
 const s=observe(id,i,t);let a='';
 if(s.kind==='chain'){
 a=card(18,59,168,92,'Sensör',label(s.detect))+card(196,59,168,92,'Panel',label(s.panel))+card(374,59,168,92,'İhbar',label(s.notice))+'<path d="M102 151V193H280M280 151V193M458 151V193H280V215" stroke="#6b8796" stroke-width="2" stroke-dasharray="6 5" fill="none"/>'+card(150,215,260,83,'Okunabilen kayıt: '+s.summary.known+' / 3','Fiziksel olay doğrulanmış değildir');
 }else if(s.kind==='contact'){
 a='<rect x="42" y="48" width="476" height="231" rx="23" fill="url(#secBasicsShell)" stroke="#8298a5"/><rect x="63" y="69" width="434" height="189" rx="15" fill="#344c59"/><rect x="223" y="86" width="114" height="46" rx="8" fill="#a8bac5"/><path d="M280 132V158" stroke="#b6c6cf" stroke-width="7"/><path d="M98 188H185" stroke="#d6c09b" stroke-width="7"/><circle cx="185" cy="188" r="8" fill="#d5b77f"/><path data-contact-arm="1" d="M185 188L369 '+(s.nc?147:225)+'" stroke="#d4b982" stroke-width="8" stroke-linecap="round"/><path d="M369 147H458M369 225H458" stroke="#c6b18b" stroke-width="7"/><circle cx="369" cy="147" r="6" fill="'+(s.nc?'#86cbaa':'#a5b6bf')+'"/><circle cx="369" cy="225" r="6" fill="'+(s.no?'#86cbaa':'#a5b6bf')+'"/><g fill="#fff" font-weight="700"><text x="91" y="175">COM</text><text x="453" y="133" text-anchor="end">NC</text><text x="453" y="248" text-anchor="end">NO</text></g><text x="280" y="27" text-anchor="middle">Temsili mekanik işletme parçası</text><text x="280" y="311" text-anchor="middle">'+(s.nc?'COM–NC':'COM–NO')+' · ideal süreklilik</text>';
 }else if(s.kind==='battery'){
 const x=t=>223+t*31,y=q=>247-q*168;
 a='<rect x="42" y="70" width="108" height="176" rx="15" fill="#d6e1e7" stroke="#8299a5"/><rect x="73" y="53" width="46" height="20" rx="5" fill="#8196a2"/><rect x="54" y="85" width="84" height="147" rx="8" fill="#fff"/><rect data-battery-fill="1" x="54" y="'+(232-147*s.remaining)+'" width="84" height="'+(147*s.remaining)+'" rx="5" fill="#61a58c"/><text x="96" y="270" text-anchor="middle">'+fmt(s.percent)+' %</text><text x="96" y="290" text-anchor="middle">İdeal kapasite</text><text x="217" y="36">Kalan kapasite (Ah)</text><path d="M223 79V247H533" stroke="#8da1ae" fill="none"/><text x="214" y="83" text-anchor="end">1</text><text x="214" y="251" text-anchor="end">0</text><path d="M223 79L'+x(s.hours)+' 247H533" stroke="#197d91" stroke-width="3" fill="none"/><path d="M'+x(t)+' 79V247" stroke="#718695" stroke-dasharray="4 4"/><circle cx="'+x(t)+'" cy="'+y(s.remaining)+'" r="5" fill="#b45309"/>'+[0,2,4,6,8,10].map(v=>'<text x="'+x(v)+'" y="265" text-anchor="middle">'+v+'</text>').join('')+'<text x="378" y="290" text-anchor="middle">İdeal zaman (saat)</text>';
 }else if(s.kind==='monitor'){
 a='<text x="280" y="27" text-anchor="middle" font-weight="700">Üç ayrı gözlem sınıfı</text>'+card(18,55,168,91,'Normal','Durum kaydı')+card(196,55,168,91,'Algı','Olay kaydı')+card(374,55,168,91,'Hat arızası','Gözetim kaydı')+'<path d="M102 146V175H280M280 146V175M458 146V175H280V195" stroke="#718b98" stroke-dasharray="5 5" stroke-width="2" fill="none"/>'+card(145,195,270,91,'Seçilen hayali kayıt',s.state??'Bilinmiyor')+'<text x="280" y="304" text-anchor="middle" font-size="12">'+s.comparison+'</text><text x="280" y="324" text-anchor="middle" font-size="12">Hayali belge karşılaştırması · ölçüm değildir</text>';
 }else{
 a=card(23,47,248,85,'Kimlik '+s.entries[0].address,'Bölge '+s.entries[0].zone)+card(289,47,248,85,'Kimlik '+s.entries[1].address,'Bölge '+s.entries[1].zone)+'<path d="M147 132V173H280M413 132V173H280V201" stroke="#718b98" stroke-width="2" fill="none" stroke-dasharray="5 5"/>'+card(145,201,270,85,'Kavramsal bilgi yolu','Grup sayısı: '+s.groups.length+' · '+(s.sameGroup?'Aynı grup':'Ayrı grup'));
 }
 return '<svg class="sec-basics-svg" viewBox="0 0 560 336" role="img" aria-label="'+model(id).title+'"><defs><linearGradient id="secBasicsShell" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c5d4dc"/></linearGradient></defs><rect width="560" height="336" rx="14" fill="#edf2f5"/><g font-family="system-ui,sans-serif" font-size="13" fill="#183344">'+a+'</g></svg>';
}
const contactQuestions=[
 {prompt:'Bu ideal anahtarda normal sözcüğü neyi anlatır?',choices:['Anahtarın işletilmemiş konumunu','Bütün sistemin sağlıklı olduğunu','Enerjinin mutlaka var olduğunu'],answer:0,reason:'Normal, ideal anahtarın işletilmemiş konumudur. Tek başına sistem sağlığı hakkında hüküm vermez.'},
 {prompt:'Kuru kontak kendi başına elektrik enerjisi üretir mi?',choices:['Evet, her konumda','Hayır, bir enerji kaynağı değildir','Yalnızca işletilmiş konumda'],answer:1,reason:'Kuru kontak bir enerji kaynağı değildir. Bu ideal örnekte süreklilik ile enerji üretimi farklı kavramlardır.'}
];
function contactQuestion(i){if(!Number.isInteger(i)||i<0||i>=contactQuestions.length)throw new RangeError('Geçersiz soru');const q=contactQuestions[i];return {prompt:q.prompt,choices:[...q.choices]};}
function assessContact(i,choice){const q=contactQuestion(i);if(!Number.isInteger(choice)||choice<0||choice>=q.choices.length)throw new RangeError('Geçersiz yanıt');return {correct:choice===contactQuestions[i].answer,reason:contactQuestions[i].reason};}
const api={ids,model,battery,observe,drawing,summarizeRecords,contactQuestion,assessContact,compareMonitorLabels};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-basics-exhibit'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id;
  const m=model(id),controls=node('div');controls.className='buttons';let index=0,t=0;
  const art=node('div'),table=node('table'),body=node('tbody'),why=node('p');why.setAttribute('role','status');table.append(node('caption','Seçilen ideal eğitim örneği'),body);
  const slider=node('input'),timeLabel=node('label'),timeText=node('span','İdeal zaman (saat) ');timeLabel.append(timeText);slider.type='range';slider.min='0';slider.max='10';slider.step='.1';slider.value='0';slider.setAttribute('aria-label','İdeal zaman, saat');timeLabel.append(slider);
  const buttons=m.cases.map((title,i)=>{const b=node('button',title);b.type='button';b.onclick=()=>{if(!valid())return;index=i;paint()};controls.append(b);return b;});
  function paint(){const s=observe(id,index,t);art.innerHTML=drawing(id,index,t);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));body.replaceChildren();for(const [name,value] of s.rows){const tr=node('tr'),th=node('th',name);th.scope='row';tr.append(th,node('td',value));body.append(tr);}why.textContent=s.why;if(id==='SEC-1-03')timeText.textContent='İdeal zaman: '+fmt(t)+' saat ';}
  slider.oninput=()=>{if(!valid())return;t=Number(slider.value);paint()};
  function contactCheck(){
   const section=node('section'),prompt=node('p'),options=node('div'),feedback=node('p'),next=node('button','Sonraki kavram sorusu'),retry=node('button','Tekrar dene');
   options.className='buttons';feedback.setAttribute('role','status');next.type=retry.type='button';let q=0,answered=false;
   function render(){const item=contactQuestion(q);answered=false;prompt.textContent=item.prompt;options.replaceChildren();feedback.textContent='Yanıtını seç.';next.disabled=retry.disabled=true;
    const choices=item.choices.map((text,i)=>{const b=node('button',text);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=()=>{if(!valid())return;if(answered)return;answered=true;const result=assessContact(q,i);choices.forEach((v,j)=>{v.setAttribute('aria-pressed',String(i===j));v.disabled=true;});feedback.textContent=(result.correct?'Doğru. ':'Henüz değil. ')+result.reason;next.disabled=retry.disabled=false;};return b;});options.append(...choices);
   }
   next.onclick=()=>{if(!valid())return;if(!answered)return;q=(q+1)%contactQuestions.length;render();if(typeof options.children[0].focus==='function')options.children[0].focus();};
   retry.onclick=()=>{if(!valid())return;if(!answered)return;render();if(typeof options.children[0].focus==='function')options.children[0].focus();};
   section.append(node('h4','Kavramı kendin sına'),prompt,options,feedback,retry,next);render();return section;
  }
  host.append(node('h3',m.title),node('p',m.intro),controls);if(id==='SEC-1-03')host.append(timeLabel);host.append(art,table,why);if(id==='SEC-1-02')host.append(contactCheck());host.append(node('small','İdeal tezgâh örnekleri ve hayali kayıtlar; gerçek akü seçimi, ürün bağlantısı, koruma ayarı, saha kabulü veya fotogerçekçi CGI değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
