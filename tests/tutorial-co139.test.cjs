const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","library.js","electronics-library-v119.js","arduino-library.js","components.js","device-behavior.js","v20.js","acs800.js","simulation.js","arduino-runtime.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(root){
 const A=root.DTSArduino,L=root.DTSTutorialLessons,defs=Object.fromEntries(root.COMPONENT_LIBRARY.map(d=>[d.id,d])),l=L.byId['sensor-analog-apps-outline-139'],q=JSON.parse(JSON.stringify(l.project)),s=q.components.find(c=>c.id==='co'),b=q.components.find(c=>c.id==='board'),ps=q.components.find(c=>c.id==='ps'),w=q.wires.slice();let pass=0,now=0;
 const ck=(n,v)=>{if(!v)throw Error(n);pass++},tick=()=>{for(let i=0;i<8;i++)A.tick(q,defs,{now:now+=100})},m=()=>b._co139;
 ck('specific CO model',defs[s.typeId].coRawAnalog&&defs[s.typeId].pins.length===9);
 ck('five real connections',w.length===5&&l.steps.length===5&&w.every(w=>[w.from,w.to].every(e=>defs[q.components.find(c=>c.id===e.c).typeId].pins.some(p=>p.id===e.p))));
 ck('sketch verifies',A.verify(b.arduinoSketch).ok);
 tick();ck('0 example',m().valid&&m().voltage===.6&&m().adc===123);
 s.coVirtualPpm=200;tick();ck('200 example',Math.abs(m().voltage-.9)<1e-9&&m().adc===184);
 s.coVirtualPpm=400;tick();ck('400 example',Math.abs(m().voltage-1.2)<1e-9&&m().adc===246);
 ck('visual reading',root.DTSArduinoLibrary.art(defs[s.typeId],s).includes('ADC 246'));
 for(const wire of w){q.wires=w.filter(x=>x!==wire);tick();ck('open '+wire.id,!m().valid&&m().adc===null&&b._arduinoStatus==='HATA');}
 q.wires=w;tick();ck('recovery',m().valid&&m().adc===246);
 ps.dcVoltage=0;tick();ck('zero supply',!m().valid);ps.dcVoltage=5;
 q.wires=[...w,{from:{c:'co',p:'V0'},to:{c:'ps',p:'P'}}];tick();ck('short signal',!m().valid);
 q.wires=[...w,{from:{c:'co',p:'ALA'},to:{c:'board',p:'D2'}}];tick();ck('unsupported output rejected',!m().valid);
 q.wires=w;s.coVirtualPpm=401;tick();ck('outside lesson range',!m().valid);
 s.coVirtualPpm=0;tick();ck('valid zero recovery',m().valid&&m().adc===123);
 A.clear(q);ck('clear measurement',!('_co139' in b)&&!('_co139' in s));
 return pass;
}
console.log(check(root)+' CO sensor checks PASS');
