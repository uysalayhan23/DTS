const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","components.js","device-behavior.js","library.js","v20.js","acs800.js","simulation.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(L,S,C,D,Sim,lib){
 let pass=0;const ck=(n,v)=>{if(!v)throw Error(n);pass++},ep=(c,p)=>({c,p}),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const d=lib.find(x=>x.id==='sensor-inductive-4wire-pnp');
 ck('actual catalog four pins',eq(d.pins.map(x=>x.id),['BN','BU','BK','WH']));
 ck('actual catalog complementary groups',d.dualSensor&&d.outputType==='PNP'&&d.contacts[0].normal==='NO'&&d.contacts[1].normal==='NC');
 for(const id of ['inductive-capacitive-3','bero-2']){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),c=p.components.find(x=>x.id==='s'),orig=p.wires.slice();
  ck(id+' 4 devices 6 wires 6 steps',p.components.length===4&&p.wires.length===6&&l.steps.length===6&&new Set(p.wires.map(x=>x.id)).size===6);
  ck(id+' independent canonical topology',S.proximityMode(p)==='dual'&&S.proximityWiring(p));
  ck(id+' catalog-valid endpoints',orig.every(w=>[w.from,w.to].every(e=>{const part=p.components.find(x=>x.id===e.c);const def=part?.typeId==='arduino-bench-supply'?{pins:[{id:'P'},{id:'M'}]}:lib.find(x=>x.id===part?.typeId);return def?.pins.some(x=>x.id===e.p)})));
  const supply=(v,cut)=>D.supply(c,d,{at:(_,pin)=>pin===cut?[]:[{domain:'g',type:'dc',leg:pin==='BN'?'+':'0',volts:v}]});
  const links=(v=24,cut)=>Sim.conductingPairs(c,d,new Map(),new Set(supply(v,cut)==='ok'?[c.id]:[]));
  ck(id+' far WH only',eq(links(),[['BN','WH']]));
  c.sensing.distance=4;ck(id+' boundary BK only',eq(links(),[['BN','BK']]));
  c.sensing.distance=2;ck(id+' near BK only',eq(links(),[['BN','BK']]));
  c.sensing.distance=4.1;ck(id+' outside WH only',eq(links(),[['BN','WH']]));
  c.sensing.distance=2;c.sensing.target='plastic';ck(id+' plastic WH only',eq(links(),[['BN','WH']]));
  c.sensing.target='none';c.state=true;ck(id+' no target stale state WH only',eq(links(),[['BN','WH']]));
  c.sensing.target='metal';c.sensing.offset=7;ck(id+' offset WH only',eq(links(),[['BN','WH']]));
  c.sensing.offset=0;ck(id+' restored BK only',eq(links(),[['BN','BK']]));
  ck(id+' BN open both OFF',eq(links(24,'BN'),[]));ck(id+' BU open both OFF',eq(links(24,'BU'),[]));ck(id+' zero supply both OFF',eq(links(0),[]));
  c.sensing.distance=8;ck(id+' NC also requires power',eq(links(24,'BU'),[]));
  for(const pin of ['BK','WH'])for(const rail of ['P','M'])ck(id+' '+pin+' '+rail+' bridge blocked',!S.proximityWiring(p,ep('s',pin),ep('g1',rail)));
  ck(id+' complementary outputs cannot bridge',!S.proximityWiring(p,ep('s','BK'),ep('s','WH')));
  ck(id+' loads cannot bridge',!S.proximityWiring(p,ep('h','X1'),ep('h2','X1')));
  p.wires=orig.filter(w=>w.from.p!=='WH');ck(id+' open NC fault permitted',S.proximityWiring(p));
  p.wires=[...orig,{from:ep('s','BK'),to:{j:'j1'}},{from:{j:'j1'},to:ep('s','WH')}];ck(id+' indirect bridge blocked',!S.proximityWiring(p));
  p.wires=orig;ck(id+' actual red load',p.components.some(x=>x.id==='h2'&&x.typeId==='lamp-red'));
  ck(id+' specific pedagogy',l.quiz.answer===0&&l.explanation.includes('NC çıkış')&&l.beginnerSteps.some(x=>x.includes('her iki gösterge')));
 }
 return pass;
}
console.log(check(root.DTSTutorialLessons,root.CCSSensors,root.CCSComponents,root.DTSDeviceBehavior,root.CCSSimulation,root.COMPONENT_LIBRARY)+' dual-output proximity checks PASS');
