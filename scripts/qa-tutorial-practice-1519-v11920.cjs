'use strict';
const fs=require('node:fs'),path=require('node:path');
const SOURCE=path.resolve(__dirname,'..');
const Curriculum=require('./qa-tutorial-1655-simulation-v11920.cjs');
const clamp=s=>String(s??'').replace(/\s+/g,' ').trim().slice(0,240);
function terminal(p,r){
 if(r?.j!==undefined)return 'Junction '+String(r.j);
 const c=p.components.find(c=>c.id===r?.c);
 return clamp((c?.label||c?.ref||c?.id||r?.c||'?')+' / '+(r?.p??'?'));
}
function audit({L=Curriculum.legacyCurriculum(),runtime=false,modeSource=fs.readFileSync(path.join(SOURCE,'dist/tutorial-mode.js'),'utf8')}={}){
 const report={source:'legacy-or-explicit-fixture',qa:'MQ-07 Batch N practice + teaching UI source audit',total:L.lessons.length,
  rich:0,examined:0,wired:0,referenceOnly:0,referenceWithWires:0,checkableObservations:0,
  issues:[],guiContract:null,
  note:'Rendered HTML code/escaping contract only; actual Windows browser visual, student learning outcomes and independent pedagogy QA remain open.'};
 const renderedPairs=p=>new Set(p.wires.map(w=>terminal(p,w.from)+' → '+terminal(p,w.to)));
 for(const lesson of L.lessons){
  if(lesson.designStandard==='rich-reference-v1'){report.rich++;continue}
  report.examined++;
  const guide=lesson.practiceGuide;
  if(!guide){report.issues.push({id:lesson.id,code:'missing-guide'});continue}
  const newer=runtime&&['electronic-component-basics-outline-029','electronic-component-basics-outline-030','electronic-component-basics-outline-033'].includes(lesson.id)&&guide.version==='sc-ir-audio-native-v1'&&lesson.pedagogyReview?.physicalAcceptance===false&&lesson.pedagogyReview?.windowsVisualAcceptance===false&&lesson.pedagogyReview?.independentPedagogicalAcceptance===false;
  if((guide.version!=='practice-n1'&&!newer)||guide.virtualOnly!==true||
   guide.physicalTestAccepted!==false||guide.pedagogicalAcceptance!==false||
   guide.fullyRich!==false||guide.canonicalGraphUnchanged!==true)
   report.issues.push({id:lesson.id,code:'inaccurate-acceptance'});
  if(!guide.steps?.length||guide.steps.length<3||!guide.observations?.length||
   guide.steps.some(s=>typeof s!=='string'||s.trim().length<12))
   report.issues.push({id:lesson.id,code:'missing-pedagogic-steps'});
  const project=lesson.project,pairs=renderedPairs(project);
  if(guide.method==='virtual-circuit-check'){
   report.wired++;
   const refs=guide.steps.filter(s=>s.startsWith('Sanal bağlantı incelemesi: '));
   const structured=runtime?guide.steps.filter(s=>s.startsWith('Kaynak bağlantısı ')):[];
   if(!refs.length&&!structured.length)report.issues.push({id:lesson.id,code:'no-terminal-exercise'});
   // The newer source format identifies actual directed endpoints and role. Never
   // infer correctness from a displayed label, a different wire, or a number.
   const validEnd=e=>typeof e?.c==='string'&&typeof e?.p==='string'&&e.j===undefined;
   const key=w=>validEnd(w.from)&&validEnd(w.to)?JSON.stringify([w.from.c,w.from.p,w.to.c,w.to.p,w.role]):null;
   const counts=new Map();for(const w of project.wires){const k=key(w);if(k!==null)counts.set(k,(counts.get(k)||0)+1);}
   const guided=new Set((lesson.steps||[]).map(key).filter(k=>k!==null));
   const seen=new Set();
   for(const step of structured){
    const m=step.match(/^Kaynak bağlantısı (\d+): ([^/\s]+)\/([^\s]+?)(?: → |>) ?([^/\s]+)\/([^\s]+) \(([^)]+)\)\. /);
    const k=m?JSON.stringify([m[2],m[3],m[4],m[5],m[6]]):null;
    report.checkableObservations++;
    if(!m||counts.get(k)!==1||!guided.has(k)||seen.has(k))report.issues.push({id:lesson.id,code:'not-canonical-terminal-link',link:step});
    else seen.add(k);
   }
   for(const step of refs){
    const link=step.slice('Sanal bağlantı incelemesi: '.length).split('. ')[0];
    report.checkableObservations++;
    if(!pairs.has(link))report.issues.push({id:lesson.id,code:'not-canonical-terminal-link',link});
   }
  }else if(guide.method==='reference-only'){
   report.referenceOnly++;
   if(project.wires.length||!guide.steps.join(' ').includes('doğrulanmış kablolu deney şeması bulunmuyor'))
    report.issues.push({id:lesson.id,code:'false-reference-claim'});
  }else if(guide.method==='reference-with-wires'){
   report.referenceWithWires++;
   if(!project.wires.length||!guide.steps.join(' ').includes('bağımsız rehberli elektriksel deney kabulü verilmemiştir'))
    report.issues.push({id:lesson.id,code:'unsupported-physical-claim'});
  }else report.issues.push({id:lesson.id,code:'invalid-teaching-mode'});
 }
 const escaped=modeSource.includes("esc(l.practiceGuide.heading)")&&
  modeSource.includes("l.practiceGuide.steps.map(x=>'<li>'+esc(x)")&&
  modeSource.includes("l.practiceGuide.observations.map(x=>'<li>'+esc(x)");
 const visible=modeSource.includes('tutorial-virtual-practice')&&
  modeSource.includes('Yalnız sanal eğitim:');
 report.guiContract={escaped,visible,passed:escaped&&visible};
 report.sourceStatus=report.total===1655&&report.rich===136&&report.examined===1519&&
  report.wired+report.referenceOnly+report.referenceWithWires===report.examined&&
  report.checkableObservations>=525&&!report.issues.length&&report.guiContract.passed?'PASS':'FAIL';
 return report;
}
async function runtimeAudit(options={}){
 return require('./qa-runtime-curriculum-v11920.cjs').auditRuntimeWith(L=>audit({L,runtime:true}),options);
}
async function main(){
 let report;try{report=await runtimeAudit()}catch(e){report={source:'actual-index-bootstrap',sourceStatus:'FAIL',loadError:String(e.message||e)}}
 const dir=path.join(SOURCE,'build');
 fs.mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'qa-tutorial-practice-1519-report.json');
 fs.writeFileSync(file,JSON.stringify(report,null,2)+'\n','utf8');
 if(report.loadError){console.error(report.loadError);process.exitCode=1;return report}
 console.log(JSON.stringify({file,status:report.sourceStatus,issues:report.issues.length,
  examined:report.examined,wired:report.wired,referenceOnly:report.referenceOnly,
  referenceWithWires:report.referenceWithWires,observations:report.checkableObservations,
  guiContract:report.guiContract}));
 if(report.sourceStatus!=='PASS')process.exitCode=1;
 return report;
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
module.exports={runtimeAudit,audit,main};
