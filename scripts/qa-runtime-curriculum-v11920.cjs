'use strict';
// Execute the current offline application loader. Only DOM script transport is
// simulated; all layer selection, ordering, cache checks and execution are real.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const DIST=path.resolve(__dirname,'../dist');
const readLocal=f=>fs.readFileSync(path.join(DIST,f),'utf8');
async function loadRuntimeCurriculum({readSource=readLocal}={}){
 const scripts=[],loadedScripts=[],errors=[],root={};let context;
 const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
 const localSrc=src=>{
  if(typeof src!=='string'||!/^tutorial-[a-z0-9.-]+\.js\?(?:v|rev)=[a-zA-Z0-9._-]+$/.test(src))throw Error('Nonlocal or unversioned tutorial script: '+String(src));
  return src.split('?')[0];
 };
 function execute(src){const file=localSrc(src),code=readSource(file);if(typeof code!=='string')throw Error('Missing source '+file);
  if(loadedScripts.some(s=>s.src.split('?')[0]===file))throw Error('Duplicate tutorial script execution: '+file);
  vm.runInContext(code,context,{filename:file,timeout:10000});loadedScripts.push({src,sha256:hash(code)});
 }
 const document={readyState:'loading',addEventListener(){},querySelectorAll(selector){if(selector!=='script[src]')throw Error('Unexpected loader DOM query: '+selector);return [...scripts]},
  createElement(tag){if(tag!=='script')throw Error('Unexpected loader DOM element: '+tag);const events=new Map();return {dataset:{},getAttribute(k){return this[k]},addEventListener(k,f){const a=events.get(k)||[];a.push(f);events.set(k,a)},remove(){const i=scripts.indexOf(this);if(i>=0)scripts.splice(i,1)},emit(k){const a=events.get(k)||[];events.delete(k);for(const f of a)f()}}},
  head:{appendChild(s){scripts.push(s);queueMicrotask(()=>{try{execute(s.src);s.emit('load')}catch(err){errors.push({src:s.src,message:String(err.message||err)});s.emit('error')}})}}};
 root.document=document;context=vm.createContext({window:root,document,console,queueMicrotask});
 const html=readSource('index.html');const bootstraps=[...html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi)].map(m=>m[1]).filter(s=>s.split('?')[0].endsWith('/tutorial-bootstrap.js')||s.split('?')[0]==='tutorial-bootstrap.js');
 if(bootstraps.length!==1)throw Error('Expected exactly one tutorial bootstrap in index.html');
 try{
  execute(bootstraps[0]);
  if(typeof root.DTSTutorialBootstrap?.ensure!=='function')throw Error('Missing bootstrap API');
  const mode=await root.DTSTutorialBootstrap.ensure();
  if(typeof mode?.ensureCurriculumLoaded!=='function'||await mode.ensureCurriculumLoaded()!==true)throw Error('Curriculum loader did not complete');
 }catch(err){throw Error('Runtime curriculum loading failed: '+(errors.length?errors.map(e=>e.src+': '+e.message).join('; '):String(err.message||err)))}
 if(errors.length)throw Error('Runtime curriculum execution errors: '+JSON.stringify(errors));
 const L=root.DTSTutorialLessons;if(!L||!Array.isArray(L.lessons)||!L.lessons.length||!L.byId)throw Error('Missing runtime curriculum');
 const seen=new Set();const primary=L.lessons.length;
 const supplemental=L.supplementalLessons??[];if(!Array.isArray(supplemental))throw Error('Invalid supplemental lessons');
 for(const l of [...L.lessons,...supplemental]){if(typeof l?.id!=='string'||!l.id||seen.has(l.id))throw Error('Invalid or duplicate lesson ID: '+l?.id);seen.add(l.id);if(L.byId[l.id]!==l)throw Error('Stale byId entry: '+l.id)}
 // The battery comparison is reachable from a primary lesson but is not part of
 // the official numbered curriculum. Validate it explicitly without inflating count.
 if(Object.keys(L.byId).length!==seen.size||L.count!==primary)throw Error('Runtime byId/count mismatch');
 return {curriculum:L,loadedScripts};
}
async function auditRuntimeWith(audit,options={}){
 const {curriculum:L,loadedScripts}=await loadRuntimeCurriculum(options);
 const before=JSON.stringify([L.lessons,L.supplementalLessons??[]]);
 const report=await audit(L);
 if(JSON.stringify([L.lessons,L.supplementalLessons??[]])!==before)throw Error('Runtime audit modified the canonical curriculum');
 return {...report,source:'actual-index-bootstrap',loadedScripts,canonicalUnchanged:true};
}
module.exports={loadRuntimeCurriculum,auditRuntimeWith};
