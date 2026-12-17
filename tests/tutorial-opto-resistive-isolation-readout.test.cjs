'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const QA=require('../scripts/qa-tutorial-1655-simulation-v11920.cjs'),Native=require('../dist/simulation.js');
const L=QA.curriculum(),defs=QA.catalog(),fresh=()=>structuredClone(L.byId['electronic-switching-src-18'].project);
const src=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8'),code=src.match(/\/\/ DTS_OPTO_ISOLATION_READOUT_START([\s\S]*?)\/\/ DTS_OPTO_ISOLATION_READOUT_END/)[1],readout=new Function(code+';return optoIsolationReadout')();
const part=(p,id)=>p.components.find(c=>c.id===id),run=p=>Native.solveSc18OptocouplerCycle(p,defs,{now:1000});
const add=(p,a,b)=>{const [c,ap]=a.split('/'),[d,bp]=b.split('/');p.wires.push({id:'opto-extra-'+p.wires.length,from:{c,p:ap},to:{c:d,p:bp},role:'SIGNAL',color:'#8b5cf6',size:'1.5',points:[]});};
const resistor=(p,id)=>p.components.push({...structuredClone(part(p,'rin')),id,ref:id,resistance:1000000});
test('TLP521 valid native OFF and ON readout, STOP hides stale measurements',()=>{
 const p=fresh();for(const state of [false,true,false]){
  part(p,'sg').state=state;const x=run(p);assert.equal(x.verified,true);assert.equal(x.isolated,true);
  assert.ok(Math.abs(x.collectorVoltageV-(state?.2:5))<1e-8);
  assert.equal(readout(p,true,true).rows.length,5);
 }
 Native.clear(p);assert.equal(readout(p,false,true).rows.length,0);
});
test('every indirect single-resistor cross-domain bridge invalidates the virtual optical result',()=>{
 for(const a of ['g1/P','sg/14','rin/2','g1/M'])for(const b of ['g2/P','rout/2','g2/M']){
  const p=fresh();part(p,'sg').state=true;resistor(p,'rb');add(p,a,'rb/1');add(p,'rb/2',b);
  const x=run(p);assert.equal(x.verified,false,a+'>'+b);assert.equal(x.isolated,false);assert.equal(x.collectorCurrentA,0);
  assert.equal(readout(p,true,true).rows.length,0);assert.match(readout(p,true,true).status,/İzolasyon bozuldu/);
 }
});
test('multi-resistor chain breaks isolation, a dangling resistor does not',()=>{
 const p=fresh();resistor(p,'ra');resistor(p,'rb');add(p,'g1/P','ra/1');add(p,'ra/2','rb/1');add(p,'rb/2','g2/M');assert.equal(run(p).isolated,false);
 const q=fresh();resistor(q,'ra');add(q,'g1/P','ra/1');assert.equal(run(q).verified,true);
});
