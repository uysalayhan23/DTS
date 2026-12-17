'use strict';
function verify(G,M){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;},near=(a,b)=>Math.abs(a-b)<1e-9;
 const a=G.mesh(),b=G.mesh(1);
 check(a.length===b.length&&a.length>1000,'mesh faces');
 check(a.filter(f=>f.part==='core').length===16*4*6,'lamination faces');
 check(a.filter(f=>f.part==='primary').length===12*4*6&&a.filter(f=>f.part==='secondary').length===12*4*6,'coil faces');
 check(a.filter(f=>f.part==='terminal').length===24,'four posts');
 check(a.every(f=>f.vertices.length===4&&f.vertices.flat().every(Number.isFinite)),'finite geometry');
 let shifted=0;
 for(let i=0;i<a.length;i++){
  const f=a[i],g=b[i];check(f.part===g.part,'stable part order');
  if(f.part==='core')check(JSON.stringify(f)===JSON.stringify(g),'fixed core');
  else{const sign=f.vertices[0][0]<0?-1:1;check(f.vertices.every((v,j)=>near(g.vertices[j][0]-v[0],sign*1.25)&&near(g.vertices[j][1],v[1])&&near(g.vertices[j][2],v[2])),'rigid lateral separation');shifted++;}
 }
 for(const yaw of [-180,-90,0,45,90,180])for(const pitch of [5,25,65]){
  const p=G.project(a,yaw,pitch);check(p.length===a.length&&p.every(f=>Number.isFinite(f.depth)&&f.points.flat().every(Number.isFinite)),'projection');
  check(p.every((f,i)=>i===0||f.depth>=p[i-1].depth),'depth ordering');
  const pos=G.fluxPath(1,yaw,pitch),neg=G.fluxPath(-1,yaw,pitch);check(JSON.stringify(pos)===JSON.stringify(neg.slice().reverse()),'reverse loop');check(JSON.stringify(pos[0])===JSON.stringify(pos.at(-1)),'closed path');
 }
 for(const mode of ['nonlinear','linear','ideal'])for(const frequency of [25,50]){
  const c={...M.defaults,mode,frequency},r=M.solve(c);
  for(const u of [0,.125,.25,.5,.75,1]){
   const s=M.sample(c,r,u),v=G.flux(c,r,s,true);
   check(v.active&&v.b===s.b&&v.flux===s.flux&&v.current===s.current,'authoritative sample');
   check(v.direction===Math.sign(s.b)&&v.saturated===(mode==='nonlinear'&&Math.abs(s.b)>c.knee),'actual state');
   check(v.strength>=0&&v.strength<=1,'relative strength');
  }
 }
 const off=G.flux(null,null,null,false);check(!off.active&&off.b===null&&off.direction===0&&G.fluxPath(0,25,20).length===0,'off clears');
 for(const x of [-1,2,NaN]){let threw=false;try{G.mesh(x)}catch{threw=true}check(threw,'reject invalid explode');}
 return {assertions:n,faces:a.length,laminations:16,shifted};
}
if(typeof module!=='undefined'&&module.exports)console.log(JSON.stringify(verify(require('../dist/tutorial-labs-transformer-mesh-model.js'),require('../dist/tutorial-labs-magnetics-model.js'))));
