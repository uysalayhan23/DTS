'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const P=require('../dist/security-academy-project-exhibit.js');
test('integration evidence and timestamp calculation',()=>{
 for(let i=0;i<3;i++){assert.equal(P.observe('SEC-6-01',i).count,i+1);assert.equal(P.observe('SEC-6-03',i).seconds,[.5,2,null][i]);assert.equal(P.drawing('SEC-6-03',i).includes('data-project-end="1"'),i!==2);}
 for(let i=0;i<4;i++){assert.equal(P.observe('SEC-6-02',i).count,[1,1,1,3][i]);assert.equal(P.observe('SEC-6-04',i).count,[1,1,2,0][i]);}
});
test('project roles, identity and evidence',()=>{
 for(let i=0;i<3;i++){assert.equal(P.observe('SEC-7-01',i).selected,i);assert.equal(P.observe('SEC-7-02',i).groups.length,[1,1,2][i]);assert.equal(P.observe('SEC-7-03',i).duplicate,i===1);assert.equal(P.observe('SEC-7-03',i).missingRole,i===2);assert.equal(P.observe('SEC-7-04',i).count,[1,1,2][i]);assert.equal(P.observe('SEC-7-05',i).count,i+1);}
});
test('nine lessons and 46 cases with finite markup',()=>{
 assert.equal(P.ids.length,9);assert.equal(P.ids.reduce((n,id)=>n+P.model(id).cases.length,0),46);
 for(const id of P.ids)for(let i=0;i<P.model(id).cases.length;i++){const s=P.observe(id,i),svg=P.drawing(id,i);assert.ok(svg.startsWith('<svg')&&!svg.includes('undefined')&&!svg.includes('NaN'));assert.ok(s.rows.length>=3);assert.ok(s.why.length>40);}
 for(const args of [['SEC-6-01',-1],['SEC-6-02',8],['SEC-7-05','1'],['SEC-3-02',0]])assert.throws(()=>P.observe(...args),RangeError);
});

test('fictional timestamp difference requires a shared time base and retains signed order',()=>{
 for(const a of [0,500,1000,null])for(const b of [0,500,1000,null])for(const common of [true,false]){
  const r=P.compareStamps(a,b,common);
  if(a===null||b===null||!common){assert.equal(r.seconds,null);assert.equal(r.relation,a===null||b===null?'Eksik damga':'Zaman tabanı belirsiz');}
  else{assert.equal(r.seconds,(b-a)/1000);assert.equal(r.relation,b<a?'Ters sıra':b===a?'Aynı damga':'İleri sıra');}
 }
 for(const a of [-1,NaN,Infinity,1.5,'1000',undefined])assert.throws(()=>P.compareStamps(a,1000,true),RangeError);
 assert.throws(()=>P.compareStamps(1000,1500,null),RangeError);
 for(let i=0;i<6;i++){const s=P.observe('SEC-6-03',i);assert.equal(s.seconds,[.5,2,null,0,-.5,null][i]);assert.equal(s.commonBase,i!==5);assert.equal(P.drawing('SEC-6-03',i).includes('data-project-end="1"'),i!==2&&i!==5);assert.equal(s.rows[4][1],s.relation);}
});

test('fictional inventory checks retain independent missing and duplicate fields',()=>{
 for(const a of [11,12,null])for(const b of [11,12,null])for(const r of ['Giriş','Çıkış',null]){
  const s=P.reviewInventory([{address:a,role:'Giriş'},{address:b,role:r}]);
  assert.equal(s.missingIdentity,a===null||b===null);
  assert.equal(s.duplicate,a===null||b===null?null:a===b);
  assert.equal(s.missingRole,r===null);
  assert.equal(s.complete,a!==null&&b!==null&&r!==null);
  assert.equal(s.consistent,a!==null&&b!==null&&a!==b&&r!==null);
 }
 for(const e of [null,[],Array(2),[{address:0,role:'Giriş'},{address:12,role:'Çıkış'}],[{address:11,role:'X'},{address:12,role:'Çıkış'}]])assert.throws(()=>P.reviewInventory(e),RangeError);
 for(let i=0;i<5;i++){const s=P.observe('SEC-7-03',i);assert.equal(s.duplicate,[false,true,false,true,null][i]);assert.equal(s.missingRole,[false,false,true,true,false][i]);assert.equal(s.missingIdentity,i===4);assert.equal(s.rows[5][1],i===0?'Tutarlı':'İnceleme gerekli');}
 assert.ok(P.drawing('SEC-7-03',4).includes('Belirlenemez'));
});

test('fictional review documents distinguish missing and unreadable records without acceptance inference',()=>{
 for(const a of [true,false,null])for(const b of [true,false,null])for(const c of [true,false,null]){
  const s=P.reviewDocuments([a,b,c]);assert.equal(s.present,[a,b,c].filter(x=>x===true).length);assert.equal(s.absent,[a,b,c].filter(x=>x===false).length);assert.equal(s.unknown,[a,b,c].filter(x=>x===null).length);assert.equal(s.present+s.absent+s.unknown,3);assert.equal(s.complete,a===true&&b===true&&c===true);
 }
 for(const x of [null,[],Array(3),[true,false,0],[true,false,undefined]])assert.throws(()=>P.reviewDocuments(x),RangeError);
 for(let i=0;i<5;i++){const s=P.observe('SEC-7-05',i);assert.equal(s.count,[1,2,3,1,2][i]);assert.equal(s.summary.unknown,i>=3?1:0);assert.equal(s.rows[7][1],'Bu örnekten çıkarılamaz');assert.ok(P.drawing('SEC-7-05',i).includes('Okunamayan: '+s.summary.unknown));}
});

test('matrix relation, command and feedback are independent fictional records',()=>{
 const expected=[[true,false,false],[true,true,false],[true,true,true],[false,true,false],[false,false,true],[true,false,true],[false,true,true],[false,false,false]];
 assert.equal(P.model('SEC-6-01').cases.length,8);
 const seen=new Set();
 for(let i=0;i<expected.length;i++){
  const s=P.observe('SEC-6-01',i),svg=P.drawing('SEC-6-01',i);
  assert.deepEqual(s.flags,expected[i]);seen.add(s.flags.join(','));
  assert.equal(s.count,expected[i].filter(Boolean).length);
  for(let j=0;j<3;j++)assert.equal(s.rows[j][1],expected[i][j]?'Kayıt var':'Kanıt yok');
  assert.ok(svg.includes(s.count+' / 3'));
  assert.ok(s.why.includes('fiziksel uygunluk değildir'));
 }
 assert.equal(seen.size,8);
 assert.throws(()=>P.observe('SEC-6-01',8),RangeError);
});

test('fictional pump observations cover all independent record combinations',()=>{
 const expected=[[true,false,false],[false,true,false],[false,false,true],[true,true,true],[true,true,false],[true,false,true],[false,true,true],[false,false,false]];
 assert.equal(P.model('SEC-6-02').cases.length,8);
 const seen=new Set();
 for(let i=0;i<8;i++){
  const s=P.observe('SEC-6-02',i);assert.deepEqual(s.flags,expected[i]);seen.add(s.flags.join(','));
  assert.equal(s.count,expected[i].filter(Boolean).length);
  for(let j=0;j<3;j++)assert.equal(s.rows[j][1],expected[i][j]?'Kayıt var':'Kanıt yok');
  assert.ok(P.drawing('SEC-6-02',i).includes(s.count+' / 3'));
  assert.ok(s.why.includes('hesaplanmaz'));
 }
 assert.equal(seen.size,8);assert.throws(()=>P.observe('SEC-6-02',8),RangeError);
});
test('fictional access and evacuation review can both be undocumented',()=>{
 assert.equal(P.model('SEC-7-04').cases.length,4);
 const expected=[[true,false],[false,true],[true,true],[false,false]];
 for(let i=0;i<4;i++){
  const s=P.observe('SEC-7-04',i);assert.deepEqual(s.flags,expected[i]);assert.equal(s.count,expected[i].filter(Boolean).length);
  for(let j=0;j<2;j++)assert.equal(s.rows[j][1],expected[i][j]?'Kayıt var':'Kanıt yok');
  assert.ok(P.drawing('SEC-7-04',i).includes(s.count+' / 2'));
  assert.ok(s.why.includes('gerçek geçiş veya acil çıkış kontrolü üretmez'));
 }
 assert.throws(()=>P.observe('SEC-7-04',4),RangeError);
});

test('project exhibit rejects ambiguous selection and ignores retired controls',()=>{
 const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
 class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.textContent='';this.hidden=false;this.innerHTML='';}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  setAttribute(k,v){this.attrs[k]=v;}
  getAttribute(k){return this.attrs[k];}
 }
 const host=new Element('section'),lessons=new Element('div'),observers=[];
 const document={readyState:'complete',getElementById:id=>id==='lessons'?lessons:id==='sec-project-exhibit'?host:null,createElement:tag=>new Element(tag)};
 const item=(id,active)=>{const b=new Element('button');b.textContent=id+' · Ders';b.setAttribute('aria-pressed',String(active));return b;};
 const source=fs.readFileSync(path.join(__dirname,'..','dist','security-academy-project-exhibit.js'),'utf8');
 vm.runInNewContext(source,{window:{document},MutationObserver:class{constructor(f){this.f=f;}observe(target,options){observers.push({f:this.f,target,options});}}});
 assert.equal(observers.length,1);assert.equal(host.hidden,true);
 const obs=observers[0],flush=()=>obs.f(),a=item('SEC-6-01',true),b=item('SEC-6-02',false);
 assert.equal(obs.target,lessons);assert.equal(obs.options.attributes,true);assert.equal(obs.options.subtree,true);assert.equal(obs.options.attributeFilter.join(','),'aria-pressed');
 lessons.replaceChildren(a,b);flush();assert.equal(host.hidden,false);
 const controls=host.children[2],retired=controls.children[4];retired.onclick();assert.equal(retired.getAttribute('aria-pressed'),'true');
 flush();assert.equal(host.children[2],controls);assert.equal(retired.getAttribute('aria-pressed'),'true');
 b.setAttribute('aria-pressed','true');
 const stale=controls.children[5];stale.onclick();assert.equal(retired.getAttribute('aria-pressed'),'true');assert.equal(stale.getAttribute('aria-pressed'),'false');
 flush();assert.equal(host.hidden,true);assert.equal(host.children.length,0);
 stale.onclick();assert.equal(host.children.length,0);assert.equal(retired.getAttribute('aria-pressed'),'true');assert.equal(stale.getAttribute('aria-pressed'),'false');
 a.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,false);assert.ok(host.children[0].textContent.includes('Pompa'));
 const active=host.children[2];active.children[6].onclick();assert.equal(active.children[6].getAttribute('aria-pressed'),'true');
 b.setAttribute('aria-pressed','false');flush();assert.equal(host.hidden,true);
 a.setAttribute('aria-pressed','true');flush();assert.equal(host.hidden,false);assert.ok(host.children[0].textContent.includes('Sebep'));
 const fresh=host.children[2];assert.equal(fresh.children[0].getAttribute('aria-pressed'),'true');
 retired.onclick();assert.equal(fresh.children[0].getAttribute('aria-pressed'),'true');assert.equal(fresh.children[4].getAttribute('aria-pressed'),'false');
});
