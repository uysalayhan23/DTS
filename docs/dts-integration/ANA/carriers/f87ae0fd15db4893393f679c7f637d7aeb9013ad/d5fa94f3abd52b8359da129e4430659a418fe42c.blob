/* SEC academy heat lesson: analytic first-order demonstration, not a certified detector. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-3-03','SEC-4-04']),duration=120,tau=5;
const cases=Object.freeze([
 {title:'Yavaş ısınma',ramp:100,valid:true},
 {title:'Hızlı ısınma',ramp:10,valid:true},
 {title:'Sabit ortam sıcaklığı',ramp:0,valid:true},
 {title:'Hızlı ısınma, ısı kanalı okunamıyor',ramp:10,valid:false}
].map(Object.freeze));
function sample(index,t){
 if(!Number.isInteger(index)||index<0||index>=cases.length||typeof t!=='number'||!Number.isFinite(t)||t<0||t>duration)throw new RangeError('Geçersiz eğitim koşulu');
 const c=cases[index],slope=c.ramp?10/c.ramp:0,elapsed=Math.min(t,c.ramp);
 const ambient=20+slope*elapsed;
 let sensor=20+slope*(elapsed+tau*Math.expm1(-elapsed/tau));
 if(t>c.ramp)sensor=ambient+(sensor-ambient)*Math.exp(-(t-c.ramp)/tau);
 const rate=(ambient-sensor)/tau;
 return {t,ambient,sensor:c.valid?sensor:null,rate:c.valid?rate:null,ambientRate:t<c.ramp?slope:0,valid:c.valid};
}
function interval(index,from,to){const a=sample(index,from),b=sample(index,to);if(to<=from)throw new RangeError('Bitiş zamanı başlangıçtan büyük olmalı.');const dt=to-from,ambientDelta=b.ambient-a.ambient,sensorDelta=a.valid?b.sensor-a.sensor:null;return {from,to,dt,ambientDelta,sensorDelta,ambientMeanRate:ambientDelta/dt,sensorMeanRate:sensorDelta===null?null:sensorDelta/dt,lagStart:a.valid?a.ambient-a.sensor:null,lagEnd:b.valid?b.ambient-b.sensor:null};}
function compareConditions(first,second,t){const a=sample(first,t),b=sample(second,t);return {t,first:{...a},second:{...b},ambientDifference:b.ambient-a.ambient,sensorDifference:a.valid&&b.valid?b.sensor-a.sensor:null,rateDifference:a.valid&&b.valid?b.rate-a.rate:null};}
function fmt(n){return n===null?'Bilinmiyor':n.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});}
const x=t=>55+480*t/duration,y=v=>210-(v-20)*16;
function graph(index,t,baseline=null,reference=null){
 const s=sample(index,t);if(baseline!==null)sample(index,baseline);const ref=reference===null?null:sample(reference,t);
 const curve=key=>Array.from({length:121},(_,i)=>(i?'L':'M')+x(i).toFixed(2)+' '+y(sample(index,i)[key]).toFixed(2)).join(' ');
 let grid='';
 for(const v of [20,22,24,26,28,30])grid+='<path d="M55 '+y(v)+'H535" stroke="#dbe4ea"/><text x="44" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>';
 for(const v of [0,20,40,60,80,100,120])grid+='<path d="M'+x(v)+' 50V210" stroke="#edf2f5"/><text x="'+x(v)+'" y="229" text-anchor="middle">'+v+'</text>';
 return '<svg viewBox="0 0 560 267" class="sec-heat-svg" role="img" aria-label="Ortam ve ideal algılayıcı sıcaklığının zamana göre değişimi"><rect width="560" height="267" rx="12" fill="#fff"/><g font-family="system-ui,sans-serif" font-size="12" fill="#334155">'+grid+'<path d="M55 48V210H535" stroke="#64748b" stroke-width="1.5" fill="none"/><text x="18" y="22">°C</text><text x="295" y="251" text-anchor="middle">Sanal zaman (s)</text><path data-heat-ambient="1" d="'+curve('ambient')+'" stroke="#b45309" stroke-width="3" fill="none"/>'+
 (s.valid?'<path data-heat-sensor="1" d="'+curve('sensor')+'" stroke="#0369a1" stroke-width="3" fill="none"/>':'<text x="295" y="35" text-anchor="middle" fill="#b91c1c">Isı kanalı okunamıyor; eğri yok</text>')+
 (ref===null?'':'<path data-heat-reference-ambient="1" d="'+Array.from({length:121},(_,i)=>(i?'L':'M')+x(i).toFixed(2)+' '+y(sample(reference,i).ambient).toFixed(2)).join(' ')+'" stroke="#b45309" stroke-width="2" stroke-dasharray="3 5" fill="none"/>'+(ref.valid?'<path data-heat-reference-sensor="1" d="'+Array.from({length:121},(_,i)=>(i?'L':'M')+x(i).toFixed(2)+' '+y(sample(reference,i).sensor).toFixed(2)).join(' ')+'" stroke="#0369a1" stroke-width="2" stroke-dasharray="3 5" fill="none"/>':''))+(baseline===null?'':'<path data-heat-baseline="1" d="M'+x(baseline)+' 48V210" stroke="#15803d" stroke-width="2" stroke-dasharray="6 3"/>')+'<path d="M'+x(t)+' 48V210" stroke="#475569" stroke-dasharray="4 4"/><circle cx="'+x(t)+'" cy="'+y(s.ambient)+'" r="5" fill="#b45309"/>'+
 (s.valid?'<circle cx="'+x(t)+'" cy="'+y(s.sensor)+'" r="5" fill="#0369a1"/>':'')+'</g></svg>';
}
function drawing(index,t){
 const s=sample(index,t),warm=s.ambient>20,read=s.valid,shade=read?'hsl('+Math.round(205-170*(s.sensor-20)/10)+' 66% 46%)':'#94a3b8';
 const arrows=warm?'<g class="sec-heat-air" fill="none" stroke="#c2410c" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#secHeatArrow)"><path d="M163 62Q150 88 174 116"/><path d="M280 45V114"/><path d="M397 62Q410 88 386 116"/></g>':'';
 return '<svg viewBox="0 0 560 344" class="sec-heat-svg" role="img" aria-label="Temsili ısı algılayıcısı kesiti, '+(read?'algılayıcı sıcaklığı '+fmt(s.sensor)+' derece':'ısı kanalı okunamıyor')+'"><defs><linearGradient id="secHeatShell" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#8b9da9"/></linearGradient><linearGradient id="secHeatBoard" x2="0" y2="1"><stop stop-color="#529476"/><stop offset="1" stop-color="#214c3b"/></linearGradient><marker id="secHeatArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c2410c"/></marker></defs><rect width="560" height="344" rx="14" fill="#edf2f5"/>'+
 '<ellipse cx="280" cy="271" rx="193" ry="27" fill="#334155" opacity=".13"/><path d="M85 150Q85 80 280 80Q475 80 475 150V234Q475 295 280 295Q85 295 85 234Z" fill="url(#secHeatShell)" stroke="#8294a1" stroke-width="2"/><ellipse cx="280" cy="150" rx="195" ry="70" fill="#f8fafc" stroke="#94a3b8"/><path d="M109 150Q109 108 280 108Q451 108 451 150V225Q451 266 280 266Q109 266 109 225Z" fill="#233541" stroke="#526775" stroke-width="2"/><ellipse cx="280" cy="231" rx="153" ry="32" fill="url(#secHeatBoard)" stroke="#9cc4a9"/>'+
 '<g stroke="#8394a0" fill="#d5dfe5" stroke-width="2"><path d="M117 136L155 123L167 139L143 152L117 157Z"/><path d="M443 136L405 123L393 139L417 152L443 157Z"/><path d="M117 182L152 173L166 191L145 207L117 209Z"/><path d="M443 182L408 173L394 191L415 207L443 209Z"/></g>'+
 '<g fill="none" stroke="#c9d5de" stroke-width="3"><path d="M273 165V222L246 238H214"/><path d="M287 165V220L310 238H348"/></g><circle cx="280" cy="148" r="18" fill="'+shade+'" stroke="#e2e8f0" stroke-width="2"/><ellipse cx="275" cy="142" rx="6" ry="4" fill="#fff" opacity=".4"/><rect x="348" y="215" width="45" height="25" rx="4" fill="#14262a" stroke="#b7c9c8"/>'+arrows+
 '<g font-family="system-ui,sans-serif" font-size="14" fill="#183344" font-weight="650"><text x="20" y="25">1 · Çevre havası</text><text x="20" y="43">'+fmt(s.ambient)+' °C</text><path d="M153 144L78 87H20" stroke="#466575" fill="none"/><text x="20" y="80">2 · Hava girişleri</text><path d="M280 129L344 29H540" stroke="#466575" fill="none"/><text x="540" y="20" text-anchor="end">3 · Isıya duyarlı eleman</text><path d="M371 235L439 307H540" stroke="#466575" fill="none"/><text x="540" y="325" text-anchor="end">4 · Değerlendirme devresi</text><text x="20" y="325">'+(read?'Eleman: '+fmt(s.sensor)+' °C':'Isı gözlemi geçersiz')+'</text></g></svg>';
}
function opticalLabel(on){if(typeof on!=='boolean')throw new TypeError('Geçersiz optik gözlem');return on?'Optik gözlem etkin':'Optik gözlem pasif';}
const api={ids,cases,duration,tau,sample,interval,compareConditions,graph,drawing,opticalLabel};
if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-heat-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0,run=0,frame=null,last=0,index=0,t=0,optical=false,playing=false,renderedAt=0,refresh=null;
 const node=(tag,txt)=>{const n=d.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
 function stop(){++run;if(frame!==null)root.cancelAnimationFrame(frame);frame=null;playing=false;last=0;renderedAt=0;}
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;stop();const generation=++revision;refresh=null;current=id;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id&&!d.hidden;
  index=0;t=0;optical=false;let baseline=null,reference=null;
  const select=node('select'),label=node('label','Ortam koşulu ');select.setAttribute('aria-label','Ortam koşulu');cases.forEach((c,i)=>{const o=node('option',c.title);o.value=String(i);select.append(o)});label.append(select);
  const referenceLabel=node('label','Karşılaştırılan koşul '),referenceSelect=node('select');referenceSelect.setAttribute('aria-label','Karşılaştırılan koşul');const none=node('option','Kapalı');none.value='';referenceSelect.append(none);cases.forEach((c,i)=>{const o=node('option',c.title);o.value=String(i);referenceSelect.append(o);});referenceSelect.value='';referenceLabel.append(referenceSelect);const conditionComparison=node('p');conditionComparison.setAttribute('role','status');
  const range=node('input');range.type='range';range.min='0';range.max=String(duration);range.step='0.1';range.value='0';range.setAttribute('aria-label','Sanal zaman, saniye');
  const timeLabel=node('label','Sanal zamanı değiştir ');timeLabel.append(range);
  const play=node('button','Başlat');play.type='button';const reset=node('button','Başa dön');reset.type='button';const controls=node('div');controls.className='buttons';controls.append(play,reset);
  const mark=node('button','Başlangıç zamanını işaretle'),clear=node('button','İşareti kaldır');mark.type=clear.type='button';controls.append(mark,clear);const comparison=node('p');comparison.setAttribute('role','status');
  const picture=node('div'),chart=node('div'),summary=node('p'),explain=node('p');summary.setAttribute('role','status');const optics=node('div');
  const opticalCheck=node('input');opticalCheck.type='checkbox';const opticalText=node('label',' Ayrı optik gözlem etkin ');opticalText.prepend(opticalCheck);if(id==='SEC-4-04')optics.append(opticalText);
  function paint(){
   const s=sample(index,t);range.value=String(t);picture.innerHTML=drawing(index,t);chart.innerHTML=graph(index,t,baseline,reference);if(reference===null)conditionComparison.textContent='İkinci koşulu seçerek aynı sanal zamanda karşılaştır.';else{const c=compareConditions(index,reference,t),unit=(v,u)=>v===null?'bilinmiyor':fmt(v)+' '+u;conditionComparison.textContent='İkinci koşul − birinci koşul: ortam farkı '+unit(c.ambientDifference,'°C')+' · Eleman farkı '+unit(c.sensorDifference,'°C')+' · Anlık eleman hız farkı '+unit(c.rateDifference,'°C/s')+'. Kesikli eğriler ikinci koşuldur; okunamayan kanala eğri çizilmez.';}clear.disabled=baseline===null;if(baseline===null)comparison.textContent='İki zaman arasındaki ortalama değişim hızını görmek için başlangıç zamanını işaretle.';else if(t<=baseline)comparison.textContent='Başlangıç '+fmt(baseline)+' s. Bitişi daha ileri bir zamana getir.';else{const v=interval(index,baseline,t);const unit=(n,u)=>n===null?'bilinmiyor':fmt(n)+' '+u;comparison.textContent='Aralık '+fmt(v.from)+'–'+fmt(v.to)+' s · Δt '+fmt(v.dt)+' s · Ortam ΔT '+unit(v.ambientDelta,'°C')+' · Eleman ΔT '+unit(v.sensorDelta,'°C')+' · Ortalama ortam hızı '+unit(v.ambientMeanRate,'°C/s')+' · Ortalama eleman hızı '+unit(v.sensorMeanRate,'°C/s')+' · Isıl fark başlangıç '+unit(v.lagStart,'°C')+' → bitiş '+unit(v.lagEnd,'°C')+'.';}
   summary.textContent='t = '+fmt(t)+' s · Ortam '+fmt(s.ambient)+' °C · Algılayıcı '+(s.valid?fmt(s.sensor)+' °C':'bilinmiyor')+' · Eleman değişim hızı '+(s.valid?fmt(s.rate)+' °C/s':'bilinmiyor')+(id==='SEC-4-04'?' · '+opticalLabel(optical):'');
   explain.textContent=!s.valid?'Isı kanalı okunamıyorsa normal sıcaklık sonucu çıkaramayız.':s.ambient-s.sensor>.05?'Ortam önce ısınıyor; algılayıcı ısıl gecikme nedeniyle daha geriden geliyor.':'Bu ideal örnekte elemanın sıcaklığı ortama yakın. Ortam sabit kalsa bile elemanın geçici değişimi sürebilir.';
   if(id==='SEC-4-04')explain.textContent+=' Isı ve optik gözlemler bağımsızdır; üreticiye özgü birleştirme veya alarm kararı hesaplanmaz.';
   play.textContent=playing?'Duraklat':'Başlat';play.setAttribute('aria-pressed',String(playing));
  }
  function tick(now,token){if(token!==run||!playing)return;frame=null;if(!valid()){stop();return;}if(last)t=Math.min(duration,t+Math.max(0,Math.min(.1,(now-last)/1000))*10);last=now;if(t>=duration){stop();paint();return;}if(now-renderedAt>=100){paint();renderedAt=now;}frame=root.requestAnimationFrame(now=>tick(now,token));}
  play.addEventListener('click',()=>{if(!valid())return;if(playing){stop();paint();return;}if(t>=duration)t=0;playing=true;const token=++run;paint();frame=root.requestAnimationFrame(now=>tick(now,token));});
  mark.addEventListener('click',()=>{if(!valid())return;stop();baseline=t;paint();});clear.addEventListener('click',()=>{if(!valid())return;baseline=null;paint();});reset.addEventListener('click',()=>{if(!valid())return;stop();t=0;baseline=null;paint();});select.addEventListener('change',()=>{if(!valid())return;stop();index=Number(select.value);t=0;baseline=null;paint();});referenceSelect.addEventListener('change',()=>{if(!valid())return;reference=referenceSelect.value===''?null:Number(referenceSelect.value);paint();});range.addEventListener('input',()=>{if(!valid())return;stop();t=Number(range.value);paint();});opticalCheck.addEventListener('change',()=>{if(!valid())return;optical=opticalCheck.checked;paint();});
  host.append(node('h3','Isı dedektörünün içine bakalım'),node('p','Sıcaklık bir durum, sıcaklık artış hızı bir değişimdir. Önce iki ısınma hızını karşılaştır, sonra algılayıcının ortamı neden gecikmeli izlediğini keşfet.'),label,referenceLabel,timeLabel,controls,optics,picture,node('p','Turuncu: ortam sıcaklığı. Mavi: ideal algılayıcı sıcaklığı. Kesikli düşey çizgi seçilen zamandır.'),chart,summary,conditionComparison,comparison,node('p','Yeşil kesikli çizgi işaretli başlangıçtır. Ortalama hız iki örnek arasındaki ΔT/Δt değeridir; anlık hızla aynı olmak zorunda değildir.'),explain,node('p','Görseldeki hava okları kavramsaldır; renk sıcaklık değişimini anlatır, gerçek termal kamera görüntüsü değildir.'),node('small','İdeal birinci dereceden ısıl model: dT/dt = (Tortam − Teleman)/5 s. 5 s keyfî eğitim sabitidir, üretici değeri değildir. Başlangıç 20 °C, ısınma sonu 30 °C. Alarm eşiği, gerçek tepki süresi, cihaz kalibrasyonu ve saha kabulü hesaplanmaz. Kesit perspektifli SVG, fotogerçekçi CGI değildir.'));
  refresh=()=>{if(generation===revision&&selectedId()===id)paint();};paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});d.addEventListener('visibilitychange',()=>{if(d.hidden){stop();if(refresh)refresh();}});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
