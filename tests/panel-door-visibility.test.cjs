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
