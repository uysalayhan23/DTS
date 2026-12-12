const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","library.js","electronics-library-v119.js","arduino-library.js","components.js","device-behavior.js","v20.js","acs800.js","simulation.js","arduino-runtime.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(root){
 const A=root.DTSArduino,L=root.DTSTutorialLessons,defs=Object.fromEntries(root.COMPONENT_LIBRARY.map(d=>[d.id,d])),l=L.byId['sensor-analog-apps-outline-137'],q=JSON.parse(JSON.stringify(l.project)),s=q.components.find(c=>c.id==='ldr'),b=q.components.find(c=>c.id==='board'),r=q.components.find(c=>c.id==='r'),ps=q.components.find(c=>c.id==='ps'),w=q.wires.slice();let pass=0,now=0;
 const ck=(n,v)=>{if(!v)throw Error(n);pass++},tick=()=>{for(let i=0;i<8;i++)A.tick(q,defs,{now:now+=100})},m=()=>b._ldr137;
 ck('GL5528 catalog real two pins',defs[s.typeId].kind==='ldr'&&defs[s.typeId].pins.length===2);
 ck('six real wire steps',q.wires.length===6&&l.steps.length===6&&w.every(w=>[w.from,w.to].every(e=>defs[q.components.find(c=>c.id===e.c).typeId].pins.some(p=>p.id===e.p))));
 ck('sketch verifies',A.verify(b.arduinoSketch).ok);
 tick();ck('10 lux resistance',m().resistance===15000);ck('2 V ADC409',m().voltage===2&&m().adc===409);ck('dark LED ON',b._arduinoPins.D13===255);
 s.illuminationLux=100;tick();ck('bright resistance lower',m().resistance<4000);ck('bright ADC',m().adc===743);ck('bright LED OFF',b._arduinoPins.D13===0);
 s.illuminationLux=0;tick();ck('dark limit',m().resistance<=1000000&&m().adc<20);
 s.illuminationLux=1000;tick();ck('bright limit',m().adc>900);
 r.resistance=20000;s.illuminationLux=10;tick();ck('real resistor value affects ADC',m().adc===585);
 r.resistance=10000;
 for(const wire of w){q.wires=w.filter(x=>x!==wire);tick();ck('open '+wire.id,!m().valid&&m().adc===null&&b._arduinoPins.D13===0&&b._arduinoStatus==='HATA');}
 q.wires=w;tick();ck('recover',m().valid&&m().adc===409&&b._arduinoPins.D13===255);
 ps.dcVoltage=0;tick();ck('zero V invalid',!m().valid);ps.dcVoltage=5;
 q.wires=[...w,{from:{c:'ldr',p:'2'},to:{c:'ps',p:'P'}}];tick();ck('short A0 invalid',!m().valid);
 q.wires=w;s.illuminationLux=-1;tick();ck('negative lux invalid',!m().valid);
 s.illuminationLux=100;tick();ck('recover bright',m().valid&&m().adc===743&&b._arduinoPins.D13===0);
 A.clear(q);ck('clear measurement',!('_ldr137' in b)&&!('_ldrResistance' in s));
 return pass;
}
console.log(check(root)+' GL5528 checks PASS');
