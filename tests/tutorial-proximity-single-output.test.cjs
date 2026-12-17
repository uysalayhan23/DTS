const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js','sensors.js','components.js'])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(L,S,C){
 const rows=[["inductive-capacitive-1","proximity","metal",4,"pnp"],["inductive-capacitive-2","sensor-capacitive-npn","plastic",10,"npn"],["inductive-capacitive-4","sensor-capacitive-nc","liquid",10,"nc"],["bero-1","proximity","metal",4,"pnp"],["sensor-analog-apps-src-13","proximity","metal",4,"relay"],["sensor-analog-apps-outline-081","proximity","metal",4,"relay"],["sensor-analog-apps-outline-082","capacitive-detector","liquid",10,"relay"]];let pass=0;const ck=(n,v)=>{if(!v)throw Error(n);pass++},ep=(c,p)=>({c,p});
 for(const [id,type,target,range,mode] of rows){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),sid=mode==='relay'?'s1':'s',c=p.components.find(x=>x.id===sid),orig=p.wires.slice();
  const d={id:type,kind:'sensor',sensorPrinciple:type==='proximity'?'inductive':'capacitive',outputType:mode==='npn'?'NPN':'PNP',defaultContactMode:mode==='nc'?'NC':'NO',sensingRange:range,pins:['BN','BU','BK'].map(id=>({id})),w:100,h:80};
  const output=()=>C.contactStates(c,d,S.actuated(c,d)).output;
  ck(id+' canonical topology',S.proximityMode(p)===mode&&S.proximityWiring(p));
  ck(id+' far OFF detection',!S.actuated(c,d));ck(id+' far output',output()===(mode==='nc'));
  c.sensing.distance=range;ck(id+' boundary ON',S.actuated(c,d));ck(id+' near output',output()===(mode!=='nc'));
  c.sensing.distance=range+.1;ck(id+' outside OFF',!S.actuated(c,d));
  c.sensing.distance=range/2;c.sensing.target='plastic';ck(id+' plastic distinction',S.actuated(c,d)===(type!=='proximity'));
  c.sensing.target='wood';ck(id+' wood distinction',S.actuated(c,d)===(type!=='proximity'));
  c.sensing.target='liquid';ck(id+' liquid distinction',S.actuated(c,d)===(type!=='proximity'));
  c.sensing.target='none';c.state=true;ck(id+' stale manual OFF',!S.actuated(c,d));
  ck(id+' no ghost target',S.markup(c,d)==='');
  c.sensing.target=target;c.sensing.distance=null;ck(id+' malformed distance OFF',!S.actuated(c,d));
  c.sensing.distance=range/2;c.sensing.offset=7;ck(id+' offset OFF',!S.actuated(c,d));
  c.sensing.offset=0;ck(id+' restored target ON',S.actuated(c,d));
  ck(id+' forced BK high rejected',!S.proximityWiring(p,ep('g1','P'),ep(sid,'BK')));
  ck(id+' forced BK low rejected',!S.proximityWiring(p,ep('g1','M'),ep(sid,'BK')));
  p.wires=orig.filter(w=>w.from.p!=='BK'&&w.to.p!=='BK');ck(id+' open fault permitted',S.proximityWiring(p));
  p.wires=[...orig,{from:ep('g1','P'),to:{j:'j1'}},{from:{j:'j1'},to:ep(sid,'BK')}];ck(id+' saved junction bridge rejected',!S.proximityWiring(p));
  p.wires=[...orig,{from:ep('g1','P'),to:ep(sid,'BK'),mechanical:true}];ck(id+' mechanical excluded',S.proximityWiring(p));
  if(mode==='relay'){p.wires=orig;ck(id+' NO bypass rejected',!S.proximityWiring(p,ep('ka1','13'),ep('ka1','14')));}
  ck(id+' specific pedagogy',l.quiz.answer===0&&l.explanation.includes('üretici')&&l.beginnerSteps.some(x=>x.includes('BK kablosunu ayır')));
 }
 ck('unrelated manual mode',S.actuated({state:true,sensing:{target:'none'}},{id:'proximity',kind:'sensor',sensorPrinciple:'inductive',pins:[]}));
 ck('four-wire independent scope',S.proximityMode({tutorialLesson:{id:'inductive-capacitive-3'}})==='dual');
 return pass;
}
console.log(check(root.DTSTutorialLessons,root.CCSSensors,root.CCSComponents)+' single-output proximity checks PASS');
