'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const R=require('../dist/security-academy-ray-3d.js'),A=require('../dist/security-academy-access-3d.js');
test('six lessons preserve component identity across educational views',()=>{assert.equal(A.ids.length,6);for(const id of A.ids){const g=A.geometry(id,0),h=A.geometry(id,1);assert.equal(g.map(o=>o.name).join(),h.map(o=>o.name).join());assert.equal(new Set(g.map(o=>o.name)).size,g.length);assert.equal(A.state(id,1).authorization,null);assert.equal(A.state(id,1).physicalObservation,null);}});
test('all families have responsive 3D raster views',()=>{for(const id of A.ids){const a=R.renderScene(A.geometry(id,0),96,64),b=R.renderScene(A.geometry(id,1),96,64),c=R.renderScene(A.geometry(id,0),96,64,1);assert.ok(a.some((v,i)=>v!==b[i]));assert.ok(a.some((v,i)=>v!==c[i]));}});
test('invalid selections rejected',()=>{assert.throws(()=>A.geometry('SEC-5-04',2),RangeError);assert.throws(()=>A.geometry('SEC-9-99',0),RangeError);});

test('V8 mechanical detail preserves rigid identities, open rings and educational boundaries',()=>{const I=require('../dist/security-academy-inspector-3d.js');for(const id of A.ids){const g=A.geometry(id,0),h=A.geometry(id,1);assert.ok(I.translationPair(g,h));assert.ok(g.some(o=>o.innerR>0));for(const o of g.filter(o=>o.innerR>0)){assert.equal(R.hit(o,[o.c[0],o.c[1],o.c[2]+30],[0,0,-1]),null);assert.ok(R.hit(o,[o.c[0]+(o.r+o.innerR)/2,o.c[1],o.c[2]+30],[0,0,-1]));}}});
