/* SEC PIR learning exhibit: normalized differential AC response, not calibrated detection. */
(function(root){'use strict';
const id='SEC-2-03',duration=12;
const modes=Object.freeze(['Değişen ışınım örneği','Sabit ışınım örneği','Okunamayan PIR kanalı']);
function observe(mode,t,second=false){
 if(!Number.isInteger(mode)||mode<0||mode>=modes.length||typeof t!=='number'||!Number.isFinite(t)||t<0||t>duration||typeof second!=='boolean')throw new RangeError('Geçersiz PIR eğitim verisi');
 const omega=2*Math.PI/6,changing=mode===0,valid=mode!==2;
 // Ideal independent illumination difference and its normalized rate of change.
 const a=changing?.5+.25*Math.sin(omega*t):.5;
 const b=changing?.5-.25*Math.sin(omega*t):.5;
 const difference=a-b,ac=changing?.5*Math.cos(omega*t):0;
 return {t,valid,a:valid?a:null,b:valid?b:null,difference:valid?difference:null,signal:valid?ac:null,second,changing};
}
const fmt=v=>v===null?'Bilinmiyor':v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
function drawing(mode,t,second=false){
 const s=observe(mode,t,second);
 // Same sampled normalized A/B values drive appearance and readout, not calibrated irradiance.
 const glow=v=>v===null?'#758692':'#dba366';
 const ray=(key,value,d)=>'<path data-pir-ray="'+key+'" opacity="'+value.toFixed(4)+'" d="'+d+'"/>';
 const rays=s.valid?'<g stroke="#a96324" fill="none" stroke-width="4" stroke-dasharray="7 6" class="sec-pir-rays">'+ray('A',s.a,'M105 125L224 155L335 178')+ray('B',s.b,'M105 182L224 193L335 200')+'</g>':'';
 const evidence=s.valid?(s.changing?'Bağıl ışınım · A/B':'Eşit ışınım ≠ ışınım yok'):'Işınım gözlemi bilinmiyor';
 return '<svg viewBox="0 0 560 352" class="sec-pir-svg" data-pir-evidence="'+(s.valid?'valid':'unknown')+'" role="img" aria-label="PIR pasif kızılötesi algılayıcı temsili kesiti"><defs><linearGradient id="secPirShell" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#8799a8"/></linearGradient><linearGradient id="secPirLens" x2="0" y2="1"><stop stop-color="#f4f6f7" stop-opacity=".95"/><stop offset="1" stop-color="#a6bdcc" stop-opacity=".65"/></linearGradient><linearGradient id="secPirPcb" x2="0" y2="1"><stop stop-color="#4d8c71"/><stop offset="1" stop-color="#214e3e"/></linearGradient></defs>'+
 '<rect width="560" height="352" rx="14" fill="#edf2f5"/><ellipse cx="365" cy="282" rx="157" ry="20" fill="#334155" opacity=".14"/>'+
 '<rect x="266" y="53" width="230" height="238" rx="37" fill="#7c8f9e"/><rect x="252" y="43" width="230" height="238" rx="37" fill="url(#secPirShell)" stroke="#8195a2" stroke-width="2"/><rect x="272" y="65" width="189" height="194" rx="18" fill="url(#secPirPcb)" stroke="#acc6b6"/>'+
 '<g fill="none" stroke="#b1c99a" stroke-width="2"><path d="M345 189H399V112H440"/><path d="M345 208H400V235H440"/><path d="M310 230H352V246"/></g><rect x="397" y="95" width="43" height="36" rx="4" fill="#1f3139" stroke="#91a7ad"/><rect x="397" y="214" width="43" height="27" rx="4" fill="#1f3139" stroke="#91a7ad"/>'+
 '<rect x="309" y="156" width="53" height="66" rx="8" fill="#c5b08c" stroke="#e4d1ac" stroke-width="2"/><rect x="320" y="166" width="31" height="46" rx="4" fill="#263746"/><rect data-pir-a="1" x="324" y="172" width="23" height="12" rx="2" fill="'+glow(s.a)+'"/><rect x="324" y="172" width="23" height="12" rx="2" fill="#fbd38d" opacity="'+(s.valid?s.a.toFixed(4):'0')+'"/><rect data-pir-b="1" x="324" y="194" width="23" height="12" rx="2" fill="'+glow(s.b)+'"/><rect x="324" y="194" width="23" height="12" rx="2" fill="#fbd38d" opacity="'+(s.valid?s.b.toFixed(4):'0')+'"/>'+
 '<path d="M210 88Q168 173 210 251L253 233V106Z" fill="url(#secPirLens)" stroke="#839bad" stroke-width="2"/><g fill="none" stroke="#8ca4b4" stroke-width="2"><path d="M203 107L248 123M193 132L248 142M187 158L248 161M188 184L248 180M195 211L248 199M205 235L248 219"/></g>'+
 '<rect x="25" y="101" width="80" height="105" rx="20" fill="#bdcbd3"/><circle cx="65" cy="130" r="15" fill="#c69064"/><path d="M45 188V160Q65 145 85 160V188" fill="#6a8191"/>'+rays+
 '<g font-family="system-ui,sans-serif" font-size="12" font-weight="700"><rect x="14" y="260" width="224" height="28" rx="6" fill="'+(s.valid?'#fff3dc':'#fce7e7')+'" stroke="'+(s.valid?'#c28a46':'#b85e62')+'"/><text x="126" y="278" text-anchor="middle" fill="#183344">'+evidence+'</text></g>'+
 '<g font-family="system-ui,sans-serif" font-size="13" font-weight="650" fill="#183344"><text x="15" y="25">1 · Çevreden gelen IR</text><path d="M65 95V35H15" stroke="#466575" fill="none"/><text x="178" y="321">2 · Fresnel optiği</text><path d="M215 246V304" stroke="#466575"/><text x="545" y="24" text-anchor="end">3 · Piroelektrik eleman çifti</text><path d="M336 158V34H545" stroke="#466575" fill="none"/><text x="545" y="321" text-anchor="end">4 · Sinyal işleme devresi</text><path d="M420 240V304H545" stroke="#466575" fill="none"/><text x="372" y="181">A</text><text x="372" y="205">B</text></g></svg>';
}
function graph(mode,t,second=false){
 const s=observe(mode,t,second),x=v=>48+490*v/duration,y=v=>105-67*v;
 const path=key=>Array.from({length:121},(_,i)=>(i?'L':'M')+x(i/10).toFixed(2)+' '+y(observe(mode,i/10,second)[key]).toFixed(2)).join(' ');
 return '<svg viewBox="0 0 560 228" class="sec-pir-svg" role="img" aria-label="Normalleştirilmiş PIR eğitim sinyalleri"><rect width="560" height="228" rx="10" fill="#fff"/><g font-family="system-ui,sans-serif" font-size="12" fill="#334155"><text x="10" y="16">Bağıl değer (birimsiz)</text><path d="M48 35V176H538 M48 105H538" stroke="#aab9c3" fill="none"/><text x="36" y="42" text-anchor="end">+1</text><text x="36" y="109" text-anchor="end">0</text><text x="36" y="176" text-anchor="end">−1</text>'+
 [0,3,6,9,12].map(v=>'<text x="'+x(v)+'" y="194" text-anchor="middle">'+v+'</text>').join('')+
 (s.valid?'<path data-pir-diff="1" d="'+path('difference')+'" fill="none" stroke="#0369a1" stroke-width="3"/><path data-pir-signal="1" d="'+path('signal')+'" fill="none" stroke="#b45309" stroke-width="3"/><circle cx="'+x(t)+'" cy="'+y(s.signal)+'" r="4" fill="#b45309"/>':'<text x="293" y="87" text-anchor="middle" fill="#b91c1c">PIR kanalı okunamıyor — eğri yok</text>')+
 '<path d="M'+x(t)+' 35V176" stroke="#475569" stroke-dasharray="4 4"/><text x="293" y="215" text-anchor="middle">Sanal zaman (s)</text></g></svg>';
}
// Interpret mathematical quantities, not real detector sensitivity or security performance.
function explainQuantity(key){
 const entries={
  difference:{title:'Eleman farkı',formula:'A − B',explanation:'İki ideal, birimsiz eleman değerinin farkıdır. Bu değer gerçek ölçüm gerilimi değildir.'},
  signal:{title:'Normalize değişim',formula:'Normalize edilmiş d(A − B)/dt',explanation:'Yapay modelde farkın zamana göre değişimini temsil eder; gerçek cihazın frekans cevabı veya alarm çıkışı değildir.'},
  second:{title:'Bağımsız kayıt',formula:'Ayrı gözlem',explanation:'İkinci kayıt PIR ölçümünün yerine geçmez ve modelde alarm birleştirme işlemi yoktur.'}
 };
 if(!Object.prototype.hasOwnProperty.call(entries,key))throw new RangeError('Geçersiz eğitim büyüklüğü');
 return {...entries[key]};
}
function observationRow(mode,t,second=false){
 const s=observe(mode,t,second);
 return {valid:s.valid,rows:[['A',s.a],['B',s.b],['A − B',s.difference],['Normalize değişim',s.signal]],independent:s.second};
}
const api={id,modes,duration,observe,drawing,graph,explainQuantity,observationRow};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-pir-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let active=null,revision=0,run=0,frame=null,playing=false,mode=0,t=0,second=false,last=0,rendered=0,refresh=null;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function stop(){++run;if(frame!==null)root.cancelAnimationFrame(frame);frame=null;playing=false;last=0;rendered=0;}
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const selected=selectedId()===id;
  if(active===selected)return;active=selected;stop();const generation=++revision;refresh=null;host.replaceChildren();host.hidden=!active;if(!active)return;
  const valid=()=>generation===revision&&selectedId()===id&&!d.hidden;
  mode=0;t=0;second=false;
  const label=node('label','Işınım örneği '),select=node('select');select.setAttribute('aria-label','Işınım örneği');modes.forEach((name,i)=>{const o=node('option',name);o.value=String(i);select.append(o)});label.append(select);
  const timeLabel=node('label','Sanal zaman '),slider=node('input');slider.type='range';slider.min='0';slider.max=String(duration);slider.step='0.1';slider.value='0';slider.setAttribute('aria-label','Sanal zaman, saniye');timeLabel.append(slider);
  const other=node('input');other.type='checkbox';const otherLabel=node('label',' Ayrı ikinci algılama kaydı etkin');otherLabel.prepend(other);
  const controls=node('div');controls.className='buttons';const play=node('button','Başlat'),reset=node('button','Başa dön');play.type=reset.type='button';controls.append(play,reset);
  const pic=node('div'),chart=node('div'),read=node('p'),reason=node('p');read.setAttribute('role','status');
  const quantities=node('div');quantities.className='buttons';
  const quantityRead=node('p');quantityRead.setAttribute('role','status');
  const keys=['difference','signal','second'];let selectedQuantity='difference';
  const quantityButtons=keys.map(key=>{const b=node('button',explainQuantity(key).title);b.type='button';b.onclick=()=>{if(!valid())return;selectedQuantity=key;paintQuantity();};quantities.append(b);return b;});
  function paintQuantity(){const q=explainQuantity(selectedQuantity);quantityButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(keys[i]===selectedQuantity)));quantityRead.textContent=q.formula+' · '+q.explanation;}
  const observations=node('table'),caption=node('caption','Anlık ideal eğitim değerleri'),head=node('thead'),hr=node('tr'),body=node('tbody');
  for(const title of ['Büyüklük','Bağıl değer (birimsiz)']){const th=node('th',title);th.scope='col';hr.append(th);}head.append(hr);observations.append(caption,head,body);
  function paintObservations(){
   const v=observationRow(mode,t,second);body.replaceChildren();
   for(const [label,value] of v.rows){const tr=node('tr'),th=node('th',label);th.scope='row';tr.append(th,node('td',fmt(value)));body.append(tr);}
  }
  function paint(){
   const s=observe(mode,t,second);pic.innerHTML=drawing(mode,t,second);chart.innerHTML=graph(mode,t,second);slider.value=String(t);
   read.textContent='t = '+fmt(t)+' s · A: '+fmt(s.a)+' · B: '+fmt(s.b)+' · A−B: '+fmt(s.difference)+' · Değişim sinyali: '+fmt(s.signal)+' · İkinci kayıt: '+(second?'etkin':'pasif');
   reason.textContent=!s.valid?'PIR gözlemi geçersizdir; ikinci kayıt tek başına PIR verisini doğrulamaz.':s.changing?'Bu yapay değişen ışınım örneğinde iki elemanın farkı değişiyor; türev benzeri AC sinyali değişime tepki veriyor.':'Sabit ışınım örneğinde A ve B eşit ve sıfırdan farklıdır; A−B ve normalize değişim sinyali sıfırdır. Bu, gerçek ortamda hareket olmadığına dair güvenlik kanıtı değildir.';
   paintObservations();paintQuantity();
   play.textContent=playing?'Duraklat':'Başlat';play.setAttribute('aria-pressed',String(playing));
  }
  function tick(now,token){if(token!==run||!playing)return;frame=null;if(!valid()){stop();return;}if(last)t=Math.min(duration,t+Math.max(0,Math.min(.1,(now-last)/1000)));last=now;if(t>=duration){stop();paint();return;}if(now-rendered>=100){paint();rendered=now;}frame=root.requestAnimationFrame(now=>tick(now,token));}
  play.onclick=()=>{if(!valid())return;if(playing){stop();paint();return;}if(t>=duration)t=0;playing=true;const token=++run;paint();frame=root.requestAnimationFrame(now=>tick(now,token));};
  reset.onclick=()=>{if(!valid())return;stop();t=0;paint();};select.onchange=()=>{if(!valid())return;stop();mode=Number(select.value);t=0;paint();};slider.oninput=()=>{if(!valid())return;stop();t=Number(slider.value);paint();};other.onchange=()=>{if(!valid())return;second=other.checked;paint();};
  host.append(node('h3','PIR dedektörünün içine bakalım'),node('p','PIR kendi IR ışığını göndermez. Çevreden gelen ışınımı Fresnel optiği sensör elemanlarına yönlendirir. Piroelektrik algılayıcı, ışınımla oluşan ısıl değişimlere duyarlıdır.'),label,timeLabel,controls,otherLabel,pic,node('p','Fresnel yüzeyi farklı görüş bölgelerinden ışınımı yönlendiren optiği, A ve B ise iki duyarlı elemanı temsil eder. Çizgi yalnız gelen ışınımın temsili yoludur; iki çizginin belirginliği aynı anlık A/B eğitim değerine bağlıdır.'),chart,node('p','Mavi: iki ideal eleman arasındaki fark. Turuncu: normalize edilmiş değişim sinyali. Gerçek gerilim, frekans veya algılama mesafesi değildir.'),read,reason,observations,node('h4','Büyüklükleri birbirinden ayır'),quantities,quantityRead,node('small','Bu deney yapay sinüs ve türev benzeri eğitim değerleri kullanır. Gerçek görüş geometrisi, hedef hareketi, algılama eşiği, üretici algoritması veya güvenlik performansı modellenmez. İkinci kanal bağımsız bir olay kaydıdır; alarm birleştirme mantığı yoktur. Görsel perspektifli SVG, fotogerçekçi CGI değildir.'));
  refresh=()=>{if(generation===revision&&selectedId()===id)paint();};paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});d.addEventListener('visibilitychange',()=>{if(d.hidden){stop();if(refresh)refresh();}});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
