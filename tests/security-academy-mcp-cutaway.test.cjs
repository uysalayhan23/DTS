'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const M=require('../dist/security-academy-mcp-cutaway.js');
test('manual surface, input, record and independent notification are distinct observations',()=>{
 for(let i=0;i<4;i++){
  const s=M.observe(i);assert.equal(s.pressed,i!==0);assert.equal(s.input,[false,true,null,true][i]);
  assert.equal(s.record,[false,true,null,true][i]);assert.equal(s.notice,i===3?true:null);
 }
});
test('schematic contact geometry is absent for unknown input; all four components are labelled',()=>{
 for(let i=0;i<4;i++){
  const svg=M.drawing(i);assert.equal(svg.includes('data-mcp-contact="1"'),i!==2);
  for(const name of ['İşletme yüzeyi','Değerlendirme devresi','Temsili mekanik aktarım','Temsili giriş kontağı'])assert.ok(svg.includes(name));
 }
});
test('conventional and addressable lesson interpretations preserve separate evidence',()=>{
 assert.equal(M.ids.join(','),'SEC-3-04,SEC-4-05');
 for(let i=0;i<4;i++)for(const id of M.ids){
  const v=M.interpretation(i,id);assert.equal(v.rows.length,4);
  assert.equal(v.rows[1][0],id==='SEC-3-04'?'Örnek zone bilgisi':'Örnek cihaz kimliği');
  assert.equal(v.rows[3][1],i===3?'Kayıt var':'Bilinmiyor');
 }
 for(const i of [-1,4,NaN,'1',1.5])assert.throws(()=>M.observe(i),RangeError);
 assert.throws(()=>M.interpretation(0,'SEC-2-04'),RangeError);
});

test('reasoning questions distinguish evidence from inference without revealing the key before submission',()=>{
 for(const id of M.ids)for(let i=0;i<4;i++){
  const q=M.question(i,id);assert.equal(q.choices.length,3);assert.equal(Object.hasOwn(q,'correct'),false);
  assert.equal(Object.hasOwn(q,'explanation'),false);
  const results=q.choices.map((_,j)=>M.assess(i,id,j));
  assert.equal(results.filter(r=>r.correct).length,1);
  assert.equal(results[[1,0,2,1][i]].correct,true);
  assert.ok(results.every(r=>r.explanation.length>0));
  q.choices[0]='mutated';assert.ok(M.question(i,id).choices[0]!=='mutated');
 }
 for(const args of [[0,'SEC-3-04',-1],[0,'SEC-4-05',3],[0,'SEC-4-05','1'],[4,'SEC-4-05',0],[0,'SEC-2-04',0]])assert.throws(()=>M.assess(...args),RangeError);
});
