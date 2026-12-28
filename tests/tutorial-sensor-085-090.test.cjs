'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),sensors=require('../dist/sensors.js');
const id=n=>'sensor-analog-apps-outline-0'+n,clone=v=>JSON.parse(JSON.stringify(v)),part=(p,c)=>p.components.find(x=>x.id===c),solve=p=>sim.solve(p,byId,{now:1000}),ep=(c,p)=>({c,p});
let r,m,L;
test.before(async()=>{r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[]);r.ctx.CCSSimulation=sim;r.ctx.DTSEditor.byId=byId;});
test('085 NTC 15/25/35, DCV polarity, open load sample preserves locked graph',()=>{
 const l=L.byId[id(85)],p=clone(l.project),u=part(p,'u1'),s=part(p,'s1'),v=part(p,'v1');
 for(const [temp,input,on] of [[15,9.289,false],[25,12,false],[35,14.541,true],[15,9.289,false]]){
  s.temperature=temp;assert.equal(solve(p).blocked,false);const x=u._ntcComparator;assert.ok(x);
  assert.ok(Math.abs(x.inputV-input)<.02);assert.ok(Math.abs(x.referenceV-12)<.02);
  assert.equal(x.lampCurrentA>.09,on);assert.ok(Math.abs(v._meter.value-x.outputV)<.02);
 }
 s.temperature=35;solve(p);const wires=JSON.stringify(p.wires),components=JSON.stringify(p.components);
 assert.equal(m.sampleNtcLampLoadOpen(p),true);assert.equal(JSON.stringify(p.wires),wires);assert.equal(JSON.stringify(p.components),components);
 assert.match(p.tutorialLesson.lastFeedback,/0\.0 mA/);
 for(const a of [ep('h1','X1'),ep('h1','X2')]){
  const original=p.wires;p.wires=original.filter(w=>![w.from,w.to].some(e=>e.c===a.c&&e.p===a.p));
  solve(p);assert.equal(u._ntcComparator.lampCurrentA,0);assert.ok(u._ntcComparator.gateV>10);
  assert.equal(m.sampleNtcLampLoadOpen(p),false);p.wires=original;
 }
 part(p,'v1-red').probeTarget=ep('g1','M');part(p,'v1-black').probeTarget=ep('u1','1');solve(p);assert.ok(v._meter.value< -21);
 part(p,'g1').sourceEnabled=false;solve(p);assert.equal(m.sampleNtcLampLoadOpen(p),false);
 assert.match(l.explanation,/25 °C/);assert.match(l.beginnerSteps[2],/kopuk yük/i);
});
for(const [n,near,far,range,type,loadPins] of [[86,2,8,4,'proximity',['X1','X2']],[89,150,1000,400,'ultrasonic-switch',['1','2']]])test(n+' valid target, missing/manual/malformed, supply and separate loads',()=>{
 const p=clone(L.byId[id(n)].project),s=part(p,'s1'),g=part(p,'g1');
 assert.equal(p.wires.length,7);assert.equal(s.typeId,type);
 const expect=(on)=>{assert.equal(solve(p).blocked,false);assert.equal(!!part(p,'k1')._active,on);assert.equal(!!part(p,'h1')._active,on)};
 const set=(distance=near)=>{s.sensing={target:'metal',distance,range,offset:0,auto:false};};
 set(far);expect(false);set();expect(true);set(far);expect(false);set();s.state=true;s.sensing.target='none';expect(false);
 for(const [k,bad] of [['distance',null],['distance',String(near)],['range',null],['offset',null],['target','invalid']]){set();s.sensing[k]=bad;expect(false);}
 set();s.sensing.offset=200;expect(false);
 if(n===89){set(20);expect(false);set(30);expect(true);}
 set();for(const pin of ['BN','BU','BK']){const orig=p.wires;p.wires=orig.filter(w=>![w.from,w.to].some(e=>e.c==='s1'&&e.p===pin));expect(false);p.wires=orig;expect(true);}
 g.dcVoltage=0;expect(false);g.dcVoltage=24;g.sourceEnabled=false;expect(false);g.sourceEnabled=true;expect(true);
 const orig=p.wires;for(const pin of loadPins){p.wires=orig.filter(w=>![w.from,w.to].some(e=>e.c==='h1'&&e.p===pin));assert.equal(solve(p).blocked,false);assert.equal(!!part(p,'k1')._active,true);assert.equal(!!part(p,'h1')._active,false);}
 p.wires=orig;expect(true);
 p.wires=orig.map(w=>({...w,from:w.from.c==='g1'?{...w.from,p:w.from.p==='P'?'M':'P'}:w.from,to:w.to.c==='g1'?{...w.to,p:w.to.p==='P'?'M':'P'}:w.to}));assert.equal(solve(p).blocked,true);assert.equal(!!part(p,'h1')._active,false);p.wires=orig;expect(true);
 s.contactModes={output:'NC'};assert.equal(solve(p).blocked,true);delete s.contactModes;expect(true);
 if(n===89){p.wires=orig.map(w=>w.from.c==='s1'&&w.from.p==='BK'?{...w,from:ep('s1','WH')}:w);assert.equal(solve(p).blocked,true);p.wires=orig;expect(true);}
 const bridge={id:'bad',from:ep('g1','P'),to:ep('h1',loadPins[0]),role:'MEASURE',probeLead:true};
 assert.equal(conductors.check(p,byId,bridge.from,bridge.to).ok,false);p.wires=[...orig,bridge];assert.equal(solve(p).blocked,true);assert.equal(!!part(p,'h1')._active,false);
 p.wires=orig;expect(true);
});
for(const [n,types] of [[87,['sensor-ntc','sensor-ptc','sensor-pt100']],[88,['ldr-gl5528','bpw34-photodiode','photoeye']],[90,['thermocouple','load-cell','tutorial-microphone']]])test(n+' relevant reference cards and stale native stop',()=>{
 const l=L.byId[id(n)],p=clone(l.project);assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);
 assert.deepEqual(p.components.map(c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,c=>c.typeId),types);assert.ok(types.every(t=>byId[t]));
 assert.equal(l.practiceGuide.method,'reference-only');assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.meb.appLearningGoal,l.learningGoal);
 const stale=clone(L.byId[id(89)].project);stale.tutorialLesson.id=id(n);stale.referenceOnly=false;stale.components.forEach(c=>c._active=true);
 assert.equal(solve(stale).reason,'reference-only');assert.ok(stale.components.every(c=>!c._active));
});
test('085–090 four inquiry steps and copied guide; 086 scope, 089 explicit unused WH',()=>{
 for(let n=85;n<=90;n++){const l=L.byId[id(n)];assert.equal(l.beginnerSteps.length,4);for(const [i,re] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],re);assert.deepEqual(Array.from(l.beginnerSteps),Array.from(l.practiceGuide.steps));}
 for(const n of [86,89]){const l=L.byId[id(n)],b=l.batch125Practice;assert.equal(b.inspect(l.project).match,true);const p=clone(l.project);p.wires.pop();assert.equal(b.inspect(p).match,false);}
 const b=L.byId[id(86)].batch125Practice;for(const a of [false,true])for(const c of [false,true]){assert.equal(b.observe('SERIES',a,c),a&&c);assert.equal(b.observe('PARALLEL',a,c),a||c);}
 assert.match(L.byId[id(86)].explanation,/tek.*sensör/is);assert.match(L.byId[id(86)].explanation,/00.*01.*10.*11/s);assert.match(L.byId[id(89)].explanation,/WH.*kullanılm/i);
});
