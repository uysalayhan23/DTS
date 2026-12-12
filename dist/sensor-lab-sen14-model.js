(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN14=api;})(globalThis,function(){'use strict';
const finite=(v,a,b,n)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<a||v>b)throw RangeError(n);return v};
// Time is milliseconds, length millimetres, speed metres per second. Ideal through-beam, point aperture.
function conveyor({width=30,speed=1,delay=5,scan=20,phase=0}={}){
 finite(width,5,100,'Genişlik');finite(speed,.2,3,'Hız');finite(delay,0,30,'Gecikme');finite(scan,5,100,'Tarama');finite(phase,0,scan,'Faz');if(phase===scan)throw RangeError('Faz taramadan küçük olmalı');
 const start=100,duration=width/speed,end=start+duration,valid=duration>delay, rise=valid?start+delay:null,fall=valid?end+delay:null,horizon=Math.ceil((end+delay+2*scan+50)/scan)*scan;
 const samples=[];for(let k=0;phase+k*scan<=horizon+1e-9;k++){const t=phase+k*scan;const high=valid&&t>=rise&&t<fall;samples.push({t,high});}
 const hits=samples.filter(s=>s.high).length;
 return {start,end,duration,rise,fall,horizon,samples,hits,captured:hits>0,guaranteed:valid&&duration>=scan,valid,probability:valid?Math.min(1,duration/scan):0};
}
function ultrasonic({distance=80,temp=20,compensated=true,echo=true}={}){
 finite(distance,5,250,'Mesafe');finite(temp,-10,50,'Sıcaklık');if(typeof compensated!=='boolean'||typeof echo!=='boolean')throw TypeError('Mod');
 const c=331.3+.606*temp,cRef=compensated?c:331.3+.606*20,flight=2*(distance/100)/c*1000;
 // 15 cm is an illustrative blanking zone, not a manufacturer's specification.
 const valid=echo&&distance>=15,reading=valid?flight/1000*cRef/2*100:null,error=valid?reading-distance:null;
 return {c,cRef,flight,valid,reading,error,status:!echo?'Yankı yok':distance<15?'Kör bölge':'Geçerli',blanking:2*.15/c*1000};
}
return Object.freeze({conveyor,ultrasonic});});
