const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-capture-model.js');
const suite=function suite(M,check){
 const p=M.defaults,run=x=>M.evaluate(x),a=run(p);
 check(a.summary.counter===6,'all qualified edges counted');
 check(a.summary.latchReads+a.summary.coalesced===6,'latch accounting');
 check(run({...p,filter:p.duration}).summary.qualified===0,'equal filter rejects');
 check(run({...p,filter:30}).summary.counter===0,'rejected input is not counted');
 const merged=run({...p,duration:2,gap:1,count:8,filter:0,hold:30,period:10,jitter:0});
 check(merged.stretch.length===1&&merged.summary.stretchRises===1,'merged pulses are not separate counts');
 check(merged.summary.coalesced>0,'latch coalesces');
 const tie=run({...p,count:1,duration:3,filter:0,phase:0,period:10,jitter:0});
 check(tie.samples.find(x=>x.time===20).pendingIds[0]===1,'edge before read on tie');
 const end=run({...p,count:1,duration:3,filter:0,phase:3,period:10,jitter:0});
 check(!end.samples.find(x=>x.time===23).raw,'falling edge excluded');
 let invalid=0;for(const x of [{gap:0},{count:0},{jitter:5},{phase:10},{hold:0},{duration:1.5}]){let rejected=false;try{run({...p,...x})}catch(e){rejected=e instanceof RangeError}check(rejected,'invalid input');invalid++;}
 // Independent tick simulation, not using model intervals or model event processing.
 let cases=0,ticks=0,reads=0;
 for(let D=1;D<=8;D++)for(let G=1;G<=5;G++)for(let F=0;F<=5;F++)for(let H=1;H<=13;H+=4)for(let T=3;T<=9;T+=3)for(let J=0;J<=Math.min(2,Math.floor((T-1)/2));J++)for(let P=0;P<T;P++){
  const q={duration:D,gap:G,count:5,filter:F,hold:H,period:T,jitter:J,phase:P},r=run(q),map=new Map(r.samples.map(x=>[x.time,x]));
  let prior=false,deadline=-1,latch=0,total=0,lastR=false,lastS=false,rc=0,sc=0,lc=0,co=0;
  for(let time=0;time<=r.horizon;time++){
   let raw=false;
   for(let i=0;i<q.count;i++){let age=time-(20+i*(D+G));if(age>=F&&age<D){raw=true;break;}}
   if(raw&&!prior){deadline=Math.max(deadline,time+Math.max(H,D-F));latch++;total++;}
   const stretched=time<deadline;
   if(map.has(time)){
    const x=map.get(time);if(raw&&!lastR)rc++;if(stretched&&!lastS)sc++;if(latch){lc++;co+=latch-1;}
    check(x.raw===raw&&x.stretch===stretched&&x.latch===(latch>0)&&x.pendingIds.length===latch&&x.counter===total,'tick vs event state');
    check(x.rawRises===rc&&x.stretchRises===sc&&x.latchReads===lc&&x.coalesced===co,'tick vs event totals');
    latch=0;lastR=raw;lastS=stretched;reads++;
   }
   prior=raw;ticks++;
  }
  check(r.summary.counter===total&&r.summary.qualified===total&&r.summary.latchReads+r.summary.coalesced===total,'event conservation after drain');
  check(r.summary.rawRises===rc&&r.summary.stretchRises===sc,'final rise counts');cases++;
 }
 return {cases,ticks,reads,invalid};
};
test('pulse capture vs independent tick model',()=>{const r=suite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,48960);assert.equal(r.ticks,3860640);assert.equal(r.reads,591342);});
