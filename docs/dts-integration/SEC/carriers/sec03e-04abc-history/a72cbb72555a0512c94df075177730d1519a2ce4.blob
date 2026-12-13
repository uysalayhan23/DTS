/* SEC-03 virtual training circuit. No manufacturer pinout, voltage or site approval. */
(function(root){'use strict';
const space=typeof module==='object'&&module.exports?require('./workspace-space.js'):root.DTSWorkspaceSpace;
const conductors=typeof module==='object'&&module.exports?require('./conductors.js'):root.CCSConductors;
const catalog=Object.freeze({panel:{name:'Sanal yangın paneli',w:180,h:190,pins:{'Z+':[40,190],'Z-':[70,190],'N+':[110,190],'N-':[140,190]}},base:{name:'Dedektör altlığı',w:120,h:120,pins:{'IN+':[20,100],'IN-':[40,100],'OUT+':[80,100],'OUT-':[100,100]}},detector:{name:'Optik duman dedektörü',w:120,h:120,pins:{}},siren:{name:'Siren',w:100,h:120,pins:{'IN+':[20,120],'IN-':[40,120],'OUT+':[60,120],'OUT-':[80,120]}},eol:{name:'Sanal hat sonu',w:80,h:60,pins:{'+':[20,60],'-':[60,60]}}});
// Product references are information-only. No record grants a manufacturer geometry or simulation contract.
const freezeReference=value=>{if(value&&typeof value==='object'){for(const item of Object.values(value))freezeReference(item);Object.freeze(value);}return value;};
const referenceCatalog=freezeReference({
 apolloS65Optical:{id:'apolloS65Optical',name:'Apollo Series 65 optik duman dedektörü',model:'55000-317APO',dimensionsMm:{diameter:100,height:42},dimensionSource:{document:'PP2613/2023/Issue 2',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0004602_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı'}},
 apolloS65Base:{id:'apolloS65Base',name:'Apollo Series 65 montaj altlığı',model:'45681-200APO',dimensionsMm:null,terminalLabels:['L1 IN','L1 OUT','L2','-R','EARTH'],terminalSource:{document:'39117-172/Issue 4',page:1,url:'https://apollo-fire.co.uk/wp-content/uploads/2025/10/F0002000_0001.pdf'},terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Üretici fotoğrafı dağıtım izni doğrulanmadı'}},
 eatonBiWireFlexi:{id:'eatonBiWireFlexi',name:'Eaton BiWire Flexi',model:'BiWire Flexi',dimensionsMm:null,heightConflictMm:[336,366],terminalCentersMm:null,simulationEnabled:false,fieldApproved:false,image:{localAsset:null,status:'Lisans kaydı doğrulandı, fotoğraf baytları edinilemedi',license:'CC BY-SA 4.0',author:'Valenzuela400',expectedSha1:'20843bb1ef68fdb792395dae061fcbce1dd1bb12',source:'https://commons.wikimedia.org/wiki/File:Fire_alarm_control_panelB.jpg',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}}
});
const colors=['#e53935','#111827','#f4c430','#ffffff'];
const fail=m=>{throw Error(m)}, validId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(v), snap=v=>Math.round(v/space.gridScene)*space.gridScene;
const create=()=>({version:1,devices:[],cables:[],alarm:false,silenced:false});
const dev=(p,id)=>p.devices.find(d=>d.id===id)||fail('Ekipman bulunamadı');
const cab=(p,id)=>p.cables.find(c=>c.id===id)||fail('Kablo bulunamadı');
const core=(c,i)=>Number.isInteger(i)&&i>=0&&i<4?c.cores[i]:fail('Geçersiz damar');
function position(type,x,y){if(!Number.isFinite(x)||!Number.isFinite(y))fail('Geçersiz konum');return {x:Math.max(0,Math.min(space.widthScene-catalog[type].w,snap(x))),y:Math.max(0,Math.min(space.heightScene-catalog[type].h,snap(y)))}}
function add(p,type,id,x,y){if(!Object.hasOwn(catalog,type)||!validId(id)||p.devices.some(d=>d.id===id)||type==='panel'&&p.devices.some(d=>d.type==='panel'))fail('Geçersiz ekipman veya kimlik');const d={id,type,...position(type,x,y)};if(type==='detector')Object.assign(d,{base:null,smoke:false});p.devices.push(d);return d}
function terminal(p,id,pin){const d=dev(p,id),t=catalog[d.type];if(!Object.hasOwn(t.pins,pin))fail('Geçersiz terminal');const [x,y]=t.pins[pin];return {x:d.x+x,y:d.y+y}}
function move(p,id,x,y){const d=dev(p,id);if(d.type==='detector'&&d.base)fail('Önce dedektörü sökün');Object.assign(d,position(d.type,x,y));for(const h of p.devices.filter(h=>h.base===id))Object.assign(h,{x:d.x,y:d.y});return d}
function mount(p,id,base){const d=dev(p,id),b=dev(p,base);if(d.type!=='detector'||b.type!=='base'||(d.base!==null&&d.base!==base)||p.devices.some(h=>h.id!==id&&h.base===base))fail('Uyumsuz veya dolu altlık');d.base=base;d.x=b.x;d.y=b.y}
function unmount(p,id){const d=dev(p,id);if(d.type!=='detector')fail('Dedektör değil');if(d.base){d.base=null;d.smoke=false;Object.assign(d,position(d.type,d.x+140,d.y));}}
function smoke(p,id,on){const d=dev(p,id);if(d.type!=='detector'||typeof on!=='boolean')fail('Geçersiz algılayıcı');d.smoke=on}
function cable(p,id,a,b){if(!validId(id)||p.cables.some(c=>c.id===id)||a===b||!Object.keys(catalog[dev(p,a).type].pins).length||!Object.keys(catalog[dev(p,b).type].pins).length)fail('Geçersiz kablo');const c={id,a,b,cores:colors.map(color=>({color,a:null,b:null,broken:false}))};p.cables.push(c);return c}
function connect(p,id,i,a,b){const c=cab(p,id),k=core(c,i);if(a!==null)terminal(p,c.a,a);if(b!==null)terminal(p,c.b,b);Object.assign(k,{a,b})}
// Geometry is a pure view of the four-core cable, not an electrical connection.
function cableGeometry(p,id){
  const c=cab(p,id),index=p.cables.indexOf(c),W=space.widthScene,H=space.heightScene;
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)),point=(x,y)=>({x:clamp(x,0,W),y:clamp(y,0,H)});
  // Allocate the entire fan-out row inside the sheet, rather than clamping individual
  // conductors onto one point. Near the bottom boundary, approach from above.
  const margin=28,pitch=52,rowPitch=46,cols=Math.floor((W-2*margin)/pitch)+1;
  const end=d=>{const incident=p.cables.filter(k=>k.a===d.id||k.b===d.id),i=incident.indexOf(c),row=Math.floor(i/cols),col=i%cols,n=Math.min(cols,incident.length-row*cols),t=catalog[d.type],rows=Math.ceil(incident.length/cols),span=(n-1)*pitch;
    const first=clamp(d.x+t.w/2-span/2,margin,W-margin-span),room=28+(rows-1)*rowPitch+18,sign=d.y+t.h+room<=H?1:-1;
    return {x:first+col*pitch,y:clamp((sign>0?d.y+t.h:d.y)+sign*(28+row*rowPitch),margin,H-margin),sign};};
  const a=end(dev(p,c.a)),b=end(dev(p,c.b));
  const gap=32+index%8*12,la=clamp(a.y+a.sign*gap,12,H-12),lb=clamp(b.y+b.sign*gap,12,H-12),shared=a.sign===b.sign;
  const lane=shared?(a.sign>0?Math.max(la,lb):Math.min(la,lb)):null,mid=clamp((a.x+b.x)/2,24,W-24);
  const route=(x1,x2,offset=0)=>shared?[point(x1,a.y),point(x1,lane+offset),point(x2,lane+offset),point(x2,b.y)]:[point(x1,a.y),point(x1,la+offset),point(mid+offset,la+offset),point(mid+offset,lb+offset),point(x2,lb+offset),point(x2,b.y)];
  const jacket=route(a.x,b.x),cores=c.cores.map((k,i)=>{const off=(i-1.5)*12,pa=point(a.x+off,a.y),pb=point(b.x+off,b.y),ta=k.a===null?null:terminal(p,c.a,k.a),tb=k.b===null?null:terminal(p,c.b,k.b),tail=(start,target,sign)=>target?[start,point(target.x,start.y),target]:[start,point(start.x,start.y-sign*17)];return {index:i,color:k.color,a:ta,b:tb,broken:k.broken,connected:ta!==null&&tb!==null,tailA:tail(pa,ta,a.sign),tailB:tail(pb,tb,b.sign),trunk:route(pa.x,pb.x,(i-1.5)*3)}});
  return {jacket,cores};
}
function breakCore(p,id,i,on){if(typeof on!=='boolean')fail('Geçersiz arıza');core(cab(p,id),i).broken=on}
function remove(p,id){const removed=dev(p,id);if(removed.type==='panel'){p.alarm=false;p.silenced=false;}for(const h of p.devices.filter(h=>h.base===id))unmount(p,h.id);p.devices=p.devices.filter(d=>d.id!==id);p.cables=p.cables.filter(c=>c.a!==id&&c.b!==id)}
function removeCable(p,id){cab(p,id);p.cables=p.cables.filter(c=>c.id!==id)}
function graph(p){const parents=new Map(),key=(id,pin)=>conductors.key({c:id,p:pin});const find=k=>{if(!parents.has(k))parents.set(k,k);let n=k;while(parents.get(n)!==n)n=parents.get(n);return n};const join=(a,b)=>parents.set(find(a),find(b));for(const d of p.devices){for(const pin of Object.keys(catalog[d.type].pins))find(key(d.id,pin));if(['base','siren'].includes(d.type))for(const s of ['+','-'])join(key(d.id,'IN'+s),key(d.id,'OUT'+s));}for(const c of p.cables)for(const k of c.cores)if(!k.broken&&k.a!==null&&k.b!==null)join(key(c.a,k.a),key(c.b,k.b));return (a,x,b,y)=>find(key(a,x))===find(key(b,y))}
function evaluate(p){const panel=p.devices.find(d=>d.type==='panel'),faults=[],sounding=[];if(!panel)return {alarm:false,faults:['NO_PANEL'],sounding};const eq=graph(p),same=(a,b)=>eq(panel.id,a,panel.id,b),reaches=(d,pin,rail)=>eq(d.id,pin,panel.id,rail);const zoneShort=same('Z+','Z-'),notificationShort=same('N+','N-'),cross=['Z+','Z-'].some(z=>['N+','N-'].some(n=>same(z,n)));if(zoneShort)faults.push('ZONE_SHORT');if(notificationShort)faults.push('NOTIFICATION_SHORT');if(cross)faults.push('CROSS_CIRCUIT');
const eols=p.devices.filter(d=>d.type==='eol'),ends=(prefix)=>eols.filter(d=>reaches(d,'+',prefix+'+')&&reaches(d,'-',prefix+'-'));for(const [prefix,label,short] of [['Z','ZONE',zoneShort],['N','NOTIFICATION',notificationShort]]){const count=ends(prefix).length;if(!short&&!cross&&count!==1)faults.push(label+(count?'_MULTIPLE_EOL':'_OPEN'));}
let active=false;for(const b of p.devices.filter(d=>d.type==='base')){const h=p.devices.find(d=>d.base===b.id),ok=reaches(b,'IN+','Z+')&&reaches(b,'IN-','Z-');if(!ok)faults.push('BASE_DISCONNECTED:'+b.id);if(!h)faults.push('DETECTOR_MISSING:'+b.id);if(ok&&h?.smoke&&!zoneShort&&!cross)active=true;}
if(active)p.alarm=true;for(const s of p.devices.filter(d=>d.type==='siren')){const ok=reaches(s,'IN+','N+')&&reaches(s,'IN-','N-');if(!ok)faults.push('SIREN_DISCONNECTED:'+s.id);if(ok&&p.alarm&&!p.silenced&&!notificationShort&&!cross)sounding.push(s.id);}
return {alarm:p.alarm,faults,sounding,active};}
function command(p,cmd){if(cmd==='silence'){if(evaluate(p).alarm)p.silenced=true;}else if(cmd==='reset'){if(!evaluate(p).active){p.alarm=false;p.silenced=false;}}else fail('Bilinmeyen komut')}
function load(json){const v=JSON.parse(json);if(!v||v.version!==1||!Array.isArray(v.devices)||!Array.isArray(v.cables)||v.devices.length>200||v.cables.length>400||typeof v.alarm!=='boolean'||typeof v.silenced!=='boolean')fail('Geçersiz proje');const p=create();for(const d of v.devices){const n=add(p,d.type,d.id,d.x,d.y);if(n.x!==d.x||n.y!==d.y)fail('Konum geçersiz');if(d.type==='detector'){if(d.base!==null&&typeof d.base!=='string')fail('Geçersiz altlık');smoke(p,d.id,d.smoke)}}for(const d of v.devices.filter(d=>d.type==='detector'&&d.base!==null))mount(p,d.id,d.base);for(const c of v.cables){const n=cable(p,c.id,c.a,c.b);if(!Array.isArray(c.cores)||c.cores.length!==4)fail('Dört damar gerekli');c.cores.forEach((k,i)=>{if(k.color!==n.cores[i].color||typeof k.broken!=='boolean')fail('Geçersiz damar');connect(p,c.id,i,k.a,k.b);breakCore(p,c.id,i,k.broken)})}p.alarm=p.devices.some(d=>d.type==='panel')&&v.alarm;p.silenced=p.alarm&&v.silenced;return p}
const api={space,catalog,referenceCatalog,colors,create,add,move,terminal,mount,unmount,smoke,cable,connect,cableGeometry,breakCore,remove,removeCable,evaluate,command,load};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSSecurityStudioModel=api;
})(typeof window==='undefined'?globalThis:window);
