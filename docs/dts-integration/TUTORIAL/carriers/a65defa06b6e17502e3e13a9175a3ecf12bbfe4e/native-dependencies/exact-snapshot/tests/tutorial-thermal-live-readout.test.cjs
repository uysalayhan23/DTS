'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const QA=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs'),Native=require('../dist/simulation.js'),Arduino=require('../dist/arduino-runtime.js'),B=require('../dist/device-behavior.js'),Lines=require('../dist/conductors.js');
const src=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8'),code=src.match(/\/\/ DTS_THERMAL_LESSON_READOUT_START([\s\S]*?)\/\/ DTS_THERMAL_LESSON_READOUT_END/)[1],model=new Function(code+';return thermalLessonReadout')();
const L=QA.curriculum(),defs=QA.catalog(),fresh=id=>structuredClone(L.byId[id].project),part=(p,id)=>p.components.find(c=>c.id===id),rows=(p,active=true,valid=true)=>Object.fromEntries(model(p,defs,active,valid,B,Lines).rows);
for(const [id,lo,hi] of [['sensor-analog-apps-src-01',15,35],['sensor-analog-apps-src-02',35,65]]){
 test(id+' readout reflects native load and model temperature, not a fixed display',()=>{
  const p=fresh(id);
  for(const [t,on] of [[lo,false],[hi,true],[lo,false]]){
   part(p,'s1').temperature=t;const result=Native.solve(p,defs,{now:1000});
   assert.equal(result.stable,true);const m=rows(p);
   assert.equal(m['H1 gösterge'],on?'Yanıyor':'Sönük');
   assert.equal(m['Termistör direnci'],B.output(part(p,'s1'),defs[part(p,'s1').typeId]).value.toLocaleString('tr-TR',{minimumFractionDigits:1,maximumFractionDigits:1})+' Ω');
  }
  assert.equal(rows(p,false)['H1 gösterge'],undefined);
 });
 test(id+' missing reference and gate lead do not yield a valid comparison display',()=>{
  for(const [c,pin] of [['r2','2'],['q1','G']]){
   const p=fresh(id);part(p,'s1').temperature=hi;
   p.wires=p.wires.filter(w=>![w.from,w.to].some(e=>e.c===c&&e.p===pin));Native.solve(p,defs,{now:1000});
   assert.equal(rows(p)['H1 gösterge'],undefined);
  }
 });
}
test('LM35 current ADC readout distinguishes true zero, temperature change and signal disconnection',()=>{
 const p=fresh('sensor-analog-apps-src-05');
 for(const [t,adc] of [[0,0],[25,51],[50,102],[125,256]]){
  part(p,'s1').arduinoValue=t;Arduino.tick(p,defs,{now:1000});
  assert.equal(rows(p)['A0 anlık ADC hesabı'],adc+' / 1023');
 }
 p.wires=p.wires.filter(w=>![w.from,w.to].some(e=>e.c==='s1'&&e.p==='AO'));Arduino.tick(p,defs,{now:1000});
 assert.equal(rows(p)['A0 anlık ADC hesabı'],undefined);
 assert.equal(rows(p,false)['AO–GND (model)'],undefined);
});
test('unrelated projects do not receive temperature lesson readout',()=>assert.equal(model({tutorialLesson:{id:'unrelated'}},defs,true,true,B,Lines),null));

const exerciseSource=src.match(/\/\/ DTS_THERMAL_EXERCISE_START([\s\S]*?)\/\/ DTS_THERMAL_EXERCISE_END/)[1],
 exercise=new Function(exerciseSource+';return {thermalLessonExercise,thermalPresetTarget}')();
for(const [id,key,values] of [
 ['sensor-analog-apps-src-01','temperature',[15,25,35]],
 ['sensor-analog-apps-src-02','temperature',[25,35,65]],
 ['sensor-analog-apps-src-05','arduinoValue',[0,25,50,100,125]]
]){
 test(id+' guided presets use the existing lesson sensor and preserve all wires',()=>{
  const p=fresh(id),original=structuredClone(p),ex=exercise.thermalLessonExercise(p);
  assert.deepEqual(ex.values,values);
  for(const value of values){
   const t=exercise.thermalPresetTarget(p,value,true);
   assert.equal(t.sensor,part(p,'s1'));assert.equal(t.field,key);assert.equal(t.value,value);
  }
  assert.deepEqual(p,original);
  assert.equal(exercise.thermalPresetTarget(p,values[0],false),null);
  assert.equal(exercise.thermalPresetTarget(p,999,true),null);
  p.components.push(structuredClone(part(p,'s1')));
  assert.equal(exercise.thermalPresetTarget(p,values[0],true),null);
 });
}
test('unknown lesson IDs are excluded from the guided temperature controls',()=>{
 for(const id of ['unrelated','toString','__proto__','constructor',null])assert.equal(exercise.thermalLessonExercise({tutorialLesson:{id}}),null);
});

const terminalSource=src.match(/\/\/ DTS_THERMAL_TERMINALS_START([\s\S]*?)\/\/ DTS_THERMAL_TERMINALS_END/)[1],terminalMap=new Function(terminalSource+';return thermalLessonTerminals')();
for(const [id,total,index] of [['sensor-analog-apps-src-01',17,3],['sensor-analog-apps-src-02',17,3],['sensor-analog-apps-src-05',5,4]]){
 test(id+' terminal guide traces actual catalogue pins and live graph',()=>{
  const p=fresh(id),before=structuredClone(p),items=terminalMap(p,defs,Lines);
  assert.equal(items.length,total);assert.ok(items.every(r=>r.state==='Bağlı'));assert.deepEqual(p,before);
  const r=items[index],match=w=>[w.from,w.to].some(e=>e.c===r.from.id&&e.p===r.from.pin)&&[w.from,w.to].some(e=>e.c===r.to.id&&e.p===r.to.pin);
  p.wires=p.wires.filter(w=>!match(w));assert.equal(terminalMap(p,defs,Lines)[index].state,'Açık');
 });
}
test('LM35 representative artwork preserves terminal coordinates and labels',()=>{
 const A=require('../dist/arduino-library.js'),d=A.components.find(c=>c.id==='arduino-lm35');
 assert.deepEqual(d.pins.map(p=>[p.id,p.x,p.y]),[['VCC',35,96],['AO',55,96],['GND',75,96]]);
 const art=A.art(d,{mq07Lm35Model:true});for(const word of ['VCC','OUT','GND','10 mV/°C'])assert.ok(art.includes(word));
});
