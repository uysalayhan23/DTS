/* SEC academy: fictional integration and project records; not a live control system. */
(function(root){'use strict';
const data={
 'SEC-6-01':['Sebep-sonuç: ilişki, komut, gözlem','Matris satırı, komut ve gerçekleşme ayrı kanıtlardır.',['Yalnız ilişki','İlişki ve komut','Üç ayrı kayıt','Yalnız komut','Yalnız gözlem','İlişki ve gözlem','Komut ve gözlem','Kayıt yok']],
 'SEC-6-02':['Pompa ve sprinkler gözlemleri','Akış, pompa çalışma ve arıza kayıtları farklıdır.',['Akış','Çalışma','Arıza','Üç kayıt','Akış ve çalışma','Akış ve arıza','Çalışma ve arıza','Kayıt yok']],
 'SEC-6-03':['HVAC: zaman damgaları','Eksik gözlemden süre hesaplanamaz.',['1000 ve 1500 ms','1000 ve 3000 ms','İkinci damga yok','Aynı zaman damgası','Ters sıralı iki hayali kayıt','Ortak zaman tabanı doğrulanmadı']],
 'SEC-6-04':['Asansör ve tahliye incelemeleri','İki işlevin yetkili incelemesi ayrıdır.',['Asansör kaydı','Tahliye kaydı','İki ayrı kayıt','Kayıt yok']],
 'SEC-7-01':['Ofis örneği: işlev aileleri','İhtiyaç ile bileşen görevini eşleştir.',['Algıla','Değerlendir','Bildir']],
 'SEC-7-02':['İki katlı örnekte olay grupları','Birden fazla mahal aynı gruba ait olabilir.',['A1 ve A2','B1','A1 ve B1']],
 'SEC-7-03':['Envanter: kimlik ve işlev','Kimlik ve görev ayrı denetimlerdir.',['11: giriş, 12: çıkış','11: giriş, 11: çıkış','11: giriş, 12: işlev belirsiz','Kimlik tekrarı ve eksik işlev birlikte','İkinci belgenin kimliği okunamıyor']],
 'SEC-7-04':['Erişim ve tahliye incelemesi','Erişim kararı ve tahliye incelemesi farklı kayıtlardır.',['Erişim kaydı','Tahliye incelemesi','İki ayrı kayıt','Kayıt yok']],
 'SEC-7-05':['Test planı, gözlem, inceleme','Plan ve ölçüm ve inceleme farklı kayıt türleridir.',['Yalnız plan','Plan ve gözlem','Üç kayıt','Gözlem belgesi okunamıyor','İnceleme belgesi okunamıyor']]
};
const ids=Object.freeze(Object.keys(data));
function model(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');const [title,intro,cases]=data[id];return {title,intro,cases:[...cases]};}
const fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:3}),status=v=>v?'Kayıt var':'Kanıt yok';
function evidence(names,flags,why){const count=flags.filter(Boolean).length;return {kind:'evidence',names,flags,count,rows:names.map((n,j)=>[n,status(flags[j])]).concat([['Ayrı kayıt sayısı',String(count)]]),why};}
// Arithmetic on fictional classroom document timestamps only.
function compareStamps(start,end,commonBase){
 if(![start,end].every(v=>v===null||(Number.isSafeInteger(v)&&v>=0))||typeof commonBase!=='boolean')throw new RangeError('Geçersiz eğitim zaman kaydı');
 if(start===null||end===null)return {seconds:null,relation:'Eksik damga'};
 if(!commonBase)return {seconds:null,relation:'Zaman tabanı belirsiz'};
 const seconds=(end-start)/1000;
 return {seconds,relation:seconds<0?'Ters sıra':seconds===0?'Aynı damga':'İleri sıra'};
}
// Validate only two fictional classroom inventory rows, not any real configuration.
function reviewInventory(entries){
 if(!Array.isArray(entries)||entries.length!==2||Array.from(entries).some(e=>!e||!(e.address===null||Number.isSafeInteger(e.address)&&e.address>0)||!['Giriş','Çıkış',null].includes(e.role)))throw new RangeError('Geçersiz eğitim envanteri');
 const missingIdentity=entries.some(e=>e.address===null),duplicate=missingIdentity?null:entries[0].address===entries[1].address,missingRole=entries.some(e=>e.role===null);
 return {duplicate,missingIdentity,missingRole,complete:!missingIdentity&&!missingRole,consistent:duplicate===false&&!missingRole};
}
// Fictional document completeness, never a physical acceptance result.
function reviewDocuments(flags){
 if(!Array.isArray(flags)||flags.length!==3||Array.from(flags).some(v=>v!==true&&v!==false&&v!==null))throw new RangeError('Geçersiz eğitim belgesi');
 const present=flags.filter(v=>v===true).length,absent=flags.filter(v=>v===false).length,unknown=flags.filter(v=>v===null).length;
 return {present,absent,unknown,complete:present===3};
}
function observe(id,i){
 const m=model(id);if(!Number.isInteger(i)||i<0||i>=m.cases.length)throw new RangeError('Geçersiz örnek');
 if(id==='SEC-6-01')return evidence(['Matris ilişkisi','Komut kaydı','Geri bildirim'],[[true,false,false],[true,true,false],[true,true,true],[false,true,false],[false,false,true],[true,false,true],[false,true,true],[false,false,false]][i],'Tanımlı ilişki, komut ve gözlem ayrı kanıtlardır; kayıt varlığı fiziksel uygunluk değildir.');
 if(id==='SEC-6-02')return evidence(['Akış','Pompa çalışma','Arıza'],[[true,false,false],[false,true,false],[false,false,true],[true,true,true],[true,true,false],[true,false,true],[false,true,true],[false,false,false]][i],'Kayıtlar ayrı yorumlanır. Gerçek debi, basınç veya pompa kapasitesi hesaplanmaz.');
 if(id==='SEC-6-03'){
 const start=1000,end=[1500,3000,null,1000,500,1500][i],commonBase=i!==5,{seconds,relation}=compareStamps(start,end,commonBase);
 return {kind:'timeline',start,end,commonBase,seconds,relation,rows:[['Birinci belge damgası',start+' ms'],['İkinci belge damgası',end===null?'Bilinmiyor':end+' ms'],['İşaretli damga farkı',seconds===null?'Hesaplanamaz':fmt(seconds)+' s'],['Ortak zaman tabanı',commonBase?'Varsayıldı':'Doğrulanmadı'],['Kayıt sırası',relation]],why:'Yalnız hayali belge damgalarının matematiksel farkı değerlendirilir. Negatif fark ters kayıt sırasını, sıfır aynı damgayı gösterir; fiziksel olay sırası, gerçek cihaz tepki süresi veya uygunluk sonucu değildir.'};
 }
 if(id==='SEC-6-04')return evidence(['Asansör incelemesi','Tahliye incelemesi'],[i===0||i===2,i===1||i===2],'İki işlevin incelemesi ayrıdır. Kayıt sayısı gerçek tahliye güvenliği kabulü değildir.');
 if(id==='SEC-7-01'){const names=['Algılayıcı','Panel','İhbarcı'],roles=['Algılama','Değerlendirme','Bildirim'];return {kind:'roles',names,roles,selected:i,rows:[['İhtiyaç',roles[i]],['İşlev ailesi',names[i]],['Proje sınırı','Rol eşleştirme']],why:'İşlev seçimi cihaz sayısı, yerleşim, kapsama veya saha tasarımı belirlemez.'};}
 if(id==='SEC-7-02'){const rooms=[['A1','A2'],['B1'],['A1','B1']][i],groups=[...new Set(rooms.map(n=>n[0]))];return {kind:'floors',rooms,groups,rows:[['Mahaller',rooms.join(', ')],['Grup etiketleri',groups.join(', ')],['Ayrı grup sayısı',String(groups.length)]],why:'Olay sayısı ile benzersiz grup sayısı farklı olabilir; gerçek bina zonlaması değildir.'};}
 if(id==='SEC-7-03'){
 const entries=[{address:11,role:'Giriş'},{address:[1,3].includes(i)?11:i===4?null:12,role:[2,3].includes(i)?null:'Çıkış'}],audit=reviewInventory(entries);
 const duplicateText=audit.duplicate===null?'Belirlenemez':audit.duplicate?'Var':'Yok';
 return {kind:'inventory',entries,...audit,rows:[['Satır 1','11 · Giriş'],['Satır 2',(entries[1].address??'Bilinmiyor')+' · '+(entries[1].role??'Bilinmiyor')],['Kimlik tekrarı',duplicateText],['Eksik işlev',audit.missingRole?'Var':'Yok'],['Eksik kimlik',audit.missingIdentity?'Var':'Yok'],['Belge alanı kontrolü',audit.consistent?'Tutarlı':'İnceleme gerekli']],why:'Kimlik ve işlev bağımsız belge kontrolleridir. Okunamayan kimlik benzersiz kabul edilmez. Tutarlı belge alanları fiziksel uyumluluğu veya gerçek sistem kabulünü kanıtlamaz.'};
 }
 if(id==='SEC-7-04')return evidence(['Erişim kararı','Tahliye incelemesi'],[i===0||i===2,i===1||i===2],'Bu kayıtlar farklı işlevlere aittir; gerçek geçiş veya acil çıkış kontrolü üretmez.');
 const flags=[[true,false,false],[true,true,false],[true,true,true],[true,null,false],[true,true,null]][i],names=['Test planı','Gözlem kaydı','İnceleme kaydı'],summary=reviewDocuments(flags);
 const labels=v=>v===null?'Okunamıyor':v?'Kayıt var':'Kayıt yok';
 return {kind:'documents',names,flags,count:summary.present,summary,rows:names.map((n,j)=>[n,labels(flags[j])]).concat([['Mevcut belge türü',String(summary.present)],['Eksik belge türü',String(summary.absent)],['Okunamayan belge türü',String(summary.unknown)],['Belge kapsamı',summary.complete?'Üç belge mevcut':'Eksik veya belirsiz'],['Fiziksel kabul','Bu örnekten çıkarılamaz']]),why:'Hayali belge kapsamı ile fiziksel kabul farklıdır. Okunamayan belge mevcut ya da eksik sayılmaz; üç belgenin bulunması da gerçek uygunluk veya başarı kanıtı değildir.'};
}
const card=(x,y,w,h,title,detail,active=false)=>'<rect x="'+(x+4)+'" y="'+(y+5)+'" width="'+w+'" height="'+h+'" rx="11" fill="#91a5b1" opacity=".3"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="11" fill="url(#secProjectFace)" stroke="'+(active?'#176b58':'#8ca1ae')+'" stroke-width="'+(active?2.5:1)+'"/><text x="'+(x+w/2)+'" y="'+(y+30)+'" text-anchor="middle" font-weight="700">'+title+'</text><text x="'+(x+w/2)+'" y="'+(y+54)+'" text-anchor="middle" font-size="12">'+detail+'</text>';
function drawing(id,i){
 const s=observe(id,i);let a='';
 if(s.kind==='documents'){
 const labels=v=>v===null?'Okunamıyor':v?'Kayıt var':'Kayıt yok';
 s.names.forEach((n,j)=>{a+=card(18+j*178,50,168,83,n,labels(s.flags[j]),s.flags[j]===true);});a+=card(110,191,340,92,'Belge kapsamı',s.count+' / 3 · Okunamayan: '+s.summary.unknown);
 }else if(s.kind==='evidence'){
 const w=s.names.length===3?168:250,gap=s.names.length===3?10:24;
 a='<text x="280" y="25" text-anchor="middle" font-weight="700">Bağımsız kayıtlar</text>';
 s.names.forEach((n,j)=>{a+=card(18+j*(w+gap),50,w,83,n,status(s.flags[j]),s.flags[j]);});a+=card(110,191,340,92,'Belgelenen kayıt türü',s.count+' / '+s.names.length);
 }else if(s.kind==='timeline'){
 const x=ms=>50+470*ms/4000;
 a='<text x="280" y="24" text-anchor="middle" font-weight="700">Hayali zaman damgaları</text><path d="M50 186H520" stroke="#718b98" stroke-width="2"/>';
 for(const ms of [0,1000,2000,3000,4000])a+='<path d="M'+x(ms)+' 178V194" stroke="#718b98"/><text x="'+x(ms)+'" y="211" text-anchor="middle">'+ms+'</text>';
 a+='<text x="280" y="230" text-anchor="middle">Zaman (ms)</text><circle cx="'+x(s.start)+'" cy="186" r="7" fill="#0369a1"/><path d="M'+x(s.start)+' 178V90" stroke="#0369a1" stroke-dasharray="4 4"/><text x="'+x(s.start)+'" y="79" text-anchor="middle">Komut</text>';
 if(s.end!==null&&s.commonBase)a+='<circle data-project-end="1" cx="'+x(s.end)+'" cy="186" r="7" fill="#b45309"/><path d="M'+x(s.end)+' 178V124" stroke="#b45309" stroke-dasharray="4 4"/><text x="'+x(s.end)+'" y="113" text-anchor="middle">Gözlem</text><path d="M'+x(s.start)+' 150H'+x(s.end)+'" stroke="#176b58" stroke-width="3"/>';
 else a+='<text x="350" y="108" text-anchor="middle">'+(s.end===null?'İkinci damga yok':'Zaman tabanı belirsiz')+'</text>';
 a+=card(105,247,350,70,'İşaretli damga farkı',s.seconds===null?'Hesaplanamaz':fmt(s.seconds)+' s · '+s.relation);
 }else if(s.kind==='roles'){
 s.names.forEach((n,j)=>{a+=card(18+j*178,55,168,90,n,s.roles[j],s.selected===j);});a+=card(115,198,330,85,'Seçilen ihtiyaç',s.roles[s.selected],true);
 }else if(s.kind==='floors'){
 const room=(n,x,y)=>card(x,y,148,74,n,s.rooms.includes(n)?'Kayıt var':'Bu listede yok',s.rooms.includes(n));
 a='<rect x="32" y="36" width="496" height="115" rx="12" fill="#dce8e2" stroke="#90aa9c"/><rect x="32" y="165" width="496" height="115" rx="12" fill="#e8e3d8" stroke="#b6a58b"/><text x="55" y="62" font-weight="700">A grubu</text><text x="55" y="191" font-weight="700">B grubu</text>'+room('A1',177,57)+room('A2',350,57)+room('B1',177,186)+'<text x="280" y="315" text-anchor="middle">Benzersiz grup sayısı: '+s.groups.length+'</text>';
 }else{
 a=card(25,48,245,85,'Kimlik '+s.entries[0].address,s.entries[0].role)+card(290,48,245,85,'Kimlik '+(s.entries[1].address??'Bilinmiyor'),s.entries[1].role??'Bilinmiyor')+card(25,189,245,85,'Kimlik denetimi',s.duplicate===null?'Belirlenemez':s.duplicate?'Tekrar var':'Tekrar yok',s.duplicate===false)+card(290,189,245,85,'İşlev denetimi',s.missingRole?'Eksik':'Dolu',!s.missingRole);
 }
 return '<svg class="sec-project-svg" viewBox="0 0 560 336" role="img" aria-label="'+model(id).title+'"><defs><linearGradient id="secProjectFace" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c5d4dc"/></linearGradient></defs><rect width="560" height="336" rx="14" fill="#edf2f5"/><g font-family="system-ui,sans-serif" font-size="13" fill="#183344">'+a+'</g></svg>';
}
const api={ids,model,observe,drawing,compareStamps,reviewInventory,reviewDocuments};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-project-exhibit'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){
 const selected=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');
 return selected.length===1?selected[0].textContent.split(' · ')[0]:null;
 }
 function sync(){
 const id=selectedId();
 if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
 const m=model(id),controls=node('div');controls.className='buttons';let index=0;
 const art=node('div'),table=node('table'),body=node('tbody'),why=node('p');why.setAttribute('role','status');table.append(node('caption','Hayali eğitim kayıtları'),body);
 const buttons=m.cases.map((title,i)=>{const b=node('button',title);b.type='button';b.onclick=()=>{if(generation!==revision||selectedId()!==id)return;index=i;paint()};controls.append(b);return b;});
 function paint(){const s=observe(id,index);art.innerHTML=drawing(id,index);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));body.replaceChildren();for(const [name,value] of s.rows){const tr=node('tr'),th=node('th',name);th.scope='row';tr.append(th,node('td',value));body.append(tr);}why.textContent=s.why;}
 host.append(node('h3',m.title),node('p',m.intro),controls,art,table,why,node('small','Etkileşimli kavramsal SVG ve hayali kayıtlar. Gerçek cihaz, fiziksel sistem, proje yerleşimi, güvenlik senaryosu, saha kabulü veya fotogerçekçi CGI değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
