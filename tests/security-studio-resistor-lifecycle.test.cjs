'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');
const el=(tag,t)=>({tag,textContent:t||'',children:[],attrs:{},dataset:{},style:{},disabled:false,open:false,hidden:false,value:'',append(...v){this.children.push(...v)},replaceChildren(...v){this.children=v},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this[k]=f},querySelector(t){return walk(this).find(n=>n.tag===t)},getContext(){return {putImageData(){}}}});
const walk=n=>[n,...n.children.flatMap(walk)];
function studio(){
 const code=read('security-studio.js'),first=code.indexOf('let artSerial='),last=code.indexOf('function art('),render=code.indexOf('function render(){'),renderEnd=code.indexOf('const s=running?',render),select=code.indexOf('function selectBox('),selectEnd=code.indexOf('function properties(){',select),pointer=code.indexOf('sheet.onpointermove='),pointerEnd=code.indexOf("sheet.onpointerdown=",pointer),imp=code.indexOf('function resetProject(next)'),stop=code.indexOf('function guardPersistent(',imp);
 const nodes=new Map(),by=k=>{if(!nodes.has(k))nodes.set(k,el('div'));return nodes.get(k)},m={create:()=>({id:'initial',devices:[{id:'D1',type:'detector',x:0,y:0}],cables:[]}),load:raw=>({id:JSON.parse(raw).id,devices:[],cables:[]}),move:(p,id,x,y)=>{p.devices[0].x=x;p.devices[0].y=y},mount:()=>{}};
 const factory=new Function('m','d','by','sheet','root','NS',code.slice(first,last)+code.slice(render,renderEnd)+'}'+code.slice(select,selectEnd)+'let moduleTask=null,atlasId="",lastTeachingState={},experimentProject=null,experimentKind=null,fireId="",fireLastSelected=null;function point(e){return {x:e.clientX,y:e.clientY}}function syncMode(){}'+code.slice(pointer,pointerEnd)+code.slice(imp,stop)+";return {button,selectBox,render,load:by('open').onchange,project:()=>p,start:(pointer)=>{drag={project:p,pointer,id:'D1',x:0,y:0}},drag:()=>drag};");
 return {by,...factory(m,{createElement:el},by,by('sheet'),{},'svg')};
}
test('studio retired property controls fail closed while persistent palette remains live',()=>{
 const x=studio();let count=0;const b=x.button('old',()=>count++),s=x.selectBox([['a','A']],'a',()=>count++),palette=x.button('palette',()=>count++,true);x.render();b.onclick();s.onchange();assert.equal(count,0);palette.onclick();assert.equal(count,1);const fresh=x.button('fresh',()=>count++);fresh.disabled=true;fresh.onclick();assert.equal(count,1);
});
test('studio pointer ownership blocks unrelated move and cancellation',()=>{
 const x=studio(),sheet=x.by('sheet');x.start(7);sheet.onpointermove({pointerId:8,clientX:20,clientY:30});assert.equal(x.project().devices[0].x,0);sheet.onpointercancel({pointerId:8});assert.ok(x.drag());sheet.onpointermove({pointerId:7,clientX:12,clientY:15});assert.equal(x.project().devices[0].x,12);sheet.onlostpointercapture({pointerId:7});assert.equal(x.drag(),null);
});
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject}};
test('studio superseded import and local interaction preserve latest project',async()=>{
 const x=studio(),input=x.by('open'),load=d=>{input.files=[{size:10,text:()=>d.promise}];input.value='x';return x.load({target:input})};
 const a=deferred(),b=deferred(),pa=load(a),pb=load(b);b.resolve('{"id":"new"}');await pb;a.resolve('{"id":"old"}');await pa;assert.equal(x.project().id,'new');
 const c=deferred(),pc=load(c);x.render();c.resolve('{"id":"stale"}');await pc;assert.equal(x.project().id,'new');const d=deferred(),pd=load(d),e=deferred(),pe=load(e);e.resolve('{"id":"latest"}');await pe;const msg=x.by('hint').textContent;d.reject(Error('late'));await pd;assert.equal(x.project().id,'latest');assert.equal(x.by('hint').textContent,msg);
});
test('resistor retired frames and hidden controls cannot mutate reopened inspection',()=>{
 const code=read('security-resistor-inspection.js'),start=code.indexOf('const states=new WeakMap();'),end=code.indexOf('const api=Object.freeze',start),area=el('div'),queue=[],cancelled=[],calls=[];
 const root={requestAnimationFrame:f=>{queue.push(f);return queue.length-1},cancelAnimationFrame:i=>cancelled.push(i)};
 const layers=[{id:1,name:'Layer',role:'Role',tech:[1,2,3]}],profiles={axial:{title:'A'},transverse:{title:'T'}};
 const mount=new Function('root','layers','profiles','raster','ImageData',code.slice(start,end)+'return mount;')(root,layers,profiles,o=>{calls.push(o);return {visible:[1],rgba:[],boundaries:0,ids:[]}},function(){});
 const doc={getElementById:()=>area,createElement:el},res=id=>({type:'resistor',id}),visual={detail:'test'};
 mount(doc,res('r1'),visual);const details=walk(area).find(n=>n.tag==='details'),profile=walk(area).find(n=>n.id==='sec-r-profile'),info=walk(area).find(n=>n.id==='sec-r-info');
 details.open=true;details.toggle();profile.value='transverse';profile.change();assert.equal(queue.length,1);
 mount(doc,{type:'door',id:'d1'},visual);const prior=info.textContent;profile.value='axial';profile.change();assert.equal(info.textContent,prior);
 mount(doc,res('r2'),visual);details.open=true;details.toggle();queue[0]();assert.equal(calls.length,0);queue.at(-1)();assert.equal(calls.length,1);assert.ok(cancelled.length>0);const queued=queue.length;mount(doc,res('r2'),{detail:'updated live observation'});assert.equal(queue.length,queued);assert.equal(walk(area).find(n=>n.id==='sec-r-live').textContent,'Canlı sanal motor · r2 · updated live observation');
});
