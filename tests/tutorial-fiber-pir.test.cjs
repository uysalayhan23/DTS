const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js','sensors.js','library.js','arduino-library.js','components.js','device-behavior.js','v20.js','acs800.js','simulation.js','arduino-runtime.js'])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(L,S,A,lib){
 let pass=0;const ck=(n,v)=>{if(!v)throw Error(n);pass++},ep=(c,p)=>({c,p}),defs=Object.fromEntries(lib.map(d=>[d.id,d]));
 const f=L.byId['sensor-analog-apps-outline-067'],p=JSON.parse(JSON.stringify(f.project)),s=p.components.find(x=>x.id==='s'),d=defs[s.typeId];
 ck('fiber actual catalog',d.id==='sensor-fiber'&&d.pins.length===3);
 ck('fiber four wires',p.wires.length===4&&f.steps.length===4&&S.proximityWiring(p));
 ck('fiber far OFF',!S.actuated(s,d));s.sensing.distance=20;ck('fiber near return',S.detect(s,d).lightReturned&&S.actuated(s,d));
 ck('fiber not barrier',!S.detect(s,d).beamInterrupted);ck('fiber guide graphic',S.markup(s,d).includes('data-fiber-guides'));
 s.sensing.target='none';s.state=true;ck('fiber no stale manual state',!S.actuated(s,d)&&!S.markup(s,d).includes('data-sensor-target'));
 ck('fiber bridge rejected',!S.proximityWiring(p,ep('s','BK'),ep('g1','P')));
 const l=L.byId['sensor-analog-apps-outline-135'],q=JSON.parse(JSON.stringify(l.project)),b=q.components.find(x=>x.id==='board'),pir=q.components.find(x=>x.id==='pir'),ps=q.components.find(x=>x.id==='ps'),orig=q.wires.slice();
 ck('PIR catalog model',defs[pir.typeId].model==='HC-SR501');ck('PIR five wires valid pins',q.wires.length===5&&l.steps.length===5&&q.wires.every(w=>[w.from,w.to].every(e=>defs[q.components.find(c=>c.id===e.c).typeId].pins.some(p=>p.id===e.p))));
 ck('sketch verified',A.verify(b.arduinoSketch).ok);
 let now=1000;const tick=()=>{for(let i=0;i<5;i++)A.tick(q,defs,{now:now+=10});};
 tick();ck('PIR idle valid LOW',b._pirInputValid===true&&b._arduinoPins.D13===0);
 pir.state=true;tick();ck('PIR motion HIGH',b._arduinoPins.D13>0);
 q.wires=orig.filter(w=>w.from.p!=='OUT');tick();ck('PIR open OUT LOW fault',b._pirInputValid===false&&b._arduinoPins.D13===0&&b._arduinoStatus==='HATA');
 q.wires=orig;tick();ck('PIR restored HIGH',b._pirInputValid===true&&b._arduinoPins.D13>0);
 q.wires=orig.filter(w=>!(w.to.c==='pir'&&w.to.p==='VCC'));tick();ck('PIR open VCC LOW fault',b._pirInputValid===false&&b._arduinoPins.D13===0);
 q.wires=orig;ps.dcVoltage=0;tick();ck('PIR zero supply LOW fault',b._pirInputValid===false&&b._arduinoPins.D13===0);
 ps.dcVoltage=5;q.wires=[...orig,{from:ep('pir','OUT'),to:ep('ps','P')}];tick();ck('PIR forced signal LOW fault',b._pirInputValid===false&&b._arduinoPins.D13===0);
 q.wires=orig;pir.state=false;tick();ck('PIR recovered idle',b._pirInputValid===true&&b._arduinoPins.D13===0);
 return pass;
}
console.log(check(root.DTSTutorialLessons,root.CCSSensors,root.DTSArduino,root.COMPONENT_LIBRARY)+' fiber/PIR checks PASS');
