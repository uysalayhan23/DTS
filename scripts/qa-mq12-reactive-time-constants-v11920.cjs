'use strict';
// Real native solver, read-only canonical lessons. Not a physical time calibration.
const QA=require('./qa-tutorial-1655-simulation-v11920.cjs');
const Solver=require('../dist/simulation.js');
const CAP_IDS=['electronic-component-basics-outline-012','electronic-component-basics-outline-106','electronic-component-basics-outline-126','electronic-component-basics-outline-130'];
const IND_IDS=['workshop-safety-mechanics-outline-049','workshop-safety-mechanics-outline-127','workshop-safety-mechanics-outline-130'];
function run({L=QA.curriculum(),defs=QA.catalog(),solver=Solver}={}){
 const lessons=[];
 for(const id of [...CAP_IDS,...IND_IDS]){
  const l=L.lessons.find(x=>x.id===id);if(!l)throw Error('missing canonical '+id);
  const before=JSON.stringify(l.project),p=structuredClone(l.project);
  // These seven reviewed fixtures have a maintained selector or a pushbutton,
  // direct terminal wiring, and the voltage probe pair across the reactive element.
  // Do not infer a parallel discharge path merely from a resistor ID or label.
  const sw=p.components.find(c=>['push-no','selector-no'].includes(c.typeId));
  const reactive=p.components.find(c=>['capacitor','reactor'].includes(defs[c.typeId]?.kind));
  const wired=(a,ap,b,bp)=>p.wires.some(w=>w.role!=='MEASURE'&&w.kind!=='mechanical'&&((w.from?.c===a&&w.from?.p===ap&&w.to?.c===b&&w.to?.p===bp)||(w.from?.c===b&&w.from?.p===bp&&w.to?.c===a&&w.to?.p===ap)));
  const lead=(m,port)=>p.components.find(c=>['test-probe-red','test-probe-black'].includes(c.typeId)&&p.wires.some(w=>((w.from?.c===m.id&&w.from?.p===port&&w.to?.c===c.id&&w.to?.p==='PLUG')||(w.to?.c===m.id&&w.to?.p===port&&w.from?.c===c.id&&w.from?.p==='PLUG'))));
  const voltmeters=p.components.filter(c=>defs[c.typeId]?.kind==='multimeter'&&c.meterPosition===4);
  const meter=voltmeters.find(c=>{const red=lead(c,'V'),black=lead(c,'COM');return red?.probeTarget?.c===reactive?.id&&red?.probeTarget?.p==='1'&&black?.probeTarget?.c===reactive?.id&&black?.probeTarget?.p==='2'});
  const ammeter=p.components.find(c=>defs[c.typeId]?.kind==='multimeter'&&c.meterPosition===9);
  const resistors=p.components.filter(c=>defs[c.typeId]?.kind==='resistor');
  const r=resistors.find(c=>wired(c.id,'2',reactive?.id,'1'));
  if(!sw||!r||!reactive||!meter)throw Error('missing R + C/L + actual voltage probe pair '+id);
  const kind=defs[reactive.typeId].kind,nominal=kind==='capacitor'?r.resistance*reactive.capacitance:reactive.inductance/r.resistance;
  const parallel=kind==='capacitor'?resistors.filter(x=>x!==r&&((wired(x.id,'1',reactive.id,'1')&&wired(x.id,'2',reactive.id,'2'))||(wired(x.id,'1',reactive.id,'2')&&wired(x.id,'2',reactive.id,'1')))):[];
  if(parallel.some(x=>!Number.isFinite(x.resistance)||x.resistance<=0))throw Error('invalid discharge resistor '+id);
  const conductance=parallel.reduce((g,x)=>g+1/x.resistance,0),meterTau=kind==='capacitor'?1e7*reactive.capacitance:null;
  const effectiveOffTauS=kind==='capacitor'?reactive.capacitance/(1/1e7+conductance):null;
  const samples=[];
  for(let t=0;t<=10000;t+=100){sw.state=t>0&&t<=400;
   const out=solver.solve(p,defs,{now:t});if(!out.stable||out.blocked||out.shortCircuit||out.oscillating)throw Error('unstable '+id+' '+t);
   if([0,400,500,1000,10000].includes(t)){
    const reading=meter._meter?.value;
    if(!Number.isFinite(reading)||meter._meter?.warning)throw Error('invalid reactive voltage '+id+' '+t);
    samples.push({ms:t,reading,current:ammeter?ammeter._meter?.value:null,capacitorVoltage:kind==='capacitor'?Number(reactive._capacitorVoltage):null});
   }
  }
  const at=t=>samples.find(x=>x.ms===t),charged=at(400).reading,last=at(10000).reading;
  const measuredOffTauS=kind==='capacitor'&&charged>0&&last>0?(-9.6/Math.log(last/charged)):null;
  lessons.push({id,kind,controlType:sw.typeId,meterId:meter.id,seriesAmmeterId:ammeter?.id??null,releaseCurrentA:at(400).current,firstOffVoltageV:at(500).reading,nominalChargingOrLRTauS:nominal,highImpedanceMeterDischargeTauS:meterTau,explicitDischargeResistanceOhm:conductance>0?1/conductance:null,effectiveOffTauS,measuredOffTauS,startedReading:at(0).reading,releaseReading:charged,readingAfter10s:last,stablePhases:101,canonicalUnchanged:JSON.stringify(l.project)===before,restoration:'REVIEW'});
 }
 return {lessons,capacitors:lessons.filter(x=>x.kind==='capacitor').length,inductors:lessons.filter(x=>x.kind==='reactor').length,nativePhases:lessons.reduce((n,x)=>n+x.stablePhases,0),physicalCalibrationAccepted:false,fullAcceptance:'REVIEW'};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run,CAP_IDS,IND_IDS};
