'use strict';
// R9/R10/R11 historical model and lesson inventory callbacks, mapped to the actual canonical R12 inline sources.
// Original R11 files remain byte-identical in the LAB historical carrier.
// This suite does not assert browser DOM, ANA navigation, or physical equipment acceptance.
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dist/lab-k4/education/edu15-r12.html'),'utf8');
const inline=Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g));
const names=["tutorial-labs","tutorial-labs-dynamic-motor-model","tutorial-labs-magnetics-model","tutorial-labs-wiring-model","tutorial-labs-threephase-model","tutorial-labs-vector-lesson-model","tutorial-labs-advanced-model","tutorial-labs-meter-model","tutorial-labs-scope-model","tutorial-labs-visual17-measurement-model","tutorial-labs-visual17-preclose-model","tutorial-labs-visual17-identification-model","tutorial-labs-rehber","tutorial-labs-baslangic"];
const scripts=inline.filter(m=>!m[1].includes('application/json')).map(m=>m[2]);
a.equal(scripts.length,names.length,'canonical script order changed; review mapping');
const cache=new Map();
function embedded(p){
 const name=p.split('/').at(-1).replace(/\.js$/,'');
 if(cache.has(name))return cache.get(name);
 const i=names.indexOf(name);a.ok(i>=0,'unmapped embedded module '+p);
 const mod={exports:{}};
 new Function('module','exports','require',scripts[i])(mod,mod.exports,embedded);
 cache.set(name,mod.exports);return mod.exports;
}
const E=()=>embedded('tutorial-labs-baslangic.js'),M=()=>embedded('tutorial-labs.js'),B=()=>embedded('tutorial-labs-rehber.js');

const api=M();
const newM=['sync-cut','dc-cut','dc-field','reverse-field','starter-soft','starter-star','starter-vfd','vf-field','torque-slip','torque-voltage','motor-energy'];
const newT=['flux-direction','voltage-current','copper-curve','open-test','short-test','character-load','character-pf','phasor-angle','phasor-drop','excitation'];
const pages=JSON.parse(inline.find(m=>/id="r11-workshop-pages"/.test(m[1]))[2]);
const pageScripts=k=>Array.from(pages[k].matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)).map(m=>m[2]);
const guideSources=['wiring','threephase','vector','dynamic','magnetics'].map(k=>{
 const hits=pageScripts(k).filter(s=>s.includes('Beginner bridge to the original terminal and vector workbenches.'));
 a.equal(hits.length,1,k);return hits[0];
});
for(const s of guideSources)a.equal(s,guideSources[0],'R11 embedded guide divergence');
const guide={exports:{}};new Function('module','exports','require',guideSources[0])(guide,guide.exports,embedded);
const G=()=>guide.exports;
const W=embedded('tutorial-labs-wiring-model.js'),T=embedded('tutorial-labs-threephase-model.js'),Meter=embedded('tutorial-labs-meter-model.js'),V=embedded('tutorial-labs-vector-lesson-model.js');
const near=(x,y)=>a.ok(Math.abs(x-y)<1e-7,`${x} != ${y}`);
const steps=k=>Object.fromEntries(G().lessons[k].map(l=>[l.id,l]));
function wiring(id){const l=steps('wiring')[id],m=new W.Workbench(l.before.kind);const first=G().applyCircuit(m,l.before),after=G().applyCircuit(m,l.after);return {first,after,m,l}}
function three(id){const l=steps('threephase')[id],m=new T.Workbench();const first=G().applyCircuit(m,l.before),meter1=Meter.measure(m,...l.before.probes),after=G().applyCircuit(m,l.after),meter2=Meter.measure(m,...l.after.probes);return {first,after,m,meter1,meter2,l}}
test('R12 embedded workshop models and guide copies match the actual parent course sources',()=>{
 for(const [k,marker,name] of [['wiring','ideal, isolated educational terminal topology','tutorial-labs-wiring-model'],['threephase','ideal balanced, no-load, isolated three-phase transformer','tutorial-labs-threephase-model'],['threephase','ideal high impedance virtual RMS voltmeter','tutorial-labs-meter-model'],['vector','conceptual, ideal balanced no-load phasor lessons','tutorial-labs-vector-lesson-model']]){
 const hits=pageScripts(k).filter(s=>s.includes(marker));a.equal(hits.length,1,k);a.equal(hits[0],scripts[names.indexOf(name)],k+': actual workshop model differs');
 }
});
test('both main labs have distinct ordered beginner lessons, annotated real visual selectors and one action',()=>{for(const kind of ['motor','transformer']){const steps=api.guidedLessons[kind];a.ok(steps.length>=7);a.equal(new Set(steps.map(s=>s.id)).size,steps.length);for(const s of steps){a.ok(s.title&&s.teach.length>70&&s.legend.length>55&&s.visual&&s.action&&s.reason.length>30);}}});
test('R10 adds 21 distinct real visual lessons without removing 15 original lessons',()=>{for(const [kind,ids,old] of [['motor',newM,7],['transformer',newT,8]]){const ls=api.guidedLessons[kind];a.equal(ls.length,old+ids.length);a.deepEqual(ls.slice(old).map(l=>l.id),ids);for(const l of ls.slice(old)){a.ok(l.teach.length>90&&l.legend.length>75&&l.reason.length>60&&l.action&&l.visual);}}});
test('R11 lessons provide beginner explanation, visual legend, single explicit virtual action, result and limitation',()=>{const ls=Object.values(G().lessons).flat();a.equal(ls.length,22);a.equal(new Set(ls.map(l=>l.id)).size,ls.length);for(const l of ls){for(const k of ['teach','legend','action','reason','limit'])a.ok(l[k].length>25,l.id+' '+k);a.ok(l.before&&l.after&&l.visual.length);}});
test('real terminal model: missing wire, series sum, series opposition, reversed reference and equal parallel',()=>{let x=wiring('join-series');a.equal(x.first.ready,false);a.equal(x.first.measuredOutputVolts,null);near(x.after.measuredOutputVolts,24);x=wiring('oppose-series');near(x.first.measuredOutputVolts,24);near(x.after.measuredOutputVolts,0);a.equal(x.after.ready,true);x=wiring('reverse-primary');near(x.after.measuredOutputVolts,-24);x=wiring('parallel-equal');near(x.after.measuredOutputVolts,12);});
test('real terminal locks reject opposed parallel and unsuitable delta, no invented measurements',()=>{let x=wiring('parallel-opposed');a.equal(x.after.reason,'opposed-parallel');a.equal(x.after.energized,false);a.equal(x.after.measuredOutputVolts,null);x=wiring('motor-delta-block');a.equal(x.after.reason,'overvoltage');a.equal(x.after.measuredWindingVolts,null);near(x.after.windingVolts,400);});
test('actual star and delta connections and reversed phase order',()=>{let x=wiring('motor-star');near(x.after.measuredWindingVolts,400/Math.sqrt(3));x=wiring('motor-delta');near(x.after.measuredWindingVolts,400);x=wiring('motor-reverse');a.equal(x.first.direction,'forward');a.equal(x.after.direction,'reverse');near(x.first.measuredWindingVolts,x.after.measuredWindingVolts);});
test('three phase topology and clocks calculated from real conductors',()=>{for(const [id,group,volts] of [['three-complete','Yy0',40],['three-delta','Yd1',40/Math.sqrt(3)],['three-primary-delta','Dy11',40*Math.sqrt(3)],['three-reverse','Yy6',40],['three-neutral','Yyn0',40]]){let x=three(id);a.equal(x.after.group,group);near(x.after.measuredOutputVolts,volts)}let x=three('three-neutral');near(x.after.measuredNeutralVolts,40/Math.sqrt(3));});
test('actual meter distinguishes valid zero, reverse probes, isolated side and missing supply',()=>{let x=three('meter-zero');near(x.meter2.rms,0);a.equal(x.meter2.reason,'same-potential');x=three('meter-reverse');near(x.meter1.rms,x.meter2.rms);near(Math.abs(x.meter1.angleDeg-x.meter2.angleDeg),180);x=three('meter-isolated');a.equal(x.meter2.rms,null);a.equal(x.meter2.reason,'isolated');x=three('three-complete');a.equal(x.meter1.rms,null);});
test('vector lesson uses real voltage/clock/zigzag/parallel functions, not guessed results',()=>{const ls=steps('vector');for(const l of Object.values(ls)){const x=G().vectorRead(V,l.before),y=G().vectorRead(V,l.after);a.ok(x&&y);a.equal(typeof G().describe('vector',y),'string')}near(G().vectorRead(V,ls['group-clock'].after).voltage.angle,30);near(G().vectorRead(V,ls['group-voltage'].after).voltage.line2,40/Math.sqrt(3));a.equal(G().vectorRead(V,ls['group-parallel'].after).parallel.permission,false);});
test('incremental conductor lesson changes only missing wire; probe-only step preserves all wire identities',()=>{let x=wiring('join-series');a.equal(x.m.wires.length,5);a.deepEqual(x.m.wires.slice(0,4).map(w=>w.id),['w1','w2','w3','w4']);const l=steps('threephase')['meter-reverse'],m=new T.Workbench();G().applyCircuit(m,l.before);const old=m.wires;G().applyCircuit(m,l.after);a.deepEqual(m.wires,old);});
