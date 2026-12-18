'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..','dist'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const exhibits={
  'panel-exhibit':['SEC-2-01','SEC-2-05','SEC-2-06','SEC-3-01','SEC-3-06','SEC-3-07'],
  'project-exhibit':['SEC-6-01','SEC-6-02','SEC-6-03','SEC-6-04','SEC-7-01','SEC-7-02','SEC-7-03','SEC-7-04','SEC-7-05'],
  'basics-exhibit':['SEC-1-01','SEC-1-02','SEC-1-03','SEC-1-04','SEC-1-05'],
  'access-exhibit':['SEC-5-01','SEC-5-02','SEC-5-03','SEC-5-04','SEC-5-05','SEC-5-06'],
  "acoustic-cutaway": [
    "SEC-2-04"
  ],
  "heat-cutaway": [
    "SEC-3-03",
    "SEC-4-04"
  ],
  "io-cutaway": [
    "SEC-4-07",
    "SEC-4-08",
    "SEC-4-09",
    "SEC-4-10",
    "SEC-4-11",
    "SEC-4-13"
  ],
  "loop-exhibit": [
    "SEC-4-01",
    "SEC-4-02",
    "SEC-4-06",
    "SEC-4-12",
    "SEC-4-14",
    "SEC-4-15"
  ],
  "mcp-cutaway": [
    "SEC-3-04",
    "SEC-4-05"
  ],
  "notify-cutaway": [
    "SEC-2-07",
    "SEC-3-05",
    "SEC-4-05"
  ],
  "optical-cutaway": [
    "SEC-3-02",
    "SEC-4-03"
  ],
  "pir-cutaway": [
    "SEC-2-03"
  ],
  "reed-cutaway": [
    "SEC-2-02"
  ]
};
test('thirteen updated exhibits have unique offline HTML scripts and hidden initial hosts',()=>{
 const html=read('security-academy.html');
 for(const name of Object.keys(exhibits)){
  const src='security-academy-'+name+'.js',host='sec-'+name;
  assert.equal(html.split('src="'+src+'"').length-1,1);
  assert.equal(html.split('id="'+host+'"').length-1,1);
  assert.ok(/\bhidden\b/.test(html.match(new RegExp('<[^>]+id="'+host+'"[^>]*>'))[0]));
  assert.ok(read(src).includes("getElementById('"+host+"')"));
 }
});
test('actual academy navigation and thirteen exhibits coexist across all 49 lessons in both directions',()=>{
 const nodes=new Map(),observers=[];
 class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={setProperty(){}};this.classList={toggle(){}};this.textContent='';this.innerHTML='';this.events={};this.hidden=false;}
  append(...v){this.children.push(...v);}
  prepend(...v){this.children.unshift(...v);}
  replaceChildren(...v){this.children=v;}
  setAttribute(k,v){this.attrs[k]=v;}
  getAttribute(k){return this.attrs[k];}
  addEventListener(k,f){this.events[k]=f;}
  click(){if(this.onclick)this.onclick();else if(this.events.click)this.events.click();}
  focus(){}
 }
 const d={readyState:'complete',getElementById(id){if(!nodes.has(id))nodes.set(id,new Element('div'));return nodes.get(id);},createElement:t=>new Element(t),addEventListener(){}};
 const n=id=>d.getElementById(id),w={document:d,requestAnimationFrame(){return 1;},cancelAnimationFrame(){}};
 const ctx={window:w,MutationObserver:class{constructor(f){this.f=f;}observe(target){assert.equal(target,n('lessons'));observers.push(this.f);}}};
 for(const name of Object.keys(exhibits))n('sec-'+name).hidden=true;
 vm.runInNewContext(read('security-academy.js'),ctx);
 for(const name of Object.keys(exhibits))vm.runInNewContext(read('security-academy-'+name+'.js'),ctx);
 assert.equal(observers.length,13);
 const flush=()=>observers.forEach(f=>f());
 const selected=()=>n('lessons').children.find(x=>x.getAttribute('aria-pressed')==='true').textContent.split(' · ')[0];
 const verify=id=>{
  for(const [name,ids] of Object.entries(exhibits)){
   const host=n('sec-'+name),active=ids.includes(id);
   assert.equal(host.hidden,!active);
   assert.equal(host.children.length>0,active);
  }
 };
 const walk=e=>[e,...e.children.flatMap(walk)],basics=()=>n('sec-basics-exhibit'),access=()=>n('sec-access-exhibit'),cells=e=>walk(e).filter(x=>x.tag==='td').map(x=>x.textContent),buttons=e=>walk(e).filter(x=>x.tag==='button');
 n('tracks').children[0].click();flush();n('lessons').children[2].click();flush();
 const slider=walk(basics()).find(x=>x.tag==='input');slider.value='5';slider.oninput();
 assert.equal(cells(basics())[4],'0,5 Ah');
 n('lessons').children[2].click();flush();assert.equal(cells(basics())[4],'0,5 Ah');assert.equal(walk(basics()).find(x=>x.tag==='input'),slider);
 n('tracks').children[4].click();flush();n('lessons').children[4].click();flush();
 buttons(access())[4].click();assert.equal(cells(access())[4],'1–2');
 n('lessons').children[4].click();flush();assert.equal(cells(access())[4],'1–2');
 n('tracks').children[0].click();flush();n('lessons').children[2].click();flush();assert.equal(cells(basics())[4],'0 Ah');
 n('tracks').children[4].click();flush();n('lessons').children[4].click();flush();assert.equal(cells(access())[4],'0');
 const project=()=>n('sec-project-exhibit');
 n('tracks').children[5].click();flush();n('lessons').children[0].click();flush();
 const oldControls=buttons(project());oldControls[4].click();assert.equal(oldControls[4].getAttribute('aria-pressed'),'true');
 n('lessons').children[0].click();flush();assert.equal(buttons(project())[4],oldControls[4]);
 assert.equal(oldControls[4].getAttribute('aria-pressed'),'true');
 n('lessons').children[1].click();oldControls[5].click();
 assert.equal(oldControls[4].getAttribute('aria-pressed'),'true');assert.equal(oldControls[5].getAttribute('aria-pressed'),'false');
 flush();assert.equal(buttons(project())[0].getAttribute('aria-pressed'),'true');
 oldControls[5].click();assert.equal(oldControls[4].getAttribute('aria-pressed'),'true');assert.equal(oldControls[5].getAttribute('aria-pressed'),'false');
 assert.equal(buttons(project())[0].getAttribute('aria-pressed'),'true');
 n('tracks').children[6].click();flush();n('lessons').children[4].click();flush();assert.equal(buttons(project()).length,5);
 n('tracks').children[0].click();flush();assert.equal(project().hidden,true);assert.equal(project().children.length,0);
 const counts=[5,7,7,15,6,4,5];
 for(const reverse of [false,true]){
  const ts=counts.map((_,i)=>i);if(reverse)ts.reverse();
  for(const ti of ts){n('tracks').children[ti].click();flush();
   const ls=Array.from({length:counts[ti]},(_,i)=>i);if(reverse)ls.reverse();
   for(const li of ls){n('lessons').children[li].click();flush();
    const id=selected();assert.equal(id,'SEC-'+(ti+1)+'-'+String(li+1).padStart(2,'0'));verify(id);
    const active=Object.keys(exhibits).filter(name=>exhibits[name].includes(id));
    const before=active.map(name=>n('sec-'+name).children);
    n('lessons').children[li].click();flush();verify(id);
    active.forEach((name,i)=>assert.equal(n('sec-'+name).children,before[i]));
   }
  }
 }
});

for(const [name,id] of [['basics-exhibit','SEC-1-01'],['access-exhibit','SEC-5-01'],['io-cutaway','SEC-4-07'],['loop-exhibit','SEC-4-01'],['mcp-cutaway','SEC-3-04'],['optical-cutaway','SEC-3-02'],['reed-cutaway','SEC-2-02'],['panel-exhibit','SEC-2-01']]){
 test(name+' rejects ambiguous selection and pre/post-observer retired callbacks',()=>{
  class Element{
   constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={};this.events={};this.textContent='';this.hidden=false;this.innerHTML='';this.disabled=false;}
   append(...v){this.children.push(...v);} replaceChildren(...v){this.children=v;}
   setAttribute(k,v){this.attrs[k]=v;} getAttribute(k){return this.attrs[k];}
   addEventListener(k,f){this.events[k]=f;} click(){if(this.onclick)this.onclick();else if(this.events.click)this.events.click();}focus(){}
  }
  const host=new Element('section'),lessons=new Element('div'),observers=[];
  const d={readyState:'complete',getElementById:k=>k==='lessons'?lessons:k==='sec-'+name?host:null,createElement:k=>new Element(k)};
  const item=(id,active)=>{const b=new Element('button');b.textContent=id+' · Ders';b.setAttribute('aria-pressed',String(active));return b;};
  const a=item(id,true),b=item('SEC-7-05',false);lessons.replaceChildren(a,b);
  vm.runInNewContext(read('security-academy-'+name+'.js'),{window:{document:d},MutationObserver:class{constructor(f){this.f=f;}observe(target,options){observers.push({f:this.f,target,options});}}});
  assert.equal(observers.length,1);assert.equal(host.hidden,false);
  const obs=observers[0],flush=()=>obs.f(),walk=e=>[e,...e.children.flatMap(walk)],pick=()=>walk(host).find(e=>e.tag==='button'&&e.getAttribute('aria-pressed')==='false'&&!e.disabled&&!e.hidden);
  const first=pick();assert.ok(first);first.click();assert.equal(first.getAttribute('aria-pressed'),'true');
  const next=pick();assert.ok(next);const before=host.children;
  flush();assert.equal(host.children,before);assert.equal(first.getAttribute('aria-pressed'),'true');
  b.setAttribute('aria-pressed','true');next.click();
  assert.equal(next.getAttribute('aria-pressed'),'false');assert.equal(first.getAttribute('aria-pressed'),'true');
  flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);
  next.click();assert.equal(next.getAttribute('aria-pressed'),'false');
  b.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,false);assert.ok(host.children!==before);
  next.click();assert.equal(next.getAttribute('aria-pressed'),'false');
  assert.equal(obs.target,lessons);assert.equal(obs.options.attributes,true);assert.equal(obs.options.subtree,true);assert.equal(obs.options.attributeFilter.join(','),'aria-pressed');
  a.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);
 });
}

for(const [name,id] of [['acoustic-cutaway','SEC-2-04'],['heat-cutaway','SEC-3-03'],['notify-cutaway','SEC-2-07'],['pir-cutaway','SEC-2-03']]){
 test(name+' animation rejects retired frames, ambiguous selection and hidden-document restart',()=>{
  class Element{
   constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={};this.events={};this.textContent='';this.hidden=false;this.innerHTML='';this.disabled=false;}
   append(...v){this.children.push(...v);}prepend(...v){this.children.unshift(...v);}replaceChildren(...v){this.children=v;}
   setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}
   addEventListener(k,f){this.events[k]=f;}click(){if(this.onclick)this.onclick();else if(this.events.click)this.events.click();}focus(){}
  }
  const host=new Element('section'),lessons=new Element('div'),observers=[],events={},pending=new Map(),issued=new Map();let serial=0;
  const d={readyState:'complete',hidden:false,getElementById:k=>k==='lessons'?lessons:k==='sec-'+name?host:null,createElement:k=>new Element(k),addEventListener:(k,f)=>events[k]=f};
  const item=(id,active)=>{const b=new Element('button');b.textContent=id+' · Ders';b.setAttribute('aria-pressed',String(active));return b;};
  const a=item(id,true),b=item('SEC-7-05',false);lessons.replaceChildren(a,b);
  const w={document:d,requestAnimationFrame:f=>{const k=serial++;pending.set(k,f);issued.set(k,f);return k;},cancelAnimationFrame:k=>pending.delete(k)};
  vm.runInNewContext(read('security-academy-'+name+'.js'),{window:w,MutationObserver:class{constructor(f){this.f=f;}observe(target,options){observers.push({f:this.f,target,options});}}});
  const flush=()=>observers[0].f(),walk=e=>[e,...e.children.flatMap(walk)],playButton=()=>walk(host).find(e=>e.tag==='button'&&e.getAttribute('aria-pressed')==='false'&&e.textContent==='Başlat'),range=()=>walk(host).find(e=>e.type==='range'),fire=(k,t)=>{const f=issued.get(k);assert.ok(f);pending.delete(k);f(t);},only=()=>{assert.equal(pending.size,1);return [...pending.keys()][0];};
  assert.equal(host.hidden,false);const old=playButton(),slider=range();assert.ok(old);old.click();const first=only();assert.equal(old.getAttribute('aria-pressed'),'true');
  old.click();assert.equal(pending.size,0);assert.equal(old.getAttribute('aria-pressed'),'false');
  old.click();const restarted=only();fire(first,1000);assert.equal(only(),restarted);assert.equal(slider.value,'0');
  fire(restarted,1100);const live=only();fire(live,1200);assert.ok(Number(slider.value)>0);const after=only(),before=slider.value;
  b.setAttribute('aria-pressed','true');fire(after,1300);assert.equal(pending.size,0);assert.equal(slider.value,before);
  old.click();assert.equal(pending.size,0);flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);
  b.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,false);const fresh=playButton(),freshRange=range();assert.ok(fresh!==old);
  fresh.click();const freshFrame=only();old.click();fire(after,1400);assert.equal(only(),freshFrame);assert.equal(freshRange.value,'0');
  d.hidden=true;events.visibilitychange();assert.equal(pending.size,0);assert.equal(fresh.getAttribute('aria-pressed'),'false');fresh.click();assert.equal(pending.size,0);
  d.hidden=false;fresh.click();const resumed=only();fire(freshFrame,1500);assert.equal(only(),resumed);
  a.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,true);assert.equal(pending.size,0);fire(resumed,1600);assert.equal(pending.size,0);
  assert.equal(observers[0].options.attributes,true);assert.equal(observers[0].options.subtree,true);assert.equal(observers[0].options.attributeFilter.join(','),'aria-pressed');
 });
}
