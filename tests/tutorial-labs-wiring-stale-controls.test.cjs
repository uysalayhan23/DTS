'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const M=require('../dist/tutorial-labs-wiring-model.js');
const source=fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring.js'),'utf8');
test('Detached motor wire callback cannot remove transformer wire with same id',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={toggle(){}};this.attrs={};}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 const w={DTSLabWiring:M};new Function('window','document',source)(w,doc);const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 pin('L1');pin('U1');const stale=q('wires').querySelectorAll('button')[0];a.ok(stale);q('transformer-tab').onclick();pin('L');pin('P1');a.equal(q('wire-count').textContent,1);stale.onclick();a.equal(q('wire-count').textContent,1);q('wires').querySelectorAll('button')[0].onclick();a.equal(q('wire-count').textContent,0);q('motor-tab').onclick();a.equal(q('wire-count').textContent,1);
});

test('Detached terminal callback cannot select a terminal in another or reopened workspace',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={toggle(){}};this.attrs={};}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 const w={DTSLabWiring:M};new Function('window','document',source)(w,doc);const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();

 const stale=q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal==='L1');q('transformer-tab').onclick();stale.onclick();a.equal(q('selection').textContent,'İlk terminali seç.');pin('L');pin('P1');a.equal(q('wire-count').textContent,1);q('motor-tab').onclick();stale.onclick();a.equal(q('selection').textContent,'İlk terminali seç.');pin('L1');pin('U1');a.equal(q('wire-count').textContent,1);
});

test('Diagnostic teaching feedback follows actual topology and blocks unsafe virtual circuits',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={toggle(){}};this.attrs={};}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 const w={DTSLabWiring:M};new Function('window','document',source)(w,doc);const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 const diag=()=>q('diagnostic').textContent,wire=(a,b)=>{pin(a);pin(b)},reset=()=>{q('stop').onclick();q('reset').onclick()};
 wire('L1','L2');a.ok(diag().includes('farklı kaynak uçları'));a.equal(q('start').disabled,true);
 reset();for(const [a,b] of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])wire(a,b);a.ok(diag().includes('U_hat / √3'));a.equal(q('start').disabled,false);
 reset();for(const [a,b] of [['L1','U1'],['L2','V1'],['L3','W1'],['U1','W2'],['V1','U2'],['W1','V2']])wire(a,b);a.ok(diag().includes('anma değerini aşıyor'));a.ok(diag().includes('Yıldızda hat gerilimi / √3'));a.equal(q('start').disabled,true);
 q('transformer-tab').onclick();wire('L','X1');a.ok(diag().includes('galvanik olarak ayrı'));a.equal(q('start').disabled,true);
 reset();for(const [a,b] of [['L','P1'],['N','P2'],['A','X1'],['A','Y2'],['B','X2'],['B','Y1']])wire(a,b);a.ok(diag().includes('Nokta polaritelerini karşılaştır'));a.equal(q('start').disabled,true);
 reset();for(const [a,b] of [['L','P1'],['N','P2'],['A','X1'],['X2','Y2'],['Y1','B']])wire(a,b);a.ok(diag().includes('0 V'));a.equal(q('start').disabled,false);
});


test('Guided RMS prediction cannot be entered live or overwritten after locking',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={toggle(){}};this.attrs={};this.value='';this.textContent='';}get valueAsNumber(){return this.value===''?NaN:Number(this.value)}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 const A=require('../dist/tutorial-labs-wiring-tasks-model.js'),w={DTSLabWiring:M,DTSLabWiringTasks:A};new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring-tasks.js'),'utf8'))(w,doc);new Function('window','document',source)(w,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 for(const pair of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])for(const p of pair)pin(p);
 q('start').onclick();a.equal(q('wt-predict').disabled,true);q('wt-prediction').value='230.94';q('wt-predict').onclick();a.equal(q('wt-capture').disabled,true);
 q('stop').onclick();a.equal(q('wt-predict').disabled,false);q('wt-prediction').value='230.94';q('wt-predict').onclick();q('wt-prediction').value='400';q('wt-predict').onclick();
 q('start').onclick();a.equal(q('wt-reset').disabled,true);q('wt-reset').onclick();q('wm-red').value='U1';q('wm-black').value='U2';q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-state').textContent.includes('Görev başarılı'));
 q('stop').onclick();q('wt-reset').onclick();a.equal(q('wt-predict').disabled,false);a.equal(q('wt-prediction').value,'');
});


test('Failed recapture and probe changes revoke current repair confirmation without deleting history',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={toggle(){}};this.attrs={};this.value='';this.textContent='';}get valueAsNumber(){return this.value===''?NaN:Number(this.value)}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 const A=require('../dist/tutorial-labs-wiring-tasks-model.js'),w={DTSLabWiring:M,DTSLabWiringTasks:A};new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring-tasks.js'),'utf8'))(w,doc);new Function('window','document',source)(w,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();q('wt-fault').value='missing-phase';q('wt-load-fault').onclick();pin('L3');pin('W1');q('wt-diagnosis').value='incomplete';q('wt-diagnose').onclick();q('wt-prediction').value='230.94';q('wt-predict').onclick();q('start').onclick();q('wm-red').value='U1';q('wm-black').value='U2';q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-fault-state').textContent.includes('Arıza giderildi'));a.equal(q('wt-history').children.length,1);
 q('wm-black').value='V2';q('wt-capture').onclick();a.equal(q('wt-grade').disabled,true);a.ok(!q('wt-fault-state').textContent.includes('Arıza giderildi'));a.equal(q('wt-history').children.length,1);
 q('wm-black').value='U2';q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-fault-state').textContent.includes('Arıza giderildi'));w.DTSLabWiringTasksUI.probesChanged('U1','V2');a.equal(q('wt-grade').disabled,true);a.ok(!q('wt-fault-state').textContent.includes('Arıza giderildi'));a.equal(q('wt-history').children.length,1);
 q('wm-black').value='U2';q('wt-capture').onclick();q('wt-task').value='aiding';q('wt-grade').onclick();a.equal(q('wt-grade').disabled,true);a.ok(q('wt-state').textContent.includes('geçersiz'));a.equal(q('wt-history').children.length,1);
});


test('Diagnosis alone cannot record an ungraded reading; late diagnosis needs current graded probes',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={toggle(){}};this.attrs={};this.value='';this.textContent='';}get valueAsNumber(){return this.value===''?NaN:Number(this.value)}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),addEventListener(){}};
 const A=require('../dist/tutorial-labs-wiring-tasks-model.js'),w={DTSLabWiring:M,DTSLabWiringTasks:A};new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring-tasks.js'),'utf8'))(w,doc);new Function('window','document',source)(w,doc);
 const q=id=>doc.getElementById(id),pin=id=>q('terminals').querySelectorAll('button').find(b=>b.dataset.terminal===id).onclick();
 function begin(){q('stop').onclick();q('wt-fault').value='missing-phase';q('wt-load-fault').onclick();pin('L3');pin('W1');q('wt-prediction').value='230.94';q('wt-predict').onclick();q('start').onclick();q('wm-red').value='U1';q('wm-black').value='U2';q('wt-capture').onclick();}
 function diagnose(){q('wt-diagnosis').value='incomplete';q('wt-diagnose').onclick();}
 begin();diagnose();a.equal(q('wt-history').children.length,0);q('wt-grade').onclick();a.equal(q('wt-history').children.length,1);a.ok(q('wt-progress').textContent.includes('Geçmiş rapor'));
 begin();q('wt-grade').onclick();a.equal(q('wt-hint').disabled,false);q('wt-hint').onclick();a.ok(q('wt-progress').textContent.includes('İpucu: 1/3'));q('wm-black').value='V2';diagnose();a.equal(q('wt-history').children.length,1);a.equal(q('wt-grade').disabled,true);q('wm-black').value='U2';q('wt-capture').onclick();q('wt-grade').onclick();a.equal(q('wt-history').children.length,2);a.equal(q('wt-hint').disabled,true);
});

test('Guided controls revoke evidence after an unrendered power cycle or identical reset and keep prediction',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.value='';this.textContent='';this.disabled=false;}get valueAsNumber(){return this.value===''?NaN:Number(this.value)}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t)};
 const A=require('../dist/tutorial-labs-wiring-tasks-model.js'),w={DTSLabWiring:M,DTSLabWiringTasks:A};new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring-tasks.js'),'utf8'))(w,doc);
 const q=id=>doc.getElementById(id),b=new M.Workbench('motor'),u=w.DTSLabWiringTasksUI,links=[['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']],wire=()=>{for(const p of links)b.connect(...p)},refresh=()=>u.update(b,refresh);
 wire();refresh();q('wt-prediction').value='230.94';q('wt-predict').onclick();b.start();refresh();q('wm-red').value='U1';q('wm-black').value='U2';q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-result').textContent.includes('230'));refresh();a.equal(q('wt-grade').disabled,false);
 b.stop();b.start();refresh();a.equal(q('wt-grade').disabled,true);a.equal(q('wt-result').textContent,'');a.equal(q('wt-capture').disabled,false);a.ok(q('wt-state').textContent.includes('geçersiz'));q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-state').textContent.includes('Görev başarılı'));
 b.stop();b.reset();wire();b.start();refresh();a.equal(q('wt-grade').disabled,true);a.equal(q('wt-result').textContent,'');q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-state').textContent.includes('Görev başarılı'));
 const other=new M.Workbench('motor');for(const p of links)other.connect(...p);other.start();u.update(other,()=>{});a.equal(q('wt-grade').disabled,true);a.equal(q('wt-capture').disabled,true);a.equal(q('wt-prediction').value,'');a.equal(q('wt-result').textContent,'');
});
test('Late diagnosis after unrendered power cycle revokes stale graded evidence',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.value='';this.textContent='';this.disabled=false;}get valueAsNumber(){return this.value===''?NaN:Number(this.value)}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t)};
 const A=require('../dist/tutorial-labs-wiring-tasks-model.js'),w={DTSLabWiring:M,DTSLabWiringTasks:A};new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring-tasks.js'),'utf8'))(w,doc);
 const q=id=>doc.getElementById(id),b=new M.Workbench('motor'),u=w.DTSLabWiringTasksUI,refresh=()=>u.update(b,refresh);
 refresh();q('wt-fault').value='missing-phase';q('wt-load-fault').onclick();b.connect('L3','W1');q('wt-prediction').value='230.94';q('wt-predict').onclick();b.start();refresh();q('wm-red').value='U1';q('wm-black').value='U2';q('wt-capture').onclick();q('wt-grade').onclick();a.ok(q('wt-fault-state').textContent.includes('Arıza giderildi'));a.equal(q('wt-history').children.length,0);
 b.stop();b.start();q('wt-diagnosis').value='incomplete';q('wt-diagnose').onclick();a.equal(q('wt-history').children.length,0);a.equal(q('wt-grade').disabled,true);a.equal(q('wt-result').textContent,'');a.ok(!q('wt-fault-state').textContent.includes('Arıza giderildi'));refresh();q('wt-capture').onclick();q('wt-grade').onclick();a.equal(q('wt-history').children.length,1);
});

test('Independent meter resets probes on bench identity changes, not same-bench updates',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.value='';this.textContent='';this.style={};this.dataset={};}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}querySelectorAll(){return this.children;}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t)},q=id=>doc.getElementById(id);
 const V=require('../dist/tutorial-labs-wiring-meter-model.js'),calls=[],w={DTSLabWiringMeter:V,DTSLabWiringTasksUI:{probesChanged:(r,b)=>calls.push([r,b])}};
 new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-wiring-meter.js'),'utf8'))(w,doc);
 const u=w.DTSLabWiringMeterUI,b=new M.Workbench('motor'),other=new M.Workbench('motor'),links=[['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']];
 for(const m of [b,other]){for(const p of links)m.connect(...p);m.start();}
 const pin=new N('button');pin.dataset.terminal='L1';q('terminals').append(pin);
 u.update(b);q('wm-red').value='L1';q('wm-black').value='L2';q('wm-red').onchange();a.equal(q('wm-rms').textContent,'400 V RMS');a.ok(pin.style.boxShadow.includes('#dc2626'));
 u.update(b);a.equal(q('wm-red').value,'L1');b.stop();u.update(b);a.equal(q('wm-red').value,'L1');a.equal(q('wm-rms').textContent,'— V RMS');a.ok(q('wm-status').textContent.includes('enerji kapalı'));
 b.configure({supply:230});b.start();u.update(b);a.equal(q('wm-rms').textContent,'230 V RMS');
 u.update(other);a.equal(q('wm-red').value,'');a.equal(q('wm-black').value,'');a.equal(q('wm-rms').textContent,'— V RMS');a.equal(pin.style.boxShadow,'');a.equal(calls[calls.length-1].join('|'),'|');
 q('wm-red').value='L1';q('wm-black').value='L2';q('wm-red').onchange();a.equal(q('wm-rms').textContent,'400 V RMS');q('wm-swap').onclick();a.equal(q('wm-red').value,'L2');a.equal(q('wm-rms').textContent,'400 V RMS');a.equal(q('wm-angle').textContent,'-180°');q('wm-clear').onclick();a.equal(q('wm-rms').textContent,'— V RMS');
 u.update(new M.Workbench('transformer'));a.equal(q('wm-red').value,'');a.ok(q('wm-red').children.some(o=>o.value==='P1'));a.ok(!q('wm-red').children.some(o=>o.value==='L1'));
});

test('Terminal trace keeps same-bench selection, clears replacement and ignores invalid endpoints',()=>{
 class N{constructor(tag){this.tag=tag;this.children=[];this.value='';this.textContent='';this.dataset={};this.style={removeProperty(k){delete this[k==='stroke-width'?'strokeWidth':k]}};}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}querySelectorAll(s){const key=s==='[data-terminal]'?'terminal':s==='[data-wire-id]'?'wireId':null;return this.children.flatMap(n=>[...(key&&Object.hasOwn(n.dataset,key)?[n]:[]),...n.querySelectorAll(s)])}}
 const nodes=new Map(),doc={getElementById(id){if(!nodes.has(id))nodes.set(id,new N('div'));return nodes.get(id)},createElement:t=>new N(t)},q=id=>doc.getElementById(id);
 const A=require('../dist/tutorial-labs-terminal-trace-model.js'),w={DTSLabTerminalTrace:A};
 new Function('window','document',fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs-terminal-trace.js'),'utf8'))(w,doc);
 const u=w.DTSLabTerminalTraceUI,b=new M.Workbench('motor'),other=new M.Workbench('motor'),pin=new N('button'),wire=new N('path');pin.dataset.terminal='U2';wire.dataset.wireId='w1';q('board').append(pin,wire);
 b.connect('U2','V2');other.connect('L1','U1');const before=JSON.stringify(b.export());u.update(b);q('lt-from').value='U2';q('lt-to').value='V2';q('lt-to').onchange();a.ok(q('lt-result').textContent.includes('U2 → V2'));a.equal(wire.style.strokeWidth,'7px');a.ok(pin.style.outline.includes('#ffb347'));a.equal(JSON.stringify(b.export()),before);
 u.update(b);a.equal(q('lt-from').value,'U2');a.equal(wire.style.strokeWidth,'7px');
 q('lt-to').value='invalid';q('lt-to').onchange();a.equal(q('lt-to').value,'');a.ok(q('lt-result').textContent.includes('Bitiş terminalini seç'));a.equal(wire.style.strokeWidth,undefined);
 q('lt-to').value='V2';q('lt-to').onchange();b.disconnect('w1');u.update(b);a.equal(q('lt-from').value,'U2');a.ok(q('lt-result').textContent.includes('dış iletken yolu yok'));a.equal(wire.style.strokeWidth,undefined);
 u.update(other);a.equal(q('lt-from').value,'');a.equal(q('lt-to').value,'');a.equal(pin.style.outline,undefined);a.equal(wire.style.strokeWidth,undefined);a.ok(q('lt-result').textContent.includes('Başlangıç terminalini seç'));a.ok(q('lt-groups').children.some(n=>n.textContent.includes('L1 · U1')));
 q('lt-from').value='invalid';q('lt-from').onchange();a.equal(q('lt-from').value,'');q('lt-from').value='L1';q('lt-to').value='U1';q('lt-to').onchange();a.equal(wire.style.strokeWidth,'7px');q('lt-clear').onclick();a.equal(wire.style.strokeWidth,undefined);
 u.update(new M.Workbench('transformer'));a.ok(q('lt-from').children.some(n=>n.value==='P1'));a.ok(!q('lt-from').children.some(n=>n.value==='L1'));
});
