'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createTutorialRuntime}=require('./helpers/tutorial-runtime.cjs'),root=path.resolve(__dirname,'..');
const ctx={window:{}};
for(const f of ['library.js','electronics-library-v119.js','electronics-ics-v11920.js'])
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),ctx);
const defs=require('../dist/symbols.js').prepareLibrary([...ctx.window.COMPONENT_LIBRARY,...require('../dist/arduino-library.js').components]);
const byId=Object.fromEntries(defs.map(d=>[d.id,d])),sim=require('../dist/simulation.js');
const id=n=>'installation-grounding-outline-'+String(n).padStart(3,'0'),clone=p=>JSON.parse(JSON.stringify(p));
let L;
test.before(async()=>{const r=createTutorialRuntime(root),m=await r.ctx.DTSTutorialBootstrap.ensure();
 await m.ensureCurriculumLoaded();assert.deepEqual(r.errors,[]);L=r.ctx.DTSTutorialLessons;assert.equal(L._groundingRepair,true);});
// Reconstruct only ideal conductive connections, using actual authored wire
// endpoints and the same catalog conductingPairs used by the simulator.
function connectivity(p){
 const nodes=new Map(),links=new Map();
 const key=(c,p)=>c+'/'+p;
 for(const c of p.components){
  const d=byId[c.typeId];assert.ok(d,c.typeId);
  for(const pin of d.pins){nodes.set(key(c.id,pin.id),true);links.set(key(c.id,pin.id),new Set());}
 }
 function add(a,b){assert.ok(nodes.has(a)&&nodes.has(b),a+' / '+b);links.get(a).add(b);links.get(b).add(a);}
 for(const c of p.components)for(const [a,b] of sim.conductingPairs(c,byId[c.typeId],new Map(),new Set()))add(key(c.id,a),key(c.id,b));
 for(const w of p.wires)add(key(w.from.c,w.from.p),key(w.to.c,w.to.p));
 return (a,b)=>{const todo=[a],seen=new Set();while(todo.length){const n=todo.pop();if(n===b)return true;if(seen.has(n))continue;seen.add(n);todo.push(...(links.get(n)||[]));}return false;};
}
test('14 lessons retain teaching mode and explicit physical acceptance boundaries',()=>{
 const questions=new Set();
 for(let n=15;n<=28;n++){
  const l=L.byId[id(n)];assert.equal(l.kind,n>=27?'wiring':'quiz');assert.equal(l.project.wires.length,n>=27?4:0);
  assert.equal(l.practiceGuide.physicalTestAccepted,false);assert.equal(l.practiceGuide.canonicalGraphUnchanged,true);
  assert.equal(l.pedagogyReview.windowsVisualAcceptance,false);assert.equal(l.practiceGuide.steps.length,4);
  for(const [i,s] of ['Tahmin et','Örnek kanıt','Neden-sonuç','Kendini değerlendir'].entries())assert.ok(l.practiceGuide.steps[i].startsWith(s));
  assert.match(l.safety,/yetkili uzman/);questions.add(l.quiz.question);
 }
 assert.equal(questions.size,14);
});
test('lightning, PE and continuity concepts do not imply safe operating voltage or earth resistance',()=>{
 const a=L.byId[id(15)];assert.match(a.explanation,/Yıldırımı engellemez/);assert.match(a.materials[0].why,/sigorta veya RCD değildir/);
 assert.equal(L.byId[id(16)].quiz.options[L.byId[id(16)].quiz.answer],'Hayır, koruma için ayrılır');
 assert.match(L.byId[id(20)].quiz.why,/toprakla etkileşim ölçümünden farklıdır/);
 assert.match(L.byId[id(23)].explanation,/gerçek elektrot veya ölçüm cihazı gösterilmemiştir/);
 assert.match(L.byId[id(24)].explanation,/montajı temsil edilmemiştir/);
});
test('actual catalog PE links connect source, socket and electrode; L/N stay separate',()=>{
 for(const n of [27,28]){
  const l=L.byId[id(n)],p=clone(l.project);assert.equal(l.batch128Practice.inspect(p).match,true);
  const has=connectivity(p);assert.ok(has('g1/PE','s1/PE'));assert.ok(has('g1/PE','e1/PE'));
  for(const bad of ['g1/L','g1/N','s1/L','s1/N'])assert.equal(has('g1/PE',bad),false);
  const result=sim.solve(p,byId,{now:1000});assert.equal(result.stable,true);assert.equal(result.shortCircuit,false);
 }
});
test('broken PE branch and PE-to-L replacement are detected as different topology failures',()=>{
 for(const n of [27,28]){
  const l=L.byId[id(n)],p=clone(l.project);
  p.wires=p.wires.filter(w=>w.to.c!=='s1');
  let has=connectivity(p);assert.equal(has('g1/PE','s1/PE'),false);assert.equal(has('g1/PE','e1/PE'),true);
  assert.equal(l.batch128Practice.inspect(p).match,false);
  const q=clone(l.project);q.wires.find(w=>w.to.c==='s1').to.p='L';
  has=connectivity(q);assert.equal(has('g1/PE','s1/PE'),false);assert.equal(has('g1/PE','s1/L'),true);
  assert.equal(l.batch128Practice.inspect(q).match,false);
 }
});
test('prior B128 numeric model stays intact and is distinguished from measured value',()=>{
 const l=L.byId[id(28)];assert.equal(l.batch128Practice.observe(1,.2),.8);
 assert.match(l.explanation,/gerçek şemadan ölçülmemiştir/);
});
test('overlay refuses changed canonical wire shape without partial edits',()=>{
 const copy=clone(Object.fromEntries(Array.from({length:14},(_,i)=>[id(i+15),L.byId[id(i+15)]])));
 copy[id(28)].project.wires[2].to.p='N';
 const before=JSON.stringify(copy),ctx={DTSTutorialLessons:{byId:copy}};
 vm.runInNewContext(fs.readFileSync(path.join(root,'dist','tutorial-grounding-lessons.js'),'utf8'),ctx);
 assert.equal(ctx.DTSTutorialLessons._groundingRepair,false);assert.equal(JSON.stringify(copy),before);
});
