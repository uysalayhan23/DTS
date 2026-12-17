/* Optional interactive 3D mesh within the existing motor cutaway, no physics writes. */
(function(){
 'use strict';
 const host=document.getElementById('v14-motor'),G=window.DTSLabMotorMesh,R=window.DTSLabMeshRender;
 if(!host||!G||!R)return;
 const panel=document.createElement('details');panel.style.marginTop='12px';
 panel.innerHTML='<summary>3B motor kesiti · döndür ve ayır</summary><p>Bu etkileşimli ağ modelinde statorun bir bölümü kaldırılmıştır. Kamerayı döndürerek kafes çubuklarını, kısa devre halkalarını ve mili incele. Ayırma yalnız görsel inceleme içindir; çalışan motorun fiziksel durumu değildir.</p><div class="dm-actions"><label>Kamera <input id="mm-yaw" type="range" min="-180" max="180" value="45"></label><label>Yukarıdan bakış <input id="mm-pitch" type="range" min="5" max="65" value="25"></label><label>Rotoru ayır <input id="mm-explode" type="range" min="0" max="100" value="0"></label><label>Görünüm <select id="mm-projection"><option value="perspective">Perspektif</option><option value="orthographic">Paralel izdüşüm</option></select></label><button id="mm-reset" type="button">Görünümü sıfırla</button></div><svg id="mm-view" viewBox="0 0 640 420" role="img" aria-label="Döndürülebilir 3B stator, rotor kafesi, kısa devre halkaları ve mil" style="display:block;width:100%;max-height:550px;background:#edf3f6;background:radial-gradient(ellipse at 45% 30%,#f9fcfd,#c5d4dc);border:1px solid #a9bec9;border-radius:8px"></svg><p>Gri-mavi: stator ve rotor · bakır: kafes ve sargı temsilleri · açık metal: mil.</p><p id="mm-status" role="status"></p><p class="muted">Ölçeksiz özgün eğitim geometrisi; üretici ölçüsü, gerçek oluk sayısı, ray-tracing veya imalat CAD verisi değildir. Rotor açısı mevcut yavaşlatılmış animasyonla aynıdır.</p>';
 host.append(panel);
 const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
 let last=null,angle=0;const guide=window.DTSLabMeshGuide?.mount(panel,$('mm-view'),'motor',paint);
 function paint(){
  if(!panel.open)return;
  const svg=$('mm-view'),faces=R.project(G.mesh(angle,Number($('mm-explode').value)/100,true),Number($('mm-yaw').value),Number($('mm-pitch').value),$('mm-projection').value);
  const pts=faces.flatMap(f=>f.points),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),scale=Math.min(580/(maxX-minX),350/(maxY-minY)),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
  const frag=document.createDocumentFragment();
  for(const f of faces){const n=document.createElementNS(ns,'polygon');n.setAttribute('points',f.points.map(([x,y])=>[320+(x-cx)*scale,205+(y-cy)*scale].map(v=>v.toFixed(2)).join(',')).join(' '));n.setAttribute('fill',f.color);n.setAttribute('stroke',f.color);n.setAttribute('stroke-width','.45');n.dataset.part=f.part;frag.append(n);}
  svg.replaceChildren(frag);guide?.apply();
  $('mm-status').textContent=last?'Model rotor hızı: '+last.rpm.toLocaleString('tr-TR',{maximumFractionDigits:2})+' dev/dk · '+(last.on?'Sanal enerji açık':'Sanal enerji kapalı'):'Geçerli canlı değer yok; yalnız geometri gösteriliyor.';
 }
 for(const id of ['mm-yaw','mm-pitch','mm-explode'])$(id).addEventListener('input',paint);
 $('mm-reset').onclick=()=>{$('mm-yaw').value='45';$('mm-pitch').value='25';$('mm-explode').value='0';$('mm-projection').value='perspective';guide?.reset();paint();};
 $('mm-projection').onchange=paint;panel.addEventListener('toggle',paint);
 window.DTSLabMotorMeshUI=Object.freeze({update(r,on,angles){last=r?{rpm:r.rpm,on}:null;angle=Number.isFinite(angles?.rotor)?angles.rotor:0;paint();}});
})();
