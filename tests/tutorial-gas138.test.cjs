const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","library.js","electronics-library-v119.js","arduino-library.js","components.js","device-behavior.js","v20.js","acs800.js","simulation.js","arduino-runtime.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(root){
 const A=root.DTSArduino,L=root.DTSTutorialLessons,defs=Object.fromEntries(root.COMPONENT_LIBRARY.map(d=>[d.id,d])),l=L.byId['sensor-analog-apps-outline-138'],q=JSON.parse(JSON.stringify(l.project)),s=q.components.find(c=>c.id==='gas'),b=q.components.find(c=>c.id==='board'),ps=q.components.find(c=>c.id==='ps'),w=q.wires.slice();let pass=0,now=0;
 const ck=(n,v)=>{if(!v)throw Error(n);pass++},tick=()=>{for(let i=0;i<8;i++)A.tick(q,defs,{now:now+=100})},m=()=>b._gas138;
 ck('MQ2 catalog not proximity',defs[s.typeId].id==='arduino-mq2'&&q.components.length===3);
 ck('five real wire steps',q.wires.length===5&&l.steps.length===5&&w.every(w=>[w.from,w.to].every(e=>defs[q.components.find(c=>c.id===e.c).typeId].pins.some(p=>p.id===e.p))));
 ck('sketch verifies',A.verify(b.arduinoSketch).ok);
 tick();ck('zero stimulus ratio',m().valid&&m().ratio===4);ck('1V ADC205',m().voltage===1&&m().adc===205);ck('LED off',b._arduinoPins.D13===0);
 s.gasStimulus=40;tick();ck('intermediate ratio and voltage',m().ratio===2.5&&Math.abs(m().voltage-5/3.5)<1e-9&&m().adc===292);
 s.gasStimulus=79;tick();ck('below threshold',m().adc<512&&b._arduinoPins.D13===0);
 s.gasStimulus=80;tick();ck('2.5V ADC512 threshold',m().voltage===2.5&&m().adc===512&&b._arduinoPins.D13===255);
 s.gasStimulus=100;tick();ck('4V ADC818',m().ratio===.25&&m().voltage===4&&m().adc===818&&b._arduinoPins.D13===255);
 for(const wire of w){q.wires=w.filter(x=>x!==wire);tick();ck('open '+wire.id,!m().valid&&m().adc===null&&b._arduinoPins.D13===0&&b._arduinoStatus==='HATA');}
 q.wires=w;tick();ck('recovery',m().valid&&m().adc===818&&b._arduinoPins.D13===255);
 ps.dcVoltage=0;tick();ck('zero supply',!m().valid);ps.dcVoltage=5;
 q.wires=[...w,{from:{c:'gas',p:'AO'},to:{c:'ps',p:'P'}}];tick();ck('short signal rejected',!m().valid);
 q.wires=w;s.gasStimulus=101;tick();ck('out of range rejected',!m().valid);
 s.gasStimulus=0;tick();ck('valid recovery low',m().valid&&m().adc===205&&b._arduinoPins.D13===0);
 A.clear(q);ck('clear measurement',!('_gas138' in b)&&!('_gas138' in s));
 return pass;
}
console.log(check(root)+' MQ2 chemical checks PASS');
