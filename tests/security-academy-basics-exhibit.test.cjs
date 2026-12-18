'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const B=require('../dist/security-academy-basics-exhibit.js');
test('ideal capacity is bounded and runtime scales inversely with current',()=>{
 for(let i=0;i<3;i++)for(const t of [0,.5,1,2.5,5,10]){
  const s=B.battery(i,t);assert.equal(s.hours,[10,5,2.5][i]);assert.ok(Math.abs(s.remaining-Math.max(0,1-[.1,.2,.4][i]*t))<1e-12);assert.equal(s.empty,t>=s.hours);
 }
});
test('contact continuity and unknown observations remain distinct',()=>{
 assert.equal(B.observe('SEC-1-02',0).nc,true);assert.equal(B.observe('SEC-1-02',0).no,false);
 assert.equal(B.observe('SEC-1-02',1).nc,false);assert.equal(B.observe('SEC-1-02',1).no,true);
 assert.equal(B.observe('SEC-1-04',3).state,null);assert.equal(B.observe('SEC-1-01',2).panel,null);
 assert.equal(B.observe('SEC-1-05',0).entries[0].address,B.observe('SEC-1-05',2).entries[0].address);
});
test('five lessons, twenty visual choices and valid SVG markup',()=>{
 assert.equal(B.ids.length,5);assert.equal(B.ids.reduce((n,id)=>n+B.model(id).cases.length,0),20);
 for(const id of B.ids)for(let i=0;i<B.model(id).cases.length;i++)assert.ok(B.drawing(id,i).startsWith('<svg'));
 for(const args of [[-1,0],[3,0],[0,-1],[0,11],[0,NaN]])assert.throws(()=>B.battery(...args),RangeError);
});

test('group label rename preserves membership while reassignment changes it without changing identities',()=>{
 const a=B.observe('SEC-1-05',0),b=B.observe('SEC-1-05',1),c=B.observe('SEC-1-05',2),d=B.observe('SEC-1-05',3);
 for(const s of [a,b,c,d]){assert.equal(s.entries[0].address,11);assert.equal(s.entries[1].address,12);assert.equal(s.groups.length,s.sameGroup?1:2);}
 assert.equal(a.groups[0],'A');assert.equal(c.groups[0],'C');assert.equal(c.entries[0].zone,c.entries[1].zone);
 assert.equal(c.sameGroup,true);assert.equal(d.sameGroup,false);assert.equal(d.entries[1].zone,'A');
 assert.equal(c.rows[3][1],'Aynı grup');assert.equal(d.rows[3][1],'Ayrı grup');
 assert.ok(B.drawing('SEC-1-05',2).includes('Grup sayısı: 1 · Aynı grup'));
 assert.ok(B.drawing('SEC-1-05',3).includes('Grup sayısı: 2 · Ayrı grup'));
 assert.throws(()=>B.observe('SEC-1-05',4),RangeError);
});

test('ideal charge balance is conserved before and after depletion',()=>{
 for(let i=0;i<3;i++){
  const end=B.battery(i,0).hours;
  for(const t of [0,end/3,end/2,end-.01,end,Math.min(10,end+.01),10]){
   const s=B.battery(i,t);
   assert.ok(Math.abs(s.supplied+s.remaining-s.capacity)<1e-12);
   assert.ok(s.supplied>=0&&s.supplied<=s.capacity);
   assert.ok(Math.abs(s.remainingHours-s.remaining/s.current)<1e-12);
   assert.equal(s.empty,t>=end);
   if(s.empty){assert.equal(s.supplied,1);assert.equal(s.remaining,0);assert.equal(s.remainingHours,0);}
   const r=B.observe('SEC-1-03',i,t);
   assert.equal(r.rows[4][1],s.supplied.toLocaleString('tr-TR',{maximumFractionDigits:2})+' Ah');
   assert.equal(r.rows[6][1],s.empty?'Tükendi':'Kapasite mevcut');
  }
 }
});

test('classroom record completeness never conflates absent and unknown records',()=>{
 for(const a of [true,false,null])for(const b of [true,false,null])for(const c of [true,false,null]){
  const r=B.summarizeRecords([a,b,c]);
  assert.equal(r.present,[a,b,c].filter(x=>x===true).length);
  assert.equal(r.absent,[a,b,c].filter(x=>x===false).length);
  assert.equal(r.unknown,[a,b,c].filter(x=>x===null).length);
  assert.equal(r.known+r.unknown,3);assert.equal(r.complete,r.unknown===0);
 }
 for(const x of [null,[],[true,false],Array(3),[true,false,0],[true,false,undefined]])assert.throws(()=>B.summarizeRecords(x),RangeError);
 for(const [i,known,unknown] of [[0,2,1],[1,2,1],[2,1,2],[3,3,0],[4,0,3]]){
  const s=B.observe('SEC-1-01',i);assert.equal(s.summary.known,known);assert.equal(s.summary.unknown,unknown);
  assert.equal(s.rows[3][1],known+' / 3');assert.equal(s.rows[4][1],String(unknown));
  assert.equal(s.rows[5][1],'Bu örnekten çıkarılamaz');assert.ok(B.drawing('SEC-1-01',i).includes('Okunabilen kayıt: '+known+' / 3'));
 }
});

test('dry contact concept checks distinguish definitions from system condition',()=>{
 for(let i=0;i<2;i++){const q=B.contactQuestion(i);assert.equal(q.choices.length,3);assert.equal(Object.hasOwn(q,'answer'),false);for(let j=0;j<3;j++){const r=B.assessContact(i,j);assert.equal(r.correct,j===i);assert.ok(r.reason.length>10);}q.choices[0]='changed';assert.ok(B.contactQuestion(i).choices[0]!=='changed');}
 for(const x of [-1,2,NaN,'0'])assert.throws(()=>B.contactQuestion(x),RangeError);
 for(const x of [-1,3,NaN,'0'])assert.throws(()=>B.assessContact(0,x),RangeError);
});

test('fictional document label agreement does not establish physical measurements',()=>{
 const labels=['Normal','Algı','Hat arızası',null];
 for(const a of labels)for(const b of labels){
  assert.equal(B.compareMonitorLabels(a,b),a===null||b===null?'Karşılaştırılamaz':a===b?'Etiketler aynı':'Etiketler farklı');
  assert.equal(B.compareMonitorLabels(a,b),B.compareMonitorLabels(b,a));
 }
 for(const v of [undefined,0,true,''])assert.throws(()=>B.compareMonitorLabels(v,'Normal'),RangeError);
 for(let i=0;i<6;i++){const s=B.observe('SEC-1-04',i);
  assert.equal(s.comparison,i<4?'Karşılaştırılamaz':i===4?'Etiketler aynı':'Etiketler farklı');
  assert.equal(s.rows[1][1],'Ölçülmedi');assert.equal(s.rows[2][1],'Bu kayıttan belirlenemez');
  assert.equal(s.rows[3][1],s.second??'Bilinmiyor');assert.equal(s.rows[4][1],s.comparison);
  assert.ok(B.drawing('SEC-1-04',i).includes(s.comparison));
 }
 assert.throws(()=>B.observe('SEC-1-04',6),RangeError);
});
