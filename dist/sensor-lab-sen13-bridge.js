(function(root){
'use strict';
// SEN-only UI. Never replaces the project store, native solver or editor handlers.
const id='sen11c-lab-card', dialogId='sen11c-center';
const projects=[['SEN03-PNP-hazir','Hazır PNP devresi'],['SEN03-PNP-kablola','PNP kablolama'],['SEN10-V20-ready','Hazır V20'],['SEN10-V20-signal','Sinyal hattı kopuk'],['SEN10-V20-reference','Tek referans kopuk · Onarım deneyi'],['SEN10-V20-measure','AO ölçüm hattı kopuk'],['SEN11-V20-return-open','İki dönüş hattı kopuk'],['SEN11-V20-ao-reversed','Ters ampermetre · Onarım deneyi']];
function setup(doc=root.document){
 const card=doc.getElementById(id);if(!card||doc.getElementById(dialogId))return false;
 const d=doc.createElement('dialog');d.id=dialogId;d.setAttribute('aria-labelledby','sen11c-title');
 d.innerHTML='<header><h2 id="sen11c-title">Sensörler Laboratuvarı</h2><button id="sen11c-close" type="button" aria-label="Laboratuvarı kapat">Kapat</button></header><p>Çevrimdışı deneyleri açın veya bir örnek proje indirip DTS\'nin kendi dosya seçicisiyle açın. Bu işlem mevcut projeyi otomatik değiştirmez.</p><div class="sen11c-actions"><a href="sensor-lab-hub-sen12c.html">20 kartlı eğitim merkezi</a><a id="sen13-student" href="sensor-lab-student-sen12c.html">Öğrenci sınav merkezi · 34 vaka</a><a href="sensor-lab-sen11b.html">SEN referans ve işaretli ölçüm deneyi</a><button type="button" id="sen11c-native-open">Native DTS · Proje Aç</button></div><h3>Native proje dosyaları</h3><ul></ul><p class="sen11c-review">SEN13-R2: tek referans kopukluğu ve ters ampermetre yerel native adayda onarıldı. Tam depo, Windows/Edge ve fiziksel/bağımsız kabul henüz açık. SEN-11B ayrı eğitim koruma ve ölçüm katmanıdır; gerçek saha güvenlik işlevi değildir.</p>';
 for(const [name,label] of projects){const li=doc.createElement('li'),a=doc.createElement('a');a.href='sen11-projects/'+name+'.odsdevre';a.download=name+'.odsdevre';a.textContent=label;li.appendChild(a);d.querySelector('ul').appendChild(li)}
 doc.body.appendChild(d);
 card.addEventListener('click',e=>{if(!root.DTSStudio||root.DTSStudio.safety.visible||!root.DTSStudio.isHome){e.preventDefault();return}if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;if(typeof d.showModal!=='function')return;e.preventDefault();if(!d.open)d.showModal()});
 d.querySelector('#sen11c-close').addEventListener('click',()=>d.close());
 d.querySelector('#sen11c-native-open').addEventListener('click',()=>{const open=doc.getElementById('dashboardOpen');if(!open||open.disabled||!root.DTSStudio?.isHome||root.DTSStudio.safety.visible)return;d.close();open.click()});
 return true;
}
if(typeof module==='object'&&module.exports)module.exports={setup,projects};else setup();
})(typeof window==='undefined'?globalThis:window);
