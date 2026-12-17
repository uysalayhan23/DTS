const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root={};const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js'])new Function('window','module',read(n))(root,undefined);
function check(L,source,conductors,ids,photo){
 const root={};new Function('window','module',source)(root,undefined);
 const S=root.CCSSensors;
 const C=new Function('window','module',conductors.replace("})(typeof window==='undefined'?globalThis:window);","root.test={sc141Supply};})(typeof window==='undefined'?globalThis:window);")+'\nreturn window.test;')(root,undefined);
 let pass=0,fail=[];const ck=(n,v)=>{if(v)pass++;else fail.push(n)};
 const ep=(c,p)=>({c,p}),wire=(a,ap,b,bp,extra={})=>({from:ep(a,ap),to:ep(b,bp),...extra});
 for(const id of ids){
  const l=L.byId[id],p=JSON.parse(JSON.stringify(l.project)),orig=p.wires.slice();
  ck(id+' functional topology',l.kind==='wiring'&&p.components.length===6&&orig.length===7&&p.components.some(c=>c.mq07OptoVirtual===true));
  ck(id+' scope',S.optoLesson?.(p)===true);
  ck(id+' canonical',S.optoWiring?.(p)===true);
  ck(id+' 5V role',p.components.filter(c=>c.id==='g1'||c.id==='g2').length===2&&p.components.filter(c=>c.id==='g1'||c.id==='g2').every(c=>C.sc141Supply(p,c,{arduinoRole:'bench-supply'})));
  for(const [a,ap,b,bp] of [['g1','M','g2','M'],['g1','P','g2','P'],['sg','13','sg','14'],['rin','1','rin','2'],['u1','1','u1','2'],['u1','3','u1','4'],['rout','1','rout','2'],['u1','1','u1','4']])ck(id+' reject '+a+'/'+ap+' '+b+'/'+bp,S.optoWiring?.(p,ep(a,ap),ep(b,bp))===false);
  p.wires=orig.filter(w=>!(w.from.c==='rin'&&w.from.p==='2'));ck(id+' open allowed',S.optoWiring?.(p)===true);
  ck(id+' detached LED bridge rejected',S.optoWiring?.(p,ep('u1','1'),ep('u1','4'))===false);
  p.wires=[...orig,{from:ep('g1','M'),to:{j:'J1'}},{from:{j:'J1'},to:ep('g2','M')}];ck(id+' imported junction bridge',S.optoWiring?.(p)===false);
  p.wires=[...orig,wire('g1','M','g2','M',{mechanical:true})];ck(id+' mechanical excluded',S.optoWiring?.(p)===true);
  ck(id+' specific guide',l.pedagogyReview.optoIndependentNetGuide==='TLP521-7-NET-V1'&&l.quiz.question.includes('G2/M'));
 }
 for(const id of photo){const l=L.byId[id];ck(id+' reference honest',(l.kind==='quiz'&&l.project.wires.length===0&&l.explanation.includes('ölçülmüş değildir'))||(l.kind==='wiring'&&l.project.components.some(c=>c.typeId==='bpw34-photodiode')&&l.project.wires.length===5&&l.explanation.includes('kalibre edilmiş BPW34 ölçümü değildir')));ck(id+' concept question',l.quiz.question.includes('ters polarmalı')&&l.quiz.answer===0);}
 ck('other scopes unaffected',S.optoWiring?.({tutorialLesson:{id:'unrelated'},wires:[wire('g1','M','g2','M')]})===true);
 return {pass,fail};
}
const result=check(root.DTSTutorialLessons,read('sensors.js'),read('conductors.js'),["electronic-switching-src-18","electronic-switching-outline-057","electronic-switching-outline-061","electronic-switching-outline-059","electronic-switching-outline-076"],["electronic-component-basics-outline-028","electronic-component-basics-outline-113"]);assert.deepEqual(result.fail,[]);console.log(result.pass+' optical lesson and independent net checks PASS');
