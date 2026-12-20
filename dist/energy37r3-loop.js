/* ANA: independent virtual 4–20 mA loop. Not a CPU extension or hardware rating. */
(function(root){'use strict';
const AO='virtual-e37-ao-current',TX='virtual-e37-current-transmitter',AI='virtual-e37-ai-receiver';
const types=new Set([AO,TX,AI]);
const range=(v,l,h)=>typeof v==='number'&&Number.isFinite(v)&&v>=l&&v<=h;
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const C=(id,typeId,x,y,params={})=>({id,typeId,x,y,rotation:0,ref:id.toUpperCase(),label:'',state:false,...params});
const end=(c,p)=>({c,p});
const wire=(id,a,ap,b,bp)=>({id,from:end(a,ap),to:end(b,bp),role:'CONTROL',color:'#808080',size:'1.5',points:[]});
const series=[['ao','OUT','load','1'],['load','2','ai','IN+'],['ai','IN-','ao','RET']];
const reversed=[series[0],['load','2','ai','IN-'],['ai','IN+','ao','RET']];
function seed(kind,name,links=series){const key='plc-r37r3-'+kind;return {version:7,projectId:'energy37r3-'+kind,energy37r3:key,workspaceMode:'control',name:'Energy37-R3 · '+name,symbolNorm:'IEC',components:[C('ao',kind==='transmitter'?TX:AO,90,150,{loopCommandPct:50,loopComplianceV:12,loopEnabled:true,...(kind==='feedback'?{loopSetpointPct:70,loopGain:1,loopTauS:1.2}:{})}),C('load','resistor',390,150,{resistance:250}),C('ai',AI,680,150)],wires:links.map((v,i)=>wire('w'+i,...v)),junctions:[],notes:[]};}
function freeze(o){if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o)}return o;}
const catalog=freeze(Object.fromEntries([
 seed('ao','Sanal AO · seri yük ve AI alıcısı'),seed('transmitter','Aktif akım vericisi · süreç değeri'),seed('open','Açık döngü · dönüş kablosu yok',series.slice(0,2)),seed('short','AI girişinin köprülenmesi',[...series,['ai','IN+','ai','IN-']]),seed('reverse','Ters AI polaritesi',reversed),seed('feedback','Kapalı çevrim · sanal süreç tepkisi')].map(p=>[p.energy37r3,p])));
const own=p=>!!p&&Object.hasOwn(p,'energy37r3');
const relevant=p=>own(p)||p?.components?.some(c=>types.has(c.typeId));
const endKey=e=>e&&typeof e.c==='string'&&typeof e.p==='string'&&!Object.hasOwn(e,'j')?JSON.stringify([e.c,e.p]):null;
const wireKey=w=>{const a=endKey(w?.from),b=endKey(w?.to);return a&&b&&a!==b&&!w.mechanical&&!w.probeLead&&w.role!=='MECHANICAL'?JSON.stringify([a,b].sort()):null;};
function matches(p,defs){if(!own(p)||p.tutorialLesson||p.defaultTemplate||p.workspaceMode!=='control'||Object.hasOwn(p,'energy37r2')||typeof p.energy37r3!=='string'||!Object.hasOwn(catalog,p.energy37r3))return false;
 const s=catalog[p.energy37r3];if(!Array.isArray(p.components)||!Array.isArray(p.wires)||p.components.length!==s.components.length||p.wires.length!==s.wires.length||(p.junctions?.length||0)!==0)return false;
 const parts=new Map(p.components.map(c=>[c.id,c]));if(parts.size!==s.components.length||!s.components.every(c=>parts.get(c.id)?.typeId===c.typeId&&defs[c.typeId]&&!defs[c.typeId].visualOnly))return false;
 const keys=p.wires.map(wireKey);return keys.every(Boolean)&&new Set(keys).size===keys.length&&new Set(p.wires.map(w=>w.id)).size===keys.length&&s.wires.every(w=>keys.includes(wireKey(w)))&&p.wires.every(w=>[w.from,w.to].every(e=>defs[parts.get(e.c)?.typeId]?.pins?.some(pin=>pin.id===e.p)));
}
// Finite compliance current source: output current is constrained by series resistance.
// The input burden is a fixed ideal 250 ohm shunt, not a calibrated PLC channel.
function calculate({commandPct,complianceV,loadOhm,mode='ao',enabled=true}){
 if(!range(commandPct,0,100)||!range(complianceV,1,24)||!range(loadOhm,10,2000)||typeof enabled!=='boolean'||!['ao','transmitter','open','short','reverse','feedback'].includes(mode))throw RangeError('Geçersiz sanal döngü parametresi');
 const requested=.004+.016*commandPct/100,open=mode==='open',bypass=mode==='short',burden=bypass?0:250,R=loadOhm+burden;
 const actual=!enabled||open?0:Math.min(requested,complianceV/R),sourceV=!enabled?0:open?complianceV:actual*R,loadV=open?null:actual*loadOhm,aiV=open?null:actual*burden*(mode==='reverse'?-1:1);
 const valid=enabled&&!open&&!bypass&&mode!=='reverse'&&actual>=.004-1e-12&&actual<=.02+1e-12;
 const limited=enabled&&!open&&actual<requested-1e-12,feedbackPct=valid?clamp((actual-.004)/.016*100,0,100):null;
 const status=!enabled?'Çıkış kapalı':open?'Açık döngü':bypass?'AI köprülendi':mode==='reverse'?'Ters polarite':limited?'Gerilim sınırı':valid?'Geçerli':'Aralık dışı';
 return {requested,actual,sourceV,loadV,aiV,valid,limited,feedbackPct,raw:valid?Math.round(feedbackPct*27648/100):null,status,loadW:open?null:actual*actual*loadOhm,burdenW:open?null:actual*actual*burden,headroom:enabled?Math.max(0,complianceV-sourceV):null};
}
function flow(p,actual,mode){const s=catalog[p.energy37r3];for(const w of p.wires){const original=s.wires.find(x=>wireKey(x)===wireKey(w));const i=actual; // external leads and bypass conductor carry the series current; AI shunt current is zero on bypass
 delete w._active;w._flowMagnitude=i;w._flowMode='dc';w._flowCertainty='exact';w._flowActive=i>1e-9;w._flowDirection=w._flowActive?(endKey(w.from)===endKey(original.from)?1:-1):0;}}
// A bounded, timestamped first-order virtual process. No PLC firmware, no real-time guarantee.
function advance(prior,now,setpoint,gain,tau,config){
 const state=prior&&now>=prior.now?prior:{now,start:now,process:0,drive:0,trace:[]};
 const dt=Math.min((now-state.now)/1000,.25),process=clamp(state.process+(state.drive-state.process)*(1-Math.exp(-dt/tau)),0,100);
 const command=clamp(setpoint+gain*(setpoint-process),0,100),r=calculate({...config,commandPct:command,mode:'feedback'});
 const drive=r.feedbackPct??0; // teaching actuator falls to zero on invalid signal, not a safety function
 const sample={t:(now-state.start)/1000,setpoint,command,feedback:r.feedbackPct,process};
 const trace=state.trace.slice();if(trace.length&&now===state.now)trace[trace.length-1]=sample;else trace.push(sample);if(trace.length>180)trace.shift();
 return {now,start:state.start,process,drive,trace,command,r};
}
function clear(p){delete p._energy37r3Readout;delete p._energy37r3State;}
function solve(p,defs,opts,clearAll){if(!relevant(p))return null;
 const reject=()=>{clearAll(p);return {blocked:true,stable:false,shortCircuit:false,oscillating:false,timed:false,damaged:[],reason:'energy37r3-invalid',safetyWarning:'Sanal akım modülü yalnız tanımlı Energy37-R3 deney bağlantılarında çalışır. Bağlantıyı ve parametreleri doğrulayın.'};};
 if(!matches(p,defs))return reject();
 const ao=p.components.find(c=>c.id==='ao'),load=p.components.find(c=>c.id==='load'),ai=p.components.find(c=>c.id==='ai'),mode=p.energy37r3.slice('plc-r37r3-'.length),now=opts.now??Date.now();
 if(!range(now,0,Number.MAX_SAFE_INTEGER))return reject();
 const config={commandPct:ao.loopCommandPct,complianceV:ao.loopComplianceV,loadOhm:load.resistance,enabled:ao.loopEnabled,mode};
 const signature=JSON.stringify([config,ao.loopSetpointPct,ao.loopGain,ao.loopTauS]);let prior=!opts.reset&&p._energy37r3State?.signature===signature?p._energy37r3State:null;let r,st;
 try{r=calculate(config);if(mode==='feedback'){if(!range(ao.loopSetpointPct,0,100)||!range(ao.loopGain,0,3)||!range(ao.loopTauS,.2,10))return reject();st=advance(prior,now,ao.loopSetpointPct,ao.loopGain,ao.loopTauS,config);r=st.r;}}
 catch{return reject();}
 clearAll(p);flow(p,r.actual,mode);ao._powered=ao.loopEnabled;ao._active=r.actual>1e-9;load._currentValue=r.actual;load._voltageValue=r.loadV??undefined;load._active=load._powered=r.actual>1e-9;ai._currentValue=mode==='short'?0:r.actual;ai._voltageValue=r.aiV??undefined;ai._active=r.valid;ai._powered=r.valid;
 if(st)p._energy37r3State={...st,signature};
 p._energy37r3Readout={mode,values:{'Komut %':st?st.command:ao.loopCommandPct,'İstenen mA':r.requested*1000,'Gerçek döngü mA':r.actual*1000,'AO uç gerilimi V':r.sourceV,'Yük V':r.loadV,'AI işaretli V':r.aiV,'AI geri besleme %':r.feedbackPct,'Temsili AI ham değer':r.raw,'Yük W':r.loadW,'AI şönt W':r.burdenW,'Kalan gerilim payı V':r.headroom,'Gerilim sınırı':r.limited?'VAR':'YOK','Durum':r.status,...(st?{'Hedef %':ao.loopSetpointPct,'Süreç %':st.process,'Sanal zaman s':(now-st.start)/1000}:{})},trace:st?.trace||[]};
 return {blocked:false,stable:true,shortCircuit:false,oscillating:false,timed:mode==='feedback',damaged:[],energy37r3:true};
}
const lessons={ao:'AO komutu 0–100% → 4–20 mA. Akımın sağlanabilmesi için yük ve alıcı şöntündeki toplam gerilim düşümü kaynak sınırını aşmamalı.',transmitter:'Süreç yüzdesi aktif sanal akım vericisinin komutudur. Bu verici kendi sanal enerjisine sahiptir; iki telli pasif verici besleme modeli değildir.',open:'Dönüş kablosu yok: akım sıfır. Açık kaynak uçlarında sanal gerilim sınırı olabilir; yüzer alıcıda gerilim ölçümü yok.',short:'Alıcı uçlarını köprüleyen gerçek kablo akımı şöntten uzaklaştırır. Bu, güç kaynağının kısa devre modeli değil; giriş baypasıdır.',reverse:'Ters bağlanan alıcı negatif gerilim görür; akım kaynağı yine pozitif döngü akımı sağlar, geri besleme geçersizdir.',feedback:'Hedef ve sanal süreç farkı P düzeltmesi üretir; gerçek hesaplanan akım üzerinden sanal aktüatör sürülür. Süreç birinci dereceden yaklaşır; gerçek PLC PID, fiziksel valf veya güvenlik fonksiyonu değildir.'};
function render(host,p,running,change){if(!host)return;host.hidden=!own(p);host.classList.toggle('loop-running',!host.hidden&&running);if(host.hidden){host.replaceChildren();return;}const doc=host.ownerDocument,mode=typeof p.energy37r3==='string'?p.energy37r3.slice('plc-r37r3-'.length):'';const el=(t,s,parent)=>{const n=doc.createElement(t);n.textContent=s;parent.append(n);return n;};
 if(!lessons[mode]){host.textContent='Bilinmeyen sanal döngü';return;}
 let controls=host.querySelector('[data-loop-controls]'),live=host.querySelector('[data-loop-live]');
 if(!controls||host.dataset.loopId!==String(p.projectId)||host.dataset.loopKind!==mode){host.replaceChildren();host.dataset.loopId=String(p.projectId);host.dataset.loopKind=mode;el('strong','4–20 mA · bağımsız sanal döngü',host);el('p',lessons[mode],host);el('p','Dene: yükü ve gerilim sınırını değiştir; istenen akım ile gerçekleşen akımı karşılaştır. AI ham ölçeği öğretim amaçlıdır.',host);const detail=el('details','',host);el('summary','Hesap ve varsayımlar',detail);el('p','İstenen akım (mA) = 4 + 16 × komut/100. Kapalı döngüde gerçek akım (mA) = min(istenen mA, 1000 × sınır V / toplam Ω). AI gerilimi (V) = gerçek mA × 250 / 1000; ters girişte işaret negatiftir. Geçerli AI: 1–5 V. Açık devre ve ters girişte ham değer yok.',detail);controls=el('div','',host);controls.dataset.loopControls='';const params=[['ao','loopCommandPct',mode==='transmitter'?'Süreç girişi %':'AO komutu %',0,100,1],['ao','loopComplianceV','Kaynak gerilim sınırı V',1,24,.1],['load','resistance','Seri yük Ω',10,2000,10]];if(mode==='feedback'){params.shift();params.push(['ao','loopSetpointPct','Hedef %',0,100,1],['ao','loopGain','P kazancı',0,3,.1],['ao','loopTauS','Süreç zaman sabiti s',.2,10,.1]);}for(const [id,key,label,min,max,step] of params){const l=el('label',label,controls),i=el('input','',l);i.type='number';i.min=min;i.max=max;i.step=step;i.required=true;i.dataset.loopParam=id+':'+key;i.onchange=()=>{if(i.checkValidity()&&i.value!=='')change?.(id,key,Number(i.value),min,max);else i.value=p.components.find(c=>c.id===id)?.[key]??'';};}live=el('div','',host);live.dataset.loopLive='';}
 for(const i of controls.querySelectorAll('input')){const [id,k]=i.dataset.loopParam.split(':');i.disabled=running;if(doc.activeElement!==i)i.value=p.components.find(c=>c.id===id)?.[k]??'';}
 live.replaceChildren();const r=running&&p._energy37r3Readout;el('p',r?'Sanal hesap · akım okları gerilimsizlik kanıtı değildir.':'STOP / doğrulanmış sonuç yok.',live);if(!r)return;
 const fmt=v=>typeof v==='number'?v.toLocaleString('tr-TR',{maximumFractionDigits:3}):v??'—';const primary=el('div','',live);primary.className='loop-primary';for(const k of ['Durum','İstenen mA','Gerçek döngü mA','AI işaretli V','Temsili AI ham değer',...(r.mode==='feedback'?['Hedef %','Süreç %']:[])])el('div',k+': '+fmt(r.values[k]),primary);
 const bar=(label,v,max)=>{const l=el('div',label,live),track=el('div','',l);track.className='loop-track';const fill=el('div','',track);fill.className='loop-fill';fill.style.width=clamp(v/max*100,0,100)+'%';};bar('İstenen akım / 20 mA',r.values['İstenen mA'],20);bar('Gerçek akım / 20 mA',r.values['Gerçek döngü mA'],20);
 if(r.trace.length){const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 150');svg.setAttribute('role','img');svg.setAttribute('aria-label','Sanal süreç, hedef ve komut zaman grafiği');const add=(tag,attrs,txt)=>{const n=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt)n.textContent=txt;svg.append(n);};for(const y of [0,50,100]){const py=118-y;add('line',{x1:30,x2:312,y1:py,y2:py,stroke:'#476171'});add('text',{x:3,y:py+4,fill:'#c8dce5','font-size':10},String(y));}const start=r.trace[0].t,endT=r.trace.at(-1).t,span=Math.max(.05,endT-start);for(const [k,color] of [['setpoint','#fbbf24'],['command','#a8bdd0'],['process','#2dd4bf']])add('polyline',{points:r.trace.map(s=>`${30+(s.t-start)/span*282},${118-s[k]}`).join(' '),fill:'none',stroke:color,'stroke-width':2});let path='',pen=false;for(const s of r.trace){if(s.feedback===null){pen=false;continue;}path+=(pen?'L':'M')+(30+(s.t-start)/span*282)+','+(118-s.feedback)+' ';pen=true;}add('path',{d:path,fill:'none',stroke:'#f28fc1','stroke-width':2,'stroke-dasharray':'3 3'});add('text',{x:30,y:138,fill:'#c8dce5','font-size':10},start.toFixed(1)+' s');add('text',{x:310,y:138,fill:'#c8dce5','text-anchor':'end','font-size':10},endT.toFixed(1)+' s');live.append(svg);el('small','Sarı: hedef · Gri: komut · Pembe kesikli: AI geri besleme · Turkuaz: süreç. Zaman sanal çözücü zamanıdır; büyük boşlukta adım en fazla 250 ms.',live);}
 const extras=el('div','',live);extras.className='loop-extra';for(const [k,v] of Object.entries(r.values))if(!['Durum','İstenen mA','Gerçek döngü mA','AI işaretli V','Temsili AI ham değer','Hedef %','Süreç %'].includes(k))el('div',k+': '+fmt(v),extras);
}
const api={catalog,own,relevant,matches,calculate,advance,clear,solve,render};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSEnergy37R3=api;
})(typeof window==='undefined'?globalThis:window);
