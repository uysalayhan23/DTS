/* ANA Energy37-R2: independently authored, topology-scoped virtual training circuits.
 * Never infer topology from position. No general SPICE, mains or hardware PLC certification. */
(function(root){'use strict';
const C=(id,typeId,x,y,params={})=>({id,typeId,x,y,rotation:0,ref:id.toUpperCase(),label:'',state:false,...params});
const E=(c,p)=>({c,p});
function circuit(key,name,components,links){return {version:7,projectId:'energy37r2-'+key,energy37r2:key,workspaceMode:'control',name:'Energy37-R2 · '+name,symbolNorm:'IEC',components,wires:links.map(([a,ap,b,bp],i)=>({id:'w'+i,from:E(a,ap),to:E(b,bp),role:'CONTROL',color:'#808080',size:'1.5',points:[]})),junctions:[],notes:[]}}
const phase=circuit('e33-r37-phase','Bağlantılı triyak faz deneyi',[C('ac1','virtual-isolated-ac-12v',90,120,{rmsVoltage:12,frequencyHz:50,sourceEnabled:true}),C('trg1','virtual-ac-triac-trigger-v1',340,410,{triggerAngleDeg:90,pulseWidthDeg:25,triggerEnabled:true}),C('rg','resistor',620,410,{resistance:1000}),C('q1','bta16-600b-triac',820,220,{mq07VirtualHoldingCurrentA:.03}),C('h1','standard-light',500,120,{resistance:120})],[['ac1','AC','h1','X1'],['h1','X2','q1','MT2'],['q1','MT1','ac1','RET'],['ac1','AC','trg1','AC'],['ac1','RET','trg1','RET'],['trg1','OUT','rg','1'],['rg','2','q1','G']]);
const opto=circuit('e33-r37-opto','Bağlantılı optokuplör · iki kaynak',[C('g1','arduino-bench-supply',100,100,{dcVoltage:5}),C('sg','push-no',300,100),C('rin','resistor',500,100,{resistance:1000}),C('u1','arduino-tlp521-1',700,240,{mq07OptoVirtual:true,mq07VirtualCtr:.5,mq07VirtualLedDropV:1.2,mq07VirtualVceSatV:.2}),C('g2','arduino-bench-supply',950,100,{dcVoltage:5}),C('rout','resistor',950,400,{resistance:4700})],[['g1','P','sg','13'],['sg','14','rin','1'],['rin','2','u1','1'],['u1','2','g1','M'],['g2','P','rout','1'],['rout','2','u1','4'],['u1','3','g2','M']]);
const bridge=circuit('e33-r37-bridge','Bağlantılı köprü doğrultucu',[C('ac','virtual-isolated-ac-12v',100,140,{rmsVoltage:12,frequencyHz:50,sourceEnabled:true}),C('br','rectifier',350,140,{energy37DiodeDrop:.7}),C('load','resistor',620,140,{resistance:120})],[['ac','AC','br','~1'],['ac','RET','br','~2'],['br','+','load','1'],['load','2','br','−']]);
function diac(negative){return circuit('e33-r37-diac-'+(negative?'negative':'positive'),'Bağlantılı diyak · '+(negative?'ters':'ileri')+' polarite',[C('bat','tutorial-battery',100,160,{cellVoltage:36}),C('di','db3-diac',380,160),C('load','resistor',620,160,{resistance:1000})],[['bat','+','di',negative?'A2':'A1'],['di',negative?'A1':'A2','load','1'],['load','2','bat','−']]);}
const bank=[['g','P','plc','X10:1'],['g','M','plc','X10:2'],['g','M','plc','X10:6'],['g','P','plc','X12:1'],['g','M','plc','X12:2']];
const plcType='plc-hw-6es7211-1ae40-0xb0';
const edgeProgram={version:1,rungs:[{id:'FALL',comment:'Önce eski M1 ve yeni I1',paths:[[{type:'NO',ref:'M1'},{type:'NC',ref:'I1'}]],coil:{type:'OUT',ref:'Q1'}},{id:'MEM',comment:'Sonra I1 değerini sakla',paths:[[{type:'NO',ref:'I1'}]],coil:{type:'OUT',ref:'M1'}}]};
const edge=circuit('plc-r37-edge','PLC · düşen kenar ve lamba',[C('g','supply-dc-plus',100,100),C('sw','selector-no',290,140),C('plc',plcType,510,250,{plcProgram:'dts-ladder-v1',ladderProgram:edgeProgram}),C('lamp','lamp-green',850,260)],[...bank,['g','P','sw','13'],['sw','14','plc','X10:7'],['plc','X12:3','lamp','X1'],['lamp','X2','g','M']]);
// CPU 1211C only has AI in this catalog. A voltage source and 250-ohm shunt
// demonstrate the equivalent 1–5 V signal, NOT a current transmitter or AO.
const ai=circuit('plc-r37-ai','PLC · 250 Ω şönt ve analog giriş',[C('g','supply-dc-plus',100,90),C('sig','arduino-bench-supply',100,380,{dcVoltage:3}),C('shunt','resistor',340,390,{resistance:250}),C('plc',plcType,650,220)],[...bank,['sig','P','shunt','1'],['sig','M','shunt','2'],['sig','P','plc','X11:2'],['sig','M','plc','X11:1']]);
function freeze(o){if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o)}return o}
const catalog=freeze(Object.fromEntries([phase,opto,bridge,diac(false),diac(true),edge,ai].map(p=>[p.energy37r2,p])));
const own=(p)=>!!p&&!p.tutorialLesson&&!p.defaultTemplate&&p.workspaceMode==='control'&&Object.hasOwn(p,'energy37r2');
const endKey=e=>e&&typeof e.c==='string'&&typeof e.p==='string'&&!Object.hasOwn(e,'j')?JSON.stringify([e.c,e.p]):null;
const wireKey=w=>{const a=endKey(w?.from),b=endKey(w?.to);return a&&b&&a!==b&&!w.mechanical&&w.role!=='MECHANICAL'&&!w.probeLead?JSON.stringify([a,b].sort()):null};
function matches(p,defs){if(!own(p)||!Object.hasOwn(catalog,p.energy37r2))return false;const seed=catalog[p.energy37r2];
 if(!Array.isArray(p.components)||!Array.isArray(p.wires)||p.components.length!==seed.components.length||p.wires.length!==seed.wires.length||(p.junctions?.length||0)!==0)return false;
 const parts=new Map(p.components.map(c=>[c.id,c]));if(parts.size!==seed.components.length)return false;
 if(!seed.components.every(c=>parts.get(c.id)?.typeId===c.typeId&&defs[c.typeId]&&!defs[c.typeId].visualOnly))return false;
 const got=p.wires.map(wireKey);if(got.some(k=>!k)||new Set(got).size!==got.length||new Set(p.wires.map(w=>w.id)).size!==got.length)return false;
 if(!seed.wires.every(w=>got.includes(wireKey(w))))return false;
 if(!p.wires.every(w=>[w.from,w.to].every(e=>defs[parts.get(e.c)?.typeId]?.pins?.some(pin=>pin.id===e.p))))return false;
 if(p.energy37r2==='plc-r37-edge'){const c=parts.get('plc');if(c.plcProgram!=='dts-ladder-v1'||JSON.stringify(c.ladderProgram)!==JSON.stringify(edgeProgram))return false;}
 if(p.energy37r2==='plc-r37-ai'&&(parts.get('plc').plcProgram||parts.get('shunt').resistance!==250))return false;
 return true;
}
const range=(x,a,b)=>typeof x==='number'&&Number.isFinite(x)&&x>=a&&x<=b;
function reject(p,clear,reason='Eğitim devresinin bağlantısı veya parametresi geçersiz. Özgün deney topolojisini yeniden açın.'){clear(p);return {blocked:true,stable:false,oscillating:false,shortCircuit:false,timed:false,damaged:[],safetyWarning:reason,reason:'energy37r2-invalid'}}
function readout(p,kind,values,wave=null){p._energy37r2Readout={kind,values,wave};return p._energy37r2Readout}
// A current result is not a potential measurement. Scoped paths do not
// manufacture node-to-reference voltages; leave potential unknown where absent.
function markFlow(w,original,signed,mode){
 const i=signed*(endKey(w.from)===endKey(original.from)?1:-1);
 w._flowActive=Math.abs(i)>1e-8;w._flowDirection=w._flowActive?Math.sign(i):0;
 w._flowMode=mode;w._flowCertainty='exact';w._flowMagnitude=Math.abs(i);
}
function currentPath(p,signed){for(const w of p.wires){const orig=catalog[p.energy37r2].wires.find(v=>wireKey(v)===wireKey(w));delete w._active;markFlow(w,orig,signed,'dc');}}
function scopedFlows(p,values,mode){const seed=catalog[p.energy37r2];for(const w of p.wires){const orig=seed.wires.find(v=>wireKey(v)===wireKey(w)),ix=seed.wires.indexOf(orig);for(const k of ['_flowActive','_flowDirection','_flowMode','_flowCertainty','_flowMagnitude','_flowCurrentRe','_flowCurrentIm'])delete w[k];if(Number.isFinite(values[ix]))markFlow(w,orig,values[ix],mode);}}
function run(p,defs,opts,api){if(!own(p))return null;const {clear,baseSolve,phaseSolve,optoSolve}=api;if(!matches(p,defs))return reject(p,clear);
 const part=id=>p.components.find(c=>c.id===id),key=p.energy37r2,now=opts.now??Date.now();if(!range(now,0,Number.MAX_SAFE_INTEGER))return reject(p,clear);
 if(key==='plc-r37-edge'||key==='plc-r37-ai')return null; // native network path, handled by Simulation.solve
 clear(p);let values,wave=null,timed=false;
 if(key==='e33-r37-phase'||key==='e33-r37-opto'){
  // Existing scoped models are used with a verified independent topology;
  // no tutorialLesson/projectId spoofing. Their native network guards remain.
  const r=(key.endsWith('phase')?phaseSolve:optoSolve)(p,defs,{...opts,_energy37r2Base:true,now});
  if(!r.verified||r.result.blocked||r.result.shortCircuit||!r.result.stable||r.result.oscillating)return reject(p,clear);
  if(key.endsWith('phase')){values={'Açı °':part('trg1').triggerAngleDeg,'Faz °':r.phaseDeg,'Yük RMS V':r.rmsV,'Anlık V':r.loadV,'Anlık A':r.currentA,'İletim':r.conducting?'VAR':'YOK'};wave=part('h1')._sc17Wave?.map(x=>({deg:x.deg,input:x.sourceV,out:x.loadV}));}
  else values={'LED mA':r.ledCurrentA*1000,'Kolektör mA':r.collectorCurrentA*1000,'VCE V':r.collectorVoltageV,'Ayrı devreler':r.isolated?'EVET':'HAYIR'};
  if(key.endsWith('phase'))scopedFlows(p,[r.currentA,r.currentA,r.currentA],'ac');
  else scopedFlows(p,[r.ledCurrentA,r.ledCurrentA,r.ledCurrentA,r.ledCurrentA,r.collectorCurrentA,r.collectorCurrentA,r.collectorCurrentA],'dc');
  readout(p,key,values,wave);return r.result;
 }
 const m=typeof module==='object'&&module.exports?require('./teach-model37.js'):root.DTSTeachModel37;
 if(key==='e33-r37-bridge'){
  const ac=part('ac'),br=part('br'),load=part('load');if(!m||!range(ac.rmsVoltage,1,24)||![50,60].includes(ac.frequencyHz)||!range(br.energy37DiodeDrop,0,1.5)||!range(load.resistance,100,100000)||ac.sourceEnabled===false)return reject(p,clear);
  const z=m.bridge(ac.rmsVoltage,br.energy37DiodeDrop,load.resistance,ac.frequencyHz),deg=now*ac.frequencyHz*.36%360,s=z.sample(deg);
  load._currentValue=s.current;load._voltageValue=s.out;load._active=load._powered=s.current>1e-8;br._active=load._active;ac._active=ac._powered=true;
  for(const w of p.wires){const original=catalog[key].wires.find(v=>wireKey(v)===wireKey(w)),ix=catalog[key].wires.indexOf(original);const direction=ix===0?Math.sign(s.input):ix===1?-Math.sign(s.input):1;delete w._active;markFlow(w,original,direction*s.current,ix<2?'ac':'dc');}
  values={'Faz °':deg,'Giriş V':s.input,'Yük V':s.out,'Yük mA':s.current*1000,'Ortalama V':z.mean,'RMS V':z.rms,'Dalgalanma Hz':z.rippleHz,'İletim çifti':s.path};wave=Array.from({length:73},(_,i)=>{const x=z.sample(i*5);return {deg:i*5,input:x.input,out:x.out}});timed=true;
 }else if(key.startsWith('e33-r37-diac-')){
  const b=part('bat'),d=part('di'),r=part('load');if(!m||!range(b.cellVoltage,.1,48)||!range(r.resistance,1000,100000))return reject(p,clear);
  const sign=key.endsWith('negative')?-1:1,z=m.diac(sign*b.cellVoltage,30,5,r.resistance);d._diacOn=d._active=z.on;r._currentValue=Math.abs(z.current);r._voltageValue=Math.abs(z.current)*r.resistance;r._active=r._powered=z.on;b._active=b._powered=true;currentPath(p,Math.abs(z.current));values={'A1–A2 açık devre V':sign*b.cellVoltage,'Diyak V':z.device,'İşaretli mA':z.current*1000,'Durum':z.on?'İletim':'Kesim'};
 }else return reject(p,clear);
 readout(p,key,values,wave);return {blocked:false,stable:true,shortCircuit:false,oscillating:false,timed,damaged:[],energy37r2:true};
}
const lessons={
 'e33-r37-phase':['AC referansı ve gate yolu ayrı; yük RMS değeri iki yarım periyot üzerinden hesaplanır.','Tetik açısını 45° ve 135° yap, RMS değerini karşılaştır. Sanal tutma eşiği ve 1 V düşüm içerir.',[['ac1','rmsVoltage','AC RMS V',1,24,1],['trg1','triggerAngleDeg','Tetik açısı °',0,170,5],['h1','resistance','Yük Ω',10,10000,10]]],
 'e33-r37-opto':['G1 LED akımını, G2 kolektör yükünü besler. Ayrı kaynaklar elektriksel olarak birleştirilmez.','SG butonuna bas; CTR ve yük sınırı nedeniyle kolektör akımı LED akımına eşit olmayabilir.',[['g1','dcVoltage','Giriş V',1,12,.1],['g2','dcVoltage','Çıkış V',1,12,.1],['u1','mq07VirtualCtr','Sanal CTR (oran)',.01,2,.01],['rout','resistance','Çıkış Ω',100,100000,100]]],
 'e33-r37-bridge':['Her yarım periyotta farklı diyot çifti iletir; yük akımı tek yönlüdür.','Frekansı 50’den 60 Hz’e değiştir; dalgalanma frekansı 100’den 120 Hz’e çıkar. Filtre yoktur.',[['ac','rmsVoltage','AC RMS V',1,24,1],['ac','frequencyHz','Frekans Hz',50,60,10],['br','energy37DiodeDrop','Bir diyot düşümü V',0,1.5,.1],['load','resistance','Yük Ω',100,100000,10]]],
 'e33-r37-diac-positive':['A1, A2’ye göre pozitif. Açık devre eşiği 30 V; iletimde varsayılan 5 V sabit düşüm.','29 → 30 → 36 V deneyin. Model statiktir; tutma, dinamik kırılma ve histerezis yoktur.',[['bat','cellVoltage','Sanal kaynak V',.1,48,.1],['load','resistance','Seri direnç Ω',1000,100000,100]]],
 'e33-r37-diac-negative':['A1, A2’ye göre negatif. Aynı eşik ters polaritede de geçerli; işaretli akım ters yöndedir.','29 → 30 → 36 V deneyin. Devre içindeki işaretli akımı diğer polariteyle kıyaslayın.',[['bat','cellVoltage','Sanal kaynak V',.1,48,.1],['load','resistance','Seri direnç Ω',1000,100000,100]]],
 'plc-r37-edge':['Network 1 önce eski M1 ve yeni I1 ile Q1 üretir; Network 2 yeni I1’i M1’e yazar.','SİMÜLE ET, seçiciyi aç ve kapat. Q1 yalnız bir sanal çözücü karesi yanar. Gerçek PLC tarama süresi değildir.',[]],
 'plc-r37-ai':['250 Ω şönt için I=V/R; 1–5 V eşdeğer olarak 4–20 mA demektir.','1 V, 3 V, 5 V ve 0,5 V karşılaştır. Ham ölçek temsili; bu CPU modelinde AO yoktur.',[['sig','dcVoltage','Şönt gerilimi V',0,10,.1]]]
};
function render(host,p,running,change){if(!host)return;host.hidden=!own(p);if(host.hidden){host.replaceChildren();return}const lesson=lessons[p.energy37r2],doc=host.ownerDocument;if(!lesson){host.textContent='Bilinmeyen deney kapsamı';return}
 const el=(tag,t,parent)=>{const n=doc.createElement(tag);n.textContent=t;parent.append(n);return n};
 let controls=host.querySelector('[data-e37-controls]'),live=host.querySelector('[data-e37-live]');
 if(!controls||host.dataset.project!==String(p.projectId)||host.dataset.kind!==p.energy37r2){host.replaceChildren();host.dataset.project=String(p.projectId);host.dataset.kind=p.energy37r2;el('strong','Bağlantılı deney · gerçek model sonucu',host);el('p',lesson[0],host);el('p',lesson[1],host);controls=el('div','',host);controls.dataset.e37Controls='';for(const [id,key,label,min,max,step] of lesson[2]){const l=el('label',label,controls),input=el('input','',l);input.type='number';input.min=min;input.max=max;input.step=step;input.dataset.e37Param=id+':'+key;input.required=true;input.onchange=()=>{if(input.checkValidity()&&input.value!=='')change?.(id,key,Number(input.value),min,max);else input.value=p.components.find(c=>c.id===id)?.[key]??'';};}live=el('div','',host);live.dataset.e37Live='';}
 for(const input of controls.querySelectorAll('input')){const [id,key]=input.dataset.e37Param.split(':');input.disabled=running;if(doc.activeElement!==input)input.value=p.components.find(c=>c.id===id)?.[key]??'';}
 live.replaceChildren();const r=running&&p._energy37r2Readout;el('p',r?'Sanal model; kablo akım işareti gerilimsizlik kanıtı değildir. Fiziksel cihaz veya şebeke kabulü değildir.':'STOP / doğrulanmış sonuç yok. Parametreleri ayarlayın; SİMÜLE ET ile başlatın.',live);if(!r)return;for(const [k,v] of Object.entries(r.values))el('div',k+': '+(typeof v==='number'?v.toLocaleString('tr-TR',{maximumFractionDigits:3}):v??'—'),live);
 if(r.wave?.length){const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 100');svg.setAttribute('role','img');svg.setAttribute('aria-label','Gerçek model kaynak ve yük dalgası');const max=Math.max(1,...r.wave.flatMap(x=>[Math.abs(x.input),Math.abs(x.out)]));for(const [k,col] of [['input','#a8bdd0'],['out','#2dd4bf']]){const path=doc.createElementNS(ns,'path');path.setAttribute('d',r.wave.map((x,i)=>(i?'L':'M')+(10+x.deg/360*300)+','+(50-x[k]/max*42)).join(' '));path.setAttribute('stroke',col);path.setAttribute('stroke-width','2');path.setAttribute('fill','none');svg.append(path)}const phase=r.values['Faz °'];if(Number.isFinite(phase)){const line=doc.createElementNS(ns,'line');line.setAttribute('x1',10+phase/360*300);line.setAttribute('x2',10+phase/360*300);line.setAttribute('y1',4);line.setAttribute('y2',96);line.setAttribute('stroke','#fbbf24');svg.append(line)}live.append(svg);el('small','Gri: kaynak · Turkuaz: yük',live)}
}
const api={catalog,own,matches,reject,run,readout,render};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSEnergy37R2=api;
})(typeof window==='undefined'?globalThis:window);
