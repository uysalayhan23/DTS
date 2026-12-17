'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const R=require('../dist/security-resistor-inspection.js');
const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');
function layout(){
 const map=new Map(),q=[],cancelled=[],notes=[];
 class E{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={};this.dataset={};this.events={};this.classList={remove(){},add(){},toggle(){}};this.isConnected=true;this.offsetWidth=100;this.offsetHeight=80;this.offsetLeft=20;this.offsetTop=30;this.capture=new Set();}
 setAttribute(k,v){this.attrs[k]=v;} addEventListener(k,f){this.events[k]=f;} getBoundingClientRect(){return {width:100};} insertBefore(n){n.parent=this;this.children.unshift(n);} querySelector(k){return this.children.find(n=>'.'+n.className===k)||null;} querySelectorAll(k){return k==='.device[data-device]'?this.children.filter(n=>n.dataset.device):[];} remove(){this.isConnected=false;this.parent.children=this.parent.children.filter(n=>n!==this);} setPointerCapture(i){if(this.failCapture)throw Error('capture');this.capture.add(i);} hasPointerCapture(i){return this.capture.has(i);} releasePointerCapture(i){this.capture.delete(i);}}
 const get=id=>{if(!map.has(id))map.set(id,new E('div'));return map.get(id)};
 const cards=['a','b'].map(id=>{const c=new E('div');c.dataset.device=id;return c;});get('devices').children=cards;
 const document={getElementById:get,createElement:t=>new E(t),addEventListener(){}},window={cancelAnimationFrame:i=>cancelled.push(i)},raf=f=>{q.push(f);return q.length-1};
 vm.runInNewContext(read('security-intrusion-layout.js'),{window,document,requestAnimationFrame:raf});
 const api=window.DTSIntrusionLayout,model={wires:[]},render=()=>api.render(model,()=>notes.push('draw'));api.bind(render);get('layout-toggle').onclick();
 return {api,cards,q,cancelled,notes,render,grip:c=>c.querySelector('.device-grip')};
}
const event=(pointerId,extra={})=>({pointerId,isPrimary:true,button:0,clientX:0,clientY:0,preventDefault(){},stopPropagation(){},...extra});
test('layout rejects detached grip and cross-grip pointer callbacks; frame zero is a real handle',()=>{
 const x=layout(),[a,b]=x.cards,old=x.grip(a),other=x.grip(b);
 old.events.pointerdown(event(7));other.events.pointermove(event(7,{clientX:100}));assert.equal(b.style.left,'20px');
 other.events.pointercancel(event(7));old.events.pointermove(event(7,{clientX:16}));assert.equal(a.style.left,'36px');assert.equal(x.q.length,1);
 old.events.pointerup(event(7));x.render();const fresh=x.grip(a),before=a.style.left;old.events.keydown(event(7,{key:'ArrowRight'}));assert.equal(a.style.left,before);
 fresh.events.keydown(event(7,{key:'ArrowRight'}));assert.equal(a.style.left,'52px');x.q[0]();assert.equal(x.notes.length,0);x.q.at(-1)();assert.equal(x.notes.length,1);assert.ok(x.cancelled.includes(0));
 fresh.failCapture=true;fresh.events.pointerdown(event(9));fresh.failCapture=false;fresh.events.pointerdown(event(10));fresh.events.pointermove(event(10,{clientX:16}));assert.equal(a.style.left,'68px');assert.equal(x.api.cancelActiveDrag(),true);assert.equal(a.style.left,'52px');
});
test('resistor raster finite periodic camera angles and normalized geometry preserve real material IDs',()=>{
 const options={width:80,height:48,profile:'axial',mode:'technical',pitch:-22};
 const yaw=Number.MAX_VALUE,base=R.raster({...options,yaw:yaw%360}),extreme=R.raster({...options,yaw});assert.ok(base.visible.length>0);assert.deepEqual(extreme.ids,base.ids);assert.deepEqual(extreme.rgba,base.rgba);
 for(const profile of Object.keys(R.profiles)){const mesh=R.mesh(profile);assert.ok(mesh.length>0);for(const t of mesh){assert.ok(t.id>=1&&t.id<=5&&t.v.flat().every(Number.isFinite)&&t.n.every(Number.isFinite));const a=t.v[0],b=t.v[1],c=t.v[2],u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];assert.ok(Math.hypot(...cross)>1e-12);assert.ok(cross.reduce((s,x,i)=>s+x*t.n[i],0)>0);}
 const img=R.raster({...options,profile,yaw:18});assert.ok(img.visible.length>0);assert.ok(img.ids.every(id=>!(id&127)||(id&127)<=5));assert.equal(img.rgba.length,80*48*4);}
});
