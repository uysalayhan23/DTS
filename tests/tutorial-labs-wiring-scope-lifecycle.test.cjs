'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const W=require('../dist/tutorial-labs-wiring-model.js'),S=require('../dist/tutorial-labs-scope-model.js'),V=require('../dist/tutorial-labs-wiring-meter-model.js');
const src=n=>fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-'+n+'.js'),'utf8');
test('Detached scope cannot overwrite active measurement after workspace switch',()=>{
 class N{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},toggle(){}};this.attrs={};this.value='';this.parentElement=null;this.live=false;this.events={};}
 get isConnected(){return this.live||!!this.parentElement?.isConnected}
 get valueAsNumber(){return Number(this.value)}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 set innerHTML(v){this.replaceChildren();for(const k of ['scope-controls','scope-channels','scope-metrics','scope-plot','scope-state','scope-cursors']){const n=new N('div');n.className=k;this.append(n)}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(s){return this.children.flatMap(n=>[...((s.startsWith('.')?n.className===s.slice(1):n.tag===s)?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this.events[k]=fn}
 }
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id)){const n=new N('div');n.live=true;nodes.set(id,n)}return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 let published=0;const win={DTSLabWiring:W,DTSLabScope:S,DTSLabWiringMeter:V,DTSLabEdu10:{scope:ch=>ch,publish(){published++}}};
 new Function('window','document',src('scope'))(win,doc);
 const api=win.DTSLabScopeUI,mounts=[];win.DTSLabScopeUI={mount(node,provider){const instance=api.mount(node,provider);mounts.push({node,instance});return instance}};
 new Function('window','document',src('wiring'))(win,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 for(const pair of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])for(const p of pair)pin(p);
 q('start').onclick();a.ok(mounts[0].instance.capture()[0].ok);
 const old=mounts[0];q('transformer-tab').onclick();
 for(const pair of [['L','P1'],['N','P2'],['A','X1'],['X2','Y1'],['Y2','B']])for(const p of pair)pin(p);
 q('start').onclick();const active=mounts[1];a.equal(active.instance.capture()[1].rms,24);
 a.equal(old.node.isConnected,false);const count=published;old.instance.render();a.equal(published,count);a.equal(old.instance.capture().length,0);a.equal(active.instance.capture()[1].rms,24);
 q('motor-tab').onclick();a.equal(mounts[2].instance.capture()[0].ok,false);a.equal(old.instance.capture().length,0);
});

test('Measurement notebook compares only identical ordered probe pairs and clears history',()=>{
 class N{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},toggle(){}};this.attrs={};this.value='';this.parentElement=null;this.live=false;this.events={};}
 get isConnected(){return this.live||!!this.parentElement?.isConnected}
 get valueAsNumber(){return Number(this.value)}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 set innerHTML(v){this.replaceChildren();for(const k of ['scope-controls','scope-channels','scope-metrics','scope-plot','scope-state','scope-cursors']){const n=new N('div');n.className=k;this.append(n)}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(s){return this.children.flatMap(n=>[...((s.startsWith('.')?n.className===s.slice(1):n.tag===s)?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this.events[k]=fn}
 }
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id)){const n=new N('div');n.live=true;nodes.set(id,n)}return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 let published=0;const win={DTSLabWiring:W,DTSLabScope:S,DTSLabWiringMeter:V,DTSLabEdu10:{scope:ch=>ch,publish(){published++}}};
 new Function('window','document',src('scope'))(win,doc);
 const api=win.DTSLabScopeUI,mounts=[];win.DTSLabScopeUI={mount(node,provider){const instance=api.mount(node,provider);mounts.push({node,instance});return instance}};
 new Function('window','document',src('wiring'))(win,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 for(const pair of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])for(const p of pair)pin(p);
 q('start').onclick();
 const node=mounts[0].node,button=label=>node.querySelectorAll('button').find(b=>b.textContent===label),save=()=>button('Canlı ölçümleri kaydet').onclick(),comparison=()=>node.querySelectorAll('section').find(n=>n.attrs['data-scope-comparison']==='true');
 save();a.equal(comparison(),undefined);q('stop').onclick();q('supply').value='230';q('supply').onchange();q('start').onclick();save();
 a.ok(comparison());let lines=comparison().querySelectorAll('li').map(n=>n.textContent);a.ok(lines.some(s=>s.includes('CH1')&&s.includes('400 → 230 V RMS')&&s.includes('fark -170 V')));
 const red=node.querySelectorAll('select').find(n=>n.id==='scope-red-0');red.value='L3';save();lines=comparison().querySelectorAll('li').map(n=>n.textContent);a.ok(lines.some(s=>s.includes('CH1')&&s.includes('karşılaştırılamaz')));a.ok(lines.some(s=>s.includes('CH2')&&s.includes('fark 0 V')));
 button('Kayıtları temizle').onclick();a.equal(comparison(),undefined);
});

test('Notebook phase comparison uses matching reference and circular difference',()=>{
 class N{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},toggle(){}};this.attrs={};this.value='';this.parentElement=null;this.live=false;this.events={};}
 get isConnected(){return this.live||!!this.parentElement?.isConnected}
 get valueAsNumber(){return Number(this.value)}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 set innerHTML(v){this.replaceChildren();for(const k of ['scope-controls','scope-channels','scope-metrics','scope-plot','scope-state','scope-cursors']){const n=new N('div');n.className=k;this.append(n)}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(s){return this.children.flatMap(n=>[...((s.startsWith('.')?n.className===s.slice(1):n.tag===s)?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this.events[k]=fn}
 }
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id)){const n=new N('div');n.live=true;nodes.set(id,n)}return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 let published=0;const win={DTSLabWiring:W,DTSLabScope:S,DTSLabWiringMeter:V,DTSLabEdu10:{scope:ch=>ch,publish(){published++}}};
 new Function('window','document',src('scope'))(win,doc);
 const api=win.DTSLabScopeUI,mounts=[];win.DTSLabScopeUI={mount(node,provider){const instance=api.mount(node,provider);mounts.push({node,instance});return instance}};
 new Function('window','document',src('wiring'))(win,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 for(const pair of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])for(const p of pair)pin(p);
 const node=mounts[0].node,select=id=>node.querySelectorAll('select').find(n=>n.id===id),save=()=>node.querySelectorAll('button').find(b=>b.textContent==='Canlı ölçümleri kaydet').onclick(),lines=()=>node.querySelectorAll('section').find(n=>n.attrs['data-scope-comparison']==='true').querySelectorAll('li').map(n=>n.textContent);
 q('start').onclick();save();save();a.ok(lines().some(s=>s.includes('CH2')&&s.includes('faz değişimi 0°')&&s.includes('kayması 0 ms')),'same phase');
 select('scope-red-0').value='L3';save();a.ok(lines().some(s=>s.includes('CH2')&&s.includes('faz/zaman farkı karşılaştırılamaz')),'changed reference');
 select('scope-red-0').value='L1';save();
 q('stop').onclick();q('reset').onclick();for(const pair of [['L2','U1'],['L1','V1'],['L3','W1'],['U2','V2'],['V2','W2']])for(const p of pair)pin(p);
 q('start').onclick();save();a.ok(lines().some(s=>s.includes('CH2')&&s.includes('faz değişimi -120°')&&s.includes('kayması 6,667 ms')),lines().join('|'));
 select('scope-red-0').value='U2';select('scope-black-0').value='V2';save();save();a.ok(lines().some(s=>s.includes('CH2')&&s.includes('faz/zaman farkı karşılaştırılamaz')),'zero reference');
});

test('Prediction locks before power, evaluates matching measurement and clears',()=>{
 class N{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},toggle(){}};this.attrs={};this.value='';this.parentElement=null;this.live=false;this.events={};}
 get isConnected(){return this.live||!!this.parentElement?.isConnected}
 get valueAsNumber(){return Number(this.value)}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 set innerHTML(v){this.replaceChildren();for(const k of ['scope-controls','scope-channels','scope-metrics','scope-plot','scope-state','scope-cursors']){const n=new N('div');n.className=k;this.append(n)}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(s){return this.children.flatMap(n=>[...((s.startsWith('.')?n.className===s.slice(1):n.tag===s)?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this.events[k]=fn}
 }
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id)){const n=new N('div');n.live=true;nodes.set(id,n)}return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 let published=0;const win={DTSLabWiring:W,DTSLabScope:S,DTSLabWiringMeter:V,DTSLabEdu10:{scope:ch=>ch,publish(){published++}}};
 new Function('window','document',src('scope'))(win,doc);
 const api=win.DTSLabScopeUI,mounts=[];win.DTSLabScopeUI={mount(node,provider){const instance=api.mount(node,provider);mounts.push({node,instance});return instance}};
 new Function('window','document',src('wiring'))(win,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 for(const pair of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])for(const p of pair)pin(p);
 const node=mounts[0].node,inp=id=>node.querySelectorAll('input').find(n=>n.id===id),button=label=>node.querySelectorAll('button').find(b=>b.textContent===label),feedback=()=>node.querySelectorAll('p').find(n=>n.attrs['data-scope-prediction']==='true').textContent;
 a.ok(button('Tahmini kaydet'),'prediction control exists');inp('scope-predict-rms').value='230';inp('scope-predict-phase').value='-30';inp('scope-predict-time').value='1.6666666667';button('Tahmini kaydet').onclick();a.ok(feedback().includes('Tahmin kaydedildi'));
 q('start').onclick();button('Tahmini kaydet').onclick();a.ok(feedback().includes('enerji kapalıyken'));button('Canlı ölçümleri kaydet').onclick();a.ok(feedback().includes('ölçüm 230,94 V'));a.ok(feedback().includes('en kısa hata 0°'));a.ok(feedback().includes('fark 0 ms'));
 q('stop').onclick();button('Tahmini kaydet').onclick();node.querySelectorAll('select').find(n=>n.id==='scope-red-0').value='L3';q('start').onclick();button('Canlı ölçümleri kaydet').onclick();a.ok(feedback().includes('karşılaştırılamaz'));button('Kayıtları temizle').onclick();a.equal(feedback(),'');
});

test('Transformer half-cycle reversal is direction ambiguous with unchanged probes',()=>{
 class N{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},toggle(){}};this.attrs={};this.value='';this.parentElement=null;this.live=false;this.events={};}
 get isConnected(){return this.live||!!this.parentElement?.isConnected}
 get valueAsNumber(){return Number(this.value)}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 set innerHTML(v){this.replaceChildren();for(const k of ['scope-controls','scope-channels','scope-metrics','scope-plot','scope-state','scope-cursors']){const n=new N('div');n.className=k;this.append(n)}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(s){return this.children.flatMap(n=>[...((s.startsWith('.')?n.className===s.slice(1):n.tag===s)?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this.events[k]=fn}
 }
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id)){const n=new N('div');n.live=true;nodes.set(id,n)}return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 let published=0;const win={DTSLabWiring:W,DTSLabScope:S,DTSLabWiringMeter:V,DTSLabEdu10:{scope:ch=>ch,publish(){published++}}};
 new Function('window','document',src('scope'))(win,doc);
 const api=win.DTSLabScopeUI,mounts=[];win.DTSLabScopeUI={mount(node,provider){const instance=api.mount(node,provider);mounts.push({node,instance});return instance}};
 new Function('window','document',src('wiring'))(win,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 q('transformer-tab').onclick();const node=mounts[mounts.length-1].node,button=label=>node.querySelectorAll('button').find(b=>b.textContent===label),lines=()=>node.querySelectorAll('section').find(n=>n.attrs['data-scope-comparison']==='true').querySelectorAll('li').map(n=>n.textContent);
 for(const pair of [['L','P1'],['N','P2'],['A','X1'],['X2','Y1'],['Y2','B']])for(const p of pair)pin(p);
 q('start').onclick();button('Canlı ölçümleri kaydet').onclick();q('stop').onclick();q('reset').onclick();
 for(const pair of [['L','P2'],['N','P1'],['A','X1'],['X2','Y1'],['Y2','B']])for(const p of pair)pin(p);
 q('start').onclick();button('Canlı ölçümleri kaydet').onclick();const row=lines().find(x=>x.includes('CH2'));a.ok(row&&row.includes('24 → 24 V RMS')&&row.includes('faz değişimi 180° (yön belirsiz)')&&row.includes('10 ms (yön belirsiz)'),row);
 button('Canlı ölçümleri kaydet').onclick();a.ok(lines().find(x=>x.includes('CH2')).includes('faz değişimi 0°'),'same polarity after reversal');
});

test('Scope capture synchronizes current plot with batched revision and controls, preserving history',()=>{
 class N{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},toggle(){}};this.attrs={};this.value='';this.parentElement=null;this.live=false;this.events={};}
 get isConnected(){return this.live||!!this.parentElement?.isConnected}
 get valueAsNumber(){return Number(this.value)}
 append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parentElement=null;this.children=[];this.append(...nodes)}
 set innerHTML(v){this.replaceChildren();for(const k of ['scope-controls','scope-channels','scope-metrics','scope-plot','scope-state','scope-cursors']){const n=new N('div');n.className=k;this.append(n)}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(s){return this.children.flatMap(n=>[...((s.startsWith('.')?n.className===s.slice(1):n.tag===s)?[n]:[]),...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this.events[k]=fn}
 }

 const doc={createElement:t=>new N(t),createElementNS:(_,t)=>new N(t)},node=new N('section');node.live=true;let published=0;
 const win={DTSLabScope:S,DTSLabEdu10:{scope:ch=>ch,publish(){published++}}};new Function('window','document',src('scope'))(win,doc);
 const b=new W.Workbench('motor');for(const p of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])b.connect(...p);
 const inst=win.DTSLabScopeUI.mount(node,{kind:'wiring',terminals:b.terminals,defaultPairs:[['L1','L2'],['U1','U2']],canPredict:()=>!b.energized,revision:()=>b.revision,read:c=>S.voltage(b,V,c.red,c.black)});
 const button=s=>node.querySelectorAll('button').find(n=>n.textContent===s),select=id=>node.querySelectorAll('select').find(n=>n.id===id),row=i=>node.querySelectorAll('tr').find(n=>n.dataset.scopeChannel===String(i)),near=(x,y)=>Math.abs(Number(x)-y)<1e-8;
 b.start();inst.render();a.ok(near(row(0).dataset.rms,400));button('Canlı ölçümleri kaydet').onclick();const before=published;
 b.stop();b.start();a.ok(near(inst.capture()[0].rms,400));a.equal(published,before+1);const stable=published;inst.capture();a.equal(published,stable);
 b.stop();b.configure({supply:230});b.start();button('Canlı ölçümleri kaydet').onclick();a.ok(near(row(0).dataset.rms,230));a.equal(node.querySelectorAll('article').length,2);a.ok(node.querySelectorAll('li').some(n=>n.textContent.includes('400 → 230 V RMS')));
 select('scope-red-0').value='U2';select('scope-black-0').value='V2';a.equal(inst.capture()[0].rms,0);a.equal(row(0).dataset.rms,'0');
 b.stop();button('Canlı ölçümleri kaydet').onclick();a.equal(node.dataset.traces,'0');a.equal(row(0).dataset.rms,'');a.equal(node.querySelectorAll('article').length,2);
});
