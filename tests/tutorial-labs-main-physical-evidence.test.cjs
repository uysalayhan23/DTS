'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),{createApp}=require('./helpers/offline-dom.cjs');
function bench(kind){const app=createApp({dashboard:true}),{$,window:w}=app;$('#tutorialLabPanel').scrollIntoView=()=>{};w.DTSTutorialLabs.open(kind);const q=k=>$('[data-edu13-'+k+']'),field=k=>$('[data-lab-field="'+k+'"]'),set=(k,v)=>{const n=field(k);n.value=v;n.emit('input')},choose=id=>{q('select').value=id;q('select').emit('change')},lock=p=>{q('prediction').value=p;q('start').click()},finish=()=>q('finish').click(),status=()=>q('status').textContent;return {...app,q,set,choose,lock,finish,status};}
const cases=[
 ['motor','vfSpeed',{}, {voltage:200,freq:25},'decrease','İdeal hesap'],
 ['motor','poles',{slipPct:0},{poles:6},'decrease','İdeal hesap'],
 ['motor','slip',{loadPct:25},{loadPct:75},'increase','Gözlem'],
 ['motor','sync',{type:'synchronous',loadPct:25},{loadPct:75},'same','Gözlem'],
 ['motor','dc',{type:'dc',voltage:230,ratedVoltage:230,fieldPct:100,loadPct:50},{fieldPct:80},'increase','Gözlem'],
 ['motor','soft',{voltage:0,starterVoltagePct:100},{starterVoltagePct:50},'decrease','Bağımsız sanal deney'],
 ['transformer','ratio',{mode:'custom',n1:1000,n2:100},{n2:200},'increase','İdeal hesap'],
 ['transformer','flux',{coreAreaCm2:5},{freq:25},'increase','İdeal hesap'],
 ['transformer','noLoad',{}, {loadPct:0},'decrease','Gözlem'],
 ['transformer','core',{loadPct:0},{magnetizingPct:10},'increase','Gözlem'],
 ['transformer','short',{vin:0,testMode:'short',testLevel:100},{testLevel:50},'decrease','Bağımsız sanal deney']
];
for(const [kind,id,initial,target,pred,label] of cases)test('actual main task '+id,()=>{const b=bench(kind);b.choose(id);for(const [k,v] of Object.entries(initial))b.set(k,v);b.lock(pred);a.match(b.status(),/Tahmin kilitlendi/);a.equal(b.q('finish').disabled,false);for(const [k,v] of Object.entries(target))b.set(k,v);b.finish();a.match(b.status(),/Tahmin gözlemle uyumlu/);a.ok(b.status().includes(label));a.equal(b.q('finish').disabled,true);a.equal(b.storage.has('dts-lab-notebook-v1'),false);if(id==='noLoad')a.match(b.status(),/→ 0 A RMS/);});
test('physical induction and synchronous invalid operating points cannot lock',()=>{const b=bench('motor');b.choose('slip');b.set('loadPct',25);b.set('slipPct',0);b.lock('increase');a.equal(b.q('finish').disabled,true);a.match(b.status(),/Geçersiz mil çalışma noktası/);b.choose('sync');b.set('type','synchronous');b.set('ratedVoltage',100);b.lock('same');a.equal(b.q('finish').disabled,true);a.match(b.status(),/Geçersiz mil çalışma noktası/);});
test('transformer current evidence rejects saturation and inconsistent loss budget',()=>{const b=bench('transformer');b.choose('noLoad');b.set('coreAreaCm2',5);b.lock('decrease');a.equal(b.q('finish').disabled,true);a.match(b.status(),/Geçersiz akım çalışma noktası/);b.set('coreAreaCm2',20);b.choose('core');b.set('loadPct',0);b.set('efficiency',100);b.lock('increase');a.equal(b.q('finish').disabled,true);a.match(b.status(),/Geçersiz akım çalışma noktası/);});
test('valid initial shaft evidence is revoked on an excursion outside model',()=>{const b=bench('motor');b.choose('slip');b.set('loadPct',25);b.set('slipPct',15);b.lock('increase');a.match(b.status(),/Tahmin kilitlendi/);b.set('loadPct',150);a.equal(b.q('finish').disabled,true);a.equal(b.q('prediction').disabled,false);a.match(b.status(),/geçersiz/);b.set('loadPct',75);b.finish();a.equal(b.q('finish').disabled,true);});
