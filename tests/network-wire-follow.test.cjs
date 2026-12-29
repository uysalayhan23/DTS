'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('dist/network-workshop.js','utf8'),code=src.slice(src.indexOf('function initializeCableAnchors('),src.indexOf('function netPath('));
const ctx=vm.createContext({});vm.runInContext(code,ctx);
const point=(x,y)=>({x,y}),device=(x,y)=>({x:x-62,y:y-52}),plain=x=>JSON.parse(JSON.stringify(x));
const manual=()=>({a:'a',b:'b',routeStart:point(100,100),routeEnd:point(400,300),routePoints:[point(200,100),point(200,220),point(300,220),point(300,300)]});
const route=(l,a,b)=>plain(ctx.netRoute(l,device(...a),device(...b)));
const orthogonal=p=>p.slice(1).every((q,i)=>q.x===p[i].x||q.y===p[i].y);
test('özel kablo güzergâhının iki ucu taşınan cihazları izler',()=>{
 const l=manual(),before=JSON.stringify(l),a=[140,130],b=[400,300],r=route(l,a,b);
 assert.deepEqual(r[0],point(...a));assert.deepEqual(r.at(-1),point(...b));assert.ok(orthogonal(r));
 assert.deepEqual(r.slice(1,5),[point(240,130),point(240,250),point(340,250),point(340,330)]);assert.equal(JSON.stringify(l),before);
});
test('diğer uç veya iki uç taşındığında rota ve bağlantılar korunur',()=>{
 const l=manual();
 for(const [a,b] of [[[100,100],[420,360]],[[120,130],[420,330]],[[60,90],[360,290]]]){
  const r=route(l,a,b);assert.deepEqual(r[0],point(...a));assert.deepEqual(r.at(-1),point(...b));assert.ok(orthogonal(r));
 }
});
test('otomatik ve eski projeler desteklenir',()=>{
 for(const l of [{}, {routePoints:[point(200,100),point(200,300)]}]){
  const r=route(l,[100,100],[400,300]);assert.deepEqual(r[0],point(100,100));assert.deepEqual(r.at(-1),point(400,300));assert.ok(orthogonal(r));
 }
});

test('eski özel güzergâhın uçları ilk açılışta cihazlara bağlanır',()=>{
 const l={routePoints:[point(200,100),point(200,300)]},a=device(100,100),b=device(400,300);
 ctx.initializeCableAnchors(l,a,b);
 const first=plain(l);ctx.initializeCableAnchors(l,device(125,120),b);assert.deepEqual(plain(l),first);
 const r=plain(ctx.netRoute(l,device(125,120),b));
 assert.deepEqual(r[0],point(125,120));assert.deepEqual(r.at(-1),point(400,300));assert.ok(orthogonal(r));
});
test('iki cihaz aynı yönde taşınırsa özel kablo şekli korunur',()=>{
 const l=manual(),before=route(l,[100,100],[400,300]),after=route(l,[140,130],[440,330]);
 assert.deepEqual(after,before.map(p=>point(p.x+40,p.y+30)));
});
test('atölyede cihaz sürükleme önceden taşınmış kabloyu günceller ve geri alınabilir',()=>{
 const {createApp}=require('./helpers/offline-dom.cjs'),app=createApp();
 const canvas=app.$('#networkCanvas');
 canvas.createSVGPoint=()=>({x:0,y:0,matrixTransform(){return {x:this.x,y:this.y}}});
 canvas.getScreenCTM=()=>({inverse:()=>({})});
 const devices=[{id:'a',kind:'pc',name:'PC1',x:38,y:48,ip:'192.168.1.31',mask:'255.255.255.0',gateway:'192.168.1.1',ports:'1',ipMode:'static'},{id:'b',kind:'pc',name:'PC2',x:338,y:248,ip:'192.168.1.32',mask:'255.255.255.0',gateway:'192.168.1.1',ports:'1',ipMode:'static'}];
 app.window.DTSNetworkWorkshop.openProject({workspaceMode:'network',name:'Test',networkPlan:{devices,links:[manual()],seq:2}});
 const d=()=>app.$('[data-link-index="0"]').querySelector('.net-link-hit').getAttribute('d'),before=d();
 app.$('[data-node="a"]').emit('pointerdown',{clientX:100,clientY:100});
 canvas.emit('pointermove',{clientX:140,clientY:130});canvas.emit('pointerup',{button:0,clientX:140,clientY:130});
 const after=d();assert.notEqual(after,before);assert.match(after,/^M140 130/);assert.match(after,/L400 300$/);
 app.$('[data-network-undo]').click();assert.equal(d(),before);
 app.$('[data-network-redo]').click();assert.equal(d(),after);
 app.$('[data-node="a"]').emit('pointerdown',{clientX:140,clientY:130});
 canvas.emit('pointermove',{clientX:160,clientY:150});canvas.emit('pointerup',{button:0,clientX:160,clientY:150});
 const again=d();assert.match(again,/^M160 150/);assert.match(again,/L260 150/);
 assert.equal((again.match(/L/g)||[]).length,(after.match(/L/g)||[]).length);
 app.$('[data-node="b"]').emit('pointerdown',{clientX:400,clientY:300});
 canvas.emit('pointermove',{clientX:430,clientY:320});canvas.emit('pointerup',{button:0,clientX:430,clientY:320});
 const other=d();assert.match(other,/^M160 150/);assert.match(other,/L430 320$/);
 app.$('[data-network-undo]').click();assert.equal(d(),again);
 app.$('[data-node="a"]').emit('pointerdown',{clientX:160,clientY:150});
 canvas.emit('pointermove',{clientX:180,clientY:170});canvas.emit('pointercancel',{});
 assert.equal(d(),again);
});
test('tekrar taşımada fazladan köşe birikmez ve diğer cihaz taşındığında geçiş korunur',()=>{
 const l=manual();l.routeFollowSide='a';
 const first=route(l,[140,130],[400,300]),next=route(l,[180,160],[400,300]);
 assert.equal(next.length,first.length);
 for(let i=0;i<4;i++)assert.deepEqual(next[i],point(first[i].x+40,first[i].y+30));
 ctx.rebaseCableForDevice(l,device(180,160),device(400,300),'b');
 assert.deepEqual(route(l,[180,160],[400,300]),next);
 l.routeFollowSide='b';const movedB=route(l,[180,160],[430,320]);
 assert.deepEqual(movedB[0],point(180,160));assert.deepEqual(movedB.at(-1),point(430,320));assert.ok(orthogonal(movedB));
 for(let i=1;i<next.length-1;i++)assert.ok(movedB.some(p=>p.x===next[i].x+30&&p.y===next[i].y+20));
});
test('otomatik kablo cihazı takip etmeye devam eder',()=>{
 const l={},before=route(l,[100,100],[400,300]),after=route(l,[150,125],[400,300]);
 assert.deepEqual(after[0],point(150,125));assert.deepEqual(after.at(-1),point(400,300));
 assert.ok(orthogonal(after));assert.notDeepEqual(after,before);assert.deepEqual(l,{});
});
