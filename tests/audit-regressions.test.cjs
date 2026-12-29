'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Projects=require('../dist/project-store.js');
const PanelWiring=require('../dist/panel-wiring.js');
const Physical=require('../dist/physical-metadata.js');
const Assemblies=require('../dist/assemblies.js');

test('saved projects remain listed when the optional index write fails',async()=>{
  const data=new Map();
  const storage={
    getItem:key=>data.has(key)?data.get(key):null,
    setItem(key,value){if(key==='dts-project-index')throw Error('quota');data.set(key,String(value))},
    removeItem:key=>data.delete(key),
    get length(){return data.size},
    key:i=>[...data.keys()][i]??null
  };
  const project={version:7,name:'Index recovery',workspaceMode:'control',components:[],wires:[]};
  const first=Projects.create({storage,indexedDB:null,env:{}});
  await first.put(project);
  assert.equal(first.list().length,1,'the live session keeps the persisted draft visible');
  const reopened=Projects.create({storage,indexedDB:null,env:{}});
  assert.equal(reopened.list().length,0,'the persisted index was deliberately unavailable');
  const recovered=await reopened.hydrateIndex();
  assert.equal(recovered.length,1,'startup reconstructs the index from the saved project');
  assert.equal((await reopened.get(project.projectId)).name,'Index recovery');
});

test('door-only panel cable cannot be assigned a mounting-plate accessory route',()=>{
  const byId={device:{id:'device',w:100,h:100,pins:[
    {id:'1',label:'1',x:50,y:100,side:'bottom'},
    {id:'2',label:'2',x:50,y:100,side:'bottom'}
  ]}};
  const project={width:400,height:300,items:[
    {id:'a',typeId:'device',x:20,y:20,w:100,h:100,mount:'door'},
    {id:'b',typeId:'device',x:250,y:20,w:100,h:100,mount:'door'}
  ],ducts:[{id:'d1',kind:'duct',x:150,y:150,width:20,length:100,vertical:false}],wires:[]};
  const wire={id:'w1',from:{c:'a',p:'1'},to:{c:'b',p:'2'},accessoryId:'d1'};
  assert.equal(PanelWiring.canThreadThroughAccessory(project,byId,wire),false);
  project.wires.push(wire);
  assert.deepEqual(PanelWiring.routes(project,byId,wire),[]);
  project.items[1].mount='plate';
  assert.equal(PanelWiring.canThreadThroughAccessory(project,byId,wire),true);
});

test('three-pole MCB dimensions follow the manufacturer record and family visual is staged',()=>{
  const product=Physical.get({id:'mcb-3p',siemensPhoto:'5SL6316-7',pins:[]});
  assert.ok(product);
  assert.equal(product.widthMm,54);
  assert.equal(product.heightMm,90);
  assert.equal(product.visualMatchStatus,'family');
  const spec=Physical.panelSpec({id:'mcb-3p',siemensPhoto:'5SL6316-7',pins:[]});
  assert.equal(spec.panelGeometryStatus,'staged');
  assert.ok(spec.panelGeometryBlockers.includes('exact-visual'));
});

test('auxiliary contact uses the current DTS assembly module and follows parent edits',()=>{
  const defs={
    coil:{id:'coil',kind:'coil-pulse',w:120,h:120,pins:[{id:'A1'},{id:'A2'}]},
    'contact-no':{id:'contact-no',kind:'contact-no',w:80,h:80,pins:[{id:'13'},{id:'14'}]}
  };
  const project={components:[{id:'c1',ref:'K1',typeId:'coil',x:0,y:0}],wires:[]};
  let n=0;
  Assemblies.add(project,project.components[0],defs.coil,defs,prefix=>prefix+(++n));
  const aux=project.components.find(c=>c.auxFor==='c1');
  assert.ok(aux);
  assert.equal(aux.ref,'K1');
  project.components[0].ref='K2';
  Assemblies.sync(project,defs,'iec');
  assert.equal(aux.ref,'K2');
  assert.equal(Assemblies.definition(defs[aux.typeId],aux,'material')._auxOnly,true);
});

test('index HTML has no literal newline text and points at the fresh fix scripts',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
  assert.doesNotMatch(html,/\\n\s*<script/);
  for(const file of ['project-store','library','sensors','conductors','physical-metadata'])
    assert.match(html,new RegExp(file+'\\.js\\?rev=20261221-dts-audit-fix1'));
  assert.match(html,/panel-wiring\.js\?rev=20261229-panel-label-drag1/);
  for(const file of ['wire-layout']) assert.match(html,new RegExp(file+'\\.js\\?rev=20261229-wire-layout1'));
  assert.match(html,/panel-editor\.js\?rev=20261229-panel-label-drag1/);
  assert.match(html,/app\.js\?rev=20261229-gas138fix1/);
  assert.match(html,/network-workshop\.js\?rev=20261229-network-follow3/);
  assert.match(html,/studio\.js\?rev=20261222-startup-diagnostic2/);
});
