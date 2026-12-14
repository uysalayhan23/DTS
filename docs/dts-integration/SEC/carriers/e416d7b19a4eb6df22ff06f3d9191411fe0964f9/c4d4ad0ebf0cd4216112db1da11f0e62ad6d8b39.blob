'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const a=require('../dist/security-academy.js'),g=require('../dist/security-guided-experiment.js');
const node=tag=>({tag,children:[],dataset:{},attrs:{},textContent:'',value:'',disabled:false,append(...v){this.children.push(...v)},replaceChildren(...v){this.children=v},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this[k]=f},focus(){}});
const walk=n=>[n,...n.children.flatMap(walk)];
function teach(){const nodes=new Map(),doc={createElement:node,createElementNS:(ns,t)=>node(t),getElementById(id){if(!nodes.has(id))nodes.set(id,node('div'));return nodes.get(id);}};const n=id=>doc.getElementById(id),w={document:doc};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/security-academy-teaching.js'),'utf8'),{window:w});return {t:w.DTSSecurityAcademyTeaching,n};}
test('retired teaching answers cannot write newer or revisited lesson',()=>{
 const {t,n}=teach();t.renderLesson(a.tracks[0].lessons[0]);const retired=n('teach-choices').children[0].onclick;
 t.renderLesson(a.tracks[0].lessons[1]);n('teach-choices').children[0].onclick();const feedback=n('teach-feedback').textContent;
 retired();assert.equal(n('teach-feedback').textContent,feedback);
 t.renderLesson(a.tracks[0].lessons[0]);retired();assert.equal(n('teach-feedback').textContent,'');n('teach-choices').children[0].onclick();assert.notEqual(n('teach-feedback').textContent,'');
});
test('retired comparison callback cannot restore previous trace after restart',()=>{
 const {t,n}=teach();let s=a.initial(),h=t.trace([],s,'initial');s=a.step(s,'alarm');h=t.trace(h,s,'alarm');t.renderLive(a.initial(),s,'alarm',h);
 const from=n('teach-compare-from'),to=n('teach-compare-to'),result=n('teach-compare-result'),old=from.onchange;
 const reset=a.initial();t.renderLive(reset,reset,'initial',t.trace([],reset,'initial'));const freshResult=result.textContent,transitions=n('teach-compare-transitions').children;
 from.value='0';to.value='1';old();assert.equal(result.textContent,freshResult);assert.equal(n('teach-compare-transitions').children,transitions);
 from.value='9';to.value='0';from.onchange();assert.notEqual(result.textContent,freshResult);from.value='0';from.onchange();assert.equal(result.textContent,freshResult);
});
test('guided retired phase, restart and remount controls cannot execute or advance a new session',()=>{
 const host=node('div'),doc={createElement:node};g.mount(doc,host,a);
 let body=host.children[5],select=host.children[3],restart=host.children[4],find=txt=>walk(body).find(n=>n.tag==='button'&&n.textContent===txt),status=()=>body.children[2].textContent;
 select.value=g.scenarios[0].id;const pick=()=>find('Tahminim: etkin (1)'),execute=()=>find('Bu adımı çalıştır'),next=()=>find('Sonraki adım');
 const retiredPick=pick(),disabledExecute=execute();disabledExecute.click();assert.match(status(),/0\//);
 pick().click();const ready=execute(),reconsider=find('Tahmini yeniden seç');retiredPick.click();assert.equal(execute(),ready);reconsider.click();const newPick=pick();ready.click();assert.equal(pick(),newPick);
 pick().click();const oldRun=execute();oldRun.click();const oldNext=next();oldRun.click();assert.equal(next(),oldNext);oldNext.click();const step2=pick();oldNext.click();assert.equal(pick(),step2);
 restart.click();const afterReset=pick();retiredPick.click();assert.equal(pick(),afterReset);assert.match(status(),/0\//);
 pick().click();const preSwitch=execute();select.value=g.scenarios[1].id;select.change();const switched=pick();preSwitch.click();assert.equal(pick(),switched);assert.match(status(),/0\//);
 const oldBody=body,oldRestart=restart,oldSelect=select;g.mount(doc,host,a);body=host.children[5];const remounted=pick(),oldChildren=oldBody.children;oldRestart.click();oldSelect.change();assert.equal(oldBody.children,oldChildren);assert.equal(pick(),remounted);pick().click();execute().click();assert.match(status(),/1\//);
});
