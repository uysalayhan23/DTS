
(function(root,signature){
'use strict';
const L=root.DTSTutorialLessons,l=L&&L.byId['oscillator-filter-apps-src-22'];
if(!l||!L._batch78TwinT||L._batch79FM)return;
const p=l.project;if(!p||JSON.stringify([p.components,p.wires,p.junctions,p.referenceOnly,l.kind])!==signature)return;
const tau=2*Math.PI;
const range=(v,min,max,n)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError(n);return v;};
function parameters({carrierFrequency=1000,messageFrequency=20,deviation=100,amplitude=1,initialPhase=0}={}){
 const fc=range(carrierFrequency,1,100000,'carrierFrequency'),fm=range(messageFrequency,.01,10000,'messageFrequency'),df=range(deviation,0,100000,'deviation'),a=range(amplitude,0,1000,'amplitude'),phase=range(initialPhase,-tau,tau,'initialPhase'),beta=df/fm;
 if(fm>=fc||df>=fc||beta>20)throw new RangeError('concept model frequency or index limits');
 return {carrierFrequency:fc,messageFrequency:fm,deviation:df,amplitude:a,initialPhase:phase,index:beta,minInstantaneousFrequency:fc-df,maxInstantaneousFrequency:fc+df,carsonApproximateBandwidth:df===0?null:2*(df+fm),unmodulated:df===0,simulationOnly:true,physicalAcceptance:false,rfEmission:false};
}
function at(options={},time=0){
 const p=parameters(options),t=range(time,0,100,'time'),m=tau*p.messageFrequency*t,message=Math.cos(m),phase=tau*p.carrierFrequency*t+p.index*Math.sin(m)+p.initialPhase;
 return {...p,time:t,message,instantaneousFrequency:p.carrierFrequency+p.deviation*message,phaseRadians:phase,signal:p.amplitude*Math.cos(phase),quadrature:p.amplitude*Math.sin(phase),envelope:p.amplitude};
}
function sample(options={}, {duration=.1,sampleRate=20000}={}){
 const p=parameters(options),d=range(duration,.000001,100,'duration'),fs=range(sampleRate,1,2000000,'sampleRate');
 // This is a bounded visualization heuristic, not an exact FM spectral bandlimit.
 if(fs<8*(p.maxInstantaneousFrequency+p.messageFrequency))throw new RangeError('visual sample rate too low');
 const n=Math.floor(d*fs)+1;if(n<2||n>8192)throw new RangeError('sample count limits');
 return {parameters:p,sampleRate:fs,requestedDuration:d,lastTime:(n-1)/fs,samples:Array.from({length:n},(_,i)=>at(options,i/fs)),finiteSamplingNotBandlimited:true};
}
function spectrum(options={}, {order=12}={}){
 const p=parameters(options);range(order,0,40,'sideband order');if(!Number.isInteger(order))throw new RangeError('integer order');
 // J_n(beta) via periodic quadrature of exp(i(beta sin(theta)-n theta)).
 // Frequencies are signed complex-envelope translations, not an RF power spectrum.
 const N=512,lines=[];let includedRelativePower=0;
 for(let n=-order;n<=order;n++){
  let re=0,im=0;
  if(p.index===0){re=n===0?1:0;}
  else for(let k=0;k<N;k++){const theta=tau*k/N,phi=p.index*Math.sin(theta)-n*theta;re+=Math.cos(phi)/N;im+=Math.sin(phi)/N;}
  const relativePower=re*re+im*im;includedRelativePower+=relativePower;
  lines.push({order:n,offsetFrequency:n*p.messageFrequency,translatedFrequency:p.carrierFrequency+n*p.messageFrequency,coefficientReal:re,coefficientImaginary:im,relativePower});
 }
 return {parameters:p,lines,includedRelativePower,omittedRelativePower:Math.max(0,1-includedRelativePower),coefficientMethod:'periodic-complex-envelope-quadrature-512',notRFSpectrum:true};
}
const nominal=parameters(),peak=at({},0),quarter=at({},1/(4*nominal.messageFrequency)),half=at({},1/(2*nominal.messageFrequency)),sidebands=spectrum({},{order:12});
l.explanation+=' Bu bağlantısız kavram panosunda bir RF devresi veya anten yoktur. Öğrenmek için düşük frekanslı, yalnız sayısal bir örnek seçiyoruz: taşıyıcı 1000 Hz, bilgi sinyali 20 Hz, tepe frekans sapması 100 Hz. Bilgi sinyali m(t)=cos(2πfmt) iken anlık frekans fi(t)=fc+Δf·m(t), 900 ile 1100 Hz arasında değişir. Sürekli faz φ(t)=2πfct+β sin(2πfmt)+φ0; β=Δf/fm=5. İşaret A cos φ(t) biçimindedir; ideal FM zarfı sabit A değerindedir. Sapma sıfırsa yalnız modülesiz taşıyıcı kalır. Carson yaklaşımı tek ton için yaklaşık 2(Δf+fm)=240 Hz verir; kesin spektral sınır veya yasal kanal genişliği değildir. Karmaşık zarf yan bantları fc+n·fm konumlarına taşınır; Jn(β) katsayıları sayısal hesaplanır ve sonlu sayıda gösterilen yan bantlar toplam gücün yalnız bir bölümünü içerir. Örnek RF yayını, çıkış gücü, anten, gerçek devre, MEB şekil eşdeğerliği veya cihaz kabulü değildir.';
l.beginnerSteps=[...l.beginnerSteps,'Bilgi sinyalinin tepe, sıfır ve eksi tepe anlarında 1100, 1000 ve 900 Hz anlık frekansları hesapla; taşıyıcı merkez frekansı sabit kalır.','Sapmayı sıfıra getir, ardından 100 Hz yap; fazın sürekli olduğunu ve ideal zarfın değişmediğini karşılaştır.','Bilgi frekansı ve sapmayı ayrı değiştirerek β ve yaklaşık Carson genişliğinin farklı etkilerini incele. Sonlu yan bant tablosunu gerçek RF ölçümü veya kesin bant sınırı sayma.'];
l.batch79Analytic={model:'reference-only-single-tone-fm-complex-envelope',nominal,peak,quarter,half,sidebands,physicalAcceptance:false,rfEmission:false};
L._batch79FM=Object.freeze({parameters,at,sample,spectrum});
})(typeof window==='undefined'?globalThis:window,"[[{\"id\":\"pg0\",\"typeId\":\"tutorial-rf-transmitter\",\"x\":100,\"y\":170,\"rotation\":0,\"ref\":\"X1\",\"label\":\"FM verici bloğu\",\"state\":false,\"address\":\"\",\"note\":\"\"},{\"id\":\"pg1\",\"typeId\":\"arduino-signal-generator\",\"x\":330,\"y\":170,\"rotation\":0,\"ref\":\"X2\",\"label\":\"Modülasyon / sinyal kaynağı\",\"state\":false,\"address\":\"\",\"note\":\"\"}],[],[],true,\"quiz\"]");
