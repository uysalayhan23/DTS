'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const M=require('../dist/security-academy-io-cutaway.js');
test('single and dual input channels preserve independent and unknown evidence',()=>{
 assert.equal(M.observe('SEC-4-08',1).a,true);assert.equal(M.observe('SEC-4-08',1).b,false);
 assert.equal(M.observe('SEC-4-08',2).a,false);assert.equal(M.observe('SEC-4-08',2).b,true);
 assert.equal(M.observe('SEC-4-08',4).a,null);assert.equal(M.observe('SEC-4-08',4).b,true);
 for(const id of ['SEC-4-07','SEC-4-09'])for(let i=0;i<3;i++){
  assert.equal(M.observe(id,i).dual,false);assert.equal(M.drawing(id,i).includes('Giriş B'),false);
 }
});
test('relay coil, contact and independent feedback are separate; unknown contact is not drawn',()=>{
 for(const id of ['SEC-4-10','SEC-4-11','SEC-4-13'])for(let i=0;i<4;i++){
  const s=M.observe(id,i),v=M.interpretation(id,i),svg=M.drawing(id,i);
  assert.equal(s.coil,i!==0);assert.equal(s.contact,[false,true,null,true][i]);
  assert.equal(s.feedback,i===3?true:null);
  assert.equal(svg.includes('data-io-contact="1"'),i!==2);
  assert.equal(svg.includes('data-io-armature="1"'),i!==2);
  assert.equal(v.rows[2][1],i===3?'Kayıt var':'Bilinmiyor');
 }
});
test('six lessons and 23 case choices; invalid arguments rejected',()=>{
 assert.equal(M.ids.length,6);assert.equal(M.ids.reduce((n,id)=>n+M.options(id).length,0),23);
 for(const args of [['SEC-4-07',3],['SEC-4-08',-1],['SEC-4-10',4],['SEC-4-11','1'],['SEC-3-04',0]])assert.throws(()=>M.observe(...args),RangeError);
});

test('reference comparison keeps independent evidence and never equates unknown readings',()=>{
 for(const id of M.ids)for(let a=0;a<M.options(id).length;a++)for(let b=0;b<M.options(id).length;b++){
  const x=M.observe(id,a),y=M.observe(id,b),r=M.compare(id,a,b),rev=M.compare(id,b,a);
  assert.equal(r.length,x.kind==='relay'?3:x.dual?2:1);
  for(let i=0;i<r.length;i++){const v=r[i];assert.equal(v.before,x[v.key]);assert.equal(v.after,y[v.key]);assert.equal(v.state,v.before===null||v.after===null?'unknown':v.before===v.after?'same':'changed');assert.equal(v.state,rev[i].state);}
 }
 assert.equal(M.compare('SEC-4-10',2,2).find(r=>r.key==='contact').state,'unknown');
 assert.equal(M.compare('SEC-4-08',1,2).filter(r=>r.state==='changed').length,2);
 for(const args of [['SEC-4-07',0,3],['SEC-4-08',-1,0],['SEC-4-13',0,'1'],['SEC-3-04',0,0]])assert.throws(()=>M.compare(...args),RangeError);
});

test('relay contact open, closed and unknown share the same evidence labels in cutaway, table and comparison',()=>{
 for(const id of ['SEC-4-10','SEC-4-11','SEC-4-13'])for(let i=0;i<4;i++){
  const expected=['Açık','Kapalı','Bilinmiyor','Kapalı'][i],svg=M.drawing(id,i);
  assert.equal(M.interpretation(id,i).rows[1][1],expected);assert.ok(svg.includes('Kontak: '+expected));assert.equal(svg.includes('data-io-contact="1"'),i!==2);assert.equal(svg.includes('data-io-armature="1"'),i!==2);
  if(i===2)assert.doesNotMatch(svg,/Kontak: (Açık|Kapalı)/);
  for(let j=0;j<4;j++){const q=M.compare(id,i,j).find(r=>r.key==='contact');assert.equal(q.beforeLabel,expected);assert.equal(q.afterLabel,['Açık','Kapalı','Bilinmiyor','Kapalı'][j]);assert.equal(q.state,i===2||j===2?'unknown':M.observe(id,i).contact===M.observe(id,j).contact?'same':'changed');}
 }
});
