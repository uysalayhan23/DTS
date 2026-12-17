/* Existing parallel transformer page: independent read-only load study. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id),host=$('tr-load-study'),S=window.DTSLabLoadStudy;
 if(!host||!S)return;
 const fmt=x=>Number.isFinite(x)?x.toLocaleString('tr-TR',{maximumFractionDigits:3}):'—';
 let config=null,key='',result=null;
 host.innerHTML='<h2>Yük arttıkça gerilim ve verim nasıl değişir?</h2><p>Boşta çalışmadan toplam nominal güce kadar mevcut paralel devreyi incele. Nominal kVA sabit empedans ayarıdır; gerçek kVA bara gerilimiyle değişir. Ana deneyin bağlantıları ve enerjisi değişmez.</p><p>Demir kaybı, devre çözümünü değiştirmeyen ayrı bir sabit aktif kayıp varsayımıdır; mıknatıslanma akımı, doyum, sıcaklık ve gerçek cihaz verimi modellenmez.</p><div class="actions"><label>Trafo A demir kaybı varsayımı (W)<input id="tls-core-a" type="number" min="0" max="1000000" value="300" step="10"></label><label>Trafo B demir kaybı varsayımı (W)<input id="tls-core-b" type="number" min="0" max="1000000" value="300" step="10"></label><button id="tls-run" type="button">Yük eğrilerini hesapla</button></div><p id="tls-status" role="status"></p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px"><div><h3>Bara gerilimi (V RMS)</h3><svg id="tls-voltage" viewBox="0 0 440 230" role="img" aria-label="Yüke göre bara gerilimi" style="width:100%;height:auto"></svg></div><div><h3>Kayıplar (W)</h3><svg id="tls-loss" viewBox="0 0 440 230" role="img" aria-label="Bakır ve varsayılan demir kayıpları" style="width:100%;height:auto"></svg><p>Mavi: bakır · kesik kahverengi: demir varsayımı</p></div><div><h3>Tahmini verim (%)</h3><svg id="tls-eff" viewBox="0 0 440 230" role="img" aria-label="Sabit demir kaybı varsayımı ile verim" style="width:100%;height:auto"></svg></div></div><h3>Seçili yükte hesaplanan değerler</h3><div id="tls-metrics" class="metrics"></div><p>Regülasyon = (Uboşta − Uyüklü) / Uyüklü × 100. Negatif sonuç gerilim yükselmesi demektir. Verim tahmini = Pyük / (Pyük + Pbakır + varsayılan Pdemir). Bu eğriler fiziksel çalışma izni değildir.</p>';
 const svg=(g,t,a,label)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',t);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));if(label!==undefined)n.textContent=label;g.append(n);};
 function chart(id,lines,limit){
  const g=$(id);g.replaceChildren();if(!result)return;
  const max=limit||Math.max(1,...result.points.flatMap(p=>lines.map(l=>p[l[0]]??0)))*1.08;
  const X=x=>55+365*x/result.max,Y=y=>188-155*y/max;
  for(let i=0;i<=4;i++){const y=max*i/4;svg(g,'line',{x1:55,x2:420,y1:Y(y),y2:Y(y),stroke:'#d3dfe6'});svg(g,'text',{x:49,y:Y(y)+4,'text-anchor':'end','font-size':11,fill:'currentColor'},fmt(y));svg(g,'text',{x:X(result.max*i/4),y:206,'text-anchor':'middle','font-size':11,fill:'currentColor'},fmt(result.max*i/4));}
  for(const [k,color,dash] of lines){
   let segment=[];const flush=()=>{if(segment.length>1)svg(g,'polyline',{points:segment.join(' '),fill:'none',stroke:color,'stroke-width':2.4,'stroke-dasharray':dash||'none'});else if(segment.length===1){const [cx,cy]=segment[0].split(',');svg(g,'circle',{cx,cy,r:3,fill:color});}segment=[];};
   for(const p of result.points){if(!Number.isFinite(p[k])){flush();continue;}segment.push(X(p.kva)+','+Y(p[k]));}flush();
  }
  for(const p of result.points.filter(p=>!p.eligible))svg(g,'circle',{cx:X(p.kva),cy:188,r:3,fill:'#b45309'});
  svg(g,'text',{x:420,y:224,'text-anchor':'end','font-size':11,fill:'currentColor'},'Nominal yük kVA');
 }
 function paint(){
  for(const id of ['tls-voltage','tls-loss','tls-eff','tls-metrics'])$(id).replaceChildren();
  $('tls-run').disabled=!config;if(!result)return;
  chart('tls-voltage',[['bus','#2563eb']]);chart('tls-loss',[['copper','#2563eb'],['core','#b45309','6 4']]);chart('tls-eff',[['efficiency','#0f766e']],100);
  const p=result.selected;
  for(const [label,v,unit] of [['Boşta bara',result.baseVoltage,'V'],['Yüklü bara',p.bus,'V'],['Gerilim regülasyonu',p.regulation,'%'],['Gerçek yük görünür gücü',p.actualKva,'kVA'],['Yük aktif gücü',p.loadP,'W'],['Yük reaktif gücü',p.loadQ,'var'],['Trafo A anma akımı oranı',100*p.utilizationA,'%'],['Trafo B anma akımı oranı',100*p.utilizationB,'%'],['Toplam bakır kaybı',p.copper,'W'],['Varsayılan toplam demir kaybı',p.core,'W'],['Tahmini giriş aktif gücü',p.input,'W'],['Tahmini verim',p.efficiency,'%']]){
   const box=document.createElement('div'),small=document.createElement('small'),strong=document.createElement('strong');box.className='metric';small.textContent=label;strong.textContent=v===null?'Tanımsız':fmt(v)+' '+unit;box.append(small,strong);$('tls-metrics').append(box);
  }
  $('tls-status').textContent=(p.eligible?'Seçili nokta ideal sanal eşitlik kapısından geçti.':'Seçili nokta sanal kapı dışında; yalnız varsayımsal çözüm.')+' Turuncu eksen işaretleri kapı dışı örnekleri gösterir.';
 }
 $('tls-run').onclick=()=>{try{const a=$('tls-core-a').value.trim(),b=$('tls-core-b').value.trim();if(!a||!b)throw Error('İki demir kaybı varsayımını gir.');result=S.run(config.a,config.b,config.load,Number(a),Number(b));paint();}catch(e){result=null;paint();$('tls-status').textContent=e.message;}};
 for(const id of ['tls-core-a','tls-core-b'])$(id).addEventListener('input',()=>{result=null;paint();$('tls-status').textContent='Kayıp varsayımı değişti; yeniden hesapla.';});
 window.DTSLabLoadStudyUI=Object.freeze({update(a,b,load,r){const k=r?JSON.stringify([a,b,load]):'';if(k===key)return;key=k;config=r?{a:{...a},b:{...b},load:{...load}}:null;result=null;paint();$('tls-status').textContent=config?'Ana ayarlar alındı; eğrileri hesapla.':'Geçerli ana ayar bekleniyor.';}});
 paint();
})();
