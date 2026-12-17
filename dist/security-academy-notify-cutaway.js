/* SEC Academy notification exhibit: slow synthetic motion, independent evidence, no real alarm output. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-2-07','SEC-3-05','SEC-4-05']),duration=6;
const cases=Object.freeze([
 {title:'Ses dönüşümü örneği',sound:true,light:false,remote:null},
 {title:'Işık dönüşümü örneği',sound:false,light:true,remote:null},
 {title:'Ses ve ışık dönüşümü birlikte',sound:true,light:true,remote:null},
 {title:'Ses gözlemi okunamıyor',sound:null,light:true,remote:null},
 {title:'Yerel ses kaydı ve bağımsız uzak teslim kaydı',sound:true,light:false,remote:true}
].map(Object.freeze));
function options(id){if(!ids.includes(id))throw new RangeError('Geçersiz ders');return id==='SEC-2-07'?[0,4]:[0,1,2,3];}
function observe(index,t){
 if(!Number.isInteger(index)||index<0||index>=cases.length||typeof t!=='number'||!Number.isFinite(t)||t<0||t>duration)throw new RangeError('Geçersiz bildirim eğitim koşulu');
 const c=cases[index],motion=c.sound===null?null:c.sound?.7*Math.sin(Math.PI*t):0;
 return {t,sound:c.sound,light:c.light,remote:c.remote,motion};
}
const label=v=>v===null?'Bilinmiyor':v?'Gözlem var':'Gözlem yok';
const fmt=v=>v===null?'Bilinmiyor':v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
function drawing(index,t){
 const s=observe(index,t),shift=(s.motion||0)*8;
 const diaphragm=s.sound===null?'<rect x="105" y="103" width="107" height="108" rx="9" fill="#cbd5e1"/><text x="159" y="162" text-anchor="middle" fill="#334155" font-size="12">Bilinmiyor</text>':'<path data-notify-diaphragm="1" d="M119 112Q'+(151+shift).toFixed(2)+' 157 119 203" fill="none" stroke="#c5d2da" stroke-width="7"/><path d="M120 157H176" stroke="#c39f61" stroke-width="4"/>';
 const waves=s.sound===true?'<g stroke="#197d91" stroke-width="2.4" fill="none"><path d="M93 132Q79 157 93 182"/><path d="M77 120Q55 157 77 194"/><path d="M61 109Q32 157 61 205"/></g>':'';
 const light=s.light?'<g data-notify-light="1" fill="#f5c66f" opacity=".35"><path d="M379 122L308 84L308 212L379 181Z"/><path d="M425 122L516 84V212L425 181Z"/></g>':'';
 return '<svg viewBox="0 0 560 332" class="sec-notify-svg" role="img" aria-label="Temsili ses ve ışık dönüştürücüleri kesiti"><defs><linearGradient id="secNotifyShell" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#879da9"/></linearGradient><linearGradient id="secNotifyRed" x2="0" y2="1"><stop stop-color="#e8665a"/><stop offset="1" stop-color="#942c30"/></linearGradient><linearGradient id="secNotifyBoard" x2="0" y2="1"><stop stop-color="#508b70"/><stop offset="1" stop-color="#234a39"/></linearGradient></defs><rect width="560" height="332" rx="14" fill="#edf2f5"/>'+
 '<g font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#183344"><text x="140" y="25" text-anchor="middle">A · Ses dönüştürücü</text><text x="420" y="25" text-anchor="middle">B · Işık dönüştürücü</text></g>'+
 '<rect x="20" y="42" width="249" height="223" rx="22" fill="url(#secNotifyShell)" stroke="#9aadb8"/><rect x="291" y="42" width="249" height="223" rx="22" fill="url(#secNotifyRed)" stroke="#a43b39"/>'+
 '<rect x="98" y="90" width="145" height="132" rx="18" fill="#364c59" stroke="#8da4b1"/><rect x="170" y="119" width="53" height="75" rx="9" fill="#697e8a"/><rect x="176" y="127" width="39" height="58" rx="5" fill="#b38a52"/><path d="M185 132V181M193 132V181M201 132V181" stroke="#eed6a0" stroke-width="2"/>'+diaphragm+waves+
 '<rect x="117" y="230" width="113" height="19" rx="4" fill="url(#secNotifyBoard)"/><path d="M213 193V230" stroke="#697e8a" stroke-width="3"/>'+
 '<rect x="319" y="84" width="193" height="131" rx="14" fill="#542f34" stroke="#bb7773"/>'+light+'<path d="M359 112Q402 74 445 112V185Q402 211 359 185Z" fill="#cedbe1" fill-opacity=".7" stroke="#e9f0f4" stroke-width="2"/><rect x="386" y="129" width="31" height="43" rx="8" fill="'+(s.light?'#f9d97e':'#a8b5bb')+'" stroke="#718690"/><path d="M394 172V229M410 172V229" stroke="#bac9d0" stroke-width="3"/><rect x="345" y="229" width="145" height="20" rx="4" fill="url(#secNotifyBoard)"/>'+
 '<g font-family="system-ui,sans-serif" font-size="12" font-weight="650" fill="#183344"><text x="30" y="64">Ses dalgası (temsili)</text><text x="257" y="80" text-anchor="end">Bobin</text><text x="32" y="289">Diyafram</text><path d="M121 203L90 276H32" stroke="#466575" fill="none"/><text x="528" y="64" text-anchor="end">Optik lens</text><text x="528" y="289" text-anchor="end">LED ve sürücü</text><path d="M417 171L456 276H528" stroke="#466575" fill="none"/><text x="140" y="315" text-anchor="middle">'+label(s.sound)+'</text><text x="420" y="315" text-anchor="middle">'+label(s.light)+'</text></g></svg>';
}
function graph(index,t){
 const s=observe(index,t),x=v=>48+490*v/duration,y=v=>93-50*v;
 const line=Array.from({length:121},(_,i)=>(i?'L':'M')+x(i/20).toFixed(2)+' '+y(observe(index,i/20).motion||0).toFixed(2)).join(' ');
 const lightY=s.light?174:200;
 return '<svg viewBox="0 0 560 245" class="sec-notify-svg" role="img" aria-label="Temsili diyafram hareketi ve sabit optik gösterge"><rect width="560" height="245" rx="12" fill="#fff"/><g font-family="system-ui,sans-serif" font-size="12" fill="#334155"><text x="12" y="16">Diyafram hareketi (birimsiz)</text><path d="M48 43V143H538 M48 93H538" stroke="#94a3b8" fill="none"/><text x="36" y="47" text-anchor="end">1</text><text x="36" y="97" text-anchor="end">0</text><text x="36" y="147" text-anchor="end">−1</text>'+
 (s.motion===null?'<text x="293" y="79" text-anchor="middle" fill="#b91c1c">Ses gözlemi okunamıyor</text>':'<path data-notify-motion="1" d="'+line+'" stroke="#197d91" stroke-width="3" fill="none"/><circle cx="'+x(t)+'" cy="'+y(s.motion)+'" r="4" fill="#197d91"/>')+
 '<text x="12" y="164">Optik örnek (0/1)</text><path d="M48 174V200H538" stroke="#94a3b8" fill="none"/><text x="36" y="178" text-anchor="end">1</text><text x="36" y="204" text-anchor="end">0</text><path data-notify-optical="1" d="M48 '+lightY+'H538" stroke="#b45309" stroke-width="3" fill="none"/><path d="M'+x(t)+' 43V200" stroke="#475569" stroke-dasharray="3 4"/>'+
 [0,1,2,3,4,5,6].map(v=>'<text x="'+x(v)+'" y="218" text-anchor="middle">'+v+'</text>').join('')+'<text x="293" y="238" text-anchor="middle">Sanal zaman (s)</text></g></svg>';
}
function interpretation(index,id){
 if(!options(id).includes(index))throw new RangeError('Bu derste örnek yok');
 const s=observe(index,0);
 return id==='SEC-2-07'?{rows:[['Yerel ses',label(s.sound)],['Bağımsız uzak teslim',label(s.remote)]],text:'Yerel ses bilgisi uzak mesajın teslim edildiğini kanıtlamaz. İki gözlem ayrı değerlendirilir.'}:{rows:[['Ses dönüşümü',label(s.sound)],['Optik dönüşüm',label(s.light)]],text:s.sound===null?'Okunamayan ses gözlemi, sessizlik kanıtı değildir. Optik gözlem ayrı değerlendirilir.':'Ses ve ışık, elektrik enerjisinin farklı dönüşüm yollarıdır. Komut veya tek bir gözlem bütün bildirim işlevlerini kanıtlamaz.'};
}
// Compare only independent evidence belonging to the selected lesson.
function compare(id,first,second){
 const allowed=options(id);
 if(!first||!second||!allowed.includes(first.index)||!allowed.includes(second.index))throw new RangeError('Bu derste örnek yok');
 const a=observe(first.index,first.t),b=observe(second.index,second.t);
 const keys=id==='SEC-2-07'?[['sound','Yerel ses'],['remote','Bağımsız uzak teslim']]:[['sound','Ses dönüşümü'],['light','Optik dönüşüm']];
 const rows=keys.map(([key,title])=>({key,title,before:a[key],after:b[key],state:a[key]===null||b[key]===null?'unknown':a[key]===b[key]?'same':'changed'}));
 return {firstTime:a.t,secondTime:b.t,rows,motionDelta:a.motion===null||b.motion===null?null:b.motion-a.motion};
}
const api={ids,cases,duration,options,observe,drawing,graph,interpretation,compare};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-notify-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0,run=0,frame=null,playing=false,index=0,t=0,last=0,rendered=0,refresh=null;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function stop(){++run;if(frame!==null)root.cancelAnimationFrame(frame);frame=null;playing=false;last=0;rendered=0;}
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;stop();const generation=++revision;refresh=null;current=id;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id&&!d.hidden;
  index=0;t=0;let reference=null;
  const select=node('select'),lab=node('label','Eğitim örneği ');select.setAttribute('aria-label','Eğitim örneği');for(const i of options(id)){const o=node('option',cases[i].title);o.value=String(i);select.append(o);}lab.append(select);
  const slider=node('input'),time=node('label','Sanal zaman ');slider.type='range';slider.min='0';slider.max=String(duration);slider.step='0.05';slider.setAttribute('aria-label','Sanal zaman, saniye');time.append(slider);
  const controls=node('div');controls.className='buttons';const play=node('button','Başlat'),reset=node('button','Başa dön');play.type=reset.type='button';controls.append(play,reset);
  const art=node('div'),chart=node('div'),read=node('p'),why=node('p');read.setAttribute('role','status');
  const refControls=node('div');refControls.className='buttons';
  const setRef=node('button','Anlık gözlemi referans al'),clearRef=node('button','Referansı temizle');setRef.type=clearRef.type='button';refControls.append(setRef,clearRef);
  const refStatus=node('p');refStatus.setAttribute('role','status');
  const evidence=node('table'),head=node('thead'),header=node('tr'),body=node('tbody');
  for(const title of ['Gözlem','Referans','Şimdi','Karşılaştırma']){const th=node('th',title);th.scope='col';header.append(th);}head.append(header);evidence.append(head,body);
  const motionRead=node('p');
  function paintComparison(){
   clearRef.disabled=reference===null;evidence.hidden=reference===null;body.replaceChildren();motionRead.textContent='';
   if(reference===null){refStatus.textContent='Karşılaştırmak için bir anlık gözlem seç.';return;}
   const v=compare(id,reference,{index,t});
   refStatus.textContent='Referans: '+cases[reference.index].title+' ('+fmt(reference.t)+' s) · Şimdi: '+cases[index].title+' ('+fmt(t)+' s)';
   for(const r of v.rows){const tr=node('tr'),th=node('th',r.title);th.scope='row';tr.append(th,node('td',label(r.before)),node('td',label(r.after)),node('td',r.state==='unknown'?'Karşılaştırılamaz':r.state==='same'?'Aynı gözlem':'Değişti'));body.append(tr);}
   motionRead.textContent='Bağıl anlık diyafram hareketi farkı: '+fmt(v.motionDelta)+' (şimdi − referans; birimsiz).';
  }
  setRef.onclick=()=>{if(!valid())return;stop();reference={index,t};paint();};clearRef.onclick=()=>{if(!valid())return;stop();reference=null;paint();};
  function paint(){const s=observe(index,t),v=interpretation(index,id);art.innerHTML=drawing(index,t);chart.innerHTML=graph(index,t);slider.value=String(t);read.textContent='t = '+fmt(t)+' s · '+v.rows.map(([a,b])=>a+': '+b).join(' · ')+' · Bağıl diyafram hareketi: '+fmt(s.motion);why.textContent=v.text;play.textContent=playing?'Duraklat':'Başlat';play.setAttribute('aria-pressed',String(playing));paintComparison();}
  function tick(now,token){if(token!==run||!playing)return;frame=null;if(!valid()){stop();return;}if(last)t=Math.min(duration,t+Math.max(0,Math.min(.1,(now-last)/1000)));last=now;if(t>=duration){stop();paint();return;}if(now-rendered>=100){paint();rendered=now;}frame=root.requestAnimationFrame(now=>tick(now,token));}
  play.onclick=()=>{if(!valid())return;if(playing){stop();paint();return;}if(t>=duration)t=0;playing=true;const token=++run;paint();frame=root.requestAnimationFrame(now=>tick(now,token));};reset.onclick=()=>{if(!valid())return;stop();t=0;reference=null;paint();};select.onchange=()=>{if(!valid())return;stop();index=Number(select.value);t=0;paint();};slider.oninput=()=>{if(!valid())return;stop();t=Number(slider.value);paint();};
  host.append(node('h3','Elektrik enerjisi nasıl ses ve ışığa dönüşür?'),node('p','Bir elektromanyetik ses dönüştürücüde bobinle oluşturulan kuvvet diyaframı hareket ettirebilir; piezoelektrik ses üreticilerinde elektriksel etki malzemenin biçimini değiştirir. LED ise elektrik enerjisinin bir bölümünü ışığa dönüştürür. Bu kesit elektromanyetik bir ses örneği ve LED örneği gösterir.'),lab,time,controls,art,chart,node('p','Mavi eğri: yavaşlatılmış, yapay diyafram hareketi. Turuncu çizgi: sabit optik örnek durumu. Gerçek ses, flaş veya titreşen ışık üretilmez.'),read,why,refControls,refStatus,evidence,motionRead,node('p','Referans bir anlık eğitim gözlemidir. Diyafram hareketi farkı ses şiddeti değildir; yerel ve uzak bildirim kayıtları birbirinin kanıtı sayılmaz.'),node('small','Temsili perspektifli SVG ve birimsiz eğitim modeli. Gerçek siren frekansı, ses basıncı, ışık şiddeti, flaş hızı, güç hesabı, kablolama, panel kontrolü veya ürün kabulü değildir.'));
  refresh=()=>{if(generation===revision&&selectedId()===id)paint();};paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});d.addEventListener('visibilitychange',()=>{if(d.hidden){stop();if(refresh)refresh();}});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
