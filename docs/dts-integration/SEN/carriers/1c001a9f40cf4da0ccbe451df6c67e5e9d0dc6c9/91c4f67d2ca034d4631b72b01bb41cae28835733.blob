'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const M=require('../dist/sensor-lab-sen14r20-model.js');
const ui=fs.readFileSync(path.resolve(__dirname,'../dist/sensor-lab-sen14r20.js'),'utf8');
function fixture(){
 const nodes=new Map(),frames=new Map();let seq=0;
 const get=id=>{if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',innerHTML:'',checked:false});return nodes.get(id)};
 const preset={dataset:{preset:'quant'}};
 const document={getElementById:get,querySelectorAll:()=>[preset]};
 vm.runInNewContext(ui,{SEN14R20:M,document,requestAnimationFrame:f=>{frames.set(++seq,f);return seq},cancelAnimationFrame:id=>frames.delete(id)});
 const tick=ms=>{const jobs=[...frames.values()];frames.clear();for(const f of jobs)f(ms)};
 return {get,preset,frames,tick};
}
test('R20 reset and scenario selection cancel pending playback',()=>{
 const f=fixture();f.get('play').onclick();assert.equal(f.frames.size,1);
 f.tick(100);f.tick(200);f.get('reset').onclick();assert.equal(f.frames.size,0);
 assert.equal(+f.get('time').value,0);assert.ok(f.get('play').textContent.includes('Oynat'));
 f.get('play').onclick();f.preset.onclick();assert.equal(f.frames.size,0);
});
test('R20 restart and end do not accumulate animation callbacks',()=>{
 const f=fixture();f.get('time').value=79.75;f.get('time').oninput();f.get('play').onclick();
 f.tick(100);f.tick(200);assert.equal(f.frames.size,0);assert.equal(+f.get('time').value,80);
 f.get('play').onclick();assert.equal(+f.get('time').value,0);assert.equal(f.frames.size,1);
 f.get('play').onclick();assert.equal(f.frames.size,0);
});
test('R20 collision presentation is decision scoped and excludes collided IDs',()=>{
 const f=fixture();f.preset.onclick();f.get('refPeriod').value='.25';f.get('refPeriod').oninput();
 const s=M.simulate({quantum:.5,anchorError:.15,refPeriod:.25});
 const row=s.rows.find(r=>r.last?.collisionIds?.length>0);assert.ok(row);
 f.get('time').value=row.t;f.get('time').oninput();
 assert.ok(f.get('decision').textContent.includes(row.last.collisionIds.join(', ')));
 assert.ok(f.get('metrics').innerHTML.includes('Karardaki damga çakışması'));
 for(const id of row.last.collisionIds)assert.ok(!row.last.ids.includes(id));
});
