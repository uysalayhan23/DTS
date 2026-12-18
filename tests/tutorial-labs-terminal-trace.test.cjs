'use strict';
function verify(A,W,T){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const make=(m,pairs)=>{for(const [a,b] of pairs)m.connect(a,b);return m;};
 const star=[['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']];
 const delta=[['L1','U1'],['L2','V1'],['L3','W1'],['U1','W2'],['V1','U2'],['W1','V2']];
 for(const [pairs,kind] of [[star,'star'],[delta,'delta']]){
  const m=make(new W.Workbench('motor'),pairs);if(kind==='delta')m.configure({plate:400});
  const before=JSON.stringify(m.export()),a=A.analyze(m.terminals,m.wires);
  check(m.inspect().topology===kind,'actual motor topology');
  check(a.groups.length===(kind==='star'?4:3),'conductor nets');
  check(a.path('U1','U2')===null,'winding excluded');
  check(a.path('L1','U1').wireIds.length===1,'direct supply');
  check(a.groups.every(g=>g.cycles===0),'tree groups');
  if(kind==='star'){check(a.path('U2','W2').terminals.join(',')==='U2,V2,W2','star indirect bridge');m.connect('U2','W2');const b=A.analyze(m.terminals,m.wires),g=b.groupOf('U2');check(g.cycles===1&&g.redundant.length===3,'redundant bridge cycle');m.disconnect(m.wires.at(-1).id);}
  check(JSON.stringify(m.export())===before,'read only');
  check(m.start(),'valid energization');check(A.analyze(m.terminals,m.wires).path('L1','U1')!==null&&m.energized,'read only while powered');m.stop();
  m.disconnect(m.wires[0].id);check(A.analyze(m.terminals,m.wires).path('L1','U1')===null,'disconnect clears path');
 }
 for(const [pairs,kind,volts] of [[['A X1','X2 Y1','Y2 B'],'series-aiding',24],[['A X1','X2 Y2','Y1 B'],'series-opposing',0],[['A X1','A Y1','B X2','B Y2'],'parallel',12]]){
  const m=make(new W.Workbench('transformer'),[['L','P1'],['N','P2'],...pairs.map(x=>x.split(' '))]),a=A.analyze(m.terminals,m.wires);
  check(m.inspect().topology===kind&&m.inspect().outputVolts===volts,'actual secondary topology');
  check(a.path('A','B')===null,'zero volt not same wire net');
  check(a.path('P1','X1')===null,'magnetic coupling not wire');
 }
 const m=make(new T.Workbench(),[...star,['a','u1'],['b','v1'],['c','w1'],['u2','v2'],['v2','w2'],['n','u2']]);
 check(m.inspect().group==='Yyn0','actual threephase group');
 let a=A.analyze(m.terminals,m.wires);check(a.path('n','w2').wireIds.length===3,'neutral indirect path');check(a.path('U1','u1')===null,'isolation preserved');
 m.connect('U1','u1');a=A.analyze(m.terminals,m.wires);check(m.inspect().reason==='isolation'&&a.path('L1','a')!==null,'isolation violation traced');
 const pins=['a','b','c','d'],wires=[{id:'1',a:'a',b:'b'},{id:'2',a:'b',b:'c'},{id:'3',a:'a',b:'c'},{id:'4',a:'c',b:'d'}],g=A.analyze(pins,wires);
 check(g.groups[0].redundant.join(',')==='1,2,3','bridge not redundant');
 check(g.path('a','d').wireIds.join(',')==='3,4','shortest path');
 check(g.path('a','a').wireIds.length===0,'same terminal');
 for(const bad of [[...wires,{id:'5',a:'a',b:'b'}],[...wires,{id:'1',a:'a',b:'d'}],[{id:'1',a:'a',b:'z'}],[{id:'1',a:'a',b:'a'}]]){let threw=false;try{A.analyze(pins,bad)}catch{threw=true}check(threw,'reject malformed graph');}
 return n;
}
if(typeof module!=='undefined'&&module.exports){const p='../dist/tutorial-labs-';console.log('LAB terminal trace assertions: '+verify(require(p+'terminal-trace-model.js'),require(p+'wiring-model.js'),require(p+'threephase-model.js')));}
