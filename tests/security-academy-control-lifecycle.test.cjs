'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'..','dist',name),'utf8');
function setup(name){
 const nodes=new Map(),observers=[];
 class E{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.events={};this.textContent='';this.innerHTML='';this.hidden=false;this.disabled=false;this.style={setProperty(){}};this.classList={toggle(){}};}
  append(...v){this.children.push(...v);}replaceChildren(...v){this.children=v;}setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}
  addEventListener(k,f){this.events[k]=f;}click(){if(this.onclick)this.onclick();else if(this.events.click)this.events.click();}focus(){}
 }
 const d={readyState:'complete',getElementById(k){if(!nodes.has(k))nodes.set(k,new E('div'));return nodes.get(k);},createElement:k=>new E(k)};
 const n=k=>d.getElementById(k),ctx={window:{document:d},MutationObserver:class{constructor(f){this.f=f;}observe(target,options){observers.push({f:this.f,target,options});}}};
 if(name==='panel'){const item=(id,on)=>{const e=new E('button');e.textContent=id+' · Ders';e.setAttribute('aria-pressed',String(on));return e;};n('lessons').replaceChildren(item('SEC-2-01',true),item('SEC-7-05',false));}
 vm.runInNewContext(read(name==='panel'?'security-academy-panel-exhibit.js':'security-academy.js'),ctx);
 return {n,observers};
}
const walk=e=>[e,...e.children.flatMap(walk)];
test('panel rejects ambiguous and retired callbacks before and after observer',()=>{
 const {n,observers}=setup('panel'),host=n('sec-panel-exhibit'),[a,b]=n('lessons').children,flush=()=>observers[0].f(),buttons=()=>walk(host).filter(e=>e.tag==='button');
 assert.equal(host.hidden,false);const old=buttons();old[1].click();assert.equal(old[1].getAttribute('aria-pressed'),'true');
 flush();assert.equal(buttons()[1],old[1]);b.setAttribute('aria-pressed','true');old[0].click();assert.equal(old[1].getAttribute('aria-pressed'),'true');
 flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);old[0].click();assert.equal(old[1].getAttribute('aria-pressed'),'true');
 b.setAttribute('aria-pressed','false');flush();const fresh=buttons();assert.equal(host.hidden,false);assert.notEqual(fresh[0],old[0]);old[1].click();assert.equal(fresh[0].getAttribute('aria-pressed'),'true');fresh[1].click();assert.equal(fresh[1].getAttribute('aria-pressed'),'true');
 a.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,true);assert.equal(observers[0].options.attributes,true);assert.equal(observers[0].options.subtree,true);assert.equal(observers[0].options.attributeFilter.join(','),'aria-pressed');
});
test('retired question, unit, lesson, block and removal controls cannot mutate current render',()=>{
 const {n}=setup('academy'),click=(k,i)=>n(k).children[i].click(),choices=()=>n('choices').children,blocks=()=>n('blocks').children;
 const retiredChoice=choices()[0],retiredLesson=n('lessons').children[1],retiredTrack=n('tracks').children[1];click('lessons',1);choices()[1].click();const feedback=n('feedback').textContent;
 retiredChoice.click();assert.equal(n('feedback').textContent,feedback);assert.equal(choices()[1].getAttribute('aria-pressed'),'true');
 const title=n('title').textContent;retiredLesson.click();retiredTrack.click();assert.equal(n('title').textContent,title);
 const oldBlock=blocks()[0];click('blocks',0);assert.equal(blocks()[0].getAttribute('aria-pressed'),'true');oldBlock.click();assert.equal(blocks()[0].getAttribute('aria-pressed'),'true');
 click('blocks',1);const remove=n('wire-remove').children[0],wire=n('wires').textContent;click('blocks',0);remove.click();assert.equal(n('wires').textContent,wire);assert.equal(blocks()[0].getAttribute('aria-pressed'),'true');
 n('wire-remove').children[0].click();assert.equal(n('wires').textContent,'Henüz bağlantı yok');
 click('lessons',0);const again=choices();retiredChoice.click();assert.equal(n('feedback').textContent,'');assert.ok(again.every(b=>b.getAttribute('aria-pressed')==='false'));again[0].click();assert.notEqual(n('feedback').textContent,'');
});
