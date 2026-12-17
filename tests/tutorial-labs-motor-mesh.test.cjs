'use strict';
function verify(G){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const a=G.mesh(0,0),b=G.mesh(37,0),c=G.mesh(0,1);
 check(a.length>900&&a.length===b.length&&a.length===c.length,'mesh count');
 for(const part of ['stator','rotor','shaft','bars','rings','winding'])check(a.some(f=>f.part===part),'part '+part);
 check(a.every(f=>f.vertices.length===4&&f.vertices.every(v=>v.length===3&&v.every(Number.isFinite))),'finite 3d geometry');
 for(let i=0;i<a.length;i++){
  const f=a[i],fixed=['stator','winding'].includes(f.part);
  if(fixed)check(JSON.stringify(f)===JSON.stringify(b[i])&&JSON.stringify(f)===JSON.stringify(c[i]),'fixed stator');
  else for(let j=0;j<4;j++)check(Math.abs(c[i].vertices[j][2]-f.vertices[j][2]-2.4)<1e-10,'axial separation');
 }
 check(a.some((f,i)=>f.part==='bars'&&JSON.stringify(f)!==JSON.stringify(b[i])),'cage turns');
 for(const yaw of [-180,-90,0,45,90,180])for(const pitch of [5,25,65]){
  const q=G.project(a,yaw,pitch);check(q.length>0&&q.every(f=>Number.isFinite(f.depth)&&f.points.flat().every(Number.isFinite)),'valid projection');
  check(q.every((f,i)=>i===0||f.depth>=q[i-1].depth),'depth order');
 }
 for(const bad of [[NaN,0],[0,-1],[0,2]]){let threw=false;try{G.mesh(...bad)}catch{threw=true}check(threw,'invalid view');}
 return {assertions:n,faces:a.length,drawn:G.project(a,45,25).length};
}
if(typeof module!=='undefined'&&module.exports)console.log(JSON.stringify(verify(require('../dist/tutorial-labs-motor-mesh-model.js'))));
