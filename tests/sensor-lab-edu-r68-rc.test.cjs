const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-rc-model.js');
const suite=function suite(M,check){
 const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t;
 let cases=0,responseChecks=0,aliasChecks=0,sampleChecks=0,settlingChecks=0;
 for(const signalHz of [1,2,5,10,20])for(const noiseHz of [20,30,50,60,100,150])for(const cutoff of [1,2,5,10,20,50,100,200])for(const sampleHz of [5,10,20,40,50,60,100,250])for(const phase of [0,45,90,180,270,360]){
  const r=M.solve({signalHz,noiseHz,cutoff,sampleHz,phase});
  for(const [f,q] of [[signalHz,r.signal],[noiseHz,r.noise]]){
   const x=2*Math.PI*f*r.tau, re=1/(1+x*x), im=-x/(1+x*x);
   check(near(q.gain,Math.sqrt(re*re+im*im))&&near(q.lag,Math.atan2(im,re)),'complex RC reference');
   check(near(q.delay,-q.lag/(2*Math.PI*f)),'phase delay');responseChecks++;
   const folded=f-sampleHz*Math.floor(f/sampleHz+.5);
   check(near(Math.abs(folded),f===signalHz?r.aliasedSignal:r.aliasedNoise),'folded frequency');
   for(let k=0;k<8;k++){check(near(Math.sin(2*Math.PI*f*k/sampleHz+phase*Math.PI/180),Math.sin(2*Math.PI*folded*k/sampleHz+phase*Math.PI/180)),'sample alias identity');aliasChecks++;}
  }
  check(near(1-Math.exp(-r.settling95/r.tau),.95),'step settling');settlingChecks++;
  const phaseRad=phase*Math.PI/180;
  for(const z of r.samples){
   const t=z.t, f1=2*Math.PI*signalHz*t,f2=2*Math.PI*noiseHz*t+phaseRad,x1=signalHz/cutoff,x2=noiseHz/cutoff;
   const independent=2.5+(Math.sin(f1)-x1*Math.cos(f1))/(1+x1*x1)+.8*(Math.sin(f2)-x2*Math.cos(f2))/(1+x2*x2);
   check(near(z.filtered,independent)&&near(z.raw,2.5+Math.sin(f1)+.8*Math.sin(f2)),'waveform reference');
   check(near(t,z.index/sampleHz),'sample timing');sampleChecks++;
  }
  check(r.samples.length===Math.floor(.5*sampleHz)+1,'sample count');cases++;
 }
 for(const p of [{cutoff:0},{sampleHz:0},{noiseHz:151},{signalAmp:-1},{phase:361},{bias:NaN}]){let ok=false;try{M.solve(p)}catch(e){ok=e instanceof RangeError}check(ok,'invalid input');}
 check(near(M.solve({cutoff:50,noiseHz:50}).noise.gain,1/Math.sqrt(2)),'cutoff -3dB');
 check(M.solve({noiseHz:50,sampleHz:40}).aliasedNoise===10,'50 to 10 Hz');
 check(M.solve({noiseHz:50,sampleHz:50}).aliasedNoise===0,'50 to DC');
 return {cases,responseChecks,aliasChecks,sampleChecks,settlingChecks};
};
test('RC response and alias identity against complex reference',()=>{const r=suite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,11520);assert.equal(r.sampleChecks,396000);});
