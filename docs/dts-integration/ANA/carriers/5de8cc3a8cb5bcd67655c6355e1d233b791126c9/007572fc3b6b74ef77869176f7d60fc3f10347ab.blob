const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root={};const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js'])new Function('window','module',read(n))(root,undefined);
function check(L,source,ids){
 const root={};new Function('window','module',source)(root,undefined);const S=root.CCSSensors;
 let pass=0,fail=[];const ck=(n,v)=>{if(v)pass++;else fail.push(n)};
 const d={id:'sensor-hall',kind:'sensor',sensorPrinciple:'magnetic',sensingRange:10,pins:[]};
 const w=(a,ap,b,bp,extra={})=>({from:{c:a,p:ap},to:{c:b,p:bp},...extra});
 for(const id of ids){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),c=p.components.find(x=>x.id==='s1'),orig=p.wires.slice();
  c.state=true;c.sensing.target='none';ck(id+' no target despite stale manual state',S.actuated(c,d)===false);
  c.sensing.target='magnet';c.sensing.distance=10;c.sensing.offset=0;ck(id+' boundary ON',S.actuated(c,d)===true);
  c.sensing.distance=10.1;ck(id+' outside OFF',S.actuated(c,d)===false);
  c.sensing.distance=5;c.sensing.offset=7;ck(id+' misalignment OFF',S.actuated(c,d)===false);
  c.sensing.offset=0;c.sensing.target='plastic';ck(id+' plastic OFF',S.actuated(c,d)===false);
  c.sensing.target='magnet';c.sensing.distance=null;ck(id+' invalid saved distance OFF',S.actuated(c,d)===false);
  c.sensing.distance=5;ck(id+' restored magnet ON',S.actuated(c,d)===true);
  ck(id+' canonical wiring',S.hallWiring?.(p)===true);
  ck(id+' BK forced high rejected',S.hallWiring?.(p,{c:'g1',p:'P'},{c:'s1',p:'BK'})===false);
  ck(id+' NO bypass rejected',S.hallWiring?.(p,{c:'ka1',p:'13'},{c:'ka1',p:'14'})===false);
  ck(id+' BK-to-return rejected',S.hallWiring?.(p,{c:'s1',p:'BK'},{c:'g1',p:'M'})===false);
  p.wires=[...orig,w('g1','P','k1','A1')];ck(id+' saved bridge rejected',S.hallWiring?.(p)===false);
  p.wires=orig.filter(x=>x.from.p!=='BK');ck(id+' open fault allowed',S.hallWiring?.(p)===true);
  p.wires=[...orig,{from:{c:'g1',p:'P'},to:{j:'j1'}},{from:{j:'j1'},to:{c:'h1',p:'X1'}}];ck(id+' junction bypass rejected',S.hallWiring?.(p)===false);
  p.wires=[...orig,w('g1','P','h1','X1',{mechanical:true})];ck(id+' mechanical excluded',S.hallWiring?.(p)===true);
  ck(id+' independent load fault guide',l.beginnerSteps.some(x=>x.includes('K1 çekebilir ama H1 yanmaz'))&&l.quiz.answer===0);
 }
 const unrelated={state:true,sensing:{target:'none'}};ck('non-lesson manual mode unchanged',S.actuated(unrelated,d)===true);
 return {pass,fail};
}
const result=check(root.DTSTutorialLessons,read('sensors.js'),["sensor-analog-apps-src-07","sensor-analog-apps-outline-035","sensor-analog-apps-outline-037","sensor-analog-apps-outline-039","sensor-analog-apps-outline-083","sensor-analog-apps-outline-112","sensor-analog-apps-outline-129"]);assert.deepEqual(result.fail,[]);console.log(result.pass+' Hall target and independent net checks PASS');
