'use strict';
function testWaveform(api){
  const {wave,series,parallel,read,metrics}=api;
  let count=0;
  function check(ok,label){if(!ok)throw Error(label);count++;}
  const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t;
  for(const rms of [0,.01,1,230,1000])for(const a of [-180,-90,-30,0,30,90,180]){
    const p=series(rms,a);
    check(p.length===129,'sample count');
    check(near(p[0],p[128]),'periodic endpoints');
    const calculated=Math.sqrt(p.slice(0,128).reduce((s,x)=>s+x*x,0)/128);
    check(near(calculated,rms),'RMS identity');
    check(near(wave(rms,a,.25),-Math.SQRT2*rms*Math.sin(a*Math.PI/180)),'quarter period');
  }
  check(wave(0,null,0)===0,'zero phase undefined');
  for(const args of [[null,0,0],[-1,0,0],[1,null,0],[1,181,0],[1,0,-.1],[1,0,1.1],[Infinity,0,0],[1,NaN,0],[1,0,NaN]])check(wave(...args)===null,'invalid waveform');
  for(const a of [-120,-60,0,60,120])for(const b of [-120,-60,0,60,120]){
    const x=3*Math.cos(a*Math.PI/180)+4*Math.cos(b*Math.PI/180),y=3*Math.sin(a*Math.PI/180)+4*Math.sin(b*Math.PI/180);
    const v={bus:400,currentA:3,angleA:a,currentB:4,angleB:b,current:Math.hypot(x,y),angleLoad:Math.atan2(y,x)*180/Math.PI};
    check(parallel(v)?.balanced,'KCL waveform');
  }
  check(parallel({bus:400,currentA:3,angleA:0,currentB:4,angleB:0,current:1,angleLoad:0}).balanced===false,'reject false balance');
  check(parallel({bus:0})===null,'reject invalid bus');
  check(read('')===null&&read('0')===0&&read('NaN')===null,'numeric guard');
  const node=(k,v)=>({dataset:{metric:k,trial:v}});
  check(metrics([node('x',''),node('x','1')])===null,'duplicate empty metric');
  check(metrics([node('x','0')]).x===0,'zero metric');
  check(near(wave(230,-90,.25),230*Math.SQRT2),'lagging angle sign');
  return count;
}
if(typeof module!=='undefined'&&module.exports){
  const fs=require('node:fs'),vm=require('node:vm');
  const api=vm.runInNewContext(fs.readFileSync(__dirname+'/waveform-guide.js','utf8')+'\nk4WaveformGuide()');
  console.log('K4 waveform targeted assertions: '+testWaveform(api));
}
