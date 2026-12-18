/* Guided experiments use actual wiring and independent voltage probe evidence.
   Results are session-only, never physical equipment certification. */
(function(root,factory){
 const api=factory(typeof module==='object'&&module.exports?require('./tutorial-labs-wiring-meter-model.js'):root.DTSLabWiringMeter,typeof module==='object'&&module.exports?require('./tutorial-labs-terminal-trace-model.js'):root.DTSLabTerminalTrace);
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabWiringTasks=api;
})(typeof window==='object'?window:globalThis,function(V,T){
 'use strict';
 const tasks=Object.freeze([
 {id:'star',kind:'motor',title:'Yıldız sargı gerilimi',goal:'400 V hat, 230/400 V etiket; ileri yönlü yıldız kur. U sargısını ölç.',topology:'star',direction:'forward',supply:400,plate:230,probes:['U1','U2'],expected:400/Math.sqrt(3),explain:'Yıldızda sargı gerilimi hat geriliminin √3 ile bölümüdür.'},
 {id:'reverse',kind:'motor',title:'Faz sırası değişimi',goal:'Aynı besleme ve etiketle ters yönlü yıldız kur. U sargısını ölç.',topology:'star',direction:'reverse',supply:400,plate:230,probes:['U1','U2'],expected:400/Math.sqrt(3),explain:'İki fazın yer değiştirmesi alan yönünü değiştirir, dengeli RMS büyüklüğü değişmez.'},
 {id:'delta',kind:'motor',title:'Üçgen sargı gerilimi',goal:'400 V hat, 400/690 V etiket; ileri yönlü üçgen kur. U sargısını ölç.',topology:'delta',direction:'forward',supply:400,plate:400,probes:['U1','U2'],expected:400,explain:'Üçgende sargı iki hat arasındadır; sargı RMS değeri hat RMS değerine eşittir.'},
 {id:'aiding',kind:'transformer',title:'Seri toplam',goal:'İki sekonderi seri toplam olacak şekilde bağla. A−B çıkışını ölç.',topology:'series-aiding',probes:['A','B'],expected:24,explain:'Aynı yöndeki iki 12 V fazör toplanır.'},
 {id:'opposing',kind:'transformer',title:'Seri zıt',goal:'İki sekonderi seri zıt bağla. A−B çıkışını ölç.',topology:'series-opposing',probes:['A','B'],expected:0,explain:'Zıt iki özdeş fazör birbirini götürür; sıfır volt doğrudan iletken kanıtı değildir.'},
 {id:'parallel',kind:'transformer',title:'Eş polariteli paralel',goal:'İki sekonderi eş polariteli paralel bağla. A−B çıkışını ölç.',topology:'parallel',probes:['A','B'],expected:12,explain:'Eş fazörler paralelde gerilim olarak toplanmaz. Gerçek yük paylaşımı bu ideal modelde hesaplanmaz.'}
 ].map(t=>Object.freeze({...t,probes:Object.freeze(t.probes)})));
 const faults=Object.freeze([
 {id:'missing-phase',kind:'motor',title:'Eksik faz bağlantısı',target:'star',reason:'incomplete',wires:[['L1','U1'],['L2','V1'],['U2','V2'],['V2','W2']]},
 {id:'delta-overvoltage',kind:'motor',title:'Etikete uymayan sargı gerilimi',target:'star',reason:'overvoltage',wires:[['L1','U1'],['L2','V1'],['L3','W1'],['U1','W2'],['V1','U2'],['W1','V2']]},
 {id:'opposed-parallel',kind:'transformer',title:'Sekonder polarite uyuşmazlığı',target:'parallel',reason:'opposed-parallel',wires:[['L','P1'],['N','P2'],['A','X1'],['A','Y2'],['B','X2'],['B','Y1']]},
 {id:'isolation-bridge',kind:'transformer',title:'Primer–sekonder izolasyon ihlali',target:'aiding',reason:'isolation',wires:[['L','P1'],['N','P2'],['A','X1'],['X2','Y1'],['Y2','B'],['L','X1']]}
 ,{id:'source-bridge',kind:'motor',title:'Kaynak fazları arasında köprü',target:'star',reason:'source-short',wires:[['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2'],['L1','L2']]}
 ,{id:'secondary-output-short',kind:'transformer',title:'Çıkış düğümlerinde köprü',target:'aiding',reason:'output-short',wires:[['L','P1'],['N','P2'],['A','X1'],['X2','Y1'],['Y2','B'],['A','B']]}
 ].map(x=>Object.freeze({...x,wires:Object.freeze(x.wires.map(p=>Object.freeze(p)))})));
 const diagnosisOptions=Object.freeze([{id:'incomplete',label:'Eksik bağlantı'},{id:'overvoltage',label:'Sargı aşırı gerilimi'},{id:'opposed-parallel',label:'Zıt polariteli paralel kaynaklar'},{id:'isolation',label:'Galvanik izolasyon ihlali'},{id:'source-short',label:'Kaynak uçları kısa devresi'},{id:'output-short',label:'Çıkış uçları kısa devresi'}].map(Object.freeze));
 const hints=Object.freeze({
 'source-bridge':Object.freeze(['Kaynak fazlarının ayrı düğümler olduğunu kontrol et.','L1 ve L2 arasında doğrudan iletken yol var mı?','Sanal devrede L1–L2 köprüsünü kaldır ve yıldız bağlantısını koru.']),
 'secondary-output-short':Object.freeze(['Çıkış uçlarının farklı düğümlerde olması gerekir.','A ve B arasında doğrudan iletkeni ara.','Sanal devrede A–B köprüsünü kaldır ve seri toplam bağlantıyı koru.']),
 'missing-phase':Object.freeze(['Kaynak fazlarının her biri sargı uçlarına ulaşıyor mu?','L1, L2 ve L3 düğümlerinin U, V, W sargılarıyla ilişkisini karşılaştır.','Eksik L3–W1 bağlantısını tamamla; ortak yıldız düğümünü koru.']),
 'delta-overvoltage':Object.freeze(['Sargı anma gerilimini hesaplanan gerilimle karşılaştır.','400 V hat geriliminde yıldızda yaklaşık 231 V, üçgende 400 V sargı gerilimi oluşur.','Sanal enerji kapalıyken 230/400 V etiket için ileri yönlü yıldız hedefini kur.']),
 'opposed-parallel':Object.freeze(['Aynı iki düğüme bağlı sekonder fazörlerinin yönlerini incele.','X ve Y sekonderlerinin noktalı uçları aynı düğüme gitmeli.','A düğümünde X1 ve Y1, B düğümünde X2 ve Y2 olacak şekilde sanal bağlantıyı düzelt.']),
 'isolation-bridge':Object.freeze(['Primer ve sekonder düğüm kümeleri birbirinden ayrılmalı.','Kaynak uçlarından sekonder uçlarına uzanan iletkeni ara.','L–X1 köprüsünü kaldır; seri toplam sekonder bağlantısını koru.'])
 });
 function diagnose(id,choice){const f=faults.find(x=>x.id===id);return !!f&&diagnosisOptions.some(x=>x.id===choice)&&f.reason===choice;}
 function hint(id,index){const h=hints[id];return Number.isInteger(index)&&index>=0&&h&&index<h.length?h[index]:null;}
 const sequences=Object.freeze([
 {id:'motor-two-stage',kind:'motor',title:'Motor · iki aşamalı arıza teşhisi',stages:Object.freeze(['missing-phase','delta-overvoltage'])},
 {id:'transformer-two-stage',kind:'transformer',title:'Transformatör · iki aşamalı arıza teşhisi',stages:Object.freeze(['isolation-bridge','opposed-parallel'])}
 ].map(Object.freeze));
 function completeFault(m,id,prediction,evidence,progress){const f=faults.find(x=>x.id===id);if(!f||!progress||progress.correct!==true||!Number.isInteger(progress.tries)||progress.tries<1||!Number.isInteger(progress.hints)||progress.hints<0||progress.hints>3)return null;const r=grade(m,f.target,prediction,evidence);if(!r.passed)return null;return Object.freeze({id,kind:f.kind,tries:progress.tries,hints:progress.hints,measured:r.measured,prediction,error:r.error});}
 // Historical experiment report: optional path evidence must match the measured circuit.
 const issuedReports=new WeakSet(),activeAttempts=new WeakMap(),inspectionOwners=new WeakMap(),comparisonOwners=new WeakMap(),captureOwners=new WeakMap(),liveCaptures=new WeakMap();
 function experimentReport(m,attempt,prediction,evidence,progress){
  if(!attempt||activeAttempts.get(m)!==attempt||captureOwners.get(evidence)!==attempt)return null;
  const result=completeFault(m,attempt.id,prediction,evidence,progress);if(!result)return null;
  const f=faults.find(x=>x.id===result.id),t=task(f.target),snapshot=new m.constructor(m.kind);
  if(m.kind==='motor')snapshot.configure(m.config);
  for(const wire of m.wires)snapshot.connect(wire.a,wire.b);
  let conductor=null,conductorStatus='not-recorded';
  if(progress.inspection||progress.comparison){
   conductorStatus='not-verified';
   if(progress.inspection&&progress.comparison&&inspectionOwners.get(progress.inspection)===attempt&&comparisonOwners.get(progress.comparison)===attempt){
    // Current wires retain their original IDs in the signature. Replay checks topology;
    // compare the saved off-state signature to the exact current circuit with power off.
    const offSignature=JSON.stringify([m.kind,m.config,m.wires,false]);
    const c=replayRepair(snapshot,attempt,progress.inspection,progress.comparison.red,progress.comparison.black);
    if(c.ok&&progress.comparison.signature===offSignature&&c.beforeConnected===progress.comparison.beforeConnected&&c.afterConnected===progress.comparison.afterConnected&&JSON.stringify(c.beforePath)===JSON.stringify(progress.comparison.beforePath)&&JSON.stringify(c.afterPath)===JSON.stringify(progress.comparison.afterPath)){
      conductor=Object.freeze({red:c.red,black:c.black,beforeConnected:c.beforeConnected,afterConnected:c.afterConnected,beforePath:c.beforePath,afterPath:c.afterPath});conductorStatus='verified';
    }
   }
  }
  const report=Object.freeze({...result,diagnosis:f.reason,topology:t.topology,red:evidence.red,black:evidence.black,conductorStatus,conductor});issuedReports.add(report);return report;
 }
 // Historical report selection and comparison; never a live reading.
 function selectReports(history,kind='all',proof='all'){
  if(!['all','motor','transformer'].includes(kind)||!['all','verified','not-verified','not-recorded'].includes(proof))return [];
  return (Array.isArray(history)?history:[]).filter(r=>r&&faults.some(f=>f.id===r.id&&f.kind===r.kind)&&(kind==='all'||r.kind===kind)&&(proof==='all'||r.conductorStatus===proof));
 }
 function compareReports(previous,current){
  if(!previous||!current||previous.id!==current.id||previous.kind!==current.kind||previous.red!==current.red||previous.black!==current.black||![previous.measured,current.measured,previous.error,current.error,previous.tries,current.tries,previous.hints,current.hints].every(Number.isFinite))return null;
  return Object.freeze({id:current.id,rmsDelta:current.measured-previous.measured,absoluteErrorDelta:Math.abs(current.error)-Math.abs(previous.error),triesDelta:current.tries-previous.tries,hintsDelta:current.hints-previous.hints});
 }
 function reportJSON(history,kind='all',proof='all'){
  return JSON.stringify({schema:'dts-lab-session-report-v1',historical:true,educationalOnly:true,filters:{kind,proof},reports:selectReports(history,kind,proof)},null,2)+'\n';
 }
 // Immutable, side-effect-free handoff for ANA-owned artifact storage.
 // The existing project store accepts circuit projects, not report envelopes.
 // Never open a picker, write a file, or claim a successful save here.
 function prepareReportExport(history,kind='all',proof='all'){
  const rows=selectReports(history,kind,proof);
  if(!rows.length||rows.length>32||rows.some(r=>!issuedReports.has(r)))return null;
  const text=reportJSON(rows,kind,proof);
  let bytes=0;for(const c of text){const n=c.codePointAt(0);bytes+=n<128?1:n<2048?2:n<65536?3:4;}
  if(bytes>256*1024)return null;
  return Object.freeze({schema:'dts-lab-report-export-v1',reportSchema:'dts-lab-session-report-v1',suggestedName:'DTS-LAB-'+kind+'-'+proof+'-deney-raporu.json',mimeType:'application/json',encoding:'utf-8',byteLength:bytes,reportCount:rows.length,text,writePolicy:'new-file-only',saved:false});
 }
 function competency(history,kind){
 const relevant=faults.filter(f=>!kind||f.kind===kind),latest=new Map();
 for(const r of Array.isArray(history)?history:[]){if(!r||!relevant.some(f=>f.id===r.id&&f.kind===r.kind)||!Number.isInteger(r.tries)||r.tries<1||!Number.isInteger(r.hints)||r.hints<0||r.hints>3)continue;latest.set(r.id,r);}
 return Object.freeze({total:relevant.length,completed:latest.size,independent:[...latest.values()].filter(r=>r.tries===1&&r.hints===0).length,assisted:[...latest.values()].filter(r=>r.tries!==1||r.hints!==0).length});
 }
 const diagnosticPairs=Object.freeze({
 'missing-phase':Object.freeze(['L3','W1',false]),
 'delta-overvoltage':Object.freeze(['U1','W2',true]),
 'opposed-parallel':Object.freeze(['A','Y2',true]),
 'isolation-bridge':Object.freeze(['L','X1',true]),
 'source-bridge':Object.freeze(['L1','L2',true]),
 'secondary-output-short':Object.freeze(['A','B',true])
 });
 // Read-only virtual external conductor connectivity; not a resistance measurement.
 function inspectFault(m,attempt,red,black){
  const f=faults.find(x=>x.id===attempt?.id);
  if(!f||m.kind!==f.kind)return {ok:false,reason:'kind'};
  if(m.energized)return {ok:false,reason:'power'};
  if(activeAttempts.get(m)!==attempt)return {ok:false,reason:'changed'};
  if(attempt.signature!==signature(m)||m.status().reason!==f.reason)return {ok:false,reason:'changed'};
  const p=diagnosticPairs[f.id];
  if(!((red===p[0]&&black===p[1])||(red===p[1]&&black===p[0])))return {ok:false,reason:'probes'};
  const path=T.analyze(m.terminals,m.wires).path(red,black),connected=path!==null;
  if(connected!==p[2])return {ok:false,reason:'unexpected'};
  const observation=Object.freeze({ok:true,id:f.id,red,black,connected,terminals:Object.freeze(path?path.terminals.slice():[]),signature:attempt.signature});inspectionOwners.set(observation,attempt);return observation;
 }
 // Verify a repaired external conductor path against the original off-state observation.
 function compareRepair(m,attempt,before,red,black){
  if(!attempt||activeAttempts.get(m)!==attempt)return {ok:false,reason:'missing'};
  if(m.energized)return {ok:false,reason:'power'};
  if(!before||inspectionOwners.get(before)!==attempt)return {ok:false,reason:'missing'};
  const r=replayRepair(m,attempt,before,red,black);if(r.ok)comparisonOwners.set(r,attempt);return r;
 }
 function replayRepair(m,attempt,before,red,black){
  const f=faults.find(x=>x.id===attempt?.id);
  if(!f||m.kind!==f.kind)return {ok:false,reason:'kind'};
  if(m.energized)return {ok:false,reason:'power'};
  if(!before?.ok||before.id!==f.id||before.signature!==attempt.signature)return {ok:false,reason:'missing'};
  if(!((red===before.red&&black===before.black)||(red===before.black&&black===before.red)))return {ok:false,reason:'probes'};
  const original=new m.constructor(f.kind),loaded=loadFault(original,f.id);
  if(!loaded.ok||loaded.signature!==attempt.signature)return {ok:false,reason:'missing'};
  const baseline=inspectFault(original,loaded,before.red,before.black);
  if(!baseline.ok||baseline.connected!==before.connected||JSON.stringify(baseline.terminals)!==JSON.stringify(before.terminals))return {ok:false,reason:'missing'};
  const s=m.status(),t=task(f.target);
  if(!s.ready||s.topology!==t.topology||(t.direction&&s.direction!==t.direction)||(f.kind==='motor'&&(m.config.supply!==t.supply||m.config.plate!==t.plate)))return {ok:false,reason:'topology'};
  const path=T.analyze(m.terminals,m.wires).path(before.red,before.black),connected=path!==null;
  if(connected===baseline.connected)return {ok:false,reason:'unchanged'};
  return Object.freeze({ok:true,id:f.id,red:before.red,black:before.black,beforeConnected:baseline.connected,afterConnected:connected,beforePath:baseline.terminals,afterPath:Object.freeze(path?path.terminals.slice():[]),signature:signature(m)});
 }
 function loadFault(m,id){
  const f=faults.find(x=>x.id===id);if(!f||m.kind!==f.kind)return {ok:false,reason:'kind'};
  if(m.energized)return {ok:false,reason:'power'};
  const t=task(f.target),apply=b=>{b.reset();if(t.kind==='motor')b.configure({supply:t.supply,plate:t.plate});for(const p of f.wires)b.connect(...p);};
  const check=new m.constructor(f.kind);apply(check);if(check.status().reason!==f.reason||check.status().ready)return {ok:false,reason:'fixture'};
  apply(m);const attempt=Object.freeze({ok:true,id,target:f.target,initialReason:m.status().reason,signature:signature(m)});activeAttempts.set(m,attempt);return attempt;
 }
 function task(id){const t=tasks.find(t=>t.id===id);if(!t)throw Error('Bilinmeyen görev');return t;}
 function signature(m){return JSON.stringify([m.kind,m.config,m.wires,m.energized]);}
 function capture(m,id,red,black){
  const t=task(id),s=m.status();
  if(m.kind!==t.kind)return {ok:false,reason:'kind'};
  if(!s.energized||!s.ready)return {ok:false,reason:'power'};
  if(s.topology!==t.topology||(t.direction&&s.direction!==t.direction)||(t.kind==='motor'&&(m.config.supply!==t.supply||m.config.plate!==t.plate)))return {ok:false,reason:'topology'};
  if(red!==t.probes[0]||black!==t.probes[1])return {ok:false,reason:'probes'};
  const r=V.measure(m,red,black);
  if(!r.ok||Math.abs(r.rms-t.expected)>1e-7)return {ok:false,reason:'measurement'};
  const observation=Object.freeze({ok:true,id,signature:signature(m),red,black,rms:r.rms,angle:r.angleDeg,sameNet:r.sameNet});const owner=activeAttempts.get(m);if(owner)captureOwners.set(observation,owner);liveCaptures.set(observation,{bench:m,revision:m.revision});return observation;
 }
 function grade(m,id,prediction,evidence){
  const t=task(id);
  if(typeof prediction!=='number'||!Number.isFinite(prediction)||prediction<0)return {passed:false,reason:'prediction'};
  const provenance=liveCaptures.get(evidence);if(!provenance||provenance.bench!==m||provenance.revision!==m.revision||!evidence?.ok||evidence.id!==id||evidence.signature!==signature(m))return {passed:false,reason:'stale'};
  const fresh=capture(m,id,evidence.red,evidence.black);
  if(!fresh.ok||fresh.rms!==evidence.rms||fresh.angle!==evidence.angle||fresh.sameNet!==evidence.sameNet)return {passed:false,reason:'stale'};
  // 1% prediction tolerance or 0.1 V for rounding, only educational grading.
  const error=prediction-fresh.rms,tolerance=Math.max(.1,.01*fresh.rms);
  return {passed:Math.abs(error)<=tolerance,reason:Math.abs(error)<=tolerance?'correct':'prediction-difference',error,tolerance,measured:fresh.rms,explain:t.explain};
 }
 return Object.freeze({tasks,faults,sequences,diagnosticPairs,inspectFault,compareRepair,completeFault,experimentReport,selectReports,compareReports,reportJSON,prepareReportExport,competency,diagnosisOptions,diagnose,hint,loadFault,capture,grade,signature});
});
