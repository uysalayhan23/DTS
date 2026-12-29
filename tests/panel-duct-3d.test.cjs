'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createApp}=require('./helpers/offline-dom.cjs'),Projects=require('../dist/project-store.js'),P=require('../dist/panel.js');
test('3D kanal gövdesi seçilir ve taşınır, geri alma yerleşimi korur',()=>{
 const project=Projects.editableCopy(JSON.parse(fs.readFileSync(path.join(__dirname,'../Kaydedilen_Projeler/03_Egitim_Panosu.odsdevre'))));
 project.panel.items=[];project.panel.rails=[];project.panel.wires=[];project.panel.ducts=[{id:'duct-3d',x:120,y:140,width:45,length:250,vertical:true,coverClosed:false}];
 const app=createApp({project}),camera=app.window.DTSPanelEditor.camera,p=app.window.DTSEditor.getProject().panel;
 const m=P.matrix(p,camera,'plate',60),start=P.project(m,130,150),end=P.project(m,130,175),node=app.$('[data-panel-id="duct-3d"]');
 assert.ok(node);node.emit('pointerdown',{clientX:start.x,clientY:start.y});
 app.window.emit('pointermove',{clientX:end.x,clientY:end.y});app.window.emit('pointerup',{button:0,clientX:end.x,clientY:end.y});
 assert.equal(app.save().panel.ducts[0].y,165);
 app.$('#undoBtn').click();assert.equal(app.save().panel.ducts[0].y,140);
 app.$('#redoBtn').click();assert.equal(app.save().panel.ducts[0].y,165);
});
