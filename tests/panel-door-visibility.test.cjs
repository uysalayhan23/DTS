'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const P=require('../dist/panel.js');
const W=require('../dist/panel-wiring.js');

function fixture(){
  const p=P.defaults();
  const d={id:'button',kind:'switch-no',w:40,h:40,pins:[
    {id:'1',label:'1',x:20,y:0,side:'top'},
    {id:'2',label:'2',x:20,y:40,side:'bottom'}
  ]};
  p.items=[
    {id:'a',typeId:'button',ref:'S1',x:100,y:100,w:40,h:40,depth:45,mount:'door'},
    {id:'b',typeId:'button',ref:'S2',x:250,y:220,w:40,h:40,depth:45,mount:'door'},
    {id:'c',typeId:'button',ref:'K1',x:400,y:400,w:40,h:40,depth:45,mount:'plate'}
  ];
  p.wires=[
    {id:'door-wire',from:{c:'a',p:'2'},to:{c:'b',p:'1'},color:'#e53935',size:'1,5 mm²',points:[]},
    {id:'cross-wire',from:{c:'a',p:'1'},to:{c:'c',p:'2'},color:'#1565c0',size:'1,5 mm²',points:[]}
  ];
  return {p,byId:{button:d}};
}
function doorLayer(p,byId,camera,draft=null){
  return W.render(p,byId,camera,{matrix:P.matrix,project:P.project},new Set(['door-wire']),draft,'door');
}

test('kapalı kapakta iç kablolar, terminaller ve seçim tutamaçları görünmez',()=>{
  const {p,byId}=fixture();
  p.doorAngle=0;
  const before=JSON.stringify(p),camera=P.fit(p,900,700,'3d');
  assert.equal(doorLayer(p,byId,camera,{from:{c:'a',p:'1'},points:[]}), '');
  const svg=P.render(p,byId,camera);
  assert.doesNotMatch(svg,/data-panel-wire="door-wire"|data-panel-owner="[ab]"/);
  assert.equal(JSON.stringify(p),before);
  assert.equal(W.routes(p,byId,p.wires[0]).length,1);
  assert.equal(W.routes(p,byId,p.wires[1]).length,2);
});

test('kapak iç yüzü görünürken bağlantılar geri gelir ve ayrı kapak görünümü düzenlenebilir',()=>{
  const {p,byId}=fixture(),camera=P.fit(p,900,700,'3d');
  p.doorAngle=105;
  assert.match(doorLayer(p,byId,camera),/data-panel-wire="door-wire"/);
  assert.match(doorLayer(p,byId,camera),/data-panel-owner="a"/);
  p.doorAngle=45;
  assert.equal(doorLayer(p,byId,camera),'');
  p.doorAngle=105;
  assert.equal(doorLayer(p,byId,{...camera,yaw:60}),'');
  p.doorAngle=0;
  assert.match(doorLayer(p,byId,P.fit(p,900,700,'door')),/data-panel-wire="door-wire"/);
});

test('menteşe kablosu iki yüzeydeki güzergâha yumuşak ve doğru uçlardan bağlanır',()=>{
  const {p,byId}=fixture(),wire=p.wires[1],before=JSON.stringify(p);
  for(const angle of [90,105,120]){
    p.doorAngle=angle;
    for(const yaw of [-30,-18,0]){
      const camera={...P.fit(p,900,700,'3d'),yaw};
      const m=P.matrix(p,camera,'door',20);
      if(m.a*m.d-m.b*m.c>=-1e-9)continue;
      const route=W.routes(p,byId,wire),toScreen=s=>s.points.map(q=>P.project(P.matrix(p,camera,s.surface,q.z||20),q.x,q.y));
      const a=toScreen(route[0]),b=toScreen(route[1]),curve=W.hingeCurve(a,b,camera.scale),svg=doorLayer(p,byId,camera);
      assert.deepEqual(curve.a,a.at(-1));assert.deepEqual(curve.b,b[0]);
      assert.ok([curve.c1.x,curve.c1.y,curve.c2.x,curve.c2.y].every(Number.isFinite));
      assert.ok(svg.includes(curve.d));assert.match(svg,/panel-door-loom/);
    }
  }
  p.doorAngle=0;assert.equal(doorLayer(p,byId,P.fit(p,900,700,'3d')),'');
  p.doorAngle=JSON.parse(before).doorAngle;assert.equal(JSON.stringify(p),before);
});
test('düz görünümlerde geçiş kablo numarası ve hedef terminali ile işaretlenir',()=>{
  const {p,byId}=fixture();W.normalize(p,byId);
  for(const view of ['plate','door']){
    const svg=W.render(p,byId,P.fit(p,900,700,view),{matrix:P.matrix,project:P.project},new Set(),null,view);
    assert.match(svg,/W002 ↪ /);
    assert.match(svg,view==='plate'?/Kapak · S1:1/:/Pano içi · K1:2/);
    assert.doesNotMatch(svg,/panel-door-loom/);
  }
});
test('geçiş her iki bağlantı yönünde aynı uçları ve kablo rengini korur',()=>{
  const {p,byId}=fixture(),w=p.wires[1];
  const forwards=W.routes(p,byId,w);const swapped={...w,from:w.to,to:w.from};
  const backwards=W.routes(p,byId,swapped);
  assert.equal(forwards.length,2);assert.equal(backwards.length,2);
  assert.equal(forwards[0].surface,backwards[1].surface);
  assert.equal(forwards[1].surface,backwards[0].surface);
  p.doorAngle=105;const art=doorLayer(p,byId,P.fit(p,900,700,'3d'));
  assert.match(art,/panel-door-loom/);assert.match(art,/stroke="#1565c0"/);
  assert.equal(w.from.c,'a');assert.equal(w.to.c,'c');
});
test('geçiş işareti kablo rengini gösterir ve sürükleme alanlarını engellemez',()=>{
 const {p,byId}=fixture();W.normalize(p,byId);const wire=p.wires[1],before=JSON.stringify(p);
 for(const view of ['plate','door']){
  const svg=W.render(p,byId,P.fit(p,900,700,view),{matrix:P.matrix,project:P.project},new Set([wire.id]),null,view);
  assert.match(svg,/class="panel-wire-continuation" data-continuation-wire="cross-wire" pointer-events="none"/);
  assert.match(svg,/<circle[^>]+fill="#1565c0"/);
  assert.match(svg,/panel-wire-hit/);
 }
 assert.equal(JSON.stringify(p),before);
});
test('kablo etiketi güzergâh boyunca kalır ve yüzeylere ayrı konum kaydedilir',()=>{
 const {p,byId}=fixture(),w=p.wires[1];w.labelPositions={plate:.2,door:.8};
 const before=JSON.stringify(p),routes=W.routes(p,byId,w);
 for(const r of routes){
  const start=W.labelPoint(r.flat,w.labelPositions[r.surface]);
  assert.ok(Math.abs(W.labelFraction(r.flat,start)-w.labelPositions[r.surface])<1e-8);
  const svg=W.render(p,byId,P.fit(p,900,700,r.surface),{matrix:P.matrix,project:P.project},new Set(),null,r.surface);
  assert.match(svg,/data-panel-wire-label="cross-wire"/);assert.match(svg,/font-size="7(?:\.\d+)?"/);
 }
 assert.equal(JSON.stringify(p),before);
});
