'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm'),fs=require('node:fs');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),Digital=require('../dist/digital-ic-runtime-v11920.js');
const root=path.resolve(__dirname,'..'),ctx={window:{COMPONENT_LIBRARY:[]}};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/electronics-ics-v11920.js'),'utf8'),ctx);
const d=ctx.window.COMPONENT_LIBRARY.find(x=>x.id==='sn74hc148n');
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[]);});
const lesson=n=>L.byId['sensor-analog-apps-outline-'+n];
// TI SCLS109H section 5, PDIP16 top view; table 8-1.
const inputs=[10,11,12,13,1,2,3,4],outputs=[6,7,9,14,15];
const pins={1:'I4',2:'I5',3:'I6',4:'I7',5:'EI',6:'A2',7:'A1',8:'GND',9:'A0',10:'I0',11:'I1',12:'I2',13:'I3',14:'GS',15:'EO',16:'VCC'};
test('SN74HC148 PDIP pin labels agree with manufacturer numbering',()=>{
 for(const [pin,label] of Object.entries(pins))assert.equal(d.pins.find(p=>p.id===pin).label,pin+' · '+label);
});
test('SN74HC148 native output follows the manufacturer truth table for all masks, disabled and invalid supply',()=>{
 const c={id:'u'},levels={},net={dcVoltage(_c,a,b){return levels[a]===undefined||levels[b]===undefined?null:levels[a]-levels[b];}};
 for(const enabled of [false,true])for(let mask=0;mask<256;mask++){
  levels[8]=0;levels[16]=5;levels[5]=enabled?0:5;
  inputs.forEach((p,i)=>levels[p]=(mask&(1<<i))?0:5);
  const high=enabled?Math.floor(Math.log2(mask)):-1,valid=high>=0,code=valid?high:0;
  const expected=[...( [4,2,1].map(bit=>Number(!(code&bit))) ),Number(!valid),Number(!enabled||valid)];
  const sample=Digital.evaluate(c,d,net);
  assert.equal(sample.powered,true);
  assert.deepEqual(Object.keys(sample.outputs).map(Number),outputs);
  assert.deepEqual(outputs.map(p=>sample.outputs[p].logic),expected,'mask '+mask+' enabled '+enabled);
  assert.deepEqual(Digital.outputSeeds(c,d,net).map(x=>Number(x.pin)),outputs);
 }
 for(const v of [undefined,-5,24,0]){
  levels[16]=v;assert.equal(Digital.evaluate(c,d,net).powered,false);assert.deepEqual(Digital.outputSeeds(c,d,net),[]);
 }
});
test('056 and 057 teach the actual priority encoder without stale sensor materials',()=>{
 for(const n of ['056','057']){
  const l=lesson(n);
  assert.equal(l.kind,'quiz');assert.equal(l.project.wires.length,0);
  assert.deepEqual(JSON.parse(JSON.stringify(l.project.components.map(c=>[c.id,c.typeId]))),[['pg0','sn74hc148n']]);
  assert.deepEqual(JSON.parse(JSON.stringify(l.materials.map(m=>[m.componentId,m.typeId]))),[['pg0','sn74hc148n']]);
  assert.doesNotMatch([l.summary,l.explanation,l.learningGoal,...l.beginnerSteps,...l.practiceGuide.steps,...l.practiceGuide.observations].join(' '),/Endüktif|Kapasitif|Optik sensör/i);
  assert.match(l.explanation,/aktif düşük/i);assert.match(l.explanation,/I7/);
  assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.practiceGuide.physicalTestAccepted,false);
  for(const [i,re] of [/Tahmin/i,/Kanıt/i,/Neden-sonuç/i,/Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],re);
 }
});
test('068 distinguishes rotary encoder pulses and direction from priority logic',()=>{
 const l=lesson('068');assert.equal(l.kind,'quiz');assert.equal(l.project.wires.length,0);
 assert.deepEqual(JSON.parse(JSON.stringify(l.project.components.map(c=>c.typeId))),['encoder-incremental']);
 assert.match(l.explanation,/A.*B.*Z/);assert.match(l.explanation,/NPN/);assert.match(l.explanation,/açık kollektör/i);
 assert.match(l.explanation,/5–24 V/);assert.match(l.explanation,/100 PPR/);
 assert.match(l.quiz.options[l.quiz.answer],/A ve B/);
 for(const [i,re] of [/Tahmin/i,/Kanıt/i,/Neden-sonuç/i,/Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],re);
 assert.equal(l.practiceGuide.physicalTestAccepted,false);
});
test('053 and 059 inquiry and evaluation match the actual digital sensor circuits',()=>{
 for(const n of ['053','059']){
  const l=lesson(n);
  assert.equal(l.kind,'wiring');assert.equal(l.project.wires.length,n==='053'?8:6);
  for(const [i,re] of [/Tahmin/i,/Kanıt/i,/Neden-sonuç/i,/Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],re);
  assert.match(l.explanation,/D2/);assert.match(l.explanation,/D9/);
  assert.doesNotMatch([l.explanation,l.learningGoal,...l.beginnerSteps,...l.quiz.options].join(' '),/10 bit|24 VDC|Endüktif sensör/);
  assert.match(l.quiz.options[l.quiz.answer],/dönüş|akım yolu/i);
 }
});
