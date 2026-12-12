const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');const root={};for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js'])new Function('window','module',read(n))(root,undefined);
function check(L,conductors,arduino,ids){
 const marker="})(typeof window==='undefined'?globalThis:window);";
 const expose=(s,expr)=>new Function('window','module',s.replace(marker,'root.test='+expr+';'+marker)+'\nreturn window.test;')({DTSArduinoExamples:{catalog:[]}},undefined);
 const A=expose(arduino,'({graph,sensor,reedSample:typeof reedSample==="function"?reedSample:null})');
 const C=expose(conductors,'({sc147Supply,sc147Rail,reedConflict:typeof reedConflict==="function"?reedConflict:null})');
 let pass=0,fail=[];const ck=(name,ok)=>{if(ok)pass++;else fail.push(name)};
 const defs={'arduino-bench-supply':{arduinoRole:'bench-supply',pins:['P','M'].map(id=>({id}))},'arduino-reed':{arduinoRole:'digital',id:'arduino-reed',pins:['VCC','GND','DO'].map(id=>({id}))},'arduino-uno':{pins:['5V','GND','D2','3V3','VIN','A0'].map(id=>({id}))}};
 const wire=(a,ap,b,bp,extra={})=>({from:{c:a,p:ap},to:{c:b,p:bp},...extra});
 const member=(c,p)=>({c:{id:c},p:{id:p}});
 for(const id of ids){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),b=p.components.find(c=>c.id==='u1'),s=p.components.find(c=>c.id==='s1'),ps=p.components.find(c=>c.id==='ps');
  const original=p.wires.slice(),sample=()=>{const g=A.graph(p,defs);return A.reedSample?A.reedSample(p,defs,g,b):g.find('s1|DO')===g.find('u1|D2')?A.sensor({c:s,d:defs[s.typeId],p:'DO'},'digital',{project:p,byId:defs,g,b}):0};
  ck(id+' correct rail',p.colorRoles['#8b5a2b']==='DC+'&&p.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P').every(w=>w.role==='DC+')&&C.sc147Supply(p,ps,defs[ps.typeId]));
  ck(id+' guide updated',l.quiz.question.includes('D2=0')&&l.beginnerSteps.some(x=>x.includes('HATA')));
  s.reedMagnet=64;ck(id+' valid LOW',sample()===0&&b._reedInputValid===true);
  s.reedMagnet=65;ck(id+' valid HIGH',sample()===1&&b._reedInputValid===true);
  s.reedMagnet=80;sample();p.wires=original.filter(w=>w.from.p!=='DO');ck(id+' DO open and live sensor',sample()===0&&b._reedInputValid===false&&s._mq07ReedDO===1);
  p.wires.push(wire('s1','DO','u1','D2',{mechanical:true}));ck(id+' mechanical not signal',sample()===0&&b._reedInputValid===false);
  p.wires=original;ck(id+' restored',sample()===1&&b._reedInputValid===true);
  p.wires=original.filter(w=>w.to.c!=='s1'||w.to.p!=='VCC');ck(id+' VCC open',sample()===0&&b._reedInputValid===false&&s._mq07ReedDO===0);
  p.wires=[...original,wire('ps','P','s1','DO')];ck(id+' DO short',sample()===0&&b._reedInputValid===false);
  p.wires=original;s.reedMagnet='';ck(id+' invalid slider',sample()===0&&b._reedInputValid===false);
  ck(id+' wire guard power',C.reedConflict?.(p,[member('ps','P'),member('s1','DO')])===true);
  ck(id+' wire guard signal',C.reedConflict?.(p,[member('s1','DO'),member('u1','D2')])===false);
 }
 return {pass,fail};
}
const r=check(root.DTSTutorialLessons,read('conductors.js'),read('arduino-runtime.js'),["sensor-analog-apps-src-06","sensor-analog-apps-outline-036","sensor-analog-apps-outline-038"]);assert.deepEqual(r.fail,[]);console.log(r.pass+' Reed targeted source checks PASS');
