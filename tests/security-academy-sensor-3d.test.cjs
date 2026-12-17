'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const R=require('../dist/security-academy-ray-3d.js'),A=require('../dist/security-academy-sensor-3d.js'),F=require('../dist/security-academy-fire-3d.js');
test('three detector lessons preserve parts across exploded views',()=>{assert.equal(A.ids.length,3);for(const id of A.ids){const a=A.geometry(id,0),b=A.geometry(id,1);assert.equal(a.length,b.length);assert.equal(a.map(o=>o.name).join(),b.map(o=>o.name).join());assert.equal(A.state(id,1).measurement,null);}});
test('geometry and camera affect raster',()=>{for(const id of A.ids){const a=R.renderScene(A.geometry(id,0),96,64),b=R.renderScene(A.geometry(id,1),96,64),c=R.renderScene(A.geometry(id,0),96,64,1);assert.ok(a.some((v,i)=>v!==b[i]));assert.ok(a.some((v,i)=>v!==c[i]));}});
test('enlarged educational particles do not imply output',()=>{const a=R.renderScene(F.geometry('SEC-3-02',0),120,80),b=R.renderScene(F.geometry('SEC-3-02',1),120,80);let n=0;for(let i=0;i<a.length;i+=4)if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])n++;assert.ok(n>6);assert.equal(F.state('SEC-3-02',1).observation,null);});
