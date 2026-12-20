/* Independent virtual voltage probes in the existing two-tab terminal bench. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id),host=$('lab-wiring-meter'),M=window.DTSLabWiringMeter;
 if(!host||!M)return;
 let model=null,key='';
 const fmt=v=>Number.isFinite(v)?v.toLocaleString('tr-TR',{maximumFractionDigits:3}):'—';
 host.innerHTML='<h2>5 · Sanal AC voltmetre</h2><p>İki bağımsız prob seç. Ölçülen değer ideal modelde kırmızı eksi siyah fazörüdür. Prob seçimi devreye kablo eklemez. Motor referansı L1−L2; transformatör referansı L−N.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><label>Kırmızı (+) <select id="wm-red"></select></label><label>Siyah (−) <select id="wm-black"></select></label><button id="wm-swap" type="button">Probları değiştir</button><button id="wm-clear" type="button">Probları kaldır</button></div><dl><dt>AC etkin değer</dt><dd id="wm-rms">— V RMS</dd><dt>Sinüsoidal tepe değer (hesap)</dt><dd id="wm-peak">— V</dd><dt>Referansa göre faz açısı</dt><dd id="wm-angle">—</dd></dl><p id="wm-status" role="status" aria-live="polite"></p><p class="warning">Yalnız sanal, ideal yüksek empedanslı voltmetre. Gerçek enerji izolasyonu, direnç, izolasyon direnci veya güvenli saha ölçümü anlamına gelmez.</p>';
 function paint(){
  if(!model)return;
  const red=$('wm-red').value,black=$('wm-black').value,r=M.measure(model,red,black);
  window.DTSLabWiringTasksUI?.probesChanged(red,black);
  $('wm-rms').textContent=fmt(r.rms)+' V RMS';$('wm-peak').textContent=fmt(r.peak)+' V';$('wm-angle').textContent=r.angleDeg===null?'Tanımsız':fmt(r.angleDeg)+'°';
  const messages={probe:'İki prob terminalini seç.',off:'Sanal enerji kapalı; canlı ölçüm yok.','invalid-circuit':'Devre geçerli değil; canlı ölçüm yok.',isolated:'İzole primer ve sekonder arasında ortak referans tanımlı değil.',floating:'Seçilen terminalin potansiyeli tanımsız.',measured:'Canlı sanal RMS ölçümü. Prob yönü terslenirse büyüklük korunur, faz 180° değişir.'};
  $('wm-status').textContent=r.reason==='zero-voltage'?(r.sameNet?'Aynı dış iletken düğümü; ideal gerilim farkı sıfır.':'Farklı düğümlerde eş potansiyel: örneğin seri zıt sekonder. Sıfır volt doğrudan kablo bağlantısı kanıtı değildir.'):(messages[r.reason]||'Ölçüm yok.');
  for(const b of $('terminals').querySelectorAll('[data-terminal]')){
   const p=b.dataset.terminal;
   b.style.boxShadow=p===red&&p===black?'0 0 0 3px #dc2626, 0 0 0 6px #111827':p===red?'0 0 0 4px #dc2626':p===black?'0 0 0 4px #111827':'';
  }
 }
 for(const id of ['wm-red','wm-black'])$(id).onchange=paint;
 $('wm-swap').onclick=()=>{const a=$('wm-red'),b=$('wm-black'),v=a.value;a.value=b.value;b.value=v;paint();};
 $('wm-clear').onclick=()=>{$('wm-red').value=$('wm-black').value='';paint();};
 window.DTSLabWiringMeterUI=Object.freeze({update(m){
  const replaced=model!==m;model=m;const next=JSON.stringify(m.terminals);
  if(replaced||next!==key){key=next;for(const id of ['wm-red','wm-black']){const select=$(id);select.replaceChildren();for(const p of ['',...m.terminals]){const o=document.createElement('option');o.value=p;o.textContent=p||'Prob seç';select.append(o);}select.value='';}}
  paint();
 }});
})();
