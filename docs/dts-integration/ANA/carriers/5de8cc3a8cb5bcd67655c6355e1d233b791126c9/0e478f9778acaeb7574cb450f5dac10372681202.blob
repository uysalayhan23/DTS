'use strict';
// Run against the real published candidate's embedded solver, not an older dist model.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dist/lab-k4/index.html'),'utf8');
const i=html.indexOf('const pages={'),j=html.indexOf(';const nav=',i);
const pages=JSON.parse(html.slice(i+12,j)),w={};
for(const m of [...pages.motor.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0,5))Function('window','module',m[1])(w,undefined);
const C=w.DTSLabVisual15Comparison,M=w.DTSDynamicMotor;
const guide=name=>Function(fs.readFileSync(path.join(__dirname,'../qa/k4-cycles-release/quality-candidate',name+'.js'),'utf8')+';return '+({'energy-flow':'k4EnergyFlow','phasor-guide':'k4PhasorGuide','waveform-guide':'k4WaveformGuide'})[name]+'();')();
const E=guide('energy-flow'),P=guide('phasor-guide'),W=guide('waveform-guide');
let n=0;const check=(v,m)=>{if(!v)throw Error(m);n++;},near=(a,b)=>Math.abs(a-b)<1e-7*Math.max(1,Math.abs(b));
for(const f of [25,50,60])for(const load of [0,10,15])for(const {trial:q} of C.motorPair({...M.defaults,frequency:f},load,10)){
 check(E.calculate('motor',q)?.balanced,'motor energy');
 for(const k of ['supply','R1','X1','node','R2','X2','statorI','rotorI','coreI','magnetizingI','excitationI']){
  const a=k.endsWith('I')?C.motorCurrentProbe(q,k):C.motorVoltageProbe(q,k);
  if(a.magnitude===null){check(W.series(a.magnitude,a.angle)===null,'unavailable');continue;}
  const v=P.vector(a.magnitude,a.angle),p=W.series(a.magnitude,a.angle);
  check(v&&p?.length===129,'probe');check(near(p[0],Math.SQRT2*v.x)&&near(p[128],p[0]),'phasor waveform');
 }
}
const a={volts:400,clock:0,kva:100,r:1,x:4},b={...a,kva:200};
for(const kind of ['lag','lead'])for(const pct of [0,1,25,50,100]){
 const q=C.transformerPair(a,b,{kva:100,pf:.8,kind},pct).trial;
 check(E.calculate('trafo',q)?.balanced,'trafo energy');check(P.parallel(q)?.balanced,'phasor KCL');check(W.parallel(q)?.balanced,'wave KCL');
}
check(W.series(1e-9,null).every(x=>x===0),'floor');check(W.series(1.01e-9,null)===null,'invalid larger');check(W.series(1e-10,0)[0]>0,'valid tiny phase');
check(html.includes(fs.readFileSync(path.join(__dirname,'../qa/k4-cycles-release/quality-candidate/waveform-guide.js'),'utf8').trim()),'runtime source equals guide');
console.log('K4 embedded actual solver assertions: '+n);
