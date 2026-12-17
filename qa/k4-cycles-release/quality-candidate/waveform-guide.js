function k4WaveformGuide(){
  'use strict';
  const finite=Number.isFinite, tau=2*Math.PI;
  function read(s){return typeof s==='string'&&s.trim()!==''&&finite(Number(s))?Number(s):null;}
  function wave(rms,angle,cycle){
    if(!finite(rms)||rms<0||!finite(cycle)||cycle<0||cycle>1)return null;
    // The embedded solver suppresses angles at or below 1 nA / nV.
    // Only an undefined angle at that numerical floor is rendered as zero.
    if(rms===0||(rms<=1e-9&&angle===null))return 0;
    if(!finite(angle)||Math.abs(angle)>180)return null;
    const peak=Math.SQRT2*rms;
    if(!finite(peak))return null;
    const x=peak*Math.cos(tau*cycle+angle*Math.PI/180);
    return finite(x)?x:null;
  }
  function series(rms,angle){
    if(wave(rms,angle,0)===null)return null;
    return Array.from({length:129},(_,i)=>wave(rms,angle,i/128));
  }
  function parallel(v){
    if(!v||!finite(v.bus)||v.bus<=0)return null;
    const a=series(v.currentA,v.angleA),b=series(v.currentB,v.angleB),l=series(v.current,v.angleLoad);
    if(!a||!b||!l)return null;
    const scale=Math.max(Math.SQRT2*Math.max(v.currentA,v.currentB,v.current),1e-9);
    const error=Math.max(...a.map((x,i)=>Math.abs(x+b[i]-l[i])));
    return {a,b,l,scale,error,balanced:error<=1e-7*Math.max(1,scale)};
  }
  function metrics(nodes){
    const result=Object.create(null),seen=new Set();
    for(const n of nodes){
      const k=n.dataset.metric;
      if(!k||seen.has(k))return null;
      seen.add(k);result[k]=read(n.dataset.trial);
    }
    return result;
  }
  if(typeof document==='undefined')return {read,wave,series,parallel,metrics};
  const $=id=>document.getElementById(id),host=$('v15c'),probe=$('v15c-probe'),value=$('v15c-probe-value'),data=$('v15c-metrics'),anchor=$('k4-phasor-guide');
  if(!host||!probe||!value||!data||!anchor||$('k4-waveform-guide'))return;
  const motor=host.dataset.kind==='motor';
  if(!motor&&host.dataset.kind!=='transformer')return;
  const panel=document.createElement('section');
  panel.id='k4-waveform-guide';
  panel.style.cssText='margin:18px 0;padding:18px;border:1px solid #9eb9c8;border-radius:12px;background:#f5f9fc;color:#173748';
  panel.innerHTML='<h3>Fazörden anlık AC değerine</h3><p>Bir elektriksel periyot boyunca sinüzoidal eşdeğer modelin anlık değerini incele. 0° referansı kosinüs tepesidir; yatay eksen gerçek zaman değil, elektriksel açı. Motorun mekanik dönüşü ve ana deneyin enerjisi değişmez. Bu çizim osiloskop ölçümü veya harmonik analizi değildir.</p><svg id="kw-plot" viewBox="0 0 480 250" role="img" aria-label="Hesaplanan AC dalga biçimi" style="display:block;width:100%;max-width:760px;background:white;border:1px solid #b9ceda;border-radius:8px"></svg><label style="display:block;margin-top:12px">Elektriksel açı <input id="kw-cursor" type="range" min="0" max="360" step="1" value="0" style="width:100%;min-height:44px"></label><output id="kw-readout" style="display:block;line-height:1.6;font-size:17px;white-space:pre-line"></output><p id="kw-status" role="status"></p>';
  anchor.after(panel);
  const plot=$('kw-plot'),cursor=$('kw-cursor'),out=$('kw-readout'),status=$('kw-status'),fmt=x=>finite(x)?x.toLocaleString('tr-TR',{maximumFractionDigits:3}):'—';
  function svg(tag,attrs,label){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(label)n.textContent=label;plot.append(n);return n;}
  const X=c=>38+410*c,Y=(x,s)=>120-88*x/s;
  function refresh(){
    plot.replaceChildren();out.textContent='';cursor.disabled=true;
    if(host.dataset.live!=='true'){status.textContent='Önce geçerli bir karşılaştırma hesapla.';return;}
    let lines=[],scale=0,unit='',note='';
    if(motor){
      const k=probe.value,rms=read(value.dataset.value),angle=read(value.dataset.angle),points=series(rms,angle);
      const currents=['statorI','rotorI','coreI','magnetizingI','excitationI'],volts=['supply','R1','X1','node','R2','X2'];
      if(!points||(!currents.includes(k)&&!volts.includes(k))){status.textContent='Bu noktada geçerli bir AC fazörü yok.';return;}
      unit=currents.includes(k)?'A':'V';scale=Math.max(Math.SQRT2*rms,1e-9);
      lines=[{name:probe.selectedOptions[0]?.textContent||k,rms,angle,points,color:'#236a9c'}];
      note='Tepe = √2 × RMS. Açısı tanımsız 10⁻⁹ ve altındaki sayısal artık sıfır çizilir. Negatif anlık değer, seçilen referans yönünün tersini gösterir.';
    }else{
      const v=metrics(data.querySelectorAll('[data-metric]'));
      if(probe.value==='bus'){
        if(!v||!finite(v.bus)||v.bus<=0){status.textContent='Geçerli bara gerilimi bekleniyor.';return;}
        // Bus is line-line RMS; the phasor reference is phase voltage, not line voltage.
        const rms=v.bus/Math.sqrt(3);
        lines=[{name:'Bara faz gerilimi (hesaplanan)',rms,angle:0,points:series(rms,0),color:'#236a9c'}];scale=Math.max(Math.SQRT2*rms,1e-9);unit='V';
        note='Dengeli üç faz modelinde U_faz = U_hat / √3. Çizim faz–nötr gerilimini gösterir.';
      }else if(probe.value==='loss'){status.textContent='Seri aktif güç kaybı watt cinsindedir; AC gerilim veya akım dalgası değildir.';return;}
      else if(['currentA','currentB','current'].includes(probe.value)){
        const p=parallel(v);
        if(!p){status.textContent='Geçerli bara ve üç akım fazörü bekleniyor.';return;}
        lines=[{name:'A kolu',rms:v.currentA,angle:v.angleA,points:p.a,color:'#236a9c'},{name:'B kolu',rms:v.currentB,angle:v.angleB,points:p.b,color:'#a24e11'},{name:'Yük',rms:v.current,angle:v.angleLoad,points:p.l,color:'#16816a'}];
        scale=p.scale;unit='A';note='Mavi A + turuncu B = yeşil yük. Açısı tanımsız 1 nA ve altındaki sayısal artık sıfır çizilir. Bir periyottaki en büyük KCL artığı: '+p.error.toExponential(2)+' A ('+(p.balanced?'denge sağlandı':'tolerans dışında')+').';
      }else{status.textContent='Geçerli ölçüm noktası seç.';return;}
    }
    for(const c of [0,.25,.5,.75,1]){svg('line',{x1:X(c),y1:24,x2:X(c),y2:208,stroke:'#d5e2ea'});svg('text',{x:X(c),y:228,'text-anchor':'middle','font-size':12,fill:'#173748'},Math.round(c*360)+'°');}
    svg('line',{x1:38,y1:120,x2:448,y2:120,stroke:'#738994'});
    svg('text',{x:40,y:18,'font-size':12,fill:'#173748'},'±'+fmt(scale)+' '+unit+' tepe ölçeği');
    for(const l of lines)svg('polyline',{points:l.points.map((v,i)=>X(i/128)+','+Y(v,scale)).join(' '),fill:'none',stroke:l.color,'stroke-width':2.5});
    cursor.disabled=false;const c=Number(cursor.value)/360;
    svg('line',{x1:X(c),y1:24,x2:X(c),y2:208,stroke:'#173748','stroke-dasharray':'5 4'});
    const entries=[];
    for(const l of lines){const v=wave(l.rms,l.angle,c);svg('circle',{cx:X(c),cy:Y(v,scale),r:4,fill:l.color});entries.push(l.name+': '+fmt(v)+' '+unit+' anlık · '+fmt(l.rms)+' '+unit+' RMS · '+fmt(Math.SQRT2*l.rms)+' '+unit+' tepe');}
    out.textContent=cursor.value+'° — '+entries.join('\n');status.textContent=note;
  }
  cursor.addEventListener('input',refresh);probe.addEventListener('change',refresh);
  const observer=new MutationObserver(refresh);
  observer.observe(data,{childList:true,subtree:true});observer.observe(value,{childList:true,attributes:true,attributeFilter:['data-value','data-angle']});observer.observe(host,{attributes:true,attributeFilter:['data-live']});refresh();
}
