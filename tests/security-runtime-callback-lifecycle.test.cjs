'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');
const el=(tag,txt)=>({tag,textContent:txt||'',children:[],dataset:{},attrs:{},value:'',disabled:false,append(...v){this.children.push(...v)},replaceChildren(...v){this.children=v},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this[k]=f},get options(){return this.children}});
const walk=n=>[n,...n.children.flatMap(walk)];
// Execute the exact runtime control creation and import handler with rendering and DOM adapters.
// Unrelated layout/render work is stubbed, not treated as native browser acceptance.
function access(){
 const code=read('security-access.js'),start=code.indexOf("function render(){"),end=code.indexOf("const terminal=",start);
 const nodes=new Map(),n=k=>{if(!nodes.has(k))nodes.set(k,el('div'));return nodes.get(k)};
 let calls=[],p={kind:'door',devices:[{id:'reader',label:'Reader',ports:[{id:'P',role:'test'}]}],wires:[{id:'w1',a:'reader:P',b:'panel:P'}]};
 const model={snapshot:()=>p,remove:id=>calls.push('remove:'+id),disconnect:id=>calls.push('disconnect:'+id)};
 const setup=code.slice(code.indexOf('let model=M.create()'),code.indexOf(';\nconst text='));
 const run=new Function('M','document','el','$','V','act','pick',setup+';'+code.slice(start,end)+'}\nreturn render;');
 const render=run({create:()=>model,available:()=>[]},{activeElement:null},el,n,{art:()=>'',view:()=>({})},fn=>fn(),ep=>calls.push('pick:'+ep));
 return {n,calls,render};
}
test('retired access port, device and wire controls cannot affect redrawn workshop',()=>{
 const {n,calls,render}=access();render();const d=n('devices'),w=n('wires'),oldPort=walk(d).find(x=>x.dataset.endpoint),oldRemove=walk(d).find(x=>x.textContent==='Cihazı kaldır'),oldWire=walk(w).find(x=>x.textContent==='Sök'),oldHighlight=walk(w).find(x=>x.textContent==='Vurgula');render();const fresh=walk(d).find(x=>x.dataset.endpoint);oldPort.onclick();oldRemove.onclick();oldWire.onclick();oldHighlight.onclick();assert.deepEqual(calls,[]);assert.equal(walk(d).find(x=>x.dataset.endpoint),fresh);fresh.onclick();assert.deepEqual(calls,['pick:reader:P']);
});
function intrusion(){
 const code=read('security-intrusion.js'),first=code.indexOf('let model='),last=code.indexOf('function selectPin('),start=code.indexOf("function selectBox("),end=code.indexOf('function drawConfig(',start),imp=code.indexOf("$('open').onchange=async"),stop=code.indexOf(";document.addEventListener('keydown'",imp),drawStart=code.indexOf('function draw(){'),drawEnd=code.indexOf('const focused=',drawStart);
 const nodes=new Map(),n=k=>{if(!nodes.has(k))nodes.set(k,el('div'));return nodes.get(k)},M={training:()=>({id:'initial',status:()=>({mode:'disarmed'})}),load:x=>({id:x.id,status:()=>({mode:'disarmed'})})};
 const create=new Function('M','$','document','window',code.slice(first,last)+code.slice(start,end)+code.slice(drawStart,drawEnd)+'}'+code.slice(imp,stop)+';return {button,selectBox,act,newProject,draw,load:$(\'open\').onchange,id:()=>model.id};');
 return {n,...create(M,n,{createElement:el},{DTSIntrusionLayout:{resetProject(){}}})};
}
test('retired intrusion controls and disabled callbacks cannot change current workshop',()=>{
 const x=intrusion();let n=0;const b=x.button('old',()=>n++),s=x.selectBox({a:'A'},'a',()=>n++,false);x.draw();b.click();s.change();assert.equal(n,0);const fresh=x.button('new',()=>n++);fresh.click();assert.equal(n,1);fresh.disabled=true;fresh.click();assert.equal(n,1);
});
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject}};
test('intrusion asynchronous load discards superseded results, edits and stale failures',async()=>{
 const x=intrusion(),load=d=>x.load({target:{files:[{size:20,text:()=>d.promise}],value:'x'}});
 const a=deferred(),b=deferred(),pa=load(a),pb=load(b);b.resolve('{"id":"new"}');await pb;a.resolve('{"id":"old"}');await pa;assert.equal(x.id(),'new');
 const c=deferred(),pc=load(c);x.newProject(()=>({id:'edited',status:()=>({mode:'disarmed'})}));c.resolve('{"id":"stale"}');await pc;assert.equal(x.id(),'edited');
 const d=deferred(),pd=load(d),e=deferred(),pe=load(e);e.resolve('{"id":"latest"}');await pe;const msg=x.n('message').textContent;d.reject(Error('late'));await pd;assert.equal(x.id(),'latest');assert.equal(x.n('message').textContent,msg);
});
