'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {curriculum:L,make}=require('./helpers/tutorial-opening-gate.cjs').openingGate();
const Arduino=require('../dist/arduino-runtime.js'),defs=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs').catalog();
const part=(p,id)=>p.components.find(c=>c.id===id);
const edge=(w,a,ap,b,bp)=>[w.from,w.to].some(e=>e.c===a&&e.p===ap)&&[w.from,w.to].some(e=>e.c===b&&e.p===bp);
const add=(p,a,ap,b,bp)=>p.wires.push({id:'ir-new-'+p.wires.length,from:{c:a,p:ap},to:{c:b,p:bp},role:'SIGNAL',color:'#8b5cf6',size:'1.5',points:[]});
const sample=(p,now=1000)=>{part(p,'trigger').state=true;const x=Arduino.tick(p,defs,{now});return {on:!!(part(p,'led')||part(p,'relay'))._active,errors:x.errors};};
for(const id of ['electronic-component-basics-outline-029','electronic-component-basics-outline-030']){
 test(id+' rejects bypassed switch or resistor and mechanical-only transmitter route immediately',()=>{
  for(const change of [p=>add(p,'trigger','13','trigger','14'),p=>add(p,'irres','1','irres','2'),p=>add(p,'tx','A','tx','K'),p=>{p.wires.find(w=>edge(w,'irres','2','tx','A')).mechanical=true;}]){
   const p=make(L.byId[id]);assert.equal(sample(p,0).on,true);change(p);
   const x=sample(p,0);assert.equal(x.on,false);assert.ok(x.errors.some(s=>s.includes('IR')));
  }
 });
 test(id+' real transmitter path through a junction remains valid',()=>{
  const p=make(L.byId[id]),i=p.wires.findIndex(w=>edge(w,'irres','2','tx','A'));assert.ok(i>=0);
  const [w]=p.wires.splice(i,1);p.junctions??=[];p.junctions.push({id:'ir-join',x:300,y:300});
  p.wires.push({...w,id:'ir-a',to:{j:'ir-join'}},{...w,id:'ir-b',from:{j:'ir-join'}});
  assert.equal(sample(p,0).on,true);
 });
}
