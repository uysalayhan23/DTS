/* SEN14-R8: bounded DC equivalent circuit; not a manufacturer specification. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN14R8=api;})(globalThis,()=>{'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const defaults={mode:'voltage',ao:'active',ai:'passive',external:false,command:65,supply:24,rout:150,wire:50,rin:10000,aux:0,meter:0,red:'AI+',black:'AI-',zero:1,span:-2,connected:true};
const finite=(x,min,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
const terminals=['AO+','AO-','AI+','AI-','L+','M'];
function solve(input={}){const p={...defaults,...input};const bad=status=>({valid:false,status,mode:p.mode,nodes:{},total:null,aiCurrent:null,auxCurrent:null,meterCurrent:null,aiVoltage:null,raw:null,code:null,headroom:null});
if(!['voltage','current'].includes(p.mode)||!['active','passive'].includes(p.ao)||!['active','passive'].includes(p.ai)||!finite(p.command,0,100)||!finite(p.supply,12,30)||!finite(p.rout,0,1000)||!finite(p.wire,0,500)||!finite(p.rin,50,1000000)||!finite(p.aux,0,1000000)||(p.aux>0&&p.aux<50)||!finite(p.meter,0,10000000)||(p.meter>0&&p.meter<1000)||!finite(p.zero,-5,5)||!finite(p.span,-10,10)||!terminals.includes(p.red)||!terminals.includes(p.black)||typeof p.connected!=='boolean'||typeof p.external!=='boolean')return bad('parametre');
const sources=Number(p.ao==='active')+Number(p.ai==='active')+Number(p.external);
if(p.mode==='voltage'&&(p.ao!=='active'||p.ai!=='passive'||p.external))return bad('gerilim-uyumsuz');
if(p.mode==='current'&&sources!==1)return bad(sources===0?'besleme-yok':'cift-besleme');
if(!p.connected)return bad('kopuk');
// Finite voltmeter loading is explicitly supported across receiver only. All other probe pairs use ideal mode.
const across=(p.red==='AI+'&&p.black==='AI-')||(p.red==='AI-'&&p.black==='AI+');
if(p.meter>0&&!across)return bad('prob-model-disinda');
const R=1/(1/p.rin+(p.aux?1/p.aux:0)+(p.meter?1/p.meter:0));const E=p.command/10;const targetMa=4+.16*p.command;
let I,U,nodes,headroom=null;
if(p.mode==='voltage'){I=E/(p.rout+2*p.wire+R);U=I*R;const out=E-I*p.rout;nodes={'AO+':out,'AO-':0,'AI+':U+I*p.wire,'AI-':I*p.wire};}
else {I=targetMa/1000;U=I*R;const budget=p.supply-(p.ao==='active'?2:10)-I*(2*p.wire+R);if(budget< -1e-9)return {...bad('uyum-siniri'),headroom:budget};headroom=budget;
if(p.ao==='active'){nodes={'AO+':I*(2*p.wire+R),'AO-':0,'AI+':U+I*p.wire,'AI-':I*p.wire};}
else {nodes={'L+':p.supply,'AO+':p.supply-I*p.wire,'AO-':U+I*p.wire,'AI+':U,'AI-':0,'M':0};}}
const aiCurrent=U/p.rin*1000,auxCurrent=p.aux?U/p.aux*1000:0,meterCurrent=p.meter?U/p.meter*1000:0;
const idealPercent=p.mode==='voltage'?U*10:(aiCurrent-4)/.16;const observed=p.zero+(1+p.span/100)*idealPercent;const inRange=observed>=-1e-9&&observed<=100+1e-9&&idealPercent>=-1e-9&&idealPercent<=100+1e-9;const code=inRange?Math.round(clamp(observed,0,100)*4095/100):null;
return {valid:true,status:inRange?'normal':'adc-aralik',mode:p.mode,nodes,total:I*1000,aiCurrent,auxCurrent,meterCurrent,aiVoltage:U,load:R,idealPercent,raw:code===null?null:code*100/4095,code,headroom,targetMa,expectedVoltage:E,wireDrop:I*2*p.wire,sourceDrop:p.mode==='voltage'?I*p.rout:null,observed};}
function measure(s,a,b){if(!s.valid||!Object.hasOwn(s.nodes,a)||!Object.hasOwn(s.nodes,b))return null;return s.nodes[a]-s.nodes[b];}
function fit(lo,hi){if(!finite(lo,0,100)||!finite(hi,0,100)||hi-lo<1e-6)return null;return {gain:60/(hi-lo),offset:20-60*lo/(hi-lo)};}
function corrected(s,cal){return !cal||s.raw===null?null:cal.gain*s.raw+cal.offset;}
function curve(p,cal){return Array.from({length:101},(_,command)=>{const s=solve({...p,command});return {command,raw:s.raw,corrected:corrected(s,cal),voltage:s.aiVoltage,aiCurrent:s.aiCurrent,total:s.total};});}
return Object.freeze({defaults,terminals,solve,measure,fit,corrected,curve});});
