'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../dist/arduino-library.js'),P=require('../dist/physical-metadata.js'),W=require('../dist/workspace-space.js');
const app=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8');
const code=app.slice(app.indexOf('  function updateScaleReferenceInspector(c){'),app.indexOf('  function updateProperties(){'));
class El {
  constructor(){this.dataset={};this.children=[];this.style={};this.open=false;this.hidden=false;this.innerHTML='';this.value='';}
  replaceChildren(){this.children=[];this.innerHTML='';this.value='';}
  appendChild(x){this.children.push(x);if(this.children.length===1&&x.value)this.value=x.value;}
  querySelector(){return this.innerHTML.includes('<svg')?new El():null;}
  setAttribute(){}
}
test('reference inspector remains opt-in and view-local for DIP and WAZ5',()=>{
  const host=new El(),body=new El(),choice=new El(),doc={createElement:()=>new El()},byId=Object.fromEntries(A.components.map(x=>[x.id,x]));
  byId['converter-pressure']={id:'converter-pressure',instrument:'waz5'};
  const project={workspaceMode:'arduino'};
  const update=new Function('$','document','byId','Arduino','Physical','WorkspaceSpace','project',code+'\nreturn updateScaleReferenceInspector;')(id=>({'#dtsScaleReference':host,'#dtsScaleReferenceBody':body,'#dtsScaleReferenceChoice':choice}[id]),doc,byId,A,P,W,project);
  const models=A.components.filter(d=>A.packageDatumReference(d,W));assert.equal(models.length,11);
  for(const d of models){const c=Object.freeze({id:d.id,typeId:d.id});update(c);assert.ok(!host.hidden&&!host.open);host.open=true;host.ontoggle();assert.ok(body.innerHTML.includes('<svg'));choice.value='board';choice.onchange();assert.ok(body.innerHTML.includes('<svg')&&body.innerHTML.includes('data-board-hole-reference'));host.open=false;host.ontoggle();assert.equal(body.innerHTML,'');}
  update(Object.freeze({id:'waz',typeId:'converter-pressure'}));assert.equal(host.hidden,false);host.open=true;
  for(const view of ['top','bottom','front','back','left','right']){choice.value=view;choice.onchange();assert.ok(body.innerHTML.includes('data-waz5-dxf-view="'+view+'"'));}
  update(null);assert.ok(host.hidden&&!host.open&&!body.innerHTML);
  project.workspaceMode='panel';update({id:'waz',typeId:'converter-pressure'});assert.equal(host.hidden,true);
});
