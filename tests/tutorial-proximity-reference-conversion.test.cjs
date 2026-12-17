const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","components.js","device-behavior.js","library.js","v20.js","acs800.js","simulation.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(L,S,D,Sim,lib){
 const rows=[["sensor-analog-apps-outline-063","proximity","metal",4],["sensor-analog-apps-outline-064","capacitive-detector","plastic",10],["sensor-analog-apps-outline-125","capacitive-detector","liquid",10]];let pass=0;const ck=(n,v)=>{if(!v)throw Error(n);pass++},ep=(c,p)=>({c,p}),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const [id,type,target,range] of rows){
 const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),c=p.components.find(x=>x.id==='s'),orig=p.wires.slice(),d=lib.find(x=>x.id===type),h=lib.find(x=>x.id==='lamp-green');
 ck(id+' existing lesson identity',p.tutorialLesson.id===id&&p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson.phase==='demo');
 ck(id+' wiring not reference',l.kind==='wiring'&&!p.referenceOnly&&p.components.length===3&&p.wires.length===4&&l.steps.length===4);
 ck(id+' actual catalog terminals',eq(d.pins.map(x=>x.id),['BN','BU','BK'])&&eq(h.pins.map(x=>x.id),['X1','X2']));
 ck(id+' canonical nets',S.proximityMode(p)==='pnp'&&S.proximityWiring(p));
 const links=(v=24,cut)=>Sim.conductingPairs(c,d,new Map(),new Set(D.supply(c,d,{at:(_,pin)=>pin===cut?[]:[{domain:'g',type:'dc',leg:pin==='BN'?'+':'0',volts:v}]})==='ok'&&S.actuated(c,d)?[c.id]:[]));
 ck(id+' far OFF',eq(links(),[]));
 c.sensing.distance=range;ck(id+' boundary BK ON',eq(links(),[['BN','BK']]));
 c.sensing.distance=range+.1;ck(id+' outside OFF',eq(links(),[]));
 c.sensing.distance=range/2;c.sensing.target='metal';ck(id+' metal ON',eq(links(),[['BN','BK']]));
 for(const material of ['plastic','wood','liquid']){c.sensing.target=material;ck(id+' '+material,eq(links(),type==='proximity'?[]:[['BN','BK']]));}
 c.state=true;c.sensing.target='none';ck(id+' no stale manual target',eq(links(),[]));ck(id+' no ghost markup',S.markup(c,d)==='');
 c.sensing.target=target;c.sensing.offset=7;ck(id+' misaligned OFF',eq(links(),[]));c.sensing.offset=0;ck(id+' restored ON',eq(links(),[['BN','BK']]));
 ck(id+' BN open OFF',eq(links(24,'BN'),[]));ck(id+' BU open OFF',eq(links(24,'BU'),[]));ck(id+' zero supply OFF',eq(links(0),[]));
 ck(id+' BK high bridge refused',!S.proximityWiring(p,ep('s','BK'),ep('g1','P')));
 ck(id+' BK low bridge refused',!S.proximityWiring(p,ep('s','BK'),ep('g1','M')));
 p.wires=orig.filter(w=>w.from.p!=='BK');ck(id+' open output experiment permitted',S.proximityWiring(p));
 p.wires=orig.filter(w=>w.from.c!=='h');ck(id+' open return experiment permitted',S.proximityWiring(p));
 ck(id+' distinct learning content',l.quiz.answer===0&&l.explanation.includes('üretici kalibrasyonu')&&l.beginnerSteps.some(x=>x.includes('H1/X2')));
 }
 return pass;
}
console.log(check(root.DTSTutorialLessons,root.CCSSensors,root.DTSDeviceBehavior,root.CCSSimulation,root.COMPONENT_LIBRARY)+' proximity reference conversion checks PASS');
