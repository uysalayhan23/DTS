(function(root){'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function loop({tx='passive',ai='passive',external=true,supply=24,minV=10,load=250,cable=20,percent=50,broken=false}){
 const sources=+(tx==='active')+ +(ai==='active')+ +external, demand=4+16*clamp(percent,0,100)/100, r=load+cable, maxLoad=Math.max(0,(supply-minV)/.02), budget=supply-minV-demand*r/1000;
 let status=sources===0?'BESLEME YOK':sources>1?'ÇİFT BESLEME':broken?'KOPUK':supply<minV?'YETERSİZ BESLEME':budget<-1e-9?'UYUM SINIRI':'NORMAL';
 // Outside compliance actual behavior is not specified: no invented measured current.
 const current=status==='NORMAL'?demand:status==='KOPUK'||status==='BESLEME YOK'?0:null;
 return {status,current,demand,maxLoad,budget,loadV:current===null?null:current*load/1000,txV:current===null||sources!==1||broken?null:supply-current*r/1000};
}
function voltage({percent=50,sourceR=100,wireR=20,inputR=10000,offset=0,reference=true,broken=false}){const source=clamp(percent,0,100)/10;const measured=!reference||broken?null:(source+offset)*inputR/(sourceR+wireR+inputR);return {source,measured,error:measured===null?null:measured-source,status:measured===null?'AÇIK / REFERANS YOK':measured<0||measured>10?'ARALIK DIŞI':'NORMAL'}}
function resistance(t,r0=100){return r0*(1+0.0039083*t-5.775e-7*t*t+(t<0?-4.183e-12*(t-100)*t*t*t:0))}
function temperature(r,r0=100){if(r<resistance(-200,r0)||r>resistance(850,r0))return null;let a=-200,b=850;for(let j=0;j<60;j++){let m=(a+b)/2;if(resistance(m,r0)<r)a=m;else b=m}return (a+b)/2}
function rtd({t=100,r0=100,wires=2,a=2,b=2,open=false}){let actual=resistance(t,r0),measured=open?null:actual+(wires===2?a+b:wires===3?a-b:0),read=measured===null?null:temperature(measured,r0);return {actual,measured,read,error:read===null?null:read-t}}
// Deliberate limited linear demonstration, not a Type K calibration function.
function tc({hot=200,cold=25,cjc=true,reverse=false,broken=false}){let mv=(hot-cold)*.041*(reverse?-1:1);return {mv:broken?null:mv,read:broken?null:mv/.041+(cjc?cold:0)}}
function calibration({pv=50,low=0,high=100,zero=0,span=0}){if(high<=low)return {status:'GEÇERSİZ ARALIK',ma:null,read:null,error:null};let ideal=4+16*(pv-low)/(high-low),ma=ideal+zero+span*(pv-low)/(high-low);return {status:ma<4||ma>20?'ARALIK DIŞI':'NORMAL',ma,read:low+(ma-4)*(high-low)/16,error:(ma-ideal)*(high-low)/16}}
const api={loop,voltage,resistance,temperature,rtd,tc,calibration};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN04=api;
})(typeof globalThis!=='undefined'?globalThis:this);
