'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../dist/security-academy.html'),'utf8'),code=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
function harness(source=code){
 const make=()=>({children:[],attrs:{},dataset:{},textContent:'',value:'',files:[],append(...v){this.children.push(...v)},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,f){this[k]=f}});
 const downloads=[],revoked=[],timers=[],objects=new Map(),body=make();let failDownload=false,urlCounter=0;
 const URL={createObjectURL(blob){const url='blob:mock-'+(++urlCounter);objects.set(url,blob);return url;},revokeObjectURL(url){revoked.push(url);objects.delete(url);}};
 class Blob{constructor(parts,options){this.parts=parts;this.type=options.type;}}
 const nodes=new Map(),doc={readyState:'complete',body,createElement(tag){const e=make();if(tag==='a'){e.click=()=>{if(failDownload)throw Error('download blocked');downloads.push({filename:e.download,blob:objects.get(e.href)});};e.remove=()=>{body.children=body.children.filter(x=>x!==e);};}return e;},getElementById(id){if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)}},n=id=>doc.getElementById(id);
 const counts=[5,7,7,15,6,4,5];let t=0,l=0,observe;
 function render(){
  n('tracks').children=counts.map((_,i)=>Object.assign(make(),{textContent:(i+1)+'. Unit',attrs:{'aria-pressed':String(i===t)},click(){t=i;l=0;render();}}));
  n('lessons').children=Array.from({length:counts[t]},(_,i)=>Object.assign(make(),{textContent:'SEC-'+(t+1)+'-'+String(i+1).padStart(2,'0')+' · Lesson',attrs:{'aria-pressed':String(i===l)},click(){l=i;render();}}));
 }
 render();vm.runInNewContext(source,{document:doc,URL,Blob,setTimeout:(f,ms)=>{timers.push({f,ms});},MutationObserver:class{constructor(f){observe=f}observe(){}}});
 const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {resolve,reject,promise};};
 const file=()=>{const task=deferred();n('academy-file').files=[{size:128,text:()=>task.promise}];n('academy-file').value='chosen';const done=n('academy-file').change();return {...task,done};};
 const payload=(studied,last)=>JSON.stringify({format:'DTS-SEC-study-v1',studied,last});
 return {n,file,payload,downloads,revoked,timers,objects,body,failDownload:()=>{failDownload=true;},flush:()=>observe(),count:()=>n('academy-count').textContent,status:()=>n('academy-save-status').textContent,lesson:()=>n('lessons').children[l].textContent.split(' · ')[0]};
}
test('most recently selected progress file wins even if an older read finishes last',async()=>{
 const h=harness(),a=h.file(),b=h.file();
 assert.equal(h.n('academy-file').value,'');
 b.resolve(h.payload(['SEC-2-01','SEC-2-02'],'SEC-2-02'));await b.done;h.flush();
 assert.ok(h.count().startsWith('2 / 49'));assert.equal(h.lesson(),'SEC-2-02');
 a.resolve(h.payload(['SEC-1-01'],'SEC-1-01'));await a.done;h.flush();
 assert.ok(h.count().startsWith('2 / 49'));assert.equal(h.lesson(),'SEC-2-02');
 assert.equal(h.status(),'İlerleme dosyası açıldı.');
});
test('stale read failures cannot overwrite newer status, and invalid latest file preserves progress',async()=>{
 const h=harness(),a=h.file(),b=h.file();
 b.resolve(h.payload(['SEC-1-01'],'SEC-1-01'));await b.done;
 a.reject(Error('old read'));await a.done;assert.equal(h.status(),'İlerleme dosyası açıldı.');
 const c=h.file();c.resolve('{broken');await c.done;assert.ok(h.status().startsWith('Dosya açılmadı:'));assert.ok(h.count().startsWith('1 / 49'));
});
test('manual progress edit after read starts is not overwritten by that read',async()=>{
 const h=harness(),a=h.file();h.n('academy-mark').click();assert.ok(h.count().startsWith('1 / 49'));
 a.resolve(h.payload(['SEC-2-01','SEC-2-02'],'SEC-2-02'));await a.done;
 assert.ok(h.count().startsWith('1 / 49'));assert.equal(h.lesson(),'SEC-1-01');assert.ok(h.status().startsWith('İlerleme değişti.'));
 const b=h.file();b.resolve(h.payload(['SEC-2-01','SEC-2-02'],'SEC-2-02'));await b.done;
 assert.ok(h.count().startsWith('2 / 49'));assert.equal(h.lesson(),'SEC-2-02');
});

test('manual navigation cancels a pending read but permits a later explicit import',async()=>{
 const h=harness(),a=h.file();h.n('lessons').children[1].click();h.flush();
 assert.equal(h.lesson(),'SEC-1-02');assert.ok(h.status().includes('iptal edildi'));
 a.resolve(h.payload(['SEC-2-01'],'SEC-2-01'));await a.done;h.flush();
 assert.equal(h.lesson(),'SEC-1-02');assert.ok(h.count().startsWith('0 / 49'));
 const b=h.file();b.resolve(h.payload(['SEC-2-01'],'SEC-2-01'));await b.done;h.flush();
 assert.equal(h.lesson(),'SEC-2-01');assert.ok(h.count().startsWith('1 / 49'));assert.equal(h.status(),'İlerleme dosyası açıldı.');
});
test('unchanged lesson synchronization preserves active learning tab',()=>{
 const h=harness();h.n('academy-tabs').children[2].click();
 assert.equal(h.n('academy-practice').hidden,false);h.flush();
 assert.equal(h.n('academy-practice').hidden,false);
 h.n('lessons').children[1].click();h.flush();
 assert.equal(h.n('academy-learn').hidden,false);assert.equal(h.n('academy-practice').hidden,true);
});
test('invalid mapping during pending read prevents stale import even after recovery',async()=>{
 const h=harness(),a=h.file();const b=h.n('lessons').children[0],saved=b.textContent;
 b.textContent='BROKEN';h.flush();assert.equal(h.n('academy-import').disabled,true);
 b.textContent=saved;h.flush();a.resolve(h.payload(['SEC-2-01'],'SEC-2-01'));await a.done;
 assert.equal(h.lesson(),'SEC-1-01');assert.ok(h.count().startsWith('0 / 49'));
});

test('export captures current validated lesson before observer delivery and round trips the progress JSON',async()=>{
 const h=harness();h.n('academy-mark').click();
 h.n('tracks').children[1].click();h.n('lessons').children[1].click();
 h.n('academy-export').click();
 assert.equal(h.downloads.length,1);const item=h.downloads[0];
 assert.equal(item.filename,'SEC-akademi-ilerleme.json');assert.equal(item.blob.type,'application/json');
 const raw=JSON.parse(item.blob.parts.join(''));
 assert.equal(raw.format,'DTS-SEC-study-v1');assert.equal(raw.studied.join(','),'SEC-1-01');assert.equal(raw.last,'SEC-2-02');
 assert.equal(h.body.children.length,0);assert.equal(h.timers.length,1);assert.equal(h.timers[0].ms,60000);
 h.timers[0].f();assert.equal(h.objects.size,0);
 const fresh=harness(),f=fresh.file();f.resolve(JSON.stringify(raw));await f.done;fresh.flush();
 assert.equal(fresh.lesson(),'SEC-2-02');assert.ok(fresh.count().startsWith('1 / 49'));
 fresh.n('tracks').children[0].click();fresh.flush();assert.equal(fresh.n('lessons').children[0].dataset.studied,'true');
});
test('download failure removes temporary anchor and releases object URL',()=>{
 const h=harness();h.failDownload();h.n('academy-export').click();
 assert.equal(h.downloads.length,0);assert.equal(h.body.children.length,0);
 assert.equal(h.objects.size,0);assert.equal(h.revoked.length,1);
 assert.equal(h.timers.length,0);assert.equal(h.status(),'download blocked');
});
test('invalid curriculum blocks export before creating an object URL',()=>{
 const h=harness();h.n('lessons').children[0].textContent='BROKEN';h.n('academy-export').click();
 assert.equal(h.downloads.length,0);assert.equal(h.objects.size,0);assert.equal(h.body.children.length,0);assert.ok(h.status().includes('eşleşmiyor'));
});
test('importing a different lesson resets the learning tab while same-lesson import preserves it',async()=>{
 const h=harness();h.n('academy-tabs').children[2].click();
 const a=h.file();a.resolve(h.payload([],'SEC-1-01'));await a.done;h.flush();
 assert.equal(h.n('academy-practice').hidden,false);
 const b=h.file();b.resolve(h.payload([],'SEC-2-01'));await b.done;h.flush();
 assert.equal(h.lesson(),'SEC-2-01');assert.equal(h.n('academy-learn').hidden,false);assert.equal(h.n('academy-practice').hidden,true);
});

test('unit progress and next unstudied navigation stay consistent after mark, import and wrap',async()=>{
 const h=harness(),button=h.n('academy-next-unstudied'),unit=h.n('academy-unit-progress');
 assert.equal(unit.textContent,'Bu ünite: 0 / 5 · Kalan: 5');assert.equal(button.disabled,false);
 h.n('academy-mark').click();assert.equal(unit.textContent,'Bu ünite: 1 / 5 · Kalan: 4');
 button.click();h.flush();assert.equal(h.lesson(),'SEC-1-02');
 const all=[5,7,7,15,6,4,5].flatMap((n,t)=>Array.from({length:n},(_,i)=>'SEC-'+(t+1)+'-'+String(i+1).padStart(2,'0')));
 const f=h.file();f.resolve(h.payload(all.filter(x=>x!=='SEC-1-03'),'SEC-7-05'));await f.done;h.flush();
 assert.equal(unit.textContent,'Bu ünite: 5 / 5 · Kalan: 0');button.click();h.flush();assert.equal(h.lesson(),'SEC-1-03');
 assert.equal(unit.textContent,'Bu ünite: 4 / 5 · Kalan: 1');
 h.n('academy-mark').click();assert.equal(button.disabled,true);assert.equal(unit.textContent,'Bu ünite: 5 / 5 · Kalan: 0');
 h.n('academy-mark').click();assert.equal(button.disabled,false);button.click();h.flush();assert.equal(h.lesson(),'SEC-1-03');
 h.n('lessons').children[0].textContent='BROKEN';h.flush();assert.equal(button.disabled,true);assert.equal(unit.textContent,'Ünite ilerlemesi doğrulanamıyor.');
});
