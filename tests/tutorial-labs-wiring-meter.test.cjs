'use strict';
function verify(W,M){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const near=(a,b)=>Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b));
 const make=(kind,pairs)=>{const m=new W.Workbench(kind);for(const [a,b] of pairs)m.connect(a,b);return m;};
 const star=[['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']];
 const delta=[['L1','U1'],['L2','V1'],['L3','W1'],['U1','W2'],['V1','U2'],['W1','V2']];
 for(const [pairs,topology] of [[star,'star'],[delta,'delta']]){
  const m=make('motor',pairs);if(topology==='delta')m.configure({plate:400});
  check(M.measure(m,'L1','L2').reason==='off','off');
  check(m.start(),'ready');const snapshot=JSON.stringify(m.export());
  for(const red of m.terminals)for(const black of m.terminals){
   const a=M.measure(m,red,black),b=M.measure(m,black,red);
   check(a.ok&&b.ok&&near(a.rms,b.rms),'all motor probe pairs');
   check(near(a.peak,Math.SQRT2*a.rms),'sinusoidal peak');
   check(a.vector.every((v,i)=>near(v,-b.vector[i])),'probe reversal vector');
   check(a.rms===0?a.angleDeg===null:near(Math.abs(a.angleDeg-b.angleDeg),180),'probe reversal angle');
  }
  check(near(M.measure(m,'L1','L2').rms,400),'line voltage');
  for(const p of ['U','V','W'])check(near(M.measure(m,p+'1',p+'2').rms,m.status().windingVolts),'actual winding voltage');
  check(JSON.stringify(m.export())===snapshot&&m.energized,'read only');
  m.stop();check(M.measure(m,'L1','L2').rms===null,'stop clears');
 }
 for(const [links,output] of [[['A X1','X2 Y1','Y2 B'],24],[['A X1','X2 Y2','Y1 B'],0],[['A X1','A Y1','B X2','B Y2'],12]]){
  for(const reversed of [false,true]){
   const m=make('transformer',[...(reversed?[['L','P2'],['N','P1']]:[['L','P1'],['N','P2']]),...links.map(x=>x.split(' '))]);
   check(m.start(),'secondary ready');const a=M.measure(m,'A','B');
   check(near(a.rms,output)&&near(a.vector[0],m.status().outputVolts),'actual output and polarity');
   check(near(M.measure(m,'P1','P2').vector[0],reversed?-230:230),'primary polarity');
   for(const p of ['X','Y'])check(near(M.measure(m,p+'1',p+'2').vector[0],reversed?-12:12),'secondary winding polarity');
   check(M.measure(m,'L','A').reason==='isolated','isolated reference');
   if(!output)check(a.rms===0&&a.angleDeg===null&&!a.sameNet,'series opposing zero without shared net');
   for(const [red,black] of [['A','X1'],['L','L']])check(M.measure(m,red,black).sameNet,'direct same net');
  }
 }
 const bad=make('motor',delta);check(!bad.start()&&M.measure(bad,'L1','L2').reason==='invalid-circuit','overvoltage gate');
 check(M.measure(bad,'bad','L2').reason==='probe','unknown terminal');
 const short=make('transformer',[['L','P1'],['N','P2'],['A','X1'],['A','Y2'],['B','X2'],['B','Y1']]);
 check(!short.start()&&M.measure(short,'A','B').reason==='invalid-circuit','opposed parallel gate');
 return n;
}
if(typeof module!=='undefined'&&module.exports){const p='../dist/tutorial-labs-';console.log('LAB wiring meter assertions: '+verify(require(p+'wiring-model.js'),require(p+'wiring-meter-model.js')));}
