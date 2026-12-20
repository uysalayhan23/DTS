/* VISUAL10-A: balanced RMS equivalent circuit coupled to mechanical inertia.
   Synthetic teaching example; not a manufacturer motor or electromagnetic transient model. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSDynamicMotor=api;})(typeof window==='object'?window:globalThis,function(){'use strict';
const defaults=Object.freeze({voltage:400,frequency:50,poles:4,R1:2,X1:4,R2:1.2,X2:4,Rc:450,Xm:80,J:.8,B:.03,load:10});
const bounds={voltage:[0,690],frequency:[25,60],R1:[.1,30],X1:[.1,50],R2:[.1,30],X2:[.1,50],Rc:[20,5000],Xm:[5,500],J:[.1,20],B:[0,2],load:[0,500]};
function validate(c){if(!c||!Object.hasOwn(c,'poles')||![2,4,6,8].includes(c.poles))throw Error('Kutup sayısı geçersiz');for(const [k,[lo,hi]] of Object.entries(bounds))if(!Number.isFinite(c[k])||c[k]<lo||c[k]>hi)throw Error('Model aralığı dışında: '+k);return c;}
const z=(re=0,im=0)=>({re:re===0?0:re,im:im===0?0:im}), add=(a,b)=>z(a.re+b.re,a.im+b.im),mul=(a,b)=>z(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re),mag2=a=>a.re*a.re+a.im*a.im,mag=a=>Math.hypot(a.re,a.im),div=(a,b)=>{const d=mag2(b);if(!d)throw Error('Sıfır empedans');return z((a.re*b.re+a.im*b.im)/d,(a.im*b.re-a.re*b.im)/d)},scale=(a,b)=>z(a.re*b,a.im*b);
function synchronous(c){validate(c);return 4*Math.PI*c.frequency/c.poles;}
function solve(c,omega,enabled){validate(c);const ws=synchronous(c);if(typeof enabled!=='boolean'||!Number.isFinite(omega)||omega<0||omega>1e4||(enabled&&omega>ws+1e-9))throw Error('Hız veya enerji durumu geçersiz');const slip=Math.max(0,1-omega/ws),syncRpm=ws*60/(2*Math.PI),rpm=omega*60/(2*Math.PI),X1=c.X1*c.frequency/50,X2=c.X2*c.frequency/50,Xm=c.Xm*c.frequency/50;const vp=enabled?c.voltage/Math.sqrt(3):0;
 const rotorY=div(z(slip),z(c.R2,X2*slip)),shuntY=z(1/c.Rc,-1/Xm),branchY=add(rotorY,shuntY),node=div(z(vp),add(z(1),mul(z(c.R1,X1),branchY))),input=mul(node,branchY),rotor=mul(node,rotorY);const current=mag(input),rotorCurrent=mag(rotor),P=3*vp*input.re,Q=vp===0?0:-3*vp*input.im,S=Math.hypot(P,Q),statorCopper=3*mag2(input)*c.R1,coreLoss=3*mag2(node)/c.Rc,airGap=3*mag2(node)*slip*c.R2/(c.R2*c.R2+(X2*slip)**2),rotorCopper=airGap*slip,mechanical=airGap*(1-slip),torque=airGap/ws;
 return {rpm,syncRpm,slip:omega>ws?null:slip,X1,X2,Xm,voltage:vp,input,node,rotor,current,rotorCurrent,P,Q,S,pf:S?P/S:null,statorCopper,coreLoss,airGap,rotorCopper,mechanical,torque,loadTorque:c.load,frictionTorque:c.B*omega,netTorque:torque-c.load-c.B*omega};}
function step(c,state,enabled,dt){validate(c);if(!state||!Number.isFinite(state.time)||state.time<0||!Number.isFinite(dt)||dt<=0||dt>1||state.time+dt>1e6)throw Error('Sanal zaman adımı geçersiz');solve(c,state.omega,enabled);const ws=synchronous(c);let w=state.omega,left=dt,h=Math.min(.002,dt),iterations=0;const clip=x=>Math.max(0,enabled?Math.min(ws,x):x);const acc=x=>{const t=solve(c,x,enabled).netTorque;return x===0?Math.max(0,t)/c.J:t/c.J;};
 // Step-doubling midpoint error control plus direction guard for stiff torque curves.
 // Do not cross a stable torque balance, and reject a nonconvergent numerical step.
 const mid=(x,t)=>{const a=acc(x),m=clip(x+t*a/2);return {next:clip(x+t*acc(m)),middle:m};};
 while(left>1e-12){if(++iterations>100000)throw Error('Sayısal çözüm yakınsamadı; ayarları daraltın');const a=acc(w);if(Math.abs(a)<=1e-7)break;h=Math.min(h,left);const full=mid(w,h),half=mid(w,h/2),last=mid(half.next,h/2);const end=last.next,err=Math.abs(end-full.next),tol=1e-7+1e-7*Math.max(1,w,end);const guard=[full.middle,full.next,half.middle,half.next,last.middle,end].some(x=>(x-w)*a < -1e-12 || (acc(x)*a < 0 && Math.abs(acc(x))>1e-7));
 if(err>tol||guard){h/=2;if(h<1e-10)throw Error('Sayısal adım yakınsamadı');continue;}w=end;left-=h;if(err<tol/8)h=Math.min(.002,h*2);}
 return {omega:w,time:state.time+dt};}

return Object.freeze({defaults,synchronous,solve,step});});
