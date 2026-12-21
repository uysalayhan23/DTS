'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const assemblies=require('../dist/assemblies.js');
const defs={coil:{id:'coil',kind:'coil-pulse',w:120,h:120,pins:[{id:'A1'},{id:'A2'}]},'contact-no':{id:'contact-no',kind:'contact-no',w:80,h:80,pins:[{id:'13'},{id:'14'}]}};
function project(){return {workspaceMode:'control',name:'Assembly QA',components:[{id:'c1',ref:'K1',typeId:'coil',x:0,y:0}],wires:[]}}
test('DTSAssemblies.add creates an auxiliary contact linked to its parent',()=>{const p=project();let n=0;assemblies.add(p,p.components[0],defs.coil,defs,prefix=>prefix+(++n));const aux=p.components.find(c=>c.auxFor==='c1');assert.ok(aux);assert.equal(aux.ref,'K1');assert.equal(aux.typeId,'contact-no')});
test('DTSAssemblies.sync updates the auxiliary reference after the parent is renamed',()=>{const p=project();let n=0;assemblies.add(p,p.components[0],defs.coil,defs,prefix=>prefix+(++n));const aux=p.components.find(c=>c.auxFor==='c1');p.components[0].ref='K3';assemblies.sync(p,defs,'iec');assert.equal(aux.ref,'K3')});
test('DTSAssemblies.definition keeps the companion contact as an auxiliary only in material view',()=>{const p=project();let n=0;assemblies.add(p,p.components[0],defs.coil,defs,prefix=>prefix+(++n));const aux=p.components.find(c=>c.auxFor==='c1');assert.equal(assemblies.definition(defs[aux.typeId],aux,'material')._auxOnly,true);assert.equal(assemblies.definition(defs[aux.typeId],aux,'iec')._auxOnly,undefined)});
