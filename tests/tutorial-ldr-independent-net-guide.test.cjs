const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root={};const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js'])new Function('window','module',read(n))(root,undefined);
function check(L,source,groups){
 const root={};new Function('window','module',source)(root,undefined);const S=root.CCSSensors;
 let pass=0,fail=[];const ck=(n,v)=>{if(v)pass++;else fail.push(n)};
 const ep=(c,p)=>({c,p}),wire=(a,ap,b,bp,extra={})=>({from:ep(a,ap),to:ep(b,bp),...extra});
 for(const [mode,ids] of Object.entries(groups))for(const id of ids){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),orig=p.wires.slice();
  ck(id+' scope',S.ldrMode?.(p)===mode);
  ck(id+' canonical',S.ldrWiring?.(p)===true);
  ck(id+' supply bridge',S.ldrWiring?.(p,ep('g1','P'),ep('g1','M'))===false);
  ck(id+' sense bypass',S.ldrWiring?.(p,ep('s1','1'),ep('s1','2'))===false);
  ck(id+' sense to return',S.ldrWiring?.(p,ep('s1','2'),ep('g1','M'))===false);
  ck(id+' same node allowed',S.ldrWiring?.(p,ep('s1','2'),ep('r1','1'))===true);
  if(mode!=='dim'){
   ck(id+' comparator inputs distinct',S.ldrWiring?.(p,ep('u1','2'),ep('u1','3'))===false);
   ck(id+' forced comparator output',S.ldrWiring?.(p,ep('u1','1'),ep('g1','P'))===false);
   ck(id+' output input short',S.ldrWiring?.(p,ep('u1','1'),ep('u1','3'))===false);
  }
  if(mode!=='compare'){
   ck(id+' gate drain bridge',S.ldrWiring?.(p,ep('q1','G'),ep('q1','D'))===false);
   ck(id+' drain source bridge',S.ldrWiring?.(p,ep('q1','D'),ep('q1','S'))===false);
   ck(id+' lamp bypass',S.ldrWiring?.(p,ep('h1','X1'),ep('h1','X2'))===false);
  }
  if(mode==='dark')ck(id+' output gate divider bypass',S.ldrWiring?.(p,ep('u1','1'),ep('q1','G'))===false);
  if(mode==='compare'){
   ck(id+' separate B output',S.ldrWiring?.(p,ep('u1','1'),ep('u1','7'))===false);
   ck(id+' intended B feedback',S.ldrWiring?.(p,ep('u1','7'),ep('u1','6'))===true);
  }
  p.wires=[...orig,wire('g1','P','s1','2')];ck(id+' imported bridge',S.ldrWiring?.(p)===false);
  p.wires=[...orig,{from:ep('g1','P'),to:{j:'J1'}},{from:{j:'J1'},to:ep('s1','2')}];ck(id+' junction bridge',S.ldrWiring?.(p)===false);
  p.wires=[...orig,wire('g1','P','s1','2',{mechanical:true})];ck(id+' mechanical excluded',S.ldrWiring?.(p)===true);
  p.wires=orig.filter(w=>!(w.from.c==='g1'&&w.from.p==='P'&&w.to.c==='s1'));ck(id+' open fault remains allowed',S.ldrWiring?.(p)===true);
  ck(id+' guide and quiz',l.pedagogyReview.ldrIndependentNetGuide?.includes(mode.toUpperCase())&&l.quiz.answer===0);
 }
 const p={tutorialLesson:{id:'unrelated'},wires:[wire('g1','P','g1','M')]};ck('unrelated guard unaffected',S.ldrWiring?.(p)===true);
 return {pass,fail};
}
const result=check(root.DTSTutorialLessons,read('sensors.js'),{"dark":["sensor-analog-apps-src-10","sensor-analog-apps-outline-050","sensor-analog-apps-outline-051"],"dim":["sensor-analog-apps-src-11","sensor-analog-apps-outline-052"],"compare":["opamp-apps-src-07","sensor-analog-apps-outline-054"]});assert.deepEqual(result.fail,[]);console.log(result.pass+' LDR independent node and guide checks PASS');
