'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function createTutorialRuntime(root,{failFile}={}){
 const scripts=[],errors=[],requested=[],nodes={};
 for(const id of ['tutorialDashboard','tutorialStats','tutorialTopicGrid','tutorialGroupFilters'])nodes['#'+id]={hidden:true,innerHTML:'',textContent:'',scrollIntoView(){}};
 const doc={readyState:'loading',body:{classList:{add(){},remove(){}}},addEventListener(){},
  querySelector:s=>nodes[s]||null,querySelectorAll:s=>s==='script[src]'?scripts:[],
  createElement(tag){const handlers={};return {tagName:tag,dataset:{},src:'',addEventListener(k,f){handlers[k]=f},getAttribute(k){return k==='src'?this.src:null},remove(){const i=scripts.indexOf(this);if(i>=0)scripts.splice(i,1)},emit(k){handlers[k]?.()}}}};
 const ctx={document:doc,console,localStorage:{getItem(){return null},setItem(){}},setTimeout,clearTimeout,URL,Blob,structuredClone};
 ctx.DTSEditor={toast:m=>errors.push({toast:m})};ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 doc.head={appendChild(el){scripts.push(el);requested.push(el.src);queueMicrotask(()=>{
  const f=el.src.split('?')[0];if(typeof failFile==='function'?failFile(f):f===failFile){el.emit('error');return}
  let source;try{source=fs.readFileSync(path.join(root,'dist',f),'utf8')}catch(e){el.emit('error');return}
  try{vm.runInContext(source,ctx,{filename:f,timeout:15000})}catch(e){errors.push({file:f,error:e.message})}
  el.emit('load');
 });return el}};
 vm.runInContext(fs.readFileSync(path.join(root,'dist/tutorial-bootstrap.js'),'utf8'),ctx,{filename:'tutorial-bootstrap.js'});
 return {ctx,doc,nodes,errors,requested};
}
module.exports={createTutorialRuntime};
