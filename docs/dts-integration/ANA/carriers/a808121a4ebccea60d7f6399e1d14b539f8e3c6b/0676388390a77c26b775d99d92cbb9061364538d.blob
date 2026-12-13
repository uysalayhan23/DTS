'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('../dist/security-academy-contact-3d.js');
test('ideal contact pads touch the selected fixed pad',()=>{for(let i=0;i<2;i++){const g=A.geometry(i),m=g.find(o=>o.name==='moving pad'),f=g.find(o=>o.name===(i?'NO pad':'NC pad'));assert.equal(Math.hypot(...m.c.map((v,j)=>v-f.c[j])),m.r+f.r);assert.equal(A.state(i).nc,i===0);assert.equal(A.state(i).no,i===1);}});
test('actual raster changes with geometry and camera',()=>{const a=A.render(0,96,64),b=A.render(1,96,64),c=A.render(0,96,64,1);assert.equal(a.length,96*64*4);assert.ok(a.some((v,i)=>v!==b[i]));assert.ok(a.some((v,i)=>v!==c[i]));assert.ok(a.every((v,i)=>i%4!==3||v===255));});
test('invalid states and render bounds rejected',()=>{assert.throws(()=>A.geometry(2),RangeError);assert.throws(()=>A.render(0,800,320),RangeError);});

test('V8 mechanical supports preserve ideal contact and closed/open observation',()=>{for(let p=0;p<2;p++){const g=A.geometry(p);assert.equal(g.filter(o=>o.name.startsWith('base fastening plate')).length,4);assert.equal(g.filter(o=>o.name.startsWith('COM pivot retaining plate')).length,2);assert.equal(new Set(g.map(o=>o.name)).size,g.length);const m=g.find(o=>o.name==='moving pad'),f=g.find(o=>o.name===(p?'NO pad':'NC pad'));assert.equal(Math.hypot(...m.c.map((v,i)=>v-f.c[i])),m.r+f.r);}});
