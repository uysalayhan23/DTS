const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root={};const read=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');
for(const n of ['tutorial-lessons.js','tutorial-expanded-lessons.js','tutorial-source-outline.js','tutorial-pedagogy.js'])new Function('window','module',read(n))(root,undefined);
const code=read('conductors.js').replace("})(typeof window==='undefined'?globalThis:window);","root.test={sc147Supply,sc147Rail,netPowerColor};})(typeof window==='undefined'?globalThis:window);");
const c=new Function('window','module',code+'\nreturn window.test;')({},undefined);
const L=root.DTSTutorialLessons;const ids=["sensor-analog-apps-outline-030","electronic-component-basics-outline-027"];
const test=(L,c)=>{let pass=0,fail=[];const ck=(n,v)=>{if(v)pass++;else fail.push(n)};
for(const id of ids){const l=L.byId[id],p=l.project,rail=p.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P'),steps=l.steps.filter(w=>w.from.c==='ps'&&w.from.p==='P');const ps=p.components.find(x=>x.id==='ps'),s=p.components.find(x=>x.id==='s1'),u=p.components.find(x=>x.id==='u1'),members=[{c:ps,p:{id:'P'}},{c:s,p:{id:'VCC'}},{c:u,p:{id:'5V'}}],catalog={'arduino-bench-supply':{arduinoRole:'bench-supply'},'arduino-lm35':{},'arduino-uno':{}};
ck(id+' 5V rail source role',c.sc147Supply(p,ps,catalog[ps.typeId]));ck(id+' common rail recognition',c.sc147Rail(p,catalog,members));ck(id+' wire roles',rail.length===2&&rail.every(w=>w.role==='DC+'));ck(id+' guide roles',steps.length===2&&steps.every(w=>w.role==='DC+'));ck(id+' color map',p.colorRoles['#8b5a2b']==='DC+');ck(id+' valid zero distinction',l.beginnerSteps.some(x=>x.includes('ADC 0, geçerli'))&&l.beginnerSteps.some(x=>x.includes('HATA')));ck(id+' reconnection exercise',l.beginnerSteps.some(x=>x.includes('geri dönmeli')));ck(id+' quiz',l.quiz.question.includes('ADC 0')&&l.quiz.answer===0);}
return {pass,fail}};
const result=test(L,c);assert.deepEqual(result.fail,[]);console.log(result.pass+' LM35 lesson rail and zero-fault checks PASS');
