/* Existing terminal workbenches, read-only conductor trace. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id),host=$('lab-terminal-trace'),A=window.DTSLabTerminalTrace;
 if(!host||!A)return;
 let model=null,key='';
 host.innerHTML='<h3>İletken yolunu takip et</h3><p>İki terminal seç; yalnız eklediğin kabloların oluşturduğu ortak düğümü ve en kısa iletken yolunu gör. Sargı, kaynak ve manyetik kuplaj kablo sayılmaz. Bu, direnç veya canlı gerilim ölçümü değildir.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><label>Başlangıç <select id="lt-from"></select></label><label>Bitiş <select id="lt-to"></select></label><button id="lt-clear" type="button">Vurguyu kaldır</button></div><p id="lt-result" role="status"></p><details><summary>Bağlantı düğümleri ve alternatif kablo yolları</summary><ul id="lt-groups"></ul></details><p class="muted">Turuncu halka ortak düğüm terminallerini, kalın çizgi seçilen en kısa kablo yolunu gösterir. Çizim kesişmesi bağlantı değildir. Alternatif yol bilgisi yalnız topolojiktir; akım dağılımı veya güvenlik onayı değildir.</p>';
 function paint(){
  const board=$('board');
  // A stale or externally changed selection must never reach the graph solver.
  if(model){for(const id of ['lt-from','lt-to']){const s=$(id);if(s.value&&!model.terminals.includes(s.value))s.value='';}}
  const from=$('lt-from').value,to=$('lt-to').value;
  for(const b of board.querySelectorAll('[data-terminal]'))b.style.removeProperty('outline');
  for(const p of board.querySelectorAll('[data-wire-id]'))p.style.removeProperty('stroke-width');
  $('lt-groups').replaceChildren();$('lt-result').textContent='';
  if(!model)return;
  const a=A.analyze(model.terminals,model.wires);
  for(const g of a.groups){
   const li=document.createElement('li');li.textContent=g.members.join(' · ')+(g.wireIds.length?' — '+g.wireIds.join(', '):' — dış iletken yok')+(g.redundant.length?' · alternatif yol içeren kablolar: '+g.redundant.join(', '):'');$('lt-groups').append(li);
  }
  if(!from){$('lt-result').textContent='Başlangıç terminalini seç.';return;}
  const group=a.groupOf(from);if(!group)return;
  const path=to?a.path(from,to):null,ids=new Set(path?.wireIds||[]);
  for(const b of board.querySelectorAll('[data-terminal]'))if(group.members.includes(b.dataset.terminal))b.style.outline='3px solid #ffb347';
  for(const p of board.querySelectorAll('[data-wire-id]'))if(ids.has(p.dataset.wireId))p.style.strokeWidth='7px';
  $('lt-result').textContent='Ortak dış iletken düğümü: '+group.members.join(' · ')+'. '+(!to?'Bitiş terminalini seç.':from===to?'Aynı terminal; kablo yolu gerekmez.':path?'Kablo yolu: '+path.terminals.join(' → ')+' ('+path.wireIds.join(', ')+').':'Doğrudan veya dolaylı dış iletken yolu yok. Sargı içi bağlantı hakkında sonuç çıkarılmaz.');
 }
 for(const id of ['lt-from','lt-to'])$(id).onchange=paint;
 $('lt-clear').onclick=()=>{$('lt-from').value=$('lt-to').value='';paint();};
 window.DTSLabTerminalTraceUI=Object.freeze({update(m){
  const replaced=model!==m;model=m;const next=JSON.stringify(m.terminals);
  if(replaced||next!==key){key=next;for(const id of ['lt-from','lt-to']){const select=$(id);select.replaceChildren();for(const p of ['',...m.terminals]){const o=document.createElement('option');o.value=p;o.textContent=p||'Terminal seç';select.append(o);}select.value='';}}
  paint();
 }});
})();
