'use strict';
function verify(M,T,G){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 for(const [kind,api,argsA,argsB,argsC] of [['motor',M,[0,0],[0,0,true],[0,1,true]],['transformer',T,[0],[0,true],[1,true]]]){
  const old=api.mesh(...argsA),a=api.mesh(...argsB),b=api.mesh(...argsC),parts=G.parts(kind),ids=new Set(parts.map(p=>p.id));
  check(a.length>old.length&&a.length===b.length,'added detail');
  check(a.every(f=>ids.has(f.part)&&f.vertices.flat().every(Number.isFinite)),'finite named geometry');
  check(parts.every(p=>a.some(f=>f.part===p.id)),'all parts present');
  for(const p of parts)for(const q of parts){
   const focus=G.appearance(q.id,p.id,false),only=G.appearance(q.id,p.id,true);
   check(focus.visible&&focus.opacity===(p.id===q.id?1:.16),'focus');
   check(only.visible===(p.id===q.id)&&only.highlight===(p.id===q.id),'isolation');
  }
  for(const yaw of [-180,-90,0,45,90,180])for(const pitch of [5,25,65]){
   const f=api.project(a,yaw,pitch);check(f.length===a.length&&f.every(x=>x.points.flat().every(Number.isFinite)&&!x.color.includes('NaN')),'projection');
  }
  check(G.appearance(parts[0].id,'',true).visible,'reset');
  const details=kind==='motor'?['bearing','ball']:['washer','nut'];
  for(const id of details){
   const indices=a.map((f,i)=>f.part===id?i:-1).filter(i=>i>=0);
   check(indices.length>0,'detail '+id);
   for(const i of indices)check(a[i].vertices.every((v,j)=>kind==='motor'?Math.abs(b[i].vertices[j][2]-v[2]-2.4)<1e-9:Math.abs(b[i].vertices[j][0]-v[0]-Math.sign(v[0])*1.25)<1e-9),'detail moves rigidly');
  }
 }
 return {assertions:n,motor:M.mesh(0,0,true).length,transformer:T.mesh(0,true).length};
}
if(typeof module!=='undefined'&&module.exports){const p='../dist/tutorial-labs-';console.log(JSON.stringify(verify(require(p+'motor-mesh-model.js'),require(p+'transformer-mesh-model.js'),require(p+'mesh-guide.js'))));}
