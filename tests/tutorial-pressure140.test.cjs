const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","library.js","electronics-library-v119.js","arduino-library.js","components.js","device-behavior.js","v20.js","acs800.js","simulation.js","arduino-runtime.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(root){
const A=root.DTSArduino,L=root.DTSTutorialLessons,defs=Object.fromEntries(root.COMPONENT_LIBRARY.map(d=>[d.id,d])),l=L.byId['sensor-analog-apps-outline-140'],q=JSON.parse(JSON.stringify(l.project)),s=q.components.find(c=>c.id==='pressure'),b=q.components.find(c=>c.id==='board'),ps=q.components.find(c=>c.id==='ps'),w=q.wires.slice();let pass=0,now=0;
const ck=(n,v)=>{if(!v)throw Error(n);pass++},tick=()=>{for(let i=0;i<10;i++)A.tick(q,defs,{now:now+=100})},m=()=>b._pressure140;
ck('pins',defs[s.typeId].pins.length===7);ck('wires',w.length===6&&l.steps.length===6&&w.every(w=>[w.from,w.to].every(e=>defs[q.components.find(c=>c.id===e.c).typeId].pins.some(p=>p.id===e.p))));
ck('sketch',A.verify(b.arduinoSketch).ok);
for(const v of [1013.25,900,300,1100]){s.pressureHpa=v;tick();ck('sample '+v,m().valid&&Math.abs(m().pa-v*100)<.1);ck('serial '+v,String(b._arduinoConsole).includes('ID=88')&&String(b._arduinoConsole).includes('Pa='));ck('raw read '+v,b._arduinoRuntime.vars.raw===m().raw);}
for(const wire of w){q.wires=w.filter(x=>x!==wire);tick();ck('open '+wire.id,!m().valid&&m().raw===null&&b._arduinoStatus==='HATA');}
q.wires=w;tick();ck('restore',m().valid);ps.dcVoltage=3;tick();ck('UNO supply wrong',!m().valid);ps.dcVoltage=5;
q.wires=[...w,{from:{c:'pressure',p:'SCK'},to:{c:'pressure',p:'SDI'}}];tick();ck('bus short',!m().valid);
q.wires=w;s.pressureHpa=299;tick();ck('low range',!m().valid);s.pressureHpa=1101;tick();ck('high range',!m().valid);
s.pressureHpa=900;tick();ck('recovery',m().valid);ck('art',root.DTSArduinoLibrary.art(defs[s.typeId],s).includes('900.0 hPa'));A.clear(q);ck('clear',!('_pressure140' in b)&&!('_pressure140' in s));return pass;}
console.log(check(root)+' BMP280 checks PASS');
