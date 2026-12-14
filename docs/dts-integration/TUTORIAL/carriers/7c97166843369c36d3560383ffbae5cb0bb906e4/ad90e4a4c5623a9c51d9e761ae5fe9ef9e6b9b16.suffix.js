
(function install(root,signature){
'use strict';
const L=root.DTSTutorialLessons,l=L&&L.byId['oscillator-filter-apps-src-23'];
if(!l||!L._batch79FM||L._batch80FMReceiver)return;
const p=l.project;if(!p||JSON.stringify([p.components,p.wires,p.junctions,p.referenceOnly,l.kind])!==signature)return;
const tau=2*Math.PI;
const range=(v,min,max,n)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError(n);return v;};
// Unit-peak ideal complex baseband single-pole response for CW teaching only.
function selectivity({centerFrequency=1000,bandwidth=240,toneFrequency=1000}={}){
 const fc=range(centerFrequency,1,100000,'centerFrequency'),bw=range(bandwidth,.01,100000,'bandwidth'),f=range(toneFrequency,0,200000,'toneFrequency'),offset=f-fc,x=2*offset/bw,mag=1/Math.hypot(1,x);
 return {centerFrequency:fc,bandwidth:bw,toneFrequency:f,offsetFrequency:offset,magnitude:mag,powerRatio:mag*mag,gainDb:20*Math.log10(mag),phaseRadians:-Math.atan(x),cwOnly:true,physicalAcceptance:false};
}
function discriminate({previousI,previousQ,currentI,currentQ,sampleRate,centerFrequency=1000,deviation=100,maxResidualFrequency}={}){
 const fs=range(sampleRate,1,2000000,'sampleRate'),fc=range(centerFrequency,1,100000,'centerFrequency'),df=range(deviation,0,100000,'deviation'),bound=range(maxResidualFrequency,0,100000,'maxResidualFrequency');
 if(bound>=fs/2)throw new RangeError('declared residual bound must be below Nyquist');
 const i0=range(previousI,-1000,1000,'previousI'),q0=range(previousQ,-1000,1000,'previousQ'),i1=range(currentI,-1000,1000,'currentI'),q1=range(currentQ,-1000,1000,'currentQ');
 const a0=Math.hypot(i0,q0),a1=Math.hypot(i1,q1);
 if(a0<1e-9||a1<1e-9)return {valid:false,reason:'no-usable-signal',recoveredMessage:null,averageResidualFrequency:null};
 const re=(i1/a1)*(i0/a0)+(q1/a1)*(q0/a0),im=(q1/a1)*(i0/a0)-(i1/a1)*(q0/a0),phase=Math.atan2(im,re),residual=phase*fs/tau;
 if(Math.abs(residual)>bound+1e-8*Math.max(1,bound))return {valid:false,reason:'outside-declared-bound',recoveredMessage:null,averageResidualFrequency:null};
 return {valid:true,phaseIncrement:phase,averageResidualFrequency:residual,averageInputFrequency:fc+residual,recoveredMessage:df===0?null:residual/df,amplitudePrevious:a0,amplitudeCurrent:a1,declaredBoundNotMeasured:true,intervalAverage:true};
}
function recover(options={}, {centerFrequency=1000,sampleRate=20000,duration=.05}={}){
 const tx=L._batch79FM.parameters(options),fc=range(centerFrequency,1,100000,'centerFrequency'),fs=range(sampleRate,1,2000000,'sampleRate'),d=range(duration,.000001,100,'duration'),offset=tx.carrierFrequency-fc,bound=Math.abs(offset)+tx.deviation;
 if(bound>=fs/2||bound>100000)throw new RangeError('residual phase ambiguity');
 if(fs<8*tx.messageFrequency)throw new RangeError('insufficient message sampling');
 const n=Math.floor(d*fs);if(n<1||n>8191)throw new RangeError('interval count limits');
 function iq(t){const phase=tau*offset*t+tx.index*Math.sin(tau*tx.messageFrequency*t)+tx.initialPhase;return [tx.amplitude*Math.cos(phase),tx.amplitude*Math.sin(phase)];}
 let previous=iq(0);const samples=[];
 for(let k=1;k<=n;k++){const t=k/fs,current=iq(t),r=discriminate({previousI:previous[0],previousQ:previous[1],currentI:current[0],currentQ:current[1],sampleRate:fs,centerFrequency:fc,deviation:tx.deviation,maxResidualFrequency:bound});samples.push({timeMidpoint:(k-.5)/fs,...r});previous=current;}
 return {parameters:tx,centerFrequency:fc,tuningOffset:offset,sampleRate:fs,requestedDuration:d,samples,idealIsolatedChannel:true,cwSelectivityNotApplied:true,physicalAcceptance:false,simulationOnly:true};
}
const nominal=selectivity(),edge=selectivity({toneFrequency:1120}),neighbor=selectivity({toneFrequency:1240}),example=recover({},{duration:.001});
l.explanation+=' Bu bağlantısız kavram panosunda anten ve RF devresi yoktur. Önce seçicilik: ideal tek kutuplu karmaşık zarf modelinde merkez 1000 Hz, −3 dB tam bant genişliği 240 Hz seçilirse 1120 Hz sürekli tonun gücü yarıya iner; 1240 Hz tonun güç oranı 1/5 olur. Bu yalnız sürekli ton örneğidir, gerçek kanal filtresi veya FM dalgasının filtrelenmiş sonucu değildir. İkinci aşamada, ayrı olarak ideal biçimde ayrılmış FM kanalının I/Q örnekleri alınır. Ardışık karmaşık örneklerin faz farkı merkez frekansa göre ortalama sapmayı verir; örnek aralığında faz değişimi π sınırının altında olmalıdır. 100 Hz sapmalı, 20 Hz bilgi işaretinde merkez doğru seçilmişse sapmayı 100 Hz ile bölerek bilgi işaretinin aralık ortalamasına ulaşılır. Yanlış merkez DC sapma oluşturur; sıfır sapmada bilgi geri kazanılmaz, sıfıra yakın zarf geçerli sonuç vermez. Bu ideal matematiksel örnek, ses çıkışı, fiziksel RF seçiciliği, anten, ölçüm veya gerçek alıcı kabulü değildir.';
l.beginnerSteps=[...l.beginnerSteps,'Merkezde, 120 Hz ve 240 Hz uzaklıkta sürekli tonların güç oranlarını karşılaştır. Seçicilik ve demodülasyonun farklı görevlerini açıkla.','İdeal ayrılmış FM kanalında ardışık I/Q örneklerinden faz farkını ve ortalama sapmayı hesapla. 100 Hz ile normalize et; merkez yanlışsa oluşan DC farkını incele.','Sıfır sapma, yetersiz zarf ve örnekleme sınırında hangi sonuçların geçersiz olduğunu ayırt et. Bu analitik değerler gerçek alıcı ölçümü değildir.'];
l.batch80Analytic={model:'reference-only-cw-selectivity-and-isolated-iq-discriminator',nominal,edge,neighbor,example,physicalAcceptance:false};
L._batch80FMReceiver=Object.freeze({selectivity,discriminate,recover});
})(typeof window==='undefined'?globalThis:window,"[[{\"id\":\"pg0\",\"typeId\":\"tutorial-rf-receiver\",\"x\":100,\"y\":170,\"rotation\":0,\"ref\":\"X1\",\"label\":\"FM alıcı bloğu\",\"state\":false,\"address\":\"\",\"note\":\"\"}],[],[],true,\"quiz\"]");
