'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const P=require('../dist/panel.js');

function fixture(){
  const panel=P.defaults();
  panel.rails=[{id:'rail-a',x:40,y:180,length:470}];
  panel.ducts=[{id:'duct-a',x:550,y:40,width:30,length:720,vertical:true}];
  panel.items=[{id:'part-a',typeId:'mcb-3p',ref:'Q1',x:80,y:137.5,w:54,h:85,depth:70,mount:'rail',railId:'rail-a'}];
  return {panel,byId:{'mcb-3p':{id:'mcb-3p',kind:'breaker3',name:'Üç kutuplu sigorta',w:54,h:85,pins:[]}}};
}

test('pano çizimi proje verisini ve yerleşim dönüşümünü değiştirmez',()=>{
  const {panel,byId}=fixture(), before=JSON.stringify(panel);
  for(const view of ['3d','plate','door']){
    const camera=P.fit(panel,900,700,view);
    const m=P.matrix(panel,camera,'plate',20);
    const screen=P.project(m,80,137.5),back=P.unproject(m,screen.x,screen.y);
    assert.ok(Math.abs(back.x-80)<1e-7&&Math.abs(back.y-137.5)<1e-7);
    const svg=P.render(panel,byId,camera,new Set(['part-a']));
    assert.ok(svg.includes('panel-plate-finish'));
    assert.equal(JSON.stringify(panel),before);
    if(view!=='door')assert.ok(svg.includes('data-panel-id="part-a"'));
  }
});

test('atlas görselleri kaynak koordinatlarında kırpılır ve dekor etkileşim almaz',()=>{
  const {panel,byId}=fixture();
  panel.items.push({id:'supply-a',typeId:'supply-1p',ref:'X1',x:220,y:280,w:90,h:90,depth:10,mount:'plate'});
  byId['supply-1p']={id:'supply-1p',kind:'supply',name:'Besleme',w:90,h:90,pins:[]};
  const svg=P.render(panel,byId,P.fit(panel,900,700,'3d'),new Set(['part-a']));
  assert.match(svg,/id="panel-product-crop-[^"]+"/);
  assert.match(svg,/clipPathUnits="userSpaceOnUse"/);
  assert.match(svg,/class="panel-surface-decoration" pointer-events="none"/);
  assert.match(svg,/class="panel-part panel-selected"/);
});

test('kapak önü ve arkasında uygun kilit ayrıntıları görünür',()=>{
  const {panel,byId}=fixture();
  panel.doorAngle=0;
  const closed=P.render(panel,byId,P.fit(panel,900,700,'3d'));
  assert.match(closed,/class="panel-door-handle"/);
  assert.doesNotMatch(closed,/class="panel-door-rear-latch"/);
  panel.doorAngle=105;
  const open=P.render(panel,byId,P.fit(panel,900,700,'3d'));
  assert.match(open,/class="panel-door-rear-latch"/);
  assert.doesNotMatch(open,/class="panel-door-handle"/);
  assert.match(open,/class="panel-duct-channel"/);
  assert.match(open,/class="panel-rail-slot"/);
});

test('ray ve kanalın derinliği yalnız 3D görünümde çizilir, kapak yönüne göre aydınlatılır',()=>{
  const {panel,byId}=fixture();
  panel.ducts.push({id:'closed',x:160,y:70,width:30,length:280,vertical:false,coverClosed:true});
  panel.ducts[0].coverClosed=true;
  const before=JSON.stringify(panel),threeD=P.render(panel,byId,P.fit(panel,900,700,'3d'));
  assert.equal((threeD.match(/class="panel-accessory-depth(?: panel-duct-body)?"/g)||[]).length,3);
  assert.match(threeD,/class="panel-cover-edge" d="M553 43v714M577 43v714"/);
  assert.match(threeD,/class="panel-cover-edge" d="M163 73h274M163 97h274"/);
  const flat=P.render(panel,byId,P.fit(panel,900,700,'plate'));
  assert.doesNotMatch(flat,/class="panel-accessory-depth"/);
  assert.equal(JSON.stringify(panel),before);
});

test('kablo kanalı gri plastik, DIN rayı metal görünümünde çizilir',()=>{
  const {panel,byId}=fixture();panel.ducts[0].coverClosed=true;
  const before=JSON.stringify(panel);
  const svg=P.render(panel,byId,P.fit(panel,900,700,'3d'));
  assert.match(svg,/<linearGradient id="panel-duct-finish"[^>]*><stop stop-color="#b8b9b8"/);
  assert.match(svg,/<linearGradient id="panel-duct-cover"[^>]*><stop stop-color="#c0c1bf"/);
  assert.match(svg,/fill="url\(#panel-duct-cover\)"/);
  assert.match(svg,/fill="url\(#rail-metal\)"/);
  assert.equal(JSON.stringify(panel),before);
});


test('kanal gövdesi ve kapağı 3D görünümde plakanın üstünde gösterilir',()=>{
  const {panel,byId}=fixture();panel.ducts[0].coverClosed=true;
  const before=JSON.stringify(panel),camera=P.fit(panel,900,700,'3d');
  const base=P.matrix(panel,camera,'plate',20),top=P.matrix(panel,camera,'plate',60);
  const matrix=m=>`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`;
  assert.notDeepEqual(top,base);
  const svg=P.render(panel,byId,camera);
  assert.match(svg,/class="panel-accessory-depth panel-duct-body"/);
  assert.match(svg,/class="panel-duct-side-slot"/);
  assert.ok(svg.includes('transform="'+matrix(top)+'"><rect x="550" y="40"'));
  const flat=P.render(panel,byId,P.fit(panel,900,700,'plate'));
  assert.doesNotMatch(flat,/panel-duct-side-slot/);
  assert.equal(JSON.stringify(panel),before);
});
