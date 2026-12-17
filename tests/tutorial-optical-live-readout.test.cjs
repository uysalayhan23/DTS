'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const QA=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs'),Native=require('../dist/simulation.js'),Lines=require('../dist/conductors.js');
const src=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8'),code=src.match(/\/\/ DTS_OPTICAL_LESSON_START([\s\S]*?)\/\/ DTS_OPTICAL_LESSON_END/)[1];
const {opticalLesson,opticalPreset,opticalReadout}=new Function(code+';return {opticalLesson,opticalPreset,opticalReadout}')();
const L=QA.curriculum(),defs=QA.catalog(),fresh=id=>structuredClone(L.byId[id].project);
for(const [suffix,values,marker] of [['10',[100,1,100],'H1 gösterge'],['11',[10,100,1000],'Normalize parlaklık'],['12',[80,2,80],'H1 gösterge']]){
 test('optical '+suffix+' native solver values and actual terminal identities',()=>{
  const p=fresh('sensor-analog-apps-src-'+suffix),ex=opticalLesson(p),observed=[];
  for(const value of values){
   const target=opticalPreset(p,value,true);assert.ok(target);Object.assign(target.sensor,target.patch);
   const result=Native.solve(p,defs,{now:1000});assert.ok(result.stable&&!result.blocked&&!result.shortCircuit);
   const read=Object.fromEntries(opticalReadout(p,defs,Lines,true,true).rows);
   assert.ok(marker in read);observed.push(read[marker]);
  }
  if(suffix==='10'||suffix==='12')assert.deepEqual(observed,['Sönük','Yanıyor','Sönük']);
  else assert.ok(observed.map(x=>Number(x.replace(' %','').replace(',','.'))).every((v,i,a)=>i===0||v>a[i-1]));
  assert.equal(Object.fromEntries(opticalReadout(p,defs,Lines,false,true).rows)[marker],undefined);
 });
 test('optical '+suffix+' open signal path and invalid preset',()=>{
  const p=fresh('sensor-analog-apps-src-'+suffix),ex=opticalLesson(p);
  assert.equal(opticalPreset(p,9999,true),null);
  assert.equal(opticalPreset(p,ex.values[0],false),null);
  const target=opticalPreset(p,ex.values[1],true);Object.assign(target.sensor,target.patch);
  const route=ex.routes[suffix==='12'?2:3],match=w=>[w.from,w.to].some(e=>e.c===route[0]&&e.p===route[1])&&[w.from,w.to].some(e=>e.c===route[2]&&e.p===route[3]);
  assert.ok(p.wires.some(match));p.wires=p.wires.filter(w=>!match(w));Native.solve(p,defs,{now:1000});
  assert.equal(Object.fromEntries(opticalReadout(p,defs,Lines,true,true).rows)[marker],undefined);
 });
}
