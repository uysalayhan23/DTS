'use strict';
// Actual UI event handlers in a minimal DOM; no physical browser claim.
function verify(tasks,meter,model,trace,voltmeter,taskModel){
 const elements=new Map(),w={};let n=0;
 function check(v,m){if(!v)throw Error(m);n++;}
 function el(){return {value:'',valueAsNumber:NaN,textContent:'',disabled:false,style:{},dataset:{},children:[],append(x){this.children.push(x);},replaceChildren(){this.children=[];},querySelectorAll(){return [];},set innerHTML(s){for(const m of s.matchAll(/id="([^"]+)"/g))if(!elements.has(m[1]))elements.set(m[1],el());}};}
 const $=id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id);};
 const d={getElementById:$,createElement:el};
 for(const source of [model,trace,voltmeter,taskModel])Function('window','module',source)(w,undefined);
 Function('window','document',meter)(w,d);Function('window','document',tasks)(w,d);
 const m=new w.DTSLabWiring.Workbench('motor');
 for(const [a,b] of [['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']])m.connect(a,b);
 m.configure({supply:400,plate:230});m.start();
 w.DTSLabWiringMeterUI.update(m);w.DTSLabWiringTasksUI.update(m);
 // A powered bench cannot accept even a direct replay of the prediction handler.
 $('wt-prediction').valueAsNumber=400/Math.sqrt(3);$('wt-predict').onclick();
 check($('wt-predict').disabled,'powered prediction blocked');
 check($('wt-capture').disabled,'powered prediction supplies no capture permission');
 m.stop();w.DTSLabWiringMeterUI.update(m);w.DTSLabWiringTasksUI.update(m);
 check(!$('wt-predict').disabled,'de-energized prediction enabled');
 $('wt-prediction').valueAsNumber=400/Math.sqrt(3);$('wt-predict').onclick();
 check($('wt-capture').disabled,'capture requires power after prediction');
 m.start();w.DTSLabWiringMeterUI.update(m);w.DTSLabWiringTasksUI.update(m);
 check(!$('wt-capture').disabled,'saved prediction enables energized capture');
 function capture(){ $('wm-red').value='U1';$('wm-black').value='U2';$('wm-red').onchange();$('wt-capture').onclick();check(!$('wt-grade').disabled,'capture enables grading');$('wt-grade').onclick();check($('wt-result').textContent.includes('Ölçüm:'),'graded');}
 capture();$('wm-red').value='V1';$('wm-red').onchange();check($('wt-grade').disabled,'probe change revokes');check(!$('wt-result').textContent,'stale result cleared');
 capture();$('wm-swap').onclick();check($('wt-grade').disabled,'swap revokes');
 capture();$('wm-clear').onclick();check($('wt-grade').disabled,'clear revokes');
 capture();$('wm-red').value='V1';$('wt-grade').onclick();check($('wt-grade').disabled,'grade validates current probes even without event');
 capture();m.stop();w.DTSLabWiringMeterUI.update(m);w.DTSLabWiringTasksUI.update(m);check($('wt-grade').disabled,'power off revokes');
 return n;
}
if(typeof module==='object'&&module.exports){
 const fs=require('node:fs'),p=require('node:path'),read=n=>fs.readFileSync(p.join(__dirname,'../dist/tutorial-labs-'+n+'.js'),'utf8');
 console.log('LAB probe evidence UI assertions: '+verify(...['wiring-tasks','wiring-meter','wiring-model','terminal-trace-model','wiring-meter-model','wiring-tasks-model'].map(read)));
}
