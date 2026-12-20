(function(root){
 'use strict';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const connected=(project,cid,pid)=>project.wires.some(w=>(w.from?.c===cid&&w.from?.p===pid)||(w.to?.c===cid&&w.to?.p===pid));
 const mag=v=>v?Math.hypot(v[0]||0,v[1]||0):0;
 // Use the actual electrically matched CT, not component array order or
 // a training load's nominal label. The ideal CT model uses primary P1→P2
 // current, with S1→S2 wiring defining the analyzer's polarity.
 function nativePower(c,context){
  const {project,branches,fixed,acNodes,dcNodes,pin,voltages,passiveAcFrequency,signedCurrent,byId}=context;
  const invalid=warning=>({voltageV:0,currentA:0,activePowerW:0,reactivePowerVar:0,apparentPowerVA:0,powerFactor:0,frequencyHz:0,loadCharacter:'unknown',warning,measurementValid:false});
  if(!context.nativePowerScope)return invalid('Bu devrede AC güç ölçüm modeli doğrulanmadı.');
  const l=pin(c,'L'),n=pin(c,'N'),s1=pin(c,'S1'),s2=pin(c,'S2');
  if(s1===s2)return invalid('Akım trafosu sekonder uçları kısa devre.');
  const matches=branches.filter(b=>b.role==='ct').map(b=>({b,a:pin(b.c,'S1'),z:pin(b.c,'S2')})).filter(x=>(x.a===s1&&x.z===s2)||(x.a===s2&&x.z===s1));
  if(matches.length!==1)return invalid('Analizörün akım trafosu bağlantısı belirlenemedi.');
  const {b,a,z}=matches[0],polarity=a===s1?1:-1;
  // Only a single isolated analyzer burden is supported. A bypass, parallel
  // burden or another CT may divert secondary current, so do not invent P/Q.
  const touching=branches.filter(e=>e.a===s1||e.b===s1||e.a===s2||e.b===s2);
  const otherCT=project.components.some(x=>x!==b.c&&byId[x.typeId]?.kind==='current-transformer'&&['S1','S2'].some(p=>[s1,s2].includes(pin(x,p))));
  if(otherCT||fixed.has(s1)||fixed.has(s2)||touching.length!==1||touching[0].c!==c||touching[0].role!=='energy-analyzer-ct')return invalid('Akım trafosu sekonder ölçüm yolu geçersiz veya ortak.');
  // Establish voltage and primary provenance without the meter's own shunt.
  const reachable=new Set(),q=[...acNodes];
  const physical=branches.filter(e=>!['energy-analyzer-voltage','energy-analyzer-ct'].includes(e.role));
  while(q.length){const k=q.pop();if(reachable.has(k))continue;reachable.add(k);for(const e of physical){if(e.a===k)q.push(e.b);if(e.b===k)q.push(e.a)}}
  if(![l,n,b.a,b.b].every(k=>reachable.has(k))||[...reachable].some(k=>dcNodes.has(k)))return invalid('Analizör gerilim veya akım referansı çözülemedi.');
  const v1=voltages.get(l),v2=voltages.get(n),i=signedCurrent(b,voltages);
  if(![v1,v2,i].every(v=>Array.isArray(v)&&v.every(Number.isFinite)))return invalid('Analizör fazör ölçümü çözülemedi.');
  const vr=v1[0]-v2[0],vi=v1[1]-v2[1],ir=polarity*i[0],ii=polarity*i[1];
  const voltageV=Math.hypot(vr,vi),currentA=Math.hypot(ir,ii),apparentPowerVA=voltageV*currentA;
  const activePowerW=vr*ir+vi*ii,reactivePowerVar=vi*ir-vr*ii;
  const powerFactor=apparentPowerVA>1e-9?clamp(activePowerW/apparentPowerVA,-1,1):0;
  const frequencyHz=passiveAcFrequency.get(b.a)||passiveAcFrequency.get(b.b)||passiveAcFrequency.get(l);
  if(![voltageV,currentA,apparentPowerVA,activePowerW,reactivePowerVar,powerFactor,frequencyHz].every(Number.isFinite))return invalid('Analizör güç hesabı çözülemedi.');
  return {voltageV,currentA,activePowerW,reactivePowerVar,apparentPowerVA,powerFactor,frequencyHz,
   loadCharacter:Math.abs(reactivePowerVar)<=Math.max(1e-8,apparentPowerVA*1e-8)?'resistive':reactivePowerVar>0?'inductive':'capacitive',warning:'',measurementValid:true};
 }
 function measure(c,d,context){
  const {project,byId,voltages,pin,now}=context;
  const a=voltages.get(pin(c,'L')),b=voltages.get(pin(c,'N'));
  const phasorValid=v=>Array.isArray(v)&&Number.isFinite(v[0])&&Number.isFinite(v[1]);
  const voltageKnown=phasorValid(a)&&phasorValid(b)&&Number.isFinite(Math.hypot(a[0]-b[0],a[1]-b[1]));
  const vrms=voltageKnown?Math.hypot(a[0]-b[0],a[1]-b[1]):0;
  const ct=project.components.find(x=>byId[x.typeId]?.kind==='current-transformer');
  const load=project.components.find(x=>byId[x.typeId]?.kind==='energy-training-load');
  const lm=load?._energyLoad||{};
  const irms=Number(ct?._primaryCurrent??lm.currentA??0)||0;
  const apparent=vrms*irms;
  const pf=apparent>1e-9?clamp(Number(lm.powerFactor??1),0,1):0;
  const active=apparent===0?0:Number.isFinite(lm.activePowerW)?lm.activePowerW:apparent*pf;
  const reactive=apparent===0?0:Number.isFinite(lm.reactivePowerVar)?lm.reactivePowerVar:Math.sqrt(Math.max(0,apparent*apparent-active*active));
  const frequency=Number(lm.frequencyHz||50);
  const fullyConnected=['L','N','S1','S2'].every(p=>connected(project,c.id,p));
  let warning=!fullyConnected?'Analizör ölçüm girişleri tamamlanmamış.':!voltageKnown?'Analizör gerilim ölçümü çözülemedi.':'';
  // Legacy direct API and protected lesson models keep their prior contract.
  const native=Array.isArray(context.branches)&&!project.tutorialLesson;
  let reading={voltageV:vrms,currentA:irms,activePowerW:active,apparentPowerVA:apparent,reactivePowerVar:reactive,powerFactor:pf,frequencyHz:frequency,loadCharacter:lm.loadCharacter||'resistive',warning};
  if(native){reading=nativePower(c,context);if(!fullyConnected||!voltageKnown){reading={...reading,voltageV:0,currentA:0,activePowerW:0,reactivePowerVar:0,apparentPowerVA:0,powerFactor:0,frequencyHz:0,loadCharacter:'unknown',warning,measurementValid:false};}warning=reading.warning;}
  // Integrate only between consecutive usable, nondecreasing samples.
  // Do not backfill a disconnected, de-energized or invalid-time interval.
  const t=now??Date.now(),last=c._energyAnalyzerLast;
  const validTime=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
  const hasLast=validTime(last),forward=validTime(t)&&(!hasLast||t>=last);
  const ready=!warning&&Number.isFinite(reading.apparentPowerVA)&&reading.apparentPowerVA>1e-9&&Number.isFinite(reading.activePowerW)&&reading.activePowerW>=0;
  const dt=forward&&hasLast&&ready&&c._energyAnalyzerTimeReady===true?Math.min(1,(t-last)/3600000):0;
  const previous=Number.isFinite(c._energyWh)&&c._energyWh>=0?c._energyWh:0;
  const energyWh=previous+(dt>0?reading.activePowerW*dt:0);
  c._energyWh=energyWh;
  // A backward/invalid clock never moves the last accepted timestamp backward.
  if(forward)c._energyAnalyzerLast=t;
  c._energyAnalyzerTimeReady=forward&&ready;
  c._energyAnalyzer={...reading,energyWh};
  return c._energyAnalyzer;
 }
 const fmt=(v,d=2)=>Number.isFinite(Number(v))?Number(v).toFixed(d):'—';
 const api={measure,fmt};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSEnergyAnalyzer=api;
})(typeof window==='undefined'?globalThis:window);
