'use strict';
function verify(R,M,T){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const near=(a,b)=>Math.abs(a-b)<1e-9;
 const p=R.camera(0,25,'perspective'),o=R.camera(0,25,'orthographic');
 check(near(p.flatten([1,0,2])[0],1.25),'near perspective magnification');
 check(near(p.flatten([1,0,-2])[0],1/1.2),'far perspective reduction');
 check(near(o.flatten([1,0,2])[0],o.flatten([1,0,-2])[0]),'orthographic depth independence');
 const sample=[1,2,-.3];check(JSON.stringify(p.point(sample))===JSON.stringify(p.flatten(p.transform(sample))),'single overlay projection');
 for(const [mesh,label] of [[M.mesh(37,1,true),'motor'],[T.mesh(1,true),'transformer']]){
  const original=JSON.stringify(mesh);
  for(const mode of ['perspective','orthographic'])for(const yaw of [-180,-90,0,45,90,180])for(const pitch of [5,25,65]){
   const q=R.project(mesh,yaw,pitch,mode);
   check(q.length===mesh.length,'face preservation '+label);
   check(q.every(f=>Number.isFinite(f.depth)&&f.points.flat().every(Number.isFinite)),'finite projection');
   check(q.every((f,i)=>!i||f.depth>=q[i-1].depth),'depth order');
   check(q.every(f=>/^rgb\(\d+,\d+,\d+\)$/.test(f.color)&&f.color.match(/\d+/g).every(v=>+v<=255)),'color range');
  }
  check(JSON.stringify(mesh)===original,'unchanged geometry');
 }
 for(const part of ['shaft','ball','stator','bars','core','primary','insulation','nut']){
  const a=R.shade(part,[0,0,1],[0,0,0],10),b=R.shade(part,[1,0,0],[0,0,0],10);
  check(a!==b,'orientation lighting '+part);
 }
 for(const fn of [()=>R.camera(NaN,25),()=>R.camera(0,90),()=>R.camera(0,25,'bad'),()=>p.flatten([0,0,10])]){let threw=false;try{fn()}catch{threw=true}check(threw,'invalid rejected');}
 return n;
}
if(typeof module!=='undefined'&&module.exports){const p='../dist/tutorial-labs-';console.log('LAB mesh rendering assertions: '+verify(require(p+'mesh-render.js'),require(p+'motor-mesh-model.js'),require(p+'transformer-mesh-model.js')));}
