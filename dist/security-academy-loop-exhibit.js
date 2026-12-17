/* SEC Academy: addressable fire-system information, identity and role exhibits.
 * No real protocol, protection timing, terminal mapping or site topology simulation.
 */
(function(root){'use strict';
const ids=Object.freeze(['SEC-4-01','SEC-4-02','SEC-4-06','SEC-4-12','SEC-4-14','SEC-4-15']);
const lessons={
 'SEC-4-01':{title:'Çevrim arayüzü ve cihaz kayıtları',intro:'Loop, uyumlu cihazlarla panel arasında bilgi taşınmasını sağlayan çevrim arayüzüdür. Şema, topoloji inceleme kaydı ile haberleşme gözleminin farklı kanıtlar olduğunu gösterir.',cases:[
 {title:'İnceleme ve haberleşme kaydı mevcut',a:true,b:true,c:true},
 {title:'Çevrim incelemesi var, haberleşme gözlemi yok',a:true,b:null,c:null},
 {title:'Çevrim incelemesi belirsiz, cihaz kaydı mevcut',a:null,b:true,c:null}
 ]},
 'SEC-4-02':{title:'Adres, mahal ve bölge bilgisi',intro:'Adres bir cihazın mantıksal kimliğidir. Mahal etiketi insanın okuduğu konum adıdır. Bölge etiketi ise olayları gruplamaya yarar. Aynı grup iki farklı kimlik içerebilir.',cases:[
 {title:'İki kimlik, aynı grup',entries:[{address:11,room:'Örnek A',zone:'Z1'},{address:12,room:'Örnek B',zone:'Z1'}]},
 {title:'İki kimlik, farklı grup',entries:[{address:11,room:'Örnek A',zone:'Z1'},{address:12,room:'Örnek B',zone:'Z2'}]},
 {title:'Mahal etiketi değişti',entries:[{address:11,room:'Örnek C',zone:'Z1'},{address:12,room:'Örnek B',zone:'Z1'}]}
 ]},
 'SEC-4-06':{title:'SCI: ayırma işlevi ve bağımsız gözlem',intro:'Kısa devre izolatörü, uyumlu bir sistemde arızalı kesimin elektriksel etkisini sınırlamak için kullanılır. Burada yalnız hayali inceleme kayıtları karşılaştırılır; gerçek arıza yolu veya cihaz erişimi hesaplanmaz.',cases:[
 {title:'Ayırma inceleme kaydı mevcut',a:true,b:null,c:null},
 {title:'Ayırma ve ayrı erişim gözlemi mevcut',a:true,b:true,c:null},
 {title:'Ayırma bilgisi okunamıyor',a:null,b:true,c:null}
 ]},
 'SEC-4-12':{title:'Bölge arayüzü: grup bilgisini aktar',intro:'SZM ve DZM burada bölge izleme işlevi için kullanılan kavramsal adlardır. Bölge arayüzü, grup bilgisini üst sisteme aktarabilir; her algılayıcıya ayrı adres vermiş olmaz.',cases:[
 {title:'A bölgesi kaydı var',a:true,b:false},
 {title:'B bölgesi kaydı var',a:false,b:true},
 {title:'İki bölge kaydı var',a:true,b:true},
 {title:'A okunamıyor, B kaydı var',a:null,b:true},
 {title:'A kaydı yok, B okunamıyor',a:false,b:null},
 {title:'İki gözlem de okunamıyor',a:null,b:null}
 ]},
 'SEC-4-14':{title:'Çevrim kartı, uzak gösterge ve enerji kaynağı',intro:'Sistemde haberleşme, durum gösterimi ve enerji sağlama ayrı görevlerdir. Burada repeater, uzak durum gösterge birimi anlamında kullanılır; gerçek ürün işlevi üretici belgesine bağlıdır.',cases:[
 {title:'Çevrim kartı',role:0},
 {title:'Uzak gösterge (repeater)',role:1},
 {title:'Güç kaynağı (PSU)',role:2}
 ]},
 'SEC-4-15':{title:'Beklenen ve gözlenen cihaz kimlikleri',intro:'Cihaz envanteri ile gözlenen kimlik listesini karşılaştır. Eksik kimlik ile tekrarlanan kimlik ayrı denetimlerdir; bu liste gerçek haberleşme protokolü veya yangın durumu değildir.',cases:[
 {title:'İki beklenen kimlik mevcut',seen:[11,12]},
 {title:'Yinelenen kimlik ve eksik kimlik',seen:[11,11]},
 {title:'Bir kimlik eksik',seen:[11]},
 {title:'Gözlem listesi okunamıyor',seen:null}
 ]}
};
for(const id of ids){Object.freeze(lessons[id].cases);Object.freeze(lessons[id]);}Object.freeze(lessons);
const state=v=>v===null?'Bilinmiyor':v?'Kayıt var':'Kayıt yok';
const tone=v=>v===null?'#64748b':v?'#176b58':'#526778';
function model(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return JSON.parse(JSON.stringify(lessons[id]));}
// Count bounds for synthetic, independent three-state observations.
function groupBounds(records){
 if(!Array.isArray(records)||records.length!==2||[0,1].some(i=>![true,false,null].includes(records[i])))throw new RangeError('İki geçerli eğitim gözlemi gerekir');
 const min=records.filter(v=>v===true).length,unknown=records.filter(v=>v===null).length;
 return {min,max:min+unknown,unknown,exact:unknown===0?min:null};
}
function boundsText(b){return b.min===b.max?String(b.min):b.min+'–'+b.max;}
function observe(id,index){
 const m=model(id);if(!Number.isInteger(index)||index<0||index>=m.cases.length)throw new RangeError('Geçersiz örnek');
 const c=m.cases[index];
 if(id==='SEC-4-01')return {kind:'loop',records:[c.a,c.b,c.c],rows:[['Çevrim incelemesi',state(c.a)],['Haberleşme gözlemi',state(c.b)],['Ayrı sistem incelemesi',state(c.c)]],why:'Haberleşme kaydı ile fiziksel çevrim incelemesi birbirinin yerine kullanılamaz. Bir tek kayıt tüm sistemin kabulü değildir.'};
 if(id==='SEC-4-02'){const entries=c.entries,groups=[...new Set(entries.map(e=>e.zone))];return {kind:'identity',entries,groups,rows:entries.map(e=>['Kimlik '+e.address,e.room+' · '+e.zone]).concat([['Ayrı grup sayısı',String(groups.length)]]),why:'Mahal adı, adres ve grup ayrı veri alanlarıdır. Etiketin değişmesi bu örnekte kimliği değiştirmez.'};}
 if(id==='SEC-4-06')return {kind:'isolation',records:[c.a,c.b,c.c],rows:[['Ayırma işlevi incelemesi',state(c.a)],['Ayrı erişim gözlemi',state(c.b)],['Bütün sistemin kabulü','Belirlenemez']],why:'Ayırma kaydı tek başına diğer cihazların erişimini veya güvenli çalışmasını doğrulamaz. Ayırma süresi, arıza akımı ve gerçek topoloji bu modelin kapsamı dışındadır.'};
 if(id==='SEC-4-12'){const bounds=groupBounds([c.a,c.b]),count=bounds.exact;return {kind:'zone',a:c.a,b:c.b,count,bounds,rows:[['Bölge A',state(c.a)],['Bölge B',state(c.b)],['Etkin grup sayısı',count===null?'Kesin sayı bilinmiyor':String(count)],['Olası grup sayısı (alt–üst)',boundsText(bounds)],['Okunamayan gözlem sayısı',String(bounds.unknown)]],why:'Bölge kaydı tekil algılayıcı kimliği değildir. Alt sınır yalnız olumlu kayıtları, üst sınır olumlu ve okunamayan kayıtları sayar. Bu aralık yalnız hayali iki gözlem içindir; gerçek sistem durumu veya kabulü değildir.'};}
 if(id==='SEC-4-14'){const names=['Çevrim arayüzü','Uzak gösterge','Enerji kaynağı'],roles=['Bilgi taşıma','Durum gösterme','Enerji sağlama'];return {kind:'roles',role:c.role,rows:[['Seçilen bileşen',names[c.role]],['Temel görev',roles[c.role]],['Gerçek cihaz kapasitesi','Bu deneyde ölçülmez']],why:'Her bileşenin görevi farklıdır. Gösterge ekranı enerji kaynağı, enerji kaynağı da tek başına haberleşme arayüzü değildir.'};}
 const seen=c.seen,expected=[11,12],duplicate=seen===null?null:[...new Set(seen.filter((n,i)=>seen.indexOf(n)!==i))],missing=seen===null?null:expected.filter(n=>!seen.includes(n));
 return {kind:'inventory',expected,seen,duplicate,missing,rows:[['Beklenen',expected.join(', ')],['Gözlenen',seen===null?'Bilinmiyor':seen.join(', ')],['Yinelenen',duplicate===null?'Bilinmiyor':duplicate.join(', ')||'Yok'],['Eksik',missing===null?'Bilinmiyor':missing.join(', ')||'Yok']],why:'Yinelenen ve eksik kimlik aynı anda bulunabilir. Gözlem listesi yoksa eksik veya tekrar yok denilemez; hiçbir sonuç tek başına yangın alarmı değildir.'};
}
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function box(x,y,w,h,title,detail,accent='#426b7c'){
 return '<g><rect x="'+(x+4)+'" y="'+(y+5)+'" width="'+w+'" height="'+h+'" rx="12" fill="#8499a5" opacity=".35"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="url(#secLoopFace)" stroke="#8ca1ae"/><rect x="'+(x+9)+'" y="'+(y+12)+'" width="'+(w-18)+'" height="5" rx="2" fill="'+accent+'"/><text x="'+(x+w/2)+'" y="'+(y+39)+'" text-anchor="middle" font-weight="700">'+esc(title)+'</text><text x="'+(x+w/2)+'" y="'+(y+61)+'" text-anchor="middle" font-size="12" fill="'+accent+'">'+esc(detail)+'</text></g>';
}
function drawing(id,index){
 const s=observe(id,index);let a='';
 if(s.kind==='loop'||s.kind==='isolation'){
  const titles=s.kind==='loop'?['Çevrim incelemesi','Haberleşme','Sistem incelemesi']:['Ayırma incelemesi','Erişim gözlemi','Sistem kabulü'];
  a='<text x="280" y="25" text-anchor="middle" font-weight="700">Bağımsız inceleme kayıtları</text>'+
  box(18,54,168,88,titles[0],state(s.records[0]),tone(s.records[0]))+box(196,54,168,88,titles[1],state(s.records[1]),tone(s.records[1]))+box(374,54,168,88,titles[2],s.kind==='isolation'?'Belirlenemez':state(s.records[2]),tone(s.records[2]))+
  '<g stroke="#718b98" stroke-width="2" stroke-dasharray="5 5" fill="none"><path d="M102 142V175H280V195M280 142V195M458 142V175H280"/></g>'+box(168,195,224,85,'Değerlendirme','Kayıtlar ayrı yorumlanır')+
  '<text x="280" y="316" text-anchor="middle" font-size="12">Bilgi ilişkisi · fiziksel bağlantı veya arıza yolu değildir</text>';
 }else if(s.kind==='identity'){
  a='<text x="280" y="25" text-anchor="middle" font-weight="700">Kimlik ve grup kartları</text>';
  s.entries.forEach((e,i)=>{const x=30+i*265;a+=box(x,48,235,85,'Kimlik '+e.address,e.room)+'<path d="M'+(x+117)+' 133V165" stroke="#78909d" stroke-width="2"/>'+box(x,165,235,85,'Grup '+e.zone,'Mahal etiketinden ayrı',e.zone==='Z1'?'#176b58':'#88622f');});
  a+='<text x="280" y="308" text-anchor="middle">Benzersiz grup sayısı: '+s.groups.length+'</text>';
 }else if(s.kind==='zone'){
  a=box(18,45,234,85,'Bölge A',state(s.a),tone(s.a))+box(308,45,234,85,'Bölge B',state(s.b),tone(s.b))+
  '<path d="M135 130V160H280V187M425 130V160H280" stroke="#78909d" stroke-width="2" fill="none" stroke-dasharray="5 4"/>'+box(145,187,270,86,'Bölgesel bilgi arayüzü',s.count===null?'Olası grup sayısı: '+boundsText(s.bounds):'Etkin grup: '+s.count)+
  '<text x="280" y="314" text-anchor="middle" font-size="12">Grup kayıtları · tekil cihaz adresi değildir</text>';
 }else if(s.kind==='roles'){
  const names=['Çevrim kartı','Uzak gösterge','PSU'],details=['Bilgi taşıma','Durum gösterme','Enerji sağlama'];
  a='<text x="280" y="25" text-anchor="middle" font-weight="700">Farklı bileşen, farklı görev</text>';
  names.forEach((name,i)=>{const x=18+i*178;a+=box(x,65,168,90,name,details[i],s.role===i?'#176b58':'#64748b');if(s.role===i)a+='<rect x="'+(x-3)+'" y="62" width="174" height="96" rx="15" stroke="#176b58" stroke-width="3" fill="none"/>';});
  a+=box(110,206,340,84,'Seçilen görev',details[s.role],'#176b58');
 }else{
  a='<text x="280" y="25" text-anchor="middle" font-weight="700">Hayali envanter karşılaştırması</text>'+box(18,50,254,84,'Beklenen kimlikler',s.expected.join(', '))+box(288,50,254,84,'Gözlenen kimlikler',s.seen===null?'Bilinmiyor':s.seen.join(', '))+
  '<path d="M145 134V161H280M415 134V161H280V181" stroke="#78909d" stroke-width="2" fill="none"/>'+
  box(18,181,254,85,'Yinelenen',s.duplicate===null?'Bilinmiyor':s.duplicate.join(', ')||'Yok',s.duplicate?.length?'#9a5b18':'#526778')+box(288,181,254,85,'Eksik',s.missing===null?'Bilinmiyor':s.missing.join(', ')||'Yok',s.missing?.length?'#9a5b18':'#526778')+
  '<text x="280" y="311" text-anchor="middle" font-size="12">İki bağımsız denetim · protokol emülasyonu değildir</text>';
 }
 return '<svg class="sec-loop-svg" viewBox="0 0 560 336" role="img" aria-label="'+esc(model(id).title)+'"><defs><linearGradient id="secLoopFace" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dce7eb"/></linearGradient></defs><rect width="560" height="336" rx="14" fill="#edf2f5"/><g font-family="system-ui,sans-serif" font-size="13" fill="#183344">'+a+'</g></svg>';
}
const api={ids,model,observe,drawing,groupBounds};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-loop-exhibit'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id;
  const m=model(id),controls=node('div');controls.className='buttons';let index=0;
  const art=node('div'),table=node('table'),body=node('tbody'),why=node('p');why.setAttribute('role','status');table.append(body);
  const buttons=m.cases.map((c,i)=>{const b=node('button',c.title);b.type='button';b.onclick=()=>{if(!valid())return;index=i;paint()};controls.append(b);return b;});
  function paint(){const s=observe(id,index);art.innerHTML=drawing(id,index);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));body.replaceChildren();for(const [name,value] of s.rows){const tr=node('tr'),th=node('th',name);th.scope='row';tr.append(th,node('td',value));body.append(tr);}why.textContent=s.why;}
  host.append(node('h3',m.title),node('p',m.intro),controls,art,table,why,node('small','Etkileşimli kavramsal bilgi şeması ve hayali kayıtlar. Cihaz kesiti, fotogerçekçi CGI, gerçek elektriksel topoloji, bağlantı, koruma ayarı veya saha kabulü değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
