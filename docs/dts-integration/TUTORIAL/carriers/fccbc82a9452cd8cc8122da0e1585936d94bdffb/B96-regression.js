(function(w,suffix){"use strict";
const id="digital-logic-apps-src-09",by=w.DTSTutorialLessons.byId,t=by[id],prev=by["digital-logic-apps-src-08"].batch95Analytic;
let count=0;const ok=(c,m)=>{if(!c)throw Error(m);count++},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m),run=x=>new Function("window",suffix)(x);
const snap=Object.fromEntries(Object.entries(by).map(([k,v])=>[k,JSON.stringify(v)])),target=JSON.parse(snap[id]);
ok(!t.batch96Analytic&&t.explanation.includes("15 EI, 10 A0, 9 A1, 7 A2"),"RED old defect");
run(w);const api=t.batch96Analytic;ok(!!api,"GREEN");
for(const [k,v] of Object.entries(by))if(k!==id)eq(JSON.stringify(v),snap[k],"neighbor "+k);
for(const k of Object.keys(target))if(!["explanation","beginnerSteps","quiz"].includes(k))eq(t[k],target[k],"protected "+k);
ok(by["digital-logic-apps-src-08"].batch95Analytic===prev,"B95 API identity");
ok(!t.explanation.includes("15 EI")&&!t.beginnerSteps.some(s=>s.includes("15 EI")),"pin repair");
eq(api.pins,{EI:5,A2:6,A1:7,A0:9,GS:14,EO:15,VCC:16,GND:8,I0:10,I1:11,I2:12,I3:13,I4:1,I5:2,I6:3,I7:4},"TI pins");
eq(t.quiz,{...target.quiz,question:"EI=0, I3 ve I6 etkin, diğerleri pasifken kod A2A1A0 nedir?"},"quiz clarified");
const rows=[];for(let e=0;e<2;e++)for(let m=0;m<256;m++){const bits=Array.from({length:8},(_,i)=>(m>>i)&1),i=bits.lastIndexOf(0),mode=e?"DISABLED":i<0?"NO_INPUT":"ACTIVE",code=mode==="ACTIVE"?["111","110","101","100","011","010","001","000"][i]:"111";rows.push({in:[e,...bits],out:{selected:mode==="ACTIVE"?i:null,mode,A2:+code[0],A1:+code[1],A0:+code[2],GS:mode==="ACTIVE"?0:1,EO:mode==="NO_INPUT"?0:1}})}
const keys=["A2","A1","A0","GS","EO"],sort=a=>a.map(JSON.stringify).sort();
for(let k=0;k<19683;k++){let q=k;const v=Array.from({length:9},()=>{const a=[0,1,null][q%3];q=Math.floor(q/3);return a});const exp=[...new Map(rows.filter(row=>row.in.every((b,i)=>v[i]===null||v[i]===b)).map(row=>[JSON.stringify(row.out),row.out])).values()],got=api.observe(...v);
eq(sort(got.possibilities),sort(exp),"ternary joint states "+k);eq(got.outputs,Object.fromEntries(keys.map(x=>[x,exp.every(a=>a[x]===exp[0][x])?exp[0][x]:null])),"ternary consensus "+k);
eq(got.determinate,exp.length===1,"determinate "+k);
if(k%17===0){const obs=keys.map(x=>exp[0][x]);eq(api.compare(obs,...v).status,exp.length===1?"MATCH":"UNDETERMINED","observation "+k);}
}
eq(api.compare([1,1,1,0,0],0,...Array(8).fill(null)).status,"MISMATCH","impossible combined observation");
for(const bad of [undefined,true,"0",2,NaN,{},[]]){let threw=false;try{api.observe(bad,...Array(8).fill(1))}catch(e){threw=e instanceof RangeError}ok(threw,"invalid EI");threw=false;try{api.observe(0,bad,...Array(7).fill(1))}catch(e){threw=e instanceof RangeError}ok(threw,"invalid input")}
for(const v of [[],Array(7).fill(1),Array(9).fill(1)]){let threw=false;try{api.observe(0,...v)}catch(e){threw=e instanceof RangeError}ok(threw,"arity")}
for(const v of [null,[],Array(5),[0,0,0,0,2]]){let threw=false;try{api.compare(v,0,...Array(8).fill(1))}catch(e){threw=e instanceof RangeError}ok(threw,"observation validation")}
const res=api.observe(null,...Array(8).fill(null));ok([api,api.pins,res,res.outputs,res.possibilities,...res.possibilities].every(Object.isFrozen),"deep freeze");
run(w);ok(t.batch96Analytic===api,"idempotence");
for(const change of [x=>x.kind="wiring",x=>x.project.wires.push({}),x=>x.quiz.answer=1,x=>x.explanation="",x=>x.beginnerSteps=[]]){const c=JSON.parse(snap[id]);change(c);run({DTSTutorialLessons:{byId:{[id]:c}}});ok(!c.batch96Analytic,"fail closed")}
return count;
})