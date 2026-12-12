const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","components.js","device-behavior.js","library.js","v20.js","acs800.js","simulation.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(L,S,D,Sim,lib){
 let pass=0;const ck=(n,v)=>{if(!v)throw Error(n);pass++},ep=(c,p)=>({c,p}),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const [id,type,mode] of [["sensor-analog-apps-outline-049","sensor-diffuse","diffuse"],["sensor-analog-apps-outline-084","sensor-through-beam","barrier"],["sensor-analog-apps-outline-131","sensor-retroreflective","retro"]]){
 const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),c=p.components.find(x=>x.id==='s1'),d=lib.find(x=>x.id===type),orig=p.wires.slice();
 ck(id+' five parts seven wires',p.components.length===5&&orig.length===7&&l.steps.length===7);
 ck(id+' actual optical catalog',c.typeId===type&&d.sensorPrinciple==='optical'&&eq(d.pins.map(x=>x.id),['BN','BU','BK']));
 ck(id+' scoped wiring',S.proximityMode(p)==='relay'&&S.proximityWiring(p));
 const status=()=>S.detect(c,d),links=(v=24,cut)=>Sim.conductingPairs(c,d,new Map(),new Set(D.supply(c,d,{at:(_,pin)=>pin===cut?[]:[{domain:'g',type:'dc',leg:pin==='BN'?'+':'0',volts:v}]})==='ok'&&S.actuated(c,d)?[c.id]:[]));
 ck(id+' far OFF',eq(links(),[])&&status().lightReturned===(mode!=='diffuse'));
 c.sensing.distance=20;ck(id+' near BK ON',eq(links(),[['BN','BK']]));
 ck(id+' optical mode event',status().beamInterrupted===(mode!=='diffuse')&&status().lightReturned===(mode==='diffuse'));
 ck(id+' scoped graphic',S.markup(c,d).includes('data-optical-mode="'+mode+'"'));
 ck(id+' correct fixture',mode==='diffuse'?!S.markup(c,d).includes('data-optical-fixture'):S.markup(c,d).includes('data-optical-fixture="'+mode+'"'));
 c.sensing.offset=7;ck(id+' lateral OFF',eq(links(),[]));c.sensing.offset=0;
 c.sensing.target='none';c.state=true;ck(id+' stale manual OFF',eq(links(),[]));
 ck(id+' no ghost target',!S.markup(c,d).includes('data-sensor-target'));
 c.sensing.target='reflector';ck(id+' reflector distinction',S.actuated(c,d)===(mode==='diffuse'));
 c.sensing.target='plastic';c.sensing.distance=null;ck(id+' invalid coordinate OFF',!status().opticalValid&&eq(links(),[]));
 c.sensing.distance=20;ck(id+' restored ON',eq(links(),[['BN','BK']]));
 ck(id+' BN open OFF',eq(links(24,'BN'),[]));ck(id+' BU open OFF',eq(links(24,'BU'),[]));ck(id+' zero supply OFF',eq(links(0),[]));
 ck(id+' BK bridge blocked',!S.proximityWiring(p,ep('s1','BK'),ep('g1','P')));
 ck(id+' relay bypass blocked',!S.proximityWiring(p,ep('ka1','13'),ep('ka1','14')));
 p.wires=orig.filter(w=>w.from.p!=='BK');ck(id+' open signal permitted',S.proximityWiring(p));
 ck(id+' distinct explanation',l.quiz.answer===0&&l.pedagogyReview.opticalModeGuide.includes(mode.toUpperCase())&&l.explanation.includes('üretici kalibrasyonu'));
 }
 return pass;
}
console.log(check(root.DTSTutorialLessons,root.CCSSensors,root.DTSDeviceBehavior,root.CCSSimulation,root.COMPONENT_LIBRARY)+' optical mode lesson checks PASS');
