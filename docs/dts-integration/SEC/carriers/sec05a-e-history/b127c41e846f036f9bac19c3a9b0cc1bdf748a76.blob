/* SEC-03 virtual training circuit. No manufacturer pinout, voltage or site approval. */
(function(root){'use strict';
const space=typeof module==='object'&&module.exports?require('./workspace-space.js'):root.DTSWorkspaceSpace;
const conductors=typeof module==='object'&&module.exports?require('./conductors.js'):root.CCSConductors;
const catalog=Object.freeze({panel:{name:'Sanal yangın paneli',w:180,h:190,pins:{'Z+':[40,190],'Z-':[70,190],'N+':[110,190],'N-':[140,190]}},base:{name:'Dedektör altlığı',w:120,h:120,pins:{'IN+':[20,100],'IN-':[40,100],'OUT+':[80,100],'OUT-':[100,100]}},detector:{name:'Optik duman dedektörü',w:120,h:120,pins:{}},siren:{name:'Siren',w:100,h:120,pins:{'IN+':[20,120],'IN-':[40,120],'OUT+':[60,120],'OUT-':[80,120]}},eol:{name:'Sanal hat sonu',w:80,h:60,pins:{'+':[20,60],'-':[60,60]}},remoteIndicator:{name:'Sanal uzak gösterge',w:80,h:65,pins:{'+':[20,65],'-':[60,65]}}});
// Product references are information-only. No record grants a manufacturer geometry or simulation contract.
const freezeReference=value=>{if(value&&typeof value==='object'){for(const item of Object.values(value))freezeReference(item);Object.freeze(value);}return value;};
const referenceCatalog=freezeReference({
 apolloS65Optical:{id:'apolloS65Optical',name:'Apollo Series 65 optik duman dedektörü',model:'55000-317APO',dimensionsMm:{diameter:100,height:42},dimensionSource:{document:'PP2613/2023/Issue 2',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0004602_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı'}},
 apolloS65Base:{id:'apolloS65Base',name:'Apollo Series 65 montaj altlığı',model:'45681-200APO',dimensionsMm:null,mountingGeometryMm:{diameter:100,fixingScrewSpacing:[51,69]},mountingSource:{document:'Series 65 Engineering Product Guide',page:12,url:'https://protronic-gmbh.de/wp-content/uploads/en/downloads/Release%20and%20signalling/Detectors/Apollo/Apollo%20Series%2065/Apollo_Series%2065.pdf#page=12'},terminalLabels:['L1 IN','L1 OUT','L2','-R','EARTH'],terminalSource:{document:'39117-172/Issue 4',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0002000_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı'}},
 apolloXpert7Base:{id:'apolloXpert7Base',name:'Apollo XPERT 7 adresli altlık',model:'45681-210APO',dimensionsMm:{diameter:100,height:16},dimensionSource:{document:'Apollo resmi ürün teknik özellikleri (çap ve eksenel derinlik)',url:'https://apollo-fire.co.uk/products/xp95/base/45681-210apo-xpert-7-base/'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı; eğitim terminalleri üretici pinout değildir.'}},
 eatonBiWireFlexi:{id:'eatonBiWireFlexi',name:'Eaton BiWire Flexi',model:'BiWire Flexi',dimensionsMm:null,heightConflictMm:[336,366],terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Lisans kaydı doğrulandı, fotoğraf baytları edinilemedi',license:'CC BY-SA 4.0',author:'Valenzuela400',expectedSha1:'20843bb1ef68fdb792395dae061fcbce1dd1bb12',source:'https://commons.wikimedia.org/wiki/File:Fire_alarm_control_panelB.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}}
});
const colors=['#e53935','#111827','#f4c430','#ffffff'];
const fail=m=>{throw Error(m)}, validId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(v), snap=v=>Math.round(v/space.gridScene)*space.gridScene;
const create=()=>({version:1,devices:[],cables:[],alarm:false,silenced:false});
const dev=(p,id)=>p.devices.find(d=>d.id===id)||fail('Ekipman bulunamadı');
const cab=(p,id)=>p.cables.find(c=>c.id===id)||fail('Kablo bulunamadı');
const core=(c,i)=>Number.isInteger(i)&&i>=0&&i<4?c.cores[i]:fail('Geçersiz damar');
function position(type,x,y,profile){if(!Number.isFinite(x)||!Number.isFinite(y))fail('Geçersiz konum');return {x:Math.max(0,Math.min(space.widthScene-footprint({type,profile}).w,snap(x))),y:Math.max(0,Math.min(space.heightScene-footprint({type,profile}).h,snap(y)))}}
function add(p,type,id,x,y){if(!Object.hasOwn(catalog,type)||!validId(id)||p.devices.some(d=>d.id===id)||type==='panel'&&p.devices.some(d=>d.type==='panel'))fail('Geçersiz ekipman veya kimlik');const d={id,type,...position(type,x,y)};if(type==='detector')Object.assign(d,{base:null,smoke:false});p.devices.push(d);return d}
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
function setBaseProfile(p,id,profile){const d=dev(p,id);if(d.type!=='base'||!['generic','s65-standard','s65-diode','loop-training'].includes(profile))fail('Geçersiz altlık düzeni');if((d.profile||'generic')===profile)return;if(p.cables.some(c=>c.a===id||c.b===id)||p.devices.some(h=>h.base===id))fail('Önce kabloları ve dedektörü sökün');delete d.address;if(profile==='generic')delete d.profile;else d.profile=profile;if(profile==='loop-training')d.address=null;}
function setLoopAddress(p,id,address){const d=dev(p,id);if(d.type!=='base'||d.profile!=='loop-training'||(address!==null&&(!Number.isInteger(address)||address<1||address>99)))fail('Geçersiz sanal loop adresi (1–99)');d.address=address;}
function setPanelProfile(p,id,profile){const d=dev(p,id);if(d.type!=='panel'||!(Object.hasOwn(zoneProfiles,profile)||profile==='addressable-loop'))fail('Geçersiz panel düzeni');if((d.profile||'single-zone')===profile)return;if(p.cables.some(c=>c.a===id||c.b===id)||p.alarm)fail('Önce panel kablolarını sökün ve alarmı sıfırlayın');if(profile==='addressable-loop'){d.profile=profile;delete p.zoneAlarms;}else if(profile!=='single-zone'){d.profile=profile;p.zoneAlarms=emptyAlarms(profile);}else{delete d.profile;delete p.zoneAlarms;}Object.assign(d,position(d.type,d.x,d.y,d.profile));p.alarm=false;p.silenced=false;}
function terminal(p,id,pin){const d=dev(p,id),pins=pinLayout(d);if(typeof pin!=='string'||!Object.hasOwn(pins,pin))fail('Geçersiz terminal');const [x,y]=pins[pin];return {x:d.x+x,y:d.y+y}}
function move(p,id,x,y){const d=dev(p,id);if(d.type==='detector'&&d.base)fail('Önce dedektörü sökün');Object.assign(d,position(d.type,x,y,d.profile));for(const h of p.devices.filter(h=>h.base===id))Object.assign(h,{x:d.x,y:d.y});return d}
function mount(p,id,base){const d=dev(p,id),b=dev(p,base);if(d.type!=='detector'||b.type!=='base'||(d.base!==null&&d.base!==base)||p.devices.some(h=>h.id!==id&&h.base===base))fail('Uyumsuz veya dolu altlık');d.base=base;d.x=b.x;d.y=b.y}
function unmount(p,id){const d=dev(p,id);if(d.type!=='detector')fail('Dedektör değil');if(d.base){d.base=null;d.smoke=false;Object.assign(d,position(d.type,d.x+140,d.y));}}
function smoke(p,id,on){const d=dev(p,id);if(d.type!=='detector'||typeof on!=='boolean')fail('Geçersiz algılayıcı');d.smoke=on}
function cable(p,id,a,b){if(!validId(id)||p.cables.some(c=>c.id===id)||a===b||!Object.keys(catalog[dev(p,a).type].pins).length||!Object.keys(catalog[dev(p,b).type].pins).length)fail('Geçersiz kablo');const c={id,a,b,cores:colors.map(color=>({color,a:null,b:null,broken:false}))};p.cables.push(c);return c}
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
function remove(p,id){const removed=dev(p,id);if(removed.type==='panel'){p.alarm=false;p.silenced=false;delete p.zoneAlarms;}for(const h of p.devices.filter(h=>h.base===id))unmount(p,h.id);p.devices=p.devices.filter(d=>d.id!==id);p.cables=p.cables.filter(c=>c.a!==id&&c.b!==id)}
function removeCable(p,id){cab(p,id);p.cables=p.cables.filter(c=>c.id!==id)}
// Idealized directed conduction: diode is never a bidirectional wire. No real current/voltage or panel compatibility is inferred.
function graph(p,addressable=false){const parents=new Map(),key=(id,pin)=>conductors.key({c:id,p:pin});const find=k=>{if(!parents.has(k))parents.set(k,k);let n=k;while(parents.get(n)!==n)n=parents.get(n);return n};const join=(a,b)=>parents.set(find(a),find(b));const diodes=[];
for(const d of p.devices){for(const pin of Object.keys(pinLayout(d)))find(key(d.id,pin));if(addressable){if(d.type==='base'&&d.profile==='loop-training')for(const s of ['+','-'])join(key(d.id,'IN'+s),key(d.id,'OUT'+s));}else if(d.type==='base'&&d.profile==='loop-training'){/* incompatible profile: no conventional bridge */}else if(d.type==='base'&&['s65-standard','s65-diode'].includes(d.profile)){if(p.devices.some(h=>h.type==='detector'&&h.base===d.id))join(key(d.id,'L1 IN'),key(d.id,'L1 OUT'));else if(d.profile==='s65-diode')diodes.push([key(d.id,'L1 IN'),key(d.id,'L1 OUT')]);}else if(['base','siren'].includes(d.type))for(const s of ['+','-'])join(key(d.id,'IN'+s),key(d.id,'OUT'+s));}
for(const c of p.cables)for(const k of c.cores)if(!k.broken&&k.a!==null&&k.b!==null)join(key(c.a,k.a),key(c.b,k.b));
const edges=new Map();for(const [a,b] of diodes){const u=find(a),v=find(b);if(!edges.has(u))edges.set(u,new Set());edges.get(u).add(v)}
const eq=(a,x,b,y)=>find(key(a,x))===find(key(b,y));const flow=(a,x,b,y)=>{const start=find(key(a,x)),goal=find(key(b,y)),seen=new Set([start]),queue=[start];for(let i=0;i<queue.length;i++){const u=queue[i];if(u===goal)return true;for(const v of edges.get(u)||[])if(!seen.has(v)){seen.add(v);queue.push(v)}}return false};return {eq,flow}}
function evaluate(p){const panel=p.devices.find(d=>d.type==='panel'),faults=[],sounding=[],indicators=[];if(!panel)return {alarm:false,faults:['NO_PANEL'],sounding,indicators};if(panel.profile==='addressable-loop')return evaluateLoop(p,panel);if(zoneProfiles[panel.profile]>1)return evaluateMultiZone(p,panel);const {eq,flow}=graph(p),same=(a,b)=>flow(panel.id,a,panel.id,b),reaches=(d,pin,rail)=>rail.endsWith('+')?flow(panel.id,rail,d.id,pin):flow(d.id,pin,panel.id,rail);const zoneShort=same('Z+','Z-'),notificationShort=same('N+','N-'),cross=['Z+','Z-'].some(z=>['N+','N-'].some(n=>same(z,n)||same(n,z)));if(zoneShort)faults.push('ZONE_SHORT');if(notificationShort)faults.push('NOTIFICATION_SHORT');if(cross)faults.push('CROSS_CIRCUIT');
const eols=p.devices.filter(d=>d.type==='eol'),ends=(prefix)=>eols.filter(d=>reaches(d,'+',prefix+'+')&&reaches(d,'-',prefix+'-'));for(const [prefix,label,short] of [['Z','ZONE',zoneShort],['N','NOTIFICATION',notificationShort]]){const count=ends(prefix).length;if(!short&&!cross&&count!==1)faults.push(label+(count?'_MULTIPLE_EOL':'_OPEN'));}
let active=false;const activeIndicatorBases=[];for(const b of p.devices.filter(d=>d.type==='base')){if(b.profile==='loop-training'){faults.push('LOOP_PROFILE_MISMATCH:'+b.id);continue;}const h=p.devices.find(d=>d.base===b.id),s65=['s65-standard','s65-diode'].includes(b.profile),positive=s65&&reaches(b,'L1 IN','Z+')&&reaches(b,'L2','Z-'),ok=s65?(positive||(b.profile==='s65-standard'&&reaches(b,'L1 IN','Z-')&&reaches(b,'L2','Z+'))):reaches(b,'IN+','Z+')&&reaches(b,'IN-','Z-');if(!ok)faults.push('BASE_DISCONNECTED:'+b.id);if(!h)faults.push('DETECTOR_MISSING:'+b.id);if(ok&&h?.smoke&&!zoneShort&&!cross){active=true;if(positive)activeIndicatorBases.push({base:b,zone:'Z'})}}
if(active)p.alarm=true;for(const s of p.devices.filter(d=>d.type==='siren')){const ok=reaches(s,'IN+','N+')&&reaches(s,'IN-','N-');if(!ok)faults.push('SIREN_DISCONNECTED:'+s.id);if(ok&&p.alarm&&!p.silenced&&!notificationShort&&!cross)sounding.push(s.id);}
// Individual indicator only: valid positive feed, separate -R return and active powered head. The indicator is not a rail bridge, EOL or supervised output.
indicators.push(...remoteLights(p,panel,{eq,flow},['Z'],activeIndicatorBases,faults));
return {alarm:p.alarm,faults,sounding,active,indicators};}
// Separate educational zone circuits. No actual panel certification or resistance model.
function evaluateMultiZone(p,panel){
 const {eq,flow}=graph(p),faults=[],sounding=[],indicators=[],zones={},bases=p.devices.filter(d=>d.type==='base'&&d.profile!=='loop-training'),eols=p.devices.filter(d=>d.type==='eol'),names=zoneNames(panel.profile),rails=n=>[n+'+',n+'-'];
 const linked=(a,b)=>flow(panel.id,a,panel.id,b)||flow(panel.id,b,panel.id,a),bridge=(a,b)=>rails(a).some(x=>rails(b).some(y=>linked(x,y))),reaches=(d,pin,rail)=>rail.endsWith('+')?flow(panel.id,rail,d.id,pin):flow(d.id,pin,panel.id,rail);
 const crossed=new Set();for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++)if(bridge(names[i],names[j])){crossed.add(names[i]);crossed.add(names[j]);}const crossZone=crossed.size>0,crossNotification=names.some(n=>bridge(n,'N')),notificationShort=linked('N+','N-');
 for(const b of p.devices.filter(d=>d.type==='base'&&d.profile==='loop-training'))faults.push('LOOP_PROFILE_MISMATCH:'+b.id);if(crossZone)faults.push('CROSS_ZONE');if(crossNotification)faults.push('CROSS_CIRCUIT');if(notificationShort)faults.push('NOTIFICATION_SHORT');
 const endCount=n=>eols.filter(d=>reaches(d,'+',n+'+')&&reaches(d,'-',n+'-')).length;
 const nc=endCount('N');if(!notificationShort&&!crossNotification&&nc!==1)faults.push(nc?'NOTIFICATION_MULTIPLE_EOL':'NOTIFICATION_OPEN');
 const memberships=new Map(),activeIndicatorBases=[];
 for(const n of names){const short=linked(n+'+',n+'-'),cross=crossed.has(n)||bridge(n,'N'),count=endCount(n);const z={active:false,alarm:p.zoneAlarms[n],eolCount:count,faults:[]};zones[n]=z;
  if(short)z.faults.push(n+'_SHORT');if(cross)z.faults.push(n+'_CROSS');if(!short&&!cross&&count!==1)z.faults.push(n+(count?'_MULTIPLE_EOL':'_OPEN'));
  for(const b of bases){const h=p.devices.find(d=>d.base===b.id),s65=['s65-standard','s65-diode'].includes(b.profile),plus=s65?'L1 IN':'IN+',minus=s65?'L2':'IN-',positive=reaches(b,plus,n+'+')&&reaches(b,minus,n+'-'),ok=positive||(b.profile==='s65-standard'&&reaches(b,plus,n+'-')&&reaches(b,minus,n+'+'));
   if(ok){memberships.set(b.id,(memberships.get(b.id)||0)+1);if(!h)z.faults.push('DETECTOR_MISSING:'+b.id);if(h?.smoke&&!short&&!cross){z.active=true;if(s65&&positive)activeIndicatorBases.push({base:b,zone:n})}}
  }
  if(z.active&&!p.zoneAlarms[n]){p.zoneAlarms[n]=true;p.silenced=false;}z.alarm=p.zoneAlarms[n];faults.push(...z.faults);
 }
 for(const b of bases){if(!memberships.has(b.id))faults.push('BASE_DISCONNECTED:'+b.id);if(!p.devices.some(d=>d.base===b.id)&&!faults.includes('DETECTOR_MISSING:'+b.id))faults.push('DETECTOR_MISSING:'+b.id);}
 p.alarm=names.some(n=>p.zoneAlarms[n]);
 for(const s of p.devices.filter(d=>d.type==='siren')){const ok=reaches(s,'IN+','N+')&&reaches(s,'IN-','N-');if(!ok)faults.push('SIREN_DISCONNECTED:'+s.id);if(ok&&p.alarm&&!p.silenced&&!notificationShort&&!crossNotification)sounding.push(s.id);}
 indicators.push(...remoteLights(p,panel,{eq,flow},names,activeIndicatorBases,faults));
 return {alarm:p.alarm,faults,sounding,active:names.some(n=>zones[n].active),indicators,zones};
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
 const {eq}=graph(p,true),faults=[],bases=p.devices.filter(d=>d.type==='base'&&d.profile==='loop-training'),baseIds=new Set(bases.map(b=>b.id)),port=(id,pin)=>{if(typeof pin!=='string')return null;const sign=pin.slice(-1),side=pin.slice(0,-1);if(!['+','-'].includes(sign))return null;if(id===panel.id?['OUT','RETURN'].includes(side):baseIds.has(id)&&['IN','OUT'].includes(side))return {id,side,sign,key:id+':'+side};return null;};
 const map={'+':new Map(),'-':new Map()};let bad=false;
 for(const c of p.cables)for(const k of c.cores){if(k.a===null||k.b===null)continue;const a=port(c.a,k.a),b=port(c.b,k.b);if(!a||!b||a.sign!==b.sign){bad=true;continue;}const m=map[a.sign];if(m.has(a.key)||m.has(b.key)){bad=true;continue;}m.set(a.key,b.key);m.set(b.key,a.key);}
 const begin=panel.id+':OUT',end=panel.id+':RETURN';const seen=new Set();let cursor=begin;for(let i=0;i<=bases.length;i++){const next=map['+'].get(cursor);if(!next||next!==map['-'].get(cursor)){bad=true;break;}if(next===end){if(seen.size!==bases.length)bad=true;cursor=end;break;}const j=next.lastIndexOf(':'),id=next.slice(0,j),side=next.slice(j+1);if(!baseIds.has(id)||side!=='IN'||seen.has(id)){bad=true;break;}seen.add(id);cursor=id+':OUT';}if(cursor!==end||!bases.length||map['+'].size!==2*(bases.length+1)||map['-'].size!==2*(bases.length+1))bad=true;
 const rail=(sign)=>['OUT','RETURN'].map(n=>n+sign),pos=rail('+'),neg=rail('-');const short=pos.some(a=>neg.some(b=>eq(panel.id,a,panel.id,b)));const closed=!short&&eq(panel.id,'OUT+',panel.id,'RETURN+')&&eq(panel.id,'OUT-',panel.id,'RETURN-');
 if(short)faults.push('LOOP_SHORT');else if(!closed)faults.push('LOOP_OPEN');if(bad)faults.push('LOOP_TOPOLOGY');
 for(const d of p.devices.filter(d=>d.type!=='panel'&&d.type!=='detector'&&!baseIds.has(d.id)))if(p.cables.some(c=>(c.a===d.id||c.b===d.id)&&c.cores.some(k=>k.a!==null&&k.b!==null)))faults.push('LOOP_UNSUPPORTED:'+d.id);
 const devices=bases.map(b=>{const h=p.devices.find(d=>d.type==='detector'&&d.base===b.id),reachable=!short&&pos.some(r=>eq(panel.id,r,b.id,'IN+'))&&neg.some(r=>eq(panel.id,r,b.id,'IN-'));const address=b.address,valid=Number.isInteger(address)&&address>=1&&address<=99;if(!reachable)faults.push('LOOP_DEVICE_UNREACHABLE:'+b.id);if(!h)faults.push('DETECTOR_MISSING:'+b.id);if(!valid)faults.push('LOOP_ADDRESS_INVALID:'+b.id);return {id:b.id,address,present:!!h,reachable,valid,smoke:!!h?.smoke,active:false};});
 const counts=new Map();for(const d of devices)if(d.valid&&d.present&&d.reachable)counts.set(d.address,(counts.get(d.address)||0)+1);for(const [address,count] of counts)if(count>1)faults.push('LOOP_ADDRESS_DUPLICATE:'+address);
 for(const d of devices)d.active=!short&&!bad&&d.valid&&d.present&&d.reachable&&counts.get(d.address)===1&&d.smoke;
 const activeAddresses=devices.filter(d=>d.active).map(d=>d.address).sort((a,b)=>a-b);if(activeAddresses.length)p.alarm=true;
 return {alarm:p.alarm,faults,sounding:[],indicators:[],active:activeAddresses.length>0,loop:{closed,topologyValid:!bad,devices,activeAddresses}};
}
function command(p,cmd){if(cmd==='silence'){if(evaluate(p).alarm)p.silenced=true;}else if(cmd==='reset'){if(!evaluate(p).active){p.alarm=false;p.silenced=false;if(p.zoneAlarms)p.zoneAlarms=Object.fromEntries(Object.keys(p.zoneAlarms).map(n=>[n,false]));}}else fail('Bilinmeyen komut')}
function load(json){const v=JSON.parse(json);if(!v||v.version!==1||!Array.isArray(v.devices)||!Array.isArray(v.cables)||v.devices.length>200||v.cables.length>400||typeof v.alarm!=='boolean'||typeof v.silenced!=='boolean')fail('Geçersiz proje');const p=create();for(const d of v.devices){const n=add(p,d.type,d.id,d.x,d.y);if(Object.hasOwn(d,'profile')){if(d.type==='panel')setPanelProfile(p,n.id,d.profile);else setBaseProfile(p,n.id,d.profile);}if(n.profile==='loop-training')setLoopAddress(p,n.id,d.address);else if(Object.hasOwn(d,'address'))fail('Adres yalnız sanal loop altlığında geçerli');if(n.x!==d.x||n.y!==d.y)fail('Konum geçersiz');if(d.type==='detector'){if(d.base!==null&&typeof d.base!=='string')fail('Geçersiz altlık');smoke(p,d.id,d.smoke)}}for(const d of v.devices.filter(d=>d.type==='detector'&&d.base!==null))mount(p,d.id,d.base);for(const c of v.cables){const n=cable(p,c.id,c.a,c.b);if(!Array.isArray(c.cores)||c.cores.length!==4)fail('Dört damar gerekli');c.cores.forEach((k,i)=>{if(k.color!==n.cores[i].color||typeof k.broken!=='boolean')fail('Geçersiz damar');connect(p,c.id,i,k.a,k.b);breakCore(p,c.id,i,k.broken)})}p.alarm=p.devices.some(d=>d.type==='panel')&&v.alarm;if(p.zoneAlarms){const names=Object.keys(p.zoneAlarms);if(!v.zoneAlarms||Object.keys(v.zoneAlarms).length!==names.length||!names.every(n=>Object.hasOwn(v.zoneAlarms,n)&&typeof v.zoneAlarms[n]==='boolean')||v.alarm!==names.some(n=>v.zoneAlarms[n]))fail('Geçersiz zone alarm kaydı');p.zoneAlarms=Object.fromEntries(names.map(n=>[n,v.zoneAlarms[n]]));}p.silenced=p.alarm&&v.silenced;return p}
const api={space,catalog,zoneProfiles,footprint,referenceCatalog,colors,create,add,move,terminal,pinLayout,setPanelProfile,setBaseProfile,setLoopAddress,terminalConnections,connectEnd,disconnectEnd,mount,unmount,smoke,cable,connect,cableGeometry,breakCore,remove,removeCable,evaluate,command,load};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSSecurityStudioModel=api;
})(typeof window==='undefined'?globalThis:window);
