(function(root){'use strict';
const B=typeof module==='object'&&module.exports?require('./sensor-lab-sen14r11-model.js'):root.SEN14R11;
// 3-wire dual current source: I1 through Pt+Ra, I2 through Rc; common return Rb and Rref carry I1+I2.
function rtd(p,t=0){const {temp=100,exc=1,mismatch=2,drift=15,a=2,b=2,c=3,refNom=1000,tol=.1,bits=16,open=false}=p;
 const r=B.R(temp),scale=1+drift/100*Math.sin(2*Math.PI*t/20),i1=exc*scale*(1+mismatch/200),i2=exc*scale*(1-mismatch/200),ret=i1+i2,refR=refNom*(1+tol/100),vref=ret*refR/1000,signal=(i1*(r+a)-i2*c)/1000,need=Math.max(i1*(r+a),i2*c)/1000+ret*b/1000+vref;
 const valid=!open&&i1>0&&i2>0&&vref>0&&need<=5&&signal>=0&&signal<=vref;
 if(!valid)return {t,temp,r,valid,reason:open?'Açık devre':need>5?'5 V uyum sınırı':'ADC aralık / uyartım hatası',i1:null,i2:null,ret:null,signal:null,vref:null,need,code:null,ratioR:null,absoluteR:null,ratioT:null,absoluteT:null};
 const max=2**bits-1,code=Math.round(signal/vref*max),ratioR=code/max*2*refNom,absoluteR=signal*1000/exc;
 return {t,temp,r,valid,reason:'Geçerli',i1,i2,ret,signal,vref,need,code,ratioR,absoluteR,ratioT:B.T(ratioR),absoluteT:B.T(absoluteR),refR};}
// Type-K pair reference from R11. Individual leg relative-Cu allocation is illustrative, not NIST leg data.
function tc(p,t=0){const {hot=200,junction=80,mean=35,gradient=20,tau=3,location=.5,preset='matched',deltaP=3,deltaN=-2,split=.55,open=false,cjc=true}=p;
 const g=gradient*(1-Math.exp(-Math.max(0,t-2)/1.2)),tp=mean+g/2,tn=mean-g/2;
 // CJC follows its local thermal environment (closed-form cascade of 1.2 s terminal and tau sensor).
 const u=Math.max(0,t-2),tr=1.2,step=tau===tr?1-(1+u/tr)*Math.exp(-u/tr):1-(tau*Math.exp(-u/tau)-tr*Math.exp(-u/tr))/(tau-tr),sense=mean+(location-.5)*gradient*step;
 const eh=B.emf(hot),ej=B.emf(junction),ep=B.emf(tp),en=B.emf(tn),ec=B.emf(sense);
 if(open||[eh,ej,ep,en,ec].some(x=>x===null))return {t,hot,tp,tn,sense,valid:false,reason:open?'Açık termokupl':'Referans aralığı dışı',raw:null,comp:null,corrected:null,read:null,error:null,plus:null,minus:null};
 const plus=preset==='copper'?0:split*(ej-ep)+(preset==='custom'?deltaP*(junction-tp)/1000:0);
 const minus=preset==='copper'?0:-(1-split)*(ej-en)+(preset==='custom'?deltaN*(junction-tn)/1000:0);
 const raw=eh-ej+plus-minus,comp=cjc?ec:0,corrected=raw+comp,read=B.inv(corrected);
 return {t,hot,tp,tn,sense,plus,minus,raw,comp,corrected,read,error:read===null?null:read-hot,valid:read!==null,reason:read===null?'Dönüşüm aralığı dışı':'Geçerli'};}
const api={rtd,tc};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN14R12=api;})(globalThis);
