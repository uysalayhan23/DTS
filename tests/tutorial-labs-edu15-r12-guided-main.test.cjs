'use strict';
// R9/R10 guided main LAB on canonical R12 portable course; synthetic DOM only.
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dist/lab-k4/education/edu15-r12.html'),'utf8');
const helper=fs.readFileSync(path.join(__dirname,'helpers/offline-dom.cjs'),'utf8');
const start=helper.indexOf('const decode='),end=helper.indexOf('function createApp(');
a.ok(start>=0&&end>start,'review offline DOM adapter');
const {Node,Events}=new Function(helper.slice(start,end)+';return {Node,Events};')();
const script=Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))[0][1];
function setup(){
 const doc=new Node('document'),win=new Events(),storage=new Map([['sentinel','retain']]);
 doc.ownerDocument=doc;doc.parentNode=win;doc.innerHTML=html.slice(0,html.indexOf('<script'))+'</body></html>';
 doc.documentElement=doc.querySelector('html');doc.body=doc.querySelector('body');doc.activeElement=doc.body;
 doc.createElement=t=>new Node(t,doc);doc.createElementNS=(_,t)=>new Node(t,doc);
 doc.getElementById=id=>doc.querySelector('#'+id);doc.querySelector('#tutorialLabPanel').scrollIntoView=()=>{};
 Object.assign(win,{document:doc,window:win,console:{log(){},warn(){},error(){}},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}});
 const mod={exports:{}};new Function('window','module','exports',script)(win,mod,mod.exports);
 return {m:mod.exports,p:doc.querySelector('#tutorialLabPanel'),course:doc.querySelector('#beginner-course'),storage};
}
const q=(p,s)=>p.querySelector(s),near=(v,w)=>a.ok(Math.abs(v-w)<1e-7,String(v)+' != '+w);
for(const kind of ['motor','transformer'])test('R12 guided '+kind+' actual visual and model actions',()=>{
 const {m,p,course,storage}=setup(),saved=JSON.stringify([...storage]);const s=m.state[kind];
 if(kind==='motor'){s.freq=63;s.angle=19;}else s.vin=77;
 a.equal(m.openGuided(kind),true);const g=q(p,'[data-r9-guide]');a.ok(g);a.equal(course.hidden,true);
 a.equal(q(g,'[data-r9-expert]'),null);
 const lessons=m.guidedLessons[kind];a.equal(lessons.length,18);
 for(const [i,l] of lessons.entries()){
  a.equal(q(g,'svg'),null,l.id);a.equal(q(g,'[data-r9-action]'),null);a.equal(q(g,'[data-r9-next]').disabled,true);
  q(g,'[data-r9-reveal]').click();const visual=q(g,l.visual);a.ok(visual,l.id);a.equal(q(g,'[data-r9-next]').disabled,true);a.equal(g.querySelectorAll('[data-lab-field]').length,0);
  q(g,'[data-r9-action]').click();a.equal(q(g,l.visual),visual,l.id);a.ok(q(g,'[data-r9-observation]').textContent.includes('Model'),l.id);a.equal(q(g,'[data-r9-next]').disabled,false);
  const r=s.last;
  if(kind==='motor'){
   if(l.id==='frequency')near(r.synchronousSpeed,1650);
   if(l.id==='poles')near(r.synchronousSpeed,750);
   if(l.id==='sync-cut'){a.equal(r.type,'synchronous');near(s.angle,s.fieldAngle);a.ok(s.angle>0);}
   if(l.id==='dc-cut'){a.equal(r.type,'dc');a.ok(q(g,'[data-commutator]'));a.ok(q(g,'[data-brushes]'));a.equal(s.fieldAngle,0);}
   if(l.id==='dc-field'){a.equal(r.fieldPct,80);near(r.speed,m.calcMotor(s).speed);}
   if(l.id==='reverse-field'){a.equal(r.direction,'ccw');a.ok(s.fieldAngle<0);}
   if(l.id==='starter-soft')near(m.motorStartingComparison(s).soft.torque,.375);
   if(l.id==='starter-star')near(m.motorStartingComparison(s).star.current,2);
   if(l.id==='starter-vfd'){near(m.motorStartingComparison(s).vfd.frequency,25);a.equal(m.motorStartingComparison(s).vfd.torque,null);}
   if(l.id==='vf-field'){near(r.vfRel,1);near(r.synchronousSpeed,750);}
   if(l.id==='torque-slip')near(m.motorTorqueSlip(s).slip,.1);
   if(l.id==='torque-voltage')near(m.motorTorqueSlip(s).voltagePct,50);
   if(l.id==='motor-energy'){a.equal(s.loadPct,100);a.ok(m.motorPowerFlow(s).totalLoss>0);}
  }else{
   if(l.id==='ratio')near(r.v2Ideal,6);
   if(l.id==='voltage-wave')near(s.phase,Math.PI/2);
   if(l.id==='load'||l.id==='voltage-current')a.ok(r.i2>0);
   if(l.id==='flux-direction'){near(s.phase,Math.PI);a.ok(m.transformerFrame(r,s.phase).flux>0);}
   if(l.id==='copper-curve')a.ok(r.copperLoss>0);
   if(l.id==='open-test'){near(m.transformerTest(s).watts,10);a.equal(m.transformerTest(s).secondaryCurrent,0);}
   if(l.id==='short-test'){near(m.transformerTest(s).voltage,18.4);near(m.transformerTest(s).watts,30);a.equal(m.transformerTest(s).secondaryVoltage,0);}
   if(l.id==='character-load'||l.id==='phasor-drop')a.equal(s.characterLoad,100);
   if(l.id==='character-pf')a.equal(s.characterPF,.8);
   if(l.id==='phasor-angle'){a.equal(s.characterKind,'lead');a.ok(m.transformerPhasors(s).currentAngle>0);}
   if(l.id==='excitation'){a.equal(s.characterLoad,0);a.equal(m.transformerPhasors(s).currentAngle,null);a.ok(m.transformerPhasors(s).magnetizingCurrent>0);}
  }
  if(i<lessons.length-1)q(g,'[data-r9-next]').click();
 }
 q(g,'[data-r9-return]').click();a.equal(course.hidden,false);a.equal(p.hidden,true);a.equal(q(p,'[data-r9-guide]'),null);
 if(kind==='motor'){a.equal(s.freq,63);a.equal(s.angle,19);}else a.equal(s.vin,77);
 a.equal(JSON.stringify([...storage]),saved);
 m.open(kind);a.ok(q(p,lessons[0].visual));a.equal(q(p,'[data-r9-guide]'),null);m.close();
});
test('R12 switching guided route restores previous model and releases visual',()=>{
 const {m,p,course,storage}=setup(),saved=JSON.stringify([...storage]);m.state.motor.freq=63;
 m.openGuided('motor');let g=q(p,'[data-r9-guide]');q(g,'[data-r9-reveal]').click();a.ok(q(g,'[data-motor-cutaway]'));
 m.openGuided('transformer');g=q(p,'[data-r9-guide]');a.equal(m.state.motor.freq,63);a.equal(q(g,'svg'),null);
 q(g,'[data-r9-reveal]').click();q(g,'[data-r9-return]').click();a.equal(course.hidden,false);a.equal(p.hidden,true);a.equal(JSON.stringify([...storage]),saved);
});
