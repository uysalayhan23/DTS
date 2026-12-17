/* Read-only experiment within the existing motor dynamics page. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id),host=$('dm-startup-study'),A=window.DTSLabStartup;
 if(!host||!A)return;
 let config=null,key='',result=null;
 const fmt=x=>Number.isFinite(x)?x.toLocaleString('tr-TR',{maximumFractionDigits:3}):'—';
 const ns='http://www.w3.org/2000/svg';
 host.innerHTML='<h2>Kalkış boyunca akım, tork ve enerji</h2><p>Geçerli ana ayarlarla durgun rotordan bağımsız bir sanal kalkış hesapla. Ana deneyin zamanı, hızı ve enerji düğmesi değişmez. Bu eğriler mekanik hızlanma sırasında RMS eşdeğer devre sonuçlarıdır; ilk elektriksel periyotların gerçek ani akım tepesini göstermez.</p><div class="dm-actions"><label for="ds-duration">Sanal süre</label><select id="ds-duration"><option value="1">1 s</option><option value="2" selected>2 s</option><option value="5">5 s</option></select><button id="ds-run" type="button">Kalkışı hesapla</button></div><p id="ds-status" role="status"></p><div class="dm-charts"><figure><svg id="ds-current" viewBox="0 0 420 210" role="img" aria-label="Kalkış RMS akımı ve sanal zaman"></svg><figcaption>Stator akımı (A RMS)</figcaption></figure><figure><svg id="ds-torque" viewBox="0 0 420 210" role="img" aria-label="Motor ve karşı tork"></svg><figcaption>Motor torku (mavi) · karşı tork (kesik kahverengi)</figcaption></figure><figure><svg id="ds-speed" viewBox="0 0 420 210" role="img" aria-label="Kalkış rotor hızı"></svg><figcaption>Rotor hızı (dev/dk)</figcaption></figure><figure><svg id="ds-slip" viewBox="0 0 420 210" role="img" aria-label="Kalkış kayması"></svg><figcaption>Kayma (%)</figcaption></figure></div><dl id="ds-summary" class="dm-metrics"></dl><h3>Elektrik enerjisi nereye gitti?</h3><dl id="ds-energy" class="dm-metrics"></dl><p class="muted">Enerjiler 50 ms aralıkların orta nokta gücüyle yaklaşık bütünleştirilir. Bilanço artığı sayısal yaklaşım hatasıdır; ek bir fiziksel kayıp değildir. Yük ve sürtünme enerjisi yalnız dönme sırasında oluşur. Isınma, koruma ve gerçek şebeke geçici rejimi modellenmez.</p>';
 const svg=(g,t,a,label)=>{const n=document.createElementNS(ns,t);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));if(label!==undefined)n.textContent=label;g.append(n);};
 function chart(id,keys,max){
  const g=$(id);g.replaceChildren();
  if(!result)return;
  const x=t=>48+352*t/result.duration,y=v=>170-138*v/max;
  for(let i=0;i<=4;i++){const v=max*i/4;svg(g,'line',{x1:48,x2:400,y1:y(v),y2:y(v),stroke:'#d5dfe5'});svg(g,'text',{x:43,y:y(v)+4,'text-anchor':'end','font-size':11,fill:'currentColor'},fmt(v));svg(g,'text',{x:x(result.duration*i/4),y:190,'text-anchor':'middle','font-size':11,fill:'currentColor'},fmt(result.duration*i/4));}
  for(const [get,color,dash] of keys)svg(g,'polyline',{points:result.points.map(p=>x(p.time)+','+y(get(p))).join(' '),stroke:color,'stroke-width':2.4,'stroke-dasharray':dash||'none',fill:'none'});
  svg(g,'text',{x:400,y:207,'text-anchor':'end','font-size':11,fill:'currentColor'},'s');
 }
 function metrics(id,rows){const box=$(id);box.replaceChildren();for(const [label,v,unit] of rows){const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=v===null?'Ulaşılmadı':fmt(v)+' '+unit;div.append(dt,dd);box.append(div);}}
 function paint(){
  for(const id of ['ds-current','ds-torque','ds-speed','ds-slip','ds-summary','ds-energy'])$(id).replaceChildren();
  $('ds-run').disabled=!config||config.voltage<=0;
  if(!result)return;
  const r=result,e=r.energy,p=r.points;
  chart('ds-current',[[v=>v.current,'#2563eb']],Math.max(1,r.peakSampledCurrent)*1.08);
  chart('ds-torque',[[v=>v.torque,'#2563eb'],[v=>v.opposing,'#b45309','6 4']],Math.max(1,...p.map(v=>Math.max(v.torque,v.opposing)))*1.08);
  chart('ds-speed',[[v=>v.rpm,'#0f766e']],Math.max(1,r.target/.9)*1.08);
  chart('ds-slip',[[v=>v.slip*100,'#7c3aed']],100);
  metrics('ds-summary',[['Durgun rotor RMS akımı',r.start.current,'A'],['Örneklenen en büyük RMS akımı',r.peakSampledCurrent,'A'],['Başlangıç motor torku',r.start.torque,'N·m'],['Başlangıç karşı torku',r.start.opposing,'N·m'],['Son rotor hızı',r.end.rpm,'dev/dk'],['Son kayma',r.end.slip*100,'%'],['Senkron hızın %90’ına ilk örnek',r.first90,'s']]);
  metrics('ds-energy',[['Giriş aktif enerjisi',e.input,'J'],['Stator bakır kaybı',e.stator,'J'],['Demir kaybı',e.core,'J'],['Rotor bakır kaybı',e.rotor,'J'],['Yüke aktarılan iş',e.load,'J'],['Sürtünme enerjisi',e.friction,'J'],['Rotorda ve yük ataletinde kinetik enerji',e.kinetic,'J'],['Bilanço artığı (yaklaşık)',e.residual,'J']]);
  $('ds-status').textContent=r.start.net<=0?'Başlangıç motor torku karşı yükü aşmıyor; rotor kendiliğinden kalkamaz.':r.first90===null?'Rotor hızlanabilir, ancak seçilen sürede senkron hızın %90’ına ulaşmadı.':'Rotor seçilen sürede senkron hızın %90’ına ulaştı. Bu bir anma hızı kabulü değildir.';
 }
 $('ds-run').onclick=()=>{try{result=A.run(config,Number($('ds-duration').value));paint();}catch(e){result=null;paint();$('ds-status').textContent=e.message;}};
 $('ds-duration').addEventListener('change',()=>{result=null;paint();$('ds-status').textContent='Yeni süre seçildi; kalkışı yeniden hesapla.';});
 window.DTSLabStartupUI=Object.freeze({motor(c,v){const k=v?JSON.stringify(c):'';if(k===key)return;key=k;config=v?{...c}:null;result=null;paint();$('ds-status').textContent=config&&config.voltage>0?'Ana ayarlar alındı; kalkışı hesapla.':'Pozitif besleme ve geçerli ana ayar bekleniyor.';}});
 paint();
})();
