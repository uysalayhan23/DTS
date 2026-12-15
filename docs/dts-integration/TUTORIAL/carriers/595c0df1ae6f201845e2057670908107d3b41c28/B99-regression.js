function regression(window,suffix){
const by=window.DTSTutorialLessons.byId,id="digital-logic-apps-src-12",l=by[id],json=JSON.stringify,prior=Object.fromEntries(Object.entries(by).map(([k,v])=>[k,json(v)])),p98=by["digital-logic-apps-src-11"].batch98Analytic;let n=0;
const check=(v,msg)=>{if(!v)throw Error(msg);n++};const eq=(a,b,msg)=>check(json(a)===json(b),msg);
check(!l.batch99Analytic,"RED");new Function("window",suffix)(window);const f=l.batch99Analytic;check(!!f,"GREEN");
for(const [k,v] of Object.entries(by))if(k!==id)check(json(v)===prior[k],"other lesson "+k);
const copy={...l};delete copy.batch99Analytic;copy.explanation=JSON.parse(prior[id]).explanation;eq(copy,JSON.parse(prior[id]),"protected fields");check(by["digital-logic-apps-src-11"].batch98Analytic===p98,"B98 identity");
const tern=[0,1,null],matches=(a,b)=>a===null||a===b;
const expected=(g,c,b,a,d)=>{const addresses=[],ys=new Set();if(matches(g,1))ys.add(0);if(matches(g,0))for(let i=0;i<8;i++){const s=i.toString(2).padStart(3,"0").split("").map(Number);if([c,b,a].every((x,j)=>matches(x,s[j]))){addresses.push(i);for(const y of [0,1])if(matches(d[i],y))ys.add(y)}}const pairs=[...ys].sort().map(y=>[y,1-y]);return {outputs:{Y:pairs.length===1?pairs[0][0]:null,W:pairs.length===1?pairs[0][1]:null},possibilities:pairs,possibleSelectedInputs:addresses,selectedInput:g===0&&addresses.length===1?addresses[0]:null,possiblyDisabled:g!==0,determinate:pairs.length===1}};
let concrete=0,partial=0;
for(const g of tern)for(const c of tern)for(const b of tern)for(const a of tern)for(let mask=0;mask<256;mask++){
const d=Array.from({length:8},(_,i)=>(mask>>i)&1);eq(f.observe(g,c,b,a,d),expected(g,c,b,a,d),"binary data "+[g,c,b,a,mask]);if([g,c,b,a].includes(null))partial++;else concrete++;
}
for(const g of tern)for(const c of tern)for(const b of tern)for(const a of tern)for(let mask=0;mask<81;mask++){const d=Array.from({length:8},(_,i)=>tern[Math.floor(mask/3**(i%4))%3]);const r=f.observe(g,c,b,a,d);eq(r,expected(g,c,b,a,d),"ternary data");for(const y of tern)for(const z of tern){const ok=r.possibilities.some(p=>matches(y,p[0])&&matches(z,p[1]));eq(f.compare([y,z],g,c,b,a,d).status,!ok?"MISMATCH":r.determinate&&y!==null&&z!==null?"MATCH":"UNDETERMINED","joint output");}partial++}
const d=Array(8).fill(null),r=f.observe(null,null,null,null,d);check(Object.isFrozen(f)&&Object.isFrozen(f.pins)&&Object.isFrozen(r)&&Object.isFrozen(r.outputs)&&Object.isFrozen(r.possibilities)&&r.possibilities.every(Object.isFrozen)&&Object.isFrozen(r.possibleSelectedInputs),"freeze");eq(Object.values(f.pins).sort((a,b)=>a-b),Array.from({length:16},(_,i)=>i+1),"pin bijection");
for(const args of [[0,0,0,0],[2,0,0,0,d],[0,0,0,0,Array(8)],[0,0,0,0,[]],[0,0,0,0,Array(8).fill("1")]]){let threw=false;try{f.observe(...args)}catch(e){threw=e instanceof RangeError}check(threw,"invalid")}
const old=l.explanation;new Function("window",suffix)(window);check(l.batch99Analytic===f&&l.explanation===old,"idempotent");
for(const field of ["project","quiz","explanation","beginnerSteps","kind"]){const bad=JSON.parse(prior[id]);bad[field]=null;new Function("window",suffix)({DTSTutorialLessons:{byId:{[id]:bad}}});check(!bad.batch99Analytic,"guard "+field)}
return {assertions:n,concrete,partial,otherLessons:Object.keys(by).length-1};
}