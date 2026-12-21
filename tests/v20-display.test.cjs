'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const V20=require('../dist/v20.js');
const V20UI=require('../dist/v20-ui.js');
const Symbols=require('../dist/symbols.js');

const definition={w:260,h:380};
function component(){const c={id:'v20-display-test'};V20.create(c);return c;}

test('SINAMICS V20 photo LCD is blank when the drive has no power',()=>{
  const c=component();
  c._v20={powered:false,hz:0,voltage:0,bus:0,current:0,rpm:0,target:0,ai:[],ao:0,status:'ENERJİ YOK'};
  const svg=V20UI.markup(c,true,definition);
  assert.match(svg,/class="v20-photo-display"/);
  assert.match(svg,/data-v20-screen-reading="r0024"/);
  assert.match(svg,/data-v20-screen-value=""/);
  assert.match(svg,/fill="#6c7959"/);
  assert.doesNotMatch(svg,/class="v20-photo-value"/);
});

test('SINAMICS V20 photo LCD follows live output frequency and power transitions',()=>{
  const c=component();
  c._v20={powered:true,hz:37.5,voltage:172.5,bus:325,current:4.2,rpm:1050,target:50,ai:[],ao:0,status:'ÇALIŞIYOR'};
  let svg=V20UI.markup(c,true,definition);
  assert.match(svg,/data-v20-screen-value="37\.50"/);
  assert.match(svg,/class="v20-photo-unit"[^>]*>Hz<\/text>/);
  c._v20={...c._v20,hz:12.25};
  svg=V20UI.markup(c,true,definition);
  assert.match(svg,/data-v20-screen-value="12\.25"/);
  c._v20={...c._v20,powered:false,hz:0};
  svg=V20UI.markup(c,true,definition);
  assert.match(svg,/data-v20-screen-value=""/);
});

test('SINAMICS V20 photo LCD follows display selection and fault state',()=>{
  const c=component();
  c._v20={powered:true,hz:25,voltage:115,bus:325,current:3.1,rpm:700,target:30,ai:[],ao:0,status:'ÇALIŞIYOR'};
  c.v20.display=1;
  let svg=V20UI.markup(c,true,definition);
  assert.match(svg,/data-v20-screen-reading="r0025"/);
  assert.match(svg,/data-v20-screen-value="115\.00"/);
  assert.match(svg,/class="v20-photo-unit"[^>]*>V<\/text>/);
  c._v20={...c._v20,fault:'F1'};
  svg=V20UI.markup(c,true,definition);
  assert.match(svg,/data-v20-screen-value="F1"/);
  assert.match(svg,/class="v20-photo-value"[^>]*>F1<\/text>/);
});

test('the material scene paints the live LCD after the static V20 product photo',()=>{
  const c=component();
  c._v20={powered:true,hz:18.75,voltage:86.25,bus:325,current:3.1,rpm:525,target:30,ai:[],ao:0,status:'ÇALIŞIYOR'};
  const d={id:'sinamics-v20-1p',kind:'vfd',materialAsset:'sinamics-v20-book',w:260,h:380,pins:[]};
  const svg=Symbols.markup(d,c,{mode:'material'});
  assert.ok(svg.indexOf('class="material-art"')>=0);
  assert.ok(svg.indexOf('class="v20-photo-display"')>svg.indexOf('class="material-art"'));
  assert.match(svg,/data-v20-screen-value="18\.75"/);
});

test('the page cache key changes for the live V20 display renderer',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
  assert.match(html,/v20-ui\.js\?rev=20261221-v20-live-display1/);
});
