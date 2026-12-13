'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
for(const v of [21,22]){
const M=require('../dist/sensor-lab-sen14r'+v+'-model.js');
const source=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r'+v+'.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen14r'+v+'.html'),'utf8');
test('R'+v+' actual model and UI: collision preset, forward/backward causal display',()=>{
assert.ok(html.includes('data-preset="collision"'));
const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,{value:'',checked:false,innerHTML:'',textContent:'',addEventListener(){},classList:{toggle(){}}});return nodes.get(id)};
const presets=['normal','collision'].map(key=>({dataset:{preset:key},classList:{toggle(){}}}));
const document={getElementById:el,querySelectorAll:()=>presets};
new Function('SEN14R'+v,'document','cancelAnimationFrame',source)(M,document,()=>{});
const message=()=>v===21?el('packets').innerHTML:el('decision').textContent;
const excluded=()=>message().includes(v===21?'sonra çakışma nedeniyle dışlandı':'sonradan dışlanan ilk kabul kimlikleri:');
const seek=t=>{el('time').value=t;el('time').oninput();};
assert.ok(!excluded());presets[1].onclick();assert.ok(excluded());
seek(.45);assert.ok(!excluded());seek(.50);assert.ok(excluded());
assert.ok(message().includes('#1'));seek(.45);assert.ok(!excluded());
seek(60);assert.ok(excluded());presets[0].onclick();assert.ok(!excluded());
});
}
