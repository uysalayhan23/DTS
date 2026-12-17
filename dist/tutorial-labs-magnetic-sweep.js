/* Existing B-H laboratory: independent frequency characteristic, no main state writes. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id),host=$('mg-frequency-study'),S=window.DTSLabMagneticSweep;
 if(!host||!S)return;
 let config=null,key='',result=null;
 const fmt=x=>Number.isFinite(x)?x.toLocaleString('tr-TR',{maximumFractionDigits:3}):'Tanımsız';
 host.innerHTML='<h2>Frekans değişince nüve nasıl davranır?</h2><p>Mevcut nüve geometrisi ve B-H eğrisiyle 10–100 Hz aralığını hesapla. Mavi: primer gerilimi sabit. Kesik turkuaz: V/f sabit. Ana deneyin enerjisi ve ayarları değişmez. Eğitim sınırı dışındaki noktalar çizilmez.</p><button id="mfs-run" type="button">İki frekans eğrisini hesapla</button><p id="mfs-status" role="status"></p><div class="mg-plots"><figure><h3>Akı yoğunluğu (T)</h3><svg id="mfs-b" viewBox="0 0 440 230" role="img" aria-label="Frekans ve tepe akı yoğunluğu" style="width:100%"></svg></figure><figure><h3>Mıknatıslanma akımı (A RMS)</h3><svg id="mfs-i" viewBox="0 0 440 230" role="img" aria-label="Frekans ve RMS akımı" style="width:100%"></svg></figure><figure><h3>Akım THD (%)</h3><svg id="mfs-thd" viewBox="0 0 440 230" role="img" aria-label="Frekans ve akım harmonik bozulması" style="width:100%"></svg></figure><figure><h3>Doyumda geçen periyot (%)</h3><svg id="mfs-knee" viewBox="0 0 440 230" role="img" aria-label="Doyum bölgesindeki periyot oranı" style="width:100%"></svg></figure></div><dl id="mfs-metrics" class="mg-metrics"></dl><p>THD sıfır akımda tanımsızdır. Doyum dirseği örnek modelin özelliğidir; fiziksel çalışma sınırı değildir. Model tek değerli H(B) kullanır; histerezis ve demir kaybı içermez.</p>';
 const svg=(g,t,a,label)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',t);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));if(label!==undefined)n.textContent=label;g.append(n);};
 function chart(id,get,limit){
  const g=$(id);g.replaceChildren();if(!result)return;
  const groups=[result.fixed,result.ratio],max=limit||Math.max(.001,...groups.flatMap(a=>a.filter(p=>p.valid).map(get).filter(Number.isFinite)))*1.08;
  const X=f=>52+366*(f-10)/90,Y=v=>188-155*v/max;
  for(let i=0;i<=4;i++){const y=max*i/4;svg(g,'line',{x1:52,x2:418,y1:Y(y),y2:Y(y),stroke:'#d5e1e7'});svg(g,'text',{x:46,y:Y(y)+4,'text-anchor':'end','font-size':11,fill:'currentColor'},fmt(y));const f=10+90*i/4;svg(g,'text',{x:X(f),y:206,'text-anchor':'middle','font-size':11,fill:'currentColor'},fmt(f));}
  groups.forEach((points,j)=>{let segment=[];const color=j?'#087f8c':'#2563eb',flush=()=>{if(segment.length>1)svg(g,'polyline',{points:segment.join(' '),fill:'none',stroke:color,'stroke-width':2.4,'stroke-dasharray':j?'6 4':'none'});else if(segment.length===1){const [cx,cy]=segment[0].split(',');svg(g,'circle',{cx,cy,r:3,fill:color});}segment=[];};for(const p of points){const v=p.valid?get(p):null;if(!Number.isFinite(v)){flush();continue;}segment.push(X(p.f)+','+Y(v));}flush();});
  svg(g,'text',{x:418,y:224,'text-anchor':'end','font-size':11,fill:'currentColor'},'Hz');
 }
 function paint(){
  for(const id of ['mfs-b','mfs-i','mfs-thd','mfs-knee','mfs-metrics'])$(id).replaceChildren();
  $('mfs-run').disabled=!config;if(!result)return;
  chart('mfs-b',p=>p.b);chart('mfs-i',p=>p.rms);chart('mfs-thd',p=>p.thd===null?null:p.thd*100);chart('mfs-knee',p=>p.kneeFraction*100,100);
  const p=result.reference;
  for(const [label,v,unit] of [['Referans frekansı',p.f,'Hz'],['Referans B tepe',p.b,'T'],['Referans RMS akımı',p.rms,'A'],['Referans tepe/RMS',p.crest,''],['Sabit gerilimde teorik doyum dirseği frekansı',result.kneeFrequency,'Hz']]){
   const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=fmt(v)+(v===null?'':' '+unit);d.append(dt,dd);$('mfs-metrics').append(d);
  }
  const gaps=[...result.fixed,...result.ratio].filter(p=>!p.valid).length;
  $('mfs-status').textContent='Hesap tamamlandı. '+gaps+' eğitim sınırı dışı nokta atlandı. Sabit V/f eğrisinde aynı sarım ve kesit ile B tepe sabit kalır.';
 }
 $('mfs-run').onclick=()=>{try{result=S.run(config);paint();}catch(e){result=null;paint();$('mfs-status').textContent=e.message;}};
 window.DTSLabMagneticSweepUI=Object.freeze({update(c,r){const k=r?JSON.stringify(c):'';if(k===key)return;key=k;config=r?{...c}:null;result=null;paint();$('mfs-status').textContent=config?'Geçerli ayarlar alındı; eğrileri hesapla.':'Geçerli ana ayar bekleniyor.';}});
 paint();
})();
