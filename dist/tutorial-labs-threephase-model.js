/* DTS LAB VISUAL08-B: ideal balanced, no-load, isolated three-phase transformer.
   Voltage vectors are RMS, positive sequence L1,L2,L3; dot-to-undot on each limb.
   No physical equipment control or real transformer certification. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabThreePhase=api})(typeof window==='object'?window:globalThis,function(){'use strict';
const L=['L1','L2','L3'],O=['a','b','c'],P=[['U1','U2'],['V1','V2'],['W1','W2']],S=[['u1','u2'],['v1','v2'],['w1','w2']];
const pins=Object.freeze([...L,...P.flat(),...S.flat(),...O,'n']);
const ensure=(ok,msg)=>{if(!ok)throw Error(msg)},distinct=x=>new Set(x).size===x.length,key=(a,b)=>[a,b].sort().join('|');
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),mag=v=>Math.hypot(...v),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
const fail=reason=>({ready:false,reason,primary:null,secondary:null,group:null,clock:null,outputVolts:null,neutralVolts:null,primaryLineVectors:[],lineVectors:[]});
function nets(wires){const parent=new Map(pins.map(p=>[p,p]));function find(p){while(parent.get(p)!==p)p=parent.get(p);return p}for(const w of wires)parent.set(find(w.a),find(w.b));return new Map(pins.map(p=>[p,find(p)]))}
// Every winding must span two different nets. A star has a unique common net,
// with identical dot orientation; a delta is a consistently oriented closed cycle.
function topology(ws,lines){if(ws.some(([a,b])=>a===b))return null;const all=new Set(ws.flat()),ls=new Set(lines),extra=[...all].filter(x=>!ls.has(x));if(lines.some(l=>!all.has(l)))return null;
if(extra.length===1){const common=extra[0];if([0,1].some(i=>ws.every(w=>w[i]===common)&&distinct(ws.map(w=>w[1-i]))&&ws.every(w=>ls.has(w[1-i]))))return {type:'Y',common}}
if(extra.length===0&&distinct(ws.map(w=>key(...w)))&&lines.every(l=>ws.filter(w=>w[0]===l).length===1&&ws.filter(w=>w[1]===l).length===1))return {type:'D',common:null};return null}
function inspect(wires,supply){const n=nets(wires),p=L.map(x=>n.get(x)),o=O.map(x=>n.get(x)),pw=P.map(w=>w.map(x=>n.get(x))),sw=S.map(w=>w.map(x=>n.get(x))),nn=n.get('n');
if(!distinct(p))return fail('source-short');
if([...p,...pw.flat()].some(x=>[...o,...sw.flat(),nn].includes(x)))return fail('isolation');
if(!distinct(o))return fail('output-short');if([...pw,...sw].some(([a,b])=>a===b))return fail('winding-short');
const pt=topology(pw,p),st=topology(sw,o);if(!pt||!st)return fail('topology');const nLinked=wires.some(w=>w.a==='n'||w.b==='n');if(nLinked&&(st.type!=='Y'||nn!==st.common))return fail('neutral-invalid');
const phase=supply/Math.sqrt(3),pv=new Map(p.map((id,i)=>[id,[phase*Math.cos(-i*2*Math.PI/3),phase*Math.sin(-i*2*Math.PI/3)]]));if(pt.common!==null)pv.set(pt.common,[0,0]);
const induced=pw.map(([a,b])=>mul(sub(pv.get(a),pv.get(b)),.1)); // 10:1 winding turns ratio
// Solve V(dot)-V(undot)=E per limb using conductor nets, never a selected group.
const sv=new Map([[o[0],[0,0]]]),tol=1e-8*Math.max(1,supply);for(let pass=0;pass<4;pass++)for(const [i,[a,b]] of sw.entries()){if(sv.has(a)&&sv.has(b)){if(mag(sub(sub(sv.get(a),sv.get(b)),induced[i]))>tol)return fail('polarity')}else if(sv.has(a))sv.set(b,sub(sv.get(a),induced[i]));else if(sv.has(b))sv.set(a,add(sv.get(b),induced[i]));}
if(o.some(x=>!sv.has(x)))return fail('topology');const vectors=(ids,potentials)=>ids.map((x,i)=>sub(potentials.get(x),potentials.get(ids[(i+1)%3])));const primaryLineVectors=vectors(p,pv),lineVectors=vectors(o,sv),outputVolts=mag(lineVectors[0]);if(outputVolts<tol||lineVectors.some(v=>Math.abs(mag(v)-outputVolts)>tol))return fail('polarity');if(cross(lineVectors[0],lineVectors[1])>=0)return fail('sequence');
const delta=Math.atan2(lineVectors[0][1],lineVectors[0][0])-Math.atan2(primaryLineVectors[0][1],primaryLineVectors[0][0]),clockFloat=(((-delta*180/Math.PI/30)%12)+12)%12,clock=Math.round(clockFloat)%12;if(Math.abs(clockFloat-Math.round(clockFloat))>1e-8)return fail('polarity');
return {ready:true,reason:'ready',primary:pt.type,secondary:st.type,group:pt.type+st.type.toLowerCase()+(nLinked?'n':'')+clock,clock,outputVolts,neutralVolts:nLinked?mag(sub(sv.get(o[0]),sv.get(nn))):null,primaryLineVectors,lineVectors,primaryWindingVolts:mag(sub(pv.get(pw[0][0]),pv.get(pw[0][1]))),secondaryWindingVolts:mag(induced[0])};}
class Workbench{#w=[];#next=1;#energy=false;#supply=400;get terminals(){return pins.slice()}get wires(){return this.#w.map(x=>({...x}))}get energized(){return this.#energy}get config(){return {supply:this.#supply}}#edit(){ensure(!this.#energy,'Önce sanal enerjiyi kesin.')}configure(patch){this.#edit();ensure(patch&&typeof patch==='object'&&!Array.isArray(patch)&&Object.keys(patch).length===1&&Object.hasOwn(patch,'supply')&&[230,400,690].includes(patch.supply),'Geçersiz sanal hat gerilimi');this.#supply=patch.supply}connect(a,b){this.#edit();ensure(a!==b&&pins.includes(a)&&pins.includes(b),'Geçersiz terminal');ensure(!this.#w.some(w=>key(w.a,w.b)===key(a,b)),'İletken zaten bağlı');const id='w'+this.#next++;this.#w.push({id,a,b});return id}disconnect(id){this.#edit();ensure(this.#w.some(w=>w.id===id),'İletken bulunamadı');this.#w=this.#w.filter(w=>w.id!==id)}reset(){this.#edit();this.#w=[];this.#next=1}inspect(){return inspect(this.#w,this.#supply)}start(){if(!this.inspect().ready)return false;this.#energy=true;return true}stop(){this.#energy=false}status(){const r=this.inspect();return {...r,energized:this.#energy,measuredOutputVolts:this.#energy?r.outputVolts:null,measuredNeutralVolts:this.#energy?r.neutralVolts:null}}}
return Object.freeze({Workbench});});
