/* SEC Academy: access-control component principles and anonymous evidence.
 * No credential processing, real access commands, installation or override functions.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-5-01','SEC-5-02','SEC-5-03','SEC-5-04','SEC-5-05','SEC-5-06']);
const data={
 'SEC-5-01':{title:'Okuyucu ve kontrolör',intro:'Okuyucu kimlik bilgisini alır. Kontrolör yetki değerlendirmesini yapar. İzin kararı ve fiziksel geçiş ayrı olaylardır.',cases:['Kimlik kaydı ve yetki mevcut','Kimlik kaydı var, yetki yok','Kimlik okunamıyor']},
 'SEC-5-02':{title:'Bilgi ve enerji yolları',intro:'Wiegand D0/D1 ve RS-485 farklı elektriksel arayüzlerdir. RS-485 diferansiyel fiziksel arayüzdür; uygulama protokolü ayrı konudur. Besleme veri değildir.',cases:['Wiegand: bilgi','RS-485: bilgi','DC kaynak: enerji']},
 'SEC-5-03':{title:'Çıkış isteği ve konum gözlemi',intro:'REX bir istek bilgisidir. Kapı kontağı ise gözlenen konumu bildirir. Bir kaydın varlığı diğerinin sonucunu belirlemez.',cases:['İstek var, konum kapalı','İstek var, konum açık','İstek var, konum bilinmiyor']},
 'SEC-5-04':{title:'Elektromanyetik ve mekanik kilitleme',intro:'Elektromanyetik tutmada bobin ve ferromanyetik malzeme etkileşir. Elektrikli karşılıkta bir mekanizma hareket eder. İki ilkenin gerçek enerji ve güvenli çıkış davranışı ürün ve projeye bağlıdır.',cases:['Elektromanyetik tutma ilkesi','Elektrikli karşılık ilkesi','Komut var, fiziksel gözlem yok']},
 'SEC-5-05':{title:'Turnike ve olay sayacı',intro:'Bir geçiş izni bir fiziksel geçiş değildir. Bu hayali kayıt defterinde sayaç yalnız doğrulanmış geçişleri sayar; gerçek turnike hareketi ve güvenlik performansı hesaplanmaz.',cases:['Bir izin, geçiş kaydı yok','Bir izin, bir geçiş kaydı','İki izin, bir geçiş kaydı','İki izin, iki geçiş kaydı','İki hayali kayıt: biri doğrulandı, biri okunamadı','İki hayali kayıt: ikisi okunamadı']},
 'SEC-5-06':{title:'Kimlik, yetki ve kayıt',intro:'Kimlik doğrulaması ile erişim yetkisi ayrı değerlendirilir. Kayıtlar hayalidir; biyometrik veri veya gerçek kart bilgisi kullanılmaz.',cases:['Kimlik doğrulandı, yetki var','Kimlik doğrulandı, yetki yok','Kimlik doğrulaması belirsiz']}
};
function model(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return {...data[id],cases:[...data[id].cases]};}
const yes=v=>v===null?'Bilinmiyor':v?'Var':'Yok';
function observe(id,i){
 const m=model(id);if(!Number.isInteger(i)||i<0||i>=m.cases.length)throw new RangeError('Geçersiz örnek');
 if(id==='SEC-5-01'||id==='SEC-5-06'){const read=i===2?null:true,auth=i===2?null:i===0;return {kind:'identity',read,auth,rows:[['Kimlik kaydı',yes(read)],['Yetki kaydı',yes(auth)],['Fiziksel geçiş','Bilinmiyor']],why:'Kimlik ve yetki farklı bilgilerdir. Yetki kaydı fiziksel hareketi doğrulamaz.'};}
 if(id==='SEC-5-02'){return {kind:'interface',selected:i,rows:[['Arayüz',['Wiegand','RS-485','DC kaynak'][i]],['Görev',i===2?'Enerji':'Bilgi'],['Uyumluluk','Üretici belgesine bağlı']],why:'Bilgi ve enerji işlevleri ayrıdır; ad benzerliği elektriksel uyumluluğu kanıtlamaz.'};}
 if(id==='SEC-5-03'){const position=['Kapalı','Açık',null][i];return {kind:'position',request:true,position,rows:[['İstek kaydı','Var'],['Konum gözlemi',position??'Bilinmiyor']],why:'Bir isteğin oluşması hareketin gerçekleştiğini göstermez; konum okunamıyorsa bilinmiyor olarak kalır.'};}
 if(id==='SEC-5-04'){return {kind:'lock',example:i,rows:[['İlke',['Elektromanyetik tutma','Mekanik karşılık','Belirtilmedi'][i]],['Komut kaydı',i===2?'Var':'Bu kesitte incelenmiyor'],['Fiziksel konum','Bilinmiyor']],why:'İlke kesiti bir çalışma durumu ölçümü değildir. Komut, enerji durumu ve fiziksel gözlem ayrı tutulur.'};}
 const permits=i<2?1:2,records=[[false],[true],[true,false],[true,true],[true,null],[null,null]][i],bounds=summarizeCounts(records),passes=bounds.confirmed;
 const range=bounds.exact===null?bounds.min+'–'+bounds.max:String(bounds.exact);
 return {kind:'counter',permits,passes,bounds,rows:[['İzin kayıtları',String(permits)],['Doğrulanmış geçiş',String(passes)],['Sayaç',String(passes)],['Okunamayan kayıt',String(bounds.unknown)],['Olası toplam (alt–üst)',range]],why:'Sayaç yalnız doğrulanmış hayali kayıtları sayar. Okunamayan kayıt gerçekleşmiş veya gerçekleşmemiş kabul edilmez. Olası toplam yalnız bu sınırlı örneğin kayıt aralığıdır; gerçek kişi sayısı değildir.'};
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const card=(x,y,w,h,title,detail,selected=false)=>'<rect x="'+(x+5)+'" y="'+(y+5)+'" width="'+w+'" height="'+h+'" rx="12" fill="#869ba6" opacity=".35"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="url(#secAccessShell)" stroke="'+(selected?'#176b58':'#8ca1ae')+'" stroke-width="'+(selected?3:1)+'"/><text x="'+(x+w/2)+'" y="'+(y+35)+'" text-anchor="middle" font-weight="700">'+esc(title)+'</text><text x="'+(x+w/2)+'" y="'+(y+59)+'" text-anchor="middle" font-size="12">'+esc(detail)+'</text>';
function drawing(id,i){
 const s=observe(id,i);let a='';
 if(s.kind==='identity'){
 a='<rect x="35" y="40" width="137" height="106" rx="14" fill="#263c48" stroke="#879fac"/><rect x="55" y="55" width="97" height="50" rx="8" fill="#415d6d"/><rect x="76" y="70" width="55" height="20" rx="4" fill="#c7d8e0"/><text x="103" y="132" fill="#fff" text-anchor="middle">Okuyucu</text><rect x="202" y="40" width="151" height="106" rx="12" fill="#34755a" stroke="#93b5a1"/><rect x="246" y="66" width="62" height="38" rx="5" fill="#223741"/><text x="277" y="132" text-anchor="middle" fill="#fff">Kontrolör</text><rect x="392" y="40" width="133" height="106" rx="12" fill="url(#secAccessShell)" stroke="#8ca1ae"/><text x="459" y="91" text-anchor="middle">Olay kaydı</text><path d="M172 94H202M353 94H392" stroke="#718b98" stroke-width="3" stroke-dasharray="5 5"/>'+card(25,180,162,88,'Kimlik',yes(s.read))+card(199,180,162,88,'Yetki',yes(s.auth))+card(373,180,162,88,'Geçiş','Bilinmiyor');
 }else if(s.kind==='interface'){
 const names=['Wiegand','RS-485','DC kaynak'],details=['Bilgi arayüzü','Diferansiyel arayüz','Enerji kaynağı'];
 for(let j=0;j<3;j++)a+=card(18+178*j,52,168,92,names[j],details[j],j===s.selected);
 a+=card(115,191,330,85,'Seçilen işlev',s.selected===2?'Enerji sağlama':'Bilgi taşıma',true)+'<text x="280" y="309" text-anchor="middle" font-size="12">Terminal, paket veya bağlantı şeması değildir</text>';
 }else if(s.kind==='position'){
 a=card(20,40,225,85,'REX','İstek kaydı var')+card(315,40,225,85,'Konum',s.position??'Bilinmiyor')+
 '<rect x="188" y="148" width="182" height="153" rx="7" fill="#889da9"/><rect x="200" y="158" width="158" height="133" rx="4" fill="#e3e9ec"/>'+
 (s.position===null?'<text x="279" y="227" text-anchor="middle">Gözlem yok</text>':'<path data-door-position="1" d="'+(s.position==='Kapalı'?'M207 166H350V284H207Z':'M207 166L267 180V272L207 284Z')+'" fill="#8ba4b3" stroke="#506e7e" stroke-width="2"/>')+
 '<text x="280" y="321" text-anchor="middle" font-size="12">Konum çizimi yalnız verilen hayali gözlemi temsil eder</text>';
 }else if(s.kind==='lock'){
 if(s.example===0)a='<rect x="49" y="55" width="462" height="181" rx="18" fill="url(#secAccessShell)" stroke="#8ca1ae"/><rect x="75" y="83" width="247" height="128" rx="12" fill="#344c58"/><rect x="100" y="110" width="178" height="74" rx="8" fill="#b28b53"/>'+Array.from({length:12},(_,j)=>'<path d="M'+(111+j*14)+' 116V178" stroke="#e7c78d" stroke-width="4"/>').join('')+'<path d="M94 100H294V195H94" fill="none" stroke="#aebdc6" stroke-width="12"/><rect x="354" y="92" width="105" height="109" rx="8" fill="#8f9fa8" stroke="#d4dfe4"/><text x="187" y="42" text-anchor="middle">Bobin ve nüve</text><text x="407" y="42" text-anchor="middle">Ferromanyetik parça</text><text x="280" y="275" text-anchor="middle">Elektromanyetik etkileşim ilkesi</text>';
 else if(s.example===1)a='<rect x="55" y="55" width="450" height="180" rx="17" fill="url(#secAccessShell)" stroke="#8ca1ae"/><rect x="78" y="81" width="190" height="128" rx="9" fill="#344c58"/><rect x="103" y="118" width="118" height="60" rx="8" fill="#b28b53"/><rect x="222" y="140" width="66" height="14" fill="#c1d0d8"/><rect x="312" y="84" width="148" height="125" rx="10" fill="#8195a1"/><path d="M331 114H421V179H331Z" fill="#c6d2d9" stroke="#526b79"/><text x="167" y="42" text-anchor="middle">Elektriksel aktüatör</text><text x="386" y="42" text-anchor="middle">Mekanik karşılık</text><text x="280" y="275" text-anchor="middle">Elektromekanik etkileşim ilkesi</text>';
 else a=card(28,63,237,88,'Komut kaydı','Var')+card(295,63,237,88,'Fiziksel gözlem','Bilinmiyor')+'<text x="280" y="235" text-anchor="middle">Konum çizilmez: doğrulanmış ölçüm yok</text>';
 a+='<text x="280" y="315" text-anchor="middle" font-size="12">Temsili prensip kesiti · ürün mekanizması ve konumu değildir</text>';
 }else{
 a=card(22,42,250,88,'İzin kayıtları',String(s.permits))+card(288,42,250,88,'Geçiş kayıtları',String(s.passes))+'<rect x="92" y="155" width="72" height="124" rx="10" fill="url(#secAccessShell)" stroke="#8ca1ae"/><rect x="396" y="155" width="72" height="124" rx="10" fill="url(#secAccessShell)" stroke="#8ca1ae"/><path d="M164 202H396" stroke="#8ca1ae" stroke-width="5" stroke-dasharray="7 7"/><rect x="224" y="165" width="112" height="64" rx="12" fill="#183744"/><text x="280" y="208" text-anchor="middle" font-size="32" fill="#dcebdc">'+s.passes+'</text><text x="280" y="312" text-anchor="middle">Sanal sayaç · doğrulanmış kayıt sayısı</text>';
 }
 return '<svg class="sec-access-exhibit-svg" viewBox="0 0 560 336" role="img" aria-label="'+esc(model(id).title)+'"><defs><linearGradient id="secAccessShell" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#b5c6d0"/></linearGradient></defs><rect width="560" height="336" rx="14" fill="#edf2f5"/><g font-family="system-ui,sans-serif" font-size="13" fill="#183344">'+a+'</g></svg>';
}
// Compare anonymous, authored classroom records only. No device or access decisions.
function summarizeCounts(records){
 if(!Array.isArray(records)||records.length===0||records.length>16||Array.from(records).some(v=>v!==true&&v!==false&&v!==null))throw new RangeError('Geçersiz eğitim kaydı');
 const confirmed=records.filter(v=>v===true).length,unknown=records.filter(v=>v===null).length;
 return {confirmed,unknown,min:confirmed,max:confirmed+unknown,exact:unknown===0?confirmed:null};
}
const api={ids,model,observe,drawing,summarizeCounts};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-access-exhibit'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id;
  const m=model(id),controls=node('div');controls.className='buttons';let index=0;
  const art=node('div'),table=node('table'),body=node('tbody'),why=node('p');why.setAttribute('role','status');table.append(node('caption','Seçilen hayali örneğin gözlemleri'),body);
  const buttons=m.cases.map((title,i)=>{const b=node('button',title);b.type='button';b.onclick=()=>{if(!valid())return;index=i;paint()};controls.append(b);return b;});
  function paint(){const s=observe(id,index);art.innerHTML=drawing(id,index);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));body.replaceChildren();for(const [name,value] of s.rows){const tr=node('tr'),th=node('th',name);th.scope='row';tr.append(th,node('td',value));body.append(tr);}why.textContent=s.why;}
  host.append(node('h3',m.title),node('p',m.intro),controls,art,table,why,node('small','Temsili SVG prensip kesitleri ve hayali kayıtlar. Gerçek kart, biyometri, protokol, kablolama, cihaz kontrolü, güvenli tahliye tasarımı veya fotogerçekçi CGI değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
