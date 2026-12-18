/* SEC-03 virtual training circuit. No manufacturer pinout, voltage or site approval. */
(function(root){'use strict';
const space=typeof module==='object'&&module.exports?require('./workspace-space.js'):root.DTSWorkspaceSpace;
const conductors=typeof module==='object'&&module.exports?require('./conductors.js'):root.CCSConductors;
const catalog=Object.freeze({panel:{name:'Sanal yangın paneli',w:180,h:190,pins:{'Z+':[40,190],'Z-':[70,190],'N+':[110,190],'N-':[140,190]}},base:{name:'Dedektör altlığı',w:120,h:120,pins:{'IN+':[20,100],'IN-':[40,100],'OUT+':[80,100],'OUT-':[100,100]}},detector:{name:'Optik duman dedektörü',w:120,h:120,pins:{}},siren:{name:'Siren',w:100,h:120,pins:{'IN+':[20,120],'IN-':[40,120],'OUT+':[60,120],'OUT-':[80,120]}},eol:{name:'Sanal hat sonu',w:80,h:60,pins:{'+':[20,60],'-':[60,60]}},loopSounder:{name:'Sanal adresli siren',w:100,h:120,pins:{'IN+':[20,120],'IN-':[40,120],'OUT+':[60,120],'OUT-':[80,120]}},loopBeacon:{name:'Sanal adresli flaşör',w:100,h:120,pins:{'IN+':[20,120],'IN-':[40,120],'OUT+':[60,120],'OUT-':[80,120]}},loopCallPoint:{name:'Sanal adresli ihbar butonu',w:120,h:110,pins:{'IN+':[18,110],'IN-':[45,110],'OUT+':[75,110],'OUT-':[102,110]}},loopInput:{name:'Sanal adresli giriş modülü',w:160,h:110,pins:{'IN+':[18,110],'IN-':[43,110],'OUT+':[68,110],'OUT-':[93,110],S1:[118,110],S2:[143,110]}},loopRelay:{name:'Sanal adresli röle modülü',w:160,h:110,pins:{'IN+':[18,110],'IN-':[43,110],'OUT+':[68,110],'OUT-':[93,110],K1:[118,110],K2:[143,110]}},deolResistor:{name:'Sanal DEOL direnci 5,6 kΩ',w:100,h:70,pins:{R1:[25,70],R2:[75,70]}},inputEol:{name:'Sanal dirençli giriş EOL',w:100,h:70,pins:{R1:[25,70],R2:[75,70]}},dryContact:{name:'Sanal kuru kontak',w:100,h:80,pins:{C1:[25,80],C2:[75,80]}},virtualPlant:{name:'Sanal harici ekipman',w:160,h:110,pins:{CMD1:[20,110],CMD2:[60,110],FB1:[100,110],FB2:[140,110]}},loopIsolator:{name:'Sanal loop izolatörü',w:120,h:100,pins:{'IN+':[20,100],'IN-':[40,100],'OUT+':[80,100],'OUT-':[100,100]}},remoteIndicator:{name:'Sanal uzak gösterge',w:80,h:65,pins:{'+':[20,65],'-':[60,65]}}});
// Product references are information-only. No record grants a manufacturer geometry or simulation contract.
const freezeReference=value=>{if(value&&typeof value==='object'){for(const item of Object.values(value))freezeReference(item);Object.freeze(value);}return value;};
const referenceCatalog=freezeReference({
 apolloS65Optical:{id:'apolloS65Optical',name:'Apollo Series 65 optik duman dedektörü',model:'55000-317APO',dimensionsMm:{diameter:100,height:42},dimensionSource:{document:'PP2613/2023/Issue 2',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0004602_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı'}},
 apolloS65Base:{id:'apolloS65Base',name:'Apollo Series 65 montaj altlığı',model:'45681-200APO',dimensionsMm:null,mountingGeometryMm:{diameter:100,fixingScrewSpacing:[51,69]},mountingSource:{document:'Series 65 Engineering Product Guide',page:12,url:'https://protronic-gmbh.de/wp-content/uploads/en/downloads/Release%20and%20signalling/Detectors/Apollo/Apollo%20Series%2065/Apollo_Series%2065.pdf#page=12'},terminalLabels:['L1 IN','L1 OUT','L2','-R','EARTH'],terminalSource:{document:'39117-172/Issue 4',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0002000_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı'}},
 apolloXpert7Base:{id:'apolloXpert7Base',name:'Apollo XPERT 7 adresli altlık',model:'45681-210APO',dimensionsMm:{diameter:100,height:16},dimensionSource:{document:'Apollo resmi ürün teknik özellikleri (çap ve eksenel derinlik)',url:'https://apollo-fire.co.uk/products/xp95/base/45681-210apo-xpert-7-base/'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı; eğitim terminalleri üretici pinout değildir.'}},
 apolloXp95Isolator:{id:'apolloXp95Isolator',name:'Apollo XP95 negatif anahtarlamalı izolatör',model:'55000-720APO',dimensionsMm:{diameter:100,height:24},dimensionSource:{document:'Apollo resmi ürün teknik özellikleri (çap ve eksenel derinlik)',url:'https://apollo-fire.co.uk/products/xp95/isolator/55000-720apo-isolator-negative/'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı; sanal izolatör ayrı eğitim modelidir.'}},
 apolloXp95SounderVid:{id:'apolloXp95SounderVid',name:'Apollo XP95 açık alan sesli / ışıklı gösterge',model:'55000-005APO',dimensionsMm:{diameter:104,height:97.5},dimensionSource:{document:'Apollo resmi ürün teknik özellikleri (çap ve eksenel derinlik)',url:'https://apollo-fire.co.uk/products/xp95/av/55000-005apo-xp95-open-area-sounder-vid-red-body-red-flash-isolating/'},mountingGeometryMm:{fixingScrewSpacing:[51,60]},mountingSource:{document:'39214-518/2010/Issue 3, Fig 2',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/Intelligent-Open-Area-Sounder-and-Visual-Indicator-Installation-Guide.pdf'},terminalLabels:['L+ In','L− In','L+ Out','L− Out','E (Earth/Screen)'],terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Fotoğraf dağıtım izni doğrulanmadı. Gerçek ürün dahili izolatörlü; ayrı sanal çıkışlar eşdeğer cihaz değildir.'}},
 apolloXp95Mcp:{id:'apolloXp95Mcp',name:'Apollo XP95 izolatörlü manuel ihbar butonu',model:'55100-908APO',dimensionsMm:null,boxDimensionsMm:{length:93,width:89,depth:26.5},backboxMm:{width:87,height:87},dimensionSource:{document:'Apollo resmi ürün sayfası',url:'https://apollo-fire.co.uk/products/xp95/mcp/55100-908apo-xp95-manual-call-point-isolating/'},terminalLabels:['L+','L+','L−','L−','Fonksiyonel ekran/earth terminal bloğu (4 uç)'],terminalSource:{document:'39214-267 Issue 3, Fig 1–2',page:2,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/XP95-Manual-Call-Point-EN54-Installation-Guide.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı; dahili izolatör gerçek ürün davranışıdır, sanal buton eşdeğer değildir.'}},
 apolloSwitchMonitor:{id:'apolloSwitchMonitor',name:'Apollo Intelligent Switch Monitor',model:'SA4700-100APO',dimensionsMm:null,boxDimensionsMm:{length:60,width:150,depth:90},dimensionSource:{document:'Apollo resmi ürün sayfası',url:'https://apollo-fire.co.uk/products/xp95/interface-face-plate/sa4700-100apo-intelligent-switch-monitor-module/'},terminalLabels:['IP−','IP+','L−','L+','L+','L−'],terminalSource:{document:'39215-163 Issue 3, Fig 1–3',page:2,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0000709_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı; gerçek dirençli gözetim ve protokol modları sanal ideal çift ile eşdeğer değildir.'}},
 apolloIoModule:{id:'apolloIoModule',name:'Apollo Intelligent Input/Output Unit',model:'SA4700-102APO',dimensionsMm:null,boxDimensionsMm:{length:60,width:150,depth:90},dimensionSource:{document:'Apollo resmi ürün sayfası',url:'https://apollo-fire.co.uk/products/xp95/interface-face-plate/sa4700-102apo-intelligent-input-output-module/'},terminalLabels:['NC','COM','NO','IP−','IP+','L−','L+','L+','L−'],terminalSource:{document:'39215-159 Issue 3, Fig 1–3',page:2,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0000707_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı; gerçek tek birleşik I/O cihazı, ayrı sanal modüller eşdeğer değildir.'}},
 eatonBiWireFlexi:{id:'eatonBiWireFlexi',name:'Eaton BiWire Flexi',model:'BiWire Flexi',dimensionsMm:null,heightConflictMm:[336,366],terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Lisans kaydı doğrulandı, fotoğraf baytları edinilemedi',license:'CC BY-SA 4.0',author:'Valenzuela400',expectedSha1:'20843bb1ef68fdb792395dae061fcbce1dd1bb12',source:'https://commons.wikimedia.org/wiki/File:Fire_alarm_control_panelB.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}}
});
const colors=['#e53935','#111827','#f4c430','#ffffff'];
const fail=m=>{throw Error(m)}, validId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(v), snap=v=>Math.round(v/space.gridScene)*space.gridScene;
const notification=d=>d.type==='loopSounder'||d.type==='loopBeacon';
const loopSensor=d=>d.type==='loopCallPoint'||d.type==='loopInput';
const addressed=d=>notification(d)||loopSensor(d)||d.type==='loopRelay';
const groupMatches=(cause,effect)=>cause===0||effect===0||cause===effect;
// Configuration matrix only: operational permissives are separately evaluated by evaluateLoop.
function loopMatrix(p){const sources=p.devices.filter(d=>d.type==='base'&&d.profile==='loop-training'||d.type==='loopCallPoint'||d.type==='loopInput'&&d.inputMode==='alarm'),outputs=p.devices.filter(d=>notification(d)||d.type==='loopRelay');return Array.from({length:9},(_,group)=>({group,sources:sources.filter(d=>(d.group||0)===group).map(d=>d.id),outputs:outputs.filter(d=>groupMatches(group,d.group||0)).map(d=>d.id),latched:p.devices.some(d=>d.type==='panel'&&d.profile==='addressable-loop')&&p.alarm&&(p.loopAlarmGroups||[0]).includes(group)}));}
const auxiliary=d=>d.type==='dryContact'||d.type==='virtualPlant'||d.type==='inputEol'||d.type==='deolResistor';
const auxPins=Object.freeze({loopInput:['S1','S2'],loopRelay:['K1','K2'],inputEol:['R1','R2'],deolResistor:['R1','R2'],dryContact:['C1','C2'],virtualPlant:['CMD1','CMD2','FB1','FB2']});
const auxPort=(d,pin)=>!!auxPins[d?.type]?.includes(pin);
// Legacy ideal two-conductor link. Resistive supervision is opt-in and evaluated separately.
function auxLink(p,d,pins,targets){
 let peer=null;
 for(let i=0;i<2;i++){const hits=terminalConnections(p,d.id,pins[i]);if(hits.length!==1||hits[0].broken)return null;const h=hits[0],c=cab(p,h.cable),other=h.side==='a'?'b':'a',k=c.cores[h.index],target=dev(p,c[other]),targetPins=targets[target.type];if(c.shorted||!targetPins||k[other]!==targetPins[i]||terminalConnections(p,target.id,targetPins[i]).length!==1||peer&&peer.id!==target.id)return null;peer=target;}
 return peer;
}

// Restricted two-branch topology: separate 20 kΩ EOL and one switched branch.
// Exact nominal resistance arithmetic, not manufacturer thresholds, tolerances or general network solving.
function supervisedInput(p,d){
 const peers=[new Map(),new Map()];let open=false,invalid=false;
 for(let i=0;i<2;i++)for(const h of terminalConnections(p,d.id,['S1','S2'][i])){
  const c=cab(p,h.cable),other=h.side==='a'?'b':'a',k=c.cores[h.index],target=dev(p,c[other]),pins=target.type==='inputEol'?['R1','R2']:target.type==='dryContact'?['C1','C2']:null;
  if(k[other]===null){open=true;continue;}
  if(c.shorted||!pins||k[other]!==pins[i]||peers[i].has(target.type)||terminalConnections(p,target.id,pins[i]).length!==1){invalid=true;continue;}
  peers[i].set(target.type,target);if(h.broken)open=true;
 }
 const result=(state,resistanceOhms=null)=>({state,resistanceOhms});
 if(invalid)return result('invalid');
 for(const type of ['inputEol','dryContact'])if(!peers[0].has(type)||!peers[1].has(type)||peers[0].get(type)!==peers[1].get(type))open=true;
 if(open)return result('open');
 const contact=peers[0].get('dryContact'),r=contact.seriesOhms||0;if(contact.contactNormal)return result('invalid');
 if(!contact.closed)return result('normal',20000);
 if(r===0)return result('short',0);
 if(r===1000)return result('alarm',20000*r/(20000+r));
 if(r===10000)return result('prealarm',20000*r/(20000+r));
 return result('invalid');
}
// J: exact named, independent auxiliary wiring; nominal teaching circuits, not a general resistance solver.
const resistanceResult=(state,resistanceOhms=null)=>({state,resistanceOhms});
function parallelInput(p,d){
 const sides=[new Map(),new Map()];let open=false,invalid=false;
 for(let i=0;i<2;i++)for(const h of terminalConnections(p,d.id,['S1','S2'][i])){
  const c=cab(p,h.cable),other=h.side==='a'?'b':'a',k=c.cores[h.index],t=dev(p,c[other]),pins=t.type==='inputEol'?['R1','R2']:t.type==='dryContact'?['C1','C2']:null;
  if(k[other]===null){open=true;continue;}
  const role=t.type==='inputEol'?'eol':t.type==='dryContact'&&!t.contactNormal&&[0,1000,10000].includes(t.seriesOhms||0)?String(t.seriesOhms||0):null;
  if(c.shorted||!role||!pins||k[other]!==pins[i]||sides[i].has(role)||terminalConnections(p,t.id,pins[i]).length!==1){invalid=true;continue;}
  sides[i].set(role,t);if(h.broken)open=true;
 }
 if(invalid)return resistanceResult('invalid');
 for(const role of ['eol','1000','10000'])if(!sides[0].has(role)||sides[0].get(role)!==sides[1].get(role))open=true;
 if(sides[0].has('0')!==sides[1].has('0')||sides[0].has('0')&&sides[0].get('0')!==sides[1].get('0'))open=true;
 if(open)return resistanceResult('open');
 if(sides[0].get('0')?.closed)return resistanceResult('short',0);
 const alarm=sides[0].get('1000').closed,pre=sides[0].get('10000').closed;
 return resistanceResult(alarm?'alarm':pre?'prealarm':'normal',20000/(1+(alarm?20:0)+(pre?2:0)));
}
// Two separate 5.6 kΩ components, NC contact in parallel with the second resistor.
// Optional independent NO zero-ohm test bridge across S1/S2. Broken branch => conservative wiring fault.
// DSC burglary reference only: never route DEOL violation into the simulated fire latch.
function deolInput(p,d){
 const seen=new Set([d.id]),queue=[d],edges=new Set();let open=false,invalid=false;
 const edge=(a,ap,b,bp)=>[a+':'+ap,b+':'+bp].sort().join('|');
 while(queue.length){const x=queue.shift();for(const pin of auxPins[x.type])for(const h of terminalConnections(p,x.id,pin)){
  const c=cab(p,h.cable),other=h.side==='a'?'b':'a',k=c.cores[h.index],t=dev(p,c[other]),tp=k[other];
  if(!['deolResistor','dryContact'].includes(t.type)&&t!==d){invalid=true;continue;}
  if(!seen.has(t.id)){seen.add(t.id);queue.push(t);}
  if(tp===null){open=true;continue;}
  if(c.shorted||!auxPort(t,tp)){invalid=true;continue;}
  // Validate physical topology even when a connected conductor is broken.
  if(h.side==='a'){const key=edge(x.id,pin,t.id,tp);if(edges.has(key))invalid=true;edges.add(key);}
  if(h.broken)open=true;
 }}
 if(invalid)return resistanceResult('invalid');
 const rs=[...seen].map(id=>dev(p,id)).filter(x=>x.type==='deolResistor'),cs=[...seen].map(id=>dev(p,id)).filter(x=>x.type==='dryContact');
 if(rs.length<2||cs.length<1)return resistanceResult('open');
 if(rs.length!==2||cs.length>2)return resistanceResult('invalid');
 const contacts=cs.filter(x=>x.contactNormal==='nc'&&!x.seriesOhms),bridges=cs.filter(x=>!x.contactNormal&&!x.seriesOhms);
 if(contacts.length!==1||bridges.length!==cs.length-1)return resistanceResult('invalid');
 const c=contacts[0],b=bridges[0];
 for(const [r,q] of [rs,rs.slice().reverse()]){
  const expected=new Set([edge(d.id,'S1',r.id,'R1'),edge(r.id,'R2',q.id,'R1'),edge(r.id,'R2',c.id,'C1'),edge(d.id,'S2',q.id,'R2'),edge(d.id,'S2',c.id,'C2')]);
  if(b){expected.add(edge(d.id,'S1',b.id,'C1'));expected.add(edge(d.id,'S2',b.id,'C2'));}
  if([...edges].every(e=>expected.has(e))){if(open||edges.size!==expected.size)return resistanceResult('open');if(b?.closed)return resistanceResult('short',0);return resistanceResult(c.closed?'normal':'violation',c.closed?5600:11200);}
 }
 return resistanceResult('invalid');
}
// Runtime-only event journal; old project schema remains unchanged.
const journals=new WeakMap();
function journal(p,panel){let j=journals.get(p);if(!j||j.panel!==panel){j={panel,seq:0,events:[],active:new Map(),outputs:new Map(),feedback:new Map(),faults:new Set(),initialized:false,clockMs:0,plantTracks:new Map()};journals.set(p,j);}return j;}
function record(j,kind,data={}){j.events=[...j.events.slice(-199),{seq:++j.seq,kind,...data}];}
const eventCategories=Object.freeze({all:null,alarm:Object.freeze(['ALARM_ON','ALARM_OFF']),output:Object.freeze(['OUTPUT_ON','OUTPUT_OFF']),fault:Object.freeze(['FAULT_ON','FAULT_OFF']),feedback:Object.freeze(['FEEDBACK_ON','FEEDBACK_OFF','FEEDBACK_UNKNOWN']),command:Object.freeze(['SILENCE','RESET'])});
function eventHistory(p,filter={}){if(!filter||typeof filter!=='object'||Array.isArray(filter))fail('Geçersiz olay filtresi');const proto=prototypeOf(filter);if(proto!==Object.prototype&&proto!==null)fail('Geçersiz olay filtresi');const keys=ownNames(filter);if(ownSymbols(filter).length)fail('Geçersiz olay filtresi');let category='all',query='';for(let i=0;i<keys.length;i++){const key=keys[i],d=descriptor(filter,key);if((key!=='category'&&key!=='query')||!d||!d.enumerable||!hasOwn(d,'value'))fail('Geçersiz olay filtresi');if(d.value!==undefined){if(key==='category')category=d.value;else query=d.value;}}if(!builtinPrototypesIntact())fail('Yerleşik prototype değişti');if(!Object.hasOwn(eventCategories,category)||typeof query!=='string'||query.length>128)fail('Geçersiz olay filtresi');const needle=query.trim().toLocaleLowerCase('en-US'),kinds=eventCategories[category];return (journals.get(p)?.events||[]).filter(e=>(!kinds||kinds.includes(e.kind))&&(!needle||[e.device,e.address,e.code].some(v=>v!==undefined&&String(v).toLocaleLowerCase('en-US').includes(needle)))).map(e=>({...e}));}
// Quote every cell and neutralize spreadsheet formula-leading text, including valid IDs such as -S.
function csvCell(value){let s=String(value??'');if(/^[\s\u0000-\u001f]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function eventCsv(p,filter){const rows=[['Sıra','Olay','Cihaz','Adres','Çıkış','Arıza'],...eventHistory(p,filter).map(e=>[e.seq,e.kind,e.device,e.address,e.output,e.code])];return '\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')+'\r\n';}
function track(j,next,prior,on,off){for(const [key,value] of next)if(!prior.has(key))record(j,on,value);for(const [key,value] of prior)if(!next.has(key))record(j,off,value);}
const MAX_DEVICES=200,MAX_CABLES=400;
const create=()=>managedGraph({version:1,devices:[],cables:[],alarm:false,silenced:false});
const dev=(p,id)=>p.devices.find(d=>d.id===id)||fail('Ekipman bulunamadı');
const cab=(p,id)=>p.cables.find(c=>c.id===id)||fail('Kablo bulunamadı');
const core=(c,i)=>Number.isInteger(i)&&i>=0&&i<4?c.cores[i]:fail('Geçersiz damar');
function position(type,x,y,profile){if(!Number.isFinite(x)||!Number.isFinite(y))fail('Geçersiz konum');const w=space.widthScene-footprint({type,profile}).w,h=space.heightScene-footprint({type,profile}).h;return {x:x===w?w:Math.max(0,Math.min(w,snap(x))),y:y===h?h:Math.max(0,Math.min(h,snap(y)))}}
function add(p,type,id,x,y){if(p.devices.length>=MAX_DEVICES)fail('Ekipman sınırı');if(!Object.hasOwn(catalog,type)||!validId(id)||p.devices.some(d=>d.id===id)||type==='panel'&&p.devices.some(d=>d.type==='panel'))fail('Geçersiz ekipman veya kimlik');const d={id,type,...position(type,x,y)};if(type==='detector')Object.assign(d,{base:null,smoke:false});if(addressed(d))d.address=null;if(type==='loopCallPoint')d.pressed=false;if(type==='loopInput')d.inputMode='monitor';if(type==='dryContact')d.closed=false;if(type==='virtualPlant')Object.assign(d,{plantKind:'fan',feedback:false});p.devices.push(d);return p.devices.at(-1)}
// Source-based relative diagram positions; scene units, not measured physical mm.
const s65Pins=freezeReference({'L1 IN':[29,25],'L1 OUT':[20,83],'L2':[82,103],'-R':[99,29],'EARTH':[50,110]});
const loopPins=freezeReference({'OUT+':[28,190],'OUT-':[88,190],'RETURN+':[148,190],'RETURN-':[208,190]});
const twoZonePins=freezeReference({'Z1+':[25,190],'Z1-':[51,190],'Z2+':[77,190],'Z2-':[103,190],'N+':[129,190],'N-':[155,190]});
const zoneProfiles=freezeReference({'single-zone':1,'two-zone':2,'four-zone':4,'eight-zone':8});
const zoneNames=profile=>Array.from({length:zoneProfiles[profile]||1},(_,i)=>'Z'+(i+1));
const makeWidePins=n=>Object.fromEntries([...Array.from({length:n},(_,i)=>['Z'+(i+1)+'+','Z'+(i+1)+'-']).flat(),'N+','N-'].map((pin,i)=>[pin,[20+i*26,190]]));
const widePins=freezeReference({'four-zone':makeWidePins(4),'eight-zone':makeWidePins(8)});
const footprint=d=>{const t=catalog[d.type],pins=d.type==='panel'&&widePins[d.profile];return d.type==='panel'&&d.profile==='addressable-loop'?{...t,w:236}:pins?{...t,w:Object.values(pins).at(-1)[0]+20}:t;};
const pinLayout=d=>d.type==='panel'?(d.profile==='addressable-loop'?loopPins:d.profile==='two-zone'?twoZonePins:widePins[d.profile]||catalog.panel.pins):d.type==='base'&&['s65-standard','s65-diode'].includes(d.profile)?s65Pins:catalog[d.type].pins;
const emptyAlarms=profile=>Object.fromEntries(zoneNames(profile).map(n=>[n,false]));
function setBaseProfile(p,id,profile){const d=dev(p,id);if(d.type!=='base'||!['generic','s65-standard','s65-diode','loop-training'].includes(profile))fail('Geçersiz altlık düzeni');if((d.profile||'generic')===profile)return;if(p.cables.some(c=>c.a===id||c.b===id)||p.devices.some(h=>h.base===id))fail('Önce kabloları ve dedektörü sökün');delete d.address;delete d.group;if(profile==='generic')delete d.profile;else d.profile=profile;if(profile==='loop-training')d.address=null;}
function setLoopAddress(p,id,address){const d=dev(p,id);if(!(d.type==='base'&&d.profile==='loop-training'||addressed(d))||(address!==null&&(!Number.isInteger(address)||address<1||address>99)))fail('Geçersiz sanal loop adresi (1–99)');d.address=address;}
function setLoopGroup(p,id,group){const d=dev(p,id);if(!(d.type==='base'&&d.profile==='loop-training'||addressed(d))||!Number.isInteger(group)||group<0||group>8||p.alarm)fail('Geçersiz grup veya aktif alarm; önce reset');if(group===0)delete d.group;else d.group=group;}
function setPanelProfile(p,id,profile){const d=dev(p,id);if(d.type!=='panel'||!(Object.hasOwn(zoneProfiles,profile)||profile==='addressable-loop'))fail('Geçersiz panel düzeni');if((d.profile||'single-zone')===profile)return;if(p.cables.some(c=>c.a===id||c.b===id)||p.alarm)fail('Önce panel kablolarını sökün ve alarmı sıfırlayın');if(d.profile==='addressable-loop'&&profile!=='addressable-loop'&&p.cables.some(c=>c.shorted===true))fail('Önce sanal loop kısa devrelerini kaldırın');if(profile==='addressable-loop'){d.profile=profile;delete p.zoneAlarms;}else if(profile!=='single-zone'){d.profile=profile;p.zoneAlarms=emptyAlarms(profile);}else{delete d.profile;delete p.zoneAlarms;}Object.assign(d,position(d.type,d.x,d.y,d.profile));p.alarm=false;p.silenced=false;delete p.loopAlarmGroups;journals.delete(p);}
function terminal(p,id,pin){const d=dev(p,id),pins=pinLayout(d);if(typeof pin!=='string'||!Object.hasOwn(pins,pin))fail('Geçersiz terminal');const [x,y]=pins[pin];return {x:d.x+x,y:d.y+y}}
function move(p,id,x,y){const d=dev(p,id);if(d.type==='detector'&&d.base)fail('Önce dedektörü sökün');Object.assign(d,position(d.type,x,y,d.profile));for(const h of p.devices.filter(h=>h.base===id))Object.assign(h,{x:d.x,y:d.y});return d}
function mount(p,id,base){const d=dev(p,id),b=dev(p,base);if(d.type!=='detector'||b.type!=='base'||(d.base!==null&&d.base!==base)||p.devices.some(h=>h.id!==id&&h.base===base))fail('Uyumsuz veya dolu altlık');d.base=base;d.x=b.x;d.y=b.y}
function unmount(p,id){const d=dev(p,id);if(d.type!=='detector')fail('Dedektör değil');if(d.base){d.base=null;d.smoke=false;Object.assign(d,position(d.type,d.x+140,d.y));}}
function setCallPoint(p,id,on){const d=dev(p,id);if(d.type!=='loopCallPoint'||typeof on!=='boolean')fail('Geçersiz manuel ihbar');d.pressed=on;}
function setContact(p,id,on){const d=dev(p,id);if(d.type!=='dryContact'||typeof on!=='boolean')fail('Geçersiz kuru kontak');d.closed=on;}
function setContactNormal(p,id,normal){const d=dev(p,id);if(d.type!=='dryContact'||!['no','nc'].includes(normal)||p.alarm)fail('Geçersiz kontak tipi veya aktif alarm');if((d.contactNormal||'no')===normal)return;if(normal==='nc')d.contactNormal='nc';else delete d.contactNormal;d.closed=normal==='nc';}
function setContactActuated(p,id,on){const d=dev(p,id);if(d.type!=='dryContact'||typeof on!=='boolean')fail('Geçersiz kontak hareketi');setContact(p,id,d.contactNormal==='nc'?!on:on);}
function setPlantFeedback(p,id,on){const d=dev(p,id);if(d.type!=='virtualPlant'||typeof on!=='boolean')fail('Geçersiz geri bildirim');d.feedback=on;}
function setPlantKind(p,id,kind){const d=dev(p,id);if(d.type!=='virtualPlant'||!['fan','damper','pump'].includes(kind)||p.alarm)fail('Geçersiz ekipman türü veya aktif alarm');d.plantKind=kind;}
function setInputSupervision(p,id,mode){const d=dev(p,id);if(d.type!=='loopInput'||!['dry','resistive','parallel','deol'].includes(mode)||p.alarm||mode==='deol'&&d.inputMode!=='monitor')fail('Geçersiz gözetim veya aktif alarm');if(mode==='dry')delete d.supervision;else d.supervision=mode;}
function setContactOhms(p,id,ohms){const d=dev(p,id);if(d.type!=='dryContact'||![0,1000,10000].includes(ohms)||p.alarm)fail('Geçersiz sanal direnç veya aktif alarm');if(ohms===0)delete d.seriesOhms;else d.seriesOhms=ohms;}
function setFeedbackTimeout(p,id,ms){const d=dev(p,id);if(d.type!=='virtualPlant'||!Number.isInteger(ms)||ms<0||ms>60000||p.alarm)fail('Geçersiz zaman sınırı veya aktif alarm');if((d.feedbackTimeoutMs||0)===ms)return;if(ms===0)delete d.feedbackTimeoutMs;else d.feedbackTimeoutMs=ms;journals.get(p)?.plantTracks.delete(id);}
function advanceTime(p,ms){return runtimeTransaction(p,()=>{retireSnapshot(p);try{const panel=p.devices.find(d=>d.type==='panel'&&d.profile==='addressable-loop');if(!panel||!Number.isSafeInteger(ms)||ms<=0||ms>60000)fail('Geçersiz sanal zaman adımı');evaluateInside(p);const j=journal(p,panel);retireSnapshot(p);if(!Number.isSafeInteger(j.clockMs+ms))fail('Sanal zaman sınırı');j.clockMs+=ms;return evaluateInside(p);}catch(error){retireSnapshot(p);throw error;}});}
function plantTimeline(p,id){const d=dev(p,id);if(d.type!=='virtualPlant')fail('Harici ekipman değil');const t=journals.get(p)?.plantTracks.get(id);return (t?.device===d?t.trace:[]).map(x=>({...x}));}
function feedbackTiming(j,v,commanded,feedback){let t=j.plantTracks.get(v.id);if(!t||t.device!==v){t={device:v,commanded,since:j.clockMs,trace:[],status:null,feedback:null};j.plantTracks.set(v.id,t);}if(t.commanded!==commanded){t.commanded=commanded;t.since=j.clockMs;}const match=feedback!=='unknown'&&((feedback==='on')===commanded);if(match)t.since=null;else if(t.since===null)t.since=j.clockMs;const elapsed=t.since===null?0:j.clockMs-t.since,status=feedback==='unknown'?'unknown':match?'matched':elapsed>=v.feedbackTimeoutMs?'timeout':'pending';if(t.status!==status||t.feedback!==feedback||t.trace.at(-1)?.commanded!==commanded){t.trace=[...t.trace.slice(-99),{ms:j.clockMs,commanded,feedback,status}];}t.status=status;t.feedback=feedback;return {timingStatus:status,elapsedMs:elapsed,timeoutMs:v.feedbackTimeoutMs,clockMs:j.clockMs};}
function trainingCircuit(kind){if(kind==='groups'){const p=trainingCircuit('parallel');setLoopGroup(p,'I',1);setLoopGroup(p,'R',1);removeCable(p,'L3');for(const [type,id,addr,x] of [['loopCallPoint','M2',4,400],['loopRelay','R2',5,800],['loopInput','F2',6,1200]]){add(p,type,id,x,950);setLoopAddress(p,id,addr);}setLoopGroup(p,'M2',2);setLoopGroup(p,'R2',2);add(p,'virtualPlant','V2',1050,1250);setPlantKind(p,'V2','pump');setFeedbackTimeout(p,'V2',3000);const pair=(id,a,b,ap,bp)=>{cable(p,id,a,b);for(let i=0;i<2;i++)connect(p,id,i,ap[i],bp[i]);};const ring=['F','M2','R2','F2','P'];for(let i=0;i<4;i++)pair('G'+i,ring[i],ring[i+1],['OUT+','OUT-'],i===3?['RETURN+','RETURN-']:['IN+','IN-']);pair('Gcmd','R2','V2',['K1','K2'],['CMD1','CMD2']);pair('Gfb','F2','V2',['S1','S2'],['FB1','FB2']);return p;}if(kind==='parallel'){const p=trainingCircuit('fan');setInputSupervision(p,'I','parallel');add(p,'dryContact','PRE',150,650);setContactOhms(p,'PRE',10000);cable(p,'PRE','I','PRE');connect(p,'PRE',0,'S1','C1');connect(p,'PRE',1,'S2','C2');return p;}if(kind==='deol'){const p=create();add(p,'panel','P',100,100);setPanelProfile(p,'P','addressable-loop');add(p,'loopInput','I',440,100);setLoopAddress(p,'I',1);setInputSupervision(p,'I','deol');add(p,'deolResistor','RS',400,360);add(p,'deolResistor','RP',700,360);add(p,'dryContact','C',700,580);setContactNormal(p,'C','nc');const wire=(id,a,b,ap,bp)=>{cable(p,id,a,b);ap.forEach((pin,i)=>connect(p,id,i,pin,bp[i]));};wire('L0','P','I',['OUT+','OUT-'],['IN+','IN-']);wire('L1','I','P',['OUT+','OUT-'],['RETURN+','RETURN-']);wire('D1','I','RS',['S1'],['R1']);wire('D2','RS','RP',['R2'],['R1']);wire('D3','RS','C',['R2'],['C1']);wire('D4','I','RP',['S2'],['R2']);wire('D5','I','C',['S2'],['C2']);return p;}if(!['fan','damper','pump'].includes(kind))fail('Geçersiz eğitim devresi');const p=create();add(p,'panel','P',100,100);setPanelProfile(p,'P','addressable-loop');for(const [type,id,addr,x] of [['loopInput','I',1,400],['loopRelay','R',2,800],['loopInput','F',3,1200]]){add(p,type,id,x,100);setLoopAddress(p,id,addr);}add(p,'dryContact','C',400,450);add(p,'inputEol','E',650,450);add(p,'virtualPlant','V',1050,500);setPlantKind(p,'V',kind);setFeedbackTimeout(p,'V',3000);setInputMode(p,'I','alarm');setInputSupervision(p,'I','resistive');setContactOhms(p,'C',1000);const pair=(id,a,b,ap,bp)=>{cable(p,id,a,b);for(let i=0;i<2;i++)connect(p,id,i,ap[i],bp[i]);};const ring=['P','I','R','F','P'];for(let i=0;i<4;i++)pair('L'+i,ring[i],ring[i+1],['OUT+','OUT-'],i===3?['RETURN+','RETURN-']:['IN+','IN-']);pair('A','I','C',['S1','S2'],['C1','C2']);pair('E','I','E',['S1','S2'],['R1','R2']);pair('B','R','V',['K1','K2'],['CMD1','CMD2']);pair('C','F','V',['S1','S2'],['FB1','FB2']);return p;}
function setInputMode(p,id,mode){const d=dev(p,id);if(d.type!=='loopInput'||!['alarm','monitor'].includes(mode)||p.alarm||mode==='alarm'&&d.supervision==='deol')fail('Geçersiz giriş modu veya aktif alarm');d.inputMode=mode;}
function smoke(p,id,on){const d=dev(p,id);if(d.type!=='detector'||typeof on!=='boolean')fail('Geçersiz algılayıcı');d.smoke=on}
function cable(p,id,a,b){if(p.cables.length>=MAX_CABLES)fail('Kablo sınırı');if(!validId(id)||p.cables.some(c=>c.id===id)||a===b||!Object.keys(catalog[dev(p,a).type].pins).length||!Object.keys(catalog[dev(p,b).type].pins).length)fail('Geçersiz kablo');const c={id,a,b,cores:colors.map(color=>({color,a:null,b:null,broken:false}))};p.cables.push(c);return p.cables.at(-1)}
function terminalConnections(p,id,pin){terminal(p,id,pin);return p.cables.flatMap(c=>['a','b'].flatMap(side=>c[side]===id?c.cores.flatMap((k,index)=>k[side]===pin?[{cable:c.id,index,side,color:k.color,broken:k.broken}]:[]):[]));}
function connectEnd(p,id,i,side,pin){if(!['a','b'].includes(side))fail('Geçersiz damar ucu');const c=cab(p,id),k=core(c,i);terminal(p,c[side],pin);if(k[side]!==null&&k[side]!==pin)fail('Önce mevcut damar ucunu sökün');k[side]=pin;}
function disconnectEnd(p,id,i,side){if(!['a','b'].includes(side))fail('Geçersiz damar ucu');core(cab(p,id),i)[side]=null;}
function connect(p,id,i,a,b){const c=cab(p,id),k=core(c,i);if(a!==null)terminal(p,c.a,a);if(b!==null)terminal(p,c.b,b);Object.assign(k,{a,b})}
// Geometry is a pure view of the four-core cable, not an electrical connection.
function cableGeometry(p,id){
  const c=cab(p,id),index=p.cables.indexOf(c),W=space.widthScene,H=space.heightScene;
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)),point=(x,y)=>({x:clamp(x,0,W),y:clamp(y,0,H)});
  // Allocate the entire fan-out row inside the sheet, rather than clamping individual
  // conductors onto one point. Near the bottom boundary, approach from above.
  const margin=28,pitch=52,rowPitch=46,cols=Math.floor((W-2*margin)/pitch)+1;
  const end=d=>{const incident=p.cables.filter(k=>k.a===d.id||k.b===d.id),i=incident.indexOf(c),row=Math.floor(i/cols),col=i%cols,n=Math.min(cols,incident.length-row*cols),t=footprint(d),rows=Math.ceil(incident.length/cols),span=(n-1)*pitch;
    const first=clamp(d.x+t.w/2-span/2,margin,W-margin-span),room=28+(rows-1)*rowPitch+18,sign=d.y+t.h+room<=H?1:-1;
    return {x:first+col*pitch,y:clamp((sign>0?d.y+t.h:d.y)+sign*(28+row*rowPitch),margin,H-margin),sign};};
  const a=end(dev(p,c.a)),b=end(dev(p,c.b));
  const gap=32+index%8*12,la=clamp(a.y+a.sign*gap,12,H-12),lb=clamp(b.y+b.sign*gap,12,H-12),shared=a.sign===b.sign;
  const lane=shared?(a.sign>0?Math.max(la,lb):Math.min(la,lb)):null,mid=clamp((a.x+b.x)/2,24,W-24);
  const route=(x1,x2,offset=0)=>shared?[point(x1,a.y),point(x1,lane+offset),point(x2,lane+offset),point(x2,b.y)]:[point(x1,a.y),point(x1,la+offset),point(mid+offset,la+offset),point(mid+offset,lb+offset),point(x2,lb+offset),point(x2,b.y)];
  const jacket=route(a.x,b.x),cores=c.cores.map((k,i)=>{const off=(i-1.5)*12,pa=point(a.x+off,a.y),pb=point(b.x+off,b.y),ta=k.a===null?null:terminal(p,c.a,k.a),tb=k.b===null?null:terminal(p,c.b,k.b),tail=(start,target,sign)=>target?[start,point(target.x,start.y),target]:[start,point(start.x,start.y-sign*17)];return {index:i,color:k.color,a:ta,b:tb,broken:k.broken,connected:ta!==null&&tb!==null,tailA:tail(pa,ta,a.sign),tailB:tail(pb,tb,b.sign),trunk:route(pa.x,pb.x,(i-1.5)*3)}});
  // A bounded, deterministic orthogonal detour for the whole cable bundle. Only
  // unrelated equipment is treated as a visual obstacle. This does not create a
  // connection, change saved data, or guarantee a route in every arrangement.
  const obstacles=p.devices.filter(d=>d.id!==c.a&&d.id!==c.b&&d.base!==c.a&&d.base!==c.b).map(d=>({l:d.x-12,r:d.x+footprint(d).w+12,t:d.y-12,b:d.y+footprint(d).h+12}));
  const clear=points=>points.every((q,i)=>{if(q.x<0||q.x>W||q.y<0||q.y>H)return false;if(!i)return !obstacles.some(o=>q.x>o.l&&q.x<o.r&&q.y>o.t&&q.y<o.b);const s=points[i-1];return !obstacles.some(o=>s.x===q.x?s.x>o.l&&s.x<o.r&&Math.max(s.y,q.y)>o.t&&Math.min(s.y,q.y)<o.b:s.y===q.y&&s.y>o.t&&s.y<o.b&&Math.max(s.x,q.x)>o.l&&Math.min(s.x,q.x)<o.r);});
  const routes=[jacket,...cores.map(k=>k.trunk)],allClear=rs=>rs.every(clear);
  if(allClear(routes))return {jacket,cores,routeStatus:'clear'};
  const len=r=>r.slice(1).reduce((n,q,i)=>n+Math.abs(q.x-r[i].x)+Math.abs(q.y-r[i].y),0);
  const xs=new Set([24,W-24]),ys=new Set([24,H-24]);for(const o of obstacles){xs.add(o.l-24);xs.add(o.r+24);ys.add(o.t-24);ys.add(o.b+24);}
  let best=null,cost=Infinity;
  function consider(axis,v){const rs=routes.map((r,i)=>{const start=r[0],end=r.at(-1),off=i?(i-2.5)*3:0,k=v+off;return axis==='y'?[start,{x:start.x,y:k},{x:end.x,y:k},end]:[start,{x:k,y:start.y},{x:k,y:end.y},end]});const n=len(rs[0]);if(n<cost&&allClear(rs)){best=rs;cost=n;}}
  for(const v of [...ys].sort((a,b)=>a-b))if(v>=24&&v<=H-24)consider('y',v);
  for(const v of [...xs].sort((a,b)=>a-b))if(v>=24&&v<=W-24)consider('x',v);
  if(!best)return {jacket,cores,routeStatus:'blocked'};
  return {jacket:best[0],cores:cores.map((k,i)=>({...k,trunk:best[i+1]})),routeStatus:'detoured'};
}
function breakCore(p,id,i,on){if(typeof on!=='boolean')fail('Geçersiz arıza');core(cab(p,id),i).broken=on}
// Explicit training fault, not an electrical current or manufacturer's protection model.
function shortPair(c){const k=c.cores.filter(k=>k.a!==null&&k.b!==null&&!k.broken);if(k.length!==2)return null;const plus=k.find(k=>k.a.endsWith('+')&&k.b.endsWith('+')),minus=k.find(k=>k.a.endsWith('-')&&k.b.endsWith('-'));return plus&&minus&&plus.a.slice(0,-1)===minus.a.slice(0,-1)&&plus.b.slice(0,-1)===minus.b.slice(0,-1)?[plus,minus]:null;}
function loopShortEndpoint(d,pin){const side=pin.slice(0,-1);return d.type==='panel'?d.profile==='addressable-loop'&&['OUT','RETURN'].includes(side):(d.type==='loopIsolator'||d.type==='base'&&d.profile==='loop-training'||addressed(d))&&['IN','OUT'].includes(side);}
function setCableShort(p,id,on){const c=cab(p,id);if(typeof on!=='boolean')fail('Geçersiz kısa devre durumu');if(on){const pair=shortPair(c);if(!p.devices.some(d=>d.type==='panel'&&d.profile==='addressable-loop')||!pair||!loopShortEndpoint(dev(p,c.a),pair[0].a)||!loopShortEndpoint(dev(p,c.b),pair[0].b))fail('Adresli loop üzerinde iki sağlam, ayrı polariteli damar gerekli');c.shorted=true;}else delete c.shorted;}
function remove(p,id){const removed=dev(p,id);if(removed.type==='virtualPlant')journals.get(p)?.plantTracks.delete(id);if(removed.type==='panel'){for(const c of p.cables)delete c.shorted;journals.delete(p);p.alarm=false;p.silenced=false;delete p.zoneAlarms;delete p.loopAlarmGroups;}for(const h of p.devices.filter(h=>h.base===id))unmount(p,h.id);p.devices=p.devices.filter(d=>d.id!==id);p.cables=p.cables.filter(c=>c.a!==id&&c.b!==id)}
function removeCable(p,id){cab(p,id);p.cables=p.cables.filter(c=>c.id!==id)}
// Idealized directed conduction: diode is never a bidirectional wire. No real current/voltage or panel compatibility is inferred.
function graph(p,addressable=false,isolated=new Set()){const parents=new Map(),key=(id,pin)=>conductors.key({c:id,p:pin});const find=k=>{if(!parents.has(k))parents.set(k,k);let n=k;while(parents.get(n)!==n)n=parents.get(n);return n};const join=(a,b)=>parents.set(find(a),find(b));const diodes=[];
for(const d of p.devices){for(const pin of Object.keys(pinLayout(d)))find(key(d.id,pin));if(addressable){if((d.type==='base'&&d.profile==='loop-training'||d.type==='loopIsolator'||addressed(d))&&!isolated.has(d.id))for(const s of ['+','-'])join(key(d.id,'IN'+s),key(d.id,'OUT'+s));}else if(d.type==='base'&&d.profile==='loop-training'){/* incompatible profile: no conventional bridge */}else if(d.type==='base'&&['s65-standard','s65-diode'].includes(d.profile)){if(p.devices.some(h=>h.type==='detector'&&h.base===d.id))join(key(d.id,'L1 IN'),key(d.id,'L1 OUT'));else if(d.profile==='s65-diode')diodes.push([key(d.id,'L1 IN'),key(d.id,'L1 OUT')]);}else if(['base','siren'].includes(d.type))for(const s of ['+','-'])join(key(d.id,'IN'+s),key(d.id,'OUT'+s));}
for(const c of p.cables)for(const k of c.cores)if(!k.broken&&k.a!==null&&k.b!==null)join(key(c.a,k.a),key(c.b,k.b));
const edges=new Map();for(const [a,b] of diodes){const u=find(a),v=find(b);if(!edges.has(u))edges.set(u,new Set());edges.get(u).add(v)}
const eq=(a,x,b,y)=>find(key(a,x))===find(key(b,y));const flow=(a,x,b,y)=>{const start=find(key(a,x)),goal=find(key(b,y)),seen=new Set([start]),queue=[start];for(let i=0;i<queue.length;i++){const u=queue[i];if(u===goal)return true;for(const v of edges.get(u)||[])if(!seen.has(v)){seen.add(v);queue.push(v)}}return false};return {eq,flow}}
// Runtime evidence is owned by the last actual evaluation of this project; no saved schema changes.
const snapshots=new WeakMap(),managedNodes=new WeakMap(),transactions=new WeakMap(),quarantine=new WeakSet(),verifying=new WeakSet(),managedRoots=new WeakSet();
// Capture the built-in prototype contract once, without evaluating inherited accessors.
const ownNames=Object.getOwnPropertyNames,ownSymbols=Object.getOwnPropertySymbols,descriptor=Object.getOwnPropertyDescriptor,prototypeOf=Object.getPrototypeOf,sameValue=Object.is,hasOwn=Object.hasOwn;
const prototypeContracts=[Object.prototype,Array.prototype].map(proto=>({proto,parent:prototypeOf(proto),keys:[...ownNames(proto),...ownSymbols(proto)].map(key=>({key,d:descriptor(proto,key)}))}));
function builtinPrototypesIntact(){for(let i=0;i<prototypeContracts.length;i++){const c=prototypeContracts[i];if(prototypeOf(c.proto)!==c.parent||ownNames(c.proto).length+ownSymbols(c.proto).length!==c.keys.length)return false;for(let j=0;j<c.keys.length;j++){const {key,d}=c.keys[j];const now=descriptor(c.proto,key);if(!now||now.configurable!==d.configurable||now.enumerable!==d.enumerable||hasOwn(now,'value')!==hasOwn(d,'value'))return false;if(hasOwn(d,'value')?now.writable!==d.writable||!sameValue(now.value,d.value):now.get!==d.get||now.set!==d.set)return false;}}return true;}
function retireSnapshot(p){snapshots.delete(p);}
function projectRevision(p){return managedNodes.get(p)?.revision??null;}
function managedGraph(value,group={revision:0},seen=new WeakMap()){
  if(value===null||typeof value!=='object')return value;
  if(managedNodes.get(value)===group)return value;
  if(seen.has(value))return seen.get(value);
  const target=Array.isArray(value)?[]:Object.create(Object.getPrototypeOf(value));
  const adopt=x=>managedGraph(x,group,seen),bump=()=>{group.portableRevision=(group.portableRevision??0)+1;if(!group.reachable||group.reachable.has(proxy)){group.revision++;group.reachable=null;}};
  const proxy=new Proxy(target,{
    set(t,k,v,r){const ok=Reflect.set(t,k,managedGraph(v,group),r);if(ok)bump();return ok;},
    deleteProperty(t,k){const exists=Object.hasOwn(t,k),ok=Reflect.deleteProperty(t,k);if(ok&&exists)bump();return ok;},
    defineProperty(t,k,d){const n={...d};if(Object.hasOwn(n,'value')){const v=managedGraph(n.value,group),old=Reflect.getOwnPropertyDescriptor(t,k);if(v!==n.value&&!(n.configurable??old?.configurable??false)&&!(n.writable??old?.writable??false))return false;n.value=v;}const ok=Reflect.defineProperty(t,k,n);if(ok)bump();return ok;},
    preventExtensions(t){const ok=Reflect.preventExtensions(t);if(ok)bump();return ok;},
    setPrototypeOf(t,p){const ok=Reflect.setPrototypeOf(t,p);if(ok)bump();return ok;}
  });
  managedNodes.set(proxy,group);seen.set(value,proxy);if(!Object.hasOwn(group,'root')){group.root=typeof WeakRef==='function'?new WeakRef(proxy):null;managedRoots.add(proxy);}
  for(const k of Reflect.ownKeys(value)){const d=Object.getOwnPropertyDescriptor(value,k);if(Object.hasOwn(d,'value'))d.value=adopt(d.value);Object.defineProperty(target,k,d);}
  if(!Object.isExtensible(value))Object.preventExtensions(target);
  return proxy;
}
// Detach managed Proxy data without executing getters or silently dropping unsupported fields.
// The portable format is the existing JSON data schema; runtime ownership is never transferred.
function portableClone(value,seen=new WeakMap(),active=new WeakSet()){
  const records=[],groups=new Map();
  const ownKeys=Reflect.ownKeys,define=Object.defineProperty,isArray=Array.isArray,isSafeInteger=Number.isSafeInteger;
  function checked(){if(!builtinPrototypesIntact())fail('Yerleşik prototype değişti');}
  function visit(value){
    if(value===null||typeof value==='string'||typeof value==='boolean'||typeof value==='number'&&Number.isFinite(value))return value;
    if(typeof value!=='object')fail('Taşınabilir olmayan veri');
    if(active.has(value))fail('Döngüsel taşınabilir veri');
    if(seen.has(value))return seen.get(value);
    const group=managedNodes.get(value),owned=!!group,array=isArray(value),proto=prototypeOf(value);if(!owned)checked();else if(!groups.has(group))groups.set(group,group.portableRevision??0);
    if(array?proto!==Array.prototype:proto!==Object.prototype&&proto!==null)fail('Taşınabilir olmayan prototype');
    const out=array?[]:{};seen.set(value,out);active.add(value);
    const keys=ownKeys(value);if(!owned)checked();
    const lengthDescriptor=array?descriptor(value,'length'):null;if(!owned)checked();
    const length=array&&lengthDescriptor&&hasOwn(lengthDescriptor,'value')?lengthDescriptor.value:null;
    if(array&&(!isSafeInteger(length)||length<0||keys.length!==length+1))fail('Taşınabilir olmayan dizi yapısı');
    const descriptors=[];records.push({value,proto,keys,descriptors,owned});
    for(let i=0;i<keys.length;i++){const key=keys[i],d=array&&key==='length'?lengthDescriptor:descriptor(value,key);if(!owned)checked();descriptors.push(d);
      if(array&&key==='length')continue;
      if(typeof key!=='string'||!d||!d.enumerable||!hasOwn(d,'value')||array&&(!/^(0|[1-9][0-9]*)$/.test(key)||Number(key)>=length))fail('Taşınabilir olmayan descriptor');
      define(out,key,{value:visit(d.value),enumerable:true,writable:true,configurable:true});
    }
    if(!owned)checked();active.delete(value);return out;
  }
  checked();const result=visit(value);checked();
  // Re-read the observed graph after traversal; no ordinary property reads or foreign getters.
  // Arbitrary Proxy traps can still conceal changes between observations.
  for(let i=0;i<records.length;i++){const r=records[i],proto=prototypeOf(r.value);if(!r.owned)checked();const keys=ownKeys(r.value);if(!r.owned)checked();
    if(proto!==r.proto||keys.length!==r.keys.length)fail('Taşınabilir descriptor değişti');
    for(let j=0;j<keys.length;j++){const key=keys[j];if(key!==r.keys[j])fail('Taşınabilir descriptor değişti');const d=descriptor(r.value,key),before=r.descriptors[j];if(!r.owned)checked();
      if(!d||!before||!hasOwn(d,'value')||!hasOwn(before,'value')||d.enumerable!==before.enumerable||d.configurable!==before.configurable||d.writable!==before.writable||!sameValue(d.value,before.value))fail('Taşınabilir descriptor değişti');
    }
  }
  checked();for(const [group,revision] of groups)if((group.portableRevision??0)!==revision)fail('Taşınabilir descriptor değişti');
  return result;
}
function samePortableData(a,b){if(Object.is(a,b))return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&samePortableData(a[k],b[k]));}
function exportProject(p,indent=0){requireReadable(p,false);const data=portableClone(p);requireReadable(p,false);const raw=JSON.stringify(data,null,indent),restored=portableClone(load(raw));requireReadable(p,false);if(!samePortableData(data,restored))fail('Proje kaydı şema ile kayıpsız eşleşmiyor');return raw;}
// Foreign inputs must be imported to acquire an independently tracked root and validated schema.
function adoptProject(value){return load(exportProject(value));}
function cloneJournal(j){
  if(!j)return null;
  return {...j,active:new Map(j.active),outputs:new Map(j.outputs),feedback:new Map(j.feedback),faults:new Set(j.faults),plantTracks:new Map([...j.plantTracks].map(([id,t])=>[id,{...t}]))};
}
function rejectReentry(p){if(verifying.has(p)){retireSnapshot(p);fail('Snapshot doğrulanırken değişiklik engellendi');}const tx=transactions.get(p);if(tx){tx.poisoned=true;fail('Yeniden giriş engellendi');}if(quarantine.has(p))fail('Proje geri alımı doğrulanamadı; kaydı yeniden açın');}
function requireTrackedData(p){if(renderRevisionOf(p)===null)fail('Geçersiz proje sahipliği veya veri descriptor; projeyi yeniden açın');}
function requireReadable(p,tracked=true){if(transactions.has(p)||verifying.has(p)||quarantine.has(p))fail('İşlem sırasında veya karantinada okuma engellendi');if(!builtinPrototypesIntact())fail('Yerleşik prototype değişti');if(tracked)requireTrackedData(p);}
function runtimeTransaction(p,fn){
  rejectReentry(p);retireSnapshot(p);requireTrackedData(p);
  const tx={poisoned:false};transactions.set(p,tx);
  let prior,latches,zones;
  try{
    prior=cloneJournal(journals.get(p));
    latches=['alarm','silenced','loopAlarmGroups','zoneAlarms'].map(key=>({key,descriptor:Object.getOwnPropertyDescriptor(p,key)}));
    const zone=latches[3].descriptor?.value;zones=zone?{owner:zone,fields:Object.getOwnPropertyDescriptors(zone)}:null;
    if(latches.some(x=>x.descriptor&&!Object.hasOwn(x.descriptor,'value'))||zones&&Reflect.ownKeys(zones.fields).some(k=>!Object.hasOwn(zones.fields[k],'value')))fail('Geçersiz alarm kilidi descriptor');
    const result=fn();if(tx.poisoned||!builtinPrototypesIntact())fail('Yeniden giriş veya prototype değişimi nedeniyle işlem iptal edildi');return result;
  }catch(error){
    retireSnapshot(p);if(prior)journals.set(p,prior);else journals.delete(p);
    const same=(a,b)=>!!a===!!b&&(!a||Reflect.ownKeys(a).length===Reflect.ownKeys(b).length&&Reflect.ownKeys(a).every(k=>Object.is(a[k],b[k])));
    const restore=(o,k,d)=>{const now=Object.getOwnPropertyDescriptor(o,k);if(!same(now,d)){if(d)Object.defineProperty(o,k,d);else if(!Reflect.deleteProperty(o,k))fail('Alan geri alınamadı');}if(!same(Object.getOwnPropertyDescriptor(o,k),d))fail('Geri alım doğrulanamadı');};
    let rollbackError=null;
    try{if(latches)for(const {key,descriptor} of latches)restore(p,key,descriptor);if(zones){for(const k of Reflect.ownKeys(zones.owner))if(!Object.hasOwn(zones.fields,k))restore(zones.owner,k,undefined);for(const k of Reflect.ownKeys(zones.fields))restore(zones.owner,k,zones.fields[k]);}}catch(e){rollbackError=e;quarantine.add(p);}
    if(rollbackError)throw new AggregateError([error,rollbackError],'Fire geri alımı başarısız; proje karantinada');
    throw error;
  }finally{transactions.delete(p);}
}
// Validate the entire graph once; normal model-owned plain data needs only revision stamps.
// Accessors, unusual prototypes and externally supplied plain objects retain exact descriptor scans.
function inspectEvidence(value,group,stack=new WeakSet(),seen=new WeakSet(),dataOnly=false){
  if(value===null||typeof value!=='object')return typeof value!=='function';
  if(stack.has(value))fail('Döngüsel snapshot verisi');
  if(seen.has(value))return true;
  stack.add(value);seen.add(value);let fast=managedNodes.get(value)===group&&!!group&&(Array.isArray(value)?Object.getPrototypeOf(value)===Array.prototype:Object.getPrototypeOf(value)===Object.prototype);
  for(const key of Reflect.ownKeys(value)){const d=Object.getOwnPropertyDescriptor(value,key);if(!Object.hasOwn(d,'value')){fast=false;if(dataOnly)continue;}const child=Object.hasOwn(d,'value')?d.value:value[key];if(!inspectEvidence(child,group,stack,seen,dataOnly))fast=false;}
  stack.delete(value);return fast;
}
function captureEvidence(value,stack=new WeakSet()){
  if(value===null||typeof value!=='object')return {value};
  if(stack.has(value))fail('Döngüsel snapshot verisi');
  stack.add(value);const keys=Reflect.ownKeys(value),descriptors=keys.map(k=>Object.getOwnPropertyDescriptor(value,k)),children=keys.map((k,i)=>captureEvidence(Object.hasOwn(descriptors[i],'value')?descriptors[i].value:value[k],stack));
  const prototype=Object.getPrototypeOf(value);const protoEvidence=prototype&&prototype!==Object.prototype&&prototype!==Array.prototype?captureEvidence(prototype,stack):null;
  stack.delete(value);return {value,keys,descriptors,children,prototype,protoEvidence,extensible:Object.isExtensible(value)};
}
function matchesEvidence(value,record){
  if(!Object.is(value,record.value))return false;
  if(!record.keys)return true;
  if(Object.getPrototypeOf(value)!==record.prototype||Object.isExtensible(value)!==record.extensible||record.protoEvidence&&!matchesEvidence(record.prototype,record.protoEvidence))return false;
  const keys=Reflect.ownKeys(value);
  return keys.length===record.keys.length&&keys.every((k,i)=>{if(k!==record.keys[i])return false;const d=Object.getOwnPropertyDescriptor(value,k),prior=record.descriptors[i];return Reflect.ownKeys(d).length===Reflect.ownKeys(prior).length&&Reflect.ownKeys(d).every(x=>Object.is(d[x],prior[x]))&&matchesEvidence(Object.hasOwn(d,'value')?d.value:value[k],record.children[i]);});
}
function stamp(value){const group=managedNodes.get(value),revision=group?.revision,seen=new WeakSet(),fast=inspectEvidence(value,group,new WeakSet(),seen);if(group)group.reachable=fast&&group.root?.deref()===value?seen:null;return {group,revision,record:fast?null:captureEvidence(value)};}
function matchesStamp(value,s){return (!s.group||s.group.revision===s.revision)&&(!s.record||matchesEvidence(value,s.record))&&(!s.group||s.group.revision===s.revision);}
function evaluateInside(p){
  retireSnapshot(p);const result=managedGraph(evaluateCore(p)),j=journals.get(p),state=stamp(p),evidence=stamp(result);
  if(transactions.get(p)?.poisoned||!matchesStamp(p,state)||!matchesStamp(result,evidence))fail('Snapshot sahipliği değişti');
  snapshots.set(p,{result,state,evidence,journal:j,seq:j?.seq,clock:j?.clockMs});return result;
}
function evaluate(p){return runtimeTransaction(p,()=>evaluateInside(p));}
// Structural fallback can diagnose a calculation but cannot prove that untracked input never changed and reverted.
function fastProof(p,s){
  const v=snapshots.get(p),j=journals.get(p);
  return !!v&&v.result===s&&managedRoots.has(p)&&!v.state.record&&!v.evidence.record&&!quarantine.has(p)&&!transactions.has(p)&&!verifying.has(p)&&v.journal===j&&v.seq===j?.seq&&v.clock===j?.clockMs&&matchesStamp(p,v.state)&&matchesStamp(s,v.evidence);
}
function isCurrentSnapshot(p,s){
  const v=snapshots.get(p);if(!v||v.result!==s)return false;
  if(transactions.has(p))return false;
  if(builtinPrototypesIntact()&&fastProof(p,s))return true;
  retireSnapshot(p);return false;
}
// Descriptor-only render lease. No getter is executed to grant a design or running proof.
function renderRevisionOf(p){
  if(!managedRoots.has(p)||quarantine.has(p)||transactions.has(p)||verifying.has(p)||!builtinPrototypesIntact())return null;
  const group=managedNodes.get(p),revision=group.revision;
  if(group.reachable)return revision;
  const seen=new WeakSet();
  try{if(!inspectEvidence(p,group,new WeakSet(),seen,true)||group.revision!==revision)return null;}catch{return null;}
  if(group.root?.deref()===p)group.reachable=seen;
  return revision;
}
function isRenderProofCurrent(p,s,revision,running){
  return revision!==null&&renderRevisionOf(p)===revision&&(!running||fastProof(p,s));
}
function retireOnMutation(fn){return function(p,...args){rejectReentry(p);retireSnapshot(p);requireTrackedData(p);try{return fn(p,...args);}finally{retireSnapshot(p);}};}
function evaluateCore(p){const panel=p.devices.find(d=>d.type==='panel'),faults=[],sounding=[],indicators=[];if(!panel)return {alarm:false,faults:['NO_PANEL'],sounding,indicators};if(panel.profile==='addressable-loop')return evaluateLoop(p,panel);if(zoneProfiles[panel.profile]>1)return evaluateMultiZone(p,panel);const {eq,flow}=graph(p),same=(a,b)=>flow(panel.id,a,panel.id,b),reaches=(d,pin,rail)=>rail.endsWith('+')?flow(panel.id,rail,d.id,pin):flow(d.id,pin,panel.id,rail);const zoneShort=same('Z+','Z-')||same('Z-','Z+'),notificationShort=same('N+','N-')||same('N-','N+'),cross=['Z+','Z-'].some(z=>['N+','N-'].some(n=>same(z,n)||same(n,z)));if(zoneShort)faults.push('ZONE_SHORT');if(notificationShort)faults.push('NOTIFICATION_SHORT');if(cross)faults.push('CROSS_CIRCUIT');for(const i of p.devices.filter(d=>d.type==='loopIsolator'||addressed(d)))faults.push('LOOP_PROFILE_MISMATCH:'+i.id);
const eols=p.devices.filter(d=>d.type==='eol'),ends=(prefix)=>eols.filter(d=>reaches(d,'+',prefix+'+')&&reaches(d,'-',prefix+'-'));for(const [prefix,label,short] of [['Z','ZONE',zoneShort],['N','NOTIFICATION',notificationShort]]){const count=ends(prefix).length;if(!short&&!cross&&count!==1)faults.push(label+(count?'_MULTIPLE_EOL':'_OPEN'));}
let active=false;const activeIndicatorBases=[],activeBases=[];for(const b of p.devices.filter(d=>d.type==='base')){if(b.profile==='loop-training'){faults.push('LOOP_PROFILE_MISMATCH:'+b.id);continue;}const h=p.devices.find(d=>d.base===b.id),s65=['s65-standard','s65-diode'].includes(b.profile),positive=s65&&reaches(b,'L1 IN','Z+')&&reaches(b,'L2','Z-'),ok=s65?(positive||(b.profile==='s65-standard'&&reaches(b,'L1 IN','Z-')&&reaches(b,'L2','Z+'))):reaches(b,'IN+','Z+')&&reaches(b,'IN-','Z-');if(!ok)faults.push('BASE_DISCONNECTED:'+b.id);if(!h)faults.push('DETECTOR_MISSING:'+b.id);if(ok&&h?.smoke&&!zoneShort&&!cross){active=true;activeBases.push(b.id);if(positive)activeIndicatorBases.push({base:b,zone:'Z'})}}
if(active)p.alarm=true;for(const s of p.devices.filter(d=>d.type==='siren')){const ok=reaches(s,'IN+','N+')&&reaches(s,'IN-','N-');if(!ok)faults.push('SIREN_DISCONNECTED:'+s.id);if(ok&&p.alarm&&!p.silenced&&!notificationShort&&!cross)sounding.push(s.id);}
// Individual indicator only: valid positive feed, separate -R return and active powered head. The indicator is not a rail bridge, EOL or supervised output.
indicators.push(...remoteLights(p,panel,{eq,flow},['Z'],activeIndicatorBases,faults));
return {alarm:p.alarm,faults,sounding,active,indicators,activeBases};}
// Separate educational zone circuits. No actual panel certification or resistance model.
function evaluateMultiZone(p,panel){
 const {eq,flow}=graph(p),faults=[],sounding=[],indicators=[],zones={},bases=p.devices.filter(d=>d.type==='base'&&d.profile!=='loop-training'),eols=p.devices.filter(d=>d.type==='eol'),names=zoneNames(panel.profile),rails=n=>[n+'+',n+'-'];
 const linked=(a,b)=>flow(panel.id,a,panel.id,b)||flow(panel.id,b,panel.id,a),bridge=(a,b)=>rails(a).some(x=>rails(b).some(y=>linked(x,y))),reaches=(d,pin,rail)=>rail.endsWith('+')?flow(panel.id,rail,d.id,pin):flow(d.id,pin,panel.id,rail);
 const crossed=new Set();for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++)if(bridge(names[i],names[j])){crossed.add(names[i]);crossed.add(names[j]);}const crossZone=crossed.size>0,crossNotification=names.some(n=>bridge(n,'N')),notificationShort=linked('N+','N-');
 for(const b of p.devices.filter(d=>d.type==='base'&&d.profile==='loop-training'))faults.push('LOOP_PROFILE_MISMATCH:'+b.id);for(const i of p.devices.filter(d=>d.type==='loopIsolator'||addressed(d)))faults.push('LOOP_PROFILE_MISMATCH:'+i.id);if(crossZone)faults.push('CROSS_ZONE');if(crossNotification)faults.push('CROSS_CIRCUIT');if(notificationShort)faults.push('NOTIFICATION_SHORT');
 const endCount=n=>eols.filter(d=>reaches(d,'+',n+'+')&&reaches(d,'-',n+'-')).length;
 const nc=endCount('N');if(!notificationShort&&!crossNotification&&nc!==1)faults.push(nc?'NOTIFICATION_MULTIPLE_EOL':'NOTIFICATION_OPEN');
 const memberships=new Map(),activeIndicatorBases=[],activeBases=new Set();
 for(const n of names){const short=linked(n+'+',n+'-'),cross=crossed.has(n)||bridge(n,'N'),count=endCount(n);const z={active:false,alarm:p.zoneAlarms[n],eolCount:count,faults:[]};zones[n]=z;
  if(short)z.faults.push(n+'_SHORT');if(cross)z.faults.push(n+'_CROSS');if(!short&&!cross&&count!==1)z.faults.push(n+(count?'_MULTIPLE_EOL':'_OPEN'));
  for(const b of bases){const h=p.devices.find(d=>d.base===b.id),s65=['s65-standard','s65-diode'].includes(b.profile),plus=s65?'L1 IN':'IN+',minus=s65?'L2':'IN-',positive=reaches(b,plus,n+'+')&&reaches(b,minus,n+'-'),ok=positive||(b.profile==='s65-standard'&&reaches(b,plus,n+'-')&&reaches(b,minus,n+'+'));
   if(ok){memberships.set(b.id,(memberships.get(b.id)||0)+1);if(!h)z.faults.push('DETECTOR_MISSING:'+b.id);if(h?.smoke&&!short&&!cross){z.active=true;activeBases.add(b.id);if(s65&&positive)activeIndicatorBases.push({base:b,zone:n})}}
  }
  if(z.active&&!p.zoneAlarms[n]){p.zoneAlarms[n]=true;p.silenced=false;}z.alarm=p.zoneAlarms[n];faults.push(...z.faults);
 }
 for(const b of bases){if(!memberships.has(b.id))faults.push('BASE_DISCONNECTED:'+b.id);if(!p.devices.some(d=>d.base===b.id)&&!faults.includes('DETECTOR_MISSING:'+b.id))faults.push('DETECTOR_MISSING:'+b.id);}
 p.alarm=names.some(n=>p.zoneAlarms[n]);
 for(const s of p.devices.filter(d=>d.type==='siren')){const ok=reaches(s,'IN+','N+')&&reaches(s,'IN-','N-');if(!ok)faults.push('SIREN_DISCONNECTED:'+s.id);if(ok&&p.alarm&&!p.silenced&&!notificationShort&&!crossNotification)sounding.push(s.id);}
 indicators.push(...remoteLights(p,panel,{eq,flow},names,activeIndicatorBases,faults));
 return {alarm:p.alarm,faults,sounding,active:names.some(n=>zones[n].active),indicators,zones,activeBases:[...activeBases]};
}
// Source-guided ideal common remote indicator: same-zone return only, never a conductive bridge.
function remoteLights(p,panel,{eq,flow},names,active,faults){const lit=[],rails=[...names,'N'].flatMap(n=>[n+'+',n+'-']),bases=p.devices.filter(b=>b.type==='base'&&['s65-standard','s65-diode'].includes(b.profile));
 for(const r of p.devices.filter(d=>d.type==='remoteIndicator')){if(eq(r.id,'+',r.id,'-')||rails.some(rail=>flow(panel.id,rail,r.id,'-')||flow(r.id,'-',panel.id,rail)))continue;
  const returns=bases.filter(b=>eq(r.id,'-',b.id,'-R')),returnZones=new Set();for(const b of returns)for(const n of names)if(flow(b.id,'L2',panel.id,n+'-')||flow(b.id,'L2',panel.id,n+'+')||flow(panel.id,n+'+',b.id,'L1 IN')||flow(panel.id,n+'-',b.id,'L1 IN'))returnZones.add(n);
  if(returnZones.size>1){faults.push('REMOTE_CROSS_ZONE:'+r.id);continue;}
  if(active.some(({base:b,zone:n})=>returns.includes(b)&&returnZones.has(n)&&(eq(r.id,'+',b.id,'L1 IN')||(returns.length>1&&flow(panel.id,n+'+',r.id,'+')&&flow(r.id,'+',b.id,'L1 IN')))))lit.push(r.id);
 }return lit;}
// Ideal two-ended addressable training ring; no manufacturer's protocol/current/isolator model.
function evaluateLoop(p,panel){
 const faults=[],bases=p.devices.filter(d=>d.type==='base'&&d.profile==='loop-training'),isolators=p.devices.filter(d=>d.type==='loopIsolator'),outputs=p.devices.filter(d=>notification(d)||d.type==='loopRelay'),sensors=p.devices.filter(loopSensor),plants=p.devices.filter(d=>d.type==='virtualPlant'),nodes=[...bases,...isolators,...outputs,...sensors],baseIds=new Set(nodes.map(b=>b.id)),port=(id,pin)=>{if(typeof pin!=='string')return null;const sign=pin.slice(-1),side=pin.slice(0,-1);if(!['+','-'].includes(sign))return null;if(id===panel.id?['OUT','RETURN'].includes(side):baseIds.has(id)&&['IN','OUT'].includes(side))return {id,side,sign,key:id+':'+side};return null;};
 const map={'+':new Map(),'-':new Map()};let bad=false;
 for(const c of p.cables)for(const k of c.cores){if(k.a===null||k.b===null)continue;const a=port(c.a,k.a),b=port(c.b,k.b);if(auxPort(dev(p,c.a),k.a)&&auxPort(dev(p,c.b),k.b))continue;if(!a||!b||a.sign!==b.sign){bad=true;continue;}const m=map[a.sign];if(m.has(a.key)||m.has(b.key)){bad=true;continue;}m.set(a.key,b.key);m.set(b.key,a.key);}
 const begin=panel.id+':OUT',end=panel.id+':RETURN';const seen=new Set(),order=[panel.id];let cursor=begin;for(let i=0;i<=nodes.length;i++){const next=map['+'].get(cursor);if(!next||next!==map['-'].get(cursor)){bad=true;break;}if(next===end){if(seen.size!==nodes.length)bad=true;cursor=end;break;}const j=next.lastIndexOf(':'),id=next.slice(0,j),side=next.slice(j+1);if(!baseIds.has(id)||side!=='IN'||seen.has(id)){bad=true;break;}seen.add(id);order.push(id);cursor=id+':OUT';}if(cursor!==end||!nodes.length||map['+'].size!==2*(nodes.length+1)||map['-'].size!==2*(nodes.length+1))bad=true;
 const rail=(sign)=>['OUT','RETURN'].map(n=>n+sign),pos=rail('+'),neg=rail('-');const normal=graph(p,true),crossShort=pos.some(a=>neg.some(b=>normal.eq(panel.id,a,panel.id,b))),intact=!crossShort&&normal.eq(panel.id,'OUT+',panel.id,'RETURN+')&&normal.eq(panel.id,'OUT-',panel.id,'RETURN-');
 // Bounded ideal two-ended isolation only on a valid, intact ring. No inference on compound faults.
 const injected=p.cables.filter(c=>c.shorted===true),isolated=new Set();let unbounded=crossShort;
 const isolationPositions=order.map((id,i)=>isolators.some(d=>d.id===id)?i:-1).filter(i=>i>=0);order.push(panel.id);
 for(const c of injected){const pair=shortPair(c),a=pair&&port(c.a,pair[0].a),b=pair&&port(c.b,pair[0].b);let edge=-1;if(a&&b)for(let i=0;i<order.length-1;i++){const left=order[i]+':OUT',right=order[i+1]+(i===order.length-2?':RETURN':':IN');if((a.key===left&&b.key===right)||(b.key===left&&a.key===right)){edge=i;break;}}
 const left=isolationPositions.filter(i=>i<=edge).at(-1),right=isolationPositions.find(i=>i>edge);if(!bad&&intact&&edge>=0&&left!==undefined&&right!==undefined){isolated.add(order[left]);isolated.add(order[right]);}else unbounded=true;}
 if(unbounded)isolated.clear();const {eq}=graph(p,true,isolated);const short=unbounded,closed=intact&&!injected.length&&!bad;
 if(crossShort||injected.length)faults.push('LOOP_SHORT');else if(!intact)faults.push('LOOP_OPEN');if(bad)faults.push('LOOP_TOPOLOGY');for(const id of isolated)faults.push('LOOP_ISOLATED:'+id);
 for(const d of p.devices.filter(d=>d.type!=='panel'&&d.type!=='detector'&&!baseIds.has(d.id)&&!auxiliary(d)))if(p.cables.some(c=>(c.a===d.id||c.b===d.id)&&c.cores.some(k=>k.a!==null&&k.b!==null)))faults.push('LOOP_UNSUPPORTED:'+d.id);
 const devices=bases.map(b=>{const h=p.devices.find(d=>d.type==='detector'&&d.base===b.id),reachable=!short&&pos.some(r=>eq(panel.id,r,b.id,'IN+'))&&neg.some(r=>eq(panel.id,r,b.id,'IN-'));const address=b.address,valid=Number.isInteger(address)&&address>=1&&address<=99;if(!reachable)faults.push('LOOP_DEVICE_UNREACHABLE:'+b.id);if(!h)faults.push('DETECTOR_MISSING:'+b.id);if(!valid)faults.push('LOOP_ADDRESS_INVALID:'+b.id);return {id:b.id,address,present:!!h,reachable,valid,smoke:!!h?.smoke,active:false,group:b.group||0};});
 const reach=d=>!short&&pos.some(r=>eq(panel.id,r,d.id,'IN+'))&&neg.some(r=>eq(panel.id,r,d.id,'IN-'));
 const inputLinks=new Map(),relayLinks=new Map();
 for(const d of sensors){const reachable=reach(d),valid=Number.isInteger(d.address)&&d.address>=1&&d.address<=99;let circuitOk=true,signal=d.pressed===true,monitor=false,supervision=null;
  if(!reachable)faults.push('LOOP_DEVICE_UNREACHABLE:'+d.id);if(!valid)faults.push('LOOP_ADDRESS_INVALID:'+d.id);
  if(d.type==='loopInput'&&d.supervision){monitor=d.inputMode==='monitor'||d.supervision==='deol';supervision=d.supervision==='parallel'?parallelInput(p,d):d.supervision==='deol'?deolInput(p,d):supervisedInput(p,d);circuitOk=['normal','alarm','prealarm','violation'].includes(supervision.state);signal=['alarm','violation'].includes(supervision.state);if(!circuitOk)faults.push('INPUT_SUPERVISION_'+supervision.state.toUpperCase()+':'+d.id);}else if(d.type==='loopInput'){const peer=auxLink(p,d,['S1','S2'],{dryContact:['C1','C2'],virtualPlant:['FB1','FB2']});circuitOk=!!peer;monitor=d.inputMode==='monitor';if(!peer)faults.push('INPUT_CIRCUIT_FAULT:'+d.id);else if(peer.type==='virtualPlant'&&!monitor){circuitOk=false;faults.push('INPUT_MODE_MISMATCH:'+d.id);}else{inputLinks.set(d.id,peer);signal=peer.type==='dryContact'?(peer.contactNormal==='nc'?!peer.closed:peer.closed):peer.feedback;}}
  devices.push({id:d.id,address:d.address,type:d.type,present:true,reachable,valid,smoke:signal===true&&!monitor&&circuitOk,signal:signal===true,monitor,circuitOk,active:false,group:d.group||0,...(supervision?{supervisionState:supervision.state,resistanceOhms:supervision.resistanceOhms}:{} )});}
 const outputDevices=outputs.map(d=>{const reachable=!short&&pos.some(r=>eq(panel.id,r,d.id,'IN+'))&&neg.some(r=>eq(panel.id,r,d.id,'IN-')),valid=Number.isInteger(d.address)&&d.address>=1&&d.address<=99;if(!reachable)faults.push('LOOP_DEVICE_UNREACHABLE:'+d.id);if(!valid)faults.push('LOOP_ADDRESS_INVALID:'+d.id);const result={id:d.id,address:d.address,type:d.type,present:true,reachable,valid,active:false,group:d.group||0};if(d.type==='loopRelay'){const peer=auxLink(p,d,['K1','K2'],{virtualPlant:['CMD1','CMD2']});result.circuitOk=!!peer;if(peer)relayLinks.set(d.id,peer);else faults.push('RELAY_CIRCUIT_FAULT:'+d.id);}return result;});
 const counts=new Map();for(const d of [...devices,...outputDevices])if(d.valid&&d.present&&d.reachable)counts.set(d.address,(counts.get(d.address)||0)+1);for(const [address,count] of counts)if(count>1)faults.push('LOOP_ADDRESS_DUPLICATE:'+address);
 for(const d of devices)d.active=!short&&!bad&&d.circuitOk!==false&&d.valid&&d.present&&d.reachable&&counts.get(d.address)===1&&d.smoke;
 const activeAddresses=devices.filter(d=>d.active).map(d=>d.address).sort((a,b)=>a-b),j=journal(p,panel),active=new Map(devices.filter(d=>d.active).map(d=>[d.id+':'+d.address,{device:d.id,address:d.address}]));
 if(activeAddresses.length){if(!p.alarm||j.initialized&&[...active.keys()].some(k=>!j.active.has(k)))p.silenced=false;p.alarm=true; if(p.loopAlarmGroups||[...devices,...outputDevices].some(d=>d.group))p.loopAlarmGroups=[...new Set([...(p.loopAlarmGroups||[]),...devices.filter(d=>d.active).map(d=>d.group)])].sort((a,b)=>a-b);}
 const groups=p.loopAlarmGroups||[0];
 const sounding=[],flashing=[],relays=[];for(const d of outputDevices){d.active=!short&&!bad&&d.circuitOk!==false&&d.valid&&d.reachable&&counts.get(d.address)===1&&p.alarm&&(d.type==='loopRelay'||!p.silenced)&&groups.some(g=>groupMatches(g,d.group));if(d.active)(d.type==='loopSounder'?sounding:d.type==='loopBeacon'?flashing:relays).push(d.id);}
 const monitored=devices.filter(d=>d.type==='loopInput'&&d.monitor),known=d=>!short&&!bad&&d.circuitOk&&d.valid&&d.reachable&&counts.get(d.address)===1;
 for(const d of devices.filter(d=>d.type==='loopInput'))d.signalState=known(d)?d.signal?'on':'off':'unknown';
 const feedback=new Map();for(const d of monitored){const status=d.signalState;feedback.set(d.id+':'+d.address,{device:d.id,address:d.address,status,owner:dev(p,d.id)});}
 // Retire the old address before announcing its replacement; never imply both are known.
 for(const [key,prior] of j.feedback)if((!feedback.has(key)||feedback.get(key).owner!==prior.owner)&&prior.status!=='unknown')record(j,'FEEDBACK_UNKNOWN',{device:prior.device,address:prior.address});
 for(const [key,next] of feedback)if(j.feedback.get(key)?.owner!==next.owner||j.feedback.get(key)?.status!==next.status)record(j,'FEEDBACK_'+next.status.toUpperCase(),{device:next.device,address:next.address});j.feedback=feedback;
 const plantStates=plants.map(v=>{const r=outputDevices.find(d=>relayLinks.get(d.id)?.id===v.id),f=monitored.find(d=>inputLinks.get(d.id)?.id===v.id),commanded=!!r?.active,feedback=f&&known(f)?f.signal?'on':'off':'unknown';const timing=v.feedbackTimeoutMs?feedbackTiming(j,v,commanded,feedback):null;if(!r)faults.push('PLANT_COMMAND_UNWIRED:'+v.id);if(feedback==='unknown')faults.push('PLANT_FEEDBACK_UNKNOWN:'+v.id);else if(timing?timing.timingStatus==='timeout':(feedback==='on')!==commanded)faults.push('PLANT_FEEDBACK_MISMATCH:'+v.id);return {id:v.id,kind:v.plantKind,relay:r?.id||null,input:f?.id||null,commanded,feedback,...(timing||{})};});
 const currentOutputs=new Map(outputDevices.filter(d=>d.active).map(d=>[d.id+':'+d.address,{device:d.id,address:d.address,output:d.type}]));
 track(j,active,j.active,'ALARM_ON','ALARM_OFF');track(j,currentOutputs,j.outputs,'OUTPUT_ON','OUTPUT_OFF');const nextFaults=new Set(faults);for(const code of nextFaults)if(!j.faults.has(code))record(j,'FAULT_ON',{code});for(const code of j.faults)if(!nextFaults.has(code))record(j,'FAULT_OFF',{code});j.active=active;j.outputs=currentOutputs;j.faults=nextFaults;j.initialized=true;
 const units=[...devices,...outputDevices],inventory={total:units.length,configured:units.filter(d=>d.valid).length,reachable:units.filter(d=>d.reachable).length,operational:units.filter(d=>!short&&!bad&&d.circuitOk!==false&&d.valid&&d.present&&d.reachable&&counts.get(d.address)===1).length,isolators:isolators.length};
 return {alarm:p.alarm,faults,sounding,flashing,indicators:[],active:activeAddresses.length>0,loop:{closed,topologyValid:!bad,devices,activeAddresses,outputs:outputDevices,inventory,...(plants.length?{plants:plantStates}:{}),...(outputDevices.some(d=>d.type==='loopRelay')?{relays}:{}),...(isolators.length?{isolators:isolators.map(d=>({id:d.id,isolated:isolated.has(d.id)}))}:{})}};
}
function command(p,cmd){return runtimeTransaction(p,()=>{if(cmd==='silence'){if(evaluateInside(p).alarm&&!p.silenced){p.silenced=true;const j=journals.get(p);if(j){record(j,'SILENCE');evaluateInside(p);}}}else if(cmd==='reset'){if(!evaluateInside(p).active){const wasAlarm=p.alarm;p.alarm=false;p.silenced=false;delete p.loopAlarmGroups;if(p.zoneAlarms)p.zoneAlarms=Object.fromEntries(Object.keys(p.zoneAlarms).map(n=>[n,false]));const j=journals.get(p);if(j&&wasAlarm){record(j,'RESET');evaluateInside(p);}}}else fail('Bilinmeyen komut')});}
function load(json){if(!builtinPrototypesIntact())fail('Yerleşik prototype değişti');const v=JSON.parse(json);if(!v||v.version!==1||!Array.isArray(v.devices)||!Array.isArray(v.cables)||v.devices.length>MAX_DEVICES||v.cables.length>MAX_CABLES||typeof v.alarm!=='boolean'||typeof v.silenced!=='boolean')fail('Geçersiz proje');const p=create();for(const d of v.devices){const n=add(p,d.type,d.id,d.x,d.y);if(Object.hasOwn(d,'profile')){if(d.type==='panel')setPanelProfile(p,n.id,d.profile);else setBaseProfile(p,n.id,d.profile);}if(n.profile==='loop-training'||addressed(n))setLoopAddress(p,n.id,d.address);else if(Object.hasOwn(d,'address'))fail('Adres yalnız sanal loop altlığında geçerli');if(Object.hasOwn(d,'group')){if(!Number.isInteger(d.group)||d.group<1||d.group>8)fail('Geçersiz grup');setLoopGroup(p,n.id,d.group);}for(const [key,type] of [['base','detector'],['smoke','detector'],['pressed','loopCallPoint'],['inputMode','loopInput'],['closed','dryContact'],['plantKind','virtualPlant'],['feedback','virtualPlant'],['supervision','loopInput'],['seriesOhms','dryContact'],['contactNormal','dryContact'],['feedbackTimeoutMs','virtualPlant']])if(Object.hasOwn(d,key)&&d.type!==type)fail('Uyumsuz sanal cihaz alanı');if(n.type==='loopCallPoint')setCallPoint(p,n.id,d.pressed);if(n.type==='loopInput')setInputMode(p,n.id,d.inputMode);if(n.type==='dryContact'){if(Object.hasOwn(d,'contactNormal')){if(d.contactNormal!=='nc')fail('Geçersiz kontak tipi kaydı');setContactNormal(p,n.id,d.contactNormal);}setContact(p,n.id,d.closed);}if(n.type==='virtualPlant'){setPlantKind(p,n.id,d.plantKind);setPlantFeedback(p,n.id,d.feedback);}if(Object.hasOwn(d,'supervision')){if(!['resistive','parallel','deol'].includes(d.supervision))fail('Geçersiz gözetim kaydı');setInputSupervision(p,n.id,d.supervision);}if(Object.hasOwn(d,'seriesOhms')){if(d.seriesOhms===0)fail('Geçersiz direnç kaydı');setContactOhms(p,n.id,d.seriesOhms);}if(Object.hasOwn(d,'feedbackTimeoutMs')){if(d.feedbackTimeoutMs===0)fail('Geçersiz süre kaydı');setFeedbackTimeout(p,n.id,d.feedbackTimeoutMs);}Object.assign(n,position(n.type,d.x,d.y,n.profile));if(n.x!==d.x||n.y!==d.y)fail('Konum geçersiz');if(d.type==='detector'){if(d.base!==null&&typeof d.base!=='string')fail('Geçersiz altlık');smoke(p,d.id,d.smoke)}}for(const d of v.devices.filter(d=>d.type==='detector'&&d.base!==null)){const b=dev(p,d.base);if(d.x!==b.x||d.y!==b.y)fail('Takılı dedektör konumu altlıkla eşleşmiyor');mount(p,d.id,d.base);}for(const c of v.cables){const n=cable(p,c.id,c.a,c.b);if(!Array.isArray(c.cores)||c.cores.length!==4)fail('Dört damar gerekli');c.cores.forEach((k,i)=>{if(k.color!==n.cores[i].color||typeof k.broken!=='boolean')fail('Geçersiz damar');connect(p,c.id,i,k.a,k.b);breakCore(p,c.id,i,k.broken)});if(Object.hasOwn(c,'shorted')){if(c.shorted!==true||!p.devices.some(d=>d.type==='panel'&&d.profile==='addressable-loop'))fail('Geçersiz kısa devre kaydı');n.shorted=true;}}p.alarm=p.devices.some(d=>d.type==='panel')&&v.alarm;if(p.zoneAlarms){const names=Object.keys(p.zoneAlarms);if(!v.zoneAlarms||Object.keys(v.zoneAlarms).length!==names.length||!names.every(n=>Object.hasOwn(v.zoneAlarms,n)&&typeof v.zoneAlarms[n]==='boolean')||v.alarm!==names.some(n=>v.zoneAlarms[n]))fail('Geçersiz zone alarm kaydı');p.zoneAlarms=Object.fromEntries(names.map(n=>[n,v.zoneAlarms[n]]));}if(!p.zoneAlarms&&p.devices.some(d=>d.type==='panel')&&Object.hasOwn(v,'zoneAlarms'))fail('Panel profiline uymayan zone alarm kaydı');if(Object.hasOwn(v,'loopAlarmGroups')){const g=v.loopAlarmGroups;if(!p.alarm||!p.devices.some(d=>d.type==='panel'&&d.profile==='addressable-loop')||!Array.isArray(g)||!g.length||g.some((x,i)=>!Number.isInteger(x)||x<0||x>8||(i>0&&x<=g[i-1])))fail('Geçersiz kilitli grup kaydı');p.loopAlarmGroups=g.slice();}else if(p.alarm&&p.devices.some(d=>d.type==='panel'&&d.profile==='addressable-loop')&&p.devices.some(d=>d.group))fail('Kilitli grup kaydı eksik');p.silenced=p.alarm&&v.silenced;return p}
const api={space,catalog,zoneProfiles,footprint,referenceCatalog,colors,create,add,move,terminal,pinLayout,setPanelProfile,setBaseProfile,setLoopAddress,setLoopGroup,terminalConnections,connectEnd,disconnectEnd,mount,unmount,smoke,setCallPoint,setContact,setPlantFeedback,setPlantKind,setInputMode,cable,connect,cableGeometry,breakCore,setCableShort,remove,removeCable,evaluate,isCurrentSnapshot,projectRevision,renderRevisionOf,isRenderProofCurrent,portableClone,exportProject,adoptProject,command,load,eventHistory,eventCsv,loopMatrix,setInputSupervision,setContactNormal,setContactActuated,setContactOhms,setFeedbackTimeout,advanceTime,plantTimeline,trainingCircuit};for(const name of ["add","move","setPanelProfile","setBaseProfile","setLoopAddress","setLoopGroup","connectEnd","disconnectEnd","mount","unmount","smoke","setCallPoint","setContact","setPlantFeedback","setPlantKind","setInputMode","cable","connect","breakCore","setCableShort","remove","removeCable","command","setInputSupervision","setContactNormal","setContactActuated","setContactOhms","setFeedbackTimeout"])api[name]=retireOnMutation(api[name]);for(const name of ['eventHistory','eventCsv','loopMatrix','plantTimeline','terminal','terminalConnections','cableGeometry']){const fn=api[name];api[name]=function(p,...args){requireReadable(p);return fn(p,...args);};}if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSSecurityStudioModel=api;
})(typeof window==='undefined'?globalThis:window);