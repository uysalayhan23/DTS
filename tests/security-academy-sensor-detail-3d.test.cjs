'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const R=require('../dist/security-academy-ray-3d.js'),A=require('../dist/security-academy-sensor-3d.js'),I=require('../dist/security-academy-inspector-3d.js');
test('three sensor models retain separate rigid parts and unknown measurement',()=>{for(const id of A.ids){const a=A.geometry(id,0),b=A.geometry(id,1);assert.equal(a.filter(o=>o.name.startsWith('PCB support')).length,4);assert.ok(I.translationPair(a,b));assert.equal(A.state(id,1).measurement,null);const p=R.renderStudio(a,96,64),q=R.renderStudio(b,96,64);assert.ok(p.some((v,i)=>v!==q[i]));}});
test('heat and multi rims preserve central opening',()=>{for(const id of ['SEC-3-03','SEC-4-04']){const o=A.geometry(id,0).find(o=>o.name==='housing upper rim');assert.equal(R.hit(o,[0,0,40],[0,0,-1]),null);assert.ok(R.hit(o,[18,0,40],[0,0,-1]));}});
