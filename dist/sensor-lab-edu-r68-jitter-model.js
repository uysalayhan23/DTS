/* SEN14 R68-R5: ideal input on-delay and bounded scan jitter; educational only. */
(function(root){const api=(function createModel(){
  'use strict';
  const defaults=Object.freeze({duration:18,filter:5,period:10,jitter:2,phase:0});
  function evaluate(p){
    const {duration:d,filter:f,period:T,jitter:J,phase:P}={...defaults,...p};
    if(![d,f,T,J,P].every(Number.isInteger)||d<1||d>60||f<0||f>30||T<2||T>30||J<0||2*J>=T||P<0||P>=T)throw RangeError('Geçersiz deney ayarı');
    const rawStart=40,rawEnd=rawStart+d,start=rawStart+f,end=rawEnd,width=Math.max(0,d-f),horizon=rawEnd+T+J+5;
    const samples=[];
    for(let k=-1;P+k*T-J<=horizon;k++){
      const nominal=P+k*T,lo=nominal-J,hi=nominal+J,actual=nominal+(k%2===0?J:-J);
      if(hi<0)continue;
      const possible=width>0&&hi>=start&&lo<end;
      const certain=width>0&&lo>=start&&hi<end;
      const hit=width>0&&actual>=start&&actual<end;
      samples.push({nominal,lo,hi,actual,possible,certain,hit});
    }
    const possible=samples.some(s=>s.possible),certain=samples.some(s=>s.certain),hit=samples.some(s=>s.hit);
    return {rawStart,rawEnd,start,end,width,horizon,samples,possible,certain,hit,maxGap:T+2*J,globalGuarantee:width>=T+2*J,nominalCoverage:Math.min(1,width/T)};
  }
  return Object.freeze({defaults,evaluate});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68Jitter=api;})(globalThis);
