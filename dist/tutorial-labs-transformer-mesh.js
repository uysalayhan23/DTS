/* Optional live 3D schematic within the existing magnetics laboratory. */
(function(){
 'use strict';
 const host=document.getElementById('v14-transformer'),G=window.DTSLabTransformerMesh,R=window.DTSLabMeshRender;
 if(!host||!G||!R)return;
 const panel=document.createElement('details');panel.style.marginTop='12px';
 panel.innerHTML='<summary>3B transformatör · nüve ve sargıları incele</summary><p>Manyetik nüve ile iki ayrı sargı grubunu döndür ve görsel olarak ayır. Bu, tek fazlı açık sekonder deneyinin temsili geometrisidir. Gerçek sökme işlemi değildir.</p><div class="mg-actions"><label>Kamera <input id="tm-yaw" type="range" min="-180" max="180" value="25"></label><label>Yukarıdan bakış <input id="tm-pitch" type="range" min="5" max="65" value="20"></label><label>Sargıları ayır <input id="tm-explode" type="range" min="0" max="100" value="0"></label><label>Görünüm <select id="tm-projection"><option value="perspective">Perspektif</option><option value="orthographic">Paralel izdüşüm</option></select></label><button id="tm-reset" type="button">Görünümü sıfırla</button></div><svg id="tm-view" viewBox="0 0 640 420" role="img" aria-label="Üç boyutlu lamine nüve, iki sargı ve akı yolu" style="display:block;width:100%;max-height:550px;background:#edf3f6;background:radial-gradient(ellipse at 45% 30%,#f9fcfd,#c5d4dc);border:1px solid #a9bec9;border-radius:8px"></svg><p>Koyu bakır: primer · açık bakır: sekonder · açık krem: bobin yalıtımı · gri-mavi: nüve. Akı oku bir şematik üst katmandır; gerçek 3B alan dağılımı değildir.</p><p id="tm-status" role="status"></p><p class="muted">Geometri ölçeksizdir; lamel ve sarım sayıları temsilidir. Ayırma simülasyonun manyetik yolunu değiştirmez. Histerezis, ısınma, kaçak akı ve fiziksel yalıtım doğrulaması yapılmaz.</p>';
 host.append(panel);
 const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',fmt=x=>x.toLocaleString('tr-TR',{maximumFractionDigits:3});
 let state=G.flux(null,null,null,false),geometryKey='',layout=null;const guide=window.DTSLabMeshGuide?.mount(panel,$('tm-view'),'transformer',paint);
 const node=(tag,attrs)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
 function paint(){
  if(!panel.open)return;
  const yaw=Number($('tm-yaw').value),pitch=Number($('tm-pitch').value),explode=Number($('tm-explode').value)/100,svg=$('tm-view'),mode=$('tm-projection').value,key=[yaw,pitch,explode,mode].join('/');
  if(key!==geometryKey){
   geometryKey=key;const faces=R.project(G.mesh(explode,true),yaw,pitch,mode),pts=faces.flatMap(f=>f.points),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
   const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),scale=Math.min(580/(maxX-minX),350/(maxY-minY)),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
   const screen=([x,y])=>[320+(x-cx)*scale,205+(y-cy)*scale],group=node('g',{}),overlay=node('g',{'data-flux-overlay':'true','pointer-events':'none'});
   for(const f of faces){const n=node('polygon',{points:f.points.map(p=>screen(p).join(',')).join(' '),fill:f.color,stroke:f.color,'stroke-width':.35,'data-part':f.part});group.append(n);}
   svg.replaceChildren(group,overlay);layout={screen,overlay};guide?.apply();
  }
  const g=layout.overlay;g.replaceChildren();
  const path=(state.direction?(()=>{const p=[[-1.35,1.3,0],[1.35,1.3,0],[1.35,-1.3,0],[-1.35,-1.3,0],[-1.35,1.3,0]],camera=R.camera(yaw,pitch,mode);return (state.direction<0?p.reverse():p).map(camera.point).map(layout.screen);})():[]),color=state.saturated?'#b45309':'#087f8c';
  if(path.length&&state.strength>0){
   g.append(node('polyline',{points:path.map(p=>p.join(',')).join(' '),fill:'none',stroke:'white','stroke-width':7,opacity:.85}),
    node('polyline',{points:path.map(p=>p.join(',')).join(' '),fill:'none',stroke:color,'stroke-width':4,'stroke-dasharray':'7 4',opacity:.45+.55*state.strength}));
   for(let i=0;i<4;i++){const a=path[i],b=path[i+1],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(len<12)continue;const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,ux=dx/len,uy=dy/len;g.append(node('polygon',{points:[[x+7*ux,y+7*uy],[x-7*ux-5*uy,y-7*uy+5*ux],[x-7*ux+5*uy,y-7*uy-5*ux]].map(p=>p.join(',')).join(' '),fill:color,stroke:'white','stroke-width':1}));}
  }
  $('tm-status').textContent=!state.active?'Sanal enerji kapalı · canlı akı yok.':'B: '+fmt(state.b)+' T · Φ: '+fmt(state.flux*1000)+' mWb · i: '+fmt(state.current)+' A · '+(state.saturated?'Anlık doyum bölgesi':state.direction===0?'Akı sıfır geçişi':'Doyum dirseği dışında');
 }
 for(const id of ['tm-yaw','tm-pitch','tm-explode'])$(id).addEventListener('input',paint);
 $('tm-reset').onclick=()=>{$('tm-yaw').value='25';$('tm-pitch').value='20';$('tm-explode').value='0';$('tm-projection').value='perspective';guide?.reset();paint();};
 $('tm-projection').onchange=paint;panel.addEventListener('toggle',paint);
 window.DTSLabTransformerMeshUI=Object.freeze({update(c,r,s,on){state=G.flux(c,r,s,on);paint();}});
})();
