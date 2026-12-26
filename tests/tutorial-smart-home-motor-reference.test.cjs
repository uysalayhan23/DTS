'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),{createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs');
const root=path.resolve(__dirname,'..'),clone=v=>JSON.parse(JSON.stringify(v));
let L,m;
const lesson=(prefix,n)=>L.byId[prefix+'-outline-'+String(n).padStart(3,'0')];
const types=l=>l.project.components.map(c=>c.typeId);
test.before(async()=>{const r=createTutorialRuntime(root);m=await r.ctx.DTSTutorialBootstrap.ensure();await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;});
function reference(l){
 const id=l.id;
 assert.equal(l.kind,'quiz',id+' concept lesson cannot present unrelated wiring');
 assert.equal(l.project.referenceOnly,true,id);
 assert.equal(l.project.wires.length,0,id);assert.equal(l.steps.length,0,id);
 assert.equal(l.practiceGuide.method,'reference-only',id);
 assert.equal(l.practiceGuide.steps.length,4,id);
 assert.equal(l.beginnerSteps.length,4,id);
 for(const [i,rx] of [/tahmin/i,/kanıt/i,/neden/i,/(kendini değerlendir|öz değerlendirme)/i].entries())assert.match(l.beginnerSteps[i],rx,id);
 assert.equal(l.practiceGuide.physicalTestAccepted,false,id);
 assert.equal(l.pedagogyReview.windowsVisualAcceptance,false,id);
 assert.ok(l.quiz.options[l.quiz.answer],id);
 assert.ok(!/hangi temel teknik ilke doğrudur/i.test(l.quiz.question),id+' generic quiz');
 const p=clone(l.project);p.tutorialLesson.phase='rebuild';p.tutorialLesson.step=0;
 const first=p.components[0]?.id||'X';
 assert.equal(m.canStart(p,{c:first,p:'L'}),false,id);
 assert.equal(m.beforeWire(p,{c:first,p:'L'},{c:first,p:'N'}).ok,false,id);
}
test('099–101 RF distribution cards carry topic-specific receiving and distribution equipment',()=>{
 const a=lesson('installation-systems',99),b=lesson('installation-systems',100),c=lesson('installation-systems',101);
 for(const l of [a,b,c])reference(l);
 assert.equal(types(a).filter(t=>t==='satellite-dish').length,2);
 assert.ok(types(a).includes('television'));assert.ok(types(a).includes('antenna-distributor'));
 assert.ok(types(b).includes('satellite-dish'));assert.equal(types(b).filter(t=>t==='satellite-receiver').length,2);
 assert.ok(types(c).includes('tutorial-multiswitch'));assert.ok(types(c).includes('tutorial-tv-outlet'));
 assert.ok(![a,b,c].some(l=>l.quiz.options.join(' ').includes('PE her durumda nötr')));
 assert.equal(new Set([a,b,c].map(l=>l.quiz.question)).size,3);
});
test('102–112 smart home cards have topic-specific questions and KNX references, not unrelated power wiring',()=>{
 const qs=new Set();
 for(let i=102;i<=112;i++){const l=lesson('installation-systems',i);reference(l);assert.ok(types(l).some(t=>t.startsWith('knx-')),l.id);qs.add(l.quiz.question);}
 assert.equal(qs.size,11);
});
test('113–114 one-line diagrams no longer show unrelated bell circuits',()=>{
 const a=lesson('installation-systems',113),b=lesson('installation-systems',114);
 for(const l of [a,b]){reference(l);assert.ok(!types(l).some(t=>t.startsWith('bell-')),l.id);}
 assert.ok(types(a).some(t=>t.startsWith('knx-')));
 assert.ok(types(b).some(t=>/^(supply|mcb)-[13]p$/.test(t)));
 assert.notEqual(a.quiz.question,b.quiz.question);
});
test('013–016 special motors show matching reference-only equipment instead of three-phase reverse wiring',()=>{
 for(let n=13;n<=16;n++){const l=lesson('motor-special',n);reference(l);assert.ok(!types(l).includes('motor-3p'),l.id);assert.ok(types(l).includes(n===16?'motor-1p':'tutorial-synchronous-motor'),l.id);}
});
test('B110/B129 motor and B128 one-line analytical data and graph checks are preserved after correction',()=>{
 const rows=[['motor-special',13,'batch110Practice','sync'],['motor-special',14,'batch110Practice','electrical'],['motor-special',15,'batch129Practice','speed'],['motor-special',16,'batch129Practice','slip'],['installation-systems',113,'batch128Practice','graph'],['installation-systems',114,'batch128Practice','symbol']];
 for(const [prefix,n,k,model] of rows){const l=lesson(prefix,n),b=l[k];assert.equal(b.model,model,l.id);for(const [inputs,expected] of b.scenarios)assert.equal(b.observe(...inputs),expected,l.id);assert.equal(b.inspect(clone(l.project)).match,true,l.id);const p=clone(l.project);p.wires.push({id:'incorrect',from:{c:p.components[0].id,p:'L'},to:{c:p.components[0].id,p:'N'}});assert.equal(b.inspect(p).match,false,l.id);}
});
test('010–012 repaired single-phase motor cards still retain callable B110 analytical scenarios',()=>{
 for(const n of [10,11,12]){const l=lesson('motor-special',n),b=l.batch110Practice;assert.equal(typeof b.observe,'function',l.id);for(const [inputs,expected] of b.scenarios)assert.equal(b.observe(...inputs),expected,l.id);}
});
test('stale saved reference lessons cannot energize unrelated native graphs, ordinary projects unaffected',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),ctx={window:{}};
 for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js','tutorial-components.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
 const defs=require('../dist/symbols.js').prepareLibrary(require('../dist/design-library.js').extend([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components])),byId=Object.fromEntries(defs.map(x=>[x.id,x])),sim=require('../dist/simulation.js');
 const ordinary=clone(L.byId['motor-forward-reverse-2'].project);
 delete ordinary.tutorialLesson;ordinary.components.find(c=>c.id==='startF').state=true;
 const normal=sim.solve(ordinary,byId,{now:1000});
 assert.equal(normal.blocked,false);assert.equal(ordinary.components.find(c=>c.id==='motor')._active,true);
 const ids=[...Array.from({length:16},(_,i)=>'installation-systems-outline-'+String(i+99).padStart(3,'0')),...Array.from({length:4},(_,i)=>'motor-special-outline-'+String(i+13).padStart(3,'0'))];
 for(const id of ids){const p=clone(ordinary);p.tutorialLesson={id,phase:'demo',step:0};for(const c of p.components){c._active=true;c._motorRPM=1500;}const result=sim.solve(p,byId,{now:1000});assert.equal(result.blocked,true,id);assert.equal(result.reason,'reference-only',id);assert.ok(p.components.every(c=>!c._active&&c._motorRPM===undefined),id);}
});
