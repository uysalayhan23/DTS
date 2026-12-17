/* SEC Academy acoustic/vibration learning exhibit: independent synthetic inputs, no glass-break classifier. */
(function(root){'use strict';
const id='SEC-2-04',duration=6;
const modes=Object.freeze([
 Object.freeze({title:'Yalnız ses örneği',sound:true,vibration:false,validA:true,validB:true}),
 Object.freeze({title:'Yalnız mekanik titreşim örneği',sound:false,vibration:true,validA:true,validB:true}),
 Object.freeze({title:'İki bağımsız örnek birlikte',sound:true,vibration:true,validA:true,validB:true}),
 Object.freeze({title:'Sabit ortam, değişim yok',sound:false,vibration:false,validA:true,validB:true}),
 Object.freeze({title:'Akustik gözlem okunamıyor',sound:true,vibration:true,validA:false,validB:true}),
 Object.freeze({title:'Titreşim gözlemi okunamıyor',sound:true,vibration:true,validA:true,validB:false})
]);
function observe(index,t){
 if(!Number.isInteger(index)||index<0||index>=modes.length||typeof t!=='number'||!Number.isFinite(t)||t<0||t>duration)throw new RangeError('Geçersiz eğitim koşulu');
 const m=modes[index];
 // Slow arbitrary illustrative waves, not real acoustic/impact signatures or detector thresholds.
 const a=m.validA?(m.sound?.65*Math.sin(2*Math.PI*t/2):0):null;
 const b=m.validB?(m.vibration?.55*Math.sin(2*Math.PI*t/3):0):null;
 return {t,a,b,validA:m.validA,validB:m.validB,changingA:m.validA?m.sound:null,changingB:m.validB?m.vibration:null};
}
// RMS is a discrete educational statistic over 121 uniformly spaced synthetic observations.
function interval(index,first,second){
 observe(index,first);observe(index,second);
 const start=Math.min(first,second),end=Math.max(first,second),span=end-start;
 if(span===0)return {start,end,span,samples:0,rmsA:null,rmsB:null};
 let sumA=0,sumB=0;const m=modes[index],samples=121;
 for(let i=0;i<samples;i++){
  const s=observe(index,start+span*(i/(samples-1)));
  if(s.validA)sumA+=s.a*s.a;if(s.validB)sumB+=s.b*s.b;
 }
 return {start,end,span,samples,rmsA:m.validA?Math.sqrt(sumA/samples):null,rmsB:m.validB?Math.sqrt(sumB/samples):null};
}
const fmt=v=>v===null?'Bilinmiyor':v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
function drawing(index,t){
 const s=observe(index,t),a=s.a,b=s.b;
 const offset=a===null?0:a*4,shift=b===null?0:b*5;
 const waveA=s.changingA?'<g fill="none" stroke="#0e7490" stroke-width="2.5" stroke-linecap="round" opacity=".9"><path d="M39 125Q47 145 39 165"/><path d="M55 113Q68 145 55 177"/><path d="M73 101Q90 145 73 189"/></g>':'';
 const waveB=s.changingB?'<g fill="none" stroke="#b45309" stroke-width="2.5"><path d="M315 223l8 -6 8 12 8 -12 8 6"/><path d="M450 223l8 -6 8 12 8 -12 8 6"/></g>':'';
 const diaphragm=a===null?'<text x="173" y="144" font-size="12" text-anchor="middle" fill="#334155">Okunamıyor</text>':'<path data-acoustic-diaphragm="1" d="M143 111Q'+(143+offset).toFixed(2)+' 145 143 179" fill="none" stroke="#b6c5cf" stroke-width="5"/><rect x="165" y="122" width="23" height="46" rx="5" fill="#a6b5be" stroke="#64748b"/>';
 const piezo=b===null?'<text x="416" y="156" font-size="12" text-anchor="middle" fill="#334155">Okunamıyor</text>':'<path data-piezo="1" d="M358 163Q400 '+(163-shift).toFixed(2)+' 442 163" stroke="#d6b46c" stroke-width="8" fill="none"/><path d="M358 170Q400 '+(170-shift).toFixed(2)+' 442 170" stroke="#a6bac6" stroke-width="3" fill="none"/>';
 return '<svg class="sec-av-svg" viewBox="0 0 560 336" role="img" aria-label="Mikrofon ve piezoelektrik titreşim elemanı temsili kesitleri"><defs><linearGradient id="secAvShell" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#93a4af"/></linearGradient><linearGradient id="secAvBoard" x2="0" y2="1"><stop stop-color="#4e8e72"/><stop offset="1" stop-color="#244b3b"/></linearGradient></defs><rect width="560" height="336" rx="14" fill="#edf2f5"/>'+
 '<g font-family="system-ui,sans-serif" font-size="14" fill="#183344"><text x="140" y="30" font-weight="700" text-anchor="middle">A · Akustik kanal</text><text x="420" y="30" font-weight="700" text-anchor="middle">B · Mekanik kanal</text></g>'+
 '<rect x="18" y="48" width="254" height="224" rx="20" fill="url(#secAvShell)" stroke="#9aabb5"/><rect x="288" y="48" width="254" height="224" rx="20" fill="url(#secAvShell)" stroke="#9aabb5"/>'+
 '<rect x="104" y="88" width="118" height="111" rx="15" fill="#354955" stroke="#8a9daa"/><rect x="119" y="102" width="90" height="86" rx="10" fill="#718591"/><rect x="127" y="107" width="12" height="76" rx="5" fill="#1f313d"/>'+diaphragm+waveA+
 '<rect x="120" y="216" width="103" height="29" rx="5" fill="url(#secAvBoard)"/><path d="M180 168V216" stroke="#687f8e" stroke-width="3"/><rect x="150" y="224" width="33" height="14" rx="3" fill="#1c3039"/>'+
 '<path d="M309 211H521V234H309Z" fill="#a8b8c2" stroke="#7c909c"/><path d="M331 211V187H469V211" fill="#405763" stroke="#8297a3"/><rect x="348" y="121" width="104" height="69" rx="12" fill="#718591" stroke="#9eb0ba"/>'+piezo+waveB+
 '<rect x="462" y="93" width="63" height="75" rx="8" fill="url(#secAvBoard)"/><path d="M442 170L475 148" stroke="#788f9a" stroke-width="3"/><rect x="477" y="115" width="30" height="28" rx="4" fill="#213741"/>'+
 '<g font-family="system-ui,sans-serif" font-size="13" fill="#183344" font-weight="650"><text x="28" y="73">Ses basıncı</text><text x="255" y="74" text-anchor="end">Mikrofon</text><path d="M145 110L160 81H255" stroke="#466575" fill="none"/><text x="300" y="74">Piezo eleman</text><path d="M400 160L370 80H300" stroke="#466575" fill="none"/><text x="530" y="255" text-anchor="end">Temsili taşıyıcı yüzey</text><text x="140" y="295" text-anchor="middle">A: '+fmt(a)+'</text><text x="420" y="295" text-anchor="middle">B: '+fmt(b)+'</text><text x="280" y="320" text-anchor="middle" font-size="12">Bağıl eğitim değerleri · gerçek sensör çıkışı değildir</text></g></svg>';
}
function graph(index,t,first=null,second=null){
 const s=observe(index,t),x=v=>48+490*v/duration,y=v=>104-65*v;
 const line=key=>Array.from({length:121},(_,i)=>(i?'L':'M')+x(i/20).toFixed(2)+' '+y(observe(index,i/20)[key]).toFixed(2)).join(' ');
 const range=first!==null&&second!==null?interval(index,first,second):null;
 const marks=(first===null?'':'<path data-av-mark-first="1" d="M'+x(first)+' 39V169" stroke="#334155" stroke-width="2"/>')+(second===null?'':'<path data-av-mark-second="1" d="M'+x(second)+' 39V169" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3"/>');
 const band=range&&range.span>0?'<rect data-av-interval="1" x="'+x(range.start)+'" y="39" width="'+(x(range.end)-x(range.start))+'" height="130" fill="#dbeafe" opacity=".65"/>':'';
 let grid='';for(let i=0;i<=6;i++)grid+='<path d="M'+x(i)+' 39V169" stroke="#e2e8f0"/><text x="'+x(i)+'" y="190" text-anchor="middle">'+i+'</text>';
 const unknown=!s.validA&&!s.validB?'İki kanal okunamıyor':!s.validA?'A kanalı okunamıyor':!s.validB?'B kanalı okunamıyor':'';
 return '<svg class="sec-av-svg" viewBox="0 0 560 224" role="img" aria-label="Bağımsız akustik ve mekanik örnek sinyalleri"><rect width="560" height="224" rx="12" fill="#fff"/><g font-family="system-ui,sans-serif" font-size="12" fill="#334155"><text x="12" y="18">Bağıl değer (birimsiz)</text>'+grid+'<path d="M48 39V169H538 M48 104H538" stroke="#94a3b8" fill="none"/><text x="36" y="43" text-anchor="end">1</text><text x="36" y="108" text-anchor="end">0</text><text x="36" y="173" text-anchor="end">−1</text>'+
 band+marks+
 (s.validA?'<path data-av-a="1" d="'+line('a')+'" stroke="#0e7490" stroke-width="3" fill="none"/>':'')+
 (s.validB?'<path data-av-b="1" d="'+line('b')+'" stroke="#b45309" stroke-width="2.5" fill="none" stroke-dasharray="7 4"/>':'')+
 '<path d="M'+x(t)+' 39V169" stroke="#475569" stroke-dasharray="3 4"/>'+(s.validA?'<circle cx="'+x(t)+'" cy="'+y(s.a)+'" r="4" fill="#0e7490"/>':'')+(s.validB?'<circle cx="'+x(t)+'" cy="'+y(s.b)+'" r="4" fill="#b45309"/>':'')+
 (unknown?'<text x="538" y="18" text-anchor="end" fill="#b91c1c">'+unknown+'</text>':'')+'<text x="293" y="211" text-anchor="middle">Sanal zaman (s)</text></g></svg>';
}
const api={id,duration,modes,observe,drawing,graph,interval};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-acoustic-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let active=null,revision=0,run=0,frame=null,playing=false,mode=0,t=0,last=0,rendered=0,refresh=null;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function stop(){++run;if(frame!==null)root.cancelAnimationFrame(frame);frame=null;playing=false;last=0;rendered=0;}
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const selected=selectedId()===id;
  if(active===selected)return;active=selected;stop();const generation=++revision;refresh=null;host.replaceChildren();host.hidden=!active;if(!active)return;
  const valid=()=>generation===revision&&selectedId()===id&&!d.hidden;
  mode=0;t=0;let first=null,second=null;
  const label=node('label','Gözlem örneği '),select=node('select');select.setAttribute('aria-label','Gözlem örneği');modes.forEach((m,i)=>{const o=node('option',m.title);o.value=String(i);select.append(o)});label.append(select);
  const timeLabel=node('label','Sanal zaman '),slider=node('input');slider.type='range';slider.min='0';slider.max=String(duration);slider.step='0.05';slider.value='0';slider.setAttribute('aria-label','Sanal zaman, saniye');timeLabel.append(slider);
  const controls=node('div');controls.className='buttons';const play=node('button','Başlat'),reset=node('button','Başa dön');play.type=reset.type='button';controls.append(play,reset);
  const rangeControls=node('div');rangeControls.className='buttons';
  const markFirst=node('button','İlk zamanı işaretle'),markSecond=node('button','İkinci zamanı işaretle'),clearMarks=node('button','İşaretleri temizle');
  markFirst.type=markSecond.type=clearMarks.type='button';rangeControls.append(markFirst,markSecond,clearMarks);
  const rangeRead=node('p');rangeRead.setAttribute('role','status');
  const pic=node('div'),chart=node('div'),read=node('p'),reason=node('p');read.setAttribute('role','status');
  const state=(v)=>v===null?'Bilinmiyor':v?'Değişen örnek':'Sabit örnek';
  function paint(){
   const s=observe(mode,t);pic.innerHTML=drawing(mode,t);chart.innerHTML=graph(mode,t,first,second);slider.value=String(t);
   const r=first!==null&&second!==null?interval(mode,first,second):null;
   rangeRead.textContent='İlk: '+(first===null?'Seçilmedi':fmt(first)+' s')+' · İkinci: '+(second===null?'Seçilmedi':fmt(second)+' s')+(r?(r.span===0?' · Farklı iki zaman seç.':' · Süre: '+fmt(r.span)+' s · 121 örnek · A RMS: '+fmt(r.rmsA)+' · B RMS: '+fmt(r.rmsB)):' · İki zaman seç.');
   clearMarks.disabled=first===null&&second===null;
   read.textContent='t = '+fmt(t)+' s · A: '+fmt(s.a)+' ('+state(s.changingA)+') · B: '+fmt(s.b)+' ('+state(s.changingB)+')';
   reason.textContent=!s.validA||!s.validB?'Okunamayan bir kanalda sıfır sinyal varsayılmaz. Diğer kanal kendi başına okunabilir.':s.changingA&&s.changingB?'İki ayrı fiziksel gözlem var; bunları tek bir ölçüm gibi yorumlama.':s.changingA?'Bu yapay örnekte akustik kanal değişiyor; titreşim kanalı ayrı ve sabit.':s.changingB?'Bu yapay örnekte mekanik kanal değişiyor; akustik kanal ayrı ve sabit.':'İki örnek de sabit; bu, gerçek ortamın güvenli olduğuna dair bir kanıt değildir.';
   play.textContent=playing?'Duraklat':'Başlat';play.setAttribute('aria-pressed',String(playing));
  }
  function tick(now,token){if(token!==run||!playing)return;frame=null;if(!valid()){stop();return;}if(last)t=Math.min(duration,t+Math.max(0,Math.min(.1,(now-last)/1000)));last=now;if(t>=duration){stop();paint();return;}if(now-rendered>=100){paint();rendered=now;}frame=root.requestAnimationFrame(now=>tick(now,token));}
  play.onclick=()=>{if(!valid())return;if(playing){stop();paint();return;}if(t>=duration)t=0;playing=true;const token=++run;paint();frame=root.requestAnimationFrame(now=>tick(now,token));};
  markFirst.onclick=()=>{if(!valid())return;stop();first=t;paint();};markSecond.onclick=()=>{if(!valid())return;stop();second=t;paint();};clearMarks.onclick=()=>{if(!valid())return;stop();first=second=null;paint();};
  reset.onclick=()=>{if(!valid())return;stop();t=0;first=second=null;paint();};select.onchange=()=>{if(!valid())return;stop();mode=Number(select.value);t=0;first=second=null;paint();};slider.oninput=()=>{if(!valid())return;stop();t=Number(slider.value);paint();};
  host.append(node('h3','Ses ile mekanik titreşimi karşılaştır'),node('p','Bir mikrofon havadaki basınç değişimini elektriksel sinyale dönüştürür. Bir piezoelektrik eleman ise mekanik gerilmeyle elektriksel yük oluşturabilir. Bunlar iki farklı ölçüm ilkesidir.'),label,timeLabel,controls,pic,node('p','Mikrofondaki temsili zar ve piezo elemandaki temsili esneme ayrı katmanlardır. Hareketler görünürlük için büyütülmüştür.'),chart,rangeControls,rangeRead,node('p','RMS, seçilen aralıktaki 121 eşit aralıklı yapay örneğin karelerinin ortalamasının kareköküdür. Birimsizdir; fiziksel büyüklük, alarm eşiği veya sınıflandırma değildir. Okunamayan kanal için sonuç hesaplanmaz.'),node('p','Mavi-yeşil düz eğri: akustik örnek A. Turuncu kesikli eğri: mekanik örnek B. İkisi de birimsiz, yapay sinyaldir.'),read,reason,node('small','Bu model fiziksel ses basıncı, ivme, cam kırılması imzası, algılama eşiği veya cihaz tepkisi üretmez. Gerçek sınıflandırma ve üretici algoritması gösterilmez. Görsel perspektifli SVG, fotogerçekçi CGI değildir.'));
  refresh=()=>{if(generation===revision&&selectedId()===id)paint();};paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});d.addEventListener('visibilitychange',()=>{if(d.hidden){stop();if(refresh)refresh();}});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
