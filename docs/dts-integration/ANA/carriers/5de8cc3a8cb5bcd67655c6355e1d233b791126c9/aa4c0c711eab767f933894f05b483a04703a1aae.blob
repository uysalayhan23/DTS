// Actual-source closure tests, using minimal virtual pin-graph fixtures.
// No Windows/Edge or full catalog acceptance implied.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
function run(conductors,arduino){
 const marker="})(typeof window==='undefined'?globalThis:window);";
 function expose(src,expr){
  if(!src.includes(marker))throw Error('closure marker missing');
  const root={DTSArduinoExamples:{catalog:[]}};
  return new Function('window','module',src.replace(marker,'root.__test='+expr+';'+marker)+'\nreturn window.__test;')(root,undefined);
 }
 const c=expose(conductors,'({thermalSeparateNets,sc147NetConflict})');
 const a=expose(arduino,'({graph,sc147AdcSample})');
 let pass=0,fail=[];
 const check=(name,condition)=>{if(condition)pass++;else fail.push(name)};
 const ep=(c,p)=>({c,p}), wire=(a,ap,b,bp,extra={})=>({from:ep(a,ap),to:ep(b,bp),...extra});
 const proj=(id,wires,components=[])=>({tutorialLesson:{id},wires,components,junctions:[]});
 for(const id of ['sensor-analog-apps-outline-031','sensor-analog-apps-outline-085','sensor-analog-apps-outline-032']){
  const ptc=id.endsWith('032');
  const p=proj(id,[wire('g1','P','s1','1'),wire('s1','2','u1',ptc?'2':'3'),wire('r2','2','u1',ptc?'3':'2')]);
  check(id+' canonical sensor lead',c.thermalSeparateNets(p,ep('s1','2'),ep('u1',ptc?'2':'3')));
  check(id+' supply bridge blocked',!c.thermalSeparateNets(p,ep('g1','P'),ep('g1','M')));
  check(id+' sensing/reference bridge blocked',!c.thermalSeparateNets(p,ep('s1','2'),ep('r2','2')));
  check(id+' output bridge blocked',!c.thermalSeparateNets(p,ep('u1','1'),ep(ptc?'u1':'rg',ptc?'7':'2')));
  if(ptc)check(id+' second input/output bridge blocked',!c.thermalSeparateNets(p,ep('u1','5'),ep('u1','7')));
 }
 check('unrelated thermal lesson untouched',c.thermalSeparateNets(proj('other',[]),ep('g1','P'),ep('g1','M')));
 const defs={'arduino-bench-supply':{arduinoRole:'bench-supply',pins:['P','M'].map(id=>({id}))},'arduino-lm35':{arduinoDefault:25,pins:['VCC','GND','AO'].map(id=>({id}))},'arduino-uno':{pins:['5V','GND','A0','3V3','VIN'].map(id=>({id}))}};
 const parts=[{id:'ps',typeId:'arduino-bench-supply',dcVoltage:5},{id:'s1',typeId:'arduino-lm35',mq07Lm35Model:true,arduinoValue:25},{id:'u1',typeId:'arduino-uno'}];
 const links=[wire('ps','P','s1','VCC'),wire('ps','M','s1','GND'),wire('ps','P','u1','5V'),wire('ps','M','u1','GND'),wire('s1','AO','u1','A0')];
 const member=(id,p)=>({c:{id},p:{id:p}});
 for(const id of ['sensor-analog-apps-src-05','sensor-analog-apps-outline-030','electronic-component-basics-outline-027']){
  const p=proj(id,links.map(w=>({...w})),parts.map(c=>({...c}))), b=p.components[2];
  check(id+' AO/5V bridge blocked',c.sc147NetConflict(p,[member('s1','AO'),member('ps','P')]));
  check(id+' AO/GND bridge blocked',c.sc147NetConflict(p,[member('s1','AO'),member('ps','M')]));
  check(id+' AO/A0 allowed',!c.sc147NetConflict(p,[member('s1','AO'),member('u1','A0')]));
  check(id+' 25C ADC',a.sc147AdcSample(p,defs,a.graph(p,defs),b)===51&&b._mq07Lm35AdcValid===true);
  p.components[1].arduinoValue=50;
  check(id+' 50C ADC',a.sc147AdcSample(p,defs,a.graph(p,defs),b)===102);
  p.wires=p.wires.slice(0,4);
  check(id+' AO open',a.sc147AdcSample(p,defs,a.graph(p,defs),b)===0&&b._mq07Lm35AdcValid===false);
  p.wires.push(wire('s1','AO','u1','A0',{mechanical:true}));
  check(id+' mechanical wire not conductive',a.sc147AdcSample(p,defs,a.graph(p,defs),b)===0&&b._mq07Lm35AdcValid===false);
  p.wires=links;
  check(id+' restored',a.sc147AdcSample(p,defs,a.graph(p,defs),b)===102&&b._mq07Lm35AdcValid===true);
 }
 check('unrelated LM35 scope untouched',!c.sc147NetConflict(proj('other',[]),[member('s1','AO'),member('ps','P')]));
 return {pass,fail};
}
const read=name=>fs.readFileSync(path.join(__dirname,'..','dist',name),'utf8');
const result=run(read('conductors.js'),read('arduino-runtime.js'));
assert.deepEqual(result.fail,[]); console.log(result.pass+' targeted temperature-outline checks PASS');
