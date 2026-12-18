const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-noise-model.js');
const suite=function suite(M,check){
 const near=(a,b,t=1e-8)=>Math.abs(a-b)<=t;
 let cases=0,recurrence=0,statsChecks=0,stepChecks=0;
 for(const seed of [1,42,98765])for(const sigma of [0,1,5])for(const interference of [0,2])for(const sampleHz of [10,40,100])for(const window of [1,5,20,100])for(const alpha of [.01,.1,.5,1]){
  const r=M.solve({seed,sigma,interference,sampleHz,window,alpha});
  let previous=40;
  for(const q of r.rows){
   const lo=Math.max(0,q.k-window+1),v=r.rows.slice(lo,q.k+1);
   const expected=(v.reduce((s,x)=>s+x.raw,0)+(window-v.length)*40)/window;
   check(near(q.ma,expected),'independent direct window');
   const e=(1-alpha)*previous+alpha*q.raw;check(near(q.ema,e),'independent weighted recurrence');previous=e;recurrence++;
   check(near(q.raw,q.truth+q.randomNoise+q.periodic),'noise composition');
  }
  const k90ma=Math.ceil(.9*window-1e-10)-1;
  const k90ema=alpha===1?0:Math.ceil(Math.log(.1)/Math.log(1-alpha)-1e-10)-1;
  for(const [key,k] of [['ma90',k90ma],['ema90',k90ema]]){const exp=k<6*sampleHz?k/sampleHz:null;check(exp===null?r[key]===null:near(r[key],exp),'analytic clean step crossing');stepChecks++}
  const plateau=r.rows.slice(Math.min(r.rows.length,r.plateauStart));
  check(plateau.length===r.plateauCount,'plateau count');
  for(const key of ['raw','ma','ema']){
   const s=r[key];
   if(!plateau.length){check(s===null,'unavailable settled window');continue}
   const errors=plateau.map(q=>q[key]-q.truth),b=errors.reduce((a,x)=>a+x,0)/errors.length,energy=errors.reduce((a,x)=>a+x*x,0)/errors.length;
   check(near(s.bias,b)&&near(s.rms*s.rms,energy)&&near(s.sd*s.sd,energy-b*b),'statistical decomposition');
   check(s.rms===0?s.snr===null:near(s.snr,20*Math.log10((40+r.params.step)/s.rms)),'SNR definition');statsChecks++;
  }
  if(window===1)check(r.rows.every(q=>near(q.raw,q.ma)),'identity MA');
  if(alpha===1)check(r.rows.every(q=>near(q.raw,q.ema)),'identity EMA');
  cases++;
 }
 const a=M.solve({seed:7}),b=M.solve({seed:7}),c=M.solve({seed:8});
 check(a.rows.every((q,i)=>q.raw===b.rows[i].raw),'repeatable seed');
 check(a.rows.some((q,i)=>q.raw!==c.rows[i].raw),'different seed');
 check(M.solve({sigma:0,interference:0,window:1,alpha:1}).raw.rms===0,'zero error');
 for(const p of [{seed:0},{window:0},{alpha:0},{sampleHz:9},{sigma:-1},{window:1.5}]){let ok=false;try{M.solve(p)}catch(e){ok=e instanceof RangeError}check(ok,'invalid input')}
 return {cases,recurrence,statsChecks,stepChecks};
};
test('noise filters vs direct window, recurrence and analytic step',()=>{const r=suite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,864);assert.equal(r.recurrence,432000);});
