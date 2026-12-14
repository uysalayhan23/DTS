/* SEC Academy: panel architecture, classification and recorded event interpretation.
 * Independent fictional records; no real keypad sequences, security modes, wiring or configuration.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-2-01','SEC-2-05','SEC-2-06','SEC-3-01','SEC-3-06','SEC-3-07']);
const data={
 'SEC-2-01':{title:'Keypad ve panel: iki farklı görev',intro:'Keypad kullanıcının yetkili işlemlerini arayüze taşır. Panel ayrı bir değerlendirme birimidir; algılayıcı, karar ve gösterge birbirinin yerine geçmez.',cases:['Arayüz kaydı var, karar bilinmiyor','Arayüz ve panel değerlendirme kaydı var','Arayüz kaydı okunamıyor, panel kaydı var']},
 'SEC-2-05':{title:'Bölge etiketi ve değerlendirme kuralı',intro:'Bir bölge etiketi cihazları tanımlamak için kullanılır; bölgeye atanmış değerlendirme kuralı ayrı bir bilgidir. Bu örnekte sadece hayali kayıtların sınıflandırmasını öğreniyoruz.',cases:['İki grup, farklı etiketler','İki grup, ortak kural etiketi','Kural bilgisi okunamıyor']},
 'SEC-2-06':{title:'Bütünlük gözetimi ve yardım talebi',intro:'Tamper, bütünlük gözetimiyle ilgilidir. Panik ihbarı ise yardım talebini temsil eder. Olay kayıtları ayrı sınıflardadır; tek bir kayıt diğerini kanıtlamaz.',cases:['Bütünlük gözlemi kaydı var','Yardım isteği kaydı var','İki ayrı kayıt var','Bütünlük kaydı okunamıyor']},
 'SEC-3-01':{title:'Konvansiyonel panel ve bölgesel bilgi',intro:'Konvansiyonel panelin ön yüzü bölgesel durum bilgisini gösterebilir. Bir bölgenin olay kaydı o bölgedeki tekil cihazı kendiliğinden belirlemez.',cases:['A bölgesinde olay kaydı','B bölgesinde olay kaydı','İki bölgede olay kaydı','A bölgesi okunamıyor']},
 'SEC-3-06':{title:'Mahalleri mantıksal gruplarla oku',intro:'Örnek okul planındaki mahal etiketleriyle grup etiketleri arasındaki ilişkiyi incele. Renkler yalnız hayali grup sınıflandırmasıdır; gerçek yangın bölgesi tasarımı veya kablo yolu değildir.',cases:['İki mahal, ortak grup','İki mahal, ayrı gruplar','Mahal adı değişti']},
 'SEC-3-07':{title:'Alarm, ihbar ve arıza kayıtları',intro:'Alarm kaydı, bildirim gözlemi ve arıza kaydı farklı bilgiler taşır. Örnek tutanakta bu üç bilgiyi birbirinden bağımsız okuyalım. Bu bir panel işletme veya susturma/reset simülatörü değildir.',cases:['Alarm kaydı var, bildirim gözlemi var','Alarm kaydı var, bildirim bilinmiyor','Alarm ve arıza kayıtları var','Alarm gözlemi okunamıyor, arıza kaydı var']}
};
function model(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return {...data[id],cases:[...data[id].cases]};}
const label=v=>v===null?'Bilinmiyor':v?'Kayıt var':'Kayıt yok';
function observe(id,i){
 const m=model(id);if(!Number.isInteger(i)||i<0||i>=m.cases.length)throw new RangeError('Geçersiz örnek');
 if(id==='SEC-2-01'){const keypad=i===2?null:true,panel=i===0?null:true;return {kind:'keypad',keypad,panel,rows:[['Arayüz kaydı',label(keypad)],['Değerlendirme kaydı',label(panel)],['Fiziksel ihbar','Bilinmiyor']],why:'Arayüz kullanıcıyla iletişim kurar; değerlendirme ayrı bir görevdir. Bu kayıtlar tek başına fiziksel ihbarı kanıtlamaz.'};}
 if(id==='SEC-2-05'){const groups=[{name:'Bölge A',rule:i===2?null:'Örnek K1'},{name:'Bölge B',rule:i===1?'Örnek K1':'Örnek K2'}];return {kind:'rule',groups,rows:groups.map(g=>[g.name,g.rule??'Bilinmiyor']).concat([['Gerçek işletme davranışı','Belirlenmez']]),why:'Grup ve kural etiketi ayrı verilerdir. Aynı etiketin bulunması gerçek işletme davranışını bu örnekten çıkarmaya izin vermez.'};}
 if(id==='SEC-2-06'){const integrity=[true,false,true,null][i],help=[false,true,true,true][i];return {kind:'records',integrity,help,rows:[['Bütünlük gözlemi',label(integrity)],['Yardım isteği',label(help)]],why:'Bütünlük ve yardım kayıtları farklı olay sınıflarıdır. Okunamayan kayıt yok sayılmaz.'};}
 if(id==='SEC-3-01'){const a=[true,false,true,null][i],b=[false,true,true,true][i];return {kind:'panel',a,b,rows:[['Bölge A',label(a)],['Bölge B',label(b)],['Tekil cihaz kimliği','Bu kayıttan belirlenemez']],why:'Bölgesel kayıt tekil cihazın kimliği değildir. Bir bölge okunamadığında onun durumu bilinmiyor olarak kalır.'};}
 if(id==='SEC-3-06'){const rooms=[{name:i===2?'Örnek C':'Örnek A',group:'Z1'},{name:'Örnek B',group:i===1?'Z2':'Z1'}],count=new Set(rooms.map(r=>r.group)).size;return {kind:'rooms',rooms,count,rows:rooms.map(r=>[r.name,r.group]).concat([['Grup sayısı',String(count)]]),why:'Mahal ve grup ayrı verilerdir. Mahal adı değişse de örnekteki grup değişmek zorunda değildir.'};}
 const alarm=i===3?null:true,notice=i===0?true:null,fault=i>=2?true:null;return {kind:'journal',alarm,notice,fault,rows:[['Alarm kaydı',label(alarm)],['Bildirim gözlemi',label(notice)],['Arıza kaydı',label(fault)]],why:'Alarm, bildirim ve arıza farklı kayıt türleridir. Eksik bildirim gözlemi alarm kaydının silindiğini göstermez. Gerçek sistem kontrolü yapılmaz.'};
}
const card=(x,y,w,h,title,detail)=>'<rect x="'+(x+4)+'" y="'+(y+5)+'" width="'+w+'" height="'+h+'" rx="11" fill="#91a5b1" opacity=".3"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="11" fill="url(#secPanelFace)" stroke="#8ca1ae"/><text x="'+(x+w/2)+'" y="'+(y+33)+'" text-anchor="middle" font-weight="700">'+title+'</text><text x="'+(x+w/2)+'" y="'+(y+57)+'" text-anchor="middle" font-size="12">'+detail+'</text>';
function drawing(id,i){
 const s=observe(id,i);let a='';
 if(s.kind==='keypad'){
 a='<rect x="35" y="38" width="154" height="156" rx="17" fill="#d7e1e7" stroke="#91a5b0"/><rect x="52" y="56" width="120" height="39" rx="6" fill="#294957"/><text x="112" y="81" text-anchor="middle" fill="#dceee6">ARAYÜZ</text>'+Array.from({length:9},(_,j)=>'<rect x="'+(55+j%3*39)+'" y="'+(106+Math.floor(j/3)*24)+'" width="32" height="18" rx="3" fill="#91a6b2"/>').join('')+'<rect x="221" y="38" width="304" height="156" rx="17" fill="#c7d5dc" stroke="#8199a6"/><rect x="239" y="55" width="268" height="121" rx="9" fill="#397b60"/><rect x="319" y="87" width="83" height="58" rx="7" fill="#21353e"/><path d="M255 78H319V105M402 113H491M278 151H319" stroke="#a7c99c" stroke-width="3" fill="none"/><text x="373" y="29" text-anchor="middle">Panel değerlendirme kartı</text>'+card(35,222,230,80,'Arayüz',label(s.keypad))+card(295,222,230,80,'Değerlendirme',label(s.panel));
 }else if(s.kind==='rule'){
 a=card(25,47,245,90,s.groups[0].name,s.groups[0].rule??'Bilinmiyor')+card(290,47,245,90,s.groups[1].name,s.groups[1].rule??'Bilinmiyor')+'<path d="M147 137V175H280M412 137V175H280V200" stroke="#718b98" stroke-width="2" stroke-dasharray="5 5" fill="none"/>'+card(130,200,300,90,'Grup ve kural','Bağımsız veri alanları');
 }else if(s.kind==='records'){
 a=card(26,55,245,100,'Bütünlük gözlemi',label(s.integrity))+card(289,55,245,100,'Yardım isteği',label(s.help))+'<path d="M149 155V192H280M412 155V192H280V215" stroke="#718b98" stroke-width="2" stroke-dasharray="5 5" fill="none"/>'+card(130,215,300,80,'Olay defteri','Ayrı sınıflar');
 }else if(s.kind==='panel'){
 const light=v=>v===null?'#a0b0b9':v?'#cc8139':'#7c9d8f';
 a='<rect x="92" y="34" width="376" height="194" rx="16" fill="url(#secPanelFace)" stroke="#8299a6"/><rect x="113" y="55" width="334" height="55" rx="7" fill="#294957"/><text x="280" y="88" text-anchor="middle" fill="#e5f1eb" font-weight="700">BÖLGE DURUM KAYDI</text><rect x="120" y="126" width="320" height="38" rx="6" fill="#dce7ec"/><rect x="120" y="177" width="320" height="38" rx="6" fill="#dce7ec"/><circle cx="143" cy="145" r="8" fill="'+light(s.a)+'"/><circle cx="143" cy="196" r="8" fill="'+light(s.b)+'"/><text x="165" y="150">Bölge A: '+label(s.a)+'</text><text x="165" y="201">Bölge B: '+label(s.b)+'</text>'+card(110,248,340,70,'Tekil kimlik','Bu kayıttan belirlenemez');
 }else if(s.kind==='rooms'){
 a='<rect x="31" y="45" width="498" height="203" rx="10" fill="#b8c6ce" stroke="#839ba8"/><rect x="47" y="62" width="228" height="167" fill="#d6ebe0" stroke="#668f7b" stroke-width="2"/><rect x="285" y="62" width="228" height="167" fill="'+(s.rooms[1].group==='Z1'?'#d6ebe0':'#f2e3cc')+'" stroke="#879da9" stroke-width="2"/>';
 s.rooms.forEach((r,j)=>{const x=161+j*238;a+='<text x="'+x+'" y="118" text-anchor="middle" font-weight="700">'+r.name+'</text><text x="'+x+'" y="148" text-anchor="middle">Grup '+r.group+'</text>';});
 a+='<text x="280" y="278" text-anchor="middle" font-weight="700">Grup sayısı: '+s.count+'</text><text x="280" y="308" text-anchor="middle" font-size="12">Temsili mahal planı · güvenlik yerleşimi değildir</text>';
 }else{
 a=card(18,50,168,90,'Alarm',label(s.alarm))+card(196,50,168,90,'Bildirim',label(s.notice))+card(374,50,168,90,'Arıza',label(s.fault))+'<path d="M102 140V175H280M280 140V175M458 140V175H280V202" stroke="#718b98" stroke-width="2" stroke-dasharray="5 5" fill="none"/>'+card(125,202,310,90,'Bağımsız kayıtlar','Birbirinin yerine geçmez');
 }
 return '<svg class="sec-panel-exhibit-svg" viewBox="0 0 560 336" role="img" aria-label="'+model(id).title+'"><defs><linearGradient id="secPanelFace" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c5d4dc"/></linearGradient></defs><rect width="560" height="336" rx="14" fill="#edf2f5"/><g font-family="system-ui,sans-serif" font-size="13" fill="#183344">'+a+'</g></svg>';
}
const api={ids,model,observe,drawing};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-panel-exhibit'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return selected.length===1?selected[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const m=model(id),controls=node('div');controls.className='buttons';let index=0;
  const art=node('div'),table=node('table'),body=node('tbody'),why=node('p');why.setAttribute('role','status');table.append(body);
  const buttons=m.cases.map((title,i)=>{const b=node('button',title);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;index=i;paint()};controls.append(b);return b;});
  function paint(){const s=observe(id,index);art.innerHTML=drawing(id,index);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));body.replaceChildren();for(const [name,value] of s.rows){const tr=node('tr'),th=node('th',name);th.scope='row';tr.append(th,node('td',value));body.append(tr);}why.textContent=s.why;}
  host.append(node('h3',m.title),node('p',m.intro),controls,art,table,why,node('small','Temsili SVG cihaz ve bilgi görselleri, hayali gözlem kayıtları. Gerçek keypad tuş dizisi, alarm ayarı, bağlantı, saha planı, panel işletme veya fotogerçekçi CGI değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
