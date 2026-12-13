'use strict';
// R7/R8 historical model/session callbacks, mapped to the actual canonical R12 inline sources.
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
test('R12 canonical embedded course keeps five distinct guided workshops and local inline scripts',()=>{
 a.match(html,/id="beginner-course" data-portable/);
 const payloads=inline.filter(m=>/id="r11-workshop-pages"/.test(m[1]));a.equal(payloads.length,1);
 const pages=JSON.parse(payloads[0][2]);a.deepEqual(Object.keys(pages).sort(),['dynamic','magnetics','threephase','vector','wiring']);
 for(const page of Object.values(pages)){a.match(page,/<html\b/);a.doesNotMatch(page,/<script\b[^>]*\bsrc\s*=/i);}
 a.ok(inline.every(m=>!/\bsrc\s*=/.test(m[1])));
 a.equal(E().lessons.length,18);a.equal(B().routes.length,17);
});
test('beginner curriculum starts with familiar objects and builds electricity before motor and transformer',()=>{const e=E();a.ok(e.lessons.length>=16);a.equal(e.lessons[0].id,'everyday');a.ok(e.lessons.findIndex(x=>x.id==='circuit')<e.lessons.findIndex(x=>x.id==='motor-parts'));a.ok(e.lessons.findIndex(x=>x.id==='magnet')<e.lessons.findIndex(x=>x.id==='rotating'));a.ok(e.lessons.findIndex(x=>x.id==='transformer-parts')<e.lessons.findIndex(x=>x.id==='ratio'));a.ok(e.lessons.findIndex(x=>x.id==='speed')<e.lessons.findIndex(x=>x.id==='graph'));});
test('every lesson has its own visual, labeled reading, plain concept, question and explanatory feedback',()=>{const e=E(),ids=new Set();for(const l of e.lessons){a.ok(!ids.has(l.id));ids.add(l.id);for(const k of ['title','concept','reading','question','why','hint','limit'])a.ok(l[k].length>15,l.id+':'+k);a.equal(l.choices.length,2);a.ok([0,1].includes(l.answer));a.match(e.visual(l.id,0,M()),/<svg/);a.match(e.visual(l.id,0,M()),/<title>/);}});
test('first screen not a technical menu or formulas; advanced links only on completion',()=>{const e=E(),s=e.session(M());a.equal(s.current().id,'everyday');a.equal(s.done(),false);a.equal(s.next(),false);a.equal(s.back(),false);a.equal(s.view().showAdvanced,false);a.doesNotMatch(e.lessons[0].concept,/[=ΦΩ]/);});
test('wrong answer cannot advance, explanatory hint and retry work',()=>{const s=E().session(M());let l=s.current();a.equal(s.answer(1-l.answer).ok,false);a.equal(s.next(),false);a.match(s.view().feedback,/Tekrar/);a.equal(s.answer(l.answer).ok,true);a.equal(s.next(),true);a.equal(s.current().id,'circuit');});
test('interactive lesson must be observed before answer; action does not mutate original model state',()=>{const m=M(),s=E().session(m),before=JSON.stringify(m.state);s.answer(s.current().answer);s.next();a.equal(s.answer(s.current().answer).ok,false);a.equal(s.next(),false);a.equal(s.act(),true);a.equal(s.answer(s.current().answer).ok,true);a.equal(s.next(),true);a.equal(JSON.stringify(m.state),before);});
test('full course navigates every step, completion only after last, back and repeat preserve learning state',()=>{const e=E(),s=e.session(M());for(let i=0;i<e.lessons.length;i++){a.equal(s.current().id,e.lessons[i].id);if(s.current().action)s.act();a.equal(s.answer(s.current().answer).ok,true);a.equal(s.next(),true);}a.equal(s.done(),true);a.equal(s.view().showAdvanced,true);a.equal(s.back(),true);a.equal(s.done(),false);a.equal(s.next(),true);s.restart();a.equal(s.current().id,'everyday');a.equal(s.done(),false);a.equal(s.view().passed,0);});
test('real model observations use original motor frequency and load calculation',()=>{const e=E(),m=M();for(const i of [0,1]){const r=e.observe('speed',i,m),x=m.calcMotor({freq:i?25:50,voltage:i?200:400,poles:4});a.equal(r.value,x.synchronousSpeed);a.equal(r.unit,'dev/dk');const q=e.observe('load',i,m);a.equal(q.value,m.calcMotor({loadPct:i?100:25}).speed);}});
test('real transformer observations use original ratio, regulation and flux outputs',()=>{const e=E(),m=M();for(const i of [0,1]){a.equal(e.observe('ratio',i,m).value,m.calcTransformer({vin:12,n1:1000,n2:i?500:250,loadPct:0}).v2Ideal);a.equal(e.observe('trafo-load',i,m).value,m.calcTransformer({vin:12,n1:1000,n2:500,ratedVA:12,loadPct:i?100:0,regulationPct:4}).v2);a.equal(e.observe('flux',i,m).value,m.calcTransformer({vin:12,n1:100,n2:50,freq:i?25:50,coreAreaCm2:4,bMax:1.5,loadPct:0}).fluxDensity);}});
test('no fabricated measurement if model absent; graph labeled and values calculated from same model',()=>{const e=E();a.equal(e.observe('speed',0,null),null);a.match(e.visual('speed',1,null),/bulunamadı/);const s=e.visual('graph',1,M());a.match(s,/Yatay/);a.match(s,/Dikey/);a.match(s,/dev\/dk/);a.match(s,/1\.500/);a.match(s,/750/);});
test('preparation starts without an experiment value or link, no observation or answer skipping',()=>{const b=B(),s=b.session();a.equal(s.view().phase,'choose');a.equal(s.select('bad'),false);a.equal(s.select('motor'),true);a.equal(s.view().phase,'teach');a.equal(s.view().result,null);a.equal(s.answer(0),false);a.equal(s.view().href,null);a.equal(s.observe(),true);a.equal(s.view().phase,'observe');a.ok(s.view().result);a.equal(s.view().href,null);a.equal(s.answer(1-s.view().route.answer),false);a.equal(s.view().href,null);a.equal(s.answer(s.view().route.answer),true);a.ok(s.view().href.includes('tutorial-labs-serbest.html'));});
test('all guides have a real observation or explicitly marked sample and retry is isolated',()=>{const b=B();for(const r of b.routes){const s=b.session();s.select(r.id);a.equal(s.observe(),true,r.id);let v=s.view();a.ok(v.result.values.length===2,r.id);a.ok(v.result.labels.length===2);a.ok(v.result.values.every(x=>typeof x==='string'||Number.isFinite(x)||x===null));a.match(v.result.origin,/model|temsili/i);a.equal(s.answer(r.answer),true);s.retry();a.equal(s.view().phase,'teach');a.equal(s.view().href,null);a.equal(s.view().result,null);}});
test('motor and transformer comparisons use unchanged original calculators',()=>{const b=B(),m=embedded('tutorial-labs.js');a.deepEqual(b.measure('motor').values,[50,25].map(freq=>m.calcMotor({freq,voltage:freq*8,poles:4}).synchronousSpeed));a.deepEqual(b.measure('transformer').values,[250,500].map(n2=>m.calcTransformer({vin:12,n1:1000,n2,loadPct:0}).v2Ideal));});
test('dynamic motor uses independent actual one-second model and saturation current uses magnetic model',()=>{const b=B(),d=embedded('tutorial-labs-dynamic-motor-model.js'),m=embedded('tutorial-labs-magnetics-model.js');a.deepEqual(b.measure('dynamic').values,[d.defaults.J,2*d.defaults.J].map(J=>d.step({...d.defaults,J},{omega:0,time:0},true,1).omega*60/(2*Math.PI)));a.deepEqual(b.measure('magnetics').values,[50,25].map(frequency=>m.solve({...m.defaults,frequency}).rms));});
test('phase reversal and missing observation are not confused with zero',()=>{const b=B(),m=embedded('tutorial-labs-visual17-measurement-model.js');a.deepEqual(b.measure('measurement').values,[m.transformer('healthy',400,true,'a','b').trial.rms,m.transformer('healthy',400,true,'b','a').trial.rms]);a.deepEqual(b.measure('trafo-diagnostics').values,[m.transformer('healthy',400,true,'a','a').trial.rms,m.transformer('open',400,true,'a','b').trial.rms]);a.equal(b.measure('trafo-diagnostics').values[1],null);});
test('missing model never unlocks guide or invents a reading',()=>{const b=B(),s=b.session({});s.select('motor');a.equal(s.observe(),false);a.equal(s.view().result,null);a.equal(s.answer(0),false);a.equal(s.view().href,null);});

test('R12 successful observation retry clears stale failure without unlocking an unanswered guide',()=>{
 const b=B(),m=M(),deps={},s=b.session(deps);
 for(const id of ['motor','transformer']){
  s.select(id);delete deps.main;a.equal(s.observe(),false);a.match(s.view().feedback,/Sonuç uydurulmadı/);
  a.equal(s.view().phase,'teach');a.equal(s.view().result,null);a.equal(s.view().href,null);
  deps.main=m;a.equal(s.observe(),true);a.equal(s.view().phase,'observe');a.equal(s.view().feedback,'');
  a.deepEqual(s.view().result.values,b.measure(id).values);a.equal(s.view().href,null);
  a.equal(s.answer(1-s.view().route.answer),false);a.ok(s.view().feedback);a.equal(s.view().href,null);
  a.equal(s.answer(s.view().route.answer),true);a.ok(s.view().href);
 }
});
