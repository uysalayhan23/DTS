/* Shared accessible part inspection for dimensionless teaching meshes. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabMeshGuide=api;
})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 const data={
  motor:{
   stator:['Stator sac paketi','Sabit manyetik yol. İnce saclar girdap akımı kayıplarını azaltmaya yardımcı olur.'],
   winding:['Stator sargıları','Üç fazlı sargılar döner alanı üretir. Gösterilen oluk düzeni temsili.'],
   rotor:['Rotor sac paketi','Döner alanla bağlaşır ve kafes iletkenlerini taşır.'],
   bars:['Kafes çubukları','İndüklenen rotor akımı için iletken yollar oluşturur.'],
   rings:['Kısa devre halkaları','Kafes çubuklarını uçlarda birleştirir.'],
   shaft:['Mil','Mekanik torku yük tarafına aktarır.'],
   bearing:['Rulman bilezikleri','Milin desteklenmesine ve yuvarlanma elemanlarının kılavuzlanmasına hizmet eder.'],
   ball:['Rulman bilyeleri','İç ve dış bilezikler arasında yuvarlanır. Bu şekil gerçek rulman ölçüsü değildir.']
  },
  transformer:{
   core:['Lamine nüve','Manyetik akı yolunu oluşturur; çizimdeki lamel sayısı temsili.'],
   primary:['Primer sargı','Uygulanan gerilim, ortak akının değişim hızını belirler.'],
   secondary:['Sekonder sargı','Ortak değişken akı bu sargıda gerilim indükler. Deney açık sekonderlidir.'],
   insulation:['Bobin yalıtımı','İletken ile nüve arasındaki elektriksel ayrımı temsil eder; yalıtım sınıfı doğrulanmaz.'],
   terminal:['Bağlantı saplamaları','Sargı uçlarının dış bağlantı noktalarını temsil eder.'],
   washer:['Terminal pulları','Bağlantı donanımında sıkma kuvvetinin dağıtılmasına yardımcı olur.'],
   nut:['Terminal somunları','Bağlantı donanımını mekanik olarak sabitler; sıkma torku belirtilmez.']
  }
 };
 function parts(kind){if(!Object.hasOwn(data,kind))throw Error('Geçersiz model');return Object.entries(data[kind]).map(([id,[title,text]])=>({id,title,text}));}
 function appearance(part,selected,isolate){
  if(!selected)return {visible:true,opacity:1,highlight:false};
  return {visible:!isolate||part===selected,opacity:part===selected?1:.16,highlight:part===selected};
 }
 function mount(panel,svg,kind,repaint){
  const rows=parts(kind),box=document.createElement('div'),label=document.createElement('label'),select=document.createElement('select'),mode=document.createElement('select'),info=document.createElement('p');
  label.textContent='İncelenen parça ';const all=document.createElement('option');all.value='';all.textContent='Bütün parçalar';select.append(all);
  for(const p of rows){const o=document.createElement('option');o.value=p.id;o.textContent=p.title;select.append(o);}
  label.append(select);const label2=document.createElement('label');label2.textContent='Görünüm ';
  for(const [value,text] of [['focus','Diğer parçaları soluk göster'],['isolate','Yalnız seçili parçayı göster']]){const o=document.createElement('option');o.value=value;o.textContent=text;mode.append(o);}
  label2.append(mode);box.style.display='flex';box.style.flexWrap='wrap';box.style.gap='12px';box.append(label,label2);
  info.setAttribute('aria-live','polite');svg.before(box);svg.after(info);
  function apply(){
   const p=rows.find(x=>x.id===select.value);info.textContent=p?p.title+' — '+p.text:'Bir parça seç veya modelde görünen yüzeye dokun.';
   for(const n of svg.querySelectorAll('[data-part]')){
    const a=appearance(n.dataset.part,select.value,mode.value==='isolate');
    n.setAttribute('visibility',a.visible?'visible':'hidden');n.setAttribute('opacity',a.opacity);n.setAttribute('stroke-width',a.highlight?'.8':'.35');
   }
  }
  select.onchange=mode.onchange=()=>{apply();repaint();};
  svg.addEventListener('click',e=>{const p=e.target?.dataset?.part;if(rows.some(r=>r.id===p)){select.value=p;apply();}});
  apply();return Object.freeze({apply,reset(){select.value='';mode.value='focus';apply();}});
 }
 return Object.freeze({parts,appearance,mount});
});
