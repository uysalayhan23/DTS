(function(root){'use strict';
const old=typeof module==='object'&&module.exports?require('./sensor-lab-sen14r11-model.js'):root.SEN14R11;
const dt=.05,duration=80;
const types={pt:{D:.006,d:.004,Ce:.11,Ch:2.4,contact:18,k:16},tc:{D:.003,d:.002,Ce:.025,Ch:1.5,contact:8,k:16}};
function geometry(p,kind){const a=types[kind],L=p.depth/1000,area=Math.PI*a.D*L+Math.PI*a.D*a.D/4,metal=Math.PI*(a.D*a.D-a.d*a.d)/4,k=p.k??a.k;
 const conv=1/(p.h*area),wall=Math.log(a.D/a.d)/(2*Math.PI*k*L),stem=L/(k*metal),contact=p[kind+'Contact']??a.contact;
 return {L,area,conv,wall,stem,contact,Gp:1/(conv+wall),Ge:1/contact,Gh:1/stem,Ga:.045,Cs:metal*L*3.8e6,Ce:a.Ce,Ch:a.Ch};}
function flux(g,ts,te,th,process,ambient,power){return {process:g.Gp*(process-ts),element:g.Ge*(ts-te),stem:g.Gh*(ts-th),ambient:g.Ga*(th-ambient),power};}
function update(g,x,process,ambient,power,step=dt){ // backward Euler; eliminate two branch nodes; heat balance preserved
 const a=g.Cs/step,b=g.Ce/step,c=g.Ch/step;
 const be=b+g.Ge,ch=c+g.Gh+g.Ga;
 const eb=b*x[1]+power,hb=c*x[2]+g.Ga*ambient;
 const s=(a*x[0]+g.Gp*process+g.Ge*eb/be+g.Gh*hb/ch)/(a+g.Gp+g.Ge+g.Gh-g.Ge*g.Ge/be-g.Gh*g.Gh/ch);
 return [s,(eb+g.Ge*s)/be,(hb+g.Gh*s)/ch];}
const defaults={ambient:25,start:25,end:180,depth:35,h:300,k:16,ptContact:18,tcContact:8,exc:2,openPt:false,openTc:false,profile:'step'};
function simulate(input={}){const p={...defaults,...input};if(![p.depth,p.h,p.k,p.ptContact,p.tcContact,p.exc,p.start,p.end,p.ambient].every(Number.isFinite)||p.depth<=0||p.h<=0||p.k<=0||p.ptContact<=0||p.tcContact<=0||p.exc<0||[p.start,p.end,p.ambient].some(x=>x<0||x>300))throw RangeError('Model parametresi');
 const g={pt:geometry(p,'pt'),tc:geometry(p,'tc')},state={pt:[p.start,p.start,p.start],tc:[p.start,p.start,p.start]},rows=[];
 const target=t=>t<2?p.start:p.profile==='ramp'?p.start+(p.end-p.start)*Math.min(1,(t-2)/20):p.end;
 for(let n=0;n<=Math.round(duration/dt);n++){const t=n*dt,process=target(t),row={t,process};for(const kind of ['pt','tc']){const x=state[kind],a=g[kind],open=kind==='pt'?p.openPt:p.openTc,prev=x.slice(),power=kind==='pt'&&!open?p.exc*p.exc*old.R(x[1])/1e6:0; // W, mA² Ω / 1e6
 if(n)state[kind]=update(a,x,process,p.ambient,power);const [sheath,element,head]=state[kind],q=flux(a,sheath,element,head,process,p.ambient,power),stored=n?(a.Cs*(sheath-prev[0])+a.Ce*(element-prev[1])+a.Ch*(head-prev[2]))/dt:null;
 const valid=!open&&(kind!=='pt'||p.exc>0),signal=!valid?null:kind==='pt'?old.R(element):old.emf(element)-old.emf(head),read=!valid?null:kind==='pt'?old.T(signal):old.inv(signal+old.emf(head));row[kind]={sheath,element,head,q,signal,read,error:read===null?null:read-process,energyResidual:stored===null?null:stored-(q.process-q.ambient+power)};
 }rows.push(row);}return {p,g,rows};}
function stats(sim,kind){const {rows,p}=sim,span=p.end-p.start,last=rows.at(-1)[kind];if(last.read===null)return {t63:null,t90:null,finalError:null};const crossing=f=>span===0?null:rows.find(r=>r.t>=2&&r[kind].read!==null&&(r[kind].read-p.start)/span>=f)?.t??null;return {t63:crossing(.632),t90:crossing(.9),finalError:last.error};}
const api={dt,duration,defaults,geometry,flux,update,simulate,stats};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN14R13=api;})(globalThis);
