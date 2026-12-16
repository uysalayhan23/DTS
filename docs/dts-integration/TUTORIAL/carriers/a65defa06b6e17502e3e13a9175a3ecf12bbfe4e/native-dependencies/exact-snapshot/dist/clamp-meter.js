(function(root){
 'use strict';
 const ranges=[['OFF',0],['ACA',2],['ACA',20],['ACA',200],['ACV',600],['DCV',600],['Ω',20000],['diode',2]];
 const setting=c=>ranges[Math.max(0,Math.min(ranges.length-1,Math.round(Number(c.meterPosition)||0)))];
 const label=i=>{const [mode,r]=ranges[i];if(mode==='OFF')return 'OFF';if(mode==='ACA')return r+' A AC · pens';if(mode==='ACV')return '600 V AC · problar';if(mode==='DCV')return '600 V DC · problar';if(mode==='Ω')return '20 kΩ · problar';return 'Diyot / Süreklilik · problar'};
 const endpointKey=r=>r?.j?'j:'+r.j:JSON.stringify([r?.c,r?.p]);
 const definition={id:'unit-ut200a',name:'UNI-T UT200A Dijital Pens Ampermetre',brand:'UNI-T',model:'UT200A',category:'Ölçü aletleri',catalogGroup:'measurement',library:'Üretici cihazları',standard:'Üretici bağlantısı',kind:'clamp-meter',w:180,h:340,pins:[{id:'COM',label:'COM',x:55,y:320,side:'bottom'},{id:'V',label:'VΩ',x:125,y:320,side:'bottom'}],bookSymbol:'display',bookMark:'A~ / V / Ω',refPrefix:'P',clampJawMm:28,displayCount:2000,ut200a:true,sourceUrl:'https://meters.uni-trend.com/product/ut200a/'};
 function register(lib){if(Array.isArray(lib)&&!lib.some(d=>d.id===definition.id))lib.push({...definition,pins:definition.pins.map(p=>({...p}))})}
 if(root?.COMPONENT_LIBRARY)register(root.COMPONENT_LIBRARY);

 function partitions(project,target){
  const wires=project.wires.filter(w=>w.id!==target.id&&!w.probeLead&&!w.mechanical&&w.role!=='MECHANICAL'),adj=new Map();
  const add=(a,b)=>{if(!adj.has(a))adj.set(a,new Set());adj.get(a).add(b)};
  for(const w of wires){const a=endpointKey(w.from),b=endpointKey(w.to);add(a,b);add(b,a)}
  const walk=start=>{const seen=new Set(),q=[start];while(q.length){const n=q.pop();if(seen.has(n))continue;seen.add(n);for(const z of adj.get(n)||[])q.push(z)}return seen};
  const a=endpointKey(target.from),b=endpointKey(target.to),left=walk(a),right=walk(b);
  return {left,right,ambiguous:left.has(b)||right.has(a)};
 }
 function branchVector(b,voltages){
  if(!b?.c||!b.ap||!b.bp)return [0,0];
  if(b.role==='current-source'&&b.source)return [-Number(b.source.value||0),0];
  const a=voltages.get(b.a)||[0,0],z=voltages.get(b.b)||[0,0],vr=a[0]-z[0],vi=a[1]-z[1];
  if(b.role==='diode')return [Math.max(0,(vr-(b.drop||.7))/Math.max(1e-9,b.r)),0];
  if(b.y)return [vr*b.y[0]-vi*b.y[1],vr*b.y[1]+vi*b.y[0]];
  const r=Math.max(1e-9,Number(b.r)||1e9);return [vr/r,vi/r];
 }
 function sideCurrent(side,context){
  let re=0,im=0,ac=false,crossings=0;
  for(const b of context.branches){
   if(!b?.c||!b.ap||!b.bp)continue;
   const ka=endpointKey({c:b.c.id,p:b.ap}),kb=endpointKey({c:b.c.id,p:b.bp}),ia=side.has(ka),ib=side.has(kb);
   if(ia===ib)continue;
   crossings++;
   const v=branchVector(b,context.voltages),sign=ia?1:-1;re+=sign*v[0];im+=sign*v[1];
   if(context.acNodes?.has(b.a)||context.acNodes?.has(b.b)||context.passiveAcFrequency?.has(b.a)||context.passiveAcFrequency?.has(b.b))ac=true;
  }
  return {value:Math.hypot(re,im),ac,crossings};
 }
 // Loaded after this module in the browser; resolve lazily at measurement time.
 const leads=()=>typeof module==='object'&&module.exports?require('./probe-leads.js'):root.DTSProbeLeads;
 function wireEligible(project,byId,wireId){
  return !!(byId&&wireId&&leads()?.resolve(project,byId,{w:wireId}));
 }
 function socketContact(project,byId,c,p){
  const matches=project.wires.filter(w=>[w.from,w.to].some(e=>e?.c===c.id&&e.p===p));
  if(matches.length!==1)return false;
  const w=matches[0];if(w.mechanical||w.role==='MECHANICAL')return false;
  const other=w.from?.c===c.id&&w.from?.p===p?w.to:w.from;
  if(!leads()?.resolve(project,byId,other))return false;
  const part=project.components.find(x=>x.id===other?.c),def=part&&byId[part.typeId];
  return def?.probeColor?other.p==='PLUG'&&!!leads().resolve(project,byId,part.probeTarget):true;
 }
 function wireCurrent(project,wireId,context){
  if(!wireEligible(project,context.byId,wireId))return {ok:false,reason:'Pens yalnız normal devre iletkenini kavrayabilir.'};
  const target=project.wires.find(w=>w.id===wireId);
  const p=partitions(project,target);if(p.ambiguous)return {ok:false,reason:'Bu iletkende alternatif ideal kablo yolu var; tek iletken akımı ayrılamıyor.'};
  const a=sideCurrent(p.left,context),b=sideCurrent(p.right,context);
  // At a source-fed junction, the source terminal supplies the unmodeled
  // ideal-source current. Summing the OTHER parallel branches there is not
  // the current of the selected conductor. Use the source-free cut side.
  let best=a.value>=b.value?a:b;
  if(context.passiveAcFrequency?.size){
   const sourceSide=side=>project.components.some(c=>{
    const d=context.byId?.[c.typeId];
    return ['supply','supply3','ac-virtual-source','bell-transformer'].includes(d?.kind)&&d.pins.some(pin=>side.has(endpointKey({c:c.id,p:pin.id}))&&context.fixed?.has(context.pin(c,pin.id)));
   });
   const sa=sourceSide(p.left),sb=sourceSide(p.right);
   if(sa&&sb)return {ok:false,reason:'İki kaynak ucu arasında tek iletken akımı ayrılamıyor.'};
   if(sa!==sb)best=sa?b:a;
  }
  return {ok:true,value:best.value,ac:a.ac||b.ac,crossings:best.crossings};
 }
 function format(value,mode,range,continuity=false){
  if(!Number.isFinite(value))return {display:'OL',unit:mode==='Ω'?'kΩ':mode==='ACA'?'A':'V'};
  if(mode==='ACA'){if(Math.abs(value)>range+range*1e-9)return {display:'OL',unit:'A'};const digits=range===2?3:range===20?2:1;return {display:value.toFixed(digits),unit:'A'}}
  if(mode==='Ω'){if(value>range)return {display:'OL',unit:'kΩ'};return {display:(value/1000).toFixed(value<1000?3:2),unit:'kΩ'}}
  if(mode==='diode'){if(continuity)return {display:Number.isFinite(value)?value.toFixed(1):'OL',unit:'Ω'};return {display:value<=2?value.toFixed(3):'OL',unit:'V'}}
  if(Math.abs(value)>600)return {display:'OL',unit:'V'};return {display:value.toFixed(1),unit:'V'};
 }
 // Final signed-flow ambiguity must also invalidate the AC clamp display. The
 // preliminary nodal reading cannot determine current division across ideal sources.
 function reconcileFlow(c,project){
  const m=c?._clamp;if(m?.mode!=='ACA'||!c.clampedWireId)return;
  const w=project.wires.find(w=>w.id===c.clampedWireId);
  const warning=!w?'Pens iletkeni artık mevcut değil.':w._fault?'Çözücü hatası / kısa devre: pens akımı doğrulanamadı.':w._flowCertainty==='ambiguous'?'Bu iletkende alternatif akım yolu / akım paylaşımı belirsiz; tekil pens akımı belirlenemiyor.':w._flowCertainty==='unknown'?'Bu iletkende akım dengesi doğrulanamadı; pens akımı belirlenemiyor.':null;
  if(warning)c._clamp={...m,value:null,display:'—',unit:'',warning,beep:false};
 }
 function measure(c,d,context){
  const [mode,range]=setting(c),project=context.project;
  if(mode==='OFF'){c._clamp={display:'',unit:'',value:null,warning:'',beep:false,mode,range};return c._clamp}
  let value=null,warning='',beep=false,unit='',display='—';
  if(mode==='ACA'){
   if(!c.clampedWireId)warning='Çene bir devre iletkenini kavramıyor.';
   else{const r=wireCurrent(project,c.clampedWireId,context);if(!r.ok)warning=r.reason;else if(!r.ac)warning='UT200A pens akımı yalnız AC akım ölçer; DC iletkende pens okuması üretilmez.';else{value=r.value;const f=format(value,mode,range);display=f.display;unit=f.unit;if(display==='OL')warning=range+' A AC kademesi aşıldı.'}}
  }else{
   const red=context.pin(c,'V'),black=context.pin(c,'COM');
   if(!socketContact(project,context.byId,c,'V')||!socketContact(project,context.byId,c,'COM'))warning='Prob bağlantısı veya ölçüm ucu teması eksik: kırmızı VΩ, siyah COM girişinde olmalı.';
   const circuit=context.branches.filter(b=>b.c!==c),seen=new Set(),q=[red,black];while(q.length){const n=q.pop();if(seen.has(n))continue;seen.add(n);for(const b of circuit){if(b.a===n)q.push(b.b);if(b.b===n)q.push(b.a)}}
   const isAC=[...seen].some(n=>context.acNodes.has(n)),isDC=[...seen].some(n=>context.dcNodes.has(n));
   if(!warning&&['Ω','diode'].includes(mode)){
    if(isAC||isDC)warning='Direnç / diyot ölçümü enerjili devrede simüle edilmez.';
    else{
     const ohms=context.solveGraph(circuit,new Map([[black,[0,0]]]),new Map([[red,[1,0]],[black,[-1,0]]]));const reachable=new Set(),queue=[red];while(queue.length){const n=queue.pop();if(reachable.has(n))continue;reachable.add(n);for(const b of circuit){if(b.a===n)queue.push(b.b);if(b.b===n)queue.push(b.a)}}
     value=red===black?0:reachable.has(black)?Math.abs((ohms.get(red)?.[0]||0)-(ohms.get(black)?.[0]||0)):Infinity;
     if(mode==='diode'&&!c.meterContinuity){const diode=project.components.find(p=>context.byId[p.typeId]?.kind==='diode'&&context.pin(p,context.byId[p.typeId].pins[0].id)===red&&context.pin(p,context.byId[p.typeId].pins[1].id)===black);value=diode?.65:value<10?0:Infinity}else beep=mode==='diode'&&value<10;
     const f=format(value,mode,range,!!c.meterContinuity);display=f.display;unit=f.unit;
    }
   }else if(!warning){
    const a=context.voltages.get(red),z=context.voltages.get(black);
    // Ignore the meter's own input shunt when deciding whether both probe
    // nodes share an electrical reference. It cannot establish contact.
    const reach=new Set(),queue=[red];while(queue.length){const n=queue.pop();if(reach.has(n))continue;reach.add(n);for(const b of circuit){if(b.a===n)queue.push(b.b);if(b.b===n)queue.push(b.a)}}
    // Ideal supply terminals are independent fixed nodes, but share the
    // source reference. Two arbitrary floating nodes do not.
    const referenced=start=>{const visited=new Set(),q=[start];while(q.length){const n=q.pop();if(visited.has(n))continue;visited.add(n);if(context.fixed?.has(n))return true;for(const b of circuit){if(b.a===n)q.push(b.b);if(b.b===n)q.push(b.a)}}return false};
    const mismatch=(mode==='DCV'&&isAC)||(mode==='ACV'&&isDC);
    if(mismatch)warning='AC/DC gerilim kademesi devredeki besleme türüyle uyuşmuyor.';
    else if(!a||!z||!a.every(Number.isFinite)||!z.every(Number.isFinite)||(!reach.has(black)&&!(referenced(red)&&referenced(black))))warning='Prob uçları ortak bir elektriksel referansa bağlı değil.';
    else{value=mode==='DCV'?a[0]-z[0]:Math.hypot(a[0]-z[0],a[1]-z[1]);const f=format(value,mode,range);display=f.display;unit=f.unit;if(display==='OL')warning='600 V ölçüm sınırı aşıldı.';}

   }
  }
  if(warning&&mode!=='ACA'){display='OL';value=null;beep=false}
  if(c.meterHold&&c._clamp?.mode===mode&&c._clamp.range===range&&!warning&&display!=='OL'&&!c._clamp.warning&&c._clamp.display!=='OL'&&Number.isFinite(c._clamp.value)){display=c._clamp.display;unit=c._clamp.unit;value=c._clamp.value;beep=c._clamp.beep}
  c._clamp={display,unit,value,warning,beep,mode,range,clampedWireId:c.clampedWireId||null};return c._clamp;
 }
 const api={ranges,setting,label,definition,register,wireEligible,wireCurrent,format,measure,reconcileFlow};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSClampMeter=api;
})(typeof window==='undefined'?globalThis:window);
