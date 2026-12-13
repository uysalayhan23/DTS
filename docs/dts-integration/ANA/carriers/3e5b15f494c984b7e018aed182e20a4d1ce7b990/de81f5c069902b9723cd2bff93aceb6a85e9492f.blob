'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const M=require('../dist/sensor-lab-sen14r22-model.js');
const ui=fs.readFileSync(path.resolve(__dirname,'../dist/sensor-lab-sen14r22.js'),'utf8');
function fixture(){
 const nodes=new Map(),frames=new Map();let seq=0;
 const get=id=>{if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',innerHTML:'',checked:false,addEventListener(type,fn){this['on'+type]=fn}});return nodes.get(id)};
 const preset={dataset:{preset:'outlier'},classList:{toggle(){}}};
 vm.runInNewContext(ui,{SEN14R22:M,document:{getElementById:get,querySelectorAll:()=>[preset]},requestAnimationFrame:f=>{frames.set(++seq,f);return seq},cancelAnimationFrame:id=>frames.delete(id)});
 const tick=ms=>{const jobs=[...frames.values()];frames.clear();for(const f of jobs)f(ms)};
 return {get,preset,frames,tick};
}
test('R22 reset, manual seek, preset and parameter changes cancel playback',()=>{
 const f=fixture();for(const action of [()=>f.get('reset').onclick(),()=>f.get('time').oninput(),()=>f.preset.onclick(),()=>f.get('quantum').oninput()]){f.get('play').onclick();assert.equal(f.frames.size,1);action();assert.equal(f.frames.size,0);}
});
test('R22 playback completion and restart leave one or zero callbacks',()=>{
 const f=fixture();f.get('time').value=79.9;f.get('time').oninput();f.get('play').onclick();f.tick(100);f.tick(200);
 assert.equal(f.frames.size,0);assert.equal(+f.get('time').value,80);f.get('play').onclick();assert.equal(+f.get('time').value,0);assert.equal(f.frames.size,1);f.get('play').onclick();assert.equal(f.frames.size,0);
});
test('R22 fractional seek cannot expose a future model row',()=>{
 const r=M.simulate();const i=r.rows.findIndex((x,i)=>i>0&&x.last!==r.rows[i-1].last&&x.last&&x.last.decision>r.rows[i-1].t+.03);
 assert.ok(i>0);const before=r.rows[i-1],future=r.rows[i],f=fixture();f.get('time').value=before.t+.03;f.get('time').oninput();
 const text=f.get('decision').textContent;
 assert.ok(!text.startsWith(future.last.decision.toFixed(2)+' s ·'));
 if(before.last)assert.ok(text.startsWith(before.last.decision.toFixed(2)+' s ·'));else assert.ok(text.includes('Henüz'));
});
test('R20 collision education identifies actual decision evidence',()=>{
 const l=require('../dist/sensor-lab-edu-content-r30.js')['sensor-lab-sen14r20'].lessons.quant;
 assert.ok(l.teach.includes('karar anında'));assert.ok(l.visual.includes('dışlanan kimlikleri'));assert.ok(l.experiment.includes('0,25 s'));
});
