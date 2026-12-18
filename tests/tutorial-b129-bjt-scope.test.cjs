'use strict';
// B129 exact authored boards; current runtime instruments (not a waveform mock).
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const test=require('node:test'),Arduino=require('../dist/arduino-runtime.js');
const QA=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs');
const defs=QA.catalog(),src=fs.readFileSync(path.join(__dirname,'../dist/tutorial-b129-final-registry-source.js'),'utf8');
const suffix=src.slice(src.lastIndexOf('/* B129 AC coupling'));
const records=JSON.parse(suffix.slice(suffix.indexOf(',[{')+1,suffix.lastIndexOf(');')));
const clone=x=>JSON.parse(JSON.stringify(x)),part=(p,id)=>p.components.find(c=>c.id===id);
const boards=records.map(r=>{const p=JSON.parse(r.guard);p.components.push(...clone(r.components));p.wires.push(...clone(r.wires));return p});
const tick=p=>{Arduino.tick(p,defs,{now:1000});return part(p,'osc')};
const close=(a,b,tol)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,`expected ${a} near ${b}`);
for(const [i,board] of boards.entries())test(board.tutorialLesson.id+' actual scope transfer, load, invalidation and lifecycle',()=>{
 const canonical=JSON.stringify(board),p=clone(board),g=part(p,'fg1'),o=part(p,'osc');
 g.generatorEnabled=true;o.scopeTriggerLevel=.05;
 tick(p);assert.equal(o._b129Scope?.ok,true);assert.equal(part(p,'q1')._b129Bias?.state,'active');
 close(part(p,'q1')._b129Bias.ic,i===0?.0026701323:.0012863337,1e-9);
 close(o._b129Scope.gain,i===0?1.7194041:1.7502113,1e-5);
 assert.ok(o._b129Scope.phaseDeg<-175&&o._b129Scope.phaseDeg>-180);
 close(o._scopeStats1.vpp,.1,.001);close(o._scopeStats2.vpp,.1*o._b129Scope.gain,.002);
 close(o._scopeStats2.avg,0,.002);assert.equal(o._scopeStats2.freq,1000);
 assert.equal(o._scopeTriggered,true);assert.ok(o._scopeTrace2.some(v=>v<0)&&o._scopeTrace2.some(v=>v>0));
 const gain=o._b129Scope.gain;part(p,'rl').resistance=1000;tick(p);assert.ok(o._b129Scope.gain<gain);
 part(p,'rl').resistance=10000;g.generatorFrequency=10;tick(p);assert.ok(o._b129Scope.gain<gain);
 g.generatorFrequency=1000;g.generatorEnabled=false;tick(p);assert.equal(o._scopeStats2.vpp,0);assert.equal(o._scopeStats2.freq,0);
 g.generatorEnabled=true;tick(p);assert.ok(o._scopeStats2.vpp>0);
 for(let j=0;j<board.wires.length;j++){const n=clone(p);n.wires.splice(j,1);const x=tick(n);assert.equal(x._b129Scope?.ok,false);assert.equal(x._scopeTrace2,undefined);assert.equal(x._scopeStats2,undefined)}
 const invalid=[['g1','dcVoltage',0],['rc','resistance',-1],['fg1','generatorAmplitude',5],['fg1','generatorWaveform','square'],['cin','capacitance',0]];
 for(const [id,k,v] of invalid){const n=clone(p);part(n,id)[k]=v;const x=tick(n);assert.equal(x._b129Scope?.ok,false);assert.equal(x._scopeTrace2,undefined)}
 const dup=clone(p);dup.wires[1]=clone(dup.wires[0]);assert.equal(tick(dup)._b129Scope.ok,false);
 const mech=clone(p);mech.wires[0].mechanical=true;assert.equal(tick(mech)._b129Scope.ok,false);
 const reverse=clone(p);for(const w of reverse.wires)[w.from,w.to]=[w.to,w.from];close(tick(reverse)._b129Scope.gain,gain,1e-9);
 const other=clone(p);other.tutorialLesson.id='unrelated';assert.equal(tick(other)._b129Scope,undefined);assert.equal(part(other,'osc')._scopeStats2.vpp,0);
 Arduino.clear(p);assert.equal(o._b129Scope,undefined);assert.equal(part(p,'q1')._b129Bias,undefined);assert.equal(o._scopeTrace2,undefined);
 assert.equal(JSON.stringify(board),canonical);
});

const Library=require('../dist/arduino-library.js');

for(const board of boards)test(board.tutorialLesson.id+' current limit, sampling, trigger and actual scope art',()=>{
 const p=clone(board),g=part(p,'fg1'),o=part(p,'osc'),ps=part(p,'g1');g.generatorEnabled=true;o.scopeTriggerLevel=.05;
 const art=()=>Library.art(defs['arduino-oscilloscope'],o);
 tick(p);assert.equal(o._b129Scope.ok,true);assert.ok(art().includes('<polyline'));assert.ok(art().includes('Vpp'));
 ps.currentLimit=.0001;tick(p);assert.equal(o._b129Scope.reason,'current-limit');assert.equal(o._scopeTrace2,undefined);assert.ok(art().includes('Akım sınırı'));assert.ok(!art().includes('<polyline'));assert.ok(!art().includes('0.00Vpp'));
 ps.currentLimit=.05;tick(p);assert.equal(o._b129Scope.ok,true);
 o.scopeTimeMs=2000;tick(p);assert.equal(o._b129Scope.reason,'scope-sampling');assert.equal(o._scopeStats2,undefined);assert.ok(art().includes('Time/div değerini küçült'));
 o.scopeTimeMs=5;tick(p);assert.equal(o._b129Scope.ok,true);
 o.scopeTriggerMode='normal';o.scopeTriggerLevel=4;tick(p);assert.equal(o._b129Scope.reason,'trigger-wait');assert.equal(o._scopeTrace2,undefined);assert.ok(art().includes('Tetik bekleniyor'));assert.ok(!art().includes('<polyline'));
 o.scopeTriggerLevel=.05;tick(p);assert.equal(o._b129Scope.ok,true);assert.ok(o._scopeTriggered);assert.ok(art().includes('<polyline'));
 const other=clone(p);other.tutorialLesson.id='unrelated';tick(other);assert.equal(part(other,'osc')._b129Scope,undefined);assert.ok(!Library.art(defs['arduino-oscilloscope'],part(other,'osc')).includes('ölçüm yok'));
});

for(const [i,board] of boards.entries())test(board.tutorialLesson.id+' periodic large signal clipping and visual parity',()=>{
 const p=clone(board),g=part(p,'fg1'),o=part(p,'osc');g.generatorEnabled=true;g.generatorAmplitude=3;
 tick(p);const m=o._b129Scope;
 assert.equal(m.ok,true);assert.equal(m.reason,'nonlinear-periodic');assert.equal(m.model,'ideal-piecewise-BJT');
 assert.equal(Object.values(m.regions).reduce((a,b)=>a+b,0),256);assert.ok(m.regions.active>0);
 assert.ok(i===0?m.regions.saturation>0:m.regions.cutoff>0);
 assert.ok(m.periodResidual<1e-8);assert.ok(m.convergenceError<.025);
 assert.ok(o._scopeStats2.vpp<3*(i===0?1.7194041:1.7502113));assert.ok(Math.abs(o._scopeStats2.avg)<.01);
 assert.ok(Math.abs(o._scopeStats2.min+o._scopeStats2.max)>.05);
 assert.ok(Library.art(defs['arduino-oscilloscope'],o).includes(i===0?'Doyum · ideal model':'Kesim · ideal model'));
 const old=JSON.stringify(o._scopeTrace2);tick(p);assert.equal(JSON.stringify(o._scopeTrace2),old);
 g.generatorAmplitude=4;tick(p);assert.equal(o._b129Scope.ok,true);assert.ok(o._b129Scope.regions[i===0?'saturation':'cutoff']>m.regions[i===0?'saturation':'cutoff']);
 part(p,'g1').currentLimit=.0001;tick(p);assert.equal(o._b129Scope.reason,'current-limit');assert.equal(o._scopeTrace2,undefined);
 part(p,'g1').currentLimit=.05;g.generatorAmplitude=.1;tick(p);assert.equal(o._b129Scope.reason,'active-small-signal');assert.equal(o._b129Scope.regions,undefined);
 g.generatorAmplitude=3;tick(p);assert.equal(o._b129Scope.ok,true);p.wires.pop();tick(p);assert.equal(o._b129Scope.reason,'topology');assert.equal(o._scopeTrace2,undefined);
});
