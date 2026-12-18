'use strict';
function verify(C,D,T){
 let n=0;function check(v,msg){if(!v)throw Error(msg);n++;}
 const cmp=C.compare,near=(a,b)=>Math.abs(a-b)<1e-7*Math.max(1,Math.abs(b));
 for(const [r,x,d,p] of [[400,320,-80,-20],[4,8,4,100],[10,15,5,50],[10,0,-10,-100],[-10,-5,5,50]]){
  const c=cmp(r,x);check(c.state==='different'&&near(c.delta,d)&&near(c.relative,p),'linear delta and relative percent');
 }
 check(cmp(0,10).relative===null&&cmp(0,10).delta===10,'zero reference no division');
 check(cmp(0,0).state==='same','measured zero exists');
 check(cmp(400,null).state==='missing'&&cmp(400,undefined).state==='missing','missing is not zero');
 check(cmp(null,10).state==='no-reference','missing reference');
 for(const v of [NaN,Infinity,'320',true])check(cmp(400,v).state==='invalid','invalid numeric');
 check(cmp(-Number.MAX_VALUE,Number.MAX_VALUE).state==='invalid','overflow');
 for(const [r,x,d] of [[179,-179,2],[-179,179,-2],[0,-180,180],[0,360,0],[30,-150,180]]){
  const c=cmp(r,x,'angle');check(c.delta===d&&c.relative===null,'circular angle');
 }
 check(C.describe(cmp(0,-180,'angle'),'°').includes('yön tekil değil'),'half-cycle ambiguity');
 check(cmp(0,361,'angle').state==='invalid','angle range');
 check(near(cmp(.03,.08,'fraction').delta,5)&&cmp(.03,.08,'fraction').relative===null,'THD percentage points');
 check(C.describe(cmp(.03,.08,'fraction'),'%').includes('yüzde puan'),'THD label');
 check(cmp(.2,-.1,'fraction').state==='invalid','invalid THD');
 check(cmp(false,true,'category').state==='different'&&cmp(false,false,'category').state==='same','boolean evidence');
 check(cmp('Yy0','Yy6','category').state==='different','vector group');
 check(cmp('Yy0',0,'category').state==='invalid','category type');
 const cell={children:[],ownerDocument:{createElement:()=>({style:{},dataset:{}})},append(v){this.children.push(v);}};
 C.append(cell,400,320,'V');check(cell.children[0].textContent.includes('80 V')&&cell.children[0].dataset.state==='different','cell contains actual difference');
 C.append(cell,400,null,'V');check(cell.children[1].dataset.state==='missing','cell missing status');
 for(const id of D.ids){
  let s=D.create(id);s=D.measure(s,'resistance');s=D.measure(D.energize(s),'voltage');s=D.measure(D.run(s),'running');
  const r=D.reference(),e=s.evidence,all={...e.running,resistance:e.resistance.value,voltage:e.voltage.value};
  for(const k of ['resistance','voltage','rpm','current','power','load']){
   const c=cmp(r[k],all[k]);check(c.state==='same'||near(c.delta,all[k]-r[k]),'real motor solver delta');
  }
  const primary={undervoltage:'voltage',overload:'load',resistance:'resistance'}[id];
  check(primary?cmp(r[primary],all[primary]).state==='different':['resistance','voltage','rpm','current','power','load'].every(k=>cmp(r[k],all[k]).state==='same'),'model evidence distinguishes primary change');
 }
 for(const {id,family} of T.cases){
  const s=new T.Session(id),r=s.reference();const i=s.inspect();const allowed=s.start(),m=s.measure();
  const observed={...i,...m},ref={...r.inspect,...r.measure};
  for(const k of Object.keys(ref)){
   if(k==='wave'||k==='units'||k==='wires'||k==='reason'||k==='periodMs')continue;
   const kind=k==='phase'||k==='phaseDifference'?'angle':k==='thd'?'fraction':typeof ref[k]==='boolean'||typeof ref[k]==='string'?'category':'linear';
   const c=cmp(ref[k],observed[k],kind);check(['same','different','missing','no-reference'].includes(c.state),'real transformer evidence valid');
  }
  if(!allowed)check(cmp(ref[family==='wiring'?'primary':'bus'],m[family==='wiring'?'primary':'bus']).state==='missing','interlock not zero');
  s.grade(id);s.stop();s.repair();s.inspect();s.start();const fixed=s.measure();
  for(const k of Object.keys(r.measure)){
   if(!Number.isFinite(r.measure[k]))continue;
   const c=cmp(r.measure[k],fixed[k],k==='phase'?'angle':k==='thd'?'fraction':'linear');
   check(c.state==='same','postrepair matches reference');
  }
 }
 return n;
}
if(typeof module!=='undefined'&&module.exports){
 const p='../dist/tutorial-labs-';
 console.log('LAB evidence comparison assertions: '+verify(require(p+'evidence-comparison.js'),require(p+'diagnostics-model.js'),require(p+'transformer-diagnostics-model.js')));
}
