/* SEC Academy optical chamber: a qualitative teaching cutaway, not a calibrated detector. */
(function(root){'use strict';
const ids=['SEC-3-02','SEC-4-03'];
const conditions=[
 {title:'Temiz hava',source:true,particles:false,valid:true,signal:'Az saçılmış ışık',note:'Kızılötesi LED ışık üretir. Işık engelleyici labirent, doğrudan ışığın alıcıya ulaşmasını sınırlar. Temiz havadaki düşük saçılma bu ideal örneğin başlangıç gözlemidir.'},
 {title:'Saçıcı parçacıklar',source:true,particles:true,valid:true,signal:'Daha fazla saçılmış ışık',note:'Parçacıklar ışığı farklı yönlere saçar. Saçılan ışığın bir bölümü fotodiyoda ulaşır. Fotodiyot ışığa bağlı elektriksel sinyal üretir; elektronik devre bunu değerlendirir. Bu gözlem tek başına yangın alarmı kararı değildir.'},
 {title:'Işık kaynağı çalışmıyor',source:false,particles:true,valid:false,signal:'Geçersiz optik gözlem',note:'LED ışık üretmediğinde düşük fotodiyot sinyali temiz havayı kanıtlamaz. Önce ölçüm koşulunun geçerliliği sorgulanmalıdır. Bu örnek gerçek panel arıza protokolünü modellemez.'}
];
function observe(index){if(!Number.isInteger(index)||index<0||index>=conditions.length)throw new RangeError('Geçersiz optik deney koşulu');return {...conditions[index]};}
function compare(first,second){
 const a=observe(first),b=observe(second);
 if(!a.valid||!b.valid)return {valid:false,change:null,summary:'Karşılaştırılamaz: en az bir optik gözlem geçersiz.'};
 const change=Number(b.particles)-Number(a.particles);
 return {valid:true,change,summary:change>0?'Temsili saçılma arttı.':change<0?'Temsili saçılma azaldı.':'Temsili saçılma aynı kaldı.'};
}
// The optical observation is qualitative. An unpowered source cannot establish clear air.
function evidence(index){
 const s=observe(index);
 return {source:s.source?'Işık üretiyor':'Işık üretmiyor',receiver:s.valid?s.signal:'Bilinmiyor',valid:s.valid,scattering:s.valid?(s.particles?'increased':'low'):'unknown'};
}
function drawing(index,paused=false){
 const s=observe(index),e=evidence(index),beam=s.source?'<path d="M188 184 L368 184" stroke="url(#secOptBeam)" stroke-width="24" opacity=".65"/><path d="M188 184 H368" stroke="#ffbf6e" stroke-width="3" stroke-dasharray="9 7" class="sec-opt-ray" marker-end="url(#secOptArrow)"/>':'';
 const points=[[239,184],[272,197],[309,184],[343,210],[292,230],[255,223],[326,184],[354,158],[216,207],[280,155]];
 const smoke=s.particles?points.map(([x,y],i)=>'<g class="sec-opt-particle" style="'+([0,2,6].includes(i)?'animation:none;':'')+'animation-delay:'+i*.23+'s"><circle cx="'+x+'" cy="'+y+'" r="'+(3+i%3)+'" fill="#e0e7ed" opacity=".82"/><circle cx="'+(x-1)+'" cy="'+(y-1)+'" r="1" fill="white"/></g>').join(''):'';
 const scatter=s.source&&s.particles?'<g class="sec-opt-rays" stroke="#ffbf6e" stroke-width="2.6" fill="none" stroke-dasharray="6 5" marker-end="url(#secOptArrow)"><path class="sec-opt-ray" data-opt-scatter="1" d="M239 184 L280 275"/><path class="sec-opt-ray" data-opt-scatter="1" d="M309 184 L280 275"/><path class="sec-opt-ray" data-opt-scatter="1" d="M326 184 L280 275"/><path d="M239 184 L220 252" opacity=".55"/><path d="M309 184 L337 134" opacity=".55"/></g>':'';
 return '<svg class="sec-opt-svg'+(paused?' sec-opt-paused':'')+'" viewBox="0 0 560 462" role="img" aria-labelledby="secOptTitle secOptDesc" xmlns="http://www.w3.org/2000/svg">'+
 '<title id="secOptTitle">Optik duman dedektörü temsili üç boyutlu kesiti</title><desc id="secOptDesc">LED yatay ışık gönderir, fotodiyot farklı yönde yerleştirilmiştir. '+s.signal+'.</desc>'+
 '<defs><linearGradient id="secOptShell" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dce3e8"/><stop offset="1" stop-color="#8293a0"/></linearGradient><radialGradient id="secOptCavity"><stop stop-color="#263b47"/><stop offset="1" stop-color="#0d1820"/></radialGradient><linearGradient id="secOptPcb" x2="0" y2="1"><stop stop-color="#437a65"/><stop offset="1" stop-color="#153d31"/></linearGradient><linearGradient id="secOptMetal" x2="0" y2="1"><stop stop-color="#f1f5f9"/><stop offset=".5" stop-color="#64748b"/><stop offset="1" stop-color="#cbd5e1"/></linearGradient><linearGradient id="secOptBeam"><stop stop-color="#fbbf24" stop-opacity=".5"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/></linearGradient><marker id="secOptArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#ffbf6e"/></marker></defs>'+
 '<rect width="560" height="462" rx="16" fill="#edf2f5"/><ellipse cx="280" cy="344" rx="205" ry="28" fill="#1e293b" opacity=".13"/>'+
 '<path d="M73 156 Q73 78 280 78 Q487 78 487 156 V288 Q487 365 280 365 Q73 365 73 288Z" fill="url(#secOptShell)" stroke="#708391" stroke-width="2"/><ellipse cx="280" cy="156" rx="207" ry="78" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>'+
 '<path d="M96 156 Q96 99 280 99 Q464 99 464 156 V269 Q464 334 280 334 Q96 334 96 269Z" fill="url(#secOptCavity)" stroke="#425663" stroke-width="3"/>'+
 '<ellipse cx="280" cy="302" rx="170" ry="40" fill="url(#secOptPcb)" stroke="#83b69b" stroke-width="2"/><g fill="none" stroke="#b5c88c" stroke-width="2"><path d="M137 302H215L243 318H359"/><path d="M320 284H391L414 303"/><path d="M280 290V322H312"/></g><rect x="310" y="295" width="49" height="24" rx="4" fill="#17262b" stroke="#a1aeb5"/>'+
 '<g fill="#26343d" stroke="#5e7480" stroke-width="2"><path d="M109 144L147 128V157L165 166L147 174V194L109 185Z"/><path d="M451 144L413 128V157L395 166L413 174V194L451 185Z"/><path d="M109 209L146 220V238L168 249L146 260L109 251Z"/><path d="M451 209L414 220V238L392 249L414 260L451 251Z"/><path d="M210 126L245 116V141L226 149Z"/><path d="M350 126L315 116V141L334 149Z"/></g>'+
 '<g><rect x="146" y="164" width="42" height="40" rx="7" fill="#364650" stroke="#84939b"/><path d="M177 170Q198 184 177 198Z" fill="'+(s.source?'#fbbf24':'#79858e')+'" stroke="#abb8c2"/><path d="M154 204V225M170 204V225" stroke="url(#secOptMetal)" stroke-width="4"/></g>'+
 '<g><rect x="259" y="268" width="42" height="29" rx="5" fill="#273744" stroke="#91a4ad"/><rect data-opt-receiver="'+e.scattering+'" x="267" y="269" width="26" height="9" rx="3" fill="'+(!e.valid?'#9ca3af':s.particles?'#ffc87a':'#576b7b')+'" stroke="#d5e0e5"/>'+(!e.valid?'<text x="280" y="261" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">?</text>':'')+'<path d="M269 297V310M289 297V310" stroke="#b7c4cc" stroke-width="3"/></g>'+
 beam+smoke+scatter+
 '<g font-family="system-ui,sans-serif" font-size="13" fill="#183344" font-weight="650" stroke-linejoin="round"><path d="M165 166L116 64H20" stroke="#436777" fill="none"/><text x="20" y="53">1 · IR LED</text><path d="M416 148L446 65H540" stroke="#436777" fill="none"/><text x="540" y="54" text-anchor="end">2 · Işık labirenti</text><path d="M280 118V34" stroke="#436777"/><text x="280" y="23" text-anchor="middle">3 · Optik algılama odası</text><path d="M280 282L220 382H20" stroke="#436777" fill="none"/><text x="20" y="400">4 · Fotodiyot</text><path d="M334 315L409 382H540" stroke="#436777" fill="none"/><text x="540" y="400" text-anchor="end">5 · Elektronik devre</text></g>'+
 '<rect x="20" y="419" width="520" height="27" rx="7" fill="#dce7ed"/><text x="280" y="437" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="650" fill="#183344">'+s.signal+'</text></svg>';
}
const glossary=[
 ['1 · Kızılötesi LED','Elektrik enerjisini görünmeyen kızılötesi ışığa dönüştürür. Sarı çizgiler ışık yolunu görünür kılmak için eklenmiştir; gerçek IR rengi değildir.'],
 ['2 · Işık labirenti','Dış ortam ışığını ve vericiden doğrudan alıcıya giden ışığı sınırlayan temsili optik yapı. Gerçek geometri ürüne göre değişir.'],
 ['3 · Optik oda','Havadaki parçacıklarla ışığın etkileştiği bölge. Açık renkli noktalar parçacıkları temsil eder; miktarları gerçek duman yoğunluğu ölçümü değildir.'],
 ['4 · Fotodiyot','Üzerine gelen ışığa bağlı elektriksel sinyal üreten yarı iletken. LED ile fotodiyot farklı görevler yürütür.'],
 ['5 · Elektronik devre','Optik sinyali değerlendirir. Gerçek alarm kararı üreticiye özgü eşik, filtreleme ve diğer koşullara bağlıdır. Bu model alarm üretmez.']
];
const api={observe,drawing,ids,compare,evidence};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-optical-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0,index=0,paused=false;
 const node=(tag,text)=>{const e=d.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(current===id)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  index=0;paused=false;const valid=()=>generation===revision&&selectedId()===id;
  const controls=node('div');controls.className='buttons';
  const art=node('div');art.className='sec-opt-art';
  const summary=node('p');summary.setAttribute('role','status');const evidenceTable=node('table'),evidenceBody=node('tbody');evidenceTable.append(evidenceBody);const pause=node('button','Animasyonu duraklat');pause.type='button';pause.setAttribute('aria-pressed','false');
  const buttons=conditions.map((c,i)=>{const b=node('button',c.title);b.type='button';b.addEventListener('click',()=>{if(!valid())return;index=i;paint()});controls.append(b);return b;});
  function paint(){const s=observe(index);art.innerHTML=drawing(index,paused);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));summary.textContent=s.signal+' · '+s.note;const e=evidence(index);evidenceBody.replaceChildren();for(const [label,value] of [['IR LED',e.source],['Fotodiyot gözlemi',e.receiver],['Gözlem geçerliliği',e.valid?'Geçerli':'Geçersiz']]){const row=node('tr'),th=node('th',label);th.scope='row';row.append(th,node('td',value));evidenceBody.append(row);}pause.textContent=paused?'Animasyonu sürdür':'Animasyonu duraklat';pause.setAttribute('aria-pressed',String(paused));paintComparison();}
  pause.addEventListener('click',()=>{if(!valid())return;paused=!paused;paint()});controls.append(pause);
  let reference=null;
  const referenceControls=node('div');referenceControls.className='buttons';
  const saveReference=node('button','Bu gözlemi referans al'),clearReference=node('button','Referansı temizle');
  saveReference.type=clearReference.type='button';
  const comparison=node('p');comparison.setAttribute('role','status');
  function paintComparison(){
   clearReference.disabled=reference===null;
   comparison.textContent=reference===null?'Önce bir referans gözlem seç.':'Referans: '+observe(reference).title+' · Şimdi: '+observe(index).title+' · '+compare(reference,index).summary;
  }
  saveReference.addEventListener('click',()=>{if(!valid())return;reference=index;paintComparison()});
  clearReference.addEventListener('click',()=>{if(!valid())return;reference=null;paintComparison()});
  referenceControls.append(saveReference,clearReference);
  const terms=node('dl');terms.className='sec-opt-terms';for(const [name,explanation] of glossary)terms.append(node('dt',name),node('dd',explanation));
  const addressNote=id==='SEC-4-03'?'Adresli cihazda bu optik ilkeye cihaz kimliği ve haberleşme eklenir; geçerli optik gözlem ile erişilebilir cihaz kaydı ayrı şeylerdir.':'Konvansiyonel cihazda optik algılama sonucu, uyumlu panelin izlediği bölge üzerinden yorumlanır.';
  host.replaceChildren(node('h3','Cihazın içine bakalım: optik algılama'),node('p','Temiz hava, parçacıklı hava ve çalışmayan ışık kaynağını karşılaştır. Önce ışığın alıcıya hangi durumda ulaşacağını düşün.'),controls,art,summary,evidenceTable,referenceControls,comparison,node('p','Referans karşılaştırması yalnız bu üç temsili eğitim koşulu içindir. Geçersiz gözlem sıfır saçılma sayılmaz; sonuç alarm kararı veya gerçek duman yoğunluğu değildir.'),terms,node('p',addressNote),node('small','Temsili perspektifli SVG kesit. Üretici CAD verisi, fotogerçekçi CGI, gerçek ölçek, ışınım hesabı ve alarm eşiği değildir.'));paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
