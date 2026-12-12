/* SEN14-R17: educational telemetry; limits are illustrative, not a device specification. */
(function(root){'use strict';const node=typeof module==='object'&&module.exports,R16=node?require('./sensor-lab-sen14r16-model.js'):root.SEN14R16,R4=node?require('./sensor-lab-sen14r4-model.js'):root.SEN14R4;
const limits=[0,35,75,120],positions=[15,55,95],sample=.25,range=300,maxCode=65535,adcFS=24,step=adcFS/maxCode,commonU=.5;
const defaults={...R16.defaults,fault:'none',channel:1,telemetryFault:'none',supply:24,burden:250,cable:50,taper:0,u:1,levelError:0};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
// Cross section relative to bottom: A(x)=1+taper*x/120. Volume normalized to A(0).
function volume(a,b,taper){return b<=a?0:b-a+taper*(b*b-a*a)/240;}
function weights(depth,taper){const d=clamp(depth,0,120);return positions.map((_,i)=>volume(limits[i],Math.min(d,limits[i+1]),taper));}
function reference(g,t,taper){const s=R16.profile(g,t),d=s.depth;if(d<=0)return null;const z=g.p.interfaceMm,amp=t<2?0:g.p.layerJump*(g.p.profile==='ramp'?Math.min(1,(t-2)/20):1);const v=volume(0,d,taper),moment=d*d/2+taper*d*d*d/360;return (s.base*v+s.gradient/120*moment+amp*volume(Math.min(z,d),d,taper))/v;}
function transmit(temp,p,fault='none'){const x=temp+(fault==='bias'?20:0),command=fault==='low'?3.5:fault==='high'?21.5:4+16*x/range;
 if(fault==='open')return {current:0,voltage:0,code:0,value:null,quality:'Kopuk / 0 mA',headroom:null};
 if(command<4&&fault!=='low'||command>20&&fault!=='high')return {current:null,voltage:null,code:null,value:null,quality:'Transmitter aralık dışı',headroom:null};
 const req=10+command/1000*(p.burden+p.cable),headroom=p.supply-req;
 if(headroom< -1e-9)return {current:null,voltage:null,code:null,value:null,quality:'Uyum gerilimi belirsiz',headroom};
 const c=command>=4&&command<=20?R4.loop({command,supply:p.supply,burden:p.burden,cable:p.cable}).current:command;
 const code=Math.round(c/adcFS*maxCode), measured=code*step; const good=measured>=4-step/2-1e-12&&measured<=20+step/2+1e-12;
 return {current:c,voltage:c*p.burden/1000,code,value:good?clamp((measured-4)*range/16,0,range):null,quality:good?'Geçerli':measured<4?'Düşük akım alarmı':'Yüksek akım alarmı',headroom};}
function estimate(ch,depth,p){const w=weights(depth,p.taper),total=w.reduce((a,b)=>a+b,0),good=ch.map((c,i)=>c.quality==='Geçerli'&&c.wet&&c.age<=1&&c.value!==null?w[i]:0),used=good.reduce((a,b)=>a+b,0),count=good.filter(v=>v>0).length,coverage=total?used/total:null;
 const alpha=good.map(v=>used?v/used:0),value=used?ch.reduce((a,c,i)=>a+(good[i]?alpha[i]*c.value:0),0):null;
 const adcU=step*range/16/Math.sqrt(12),u=value===null?null:Math.sqrt(commonU**2+(p.u**2+adcU**2)*alpha.reduce((a,b)=>a+b*b,0));
 return {w,alpha,count,coverage,value,u,full:coverage!==null&&coverage>=1-1e-10&&count>=2?value:null};}
function simulate(input={}){const p={...defaults,...input,fault:'none'};if(!Number.isInteger(p.channel)||p.channel<0||p.channel>2||!['none','open','low','high','stale','bias'].includes(p.telemetryFault)||!Number.isFinite(p.taper)||p.taper<-.75||p.taper>2||!Number.isFinite(p.u)||p.u<0||p.u>5||!Number.isFinite(p.levelError)||Math.abs(p.levelError)>30||p.supply<12||p.supply>30||p.burden<50||p.burden>750||p.cable<0||p.cable>250||![p.supply,p.burden,p.cable].every(Number.isFinite))throw RangeError('Geçersiz ölçüm parametresi');const base=R16.simulate(p),rows=[],last=Array(3).fill(null);let k=0;
 for(const r of base.rows){const t=r.t,measuredDepth=clamp(r.depth+p.levelError,0,120);const faultActive=t>=20;const ch=r.probes.map((a,i)=>{const f=faultActive&&i===p.channel?p.telemetryFault:'none';const live=transmit(a.temp,p,f);if(k%5===0&&!(f==='stale'&&last[i]))last[i]={...live,stamp:t};const v=last[i],age=t-v.stamp,wet=measuredDepth>0&&positions[i]<=measuredDepth+1e-10;return {...v,live,age,wet,position:positions[i],quality:age>1+1e-9?'Bayat veri':v.quality,physical:a.temp};});const e=estimate(ch,measuredDepth,p),truth=reference(base.g,t,p.taper);rows.push({...r,ch,measuredDepth,...e,truth,error:e.full===null||truth===null?null:e.full-truth,single:ch[0].quality==='Geçerli'&&ch[0].wet?ch[0].value:null});k++;}return {p,rows};}
const api={defaults,limits,positions,volume,weights,reference,transmit,estimate,simulate,sample,range,step,commonU};if(node)module.exports=api;else root.SEN14R17=api;})(globalThis);
