const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root={};const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js'])new Function('window','module',read(n))(root,undefined);
function check(L,sensorSource,numericSource,ids){
 const root={};for(const src of [sensorSource,numericSource])new Function('window','module',src)(root,undefined);
 const S=root.CCSSensors,N=root.DTSCurrentModel;
 const defs=Object.fromEntries([['arduino-bench-supply','arduino-bench-supply',['P','M']],['bpw34-photodiode','photodiode',['A','K']],['resistor','resistor',['1','2']],['meter-voltmeter','meter-v',['1','2']]].map(([id,kind,pins])=>[id,{id,kind,pins:pins.map(id=>({id})),...(kind==='photodiode'?{darkCurrentA:2e-9}:{}),...(id==='arduino-bench-supply'?{arduinoRole:'bench-supply'}:{})}]));
 let pass=0,fail=[],values=[];const ck=(n,v)=>{if(v)pass++;else fail.push(n)},ep=(c,p)=>({c,p});
 for(const id of ids){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),orig=p.wires.slice();
  ck(id+' actual circuit',l.kind==='wiring'&&p.components.length===4&&orig.length===5);
  const pd=p.components.find(c=>c.id==='pd'),r=p.components.find(c=>c.id==='r1'),v=p.components.find(c=>c.id==='v1');
  if(!pd||!r||!v)continue;
  ck(id+' canonical topology',S.photoReady?.(p)===true);
  const solve=()=>{const parent=new Map(),find=x=>{if(!parent.has(x))parent.set(x,x);while(parent.get(x)!==x)x=parent.get(x);return x},key=(c,p)=>JSON.stringify([c,p]);for(const w of p.wires)parent.set(find(key(w.from.c,w.from.p)),find(key(w.to.c,w.to.p)));const net={find,at:(c,p)=>{const n=find(key(c.id,p));return n===find(key('g1','P'))?[{domain:'g',type:'dc',leg:'+',volts:5}]:n===find(key('g1','M'))?[{domain:'g',type:'dc',leg:'0',volts:5}]:[]},faultDomains:new Set(),faultRoots:new Set()};return N.update(p,defs,net,{sampleOnly:true,now:1000})};
  for(const lux of [0,100,500,1000]){
   pd.illuminationLux=lux;solve();const expected=70e-6*lux/1000+2e-9,target=expected/(1/10000+1/1e7);
   ck(id+' lux '+lux+' numeric meter',Math.abs(v._voltageValue-target)<1e-9);
   ck(id+' lux '+lux+' reverse current readout',Math.abs(pd._currentValue-expected)<1e-12);
   ck(id+' lux '+lux+' KCL',Math.abs(r._currentValue+v._voltageValue/1e7-expected)<1e-12);
   values.push({id,lux,voltage:v._voltageValue,current:pd._currentValue});
  }
  ck(id+' short rejected',S.photoWiring?.(p,ep('pd','K'),ep('pd','A'))===false);
  ck(id+' resistor bypass rejected',S.photoWiring?.(p,ep('r1','1'),ep('r1','2'))===false);
  p.wires=orig.filter(w=>w.from.c!=='pd');ck(id+' open invalid',S.photoReady?.(p)===false);
  p.wires=orig.filter(w=>w.to.c!=='v1');ck(id+' meter invalid',S.photoReady?.(p)===false);
  p.wires=orig;pd.illuminationLux=-1;ck(id+' malformed lux invalid',S.photoReady?.(p)===false);
  pd.illuminationLux=1001;ck(id+' range invalid',S.photoReady?.(p)===false);
  pd.illuminationLux=100;ck(id+' restored',S.photoReady?.(p)===true);
  p.components.find(c=>c.id==='g1').dcVoltage=12;ck(id+' wrong supply invalid',S.photoReady?.(p)===false);
  ck(id+' unrelated probe not invented',l.quiz.answer===0&&l.explanation.includes('kalibre edilmiş BPW34 ölçümü değildir'));
 }
 return {pass,fail,values};
}
const result=check(root.DTSTutorialLessons,read('sensors.js'),read('current-model.js'),["electronic-component-basics-outline-028","electronic-component-basics-outline-113"]);assert.deepEqual(result.fail,[]);console.log(result.pass+' BPW34 native numeric and measurement checks PASS');
