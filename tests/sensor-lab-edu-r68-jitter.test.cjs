const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-jitter-model.js');
const runSuite=function runSuite(M,check){
  const e=p=>M.evaluate(p),base={duration:18,filter:5,period:10,jitter:2,phase:0};
  check(e(base).width===13,'filtre sonrası genişlik');
  check(e(base).maxGap===14&&!e(base).globalGuarantee,'13 ms < 14 ms');
  check(e({...base,duration:19}).globalGuarantee,'14 ms sınır eşitliği');
  check(e({...base,duration:5}).width===0&&!e({...base,duration:5}).possible,'eşit süre filtrede elenir');
  check(e({...base,duration:4}).width===0&&!e({...base,duration:4}).hit,'dar darbe elenir');
  check(e({...base,jitter:0}).globalGuarantee,'jitter yok');
  let invalid=0;
  for(const patch of [{period:1},{jitter:5},{phase:10},{phase:-1},{duration:0},{filter:-1},{jitter:.5},{duration:61}]){let rejected=false;try{e({...base,...patch})}catch(err){rejected=err instanceof RangeError}check(rejected,'geçersiz parametre');invalid++}
  let cases=0,windows=0,globalCases=0;
  for(let d=1;d<=30;d+=1)for(let f=0;f<=15;f+=3)for(let T=2;T<=16;T+=2)for(let J=0;J<T/2;J++){
    let everyPhase=true;
    for(let P=0;P<T;P++){
      const r=e({duration:d,filter:f,period:T,jitter:J,phase:P});
      let possible=false,certain=false,observed=false;
      for(let k=-2;k<=100;k++){
        const n=P+k*T;if(n-J>r.horizon)break;
        if(n+J<0)continue;
        let any=false,all=true;
        for(let j=-J;j<=J;j++){
          const high=d>f&&n+j>=40+f&&n+j<40+d;
          any=any||high;all=all&&high;windows++;
        }
        possible=possible||any;certain=certain||all;
        const time=n+(k%2===0?J:-J);
        observed=observed||(d>f&&time>=40+f&&time<40+d);
      }
      check(r.possible===possible&&r.certain===certain&&r.hit===observed,'bağımsız tam sayı jitter taraması');
      check(!r.certain||r.hit,'garanti verilen fazda örnek kaçmaz');
      check(!r.hit||r.possible,'yakalanan örnek mümkün olmalı');
      everyPhase=everyPhase&&certain;cases++;
    }
    check(e({duration:d,filter:f,period:T,jitter:J,phase:0}).globalGuarantee===everyPhase,'tüm tam sayı fazlar, en kötü aralık');
    globalCases++;
  }
  return {cases,windows,globalCases,invalid};
};
test('bounded jitter and input filter: independent exhaustive enumeration',()=>{const r=runSuite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,73440);assert.equal(r.windows,3133080);});
