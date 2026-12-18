const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","sensors.js","library.js","arduino-library.js","components.js","device-behavior.js","v20.js","acs800.js","simulation.js","arduino-runtime.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
function check(root){
const L=root.DTSTutorialLessons,A=root.DTSArduino,defs=Object.fromEntries(root.COMPONENT_LIBRARY.map(d=>[d.id,d])),l=L.byId['sensor-analog-apps-outline-136'],q=JSON.parse(JSON.stringify(l.project)),s=q.components.find(c=>c.id==='flame'),b=q.components.find(c=>c.id==='board'),ps=q.components.find(c=>c.id==='ps'),orig=q.wires.slice();let n=0,now=0;
const ck=(name,v)=>{if(!v)throw Error(name);n++},tick=()=>{for(let i=0;i<4;i++)A.tick(q,defs,{now:now+=110})},ep=(c,p)=>({c,p});
ck('KY026 real catalog',s.typeId==='arduino-flame'&&defs[s.typeId].pins.length===4);
ck('six valid wires and steps',q.wires.length===6&&l.steps.length===6&&q.wires.every(w=>[w.from,w.to].every(e=>defs[q.components.find(c=>c.id===e.c).typeId].pins.some(p=>p.id===e.p))));
ck('sketch verifies',A.verify(b.arduinoSketch).ok);
tick();ck('no flame input valid',b._flameInput.valid&&s._flameADC===900&&s._flameDO===0);
ck('no flame actual serial and LED',b._arduinoConsole.includes('ADC=900 DO=0')&&b._arduinoPins.D13===0);
s.flamePresent=true;s.arduinoValue=900;tick();ck('inverted analog and DO',s._flameADC===80&&s._flameDO===1);
ck('flame actual serial and LED',b._arduinoConsole.includes('ADC=80 DO=1')&&b._arduinoPins.D13>0);
ck('powered indicator',root.DTSArduinoLibrary.art(defs[s.typeId],s).includes('fill="#ff6b42"'));
q.wires=orig.filter(w=>w.from.p!=='AO');tick();ck('AO open separate validity',!b._flameInput.ao&&b._flameInput.di&&!b._flameInput.valid&&b._arduinoStatus==='HATA'&&b._arduinoPins.D13===0);
ck('stale serial invalidated',b._arduinoConsole==='ÖLÇÜM GEÇERSİZ');
q.wires=orig;tick();ck('AO restored actual program',b._flameInput.valid&&b._arduinoPins.D13>0&&b._arduinoConsole.includes('ADC=80 DO=1'));
q.wires=orig.filter(w=>w.from.p!=='DO');tick();ck('DO open separate validity',b._flameInput.ao&&!b._flameInput.di&&b._arduinoPins.D13===0);
q.wires=orig;ps.dcVoltage=0;tick();ck('zero supply invalid',!b._flameInput.powered&&s._flameADC===null&&s._flameDO===null);
ck('unpowered indicator off',!root.DTSArduinoLibrary.art(defs[s.typeId],s).includes('fill="#ff6b42"'));
ps.dcVoltage=5;q.wires=[...orig,{from:ep('flame','AO'),to:ep('flame','DO')}];tick();ck('AO DO short invalid',!b._flameInput.valid);
q.wires=[...orig,{from:ep('flame','DO'),to:ep('ps','P')}];tick();ck('DO forced rail invalid',!b._flameInput.valid);
q.wires=orig.filter(w=>!(w.to.c==='flame'&&w.to.p==='GND'));tick();ck('sensor ground open',!b._flameInput.powered);
q.wires=orig.filter(w=>!(w.to.c==='board'&&w.to.p==='GND'));tick();ck('board ground open',!b._flameInput.powered);
q.wires=orig;tick();ck('recovery',b._flameInput.valid&&b._arduinoPins.D13>0);
s.flamePresent=false;tick();ck('return no flame',b._arduinoPins.D13===0&&s._flameADC===900);
A.clear(q);ck('clear',!('_flameInput' in b)&&!('_flameADC' in s));return n;
}
console.log(check(root)+' flame checks PASS');
