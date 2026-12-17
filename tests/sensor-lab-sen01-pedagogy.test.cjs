'use strict';
// SEN-01 pedagogy: execute the exact inline runtime in a small DOM adapter.
// This is a deterministic interaction/model regression, not browser acceptance.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dist/sensor-lab-sen01.html'),'utf8');
let checks=0;const eq=(a,b,m)=>{assert.equal(a,b,m);checks++},ok=(v,m)=>{assert.ok(v,m);checks++};
const nodes=new Map(),tabs=[];
function node(attrs){const attr=k=>new RegExp('\\b'+k+'="([^"]*)"').exec(attrs)?.[1];return {value:attr('value')??'',checked:/\bchecked\b/.test(attrs),hidden:/\bhidden\b/.test(attrs),dataset:{tab:attr('data-tab')},textContent:'',innerHTML:'',attrs:{},handlers:{},setAttribute(k,v){this.attrs[k]=String(v)},addEventListener(k,fn){this.handlers[k]=fn},insertAdjacentHTML(_,s){this.innerHTML+=s}};}
for(const m of html.matchAll(/<([a-z][a-z0-9-]*)\b([^<>]*)>/gi)){
 const attrs=m[2],id=/\bid="([^"]+)"/.exec(attrs)?.[1];
 if(id){ok(!nodes.has(id),'unique id '+id);nodes.set(id,node(attrs));}
 if(m[1]==='button'&&/\bdata-tab=/.test(attrs))tabs.push(node(attrs));
}
for(const m of html.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){
 const option=/<option\b([^>]*)>([^<]*)<\/option>/.exec(m[2]);
 nodes.get(m[1]).value=/\bvalue="([^"]*)"/.exec(option[1])?.[1]??option[2];
}
const document={getElementById(id){if(!nodes.has(id))throw Error('missing id '+id);return nodes.get(id)},querySelectorAll(q){if(q==='[data-tab]')return tabs;throw Error('selector '+q)}};
const $=id=>document.getElementById(id),set=(id,v)=>{$(id).value=String(v);$(id).handlers.input()},check=(id,v)=>{$(id).checked=v;$(id).handlers.input()},marker=id=>$(id+'-teach-graph').innerHTML.includes('data-teach-measured="true"'),read=id=>$(id+'-teach-read').textContent;
const script=/<script>([\s\S]*?)<\/script>/.exec(html)[1];
new Function('document',script)(document);
eq($('d-bit').textContent,1);ok(marker('d'));ok(read('d').includes('PLC biti 1'));
for(const [distance,bit] of [[0,1],[5,1],[6,0],[20,0]]){set('d-distance',distance);eq($('d-bit').textContent,bit);ok(read('d').includes('PLC biti '+bit));ok(marker('d'));}
set('d-contact','NC');eq($('d-bit').textContent,1);set('d-distance',3);eq($('d-bit').textContent,0);
set('d-type','NPN');ok(!marker('d'));ok(read('d').includes('Bağlantı geçersiz'));set('d-com','P');ok(marker('d'));eq($('d-bit').textContent,0);set('d-contact','NO');eq($('d-bit').textContent,1);
$('d-reset').onclick();ok(!marker('d'));$('d-demo').onclick();ok(marker('d'));
for(const [pressure,current] of [[0,'4.00'],[5,'12.00'],[10,'20.00']]){set('l-pressure',pressure);eq($('l-current').textContent,current+' mA');ok(read('l').includes(current+' mA'));ok(marker('l'));}
check('l-break',true);eq($('l-current').textContent,'0.00 mA');ok(marker('l'));ok(read('l').includes('kablo kopuk'));check('l-break',false);
check('l-external',false);ok(!marker('l'));ok(read('l').includes('Geçerli akım ölçümü yok'));check('l-external',true);
set('l-res',1200);ok(read('l').includes('yetersiz'));ok(marker('l'));set('l-res',250);
for(const [level,voltage] of [[0,'0.00'],[25,'2.50'],[50,'5.00'],[100,'10.00']]){set('v-level',level);eq($('v-read').textContent,voltage+' V');ok(read('v').includes(voltage+' V'));ok(marker('v'));}
for(const id of ['v-signal','v-ref','v-power']){check(id,false);ok(!marker('v'));eq($('v-read').textContent,'Belirsiz');ok(read('v').includes('Geçerli ölçüm yok'));check(id,true);ok(marker('v'));}
for(const [id,answer,bad] of [['d','one','zero'],['l','12','4'],['v','2.5','25']]){
 $(id+'-teach-answer').value='';$(id+'-teach-check').onclick();ok($(id+'-teach-feedback').textContent.includes('Önce'));
 $(id+'-teach-answer').value=bad;$(id+'-teach-check').onclick();ok($(id+'-teach-feedback').textContent.includes('Tekrar'));
 $(id+'-teach-answer').value=answer;$(id+'-teach-check').onclick();ok($(id+'-teach-feedback').textContent.startsWith('Doğru'));
}
for(const tab of tabs){tab.onclick();for(const other of tabs)eq($(other.dataset.tab).hidden,other!==tab);}
ok(html.includes('Bu deney indüktif türü'));ok(html.includes('NO/NC'));ok(html.includes('4 mA geçerli sıfır'));
set('d-type','PNP');set('d-com','M');set('d-contact','NO');set('d-distance',3);ok($('d-visual-explain').textContent.includes('LED’i yanar'));$('d-reset').onclick();ok($('d-visual-explain').textContent.includes('Besleme yok'));$('d-demo').onclick();
for(const [pressure,angle,current] of [[0,-120,'4.00 mA'],[5,0,'12.00 mA'],[10,120,'20.00 mA']]){set('l-pressure',pressure);eq($('l-needle').attrs.transform,'rotate('+angle+' 145 63)');eq($('l-physical-value').textContent,pressure.toFixed(1)+' bar');eq($('l-physical-current').textContent,current);}
check('l-break',true);eq($('l-physical-current').textContent,'0.00 mA');ok($('l-physical-note').textContent.includes('kopuk devre'));check('l-break',false);check('l-external',false);eq($('l-physical-current').textContent,'Belirsiz');check('l-external',true);
set('v-level',25);eq($('v-water').attrs['aria-label'],'Tank seviyesi yüzde 25');eq($('v-water').attrs.height,'43');
console.log(JSON.stringify({checks,scope:'SEN01 exact inline runtime, synthetic DOM'}));
