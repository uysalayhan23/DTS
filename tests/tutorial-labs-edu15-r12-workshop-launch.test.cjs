'use strict';
// R11/R12 actual embedded workshop launch/return contracts, mapped to the actual canonical R12 inline sources.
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
  appendChild(n){if(n.parentNode)n.remove();this.children.push(n);n.parentNode=this;return n;}
  insertBefore(n,ref){if(n.parentNode)n.remove();const i=this.children.indexOf(ref);if(i<0)throw Error('reference child missing');this.children.splice(i,0,n);n.parentNode=this;return n;}
  remove(){if(this.parentNode){const p=this.parentNode;p.children.splice(p.children.indexOf(this),1);this.parentNode=null;}}
  setAttribute(k,v){this.attrs.set(k,String(v));}
  getAttribute(k){return this.attrs.has(k)?this.attrs.get(k):null;}
  removeAttribute(k){this.attrs.delete(k);}
  addEventListener(k,f){this.events[k]=f;}
  click(){if(!this.disabled&&!this.hidden)(this.onclick||this.events.click)?.();}
  focus(){doc.activeElement=this;}
  querySelectorAll(s){const m=s.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);const out=[];function walk(n){for(const c of n.children){if(m?c.attrs.has(m[1])&&(m[2]===undefined||c.getAttribute(m[1])===m[2]):c.tagName===s)out.push(c);walk(c);}}walk(this);return out;}
  querySelector(s){return this.querySelectorAll(s)[0]||null;}
 }
 const doc={createElement:t=>new Element(t),getElementById:id=>id==='r11-workshop-pages'?{textContent:inline.find(m=>/id="r11-workshop-pages"/.test(m[1]))[2]}:null};
 const host=doc.createElement('section');host.setAttribute('data-portable','');
 const parent=doc.createElement('main');parent.appendChild(host);return {doc,host,parent,q:s=>host.querySelector(s)};
}

const payload=JSON.parse(inline.find(m=>/id="r11-workshop-pages"/.test(m[1]))[2]);
function complete(){
 const f=fixture(),{doc,host,q}=f,e=E(),m=M(),before=JSON.stringify(m.state),ui=e.mount(doc,host,m,B());
 for(const l of e.lessons){if(l.action)q('[data-course-action]').click();q('[data-course-answer="'+l.answer+'"]').click();q('[data-course-next]').click();}
 q('[data-guide-start]').click();return {...f,m,before,ui};
}
function prepare(f,id){
 const {q}=f,r=B().routes.find(r=>r.id===id);q('[data-guide-select="'+id+'"]').click();
 a.equal(q('[data-guide-live-workshop]'),null);q('[data-guide-observe]').click();
 q('[data-guide-answer="'+(1-r.answer)+'"]').click();a.equal(q('[data-guide-live-workshop]'),null);
 q('[data-guide-answer="'+r.answer+'"]').click();return q('[data-guide-live-workshop]');
}
for(const id of ['wiring','threephase','vector','dynamic','magnetics'])test('R12 actual embedded workshop launch and return: '+id,()=>{
 const f=complete(),{doc,host,parent,ui,m,before}=f,button=prepare(f,id);
 a.ok(button);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);button.click();
 const section=parent.querySelector('[data-r11-workshop-frame="'+id+'"]');a.ok(section);a.equal(host.hidden,true);
 a.equal(parent.children[0],section);const frame=section.querySelector('iframe'),back=section.querySelector('button');
 a.equal(frame.srcdoc,payload[id]);a.equal(frame.getAttribute('sandbox'),'allow-scripts');a.equal(doc.activeElement,back);
 back.click();a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(host.hidden,false);
 a.equal(doc.activeElement,button);a.equal(ui.session.done(),true);a.equal(ui.session.view().passed,18);a.equal(JSON.stringify(m.state),before);
});
test('R12 workshop launch rejects missing payload without hiding learner',()=>{
 const f=complete(),{doc,host,parent}=f,button=prepare(f,'wiring');doc.getElementById=()=>null;button.click();
 a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);
});
test('R12 workshop launch rejects malformed payload without hiding learner',()=>{
 const f=complete(),{doc,host,parent}=f,button=prepare(f,'wiring');doc.getElementById=()=>({textContent:'{invalid'});button.click();
 a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);
});
test('R12 workshop launch rejects missing workshop data without hiding learner',()=>{
 const f=complete(),{doc,host,parent}=f,button=prepare(f,'wiring');doc.getElementById=()=>({textContent:'{}'});button.click();
 a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);
});

for(const [label,payload] of [['null','null'],['blank','{"wiring":""}'],['whitespace','{"wiring":"   "}']])test('R12 unusable workshop '+label+' preserves course and allows valid retry',()=>{
 const f=complete(),{doc,host,parent,ui,m,before}=f,button=prepare(f,'wiring'),original=doc.getElementById;
 const state=JSON.stringify(ui.session.view());doc.getElementById=()=>({textContent:payload});button.click();
 a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);
 a.equal(JSON.stringify(ui.session.view()),state);a.equal(JSON.stringify(m.state),before);
 doc.getElementById=original;button.click();
 const section=parent.querySelector('[data-r11-workshop-frame="wiring"]');a.ok(section);section.querySelector('button').click();
 a.equal(host.hidden,false);a.equal(JSON.stringify(ui.session.view()),state);
});
test('R12 repeated launch cannot create a second workshop while course is hidden',()=>{
 const f=complete(),{doc,host,parent,ui,m,before}=f,button=prepare(f,'wiring');
 button.click();const section=parent.querySelector('[data-r11-workshop-frame="wiring"]');a.ok(section);
 const focus=doc.activeElement,state=JSON.stringify(ui.session.view());button.click();
 a.equal(parent.querySelectorAll('[data-r11-workshop-frame]').length,1);
 a.equal(parent.querySelector('[data-r11-workshop-frame]'),section);a.equal(doc.activeElement,focus);
 section.querySelector('button').click();a.equal(host.hidden,false);
 a.equal(JSON.stringify(ui.session.view()),state);a.equal(JSON.stringify(m.state),before);
});
test('R12 detached course cannot launch a workshop or change learner state',()=>{
 const f=complete(),{host,parent,ui,m,before}=f,button=prepare(f,'wiring'),state=JSON.stringify(ui.session.view());
 host.remove();button.click();a.equal(host.hidden,false);
 a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);
 a.equal(JSON.stringify(ui.session.view()),state);a.equal(JSON.stringify(m.state),before);
});

test('R12 rejected workshop announces a useful accessible message and valid retry clears it',()=>{
 const f=complete(),{doc,host,parent,ui,m,before,q}=f,button=prepare(f,'wiring'),original=doc.getElementById;
 const notice=q('[data-guide-workshop-status]'),state=JSON.stringify(ui.session.view());
 a.ok(notice);a.equal(notice.getAttribute('role'),'status');a.equal(notice.getAttribute('aria-live'),'polite');a.equal(notice.textContent,'');
 doc.getElementById=()=>({textContent:'null'});button.click();
 a.ok(notice.textContent.includes('Hazırlık dersin korunuyor'));a.equal(host.hidden,false);
 a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(JSON.stringify(ui.session.view()),state);
 doc.getElementById=original;button.click();a.equal(notice.textContent,'');
 const section=parent.querySelector('[data-r11-workshop-frame="wiring"]');a.ok(section);section.querySelector('button').click();
 a.equal(host.hidden,false);a.equal(doc.activeElement,button);a.equal(JSON.stringify(ui.session.view()),state);a.equal(JSON.stringify(m.state),before);
});

test('R12 stale return callback cannot expose learner during a newer workshop',()=>{
 const f=complete(),{doc,host,parent,ui,m,before}=f,button=prepare(f,'wiring');
 button.click();const first=parent.querySelector('[data-r11-workshop-frame]'),oldBack=first.querySelector('button');
 oldBack.click();button.click();const second=parent.querySelector('[data-r11-workshop-frame]'),newBack=second.querySelector('button');
 a.ok(second!==first);oldBack.onclick();a.equal(host.hidden,true);a.equal(doc.activeElement,newBack);
 a.equal(parent.querySelectorAll('[data-r11-workshop-frame]').length,1);newBack.click();a.equal(host.hidden,false);a.equal(JSON.stringify(m.state),before);a.equal(ui.session.done(),true);
});


test('R12 retired preparation observation and answer callbacks cannot mutate a newer route',()=>{const f=complete(),{q}=f;const aRoute=B().routes.find(r=>r.id==='wiring');q('[data-guide-select="wiring"]').click();const oldObserve=q('[data-guide-observe]');oldObserve.click();const oldAnswer=q('[data-guide-answer="'+aRoute.answer+'"]');q('[data-guide-menu]').click();q('[data-guide-select="dynamic"]').click();const before=q('[data-guide-observe]');oldObserve.events.click();a.equal(q('[data-guide-observe]'),before);a.equal(q('[data-guide-result]'),null);before.click();const result=q('[data-guide-result]');oldAnswer.events.click();a.equal(q('[data-guide-result]'),result);a.equal(q('[data-guide-live-workshop]'),null);});
test('R12 stale workshop launch cannot open a previous route after menu return',()=>{const f=complete(),{q,parent,host}=f,old=prepare(f,'wiring');q('[data-guide-menu]').click();const current=prepare(f,'vector');old.events.click();a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(host.hidden,false);current.click();a.ok(parent.querySelector('[data-r11-workshop-frame="vector"]'));});
test('R12 retired guide cannot launch after restarting the first course',()=>{const f=complete(),{q,parent,host,ui}=f,old=prepare(f,'wiring');q('[data-course-restart]').click();a.equal(ui.session.done(),false);old.events.click();a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(host.hidden,false);a.equal(ui.session.view().passed,0);});
test('R12 retained beginner callback cannot change course while workshop owns the screen',()=>{const f=complete(),{q,parent,host,ui}=f,button=prepare(f,'magnetics');const restart=q('[data-course-restart]'),before=JSON.stringify(ui.session.view());button.click();const section=parent.querySelector('[data-r11-workshop-frame]');a.ok(section);restart.events.click();a.equal(JSON.stringify(ui.session.view()),before);a.equal(host.hidden,true);section.querySelector('button').click();a.equal(host.hidden,false);a.equal(JSON.stringify(ui.session.view()),before);});
test('R12 repeated guide start callback cannot replace an active preparation session',()=>{const f=complete(),{q}=f,start=q('[data-guide-start]');q('[data-guide-select="wiring"]').click();const obs=q('[data-guide-observe]');start.events.click();a.equal(q('[data-guide-observe]'),obs);a.equal(q('[data-guide-select="wiring"]'),null);});

function closeFixture(){const f=complete(),{doc}=f;const events={},timers=new Map(),sent=[],observers=[];let id=0;const child={postMessage:(data,origin)=>sent.push({data,origin})};doc.body={};doc.defaultView={addEventListener:(k,fn)=>{(events[k]||=new Set()).add(fn)},removeEventListener:(k,fn)=>events[k]?.delete(fn),setTimeout:fn=>{timers.set(++id,fn);return id},clearTimeout:k=>timers.delete(k),MutationObserver:class{constructor(fn){this.fn=fn;observers.push(this)}observe(){this.active=true}disconnect(){this.active=false}}};const create=doc.createElement;doc.createElement=t=>{const n=create(t);if(t==='iframe')n.contentWindow=child;return n};const emit=(k,e)=>{for(const fn of [...(events[k]||[])])fn(e)};return {...f,child,events,timers,sent,observers,emit}}
test('R12 return requests child cleanup, ignores foreign acknowledgement, waits for valid response',()=>{const f=closeFixture(),{doc,host,parent,child,events,timers,sent,emit}=f,b=prepare(f,'wiring');b.click();const section=parent.querySelector('[data-r11-workshop-frame]'),back=section.querySelector('button');back.click();a.equal(host.hidden,true);a.equal(sent.length,1);a.equal(sent[0].data,'dts-r12:close');a.equal(timers.size,1);emit('message',{source:{},data:{type:'dts-r12:closed',ok:true}});a.equal(host.hidden,true);emit('message',{source:child,data:{type:'dts-r12:closed',ok:true}});a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(doc.activeElement,b);a.equal(timers.size,0);a.equal(events.message.size,0);a.equal(events.pagehide.size,0);});
test('R12 return timeout and stale acknowledgement cannot close a newer frame',()=>{const f=closeFixture(),{host,parent,child,timers,events,emit}=f,b=prepare(f,'vector');b.click();const old=[...events.message][0];parent.querySelector('[data-r11-workshop-frame]').querySelector('button').click();[...timers.values()][0]();a.equal(host.hidden,false);b.click();const current=parent.querySelector('[data-r11-workshop-frame]');old({source:child,data:{type:'dts-r12:closed',ok:true}});a.equal(host.hidden,true);a.equal(parent.querySelector('[data-r11-workshop-frame]'),current);emit('pagehide',{});a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(timers.size,0);});
test('R12 externally removed frame releases learner without restoring focus into detached content',()=>{const f=closeFixture(),{doc,host,parent,observers,sent}=f,b=prepare(f,'dynamic');b.click();const section=parent.querySelector('[data-r11-workshop-frame]'),back=section.querySelector('button');section.querySelector('iframe').remove();observers[0].fn();a.equal(host.hidden,false);a.equal(parent.querySelector('[data-r11-workshop-frame]'),null);a.equal(observers[0].active,false);a.equal(sent.length,1);a.equal(doc.activeElement,back);});

test('R12 failed child cleanup acknowledgement and timeout produce accessible notice',()=>{const f=closeFixture(),{host,parent,child,timers,emit,q}=f,b=prepare(f,'wiring');b.click();parent.querySelector('[data-r11-workshop-frame]').querySelector('button').click();emit('message',{source:child,data:{type:'dts-r12:closed',ok:false}});a.equal(host.hidden,false);a.ok(q('[data-guide-workshop-status]').textContent.includes('iç temizlik hatası'));b.click();a.equal(q('[data-guide-workshop-status]').textContent,'');parent.querySelector('[data-r11-workshop-frame]').querySelector('button').click();[...timers.values()][0]();a.ok(q('[data-guide-workshop-status]').textContent.includes('onayı alınamadı'));a.equal(host.hidden,false);});

test('R12 raw download broker only stages active opaque child and requires parent click',()=>{const f=closeFixture(),{doc,parent}=f;const sent=[],revoked=[],clicked=[];doc.defaultView.Blob=class{constructor(parts,opts){this.parts=parts;this.opts=opts}};doc.defaultView.URL={createObjectURL:b=>{sent.push(b);return 'blob:owned'},revokeObjectURL:u=>revoked.push(u)};const create=doc.createElement;doc.createElement=t=>{const n=create(t);if(t==='a')n.click=()=>clicked.push([n.getAttribute('href'),n.getAttribute('download')]);return n};prepare(f,'dynamic').click();const section=parent.querySelector('[data-r11-workshop-frame]'),frame=section.querySelector('iframe'),save=section.querySelector('[data-r12-raw-download]');const r={schema:'dts-lab-raw-evidence-v1',source:'simulation',kind:'motorCompare',generation:1,revision:2,reading:{owner:{kind:'motorCompare'},generation:1,revision:2}};const data={type:'dts-r12:raw-evidence',json:JSON.stringify(r)};f.emit('message',{source:{},origin:'null',data});a.equal(save.disabled,true);f.emit('message',{source:frame.contentWindow,origin:'https://wrong.example',data});a.equal(save.disabled,true);f.emit('message',{source:frame.contentWindow,origin:'null',data});a.equal(save.disabled,false);a.equal(sent.length,0);save.click();a.equal(sent.length,1);a.equal(clicked[0][1],'dts-lab-motorCompare-g1-r2.json');a.equal(sent[0].opts.type,'application/json');a.equal(frame.getAttribute('sandbox'),'allow-scripts');section.querySelector('button').click();save.onclick();a.equal(sent.length,1);});

test('R12 raw download refuses malformed, oversized and foreign-kind requests',()=>{const f=closeFixture(),{parent}=f;prepare(f,'magnetics').click();const section=parent.querySelector('[data-r11-workshop-frame]'),frame=section.querySelector('iframe'),save=section.querySelector('[data-r12-raw-download]');const send=json=>f.emit('message',{source:frame.contentWindow,origin:'null',data:{type:'dts-r12:raw-evidence',json}});send('{bad');a.equal(save.disabled,true);send(' '.repeat(500001));a.equal(save.disabled,true);const x={schema:'dts-lab-raw-evidence-v1',source:'simulation',kind:'motorCompare',generation:1,revision:2,reading:{owner:{kind:'motorCompare'},generation:1,revision:2}};send(JSON.stringify(x));a.equal(save.disabled,true);x.kind=x.reading.owner.kind='causal';x.reading.revision=3;send(JSON.stringify(x));a.equal(save.disabled,true);x.reading.revision=2;send(JSON.stringify(x));a.equal(save.disabled,false);section.querySelector('button').click();send(JSON.stringify(x));a.equal(save.disabled,true);});

test('R12 raw broker rejects detached save and replacement child during blob allocation',()=>{const f=closeFixture(),{doc,parent}=f;let clicks=0,alloc=0;const create=doc.createElement;doc.createElement=t=>{const n=create(t);if(t==='a')n.click=()=>clicks++;return n};prepare(f,'dynamic').click();const section=parent.querySelector('[data-r11-workshop-frame]'),frame=section.querySelector('iframe'),save=section.querySelector('[data-r12-raw-download]');const x={schema:'dts-lab-raw-evidence-v1',source:'simulation',kind:'motorCompare',generation:1,revision:2,reading:{owner:{kind:'motorCompare'},generation:1,revision:2}};const send=()=>f.emit('message',{source:frame.contentWindow,origin:'null',data:{type:'dts-r12:raw-evidence',json:JSON.stringify(x)}});doc.defaultView.Blob=class{};doc.defaultView.URL={createObjectURL(){alloc++;frame.contentWindow={};return 'blob:owned'},revokeObjectURL(){}};send();save.click();a.equal(alloc,1);a.equal(clicks,0);send();save.remove();save.onclick();a.equal(alloc,1);a.equal(clicks,0);});
test('R12 raw broker rejects nonfinite JSON number and forbidden keys',()=>{const f=closeFixture(),{parent}=f;prepare(f,'dynamic').click();const section=parent.querySelector('[data-r11-workshop-frame]'),frame=section.querySelector('iframe'),save=section.querySelector('[data-r12-raw-download]');const x={schema:'dts-lab-raw-evidence-v1',source:'simulation',kind:'motorCompare',generation:1,revision:2,reading:{owner:{kind:'motorCompare'},generation:1,revision:2}};const json=JSON.stringify(x),send=s=>f.emit('message',{source:frame.contentWindow,origin:'null',data:{type:'dts-r12:raw-evidence',json:s}});send(json.replace('"reading":{','"reading":{"n":1e999,'));a.equal(save.disabled,true);send(json.replace('"reading":{','"reading":{"__proto__":{},'));a.equal(save.disabled,true);send(json);a.equal(save.disabled,false);});
