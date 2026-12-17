const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-hysteresis-model.js');
const suite=function suite(M,check){
const run=p=>M.simulate(p),p=M.defaults;
let a=run({...p,distance:4,amplitude:0,on:4,hysteresis:0,filter:0});check(a.summary.physicalRises===0,'equality retains initial low');
a=run({...p,distance:3,amplitude:0,filter:0});check(a.rows[0].sensor&&a.rows[0].di&&a.summary.physicalRises===1,'static target turns on once');
a=run({...p,distance:9,amplitude:0});check(a.summary.physicalRises===0,'target outside off threshold');
a=run({...p,distance:5,amplitude:2,on:4,hysteresis:5,filter:0});check(a.summary.physicalRises===1&&a.summary.physicalFalls===0,'wide hysteresis suppresses repeated edges');
a=run({...p,distance:5,amplitude:2,on:4,hysteresis:0,filter:0});check(a.summary.physicalRises>1,'zero hysteresis oscillation');
a=run({...p,distance:0,amplitude:10});check(a.rows.every(r=>r.x>=0),'physical distance clamped');
for(const patch of [{phase:10},{scan:0},{period:3},{amplitude:-1},{filter:21},{distance:1.5}]){let rejected=false;try{run({...p,...patch})}catch(e){rejected=e instanceof RangeError}check(rejected,'invalid input');}
let cases=0,steps=0,samples=0;
// Independent reference: reconstruct states using latest strict threshold crossing,
// then derive delayed output from runs of constant sensor state and sample it.
for(let d=2;d<=8;d++)for(let A=0;A<=4;A++)for(let V=8;V<=24;V+=8)for(let S=3;S<=5;S++)for(let H=0;H<=4;H+=2)for(let F=0;F<=6;F+=3)for(let T=3;T<=9;T+=3)for(let P=0;P<T;P++){
 const r=run({distance:d,amplitude:A,period:V,on:S,hysteresis:H,filter:F,scan:T,phase:P});
 let lastOn=-1,lastOff=-1,previousSensor=false,previousDI=false,lastSample=false,held=false,rs=0,fs=0,rd=0,rp=0;
 let segmentStart=0;
 for(let t=0;t<=r.horizon;t++){
  const x=Math.max(0,d+A*Math.sin(2*Math.PI*t/V));
  if(x<S)lastOn=t;
  if(x>S+H)lastOff=t;
  const sensor=lastOn>lastOff;
  if(sensor!==previousSensor){segmentStart=t;if(sensor)rs++;else fs++;}
  let di=previousDI;
  if(t-segmentStart>=F)di=sensor;
  if(di&&!previousDI)rd++;
  const sampled=t>=P&&(t-P)%T===0;
  if(sampled){held=di;if(held&&!lastSample)rp++;lastSample=held;samples++;}
  const z=r.rows[t];
  check(z.x===x&&z.sensor===sensor&&z.di===di&&z.sampled===sampled&&z.plc===held,'state equivalence');
  check(z.physicalRises===rs&&z.physicalFalls===fs&&z.diRises===rd&&z.plcRises===rp,'count equivalence');
  previousSensor=sensor;previousDI=di;steps++;
 }
 check(r.summary.physicalRises===rs&&r.summary.physicalFalls===fs&&r.summary.diRises===rd&&r.summary.plcRises===rp,'final summary');
 check(rp<=rd&&rd<=rs,'no fabricated rising edges');
 cases++;
}
return {cases,steps,samples};
};
test('distance hysteresis and persistence filter vs independent reference',()=>{const r=suite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,51030);assert.equal(r.steps,3316950);assert.equal(r.samples,552825);});
