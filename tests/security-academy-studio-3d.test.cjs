'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const R=require('../dist/security-academy-ray-3d.js'),C=require('../dist/security-academy-contact-3d.js'),F=require('../dist/security-academy-fire-3d.js');
test('studio produces deterministic distinct rasters without mutating geometry',()=>{for(const g of [C.geometry(0),F.geometry('SEC-3-02',1)]){const s=JSON.stringify(g),a=R.renderStudio(g,96,64),b=R.renderStudio(g,96,64),c=R.renderScene(g,96,64);assert.ok(a.every((v,i)=>v===b[i]));assert.ok(a.some((v,i)=>v!==c[i]));assert.equal(JSON.stringify(g),s);assert.ok(a.every((v,i)=>i%4!==3||v===255));}});
test('legacy render preserved and studio camera and sampling change raster',()=>{const g=C.geometry(0),a=R.renderScene(g,96,64),b=C.render(0,96,64);assert.ok(a.every((v,i)=>v===b[i]));const p=R.renderStudio(g,96,64,0,{samples:1}),q=R.renderStudio(g,96,64,0,{samples:4}),v=R.renderStudio(g,96,64,1);assert.ok(p.some((x,i)=>x!==q[i]));assert.ok(q.some((x,i)=>x!==v[i]));});
test('invalid studio inputs rejected',()=>{assert.throws(()=>R.renderStudio([],96,64),RangeError);assert.throws(()=>R.renderStudio(C.geometry(0),96,64,0,{samples:3}),RangeError);});
