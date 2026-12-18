const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../dist');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const links=html=>Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>(.*?)<\/a>/gs),m=>({href:m[1],label:m[2]}));
const inventory=require('./runtime-package-sen13r6-inventory.json');
const runtime=new Set([...inventory.baseline,...inventory.sen_additions]);
for(const [from,label,to,title] of [
 ['sensor-lab-hub-sen08b.html','SEN08 — PLC iç yapısı','sensor-lab-sen08-legacy.html','SEN-08 · PLC iç yapısı'],
 ['sensor-lab-sen10.html','Önceki sanal fabrika','sensor-lab-sen09c.html','Sanal fabrika: üç bağımsız ölçüm kanalı']
])test('R44 '+from+' points to the same retained lesson in runtime',()=>{
 const a=links(read(from)).find(a=>a.label.startsWith(label));assert.ok(a);assert.equal(a.href,to);assert.ok(runtime.has('dist/'+to));assert.ok(read(to).includes(title));
});
for(const [from,models] of [['sensor-lab.html','sensor-models.js'],['sensor-lab-sen03.html','sensor-lab-sen03-models.js']])test('R44 '+from+' source link resolves and reports missing original bibliography honestly',()=>{
 const html=read(from);const a=links(html).find(a=>a.label.startsWith('Kaynaklar'));assert.ok(a);assert.equal(a.href,'#sen-source-status');assert.equal((html.match(/id="sen-source-status"/g)||[]).length,1);const section=html.match(/<div id="sen-source-status"[^>]*>(.*?)<\/div>/s);assert.ok(section);assert.ok(section[1].includes('Özgün SEN_SOURCES.md'));assert.ok(section[1].includes('bulunamadı'));assert.ok(section[1].includes('lisans doğrulaması değildir'));assert.ok(section[1].includes('fiziksel'));const model=links(section[1]).find(a=>a.href===models);assert.ok(model);assert.ok(runtime.has('dist/'+models));assert.ok(fs.statSync(path.join(root,models)).size>0);
});
