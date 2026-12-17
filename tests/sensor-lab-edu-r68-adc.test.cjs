const test=require('node:test'),assert=require('node:assert/strict');const M=require('../dist/sensor-lab-edu-r68-adc-model.js');
const suite=function suite(M,check){
 const s=p=>M.solve(p),near=(a,b,t=1e-9)=>Math.abs(a-b)<=t;
 check(s({bits:8}).maxCode===255,'8 bit');check(s({bits:16}).maxCode===65535,'16 bit');
 check(s({connected:false}).indicated===null,'open invalid');
 check(s({level:100,burden:500,vref:5}).status==='saturated','overrange');
 check(s({level:50,burden:500,vref:5,calibrate:true}).status==='saturated','saturation priority');
 check(s({level:0,burden:500,vref:5,calibrate:true}).status==='calibration-invalid','calibration rejects clipped references');
 check(s({calibrate:true,level:10}).indicated===10||near(s({calibrate:true,level:10}).indicated,10),'low reference');
 check(near(s({calibrate:true,level:90}).indicated,90),'high reference');
 for(const p of [{bits:7},{bits:8.5},{vref:0},{burden:0},{offset:101},{gain:6},{low:50},{high:50},{calibrate:1},{level:NaN}]){let threw=false;try{s(p)}catch(e){threw=e instanceof RangeError}check(threw,'invalid input')}
 let cases=0,valid=0,saturated=0,calInvalid=0,open=0,bounds=0,interpolation=0,extrapolation=0;
 for(const bits of [8,10,12,14,16])for(const vref of [5,10,12])for(const burden of [100,250,500])for(const offset of [-100,0,100])for(const gain of [-5,0,5])for(const low of [0,10,40])for(const high of [60,90,100])for(const level of [0,10,25,40,50,60,75,90,100])for(const calibrate of [false,true])for(const connected of [false,true]){
  const p={bits,vref,burden,offset,gain,low,high,level,calibrate,connected},r=s(p);
  const N=(1<<bits)-1;
  const encode=(x,conn=true)=>{
    const u=((conn?.004+.00016*x:0)*burden)*(100+gain)/100+offset/1000;
    return {u,clip:u<0||u>vref,c:Math.min(N,Math.max(0,Math.floor(u*N/vref+.5)))};
  };
  const q=encode(level,connected),lo=encode(low),hi=encode(high);
  // Independent expression may differ exactly at a floating rounding tie.
  check(Math.abs(r.code-q.c)<=1&&near(r.analog,q.u),'conversion vs independent reference');
  check(r.code>=0&&r.code<=N&&r.maxCode===N,'code range');
  check(r.saturated===q.clip||Math.min(Math.abs(q.u),Math.abs(q.u-vref))<1e-10,'saturation boundary');
  if(!r.saturated){check(Math.abs(r.quantError)<=r.lsb/2+1e-10,'half step');bounds++;}
  const calOK=!r.low.saturated&&!r.high.saturated&&r.high.code>r.low.code;
  check(r.calValid===calOK,'calibration valid');
  if(r.valid){
    valid++;
    if(calibrate){
      const expected=low+(high-low)*(r.code-r.low.code)/(r.high.code-r.low.code);
      check(near(r.indicated,expected),'calibration interpolation');
      // Exact analog mapping is affine. The three rounded codes determine error bound.
      check(Math.abs(r.error)<=r.quantBound+1e-8,'calibrated quantization bound');
      if(level>=low&&level<=high)interpolation++;else extrapolation++;
    }else{
      check(near(r.indicated,(r.code*vref/N*1000/burden-4)/.16),'engineering scale');
      if(offset===0&&gain===0)check(Math.abs(r.error)<=r.halfStep+1e-8,'ideal quantization bound');
    }
  }else{check(r.indicated===null&&r.error===null,'invalid no reading');if(!connected)open++;else if(r.saturated)saturated++;else calInvalid++;}
  cases++;
 }
 return {cases,valid,saturated,calInvalid,open,bounds,interpolation,extrapolation};
};
test('ADC scaling and quantization bounds against independent reference',()=>{const r=suite(M,(ok,msg)=>assert.ok(ok,msg));assert.equal(r.cases,131220);assert.equal(r.bounds,103950);});
