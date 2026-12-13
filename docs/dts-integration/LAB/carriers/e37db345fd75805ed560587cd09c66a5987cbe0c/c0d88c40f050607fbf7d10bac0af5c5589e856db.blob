'use strict';
// R7/R8 historical model/session callbacks, mapped to the actual canonical R12 inline sources.
// Original R11 files remain byte-identical in the LAB historical carrier.
// Synthetic DOM contract tests; no native browser or physical equipment acceptance.
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dist/lab-k4/education/edu15-r12.html'),'utf8');
const inline=Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g));
const names=["tutorial-labs","tutorial-labs-dynamic-motor-model","tutorial-labs-magnetics-model","tutorial-labs-wiring-model","tutorial-labs-threephase-model","tutorial-labs-vector-lesson-model","tutorial-labs-advanced-model","tutorial-labs-meter-model","tutorial-labs-scope-model","tutorial-labs-visual17-measurement-model","tutorial-labs-visual17-preclose-model","tutorial-labs-visual17-identification-model","tutorial-labs-rehber","tutorial-labs-baslangic"];
const scripts=inline.filter(m=>!m[1].includes('application/json')).map(m=>m[2]);
a.equal(scripts.length,names.length,'canonical script order changed; review mapping');
const cache=new Map();
function embedded(p){
 const name=p.split('/').at(-1).replace(/\.js$/,'');
 if(cache.has(name))return cache.get(name);
 const i=names.indexOf(name);a.ok(i>=0,'unmapped embedded module '+p);
 const mod={exports:{}};
 new Function('module','exports','require',scripts[i])(mod,mod.exports,embedded);
 cache.set(name,mod.exports);return mod.exports;
}
const E=()=>embedded('tutorial-labs-baslangic.js'),M=()=>embedded('tutorial-labs.js'),B=()=>embedded('tutorial-labs-rehber.js');

function fixture(){
 const all=[];
 class Element{
  constructor(tag){this.tagName=tag;this.children=[];this.attrs=new Map();this.style={};this.events={};this.hidden=false;this.disabled=false;this._text='';all.push(this);}
  set textContent(v){this._text=String(v);this.children=[];}
  get textContent(){return this._text+this.children.map(x=>x.textContent).join('');}
  appendChild(n){this.children.push(n);return n;}
  setAttribute(k,v){this.attrs.set(k,String(v));}
  getAttribute(k){return this.attrs.has(k)?this.attrs.get(k):null;}
  removeAttribute(k){this.attrs.delete(k);}
  addEventListener(k,f){this.events[k]=f;}
  click(){if(!this.disabled&&!this.hidden)this.events.click?.();}
  focus(){}
  querySelectorAll(s){const m=s.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);const out=[];function walk(n){for(const c of n.children){if(m?c.attrs.has(m[1])&&(m[2]===undefined||c.getAttribute(m[1])===m[2]):c.tagName===s)out.push(c);walk(c);}}walk(this);return out;}
  querySelector(s){return this.querySelectorAll(s)[0]||null;}
 }
 const doc={createElement:t=>new Element(t),getElementById:id=>id==='r11-workshop-pages'?{textContent:inline.find(m=>/id="r11-workshop-pages"/.test(m[1]))[2]}:null};
 const host=doc.createElement('section');host.setAttribute('data-portable','');
 return {doc,host,q:s=>host.querySelector(s)};
}
test('R12 portable R7 mount: wrong answer, observation gate, back and restart',()=>{
 const {doc,host,q}=fixture(),m=M(),before=JSON.stringify(m.state),ui=E().mount(doc,host,m,B());
 a.match(q('[data-course-title]').textContent,/günlük/i);
 q('[data-course-next]').click();a.equal(ui.session.current().id,'everyday');
 q('[data-course-answer="1"]').click();a.equal(ui.session.view().canNext,false);
 q('[data-course-answer="0"]').click();q('[data-course-next]').click();a.equal(ui.session.current().id,'circuit');
 a.equal(q('[data-course-answer="0"]').disabled,true);q('[data-course-action]').click();
 a.equal(q('[data-course-answer="0"]').disabled,false);q('[data-course-answer="0"]').click();q('[data-course-next]').click();
 q('[data-course-back]').click();a.equal(ui.session.current().id,'circuit');q('[data-course-restart]').click();
 a.equal(ui.session.current().id,'everyday');a.equal(JSON.stringify(m.state),before);
});
test('R12 portable R8 guide: observation gate, no external link, retry',()=>{
 const {doc,host,q}=fixture(),opened=[],ui=B().mount(doc,host,{portable:true,openMain:id=>opened.push(id)});
 q('[data-guide-select="motor"]').click();a.equal(q('[data-guide-result]'),null);a.equal(q('a'),null);a.equal(q('[data-guide-live-main]'),null);
 q('[data-guide-observe]').click();a.ok(q('[data-guide-result]'));q('[data-guide-answer="1"]').click();a.equal(q('[data-guide-live-main]'),null);
 q('[data-guide-answer="0"]').click();a.equal(ui.session.view().phase,'done');a.equal(q('a'),null);q('[data-guide-live-main]').click();a.deepEqual(opened,['motor']);
 q('[data-guide-retry]').click();a.equal(ui.session.view().phase,'teach');a.equal(q('[data-guide-live-main]'),null);
});
test('R12 portable R8 sketch and menu: all 17 routes, four groups, no invented external links',()=>{
 const b=B(),{doc,host,q}=fixture();a.equal(new Set(b.routes.map(r=>r.id)).size,17);
 for(const r of b.routes){const v=b.sketch(r.id);a.match(v.svg,/<svg/);a.match(v.svg,/<title>/);a.ok(v.legend.length>40,r.id);a.doesNotMatch(v.svg,/<(?:script|image|foreignObject)\b/i);}
 b.mount(doc,host,{portable:true});a.equal(host.querySelectorAll('details').length,4);q('[data-guide-select="motor"]').click();a.ok(q('[data-guide-sketch]'));a.equal(q('[data-guide-result]'),null);
 q('[data-guide-observe]').click();q('[data-guide-answer="0"]').click();a.equal(q('a'),null);
});
test('R12 course completion opens optional guide without resetting 18 passed lessons',()=>{
 const {doc,host,q}=fixture(),e=E(),m=M(),before=JSON.stringify(m.state),ui=e.mount(doc,host,m,B());
 a.equal(q('[data-guide-start]'),null);
 for(const l of e.lessons){if(l.action)q('[data-course-action]').click();q('[data-course-answer="'+l.answer+'"]').click();q('[data-course-next]').click();}
 a.equal(ui.session.done(),true);a.ok(q('[data-guide-start]'));q('[data-guide-start]').click();q('[data-guide-select="motor"]').click();q('[data-guide-observe]').click();q('[data-guide-answer="0"]').click();
 a.equal(ui.session.done(),true);a.equal(ui.session.view().passed,18);a.equal(q('a'),null);a.equal(JSON.stringify(m.state),before);
});
test('R12 portable routes expose five real workshop callbacks only after correct observation',()=>{
 for(const id of ['wiring','threephase','vector','dynamic','magnetics']){
  const {doc,host,q}=fixture(),opened=[],b=B(),ui=b.mount(doc,host,{portable:true,openWorkshop:k=>opened.push(k)});
  q('[data-guide-select="'+id+'"]').click();a.equal(q('[data-guide-live-workshop]'),null);q('[data-guide-observe]').click();
  const route=ui.session.view().route;q('[data-guide-answer="'+(1-route.answer)+'"]').click();a.equal(q('[data-guide-live-workshop]'),null);
  q('[data-guide-answer="'+route.answer+'"]').click();a.ok(q('[data-guide-live-workshop]'));a.equal(q('a'),null);q('[data-guide-live-workshop]').click();a.deepEqual(opened,[id]);
 }
});
