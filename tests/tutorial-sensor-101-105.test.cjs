'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),ctx={window:{}},id=n=>'sensor-analog-apps-outline-'+n,copy=v=>JSON.parse(JSON.stringify(v)),part=(p,c)=>p.components.find(x=>x.id===c),ep=(c,p)=>({c,p});
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]));
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js'),conductors=require('../dist/conductors.js'),solve=p=>sim.solve(p,byId,{now:1000});
let r,m,L;
test.before(async()=>{r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();L=r.ctx.DTSTutorialLessons;assert.deepEqual(r.errors,[]);});
for(const [n,types,re] of [[101,['sensor-laser-distance','sensor-level-analog','proximity'],/doğruluk.*tekrarlanabilirlik.*çözünürlük.*histerezis/is],[102,['proximity','sensor-pt100','sensor-level-analog'],/menzil.*ortam.*PNP.*NPN.*NO.*NC/is]])test(n+' reference concepts, actual catalogue and native stale graph',()=>{
 const l=L.byId[id(n)],p=copy(l.project);assert.equal(l.kind,'quiz');assert.equal(p.referenceOnly,true);assert.equal(p.wires.length,0);assert.equal(p.junctions.length,0);assert.equal(l.steps.length,0);
 assert.deepEqual(p.components.map(c=>c.typeId),types);assert.deepEqual(Array.from(l.materials,c=>c.typeId),types);assert.ok(p.components.every(c=>byId[c.typeId]&&!byId[c.typeId].catalogHidden));for(let i=1;i<p.components.length;i++)assert.ok(p.components[i-1].x+byId[types[i-1]].w+20<=p.components[i].x);
 assert.match(l.explanation,re);assert.match(l.explanation,/canlı elektriksel ölçüm yapılmaz/i);assert.equal(solve(p).reason,'reference-only');
 for(const referenceOnly of [true,false]){const stale=copy(L.byId['sensor-analog-apps-outline-089'].project);part(stale,'s1').sensing={target:'metal',distance:150,range:400,offset:0,auto:false};assert.equal(solve(stale).blocked,false);assert.equal(part(stale,'h1')._active,true);stale.tutorialLesson.id=id(n);stale.referenceOnly=referenceOnly;assert.equal(solve(stale).reason,'reference-only');assert.ok(stale.components.every(c=>!c._active&&!c._powered));assert.ok(stale.wires.every(w=>!w._active));}
});
for(const [n,type,target,near,far,range] of [[103,'photoeye','plastic',12,80,40],[104,'sensor-hall','magnet',4,24,12]])test(n+' authentic target, wrong type, missing supply and separated loads',()=>{
 const p=copy(L.byId[id(n)].project),s=part(p,'s1'),g=part(p,'g1'),h=part(p,'h1'),k=part(p,'k1'),ka=part(p,'ka1');assert.equal(s.typeId,type);assert.equal(p.wires.length,7);assert.equal(L.byId[id(n)].steps.length,7);assert.equal(g.dcVoltage,24);
 const expect=on=>{assert.equal(solve(p).blocked,false);assert.equal(!!k._active,on);assert.equal(!!h._active,on)};
 const set=(d=near,t=target)=>{s.sensing={target:t,distance:d,range,offset:0,auto:false};};
 set(far);expect(false);set();expect(true);set(far);expect(false);set();s.state=true;s.sensing.target='none';expect(false);set(near,n===103?'liquid':'plastic');expect(false);
 for(const [key,v] of [['distance',null],['distance',String(near)],['range',null],['offset',null],['target','invalid'],['offset',100]]){set();s.sensing[key]=v;expect(false);}
 set();for(const pin of ['BN','BU','BK']){const w=p.wires;p.wires=w.filter(w=>![w.from,w.to].some(e=>e.c==='s1'&&e.p===pin));expect(false);p.wires=w;expect(true);}
 g.sourceEnabled=false;expect(false);g.sourceEnabled=true;g.dcVoltage=0;expect(false);g.dcVoltage=24;expect(true);
 const orig=p.wires;for(const pin of ['X1','X2']){p.wires=orig.filter(w=>![w.from,w.to].some(e=>e.c==='h1'&&e.p===pin));assert.equal(solve(p).blocked,false);assert.equal(k._active,true);assert.equal(h._active,false);}p.wires=orig;expect(true);
 p.wires=orig.map(w=>({...w,from:w.from.c==='g1'?{...w.from,p:w.from.p==='P'?'M':'P'}:w.from,to:w.to.c==='g1'?{...w.to,p:w.to.p==='P'?'M':'P'}:w.to}));assert.equal(solve(p).blocked,true);p.wires=orig;expect(true);
 for(const [obj,key,value] of [[s,'sensorOutput','NPN'],[s,'contactModes',{output:'NC'}],[ka,'contactModes',{main:'NC'}],[s,'typeId','proximity']]){const old=obj[key];obj[key]=value;assert.equal(solve(p).blocked,true);assert.equal(!!h._active,false);if(old===undefined)delete obj[key];else obj[key]=old;expect(true);}
 const bridge={id:'forged',from:ep('g1','P'),to:ep('h1','X1'),role:'MEASURE',probeLead:true};assert.equal(conductors.check(p,byId,bridge.from,bridge.to).ok,false);p.wires=[...orig,bridge];assert.equal(solve(p).blocked,true);p.wires=orig;expect(true);
});
test('105 real NTC/PTC independent series dividers, parallel voltmeters, negatives',()=>{
 const l=L.byId[id(105)],p=copy(l.project),g=part(p,'g1'),ntc=part(p,'ntc'),ptc=part(p,'ptc'),vn=part(p,'vN'),vp=part(p,'vP');
 assert.equal(l.kind,'wiring');assert.equal(p.wires.length,10);assert.equal(l.steps.length,10);assert.equal(ntc.typeId,'sensor-ntc');assert.equal(ptc.typeId,'sensor-ptc');assert.equal(g.dcVoltage,24);
 for(const [t,n,v] of [[25,11.994,2.182],[60,4.778,4.643],[25,11.994,2.182]]){ntc.temperature=ptc.temperature=t;assert.equal(solve(p).blocked,false);assert.ok(Math.abs(vn._voltageValue-n)<.02);assert.ok(Math.abs(vp._voltageValue-v)<.02);}
 const orig=p.wires;
 for(const [cid,meter,other,expected] of [['ntc',vn,vp,2.182],['ptc',vp,vn,11.994]]){
  p.wires=orig.filter(w=>![w.from,w.to].some(e=>e.c===cid&&e.p==='2')||[w.from,w.to].some(e=>e.c===meter.id));assert.equal(solve(p).blocked,false);assert.equal(meter._voltageValue,0);assert.ok(Math.abs(other._voltageValue-expected)<.02);
  p.wires=orig.filter(w=>![w.from,w.to].some(e=>e.c===meter.id&&e.p==='1'));assert.equal(solve(p).blocked,false);assert.equal(meter._voltageValue,undefined);assert.ok(Math.abs(other._voltageValue-expected)<.02);
 }
 p.wires=orig;g.sourceEnabled=false;solve(p);assert.equal(vn._voltageValue,0);assert.equal(vp._voltageValue,0);g.sourceEnabled=true;g.dcVoltage=0;solve(p);assert.equal(vn._voltageValue,0);assert.equal(vp._voltageValue,0);g.dcVoltage=24;
 ntc.temperature=null;assert.equal(solve(p).reason,'temperature-selection-invalid-model');assert.equal(vn._voltageValue,undefined);ntc.temperature=25;assert.equal(solve(p).blocked,false);
 for(const [a,b] of [[ep('g1','P'),ep('g1','M')],[ep('ntc','1'),ep('ptc','1')],[ep('g1','P'),ep('ntc','1')]]){assert.equal(conductors.check(p,byId,a,b).ok,false);p.wires=[...orig,{id:'bad',from:a,to:b,role:'MEASURE',probeLead:true}];assert.equal(solve(p).blocked,true);assert.equal(vn._voltageValue,undefined);p.wires=orig;}
 const stale=copy(L.byId['sensor-analog-apps-outline-086'].project);part(stale,'s1').sensing={target:'metal',distance:2,range:4,offset:0,auto:false};assert.equal(solve(stale).blocked,false);stale.tutorialLesson.id=id(105);assert.equal(solve(stale).blocked,true);assert.equal(part(stale,'h1')._active,false);
});
test('101–105 distinct four-stage inquiry, prior ideal models and accurate open/rebuild',async()=>{
 const opened=[];r.ctx.DTSStudio={load(p){opened.push(copy(p))}};r.ctx.setTimeout=()=>0;r.ctx.DTSEditor.getProject=()=>null;
 for(let n=101;n<=105;n++){const l=L.byId[id(n)];assert.equal(l.beginnerSteps.length,4);for(const [i,rx] of [/^Tahmin/i,/^Kanıt/i,/^Neden-sonuç/i,/^Öz değerlendirme/i].entries())assert.match(l.beginnerSteps[i],rx);assert.deepEqual(Array.from(l.practiceGuide.steps),Array.from(l.beginnerSteps));assert.equal(l.meb.appLearningGoal,l.learningGoal);assert.equal(l.meb.outcome.status,'unverified');assert.equal(l.pedagogyReview.physicalAcceptance,false);assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);
  await m.open(id(n));const p=opened.at(-1);assert.equal(p.tutorialLesson.id,id(n));assert.deepEqual(p.components.map(c=>c.typeId),Array.from(l.project.components,c=>c.typeId));assert.equal(p.wires.length,l.project.wires.length);
  if(n>=103){const b=l[n===104?'batch126Practice':'batch125Practice'];assert.equal(b.inspect(l.project).match,true);const altered=copy(l.project);altered.wires.pop();assert.equal(b.inspect(altered).match,false);assert.ok(b.inspect(altered).missing.length);assert.equal(typeof b.historicalInspect,'function');assert.equal(b.historicalInspect(l.project).match,false);for(const [args,v] of b.scenarios){const val=b.observe(...args);if(typeof v==='number')assert.ok(Math.abs(val-v)<1e-8);else assert.equal(val,v);}const q=copy(l.project);q.tutorialLesson.phase='rebuild';q.wires=[];assert.equal(m.canStart(q,l.steps[0].from),true);assert.equal(m.beforeWire(q,l.steps[0].from,l.steps[0].to).ok,true);}
 }
 assert.equal(new Set(Array.from({length:5},(_,i)=>L.byId[id(101+i)].quiz.question)).size,5);
});
