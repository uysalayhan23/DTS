'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../dist/sensor-models.js');
const read=p=>fs.readFileSync(path.join(__dirname,'../dist',p),'utf8'),html=read('sensor-lab.html'),js=read('sensor-lab.js');
let checks=0;const eq=(a,b,m)=>{assert.equal(a,b,m);checks++},ok=(v,m)=>{assert.ok(v,m);checks++};
const nodes=new Map(),tabs=[];
function node(attrs=''){const attr=k=>new RegExp('\\b'+k+'="([^"]*)"').exec(attrs)?.[1];return {value:attr('value')??'',checked:/\bchecked\b/.test(attrs),hidden:/\bhidden\b/.test(attrs),dataset:{tab:attr('data-tab')},textContent:'',innerHTML:'',attrs:{},handlers:{},setAttribute(k,v){this.attrs[k]=String(v)},addEventListener(k,f){this.handlers[k]=f}};}
for(const m of html.matchAll(/<([a-z][a-z0-9-]*)\b([^<>]*)>/gi)){const id=/\bid="([^"]+)"/.exec(m[2])?.[1];if(id)nodes.set(id,node(m[2]));if(m[1]==='button'&&/\bdata-tab=/.test(m[2]))tabs.push(node(m[2]));}
for(const m of html.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){const opts=[...m[2].matchAll(/<option\b([^>]*)>([^<]*)<\/option>/g)],o=opts.find(x=>/\bselected\b/.test(x[1]))??opts[0];nodes.get(m[1]).value=/\bvalue="([^"]*)"/.exec(o[1])?.[1]??o[2];}
for(let i=0;i<8;i++){nodes.set('q'+i,node());nodes.set('qa'+i,node());}
const document={getElementById(id){if(!nodes.has(id))throw Error('missing '+id);return nodes.get(id)},querySelectorAll(q){if(q==='[data-tab]')return tabs;throw Error(q)}};
new Function('window','document',js)({SenModels:M},document);
const $=id=>document.getElementById(id),set=(id,v)=>{$(id).value=String(v);$(id).handlers.input()},auto=()=>$('d-auto').onclick(),svg=()=>$('d-path-svg').innerHTML,note=()=>$('d-path-note').textContent,flows=()=>(svg().match(/class="flow"/g)||[]).length;
eq(flows(),3);ok(svg().includes('COM → 0 V'));ok(note().includes('PLC girişleri: 1'));
set('distance',6);eq(flows(),0);eq($('d-bits').textContent,'0');set('distance',3);
set('pol','NPN');eq(flows(),0);ok(note().includes('geçersiz'));auto();eq(flows(),3);ok(svg().includes('COM → +24 V'));ok(svg().indexOf('I0.0 yükü')<svg().indexOf('BK · Q')===false||svg().includes('x="214" y="115"'));ok(svg().includes('NPN akım çeker'));
set('kind','4dc');auto();eq(flows(),3);ok(svg().includes('WH · Q̅'));eq($('d-bits').textContent,'1 / 0');set('distance',6);eq(flows(),3);eq($('d-bits').textContent,'0 / 1');ok(note().includes('tamamlayıcı'));
set('contact','NC');eq($('d-bits').textContent,'1 / 0');eq(flows(),3);set('contact','NO');
set('kind','2dc');auto();eq($('d-bits').textContent,'0');eq(flows(),3);ok(svg().includes('Kesim / kaçak akım'));set('leak',0);eq(flows(),0);set('leak',4);eq($('d-bits').textContent,'1');ok(note().includes('farklı'));set('leak',2);eq($('d-bits').textContent,'?');ok(note().includes('belirsiz'));set('distance',3);eq($('d-bits').textContent,'1');set('drop',16);eq($('d-bits').textContent,'?');ok(note().includes('belirsiz'));set('drop',3);
set('kind','2ac');auto();ok(svg().includes('Uygun AC yük'));ok(svg().includes('V RMS'));ok(note().includes('DC PLC giriş biti değildir'));eq(flows(),3);$('d-clear').onclick();eq(flows(),0);ok(note().includes('geçersiz'));eq($('d-voltage').textContent,'—');
eq(tabs.length,5);ok($('analog-svg').innerHTML.length>0);ok($('atlas-grid').innerHTML.length>0);eq($('a-scaled').textContent,'50%');
const av=()=> $('a-process-svg').innerHTML,am=()=> $('a-meter-svg').innerHTML,ap=()=> $('a-process-note').textContent;
for(const [kind,unit] of [['2','mA'],['3','V'],['4','mA']]){
 set('a-kind',kind);$('a-auto').onclick();
 for(const n of [0,25,50,100]){set('a-level',n);const value=unit==='mA'?4+16*n/100:n/10;eq($('a-read').textContent,value.toFixed(2)+' '+unit);eq($('a-scaled').textContent,n+'%');ok(av().includes('data-analog-point="true"'));ok(ap().includes('PLC '+n+'%'));}
 set('meter-mode','V');set('meter-place','parallel');ok(am().includes('Doğru ölçüm konumu'));eq($('meter-read').textContent,unit==='mA'?'5.00 V':'10.00 V');
 set('meter-mode','mA');ok(am().includes('YANLIŞ'));eq($('meter-read').textContent,'—');
 set('meter-place','series');eq($('meter-read').textContent,unit==='mA'?'20.00 mA':'—');ok(am().includes(unit==='mA'?'Doğru ölçüm konumu':'akım tanımlı değil'));
 set('meter-mode','V');ok(am().includes('voltmetre seri olmaz'));
 $('a-clear').onclick();ok(!av().includes('data-analog-point="true"'));ok(ap().includes('sıfır kabul edilmez'));eq($('a-read').textContent,'—');eq($('meter-read').textContent,'—');
}

for(const kind of ['2','3','4']){
 set('a-kind',kind);$('a-auto').onclick();set('meter-mode','V');set('meter-place','parallel');
 const expected=M.analogSetup(kind);
 const edges=()=>[...am().matchAll(/data-net-edge="([^"]+)"/g)].map(m=>m[1]);
 const terminals=()=>[...am().matchAll(/data-net-terminal="([^"]+)"/g)].map(m=>m[1]);
 eq(terminals().sort().join(','),expected.t.slice().sort().join(','));ok(am().includes('data-ai-load="'+(kind==='3'?'voltage':'250')+'"'));
 eq(edges().filter(e=>!e.startsWith('METER:')).sort().join(','),expected.edges.slice().sort().join(','));
 ok(edges().includes('METER:AI')&&edges().includes('METER:REF'));
 if(kind==='4'){ok(!edges().includes(M.key('M','REF')));ok(edges().includes(M.key('RET','REF')));}
 set('meter-mode','mA');ok(!edges().some(e=>e.startsWith('METER:')));ok(am().includes('Bağlanmadı'));eq($('meter-read').textContent,'—');
 set('meter-place','series');const signal=M.key(kind==='2'?'TXM':'OUT','AI');eq(edges().filter(e=>e===signal).length,kind==='3'?1:2);
 $('a-clear').onclick();ok(am().includes('stroke-dasharray="5 4"'));ok($('a-path-note').textContent.includes('referansıdır'));
}

for(const kind of ['2','3','4']){
 set('a-kind',kind);$('a-auto').onclick();
 set('meter-mode','V');set('meter-place','parallel');
 const expected=M.analogSetup(kind),board=()=>$('a-board-svg').innerHTML;
 const edges=()=>[...board().matchAll(/data-board-edge="([^"]+)" data-board-a="([^"]+)" data-board-b="([^"]+)"/g)];
 const ids=()=>[...board().matchAll(/data-board-terminal="([^"]+)"/g)].map(m=>m[1]);
 eq(ids().sort().join(','),expected.t.slice().sort().join(','));
 eq(edges().map(m=>m[1]).sort().join(','),expected.edges.slice().sort().join(','));
 for(const e of edges()){eq(M.key(e[2],e[3]),e[1]);ok(ids().includes(e[2])&&ids().includes(e[3]));const tail=board().slice(e.index);const d=/ d="([^"]+)"/.exec(tail)[1];const centers=[e[2],e[3]].map(id=>{const t=board().split('data-board-terminal="'+id+'"')[1];const m=/<circle cx="([^"]+)" cy="([^"]+)"/.exec(t);return m.slice(1).map(Number).map(v=>v.toFixed(2)).join(',');});ok(d.startsWith('M'+centers[0]+'L'));ok(d.endsWith('L'+centers[1]));}
 for(const n of [0,50,100]){set('a-level',n);ok($('a-board-note').textContent.includes('Tank '+n+'%'));ok(board().includes($('a-read').textContent));}
 $('a-clear').onclick();eq(edges().length,0);eq(ids().length,expected.t.length);ok($('a-board-note').textContent.includes('geçerli ölçüm vermiyor'));
 // Wire controller: same actual edge added to the interactive schematic and board.
 const pick=id=>$('analog-svg').handlers.click({target:{closest:()=>({dataset:{terminal:id}})}});
 pick('P');pick('M');eq(edges().length,1);eq(edges()[0][1],M.key('P','M'));ok($('a-board-note').textContent.includes('geçerli ölçüm vermiyor'));eq($('a-read').textContent,'—');
}

for(const kind of ['2','3','4']){
 set('a-kind',kind);$('a-auto').onclick();set('a-level',50);
 const board=()=>$('a-board-svg').innerHTML, readEdges=()=>[...board().matchAll(/data-board-meter-edge="([^"]+)" data-board-a="([^"]+)" data-board-b="([^"]+)"/g)],base=()=>[...board().matchAll(/data-board-edge="([^"]+)"/g)].map(m=>m[1]), signal=M.key(kind==='2'?'TXM':'OUT','AI');
 set('meter-mode','V');set('meter-place','parallel');eq(readEdges().length,2);eq(base().sort().join(','),M.analogSetup(kind).edges.slice().sort().join(','));ok(board().includes('data-board-meter-terminal="DMM_V"'));ok(board().includes('data-board-meter-terminal="DMM_A"'));ok($('a-board-note').textContent.includes('DMM paralel'));eq(readEdges().map(x=>x[3]).join(','),'DMM_V,DMM_N');eq($('a-dmm-red-jack').textContent,'● V');
 const pins=id=>{const text=board().split((id.startsWith('DMM_')?'data-board-meter-terminal':'data-board-terminal')+'="'+id+'"')[1];return /<circle cx="([^"]+)" cy="([^"]+)"/.exec(text).slice(1).map(Number).map(x=>x.toFixed(2)).join(',');};
 const endpoints=()=>{for(const e of readEdges()){const d=/ d="([^"]+)"/.exec(board().slice(e.index))[1];ok(d.startsWith('M'+pins(e[2])+'L'));ok(d.endsWith('L'+pins(e[3])));}};endpoints();
 set('meter-mode','mA');eq(readEdges().length,0);ok(base().includes(signal));
 set('meter-place','series');eq(readEdges().length,kind==='3'?0:2);eq(base().includes(signal),kind==='3');
 if(kind!=='3'){eq($('a-dmm-red-jack').textContent,'● mA/µA');ok(!readEdges().some(x=>x[2]==='DMM_A'||x[3]==='DMM_A'));eq(readEdges().map(x=>[x[2],x[3]].join('>')).join(','),(kind==='2'?'TXM':'OUT')+'>DMM_MA,DMM_N>AI');ok($('a-board-note').textContent.includes('doğrudan sinyal kablosu çıkarıldı'));endpoints();}
 $('a-clear').onclick();eq(readEdges().length,0);eq(base().length,0);eq($('meter-read').textContent,'—');ok(!am().includes('METER:AI'));ok(am().includes('Bağlanmadı'));
}

for(const kind of ['2','3','4']){
 set('a-kind',kind);$('a-auto').onclick();set('a-level',50);
 const ref=$('a-reference-svg').innerHTML,note=$('a-reference-note').textContent;
 eq([...ref.matchAll(/data-reference-pin="/g)].length,14);
 for(const [pin,fn] of [['X10/1','L+'],['X10/2','M'],['X10/3','FE'],['X10/4','AI0+'],['X10/5','AI0−'],['X11/4','AI2+'],['X11/7','AI3−']])ok(ref.includes('data-reference-pin="'+pin+'" data-reference-function="'+fn+'"'));
 ok(note.includes('270–290 Ω'));ok(note.includes('250 Ω eğitim yükü'));ok(note.includes('X10/4'));ok(note.includes('X10/5'));
 eq(ref.includes('data-reference-device="LH100"'),kind==='2');eq(av().includes('data-process-probe="LH100"'),kind==='2');
 if(kind==='2'){ok(ref.includes('data-reference-conductor="TXP"'));ok(ref.includes('data-reference-conductor="TXM"'));ok(ref.includes('data-reference-conductor="PE"'));ok(note.includes('TX− yeşil'));}else {const mapping=kind==='3'?{'1':'TXP','2':'OUT','3':'TXM','4':'NC_DIGITAL'}:{'12':'TXP','13':'TXM','14':'PE','22':'OUT','23':'RET','24':'NC_PASSIVE'};for(const [pin,id] of Object.entries(mapping))ok(ref.includes('data-tx-pin="'+pin+'" data-tx-model="'+id+'"'));ok(ref.includes('data-reference-device="'+(kind==='3'?'UGT583':'LUT400')+'"'));ok(note.includes(kind==='3'?'Gerçek cihaz 4 pinlidir':'yalıtım özelliği bu referansla doğrulanmadı'));eq($('a-read').textContent,kind==='3'?'5.00 V':'12.00 mA');}
}

const atlasCard=k=>$('atlas-grid').innerHTML.split('<article data-atlas-kind="'+k+'"')[1]?.split('</article>')[0]??'';
set('atlas-pos',20);set('atlas-material','metal');ok(atlasCard('cap').includes('data-output="1"'));set('atlas-material','pvc');ok(atlasCard('cap').includes('data-output="0"'));
set('atlas-pos',50);set('atlas-light','dark');for(const k of ['beam','retro']){ok(atlasCard(k).includes('data-detected="1"'));ok(atlasCard(k).includes('data-output="1"'));ok(!atlasCard(k).includes('data-ray="return"'));}
set('atlas-light','light');ok(atlasCard('beam').includes('data-output="0"'));set('atlas-pos',0);ok(atlasCard('retro').includes('data-ray="return"'));ok(atlasCard('retro').includes('data-output="1"'));
set('atlas-pos',50);set('atlas-reflect','white');ok(atlasCard('diff').includes('data-detected="1"'));set('atlas-reflect','black');ok(atlasCard('diff').includes('data-detected="0"'));
for(const k of ['cap','retro','diff'])for(const n of ['1','3','4'])ok(atlasCard(k).includes('data-atlas-pin="'+n+'"'));ok(!atlasCard('beam').includes('data-atlas-pin='));
for(const p of [0,24,25,50,75,76,100]){set('atlas-pos',p);for(const k of ['beam','retro']){const c=atlasCard(k),m=/data-target="[^"]+"><path d="M[^ ]+ ([\d.]+)/.exec(c);ok(m);const y=Number(m[1]);eq(y<=55+1e-8&&y+34>=55-1e-8,c.includes('data-detected="1"'));}}

for(const [fault,valid,tx,rx,wire] of [['none',true,true,true,true],['tx-power',false,false,true,true],['rx-power',false,true,false,true],['q-open',false,true,true,false]]){
 set('atlas-pos',50);set('atlas-light','dark');set('atlas-beam-fault',fault);const c=atlasCard('beam');
 for(const [pin,net] of [['TX:1','L+'],['TX:3','M'],['RX:1','L+'],['RX:3','M'],['RX:4','Q']])ok(c.includes('data-beam-pin="'+pin+'" data-net="'+net+'"'));
 eq(c.includes('data-beam-edge="TX:1" data-connected="1"'),tx);eq(c.includes('data-beam-edge="RX:1" data-connected="1"'),rx);eq(c.includes('data-beam-edge="RX:4" data-connected="1"'),wire);
 eq(c.includes('data-ray="outgoing"'),tx);eq(c.includes('data-plc-valid="0"'),!valid);eq(c.includes('data-beam-current="Q"'),rx&&wire);
 eq(c.includes('data-q="1"'),valid);ok(c.includes('data-shell="TX"'));ok(c.includes('data-shell="RX"'));
}
set('atlas-beam-fault','none');set('atlas-pos',0);set('atlas-light','dark');ok(atlasCard('beam').includes('data-q="0"'));ok(!atlasCard('beam').includes('data-beam-current="Q"'));set('atlas-light','light');ok(atlasCard('beam').includes('data-q="1"'));ok(atlasCard('beam').includes('data-beam-current="Q"'));
set('atlas-pos',0);set('atlas-beam-fault','tx-power');set('atlas-light','dark');ok(atlasCard('beam').includes('data-beam-current="Q"'));ok(atlasCard('beam').includes('alıcı çıkışı 1'));set('atlas-light','light');ok(!atlasCard('beam').includes('data-beam-current="Q"'));ok(atlasCard('beam').includes('alıcı çıkışı 0'));set('atlas-beam-fault','rx-power');ok(atlasCard('beam').includes('enerjisiz; doğrulanamaz'));set('atlas-beam-fault','none');
for(const k of ['cap','retro','diff']){
 const c=atlasCard(k);for(const [n,net] of [['1','L+'],['3','M'],['4','Q']]){ok(c.includes('data-physical-pin="S:'+n+'" data-physical-net="'+net+'" data-physical-connected="1"'));ok(c.includes('data-physical-edge="S:'+n+'" data-net="'+net+'" data-connected="1"'));ok(c.includes('data-atlas-pin="'+n+'"'));}
 ok(c.includes('data-physical-pin="S:2" data-physical-net="NC" data-physical-connected="0"'));
}
for(const fault of ['none','tx-power','rx-power','q-open']){
 set('atlas-beam-fault',fault);set('atlas-pos',50);set('atlas-light','dark');const c=atlasCard('beam');
 for(const [pin,net] of [['TX:1','L+'],['TX:3','M'],['RX:1','L+'],['RX:3','M'],['RX:4','Q']]){
 const connected=!(fault==='tx-power'&&pin==='TX:1'||fault==='rx-power'&&pin==='RX:1'||fault==='q-open'&&pin==='RX:4');
 ok(c.includes('data-physical-pin="'+pin+'" data-physical-net="'+net+'" data-physical-connected="'+Number(connected)+'"'));ok(c.includes('data-physical-edge="'+pin+'" data-net="'+net+'" data-connected="'+Number(connected)+'"'));ok(c.includes('data-beam-edge="'+pin+'" data-connected="'+Number(connected)+'"'));
 }
 for(const pin of ['TX:2','TX:4','RX:2'])ok(c.includes('data-physical-pin="'+pin+'" data-physical-net="NC" data-physical-connected="0"'));
 eq(c.includes('data-physical-current="RX:4"'),c.includes('data-beam-current="Q"'));
}
set('atlas-beam-fault','none');
for(const k of ['cap','retro','diff','beam']){
 const c=atlasCard(k);const groups=k==='beam'?[['TX',44],['RX',164]]:[['S',78]];
 for(const [d,x] of groups){
 ok(c.includes('data-connector="'+d+'" data-face="male-key-up"'));
 for(const [n,dx,dy] of [['1',11,-11],['2',-11,-11],['3',-11,11],['4',11,11]]){
 const m=new RegExp('data-physical-pin="'+d+':'+n+'"[^>]*cx="([^"]+)" cy="([^"]+)"').exec(c);ok(m);eq(Number(m[1]),x+dx);eq(Number(m[2]),43+dy);
 }
 }
}
const cap=atlasCard('cap');ok(cap.includes('data-body-material="PBT"'));ok(cap.includes('data-nominal-length-mm="90"'));ok(cap.includes('data-thread-mm="30"'));ok(cap.includes('data-thread-pitch-mm="1.5"'));eq((cap.match(/data-locknut="true"/g)||[]).length,2);ok(cap.includes('PBT gövde'));ok(cap.includes('20 mm nominal'));
for(const k of ['cap','beam','retro','diff']){
 set('atlas-beam-fault','none');
 for(const p of [0,25,50,75,100]){
  set('atlas-pos',p);
  const c=atlasCard(k),q=/data-output="([01])"/.exec(c)[1];
  ok(c.includes('data-position-curve="'+k+'"'));ok(c.includes('data-position-cursor="'+p+'"'));ok(c.includes('data-position-output="'+q+'"'));ok(c.includes('zaman değil'));
 }
}
for(const material of ['metal','water','glass','pvc']){
 set('atlas-material',material);set('atlas-pos',40);const c=atlasCard('cap');ok(c.includes('data-material-detail="'+material+'"'));ok(c.includes('data-cap-gap-mm="23.0"'));ok(c.includes('d="M97 88H120 M97 85V91 M120 85V91"'));
}
for(const fault of ['tx-power','rx-power','q-open']){set('atlas-beam-fault',fault);ok(!atlasCard('beam').includes('data-position-curve="beam"'));}
set('atlas-beam-fault','none');set('atlas-pos',0);ok(atlasCard('beam').includes('data-ray="outgoing" d="M53 55L193 55"'));ok(atlasCard('retro').includes('data-ray="return" data-optical-model="shared-external-axis" d="M194 55H76L53 39"'));set('atlas-pos',50);ok(atlasCard('beam').includes('data-ray="outgoing" d="M53 55L116 55"'));
set('atlas-light','light');set('atlas-beam-fault','none');
for(const [surface,limit] of [['white',1800],['grey',900],['black',600]]){
 set('atlas-reflect',surface);
 for(const pos of [...new Set([0,Math.floor((limit-50)/17.5),Math.min(100,Math.floor((limit-50)/17.5)+1),100])]){
  set('atlas-pos',pos);const c=atlasCard('diff'),detected=50+pos*17.5<=limit;
  ok(c.includes('data-diff-limit="'+limit+'" data-diff-detected="'+Number(detected)+'"'));ok(c.includes('data-background="white"'));eq(c.includes('data-ray="return"'),detected);eq(c.includes('data-ray="weak-or-rejected"'),!detected);ok(c.includes('data-position-output="'+Number(detected)+'"'));
  const switchX=(22+1.96*(limit-50)/17.5).toFixed(4);ok(limit===1800?c.includes('d="M22 12H218"'):c.includes('H'+switchX+'V40'));
 }
}
set('atlas-reflect','black');set('atlas-pos',50);set('atlas-light','dark');ok(atlasCard('diff').includes('data-output="1"'));ok(atlasCard('diff').includes('data-diff-detected="0"'));
set('atlas-material','metal');set('atlas-pos',33);set('atlas-light','light');ok(atlasCard('cap').includes('H87.3333V40'));ok(atlasCard('cap').includes('data-position-output="1"'));set('atlas-pos',34);ok(atlasCard('cap').includes('data-position-output="0"'));
set('atlas-reflect','black');set('atlas-pos',30);set('atlas-light','light');
for(const [gap,status] of [[0,'risk'],[25,'near'],[100,'above']]){
 set('atlas-background-gap',gap);const c=atlasCard('diff');ok(c.includes('data-bg-gap-mm="'+gap+'" data-bg-status="'+status+'"'));ok(c.includes('data-bg-assessment="'+status+'"'));ok(c.includes('data-output="1"'));ok(c.includes('data-atlas-load-current="Q"'));ok(c.includes('gerçek çıkışı garanti etmez'));
}
set('atlas-pos',50);ok(atlasCard('diff').includes('data-bg-estimate="outside"'));ok(!atlasCard('diff').includes('data-atlas-load-current="Q"'));
set('atlas-reflect','white');set('atlas-pos',100);set('atlas-background-gap',150);ok(atlasCard('diff').includes('data-bg-estimate="180" data-bg-assessment="risk"'));set('atlas-background-gap',180);ok(atlasCard('diff').includes('data-bg-assessment="near"'));set('atlas-background-gap',250);ok(atlasCard('diff').includes('data-bg-assessment="above"'));
set('atlas-reflect','grey');set('atlas-pos',40);set('atlas-background-gap',0);ok(atlasCard('diff').includes('data-bg-assessment="risk"'));set('atlas-background-gap',250);ok(atlasCard('diff').includes('data-bg-assessment="above"'));
for(const k of ['cap','retro','diff']){const c=atlasCard(k);eq(c.includes('data-atlas-load-current="Q"'),c.includes('data-output="1"'));ok(c.includes('cx="165" cy="50"'));}
set('atlas-beam-fault','none');
for(const pos of [0,24,25,50,75,76,100]){
 set('atlas-pos',pos);
 for(const mode of ['light','dark']){
 set('atlas-light',mode);const c=atlasCard('retro'),blocked=pos>=25&&pos<=75,q=mode==='light'?!blocked:blocked;
 ok(c.includes('data-model="E20005" data-outer-dia-mm="84" data-active-dia-mm="80" data-depth-mm="7.7"'));ok(c.includes('data-mount-hole-mm="4"'));
 ok(c.includes('data-lens-role="receiver"'));ok(c.includes('data-lens-role="transmitter"'));ok(c.includes('data-retro-range-min-mm="75" data-retro-range-max-mm="10000" data-wavelength-nm="624" data-polarisation-filter="1"'));
 eq(c.includes('data-optical-model="shared-external-axis"'),!blocked);ok(c.includes('data-position-output="'+Number(q)+'"'));eq(c.includes('data-atlas-load-current="Q"'),q);
 }
}
for(const k of ['cap','beam','retro','diff']){
 const c=atlasCard(k);ok(c.includes('data-student-lesson="'+k+'"'));
 for(const step of ['use','principle','wire','cause','result','measure','fault','practice'])ok(c.includes('data-student-stage="'+step+'"'));
 ok(c.includes('Voltmetre: siyah prob M, kırmızı prob PLC girişi'));ok(c.includes('gerçek gerilim ölçümü değildir'));
}
set('atlas-pos',50);set('atlas-light','dark');
for(const [fault,valid,phrase] of [['none',true,'Yaklaşık 24 V'],['tx-power',false,'Önce vericinin pin 1'],['rx-power',false,'Önce alıcının pin 1'],['q-open',false,'Alıcının pin 4 ile PLC girişi']]){
 set('atlas-beam-fault',fault);const c=atlasCard('beam');ok(c.includes('data-student-valid="'+Number(valid)+'"'));ok(c.includes(phrase));eq(c.includes('Geçerli sensör ölçümü değil'),!valid);
}
set('atlas-beam-fault','none');set('atlas-light','light');ok(atlasCard('beam').includes('Yaklaşık 0 V'));ok(atlasCard('beam').includes('Q: 0 · pasif; yük: akım yok'));
set('atlas-pos',0);ok(atlasCard('beam').includes('Yaklaşık 24 V'));ok(atlasCard('beam').includes('Q: 1 · aktif; yük: akım var'));
set('atlas-beam-fault','tx-power');set('atlas-light','dark');ok(atlasCard('beam').includes('Q: 1 · aktif; yük: akım var'));ok(atlasCard('beam').includes('Geçerli sensör ölçümü değil'));
set('atlas-beam-fault','q-open');set('atlas-pos',50);ok(atlasCard('beam').includes('Q: 1 · aktif; yük: akım yok (Q kopuk)'));
set('atlas-beam-fault','rx-power');ok(atlasCard('beam').includes('Q: beslemesiz; yük: enerjisiz'));set('atlas-beam-fault','none');
set('atlas-practice','cap-pvc');$('atlas-practice-apply').onclick();ok($('atlas-practice-result').textContent.includes('Önce bir tahmin seç'));
for(const [scenario,k,answer,pos] of [['cap-pvc','cap',0,0],['beam-box','beam',1,50],['retro-clear','retro',1,0],['diff-black','diff',0,50],['beam-open','beam',0,50]]){
 set('atlas-practice',scenario);eq($('atlas-practice-answer').value,'');ok($('atlas-practice-question').textContent.length>20);eq($('atlas-practice-result').textContent,'');
 set('atlas-practice-answer',1-answer);$('atlas-practice-apply').onclick();ok($('atlas-practice-result').textContent.includes('Bir daha düşün'));eq($('atlas-pos').value,String(pos));
 set('atlas-practice-answer',answer);eq($('atlas-practice-result').textContent,'');$('atlas-practice-apply').onclick();ok($('atlas-practice-result').textContent.includes('Doğru tahmin'));
 const c=atlasCard(k);ok(c.includes('data-causal-chain="'+k+'"'));for(const i of [0,1,2])ok(c.includes('data-causal-node="'+i+'"'));
 if(scenario==='beam-open'){ok(c.includes('data-output="1"'));ok(c.includes('akım yok (Q kopuk)'));ok($('atlas-practice-result').textContent.includes('Yük akımı: 0'));}
 else{ok(c.includes('data-output="'+answer+'"'));ok($('atlas-practice-result').textContent.includes('Q: '+answer));}
 set('atlas-pos',25);eq($('atlas-practice-result').textContent,'');
}
set('atlas-pos',50);set('atlas-light','dark');
for(const [fault,vals] of [['none',[24,24,24,24,24]],['tx-power',[24,'unknown',24,24,24]],['rx-power',[24,24,'unknown','unknown','unknown']],['q-open',[24,24,24,24,0]]]){
 set('atlas-beam-fault',fault);
 for(const [i,point] of ['supply','tx','rx','q','plc'].entries()){
 set('atlas-meter-point',point);const c=atlasCard('beam');ok(c.includes('data-beam-meter="'+point+'" data-meter-voltage="'+vals[i]+'"'));ok(c.includes('data-meter-probe="red"'));ok(c.includes('data-meter-probe="black"'));ok(c.includes('fiziksel cihaz ölçümü değildir'));
 }
}
set('atlas-beam-fault','q-open');set('atlas-meter-point','q');ok(atlasCard('beam').includes('PLC tarafına ulaşmıyor'));set('atlas-light','light');ok(atlasCard('beam').includes('data-meter-voltage="unknown"'));set('atlas-meter-point','plc');ok(atlasCard('beam').includes('data-meter-voltage="0"'));ok(atlasCard('beam').includes('cx="151" cy="97"'));
set('atlas-beam-fault','none');set('atlas-meter-point','plc');
set('atlas-pos',50);set('atlas-light','dark');
for(const fault of ['none','tx-power','rx-power','q-open']){
 set('atlas-beam-fault',fault);
 for(const [point,pin,x,y] of [['tx','TX:1',55,32],['rx','RX:1',175,32],['q','RX:4',175,54],['plc',null,0,0],['supply',null,0,0]]){
 set('atlas-meter-point',point);const c=atlasCard('beam');
 ok(c.includes('data-meter-probe="red" data-probe-point="'+point+'"'));
 ok(c.includes('data-physical-probe="black" data-probe-pin="RX:3" cx="153" cy="54"'));
 eq(c.includes('data-physical-probe="red"'),!!pin);
 if(pin)ok(c.includes('data-physical-probe="red" data-probe-pin="'+pin+'" cx="'+x+'" cy="'+y+'"'));
 ok(c.includes('data-probe-reference="'+(pin??'external')+'"'));ok(c.includes('uygun M12 ölçüm adaptörü'));ok(c.includes('çıplak pinlerine prob sokma'));
 eq((c.match(/data-optical-frame="upper"/g)||[]).length,2);eq((c.match(/data-optical-frame="lower"/g)||[]).length,2);
 }
}
for(const k of ['cap','retro','diff'])ok(!atlasCard(k).includes('data-physical-probe='));
set('atlas-beam-fault','none');set('atlas-meter-point','plc');
for(const k of ['cap','retro','diff','beam']){
 const c=atlasCard(k),groups=k==='beam'?[['TX',60],['RX',180]]:[['S',120]];
 for(const [d,x] of groups){
 ok(c.includes('data-socket-device="'+d+'" data-socket-model="EVC001" data-socket-face="female-key-up"'));
 for(const [n,dx,dy] of [['1',-11,-11],['2',11,-11],['3',11,11],['4',-11,11]]){
 const m=new RegExp('data-socket-pin="'+d+':'+n+'" data-socket-net="([^"]+)" data-socket-connected="([01])" cx="([^"]+)" cy="([^"]+)"').exec(c);
 const a=new RegExp('data-physical-pin="'+d+':'+n+'" data-physical-net="([^"]+)" data-physical-connected="([01])"').exec(c);
 ok(m&&a);eq(m[1],a[1]);eq(m[2],a[2]);eq(Number(m[3]),x+dx);eq(Number(m[4]),45+dy);
 }
 }
 ok(c.includes('1 kahverengi, 2 beyaz, 3 mavi, 4 siyah'));ok(c.includes('enerjiyi kes'));
}
for(const fault of ['none','tx-power','rx-power','q-open']){
 set('atlas-beam-fault',fault);
 for(const [point,pin] of [['tx','TX:1'],['rx','RX:1'],['q','RX:4'],['plc',null],['supply',null]]){
 set('atlas-meter-point',point);const c=atlasCard('beam');eq(c.includes('data-socket-probe="red"'),!!pin);if(pin)ok(c.includes('data-socket-probe="red" data-socket-probe-pin="'+pin+'"'));ok(c.includes('data-socket-probe="black" data-socket-probe-pin="RX:3"'));
 for(const id of ['TX:1','TX:3','RX:1','RX:3','RX:4']){
 const a=new RegExp('data-physical-pin="'+id+'" data-physical-net="([^"]+)" data-physical-connected="([01])"').exec(c),b=new RegExp('data-socket-pin="'+id+'" data-socket-net="([^"]+)" data-socket-connected="([01])"').exec(c);ok(a&&b);eq(a[1],b[1]);eq(a[2],b[2]);
 }
 }
}
set('atlas-beam-fault','none');set('atlas-meter-point','plc');
set('atlas-material','metal');set('atlas-reflect','white');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open']){
 set('atlas-single-fault',fault);
 for(const point of ['supply','pin1','q','plc']){
  set('atlas-single-meter',point);
  for(const k of ['cap','retro','diff']){
   const c=atlasCard(k),wire=fault==='none',voltage=point==='plc'&&!wire?0:24;
   ok(c.includes('data-single-meter="'+k+'" data-single-point="'+point+'" data-meter-voltage="'+voltage+'"'));
   ok(c.includes('data-single-probe="red" data-probe-point="'+point+'"'));
   ok(c.includes('data-physical-probe="black" data-probe-pin="S:3"'));
   ok(c.includes('data-socket-probe="black" data-socket-probe-pin="S:3"'));
   const pin=point==='q'?'S:4':point==='pin1'?'S:1':null;
   eq(c.includes('data-physical-probe="red"'),!!pin);
   if(pin){ok(c.includes('data-physical-probe="red" data-probe-pin="'+pin+'"'));ok(c.includes('data-socket-probe="red" data-socket-probe-pin="'+pin+'"'));}
   ok(c.includes('data-physical-pin="S:4" data-physical-net="Q" data-physical-connected="'+Number(wire)+'"'));
   eq(c.includes('data-atlas-load-current="Q"'),wire);eq(c.includes('data-physical-current="S:4"'),wire);eq(c.includes('data-single-break="Q"'),!wire);ok(c.includes('data-output="1"'));
   eq(c.includes('akım yok (Q kopuk)'),!wire);
  }
 }
}
set('atlas-pos',100);set('atlas-material','pvc');set('atlas-single-meter','q');ok(atlasCard('cap').includes('data-meter-voltage="unknown"'));
set('atlas-single-meter','plc');ok(atlasCard('cap').includes('data-meter-voltage="0"'));
set('atlas-single-meter','off');ok(!atlasCard('cap').includes('data-single-meter='));
set('atlas-single-fault','none');
set('atlas-pos',0);set('atlas-material','metal');set('atlas-reflect','white');set('atlas-light','light');set('atlas-single-fault','power-open');
for(const [point,voltage] of [['supply',24],['pin1','unknown'],['q','unknown'],['plc','unknown']]){
 set('atlas-single-meter',point);
 for(const k of ['cap','retro','diff']){
 const c=atlasCard(k);ok(c.includes('data-single-meter="'+k+'" data-single-point="'+point+'" data-meter-voltage="'+voltage+'"'));ok(c.includes('data-single-break="L+"'));ok(c.includes('data-physical-pin="S:1" data-physical-net="L+" data-physical-connected="0"'));ok(c.includes('data-socket-pin="S:1" data-socket-net="L+" data-socket-connected="0"'));ok(c.includes('data-single-powered="0"'));ok(c.includes('Q: beslemesiz; yük: enerjisiz'));ok(!c.includes('data-atlas-load-current="Q"'));ok(!c.includes('data-physical-current="S:4"'));ok(!c.includes('data-position-curve='));ok(!c.includes('data-ray="outgoing"'));ok(!c.includes('data-field="capacitive"'));ok(c.includes('Önce besleme +24 V'));
 }
}
set('atlas-single-fault','none');set('atlas-single-meter','plc');for(const k of ['cap','retro','diff']){const c=atlasCard(k);ok(c.includes('data-output="1"'));ok(c.includes('data-meter-voltage="24"'));ok(c.includes('data-atlas-load-current="Q"'));ok(c.includes('data-position-curve='));}
set('atlas-pos',0);set('atlas-material','metal');set('atlas-reflect','white');set('atlas-light','light');set('atlas-single-fault','m-open');
for(const [point,voltage] of [['supply',24],['pin1',24],['pin3','unknown'],['q','unknown'],['plc','unknown']]){
 set('atlas-single-meter',point);
 for(const k of ['cap','retro','diff']){
 const c=atlasCard(k);ok(c.includes('data-single-meter="'+k+'" data-single-point="'+point+'" data-meter-voltage="'+voltage+'"'));ok(c.includes('data-single-break="M"'));ok(c.includes('data-physical-pin="S:1" data-physical-net="L+" data-physical-connected="1"'));ok(c.includes('data-physical-pin="S:3" data-physical-net="M" data-physical-connected="0"'));ok(c.includes('data-socket-pin="S:3" data-socket-net="M" data-socket-connected="0"'));ok(c.includes('M65 50H110 M120 50H218'));ok(!c.includes('data-physical-probe="black"'));ok(!c.includes('data-socket-probe="black"'));ok(c.includes('Siyah COM probu kaynak M'));ok(c.includes('data-single-powered="0"'));ok(!c.includes('data-atlas-load-current="Q"'));ok(!c.includes('data-position-curve='));ok(!c.includes('data-ray="outgoing"'));ok(!c.includes('data-field="capacitive"'));ok(c.includes('M dönüşü kopuk'));
 if(point==='pin3'){ok(c.includes('data-physical-probe="red" data-probe-pin="S:3"'));ok(c.includes('data-socket-probe="red" data-socket-probe-pin="S:3"'));}
 if(point==='pin1')ok(c.includes('besleme gerilimi doğrulanmış değildir'));
 }
}
for(const fault of ['none','q-open','power-open']){set('atlas-single-fault',fault);set('atlas-single-meter','pin3');for(const k of ['cap','retro','diff']){const c=atlasCard(k);ok(c.includes('data-single-point="pin3" data-meter-voltage="0"'));ok(c.includes('data-physical-pin="S:3" data-physical-net="M" data-physical-connected="1"'));ok(c.includes('data-physical-probe="red" data-probe-pin="S:3"'));}}
set('atlas-single-fault','none');set('atlas-single-meter','off');
set('atlas-material','metal');set('atlas-reflect','white');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open','power-open','m-open']){
 set('atlas-single-fault',fault);set('atlas-single-meter','across');
 for(const k of ['cap','retro','diff']){
 const c=atlasCard(k),v=['none','q-open'].includes(fault)?24:'unknown';
 ok(c.includes('data-single-meter="'+k+'" data-single-point="across" data-meter-voltage="'+v+'" data-meter-reference="sensor-pin3"'));
 ok(c.includes('data-single-probe="red" data-probe-point="across" cx="65" cy="15"'));
 ok(c.includes('data-single-probe="black" cx="65" cy="50"'));
 ok(c.includes('data-physical-probe="red" data-probe-pin="S:1"'));ok(c.includes('data-physical-probe="black" data-probe-pin="S:3"'));
 ok(c.includes('data-socket-probe="red" data-socket-probe-pin="S:1"'));ok(c.includes('data-socket-probe="black" data-socket-probe-pin="S:3"'));
 ok(c.includes('Siyah COM: Sensör pin 3'));ok(c.includes(v===24?'İki besleme ucu da bağlı':'kesin 0 V kabul etme'));
 eq(c.includes('data-atlas-load-current="Q"'),fault==='none');
 }
}
set('atlas-single-fault','m-open');set('atlas-single-meter','pin1');for(const k of ['cap','retro','diff']){const c=atlasCard(k);ok(c.includes('data-meter-voltage="24" data-meter-reference="source-M"'));ok(c.includes('data-single-probe="black" cx="218" cy="50"'));ok(!c.includes('data-physical-probe="black"'));}
set('atlas-single-fault','none');set('atlas-single-meter','off');
set('atlas-material','metal');set('atlas-reflect','white');set('atlas-light','light');set('atlas-pos',0);
const diagPoints=['supply','pin1','pin3','across','q','plc'];
for(const [fault,voltages] of [['none',[24,24,0,24,24,24]],['q-open',[24,24,0,24,24,0]],['power-open',[24,'unknown',0,'unknown','unknown','unknown']],['m-open',[24,24,'unknown','unknown','unknown','unknown']]]){
 set('atlas-single-fault',fault);set('atlas-single-meter','off');
 for(const [i,point] of diagPoints.entries()){
 $('atlas-diagnosis-next').onclick();eq($('atlas-single-meter').value,point);ok($('atlas-diagnosis-step').textContent.startsWith((i+1)+' / 6'));
 for(const k of ['cap','retro','diff']){
 const c=atlasCard(k);ok(c.includes('data-diagnosis-guide="'+k+'" data-diagnosis-point="'+point+'" data-diagnosis-index="'+i+'"'));ok(c.includes('data-diagnosis-stage="'+i+'" data-selected="1"'));eq((c.match(/data-selected="1"/g)||[]).length,1);ok(c.includes('data-diagnosis-hint="'+i+'"'));ok(c.includes('data-single-point="'+point+'" data-meter-voltage="'+voltages[i]+'"'));ok(c.includes('öğretmen gözetimi'));
 }
 ok(!atlasCard('beam').includes('data-diagnosis-guide='));
 }
 $('atlas-diagnosis-next').onclick();eq($('atlas-single-meter').value,'supply');
}
set('atlas-single-fault','none');set('atlas-single-meter','off');ok(!atlasCard('cap').includes('data-diagnosis-guide='));
set('atlas-material','metal');set('atlas-reflect','white');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open','power-open','m-open']){
 set('atlas-single-fault',fault);
 for(const [k,tag] of [['cap','KI5082'],['retro','O5P500'],['diff','O5H500']]){
 const c=atlasCard(k),power=['none','q-open'].includes(fault);
 ok(c.includes('data-device-powered="'+Number(power)+'"'));
 ok(c.includes('data-status-led="'+tag+'" data-led-role="output" data-led-on="'+Number(power)+'"'));
 if(k!=='cap'){ok(c.includes('data-surface="representational-PA-steel"'));ok(c.includes('data-optic="emit" data-optic-active="'+Number(power)+'"'));ok(c.includes('data-optic="receive" data-optic-active="'+Number(power)+'"'));}
 }
}
set('atlas-single-fault','none');
for(const fault of ['none','q-open','tx-power','rx-power']){
 set('atlas-beam-fault',fault);const c=atlasCard('beam'),tx=fault!=='tx-power',rx=fault!=='rx-power';
 ok(c.includes('data-status-led="O5S500" data-led-role="power" data-led-on="'+Number(tx)+'"'));
 ok(c.includes('data-status-led="O5E500" data-led-role="output" data-led-on="'+Number(tx&&rx)+'"'));
 ok(c.includes('data-optic="emit" data-optic-active="'+Number(tx)+'"'));
 ok(c.includes('data-optic="receive" data-optic-active="'+Number(tx&&rx)+'"'));
}
set('atlas-beam-fault','none');set('atlas-pos',50);const b=atlasCard('beam');ok(b.includes('data-optic="receive" data-optic-active="0"'));ok(b.includes('data-status-led="O5S500" data-led-role="power" data-led-on="1"'));ok(b.includes('data-status-led="O5E500" data-led-role="output" data-led-on="0"'));
for(const fault of ['none','q-open','power-open','m-open']){
 set('atlas-single-fault',fault);set('atlas-material','metal');set('atlas-pos',0);const c=atlasCard('cap');
 ok(c.includes('data-body-length-mm="80" data-thread-length-mm="61" data-nut-material="PA" data-nut-width-mm="36" data-nut-thickness-mm="5" data-mounting="non-flush"'));
 ok(c.includes('data-cap-part="pbt-housing"'));ok(c.includes('data-cap-part="teach-buttons" data-material="TPE-U"'));ok(c.includes('data-cap-part="sensing-face"'));
 eq((c.match(/data-cap-nut="PA"/g)||[]).length,2);eq((c.match(/data-cap-thread="1"/g)||[]).length,40);
 ok(c.includes('data-cap-dimension="overall-90"'));ok(c.includes('data-cap-dimension="thread-61"'));
 ok(c.includes('data-cap-mechanical-teaching="1"'));ok(c.includes('gömme montaj için değildir'));ok(c.includes('özgün CAD değildir'));
}
set('atlas-single-fault','none');
for(const fault of ['none','q-open','power-open','m-open']){
 set('atlas-single-fault',fault);const c=atlasCard('diff');ok(c.includes('data-o5-mechanical="O5H500" data-height-mm="56" data-width-mm="18.2" data-depth-mm="46.8" data-overall-mm="70.3" data-hole-pitch-mm="25"'));eq((c.match(/data-o5-mount-hole="5"/g)||[]).length,2);ok(c.includes('2 Nm'));ok(c.includes('özgün STEP veya fotogerçekçi model değildir'));ok(!atlasCard('cap').includes('data-o5-mechanical='));
}
set('atlas-single-fault','none');
set('atlas-material','metal');set('atlas-light','light');
for(const fault of ['none','q-open','power-open','m-open']){
 set('atlas-single-fault',fault);
 for(const pos of [0,50,100]){
 set('atlas-pos',pos);const c=atlasCard('retro'),power=['none','q-open'].includes(fault),rx=power&&pos!==50;
 ok(c.includes('data-retro-mechanical="O5P500" data-height-mm="56" data-width-mm="18.2" data-depth-mm="46.8" data-overall-mm="70.3" data-hole-pitch-mm="25"'));
 ok(c.includes('data-retro-mech-lens="receiver" data-center-mm="17" data-active="'+Number(rx)+'"'));
 ok(c.includes('data-retro-mech-lens="transmitter" data-center-mm="36.5" data-active="'+Number(power)+'"'));
 eq((c.match(/data-retro-mount-hole="5"/g)||[]).length,2);
 ok(c.includes('data-retro-mechanical-teaching="1"'));ok(c.includes('2 Nm altında'));ok(c.includes('özgün CAD değildir'));
 eq(c.includes('data-ray="outgoing"'),power);eq(c.includes('data-ray="return"'),rx);
 ok(!atlasCard('diff').includes('data-retro-mechanical='));
 }
}
set('atlas-single-fault','none');set('atlas-pos',0);
for(const fault of ['none','q-open','tx-power','rx-power']){
 set('atlas-beam-fault',fault);
 for(const light of ['light','dark']){
 set('atlas-light',light);
 for(const pos of [0,50,100]){
 set('atlas-pos',pos);const c=atlasCard('beam'),tx=fault!=='tx-power',rx=fault!=='rx-power',received=tx&&pos!==50,q=rx&&(light==='light'?received:!received);
 ok(c.includes('data-beam-mech-layout="front-pair" data-axis-offset-mm="17" data-distance-scaled="0"'));
 for(const [tag,power] of [['O5S500',tx],['O5E500',rx]])ok(c.includes('data-beam-mechanical="'+tag+'" data-height-mm="56" data-width-mm="18.2" data-depth-mm="46.8" data-overall-mm="70.3" data-powered="'+Number(power)+'"'));
 ok(c.includes('data-beam-mech-axis="emit" data-center-mm="17" data-active="'+Number(tx)+'"'));
 ok(c.includes('data-beam-mech-axis="receive" data-center-mm="17" data-active="'+Number(rx&&received)+'"'));
 ok(c.includes('data-beam-mech-indicator="O5S500" data-role="power" data-on="'+Number(tx)+'"'));
 ok(c.includes('data-beam-mech-indicator="O5E500" data-role="output" data-on="'+Number(q)+'"'));
 eq(c.includes('data-beam-mech-ray="1"'),tx);eq(c.includes('data-beam-mech-obstacle="1"'),pos===50);
 ok(c.includes('data-beam-mechanical-teaching="1"'));ok(c.includes('Özgün CAD değildir'));ok(!atlasCard('retro').includes('data-beam-mech-layout='));
 }
 }
}
set('atlas-beam-fault','none');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open','tx-power','rx-power']){
 set('atlas-beam-fault',fault);
 for(const light of ['light','dark']){
 set('atlas-light',light);
 for(const pos of [0,50,100]){
 set('atlas-pos',pos);
 const c=atlasCard('beam'),tx=fault!=='tx-power',rx=fault!=='rx-power',wire=fault!=='q-open',received=tx&&pos!==50,q=rx&&(light==='light'?received:!received),load=q&&wire;
 ok(c.includes('data-beam-load="'+Number(load)+'"'));ok(c.includes('data-beam-load-explanation="'+Number(load)+'"'));
 eq(c.includes('data-beam-load-return="1"'),load);eq(c.includes('data-beam-current="Q"'),load);eq(c.includes('data-physical-current="RX:4"'),load);
 if(load){ok(c.includes('data-beam-load-return="1" d="M151 97V101 M151 111V116H218"'));ok(c.includes('geleneksel akım yönünü'));}else{ok(c.includes(!rx?'Q ve yük akımı doğrulanamaz':!wire?'PLC yüküne akım ulaşmaz':'Q pasif: PLC giriş yükü'));}
 ok(c.includes('Sensörün kendi besleme akımı, PLC giriş yükü akımından farklıdır.'));
 }
 }
}
set('atlas-beam-fault','none');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open','tx-power','rx-power']){
 set('atlas-beam-fault',fault);
 for(const light of ['light','dark']){
 set('atlas-light',light);
 for(const pos of [0,50,100]){
 set('atlas-pos',pos);const c=atlasCard('beam'),tx=fault!=='tx-power',rx=fault!=='rx-power',wire=fault!=='q-open',received=tx&&pos!==50,q=rx&&(light==='light'?received:!received);
 for(const [d,on] of [['TX',tx],['RX',rx]]){
 for(const n of ['1','3']){eq(c.includes('data-beam-supply-current="'+d+':'+n+'"'),on);eq(c.includes('data-physical-supply-current="'+d+':'+n+'"'),on);}
 eq(c.includes('data-beam-supply-current="'+d+':inside"'),on);
 }
 eq(c.includes('data-beam-current="Q"'),q&&wire);eq(c.includes('data-beam-load-return="1"'),q&&wire);
 ok(c.includes('Turkuaz çizgiler besleme devresini'));ok(c.includes('akım miktarını veya ortak damardaki toplam akımı göstermez'));
 if(tx){ok(c.includes('data-beam-supply-current="TX:1" d="M180 27H64"'));ok(c.includes('data-beam-supply-current="TX:3" d="M64 47H218"'));}
 if(rx){ok(c.includes('data-beam-supply-current="RX:1" d="M180 78H64"'));ok(c.includes('data-beam-supply-current="RX:3" d="M64 116H218"'));}
 }
 }
}
set('atlas-beam-fault','none');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open','power-open','m-open']){
 set('atlas-single-fault',fault);
 for(const light of ['light','dark']){
 set('atlas-light',light);
 for(const pos of [0,50,100]){
 set('atlas-pos',pos);set('atlas-material','metal');set('atlas-reflect','white');
 for(const k of ['cap','retro','diff']){
 const c=atlasCard(k),powered=fault==='none'||fault==='q-open',det=k==='cap'?5+pos*.45<=20:k==='retro'?!(pos>=25&&pos<=75):50+pos*17.5<=1800,q=powered&&(k==='cap'?det:light==='light'?det:!det),load=q&&fault==='none';
 eq(c.includes('data-single-supply-current="S:1"'),powered);eq(c.includes('data-single-supply-current="S:3"'),powered);eq(c.includes('data-single-supply-current="S:inside"'),powered);
 eq(c.includes('data-physical-supply-current="S:1"'),powered);eq(c.includes('data-physical-supply-current="S:3"'),powered);
 eq(c.includes('data-atlas-load-current="Q"'),load);eq(c.includes('data-physical-current="S:4"'),load);ok(c.includes('data-single-load="'+Number(load)+'"'));
 ok(c.includes('data-single-current-teaching="1"'));ok(c.includes('Renkler akım miktarını veya ortak damardaki toplam akımı göstermez'));
 if(powered){ok(c.includes('data-single-supply-current="S:1" d="M218 15H65"'));ok(c.includes('data-single-supply-current="S:3" d="M65 50H218"'));}
 }
 }
 }
}
set('atlas-single-fault','none');set('atlas-light','light');set('atlas-pos',0);
for(const fault of ['none','q-open','tx-power','rx-power']){
 set('atlas-beam-fault',fault);
 for(const [point,dev,y,by,label] of [['tx-across','TX',27,47,'Verici'],['rx-across','RX',78,116,'Alıcı']]){
 set('atlas-meter-point',point);
 const c=atlasCard('beam'),v=(fault===(dev==='TX'?'tx-power':'rx-power'))?'unknown':24;
 ok(c.includes('data-beam-meter="'+point+'" data-meter-voltage="'+v+'" data-meter-reference="'+dev.toLowerCase()+'-pin3"'));
 ok(c.includes('data-meter-probe="red" data-probe-point="'+point+'" cx="64" cy="'+y+'"'));
 ok(c.includes('data-meter-probe="black" cx="64" cy="'+by+'"'));
 ok(c.includes('data-physical-probe="red" data-probe-pin="'+dev+':1"'));
 ok(c.includes('data-physical-probe="black" data-probe-pin="'+dev+':3"'));
 ok(c.includes('data-socket-probe="red" data-socket-probe-pin="'+dev+':1"'));
 ok(c.includes('data-socket-probe="black" data-socket-probe-pin="'+dev+':3"'));
 ok(c.includes('Siyah COM: '+label+' pin 3'));
 ok(c.includes(v===24?'Diğer cihazın beslemesini ayrıca ölç':'kesin 0 V kabul etme'));
 ok(c.includes('Seçilen cihazın kendi beslemesi ölçülüyor.'));
 }
}
set('atlas-beam-fault','none');set('atlas-meter-point','supply');
ok(atlasCard('beam').includes('data-meter-probe="black" cx="218" cy="116"'));
ok(atlasCard('beam').includes('data-meter-reference="source-M"'));
set('atlas-meter-point','plc');
for(const fault of ['tx-m-open','rx-m-open']){
 set('atlas-beam-fault',fault);
 for(const light of ['light','dark']){
 set('atlas-light',light);
 for(const pos of [0,50,100]){
 set('atlas-pos',pos);
 const tx=fault!=='tx-m-open',rx=fault!=='rx-m-open',q=rx&&(light==='light'?tx&&pos!==50:!(tx&&pos!==50));
 for(const [point,v,dev,pin] of [['tx',24,'TX',1],['rx',24,'RX',1],['tx-m',tx?0:'unknown','TX',3],['rx-m',rx?0:'unknown','RX',3],['tx-across',tx?24:'unknown','TX',1],['rx-across',rx?24:'unknown','RX',1],['plc',rx?(q?24:0):'unknown',null,null]]){
 set('atlas-meter-point',point);const c=atlasCard('beam');
 ok(c.includes('data-beam-meter="'+point+'" data-meter-voltage="'+v+'"'));
 for(const [d,on] of [['TX',tx],['RX',rx]]){
 ok(c.includes('data-beam-edge="'+d+':1" data-connected="1"'));ok(c.includes('data-beam-edge="'+d+':3" data-connected="'+Number(on)+'"'));
 ok(c.includes('data-physical-pin="'+d+':3" data-physical-net="M" data-physical-connected="'+Number(on)+'"'));
 ok(c.includes('data-socket-pin="'+d+':3" data-socket-net="M" data-socket-connected="'+Number(on)+'"'));
 eq(c.includes('data-beam-supply-current="'+d+':1"'),on);eq(c.includes('data-beam-supply-current="'+d+':3"'),on);eq(c.includes('data-physical-supply-current="'+d+':1"'),on);eq(c.includes('data-physical-supply-current="'+d+':3"'),on);
 }
 eq(c.includes('data-ray="outgoing"'),tx);eq(c.includes('data-beam-current="Q"'),q);eq(c.includes('data-beam-load-return="1"'),q);ok(c.includes('data-plc-valid="0"'));
 if(dev)ok(c.includes('data-physical-probe="red" data-probe-pin="'+dev+':'+pin+'"'));
 if(point.endsWith('-across'))ok(c.includes('data-physical-probe="black" data-probe-pin="'+dev+':3"'));else if(!rx||point==='rx-m')ok(!c.includes('data-physical-probe="black"'));
 ok(c.includes('M dönüşü kopuk'));
 }
 }
 }
}
set('atlas-beam-fault','none');set('atlas-light','light');set('atlas-pos',0);set('atlas-meter-point','plc');
console.log(JSON.stringify({checks,scope:'SEN00 exact runtime and model, synthetic DOM'}));
