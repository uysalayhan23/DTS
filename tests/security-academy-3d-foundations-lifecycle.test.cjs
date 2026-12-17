'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,'../dist/security-academy-'+n+'.js'),'utf8');
const walk=n=>[n,...n.children.flatMap(walk)];
function setup(name,id){
 const observers=[],nodes=new Map();
 class E{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.events={};this.textContent='';this.hidden=false;this.value='0';this.disabled=false;}
 append(...v){this.children.push(...v);}replaceChildren(...v){this.children=v;}setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}addEventListener(k,f){this.events[k]=f;}click(){if(this.onclick)this.onclick();else if(this.events.click)this.events.click();}focus(){}getContext(){return null;}}
 const n=k=>{if(!nodes.has(k))nodes.set(k,new E('div'));return nodes.get(k)},item=(id,on)=>{const e=new E('button');e.textContent=id+' · Ders';e.setAttribute('aria-pressed',String(on));return e;};
 const a=item(id,true),b=item('NOT-A-LESSON',false);n('lessons').replaceChildren(a,b);
 const doc={readyState:'complete',getElementById:n,createElement:t=>new E(t)};
 vm.runInNewContext(read(name),{window:{document:doc,SecAcademyRay3D:{}},MutationObserver:class{constructor(f){this.f=f;}observe(target,options){observers.push({f:this.f,options});}}});
 return {a,b,host:n(name==='foundations'?'sec-foundation-lab':'sec-'+name),flush:()=>observers[0].f(),options:observers[0].options};
}
for(const name of ["access-3d","basics-3d","contact-3d","device-3d","fire-3d","panel-modules-3d","project-3d","sensor-3d","transducer-3d"]){
 const m=require('../dist/security-academy-'+name+'.js');
 test(name+' unique selection and retired callbacks',()=>{
  const {a,b,host,flush,options}=setup(name,m.ids[0]),buttons=()=>walk(host).filter(n=>n.tag==='button');
  assert.equal(host.hidden,false);const old=buttons();old[1].click();assert.equal(old[1].getAttribute('aria-pressed'),'true');
  flush();assert.equal(buttons()[1],old[1]);b.setAttribute('aria-pressed','true');old[0].click();assert.equal(old[1].getAttribute('aria-pressed'),'true');
  flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);old[0].click();assert.equal(old[1].getAttribute('aria-pressed'),'true');
  b.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,false);const fresh=buttons();assert.notEqual(fresh[0],old[0]);old[1].click();assert.equal(fresh[0].getAttribute('aria-pressed'),'true');fresh[1].click();assert.equal(fresh[1].getAttribute('aria-pressed'),'true');
  a.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,true);assert.equal(options.attributes,true);assert.equal(options.subtree,true);assert.equal(options.attributeFilter.join(','),'aria-pressed');
 });
}
test('foundations rejects ambiguous selection and retired submission, reset and select callbacks',()=>{
 const {a,b,host,flush,options}=setup('foundations','SEC-1-01'),buttons=()=>walk(host).filter(n=>n.tag==='button'),coverage=()=>walk(host).find(n=>n.textContent.startsWith('Denenen durum:'));
 assert.equal(host.hidden,false);const old=buttons(),oldCoverage=coverage(),oldSelect=walk(host).find(n=>n.tag==='select');old[0].click();const initial=oldCoverage.textContent;
 b.setAttribute('aria-pressed','true');old[1].click();assert.equal(old[0].getAttribute('aria-pressed'),'true');assert.equal(oldCoverage.textContent,initial);
 const result=walk(host).find(n=>n.className==='sec-foundation-result'),oldResult=result.children;oldSelect.events.change();assert.equal(result.children,oldResult);assert.equal(old[0].getAttribute('aria-pressed'),'true');
 old.at(-1).click();assert.equal(oldCoverage.textContent,initial);flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);
 b.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,false);const fresh=buttons();old[1].click();assert.equal(fresh[0].getAttribute('aria-pressed'),'false');fresh[0].click();assert.equal(fresh[0].getAttribute('aria-pressed'),'true');
 assert.equal(options.attributes,true);assert.equal(options.subtree,true);assert.equal(options.attributeFilter.join(','),'aria-pressed');
});
