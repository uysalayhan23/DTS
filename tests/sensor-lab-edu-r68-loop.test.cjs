const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-loop-model.js');
const suite=function suite(M,check){
 const s=p=>M.solve(p),near=(x,y)=>Math.abs(x-y)<1e-8;
 check(near(s({length:200,area:.5,temp:20}).wire,14),'two conductors');
 check(near(s({length:0,extra:0,supply:15,burden:250,txMin:10}).margin,0),'exact limit');
 check(s({length:0,extra:0,supply:15,burden:250,txMin:10}).compliant,'exact boundary regulated');
 check(s({length:0,extra:0,supply:14,burden:250,txMin:10}).current===null,'unknown beyond compliance');
 check(near(s({length:0,extra:0,supply:14,burden:250,txMin:10,policy:'limited'}).current,16),'hypothetical limited current');
 check(s({connected:false}).indicated===null&&s({connected:false}).current===0,'open not zero process');
 check(s({supply:0,policy:'limited'}).current===null,'unpowered unspecified');
 check(s({temp:80}).wire>s({temp:20}).wire,'temperature raises wire R');
 check(s({area:1}).wire<s({area:.5}).wire,'cross section lowers resistance');
 let invalid=0;for(const p of [{area:0},{length:-1},{temp:101},{policy:'guess'},{connected:1},{level:NaN}]){let e=false;try{s(p)}catch(x){e=x instanceof RangeError}check(e,'reject invalid');invalid++;}
 let cases=0,regulated=0,limited=0,unknown=0,open=0,kvl=0;
 for(const level of [0,25,50,75,100])for(const supply of [0,8,12,16,20,24,30,36])for(const length of [0,100,500,1500])for(const area of [.1,.5,1,2.5])for(const temp of [-20,20,80])for(const burden of [50,250,500,750])for(const txMin of [5,10,15])for(const extra of [0,2,5])for(const connected of [false,true])for(const policy of ['invalid','limited']){
   const p={level,supply,length,area,temp,burden,txMin,extra,connected,policy},r=s(p);
   // Independent required voltage and allowed command derived using conductor conductance.
   const conductivity=1/(.0175*(1+.00393*(temp-20)));
   const R=length===0?0:2*length/(area*conductivity),I=.004+.00016*level;
   const budget=supply-txMin-extra,can=connected&&budget+1e-9>=I*(R+burden);
   check(near(r.wire,R)&&near(r.required,supply-r.margin),'wire and budget');
   check(r.compliant===can,'compliance boundary');
   const expected=!connected?0:budget<0?null:can?I*1000:policy==='limited'?Math.min(I,budget/(R+burden))*1000:null;
   check(expected===null?r.current===null:near(r.current,expected),'current policy');
   if(!connected){open++;check(r.indicated===null&&r.status==='open','open measurement invalid');}
   else if(can){regulated++;check(near(r.indicated,level)&&near(r.error,0),'regulated measurement');}
   else if(expected===null){unknown++;check(r.indicated===null,'unknown cannot display value');}
   else{limited++;check(r.current<=r.command+1e-9,'limit cannot raise current');}
   if(connected&&r.current!==null){check(near(r.receiverV+r.wireV+r.txV+extra,supply),'KVL');kvl++;}
   if(r.maxLength!==null){const Rmax=2*r.maxLength/(area*conductivity);check(near(.02*(Rmax+burden),Math.max(0,budget)),'maximum distance boundary');}
   cases++;
 }
 const curve=M.sweep({supply:18,length:1000,area:.25,policy:'limited'});
 check(curve.length===101&&curve.every((x,i)=>i===0||x.current===null||curve[i-1].current===null||x.current>=curve[i-1].current-1e-8),'monotonic curve');
 return {cases,regulated,limited,unknown,open,kvl,invalid};
};
test('two-wire voltage budget vs independent conductance model',()=>{const r=suite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,276480);assert.equal(r.kvl,83543);});
