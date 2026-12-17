'use strict';
function verify(w){
  const D=w.DTSLabDiagnostics,T=w.DTSLabTransformerDiagnostics;
  let n=0;
  function check(v,msg){if(!v)throw Error(msg);n++;}
  function rejects(fn){try{fn();return false;}catch{return true;}}
  function observed(id){let s=D.create(id);s=D.measure(s,'resistance');s=D.measure(D.energize(s),'voltage');return D.measure(D.run(s),'running');}
  for(const id of D.ids){
    const s=observed(id),g=D.grade(s,id).state;
    check(g.solved,'complete evidence');
    check(!D.measure(g,'voltage').solved,'new voltage revokes diagnosis');
    check(!D.measure(g,'running').solved,'new running evidence revokes diagnosis');
    const r=D.revoke(g);check(!r.solved&&g.solved,'immutable revocation');
    check(r.evidence.running.rpm===g.evidence.running.rpm,'preserve readings');
    check(D.grade(r,id).state.solved,'regrade');
    check(rejects(()=>D.repair(D.stop(r))),'repair requires valid credit');
    if(id!=='healthy'){
      const fix=D.repair(D.stop(g));check(fix.id==='healthy'&&fix.repaired&&!fix.solved,'new healthy baseline');
      check(Object.keys(fix.evidence).length===0,'repair clears evidence');
      check(D.grade(fix,'healthy').status==='missing','no unmeasured verification');
      let v=D.measure(fix,'resistance');v=D.measure(D.energize(v),'voltage');v=D.measure(D.run(v),'running');
      check(D.grade(v,'healthy').state.solved,'verified after fresh evidence');
      check(Math.abs(v.evidence.running.rpm-D.reference().rpm)<1e-7,'healthy reference restored');
    }
  }
  for(const c of T.cases){
    const session=new T.Session(c.id);session.inspect();const allowed=session.start();const m=session.measure(),s=T.waveScales(m);
    if(!allowed){check(s===null,'blocked no fabricated wave');}
    else{
      check(!!s,'actual recorded wave');
      check(s.common===(m.units[0]===m.units[1]),'matching unit policy');
      for(let i=0;i<2;i++)check(s.peaks[i]===Math.max(...m.wave[i].map(Math.abs)),'actual sampled peak');
      if(s.common)check(s.scales[0]===s.scales[1]&&s.scales[0]===Math.max(...s.peaks),'common scale retains ratio');
      else check(s.scales.every((x,i)=>x===(s.peaks[i]||1)),'different units independent');
    }
    check(session.grade(c.id)==='correct','existing diagnosis retained');
    session.stop();session.repair();session.inspect();check(session.start(),'healthy restart');const healthy=session.measure(),scale=T.waveScales(healthy);
    check(!!scale,'healthy wave available');check(session.grade('healthy')==='correct'&&session.status().verified,'fresh verification');
    if(c.family==='wiring'){check(scale.common,'both channels voltage');check(scale.peaks[1]<scale.peaks[0],'secondary not visually amplified');}
  }
  const sample={wave:[[100,0,-100],[10,0,-10]],units:['V','V'],periodMs:20};
  check(T.waveScales(sample).scales[1]===100,'ten to one voltage ratio');
  check(T.waveScales({...sample,units:['V','A']}).scales[1]===10,'different units separate');
  check(T.waveScales({...sample,wave:[[0,0],[0,0]]}).scales.every(x=>x===1),'zero scale guard');
  for(const bad of [null,{...sample,periodMs:0},{...sample,units:['V','W']},{...sample,wave:[[1],[2]]},{...sample,wave:[[1,2],[3]]},{...sample,wave:[[1,NaN],[2,3]]}])check(T.waveScales(bad)===null,'invalid trace rejected');
  return n;
}
if(typeof module!=='undefined'&&module.exports){
  const dist='../dist/tutorial-labs-';
  console.log('LAB diagnostic assertions: '+verify({DTSLabDiagnostics:require(dist+'diagnostics-model.js'),DTSLabTransformerDiagnostics:require(dist+'transformer-diagnostics-model.js')}));
}
