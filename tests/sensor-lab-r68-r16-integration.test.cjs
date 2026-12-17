const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const dist=path.join(__dirname,'..','dist');
const names=['phase','jitter','capture','hysteresis','loop','adc','rc','noise','cmrr','impedance','shield','magnetic'];
const hub='sensor-lab-hub-sen12c.html';
const read=f=>fs.readFileSync(path.join(dist,f),'utf8');
test('R68 center preserves ordered twelve experiments in three groups',()=>{
 const s=read(hub);const targets=[...s.matchAll(/href="(sensor-lab-edu-r68-[^"]+\.html)"/g)].map(m=>m[1]);
 assert.deepEqual(targets,names.map(n=>`sensor-lab-edu-r68-${n}.html`));
 assert.equal([...s.matchAll(/<a\b[^>]*\bhref=/g)].length,56);
 for(const g of ['digital','analog','emc'])assert.equal([...s.matchAll(new RegExp(`id="sen68-${g}"`,'g'))].length,1);
});
for(const n of names)test(`R68 ${n}: local entry and return contract`,()=>{
 const s=read(`sensor-lab-edu-r68-${n}.html`);
 assert.equal([...s.matchAll(/href="sensor-lab-hub-sen12c\.html"/g)].length,1);
 const scripts=[...s.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
 for(const src of scripts){assert.match(src,/^[\w.-]+\.js$/);assert.ok(fs.statSync(path.join(dist,src)).isFile());}
});
