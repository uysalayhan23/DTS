(function(){
'use strict';
const Layout=window.DTSWireLayout;
const root=document, page=root.querySelector('#networkWorkshop'), dashboard=root.querySelector('#dashboard'), Projects=window.DTSProjects;
if(!page||!dashboard)return;
const canvas=root.querySelector('#networkCanvas'), props=root.querySelector('#networkProperties'), status=root.querySelector('#networkStatus'), learningPage=root.querySelector('#networkLearning'), learningLabPage=root.querySelector('#networkLessonLab'), learningLabBody=root.querySelector('#networkLessonLabBody');
const homeParts=['.electrical-warning','.dashboard-welcome','.design-cards','.projects-section','.starter-section','.dashboard-footer'];
let wireNumberSequence=1,wireDrag=null;
let devices=[],links=[],selected=null,selectedLink=-1,plannerCandidates=[],plannerPrefix=24,connecting=false,connectFrom=null,seq=0,drag=null,suppressClick=false,dialogOpen=false,projectId=null,projectName='Ofis Ağ Tasarımı',contextTarget=null,contextLinkTarget=-1,zoom=1,panX=0,panY=0,panDrag=null,undoStack=[],redoStack=[],historyMuted=false,propertyBefore=null,activeLearningLab=null,activeLearningLabState=null,activeLearningLabMessage='';
function syncTitle(){const title=root.querySelector('#networkProjectName');if(title)title.textContent=projectName}
function historySnapshot(){return JSON.stringify({devices,links,seq,projectId,projectName,wireNumberSequence})}
function refreshHistoryButtons(){const undo=root.querySelector('[data-network-undo]'),redo=root.querySelector('[data-network-redo]');if(undo)undo.disabled=!undoStack.length;if(redo)redo.disabled=!redoStack.length}
function pushUndo(before){if(historyMuted)return;const prior=before||propertyBefore||historySnapshot(),after=historySnapshot();propertyBefore=null;if(prior===after)return;undoStack.push(prior);if(undoStack.length>100)undoStack.shift();redoStack=[];refreshHistoryButtons()}
function restoreHistory(raw){closeTerminals();const s=JSON.parse(raw);devices=s.devices;links=s.links;wireNumberSequence=s.wireNumberSequence||1;seq=s.seq||devices.length;projectId=s.projectId||null;projectName=s.projectName||'Ofis Ağ Tasarımı';selected=null;selectedLink=-1;connecting=false;connectFrom=null;dialogOpen=false;syncTitle();try{localStorage.setItem('dts-network-workshop',historySnapshot())}catch{}render();refreshHistoryButtons()}
function undo(){if(!undoStack.length)return;redoStack.push(historySnapshot());restoreHistory(undoStack.pop());status.textContent='Son işlem geri alındı.'}
function redo(){if(!redoStack.length)return;undoStack.push(historySnapshot());restoreHistory(redoStack.pop());status.textContent='Geri alınan işlem yeniden uygulandı.'}
function removeLink(index){if(index<0||index>=links.length)return;const before=historySnapshot();links.splice(index,1);selectedLink=-1;closeContextMenu();pushUndo(before);status.textContent='Kablo bağlantısı silindi.';render()}
function closeContextMenu(){const menu=root.querySelector('#networkContextMenu');if(menu)menu.hidden=true;contextTarget=null;contextLinkTarget=-1}
function openContextMenu(d,x,y){const menu=root.querySelector('#networkContextMenu');if(!menu)return;contextTarget=d.id;contextLinkTarget=-1;menu.querySelectorAll('[data-network-context]').forEach(b=>b.hidden=b.dataset.networkContext==='delete-link'||(b.dataset.networkContext==='terminal'&&d.kind==='patch'));menu.hidden=false;const w=190,h=180;menu.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';menu.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px'}
function openLinkContextMenu(index,x,y){const menu=root.querySelector('#networkContextMenu');if(!menu)return;contextTarget=null;contextLinkTarget=index;menu.querySelectorAll('[data-network-context]').forEach(b=>b.hidden=b.dataset.networkContext!=='delete-link');menu.hidden=false;const w=190,h=44;menu.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';menu.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px'}
function explainDevice(d){const info=explanations[d?.kind];if(!d||!info)return;const dialog=root.querySelector('#networkExplainDialog');root.querySelector('#networkExplainTitle').textContent=d.name+' · '+kinds[d.kind][0];root.querySelector('#networkExplainWhat').textContent=info.what;root.querySelector('#networkExplainUse').textContent=info.use;root.querySelector('#networkExplainNote').textContent=info.note;dialog.hidden=false;root.querySelector('[data-network-explain-close]').focus()}
function deleteDevice(deviceId){terminals.get(deviceId)?.remove();terminals.delete(deviceId);const device=devices.find(item=>item.id===deviceId);if(!device)return;const before=historySnapshot();devices=devices.filter(item=>item.id!==deviceId);links=links.filter(link=>link.a!==deviceId&&link.b!==deviceId);selected=null;selectedLink=-1;dialogOpen=false;connecting=false;connectFrom=null;closeContextMenu();pushUndo(before);status.textContent=device.name+' silindi; bağlı kablolar kaldırıldı.';render()}
const fileMenu=root.querySelector('#networkFileActions'),fileToggle=root.querySelector('#networkFileToggle');if(fileMenu&&fileToggle)fileMenu.addEventListener('beforetoggle',e=>{if(e.newState!=='open')return;const r=fileToggle.getBoundingClientRect(),w=342;fileMenu.style.left=Math.max(8,Math.min(r.left,window.innerWidth-w-8))+'px';fileMenu.style.top=(r.bottom+5)+'px'});
const kinds={pc:['Bilgisayar','PC','#e8f3fb','▣',0],switch:['Switch','SW','#e5f6f2','⇄',1],ap:['Wi‑Fi erişim noktası','AP','#e5f6f2','◉',2],router:['Router','R','#fff1df','↗',3],firewall:['Güvenlik duvarı','FW','#f8e9e8','▰',4],modem:['Fiber ONT / modem','ONT','#eef1f4','▣',5],nas:['NAS depolama','NAS','#e8f3fb','▤',6],server:['Sunucu','SRV','#eeeafd','▤',7],printer:['Ağ yazıcısı','PRN','#f4f0e8','▤',8],phone:['IP telefon','IPT','#e8f3fb','☎',9],patch:['Patch panel','PP','#eef1f4','▥',10],camera:['IP kamera','CAM','#e8f3fb','◉',11]};
const explanations={
pc:{what:'Ağdaki son kullanıcı bilgisayarıdır. Kablolu veya kablosuz ağ arayüzüyle yerel ağa bağlanır.',use:'Kullanıcı uygulamalarına erişir; DHCP veya elle IPv4, alt ağ maskesi, ağ geçidi ve DNS ayarı alır.',note:'Aynı alt ağda her cihaza farklı IP ver. Varsayılan ağ geçidi genellikle router’ın LAN adresidir.'},
switch:{what:'Ethernet cihazlarını aynı yerel ağda birbirine bağlayan, çoğunlukla 2. katmanda çalışan anahtarlayıcıdır.',use:'PC, sunucu, yazıcı ve erişim noktalarını portlardan birleştirir. Yönetilebilir modeller VLAN ve port ayarı sunar.',note:'VLAN’lar farklı ağları ayırır. Switch yönetim IP’si kullanıcı trafiği için değil cihaz yönetimi içindir.'},
ap:{what:'Kablosuz erişim noktasıdır; Wi‑Fi istemcilerini Ethernet ağına köprüler.',use:'SSID, şifreleme, kanal ve bant ayarıyla kablosuz ağ sağlar. Genellikle PoE switch’ten enerji alır.',note:'Aynı ağdaki birden fazla AP’de kanal ve kapsama planı yap; misafir ağını ayrı VLAN’a al.'},
router:{what:'Farklı IP ağları arasında paket yönlendiren ağ geçididir.',use:'WAN ile LAN’ı bağlar; statik yönlendirme, DHCP ve çoğu küçük ofis ağında NAT sağlar.',note:'LAN IP’si istemcilerin varsayılan ağ geçidi olur. WAN ve LAN ağlarını çakıştırma.'},
firewall:{what:'Ağ arayüzleri arasında trafiği kurallarla denetleyen güvenlik cihazıdır.',use:'Güvenlik bölgeleri, erişim kuralları, NAT ve çoğu modelde VPN sağlar.',note:'Önce varsayılan engelleme yaklaşımını planla; yalnız gereken kaynak, hedef ve hizmetlere izin ver.'},
modem:{what:'ONT, fiber hattını Ethernet bağlantısına çevirerek servis sağlayıcı erişimini sonlandırır; modem cihazı da erişim teknolojisine göre benzer WAN uç noktası sağlar.',use:'WAN tarafını ISP’ye, Ethernet tarafını router veya firewall’ın WAN portuna bağlar.',note:'Bridge modunda yönlendirmeyi router/firewall yapar. Modem-router birleşik cihazlarda işlevler aynı kutuda olabilir.'},
nas:{what:'Ağa bağlı depolama cihazıdır; dosya ve yedekleme alanını ağ üzerinden sunar.',use:'SMB/NFS gibi dosya paylaşım hizmetleri sağlar. Sabit IP veya DHCP rezervasyonu kullanmak yönetimi kolaylaştırır.',note:'NAS, router veya switch yerine geçmez. Hesap izinleri ve yedekleme kopyalarını ayrıca ayarla.'},
server:{what:'Ağdaki istemcilere uygulama veya altyapı hizmeti sunan bilgisayardır.',use:'Dosya, DHCP, DNS, web veya iş uygulamalarını çalıştırabilir.',note:'Aynı ağda başka DHCP sunucusu varsa havuzların çakışmadığını doğrula.'},
printer:{what:'Ethernet veya Wi‑Fi ile paylaşılan ağ yazıcısıdır.',use:'IPP, RAW/JetDirect veya üretici protokolü üzerinden yazdırma kuyruğu sunar.',note:'Sabit IP ya da DHCP rezervasyonu kullan; istemcilerde aynı yazıcı adresini tanımla.'},
phone:{what:'IP telefon, ses paketlerini veri ağı üzerinden taşıyan uç cihazdır.',use:'SIP sunucusuna kaydolur; çoğu model PoE ve voice VLAN desteği sunar.',note:'Ses VLAN’ı ve QoS, yoğun trafikte çağrı kalitesini korumaya yardımcı olur.'},
patch:{what:'Patch panel, saha kablolarının rack içinde düzenli sonlandırıldığı pasif bağlantı panelidir.',use:'Patch kablolarla panel portlarını switch portlarına bağlayarak kablo güzergâhını düzenler.',note:'Elektronik switch değildir; IP adresi ve VLAN yapılandırması yoktur.'},
camera:{what:'Ethernet üzerinden görüntü gönderen IP güvenlik kamerasıdır.',use:'PoE switch’ten enerji alabilir ve görüntüyü NVR’a veya izleme yazılımına iletir.',note:'Kameraları ayrı bir VLAN’da tut; kayıt ve erişim kurallarını yalnız gereken sistemlere aç.'}
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function id(){return 'net-'+(++seq)}
function add(kind,x,y){
 const n=devices.filter(d=>d.kind===kind).length+1,k=kinds[kind];if(!k)return null;if(devices.length>=200){status.textContent='Bu tasarım 200 cihaz sınırına ulaştı.';return null}const before=historySnapshot();
 const ip={pc:'192.168.1.'+(30+n),switch:'192.168.1.'+(20+n),router:'192.168.1.1',server:'192.168.1.5',ap:'192.168.1.'+(40+n),firewall:'192.168.1.254',modem:'192.168.1.2',nas:'192.168.1.'+(45+n),printer:'192.168.1.'+(50+n),phone:'192.168.1.'+(60+n),patch:'',camera:'192.168.1.'+(70+n)}[kind];
 const ports={switch:'8',router:'2',ap:'1',firewall:'5',modem:'2',nas:'1',server:'1',printer:'1',phone:'2',patch:'24',camera:'1'}[kind]||'1';
 const d={id:id(),kind,name:k[1]+'-'+n,x:x??100+(devices.length%4)*165,y:y??90+Math.floor(devices.length/4)*135,ip,mask:'255.255.255.0',gateway:kind==='router'||kind==='modem'||kind==='patch'?'':'192.168.1.1',ipMode:'static',dnsMode:'auto',dhcpMode:'off',wanIp:'',wanGateway:'',dns1:'',dns2:'',managementVlan:'1',model:'Generic '+k[1],switchMode:'managed',portSpeed:'auto',duplex:'auto',flowControl:'on',vlanId:'10',vlanName:'Ofis',vlanMode:'access',managementMode:'static',wanMode:'dhcp',wanMask:'255.255.255.0',routerMode:'router',lanName:'Yerel Ağ',leaseMinutes:'1440',serverStatus:'on',services:'DHCP · DNS',dhcpEnabled:false,dnsEnabled:true,fileEnabled:false,role:kind==='server'?'DHCP / DNS':k[0],ports,note:'',ssid:'Ofis-WiFi',wifiSecurity:'WPA2/WPA3',channel:'Auto',band:'2.4 + 5 GHz',poe:'Etkin',voiceVlan:'20',extension:'201',sipServer:'192.168.1.5',provider:'ISP',natEnabled:true,defaultPolicy:'Engelle',shares:'Paylaşılan',storageMode:'RAID 1',printProtocol:'IPP',panelPorts:'24',rackUnits:'1U',cameraStream:'1080p',nvr:'192.168.1.5'};devices.push(d);selected=d.id;selectedLink=-1;pushUndo(before);render();return d
}
function portChoices(d){
 if(!d)return ['Eth1'];const count=Math.max(1,Math.min(48,parseInt(d.ports,10)||1));
 if(d.kind==='switch')return Array.from({length:count},(_,i)=>'Gi0/'+(i+1));
 if(d.kind==='router'||d.kind==='modem')return ['WAN',...Array.from({length:Math.max(1,count-1)},(_,i)=>'LAN'+(i+1))];
 if(d.kind==='firewall')return ['WAN',...Array.from({length:Math.max(1,count-1)},(_,i)=>'LAN'+(i+1))];
 if(d.kind==='patch')return Array.from({length:count},(_,i)=>'PP-'+String(i+1).padStart(2,'0'));
 return Array.from({length:count},(_,i)=>'Eth'+(i+1));
}
function preferredPort(d,peer){
 if(!d)return null;
 if(d.kind==='router')return peer?.kind==='modem'?'WAN':'LAN1';
 if(d.kind==='firewall')return peer?.kind==='modem'?'WAN':'LAN1';
 if(d.kind==='modem')return 'LAN1';
 return null;
}
function nextFreePort(deviceId,peerId){
 const d=devices.find(x=>x.id===deviceId),peer=devices.find(x=>x.id===peerId);if(!d)return 'Eth1';const used=new Set();
 links.forEach(l=>{if(l.a===deviceId&&l.aPort)used.add(l.aPort);if(l.b===deviceId&&l.bPort)used.add(l.bPort)});
 const options=portChoices(d),preferred=preferredPort(d,peer);if(preferred&&options.includes(preferred)&&!used.has(preferred))return preferred;
 return options.find(p=>!used.has(p))||options[0]||'Eth1';
}
function suggestedCable(a,b){return a?.kind==='patch'||b?.kind==='patch'?'Cat6 UTP · patch bağlantısı':'Cat6 UTP · önerilen Ethernet'}
function cableTip(type,a,b){if(type==='Fiber optik (SFP)')return 'Fiber için iki uçta uyumlu SFP port/modülü gerekir.';if(a?.kind==='patch'||b?.kind==='patch')return 'Patch panel pasif sonlandırma yapar; uygun switch portunu seç.';return type+' seçildi. İki uç da uyumlu Ethernet portu kullanmalı.'}
function portReason(d,p){if(d?.kind==='router')return p==='WAN'?'WAN dış ağ/modem yönü içindir.':'LAN iç ağ cihazları içindir.';if(d?.kind==='firewall')return p==='WAN'?'WAN internet/üst ağ yönüdür.':'LAN ofis iç ağına bağlanır.';if(d?.kind==='switch')return p+' switch portu; VLAN modu switch ayarından belirlenir.';return p+' cihaz bağlantı portudur.'}
function wizardLink(a,b,pa,pb){const l={a:a.id,b:b.id,aPort:pa,bPort:pb,cableType:'Cat6 UTP'};for(const [side,d] of [['a',a],['b',b]])if(d.kind==='switch'){l[side+'Mode']=d.vlanMode==='trunk'?'trunk':'access';l[side+'Vlan']=String(d.vlanId||'10');l[side+'AllowedVlans']=[d.managementVlan||'1',d.vlanId||'10'].filter((v,i,x)=>x.indexOf(v)===i).join(',')}return l}
function updateWizard(){
 const dialog=root.querySelector('#networkConnectionWizard');if(!dialog||dialog.hidden)return;
 const from=root.querySelector('[data-wizard-from]'),to=root.querySelector('[data-wizard-to]'),portA=root.querySelector('[data-wizard-port-a]'),portB=root.querySelector('[data-wizard-port-b]'),cable=root.querySelector('[data-wizard-cable]'),tip=root.querySelector('#networkWizardTip'),message=root.querySelector('#networkWizardMessage'),create=root.querySelector('[data-wizard-create]');
 const oldA=from.value,oldB=to.value;from.innerHTML=devices.map(d=>'<option value="'+esc(d.id)+'">'+esc(d.name)+' · '+esc(kinds[d.kind]?.[0]||d.kind)+'</option>').join('');to.innerHTML=from.innerHTML;
 if(devices.some(d=>d.id===oldA))from.value=oldA;if(devices.some(d=>d.id===oldB))to.value=oldB;else if(devices.length>1)to.value=devices.find(d=>d.id!==from.value)?.id||'';
 const a=devices.find(d=>d.id===from.value),b=devices.find(d=>d.id===to.value),populate=(select,d,peer)=>{if(!d){select.innerHTML='';return false}const oldPort=select.value,options=portChoices(d),used=new Set();links.forEach(l=>{if(l.a===d.id&&l.aPort)used.add(l.aPort);if(l.b===d.id&&l.bPort)used.add(l.bPort)});select.innerHTML=options.map(p=>'<option value="'+esc(p)+'" '+(used.has(p)?'disabled':'')+'>'+esc(p)+(used.has(p)?' · kullanımda':'')+'</option>').join('');const pref=preferredPort(d,peer),choice=oldPort&&options.includes(oldPort)&&!used.has(oldPort)?oldPort:(pref&&options.includes(pref)&&!used.has(pref)?pref:options.find(p=>!used.has(p)));if(choice)select.value=choice;return !!choice};
 const canA=populate(portA,a,b),canB=populate(portB,b,a);cable.value=cable.value||'Cat6 UTP';tip.textContent=cableTip(cable.value,a,b);let reason='';
 if(devices.length<2)reason='Önce en az iki cihaz ekle.';else if(!a||!b)reason='Bağlanacak iki cihazı seç.';else if(a.id===b.id)reason='Bir cihaz kendi kendine bağlanamaz.';else if(links.some(l=>(l.a===a.id&&l.b===b.id)||(l.a===b.id&&l.b===a.id)))reason='Bu iki cihaz arasında zaten bir bağlantı var.';else if(!canA||!canB)reason='Seçilen cihazlardan birinde boş port kalmamış.';else{const compat=linkVlanCompatibility(wizardLink(a,b,portA.value,portB.value),a,b);if(!compat.ok)reason=compat.reason+' Önce switch port VLAN ayarlarını düzelt.'}
 message.textContent=reason||'Portlar uygun. '+a.name+' '+portA.value+' ('+portReason(a,portA.value)+') ↔ '+b.name+' '+portB.value+' ('+portReason(b,portB.value)+') · '+cable.value+' öneriliyor.';message.className='network-wizard-message'+(reason?' is-warning':' is-ready');create.disabled=!!reason
}
function openConnectionWizard(){if(devices.length<2){status.textContent='Bağlantı sihirbazı için önce en az iki cihaz ekle.';return}connecting=false;connectFrom=null;root.querySelector('[data-network-connect]')?.setAttribute('aria-pressed','false');const dialog=root.querySelector('#networkConnectionWizard');dialog.hidden=false;updateWizard();root.querySelector('[data-wizard-from]').focus()}
function createWizardLink(){updateWizard();const a=devices.find(d=>d.id===root.querySelector('[data-wizard-from]').value),b=devices.find(d=>d.id===root.querySelector('[data-wizard-to]').value);if(!a||!b||root.querySelector('[data-wizard-create]').disabled)return;const pa=root.querySelector('[data-wizard-port-a]').value,pb=root.querySelector('[data-wizard-port-b]').value,link=wizardLink(a,b,pa,pb);link.cableType=root.querySelector('[data-wizard-cable]').value;const before=historySnapshot();links.push(link);normalizeLinkMetadata();pushUndo(before);root.querySelector('#networkConnectionWizard').hidden=true;status.textContent=a.name+' '+pa+' ↔ '+b.name+' '+pb+' bağlantısı '+link.cableType+' ile eklendi.';render()}
function numberLinks(){const owner={wireNumberSequence};Layout.ensure(links,owner);wireNumberSequence=owner.wireNumberSequence}
function initializeCableAnchors(l,a,b){
 if(!Array.isArray(l.routePoints)||!l.routePoints.length||!a||!b)return;
 const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
 if(!valid(l.routeStart))l.routeStart={x:a.x+62,y:a.y+52};
 if(!valid(l.routeEnd))l.routeEnd={x:b.x+62,y:b.y+52};
}
function netRoute(l,a,b){
 const start={x:a.x+62,y:a.y+52},end={x:b.x+62,y:b.y+52};
 if(Array.isArray(l.routePoints)&&l.routePoints.length){
   const points=l.routePoints.filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)).map(p=>({x:p.x,y:p.y}));
   if(points.length){
     const oldStart=l.routeStart||start,oldEnd=l.routeEnd||end,source=[oldStart,...points,oldEnd];
     const da={x:start.x-oldStart.x,y:start.y-oldStart.y},db={x:end.x-oldEnd.x,y:end.y-oldEnd.y};
     const movedA=Math.hypot(da.x,da.y)>1e-6,movedB=Math.hypot(db.x,db.y)>1e-6;
     // Move the route as a whole with the device, then connect the far end
     // to the stationary device using one orthogonal bend if needed.
     if(!movedA&&!movedB)return source;
     if(movedA&&movedB&&Math.abs(da.x-db.x)<1e-6&&Math.abs(da.y-db.y)<1e-6)
       return source.map(q=>({x:q.x+da.x,y:q.y+da.y}));
     const fromB=movedB&&(!movedA||l.routeFollowSide==='b'),base=fromB?[...source].reverse():source,delta=fromB?db:da,fixed=fromB?start:end;
     const result=base.slice(0,-1).map(q=>({x:q.x+delta.x,y:q.y+delta.y}));
     const previous=result.at(-1),oldPrevious=base.at(-2),oldFixed=base.at(-1);
     if(Math.abs(previous.x-fixed.x)>1e-6&&Math.abs(previous.y-fixed.y)>1e-6)
       result.push(Math.abs(oldPrevious.y-oldFixed.y)<1?{x:previous.x,y:fixed.y}:{x:fixed.x,y:previous.y});
     result.push(fixed);
     const clean=result.filter((q,i)=>!i||Math.abs(q.x-result[i-1].x)>1e-6||Math.abs(q.y-result[i-1].y)>1e-6);
     return fromB?clean.reverse():clean;
   }
 }
 const dx=end.x-start.x,dy=end.y-start.y;
 if(Math.abs(dy)<1||Math.abs(dx)<1)return [start,{x:start.x+dx/3,y:start.y+dy/3},{x:start.x+2*dx/3,y:start.y+2*dy/3},end];
 if(Math.abs(dx)>=Math.abs(dy)){const x=(start.x+end.x)/2;return [start,{x,y:start.y},{x,y:end.y},end]}
 const y=(start.y+end.y)/2;return [start,{x:start.x,y},{x:end.x,y},end];
}
// When the opposite device is moved, freeze the currently visible shape as
// the new baseline. Repeated moves of the same device use the same baseline,
// so extra bends do not accumulate on every drag.
function rebaseCableForDevice(l,a,b,side){
 if(!Array.isArray(l.routePoints)||!l.routePoints.length||!l.routeFollowSide||l.routeFollowSide===side)return;
 const full=netRoute(l,a,b);l.routePoints=full.slice(1,-1);l.routeStart=full[0];l.routeEnd=full.at(-1);
}
function netPath(points){return points.map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join(' ')}
function netLabelPoint(points){
 let best=null;
 for(let i=0;i<points.length-1;i++){const a=points[i],b=points[i+1],len=Math.hypot(b.x-a.x,b.y-a.y);if(!best||len>best.len)best={x:(a.x+b.x)/2,y:(a.y+b.y)/2,len}}
 return best||points[0];
}
function netPointer(e){const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(canvas.getScreenCTM().inverse())}
function normalizeLinkMetadata(){
 numberLinks();
 links.forEach(l=>{const a=devices.find(d=>d.id===l.a),b=devices.find(d=>d.id===l.b);initializeCableAnchors(l,a,b);if(!l.aPort)l.aPort=nextFreePort(l.a,l.b);if(!l.bPort)l.bPort=nextFreePort(l.b,l.a);for(const [side,d] of [['a',a],['b',b]])if(d?.kind==='switch'){if(!l[side+'Mode'])l[side+'Mode']=d.vlanMode==='trunk'?'trunk':'access';if(!l[side+'Vlan'])l[side+'Vlan']=String(d.vlanId||'10');if(!l[side+'AllowedVlans'])l[side+'AllowedVlans']=[d.managementVlan||'1',d.vlanId||'10'].filter((v,i,a)=>a.indexOf(v)===i).join(',')}});
}
function linkEndpointLabel(l,side,d){const p=l[side+'Port']||'Port';if(d?.kind!=='switch')return p;return l[side+'Mode']==='trunk'?p+' · Trunk '+(l[side+'AllowedVlans']||'—'):p+' · Access VLAN '+(l[side+'Vlan']||d.vlanId||'1')}
function parseVlanSet(value){const parts=String(value||'').split(',').map(v=>v.trim()),values=parts.map(Number);return {values,valid:parts.length>0&&parts.every(v=>/^\d+$/.test(v))&&values.every(v=>Number.isInteger(v)&&v>=1&&v<=4094)&&new Set(values).size===values.length}}
function vlanColor(id){const value=Math.max(1,Number(id)||1),hue=Math.round((value*137.508)%360);return 'hsl('+hue+'deg,68%,42%)'}
function linkVlanIds(l,a,b){
 const ends=[['a',a],['b',b]].filter(([,d])=>d?.kind==='switch');
 if(!ends.length)return [];
 const access=ends.filter(([side])=>(l[side+'Mode']||'access')==='access');
 const ids=access.length?access.map(([side])=>Number(l[side+'Vlan']||'1')):ends.flatMap(([side])=>parseVlanSet(l[side+'AllowedVlans']).values);
 return [...new Set(ids.filter(v=>Number.isInteger(v)&&v>=1&&v<=4094))].sort((x,y)=>x-y);
}
function vlanLinkLines(l,a,b,x1,y1,x2,y2){
 const ids=linkVlanIds(l,a,b).slice(0,6);if(!ids.length)return '<line class="net-link" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
 const count=ids.length,dx=x2-x1,dy=y2-y1;return ids.map((v,i)=>{const t1=i/count,t2=(i+1)/count;return '<line class="net-link net-vlan-link" data-vlan="'+v+'" x1="'+(x1+dx*t1)+'" y1="'+(y1+dy*t1)+'" x2="'+(x1+dx*t2)+'" y2="'+(y1+dy*t2)+'" style="stroke:'+vlanColor(v)+'"><title>VLAN '+v+'</title></line>'}).join('');
}
function linkVlanEndpoint(l,side,d){
 if(d?.kind!=='switch')return null;const mode=l[side+'Mode']||'access';
 if(mode==='access'){const value=Number(l[side+'Vlan']);return {mode,values:[value],valid:Number.isInteger(value)&&value>=1&&value<=4094}}
 if(mode==='trunk'){const set=parseVlanSet(l[side+'AllowedVlans']);return {mode,values:set.values,valid:set.valid}}
 return {mode,values:[],valid:false};
}
function linkVlanCompatibility(l,a,b){
 const ea=linkVlanEndpoint(l,'a',a),eb=linkVlanEndpoint(l,'b',b),ends=[ea,eb].filter(Boolean);
 if(!ends.length)return {ok:true};
 if(ends.some(e=>!e.valid))return {ok:false,configError:true,reason:'Switch port VLAN ayarı geçersiz.'};
 if(!ea||!eb)return {ok:true};
 const common=ea.values.some(v=>eb.values.includes(v));
 if(ea.mode==='access'&&eb.mode==='access'&&ea.values[0]!==eb.values[0])return {ok:false,reason:a.name+' ile '+b.name+' arasındaki Access VLAN değerleri uyuşmuyor.'};
 if(!common)return {ok:false,reason:a.name+' ile '+b.name+' arasında ortak VLAN yok; Trunk izin listesini kontrol et.'};
 return {ok:true};
}
function vlanWarningSvg(x,y,reason){return '<g class="net-vlan-warning" role="img" aria-label="VLAN uyumsuzluğu: '+esc(reason)+'"><circle cx="'+x+'" cy="'+y+'" r="10"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle">!</text><title>VLAN uyumsuzluğu: '+esc(reason)+'</title></g>'}
function updateVlanLegend(){
 const legend=root.querySelector('#networkVlanLegend');if(!legend)return;const ids=[...new Set(links.flatMap(l=>{const a=devices.find(d=>d.id===l.a),b=devices.find(d=>d.id===l.b);return linkVlanIds(l,a,b)}))].sort((a,b)=>a-b);
 legend.innerHTML=ids.slice(0,6).map(v=>'<span><i style="background:'+vlanColor(v)+'"></i>VLAN '+v+'</span>').join('')+(ids.length>6?'<small>+'+(ids.length-6)+'</small>':'');
}
function linkLabelSvg(x,y,label){const width=Math.max(42,Math.min(112,label.length*5.8+12));return '<g class="net-link-label"><rect x="'+(x-width/2)+'" y="'+(y-9)+'" width="'+width+'" height="17" rx="4"/><text x="'+x+'" y="'+(y+3)+'" text-anchor="middle">'+esc(label)+'</text></g>'}
function renderCableProperties(index){
 const l=links[index];if(!l){props.innerHTML='<div class="network-empty"><b>Kablo bulunamadı</b></div>';return}
 const a=devices.find(d=>d.id===l.a),b=devices.find(d=>d.id===l.b);if(!a||!b)return;
 const portField=(side,d)=>{const key=side+'Port',opts=portChoices(d),current=l[key]||opts[0];if(!opts.includes(current))opts.unshift(current);return '<label>'+esc(d.name)+' · Port<select data-link-field="'+key+'">'+opts.map(p=>'<option value="'+esc(p)+'" '+(p===current?'selected':'')+'>'+esc(p)+'</option>').join('')+'</select></label>'};
 const vlanField=(side,d)=>{if(d.kind!=='switch')return '';const mode=l[side+'Mode']||'access';return '<label>'+esc(d.name)+' · Port VLAN modu<select data-link-field="'+side+'Mode"><option value="access" '+(mode==='access'?'selected':'')+'>Access · tek VLAN</option><option value="trunk" '+(mode==='trunk'?'selected':'')+'>Trunk · çoklu VLAN</option></select></label><label class="net-link-access-field" '+(mode==='access'?'':'hidden')+'>'+esc(d.name)+' · VLAN ID<input type="number" min="1" max="4094" step="1" data-link-field="'+side+'Vlan" value="'+esc(l[side+'Vlan']||d.vlanId||'10')+'"></label><label class="net-link-trunk-field" '+(mode==='trunk'?'':'hidden')+'>'+esc(d.name)+' · İzin verilen VLAN ID’leri<input type="text" data-link-field="'+side+'AllowedVlans" value="'+esc(l[side+'AllowedVlans']||'1,10')+'" placeholder="1,10,20"></label><label class="net-link-trunk-field" '+(mode==='trunk'?'':'hidden')+'>'+esc(d.name)+' · Native VLAN (etiketsiz)<input type="number" min="1" max="4094" data-link-field="'+side+'NativeVlan" value="'+esc(l[side+'NativeVlan']||'1')+'"></label>'};
 props.innerHTML='<div class="net-props-head"><div><small>AĞ BAĞLANTISI · '+Layout.label(l,selectedLink)+'</small><b>'+esc(a.name)+' ↔ '+esc(b.name)+'</b></div><button type="button" data-net-close aria-label="Bağlantı panelini kapat">×</button></div><p class="net-link-help">Kablo uçlarındaki portları seç. Switch portunda Access VLAN’ı veya Trunk izin listesini ayarla.</p>'+portField('a',a)+vlanField('a',a)+portField('b',b)+vlanField('b',b)+'<p class="net-link-help">Port adları ve VLAN modu çizimde bağlantının yanında görünür.</p>';
 props.querySelectorAll('[data-link-field]').forEach(el=>el.addEventListener('change',()=>{const before=historySnapshot();l[el.dataset.linkField]=el.value;pushUndo(before);render()}));
 page.classList.remove('dialog-open','device-dialog-switch','device-dialog-router','device-dialog-server','device-dialog-pc');
}
function maskFromPrefix(prefix){if(prefix>=32)return 4294967295;return (4294967295<<(32-prefix))>>>0}
function ipText(value){const n=value>>>0;return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join('.')}
function prefixFromMask(value){if(!validIp(value))return null;const inverse=(~ipNumber(value))>>>0;if((inverse&(inverse+1))!==0)return null;const prefix=32-Math.log2(inverse+1);return prefix>=1?prefix:null}
function toggleIpPlanner(){
 const panel=root.querySelector('#networkIpPlanner'),button=root.querySelector('[data-network-ip-planner]');if(!panel||!button)return;
 const opening=panel.hidden;panel.hidden=!opening;button.setAttribute('aria-expanded',String(opening));
 if(opening){const d=devices.find(x=>x.id===selected),prefix=d?prefixFromMask(d.mask):null;root.querySelector('[data-network-plan-cidr]').value=d&&validIp(d.ip)&&prefix!==null?ipText((ipNumber(d.ip)&ipNumber(d.mask))>>>0)+'/'+prefix:'192.168.1.0/24';calculateIpPlan()}
}
function calculateIpPlan(){
 const input=root.querySelector('[data-network-plan-cidr]'),output=root.querySelector('#networkPlanOutput'),assign=root.querySelector('[data-network-plan-assign]'),parts=(input?.value||'').trim().split('/'),prefix=Number(parts[1]);
 plannerCandidates=[];plannerPrefix=prefix;
 if(parts.length!==2||!validIp(parts[0])||!/^\d{1,2}$/.test(parts[1])||!Number.isInteger(prefix)||prefix<1||prefix>32){output.innerHTML='<p class="network-plan-error">CIDR biçimi geçersiz. Örnek: 192.168.1.0/24</p>';if(assign)assign.disabled=true;return}
 const mask=maskFromPrefix(prefix),network=(ipNumber(parts[0])&mask)>>>0,hostBits=(~mask)>>>0,broadcast=(network|hostBits)>>>0,first=prefix<=30?network+1:network,last=prefix<=30?broadcast-1:broadcast;
 const reserved=new Set(),dhcpRanges=[];
 devices.forEach(d=>{if(d.kind!=='patch'&&!(d.kind==='pc'&&d.ipMode!=='static')&&validIp(d.ip))reserved.add(ipNumber(d.ip));if(validIp(d.gateway))reserved.add(ipNumber(d.gateway));if(d.kind==='router'&&d.dhcpMode==='on'&&validIp(d.dhcpStart)&&validIp(d.dhcpEnd))dhcpRanges.push([ipNumber(d.dhcpStart),ipNumber(d.dhcpEnd)])});
 for(let address=first;address<=last&&plannerCandidates.length<5&&address<first+10000;address++){if(reserved.has(address)||dhcpRanges.some(([a,b])=>address>=a&&address<=b))continue;plannerCandidates.push(ipText(address))}
 const usable=prefix<=30?Math.max(0,Math.pow(2,32-prefix)-2):prefix===31?2:1;
 const suggestion=plannerCandidates[0]||'Kullanılabilir boş adres bulunamadı';
 output.innerHTML='<div class="network-plan-summary"><strong>'+ipText(network)+'/'+prefix+'</strong><span>Ağ: '+ipText(network)+'</span><span>Maske: '+ipText(mask)+'</span><span>Kullanılabilir: '+ipText(first)+' – '+ipText(last)+' · '+usable.toLocaleString('tr-TR')+' adres</span><span>Broadcast: '+ipText(broadcast)+'</span><span>İlk boş IP: <b>'+suggestion+'</b></span></div>';
 const d=devices.find(x=>x.id===selected);if(assign)assign.disabled=!d||d.kind==='patch'||!plannerCandidates.length;
}
function assignPlannedIp(){
 const d=devices.find(x=>x.id===selected);if(!d||d.kind==='patch'){status.textContent='IP atamak için IP adresi olan bir cihaz seç.';return}
 calculateIpPlan();const address=plannerCandidates[0];if(!address)return;
 const input=root.querySelector('[data-network-plan-cidr]'),prefix=Number(input.value.split('/')[1]),mask=ipText(maskFromPrefix(prefix)),before=historySnapshot();
 d.ip=address;d.mask=mask;if(d.kind==='pc')d.ipMode='static';if(d.kind==='switch')d.managementMode='static';
 const router=devices.find(x=>x.id!==d.id&&x.kind==='router'&&validIp(x.ip)&&validMask(x.mask)&&sameSubnet(address,x.ip,mask));
 if(router)d.gateway=router.ip;else if(d.gateway&&validIp(d.gateway)&&!sameSubnet(d.gateway,address,mask))d.gateway='';
 pushUndo(before);render();calculateIpPlan();status.textContent=d.name+' için '+address+' IP adresi atandı. Kaydetmeyi unutma.';
}
function render(){
 const rect=canvas.getBoundingClientRect(),w=Math.max(720,rect.width||900),h=Math.max(450,rect.height||520),vw=w/zoom,vh=h/zoom;canvas.setAttribute('viewBox',(((w-vw)/2)-panX)+' '+(((h-vh)/2)-panY)+' '+vw+' '+vh);const zoomLabel=root.querySelector('#networkZoom');if(zoomLabel)zoomLabel.textContent=Math.round(zoom*100)+'%';
 const byId=new Map(devices.map(d=>[d.id,d]));normalizeLinkMetadata();
 const lines=links.map((l,i)=>{
 const a=byId.get(l.a),b=byId.get(l.b);if(!a||!b)return '';
 const route=netRoute(l,a,b),first=route[0],last=route.at(-1),compat=linkVlanCompatibility(l,a,b);
 const strokes=route.slice(1).map((q,j)=>vlanLinkLines(l,a,b,route[j].x,route[j].y,q.x,q.y)).join('');
 return '<g class="net-link-group '+(i===selectedLink?'selected ':'')+(compat.ok?'':'vlan-conflict')+'" data-link-index="'+i+'"><path class="net-link-hit" d="'+netPath(route)+'"/>'+strokes+'<circle class="net-link-dot" cx="'+first.x+'" cy="'+first.y+'" r="3"/><circle class="net-link-dot" cx="'+last.x+'" cy="'+last.y+'" r="3"/></g>';
 }).join('');
 const labels=links.map((l,i)=>{
 const a=byId.get(l.a),b=byId.get(l.b);if(!a||!b)return '';
 const q=netLabelPoint(netRoute(l,a,b)),mx=q.x,my=q.y,offset=(i%2)*8,compat=linkVlanCompatibility(l,a,b),gap=compat.ok?10:23;
 return '<g class="net-wire-number" pointer-events="none">'+linkLabelSvg(mx,my-gap-offset-19,Layout.label(l,i))+'</g>'+linkLabelSvg(mx,my-gap-offset,linkEndpointLabel(l,'a',a))+linkLabelSvg(mx,my+gap+offset,linkEndpointLabel(l,'b',b))+(compat.ok?'':vlanWarningSvg(mx,my,compat.reason));
 }).join('');
 const nodes=devices.map(d=>{const k=kinds[d.kind],sx=(k[4]%3)*(1024/3),sy=Math.floor(k[4]/3)*256;return '<g class="net-node '+(d.id===selected?'selected':'')+(connecting?' connect-ready':'')+'" data-node="'+d.id+'" transform="translate('+d.x+' '+d.y+')"><rect class="net-device" width="124" height="104" rx="7" fill="'+k[2]+'"/><svg class="net-product-image" x="11.333333" y="2" width="101.333334" height="76" viewBox="'+sx+' '+sy+' 341.333 256" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="assets/network-devices-atlas.png?rev=20261220-network-device-cgi1" x="0" y="0" width="1024" height="1024"/></svg><text class="net-device-name" x="62" y="89" text-anchor="middle">'+esc(d.name)+'</text><text class="net-device-ip" x="62" y="100" text-anchor="middle">'+esc(d.ip||'IP yok · pasif ekipman')+'</text></g>'}).join('');
 canvas.innerHTML='<g class="net-links">'+lines+'</g><g class="net-nodes">'+nodes+'</g><g class="net-labels">'+labels+'</g>';updateVlanLegend();
 canvas.querySelectorAll('.net-link-group').forEach(g=>g.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();selectedLink=Number(g.dataset.linkIndex);selected=null;render();openLinkContextMenu(selectedLink,e.clientX,e.clientY)}));
 canvas.querySelectorAll('.net-node').forEach(g=>{g.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();const d=devices.find(x=>x.id===g.dataset.node);if(!d)return;selected=d.id;selectedLink=-1;dialogOpen=false;render();openContextMenu(d,e.clientX,e.clientY)});g.addEventListener('pointerdown',e=>{if(e.button!==0||connecting)return;const d=devices.find(x=>x.id===g.dataset.node);if(!d)return;selected=d.id;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse());drag={id:d.id,dx:pt.x-d.x,dy:pt.y-d.y,startX:e.clientX,startY:e.clientY,moved:false,before:historySnapshot()};try{canvas.setPointerCapture(e.pointerId)}catch{}e.preventDefault()});});
 if(selected&&byId.has(selected))renderProperties(byId.get(selected));else if(selectedLink>=0&&selectedLink<links.length)renderCableProperties(selectedLink);else{props.innerHTML='<div class="network-empty"><b>Cihaz / bağlantı özellikleri</b><p>Ayarları görmek için cihazı veya kablo bağlantısını seç.</p></div>';page.classList.remove('dialog-open','device-dialog-switch','device-dialog-router','device-dialog-server','device-dialog-pc')}
}
function renderProperties(d){
 const escAttr=esc;
 const commonStart='<div class="net-props-head"><div><small>NETWORK CİHAZI · BİLGİSAYAR</small><b>'+esc(d.name)+'</b></div><div class="net-props-actions"><button type="button" class="net-delete" data-net-delete>Cihazı sil</button><button type="button" data-net-close aria-label="Ayar penceresini kapat">×</button></div></div><div class="net-dialog-tabs"><span class="active">Genel</span><span>Alternatif yapılandırma</span></div><label>Cihaz adı<input data-field="name" value="'+esc(d.name)+'"></label><label>Görev / açıklama<input data-field="role" value="'+esc(d.role)+'"></label>';
 const input=(label,key,value,placeholder='')=>'<label>'+label+'<input data-field="'+key+'" inputmode="decimal" value="'+escAttr(value||'')+'" placeholder="'+placeholder+'"></label>';
 const select=(label,key,value,options)=>'<label>'+label+'<select data-field="'+key+'">'+options.map(([v,t])=>'<option value="'+v+'" '+(String(value)===String(v)?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
 const nav=(tabs,active)=>'<nav class="device-config-nav">'+tabs.map(([key,label])=>'<button type="button" data-device-tab="'+key+'" class="'+(key===active?'active':'')+'">'+label+'</button>').join('')+'</nav>';
 const pane=(title,desc,content)=>'<section class="device-config-pane"><header><small>YAPILANDIRMA</small><h3>'+title+'</h3><p>'+desc+'</p></header>'+content+'</section>';
 let body='',shell='';
 if(d.kind==='pc'){
  body='<div class="net-dialog-section">Internet Protocol Version 4 (TCP/IPv4) · Genel</div><label>IP adresi atama<select data-field="ipMode"><option value="dhcp" '+(d.ipMode!=='static'?'selected':'')+'>Otomatik olarak bir IP adresi al (DHCP)</option><option value="static" '+(d.ipMode==='static'?'selected':'')+'>Aşağıdaki IP adresini kullan</option></select></label>'+input('IP adresi','ip',d.ip,'192.168.1.10')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+'<div class="net-dialog-section">DNS sunucusu</div><label>DNS atama<select data-field="dnsMode"><option value="dhcp" '+(d.dnsMode!=='static'?'selected':'')+'>DNS sunucusu adresini otomatik al</option><option value="static" '+(d.dnsMode==='static'?'selected':'')+'>Aşağıdaki DNS sunucu adreslerini kullan</option></select></label>'+input('Tercih edilen DNS','dns1',d.dns1,'8.8.8.8')+input('Diğer DNS','dns2',d.dns2,'1.1.1.1')+'<label class="net-check-row"><input type="checkbox" data-field="validateOnExit" '+(d.validateOnExit?'checked':'')+'> Çıkarken ayarları doğrula</label>';
  shell=commonStart+body+'<div class="net-dialog-actions"><button type="button" data-net-close>Kapat</button><button type="button" class="apply" data-net-close>Uygula</button></div>';
 }else if(d.kind==='switch'){
  const tabs=[['overview','Genel bakış'],['ports','Port ayarları'],['vlan','VLAN'],['management','Yönetim IP’si']],tab=d.settingsTab||'overview';
  let content='';
  if(tab==='overview')content='<div class="device-info-grid"><label>Cihaz adı<input data-field="name" value="'+esc(d.name)+'"></label><label>Model<input data-field="model" value="'+esc(d.model||'Generic Smart Switch')+'"></label><label>Toplam port<input data-field="ports" type="number" min="4" max="48" value="'+esc(d.ports)+'"></label><label>Çalışma modu<select data-field="switchMode"><option value="managed" '+(d.switchMode!=='unmanaged'?'selected':'')+'>Yönetilebilir</option><option value="unmanaged" '+(d.switchMode==='unmanaged'?'selected':'')+'>Yönetilemez</option></select></label></div><div class="device-callout">Yönetim durumu <b>Çalışma alanında</b><span>Bu panel genel switch yönetim ekranını temsil eder.</span></div>';
  if(tab==='ports')content='<div class="device-info-grid">'+input('Port sayısı','ports',d.ports,'8')+select('Bağlantı hızı','portSpeed',d.portSpeed||'auto',[['auto','Otomatik anlaşma'],['1000','1000 Mbps'],['100','100 Mbps'],['10','10 Mbps']])+select('Duplex','duplex',d.duplex||'auto',[['auto','Otomatik'],['full','Full duplex'],['half','Half duplex']])+select('Akış kontrolü','flowControl',d.flowControl||'on',[['on','Açık'],['off','Kapalı']])+'</div><p class="device-hint">Port ayarları switch’in fiziksel Ethernet portlarına uygulanır.</p>';
  if(tab==='vlan')content='<div class="device-info-grid">'+input('Yönetim VLAN ID','managementVlan',d.managementVlan||'1','1')+input('VLAN ID','vlanId',d.vlanId||'10','10')+input('VLAN adı','vlanName',d.vlanName||'Ofis','Ofis')+select('Port VLAN modu','vlanMode',d.vlanMode||'access',[['access','Access · tek VLAN'],['trunk','Trunk · birden fazla VLAN']])+'</div><div class="device-callout">Varsayılan VLAN <b>1</b><span>Yönetim VLAN’ı, switch’in yönetim arayüzüne erişmek için kullanılır.</span></div>';
  if(tab==='management')content='<div class="device-info-grid">'+select('IPv4 yapılandırma yöntemi','managementMode',d.managementMode||'static',[['dhcp','DHCP ile otomatik'],['static','Elle / statik']])+input('Yönetim IP adresi','ip',d.ip,'192.168.1.2')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+'</div>';
  shell='<div class="device-console switch-console"><header class="device-console-head"><div><small>SWITCH · WEB YÖNETİMİ</small><h2>'+esc(d.name)+'</h2></div><div class="net-props-actions"><button type="button" class="net-delete" data-net-delete>Cihazı sil</button><button type="button" data-net-close aria-label="Kapat">×</button></div></header>'+nav(tabs,tab)+pane(tabs.find(x=>x[0]===tab)[1],'Switch yönetim ve anahtarlama ayarları.',content)+'<footer class="device-console-footer"><span>Generic switch yapılandırması</span><button type="button" data-net-close>Uygula</button></footer></div>';
 }else if(d.kind==='router'){
  const tabs=[['overview','Durum'],['internet','İnternet / WAN'],['lan','Yerel ağ / LAN'],['vlans','VLAN yönlendirme'],['dhcp','DHCP sunucusu'],['dns','DNS']],tab=d.settingsTab||'overview';
  let content='';
  if(tab==='overview')content='<div class="router-status-cards"><div><small>İNTERNET</small><b>'+(d.wanMode==='static'?'Statik IPv4':'Otomatik IP')+'</b></div><div><small>YEREL AĞ</small><b>'+esc(d.ip)+'</b></div><div><small>DHCP</small><b>'+(d.dhcpMode==='on'?'Açık':'Kapalı')+'</b></div></div><div class="device-info-grid">'+input('Router adı','name',d.name,'Router-1')+select('Çalışma modu','routerMode',d.routerMode||'router',[['router','Router'],['ap','Erişim noktası (AP)']])+'</div>';
  if(tab==='internet')content=select('WAN bağlantı türü','wanMode',d.wanMode||'dhcp',[['dhcp','Dinamik IP (DHCP)'],['static','Statik IP'],['pppoe','PPPoE']])+input('WAN IP adresi','wanIp',d.wanIp,'10.0.0.2')+input('WAN alt ağ maskesi','wanMask',d.wanMask||'255.255.255.0','255.255.255.0')+input('Varsayılan ağ geçidi','wanGateway',d.wanGateway,'10.0.0.1');
  if(tab==='lan')content='<div class="device-info-grid">'+input('LAN IP adresi','ip',d.ip,'192.168.1.1')+input('LAN alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('LAN adı','lanName',d.lanName||'Yerel Ağ','Yerel Ağ')+'</div><p class="device-hint">LAN adresi aynı zamanda yerel ağdaki varsayılan ağ geçididir.</p>';
  if(tab==='vlans')content='<p class="device-hint">Router LAN portunu switch trunk portuna bağla. Her satıra VLAN ID, ağ geçidi IP, maske ve fiziksel LAN portunu yaz. Her VLAN için ayrı IP alt ağı kullan. Satırlardaki arayüzler etiketlidir. Etiketsiz native VLAN için router’ın LAN IP’sini kullanabilir veya trunk native VLAN’ını kullanılmayan bir VLAN’a ayarlayabilirsin.</p><label>802.1Q VLAN arayüzleri<textarea data-field="vlanInterfaces" rows="5" placeholder="10,192.168.10.1,255.255.255.0,LAN1&#10;20,192.168.20.1,255.255.255.0,LAN1">'+esc(d.vlanInterfaces||'')+'</textarea></label><p class="device-hint">Uç cihazlarda kendi VLAN arayüzünün IP adresini varsayılan ağ geçidi yap. Trunk izin listesine ilgili VLAN’ları ekle.</p>';
  if(tab==='dhcp')content=select('DHCP sunucusu','dhcpMode',d.dhcpMode||'off',[['on','Etkin'],['off','Devre dışı']])+'<div class="device-info-grid">'+input('Adres havuzu başlangıcı','dhcpStart',d.dhcpStart||'192.168.1.100','192.168.1.100')+input('Adres havuzu bitişi','dhcpEnd',d.dhcpEnd||'192.168.1.200','192.168.1.200')+input('Kiralama süresi (dakika)','leaseMinutes',d.leaseMinutes||'1440','1440')+'</div>';
  if(tab==='dns')content=select('DNS kaynağı','dnsMode',d.dnsMode||'auto',[['auto','İnternet sağlayıcısından otomatik'],['manual','Elle belirle']])+input('Birincil DNS','dns1',d.dns1||'8.8.8.8','8.8.8.8')+input('İkincil DNS','dns2',d.dns2||'1.1.1.1','1.1.1.1');
  shell='<div class="device-console router-console"><header class="device-console-head"><div><small>ROUTER · AĞ YÖNETİMİ</small><h2>'+esc(d.name)+'</h2></div><div class="net-props-actions"><button type="button" class="net-delete" data-net-delete>Cihazı sil</button><button type="button" data-net-close aria-label="Kapat">×</button></div></header>'+nav(tabs,tab)+pane(tabs.find(x=>x[0]===tab)[1],'İnternet bağlantısı ve yerel ağ ayarları.',content)+'<footer class="device-console-footer"><span>Router yapılandırması</span><button type="button" data-net-close>Kaydet</button></footer></div>';
 }else if(d.kind==='server'){
  const tabs=[['overview','Genel bakış'],['network','Ağ kartı'],['dhcp','DHCP hizmeti'],['dns','DNS hizmeti'],['services','Sunucu rolleri']],tab=d.settingsTab||'overview';
  let content='';
  if(tab==='overview')content='<div class="device-info-grid">'+input('Sunucu adı','name',d.name,'SRV-1')+input('Sunucu rolü','role',d.role,'Dosya / Uygulama')+select('Durum','serverStatus',d.serverStatus||'on',[['on','Çalışıyor'],['off','Kapalı']])+'</div><div class="device-callout">Ağ hizmetleri <b>'+esc(d.services||'DHCP · DNS')+'</b><span>Hizmetleri ilgili sekmelerden yapılandır.</span></div>';
  if(tab==='network')content='<div class="device-info-grid">'+select('IP atama','ipMode',d.ipMode||'static',[['static','Statik IP'],['dhcp','DHCP']])+input('IP adresi','ip',d.ip,'192.168.1.5')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+'</div>';
  if(tab==='dhcp')content=select('DHCP hizmeti','dhcpMode',d.dhcpMode||'off',[['on','Etkin'],['off','Devre dışı']])+'<div class="device-info-grid">'+input('Havuz başlangıcı','dhcpStart',d.dhcpStart||'192.168.1.100','192.168.1.100')+input('Havuz bitişi','dhcpEnd',d.dhcpEnd||'192.168.1.200','192.168.1.200')+'</div>';
  if(tab==='dns')content=select('DNS hizmeti','dnsService',d.dnsService||'cache',[['cache','Önbellek / yönlendirici'],['authoritative','Yetkili DNS'],['forwarder','Yönlendirici']])+input('Birincil DNS','dns1',d.dns1||'8.8.8.8','8.8.8.8')+input('İkincil DNS','dns2',d.dns2||'1.1.1.1','1.1.1.1');
  if(tab==='services')content='<label class="net-check-row"><input type="checkbox" data-field="dhcpEnabled" '+(d.dhcpEnabled?'checked':'')+'> DHCP hizmetini çalıştır</label><label class="net-check-row"><input type="checkbox" data-field="dnsEnabled" '+(d.dnsEnabled?'checked':'')+'> DNS hizmetini çalıştır</label><label class="net-check-row"><input type="checkbox" data-field="fileEnabled" '+(d.fileEnabled?'checked':'')+'> Dosya paylaşım rolünü çalıştır</label>';
  shell='<div class="device-console server-console"><header class="device-console-head"><div><small>SUNUCU · HİZMET YÖNETİMİ</small><h2>'+esc(d.name)+'</h2></div><div class="net-props-actions"><button type="button" class="net-delete" data-net-delete>Cihazı sil</button><button type="button" data-net-close aria-label="Kapat">×</button></div></header>'+nav(tabs,tab)+pane(tabs.find(x=>x[0]===tab)[1],'Sunucu ağ kartı ve servis yapılandırması.',content)+'<footer class="device-console-footer"><span>Sunucu yapılandırması</span><button type="button" data-net-close>Uygula</button></footer></div>';

 }else{
  const profiles={
   ap:{tabs:[['overview','Durum'],['wireless','Kablosuz'],['network','Yönetim IP']],description:'Wi‑Fi istemcilerini kablolu yerel ağa köprüler.'},
   firewall:{tabs:[['overview','Durum'],['interfaces','Arayüzler'],['security','Güvenlik']],description:'Ağ bölgeleri arasındaki erişimi kurallarla denetler.'},
   modem:{tabs:[['overview','Durum'],['internet','İnternet'],['management','Yönetim']],description:'İnternet servis sağlayıcı hattını Ethernet ağına taşır.'},
   nas:{tabs:[['overview','Durum'],['network','Ağ'],['shares','Paylaşımlar']],description:'Ağ üzerinden dosya ve yedekleme alanı sunar.'},
   printer:{tabs:[['overview','Durum'],['network','Ağ'],['printing','Yazdırma']],description:'Yazdırma hizmetini yerel ağdaki istemcilere açar.'},
   phone:{tabs:[['overview','Durum'],['network','Ağ'],['voice','VoIP']],description:'IP üzerinden ses bağlantısı kurar.'},
   patch:{tabs:[['overview','Bilgi'],['ports','Portlar']],description:'Saha kablolarını rack içinde pasif olarak sonlandırır; IP ayarı yoktur.'},
   camera:{tabs:[['overview','Durum'],['network','Ağ'],['video','Görüntü']],description:'Ağ üzerinden video akışını kayıt cihazına iletir.'}
  };
  const profile=profiles[d.kind]||profiles.ap,tab=d.settingsTab||profile.tabs[0][0];let content='';
  if(tab==='overview')content='<div class="device-callout">'+esc(profile.description)+'<span>Model: '+esc(d.model||kinds[d.kind][0])+'</span></div>'+input('Cihaz adı','name',d.name,kinds[d.kind][1]+'-1')+select('Durum','serverStatus',d.serverStatus||'on',[['on','Çalışıyor'],['off','Kapalı']]);
  if(tab==='wireless')content='<div class="device-info-grid">'+input('SSID','ssid',d.ssid||'Ofis-WiFi','Ofis-WiFi')+select('Güvenlik','wifiSecurity',d.wifiSecurity||'WPA2/WPA3',[['WPA2/WPA3','WPA2/WPA3'],['WPA3','WPA3'],['open','Açık (önerilmez)']])+select('Kanal','channel',d.channel||'Auto',[['Auto','Otomatik'],['1','1'],['6','6'],['11','11'],['36','36'],['44','44']])+select('Bant','band',d.band||'2.4 + 5 GHz',[['2.4 + 5 GHz','2,4 + 5 GHz'],['2.4 GHz','2,4 GHz'],['5 GHz','5 GHz']])+'</div>';
  if(tab==='interfaces')content='<div class="device-info-grid">'+input('WAN IP','wanIp',d.wanIp,'10.0.0.2')+input('WAN ağ geçidi','wanGateway',d.wanGateway,'10.0.0.1')+input('LAN IP','ip',d.ip,'192.168.1.254')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+'</div>';
  if(tab==='security')content=select('Varsayılan politika','defaultPolicy',d.defaultPolicy||'Engelle',[['Engelle','Engelle'],['İzin ver','İzin ver']])+'<label class="net-check-row"><input type="checkbox" data-field="natEnabled" '+(d.natEnabled?'checked':'')+'> NAT etkin</label>'+input('Kural özeti','note',d.note,'Örn. LAN → WAN HTTPS izin ver');
  if(tab==='internet')content=select('Bağlantı türü','wanMode',d.wanMode||'dhcp',[['dhcp','Dinamik IP (DHCP)'],['static','Statik IP'],['bridge','Bridge']])+input('WAN IP','wanIp',d.wanIp,'Servis sağlayıcıdan alınır')+input('WAN ağ geçidi','wanGateway',d.wanGateway,'10.0.0.1');
  if(tab==='management')content='<div class="device-info-grid">'+input('Yönetim IP adresi','ip',d.ip,'192.168.1.2')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+'</div>';
  if(tab==='network')content='<div class="device-info-grid">'+input('IP adresi','ip',d.ip,d.kind==='camera'?'192.168.1.70':'192.168.1.40')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+'</div>';
  if(tab==='shares')content=select('Depolama düzeni','storageMode',d.storageMode||'RAID 1',[['RAID 1','RAID 1 · yansılama'],['RAID 5','RAID 5 · dağıtık eşlik'],['JBOD','JBOD']])+input('Paylaşım adı','shares',d.shares||'Paylaşılan','Paylaşılan');
  if(tab==='printing')content=select('Baskı protokolü','printProtocol',d.printProtocol||'IPP',[['IPP','IPP'],['RAW 9100','RAW 9100'],['LPR','LPR']])+input('Yazıcı kuyruğu','role',d.role||'Yazıcı','Yazıcı');
  if(tab==='voice')content='<div class="device-info-grid">'+input('Dahili numara','extension',d.extension||'201','201')+input('SIP sunucusu','sipServer',d.sipServer||'192.168.1.5','192.168.1.5')+input('Ses VLAN ID','voiceVlan',d.voiceVlan||'20','20')+'</div>';
  if(tab==='ports')content='<div class="device-info-grid">'+input('Port sayısı','panelPorts',d.panelPorts||'24','24')+input('Rack yüksekliği','rackUnits',d.rackUnits||'1U','1U')+input('Etiket / sıra','note',d.note||'A-01…A-24','A-01…A-24')+'</div><div class="device-callout">Patch panel pasif bağlantı elemanıdır. Elektriksel paket anahtarlama yapmaz ve IP adresi almaz.</div>';
  if(tab==='video')content='<div class="device-info-grid">'+select('Video profili','cameraStream',d.cameraStream||'1080p',[['1080p','1080p · 25 fps'],['4MP','4 MP'],['4K','4K']])+input('NVR adresi','nvr',d.nvr||'192.168.1.5','192.168.1.5')+select('PoE besleme','poe',d.poe||'Etkin',[['Etkin','Etkin'],['Kapalı','Kapalı']])+'</div>';
  shell='<div class="device-console hardware-console '+esc(d.kind)+'-console"><header class="device-console-head"><div><small>'+esc(kinds[d.kind][0].toLocaleUpperCase('tr'))+' · AĞ YÖNETİMİ</small><h2>'+esc(d.name)+'</h2></div><div class="net-props-actions"><button type="button" class="net-delete" data-net-delete>Sil</button><button type="button" data-net-close aria-label="Kapat">×</button></div></header>'+nav(profile.tabs,tab)+pane(profile.tabs.find(x=>x[0]===tab)[1],profile.description,content)+'<footer class="device-console-footer"><span>'+esc(d.model||kinds[d.kind][0])+'</span><button type="button" data-net-close>Uygula</button></footer></div>';
 }
 if(d.kind==='pc')props.innerHTML=commonStart+shell;else props.innerHTML=shell;
 props.querySelectorAll('[data-field]').forEach(el=>{el.addEventListener('focus',()=>{propertyBefore=historySnapshot()});const update=()=>{d[el.dataset.field]=el.type==='checkbox'?el.checked:el.value;if(el.dataset.field==='name'||el.dataset.field==='ip')renderNodesOnly();if(el.dataset.field==='ipMode'||el.dataset.field==='dnsMode')syncAutoFields()};el.addEventListener('input',update);el.addEventListener('change',()=>{update();pushUndo(propertyBefore)})});
 function syncAutoFields(){const ipAuto=d.kind==='pc'&&d.ipMode!=='static',dnsAuto=d.kind==='pc'&&d.dnsMode!=='static';props.querySelectorAll('[data-field="ip"],[data-field="mask"],[data-field="gateway"]').forEach(el=>{if(d.kind==='pc')el.disabled=ipAuto});props.querySelectorAll('[data-field="dns1"],[data-field="dns2"]').forEach(el=>{if(d.kind==='pc')el.disabled=dnsAuto})}
 syncAutoFields();
 props.querySelectorAll('[data-device-tab]').forEach(button=>button.onclick=e=>{e.stopPropagation();d.settingsTab=button.dataset.deviceTab;renderProperties(d)});
 props.querySelectorAll('[data-net-delete]').forEach(button=>button.onclick=()=>deleteDevice(d.id));
 props.querySelectorAll('[data-net-close]').forEach(button=>button.onclick=()=>{dialogOpen=false;selected=null;render()});
 page.classList.remove('device-dialog-switch','device-dialog-router','device-dialog-server','device-dialog-pc');page.classList.toggle('dialog-open',dialogOpen);if(dialogOpen)page.classList.add('device-dialog-'+d.kind);
}
function renderNodesOnly(){const d=devices.find(x=>x.id===selected);if(!d)return;const g=canvas.querySelector('[data-node="'+d.id+'"]');if(g){g.querySelector('.net-device-name').textContent=d.name;g.querySelector('.net-device-ip').textContent=d.ip||'IP yok · pasif ekipman'}}
root.querySelectorAll('[data-network-add]').forEach(button=>button.addEventListener('dragstart',e=>{e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/plain',button.dataset.networkAdd)}));
root.querySelector('[data-network-search]')?.addEventListener('input',e=>{const query=e.target.value.trim().toLocaleLowerCase('tr');root.querySelectorAll('[data-network-add]').forEach(button=>{button.hidden=!button.textContent.toLocaleLowerCase('tr').includes(query)})});
canvas.addEventListener('wheel',e=>{if(page.hidden)return;e.preventDefault();const next=Math.max(.4,Math.min(2.5,Math.round((zoom+(e.deltaY<0?.1:-.1))*10)/10));if(next===zoom)return;zoom=next;render()},{passive:false});
canvas.addEventListener('dragover',e=>e.preventDefault());
canvas.addEventListener('drop',e=>{e.preventDefault();const kind=e.dataTransfer.getData('text/plain');if(!kinds[kind])return;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse());dialogOpen=false;const d=add(kind,Math.max(4,pt.x-62),Math.max(4,pt.y-52));if(d)status.textContent=kinds[kind][0]+' çalışma alanına eklendi.'});
canvas.addEventListener('pointerdown',e=>{if((e.button!==0&&e.button!==1&&e.button!==2)||e.target.closest?.('.net-node,.net-link-group'))return;panDrag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,originX:panX,originY:panY,moved:false};canvas.classList.add('panning');try{canvas.setPointerCapture(e.pointerId)}catch{}e.preventDefault()});
canvas.addEventListener('contextmenu',e=>{if(e.target.closest?.('.net-node,.net-link-group'))return;e.preventDefault()});
canvas.addEventListener('pointerdown',e=>{
 const group=e.target.closest?.('.net-link-group');if(!group||e.button!==0||connecting)return;
 const index=Number(group.dataset.linkIndex),l=links[index],a=devices.find(d=>d.id===l?.a),b=devices.find(d=>d.id===l?.b);if(!a||!b)return;
 const route=netRoute(l,a,b),q=netPointer(e),hit=Layout.nearest(route,q);if(!hit)return;
 // A straight cable is split into thirds so its middle can be moved independently.
 const segment=(route.length===4&&Math.abs(route[0].x-route[3].x)<1||route.length===4&&Math.abs(route[0].y-route[3].y)<1)?1:hit.segment;
 wireDrag={pointerId:e.pointerId,index,route,segment,start:q,startX:e.clientX,startY:e.clientY,before:historySnapshot(),moved:false};
 selected=null;selectedLink=index;dialogOpen=false;try{canvas.setPointerCapture(e.pointerId)}catch{}e.preventDefault();render();
});
canvas.addEventListener('pointermove',e=>{
 if(wireDrag&&e.pointerId===wireDrag.pointerId){
  const g=wireDrag;if(!g.moved&&Math.hypot(e.clientX-g.startX,e.clientY-g.startY)<4)return;
  const q=netPointer(e),a=g.route[g.segment],b=g.route[g.segment+1],vertical=Math.abs(a.x-b.x)<1;
  const target={x:Math.round((a.x+q.x-g.start.x)/5)*5,y:Math.round((a.y+q.y-g.start.y)/5)*5};
  const ma=vertical?{x:target.x,y:a.y}:{x:a.x,y:target.y},mb=vertical?{x:target.x,y:b.y}:{x:b.x,y:target.y};
  if(devices.some(d=>d.id!==links[g.index].a&&d.id!==links[g.index].b&&Layout.intersects(ma,mb,{l:d.x-3,r:d.x+127,t:d.y-3,b:d.y+107})))return;
  const full=Layout.shift(g.route,g.segment,target);if(!full)return;
  const l=links[g.index];l.routePoints=full.slice(1,-1);l.routeStart=full[0];l.routeEnd=full.at(-1);delete l.routeFollowSide;g.moved=true;canvas.classList.add('wire-dragging');render();return;
 }
if(panDrag&&e.pointerId===panDrag.pointerId){const dx=e.clientX-panDrag.startX,dy=e.clientY-panDrag.startY;if(!panDrag.moved&&Math.hypot(dx,dy)<4)return;panDrag.moved=true;panX=panDrag.originX+dx/zoom;panY=panDrag.originY+dy/zoom;render();return}if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<5)return;
if(!drag.moved){for(const l of links){const side=l.a===drag.id?'a':l.b===drag.id?'b':null;if(!side)continue;const a=devices.find(d=>d.id===l.a),b=devices.find(d=>d.id===l.b);if(a&&b)rebaseCableForDevice(l,a,b,side)}}
drag.moved=true;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse()),d=devices.find(x=>x.id===drag.id);if(!d)return;d.x=Math.max(4,pt.x-drag.dx);d.y=Math.max(4,pt.y-drag.dy);render()});
canvas.addEventListener('pointerup',e=>{
 if(wireDrag&&e.pointerId===wireDrag.pointerId){const g=wireDrag;wireDrag=null;canvas.classList.remove('wire-dragging');if(g.moved)pushUndo(g.before);suppressClick=true;status.textContent=Layout.label(links[g.index],g.index)+(g.moved?' güzergâhı taşındı.':' seçildi · Sürükleyerek taşıyın.');render();return}
if(panDrag&&e.pointerId===panDrag.pointerId){const gesture=panDrag;panDrag=null;canvas.classList.remove('panning');if(gesture.moved)suppressClick=true;return}if(!drag)return;const gesture=drag;drag=null;if(gesture.moved){for(const l of links)if(Array.isArray(l.routePoints)&&l.routePoints.length){if(l.a===gesture.id)l.routeFollowSide='a';else if(l.b===gesture.id)l.routeFollowSide='b'}pushUndo(gesture.before);suppressClick=true;render();return}if(connecting){suppressClick=false;return}suppressClick=true;selected=gesture.id;dialogOpen=false;render()});
canvas.addEventListener('pointercancel',e=>{
 if(wireDrag&&e.pointerId===wireDrag.pointerId){const before=wireDrag.before;wireDrag=null;canvas.classList.remove('wire-dragging');restoreHistory(before);return}
if(panDrag&&e.pointerId===panDrag.pointerId){panDrag=null;canvas.classList.remove('panning')}if(drag){const before=drag.before;drag=null;restoreHistory(before)}});
canvas.addEventListener('click',e=>{if(suppressClick){suppressClick=false;e.stopPropagation();return}const cable=e.target.closest?.('[data-link-index]');if(cable){e.stopPropagation();if(!connecting){selected=null;selectedLink=Number(cable.dataset.linkIndex);dialogOpen=false;status.textContent='Kablo seçildi. Delete ile sil veya sağ tıkla.';render()}return}const g=e.target.closest?.('[data-node]');if(!g)return;e.stopPropagation();if(!connecting){selected=g.dataset.node;selectedLink=-1;dialogOpen=false;render();return}const id=g.dataset.node,d=devices.find(x=>x.id===id);selected=id;if(!connectFrom){connectFrom=id;status.textContent=d.name+' seçildi. Şimdi bağlanacak ikinci cihazı seç.'}else if(connectFrom!==id){if(!links.some(l=>(l.a===connectFrom&&l.b===id)||(l.b===connectFrom&&l.a===id))){const before=historySnapshot();links.push({a:connectFrom,b:id,cableType:'Cat6 UTP'});normalizeLinkMetadata();pushUndo(before)}connectFrom=null;connecting=false;root.querySelector('[data-network-connect]').setAttribute('aria-pressed','false');status.textContent='Bağlantı eklendi.'}render()});
function showLearning(){
 if(learningLabPage&&!learningLabPage.hidden)return;if(!learningPage)return;if(learningLabPage)learningLabPage.hidden=true;root.body.classList.add('dashboard-open');homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=true});page.hidden=true;learningPage.hidden=false;dashboard.scrollTop=0;
}
function hideLearning(){
 dialogOpen=false;if(learningLabPage)learningLabPage.hidden=true;if(learningPage)learningPage.hidden=true;if(page){page.classList.remove('dialog-open');page.hidden=true}homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=false});dashboard.hidden=false;dashboard.scrollTop=0;root.body.classList.add('dashboard-open');window.scrollTo(0,0);root.documentElement.scrollTop=0;root.body.scrollTop=0;
}
function show(){
 if(learningLabPage&&!learningLabPage.hidden)return;if(learningLabPage)learningLabPage.hidden=true;if(learningPage)learningPage.hidden=true;root.body.classList.add('dashboard-open');homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=true});page.hidden=false;dashboard.scrollTop=0;render();
}
function hide(){dialogOpen=false;if(learningLabPage)learningLabPage.hidden=true;if(learningPage)learningPage.hidden=true;page.classList.remove('dialog-open');page.hidden=true;homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=false});dashboard.scrollTop=0;window.DTSStudio?.renderProjects?.()}
function check(){
 const errors=[],seen=new Map(),byId=new Map(devices.map(d=>[d.id,d]));
 devices.forEach(d=>{
  if(d.kind==='patch'||(d.kind==='pc'&&d.ipMode!=='static'))return;
  if(!validIp(d.ip))errors.push(d.name+': geçerli bir IPv4 adresi gir.');
  else if(seen.has(d.ip))errors.push(d.name+' ve '+seen.get(d.ip)+': IP adresi çakışıyor.');
  else seen.set(d.ip,d.name);
  if(!validMask(d.mask))errors.push(d.name+': geçerli ve ardışık bitlerden oluşan bir alt ağ maskesi gir.');
  if(validIp(d.ip)&&validMask(d.mask)){
   const address=ipNumber(d.ip),mask=ipNumber(d.mask),network=(address&mask)>>>0,hostBits=(~mask)>>>0,broadcast=(network|hostBits)>>>0;
   if(hostBits>1&&(address===network||address===broadcast))errors.push(d.name+': IP adresi alt ağ veya yayın adresi olamaz.');
  }
  if(d.gateway&&!validIp(d.gateway))errors.push(d.name+': ağ geçidi geçersiz.');
  else if(d.gateway&&d.gateway===d.ip)errors.push(d.name+': ağ geçidi cihazın kendi IP adresi olamaz.');
  else if(d.gateway&&validIp(d.ip)&&validMask(d.mask)&&!sameSubnet(d.ip,d.gateway,d.mask))errors.push(d.name+': ağ geçidi cihazla aynı alt ağda değil.');
  if(d.kind==='switch'){
   const ports=Number(d.ports);if(!Number.isInteger(ports)||ports<4||ports>48)errors.push(d.name+': switch port sayısı 4–48 arasında olmalı.');
   const vlan=Number(d.vlanId);if(!Number.isInteger(vlan)||vlan<1||vlan>4094)errors.push(d.name+': VLAN ID 1–4094 arasında olmalı.');
  }
  if(d.kind==='router')errors.push(...parseRouterVlans(d).errors.map(e=>d.name+': '+e));
  if(d.kind==='router'&&d.dhcpMode==='on'){
   if(!validIp(d.dhcpStart)||!validIp(d.dhcpEnd))errors.push(d.name+': DHCP havuzunun başlangıç ve bitiş adreslerini gir.');
   else if(!validIp(d.ip)||!validMask(d.mask)||!sameSubnet(d.ip,d.dhcpStart,d.mask)||!sameSubnet(d.ip,d.dhcpEnd,d.mask))errors.push(d.name+': DHCP havuzu router LAN alt ağıyla uyuşmuyor.');
   else if(ipNumber(d.dhcpStart)>ipNumber(d.dhcpEnd))errors.push(d.name+': DHCP havuz başlangıcı bitiş adresinden büyük olamaz.');
   else{
    const mask=ipNumber(d.mask),network=(ipNumber(d.ip)&mask)>>>0,hostBits=(~mask)>>>0,broadcast=(network|hostBits)>>>0,first=ipNumber(d.dhcpStart),last=ipNumber(d.dhcpEnd);
    if(hostBits>1&&(first===network||last===broadcast))errors.push(d.name+': DHCP havuzu alt ağ ve yayın adreslerini içeremez.');
    const reserved=devices.find(other=>other.id!==d.id&&other.kind!=='patch'&&!(other.kind==='pc'&&other.ipMode!=='static')&&validIp(other.ip)&&sameSubnet(other.ip,d.ip,d.mask)&&ipNumber(other.ip)>=first&&ipNumber(other.ip)<=last);
    if(reserved)errors.push(d.name+': DHCP havuzu '+reserved.name+' için ayrılmış statik IP adresini kapsıyor.');
   }
  }
 });
 const usedPorts=new Map();links.forEach(l=>{
  for(const side of ['a','b']){
   const d=byId.get(l[side]),port=l[side+'Port'];if(!d){errors.push('Bir bağlantının cihazı bulunamadı.');continue}
   if(!portChoices(d).includes(port))errors.push(d.name+': '+(port||'Port')+' geçerli arayüz değil.');
   const key=d.id+'|'+port;if(usedPorts.has(key))errors.push(d.name+' '+port+' arayüzüne birden fazla kablo bağlanmış.');else usedPorts.set(key,true);
   if(d.kind==='switch'){
    const mode=l[side+'Mode']||'access';if(mode!=='access'&&mode!=='trunk'){errors.push(d.name+' '+port+': VLAN modu geçersiz.');continue}
    const set=mode==='trunk'?parseVlanSet(l[side+'AllowedVlans']):{values:[Number(l[side+'Vlan'])],valid:Number.isInteger(Number(l[side+'Vlan']))&&Number(l[side+'Vlan'])>=1&&Number(l[side+'Vlan'])<=4094};
    if(!set.valid)errors.push(d.name+' '+port+': '+(mode==='trunk'?'izin verilen VLAN listesi geçersiz; 1–4094 arasında benzersiz numaralar gir.':'VLAN ID 1–4094 arasında olmalı.'));
    if(mode==='trunk'){const native=Number(l[side+'NativeVlan']||1);if(!Number.isInteger(native)||native<1||native>4094)errors.push(d.name+' '+port+': Native VLAN 1–4094 arasında olmalı.');}

   }
  }
  const a=byId.get(l.a),b=byId.get(l.b),compat=a&&b?linkVlanCompatibility(l,a,b):{ok:true};if(!compat.ok&&!compat.configError)errors.push(compat.reason);
 });
 status.textContent=errors.length?'Denetim: '+errors.join(' '):'Denetim tamam: '+devices.length+' cihaz, '+links.length+' bağlantı. IP, alt ağ, DHCP, port, Access/Trunk ve VLAN uyumluluk denetimleri geçti.';
 status.classList.toggle('has-errors',!!errors.length);
}
function validIp(v){if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(v||''))return false;return v.split('.').every(n=>+n>=0&&+n<=255)}
function ipNumber(v){return v.split('.').reduce((n,p)=>((n<<8)|Number(p))>>>0,0)}
function validMask(v){if(!validIp(v))return false;const mask=ipNumber(v);if(mask===0)return false;const inverse=(~mask)>>>0;return (inverse&(inverse+1))===0}
function sameSubnet(a,b,mask){return (ipNumber(a)&ipNumber(mask))===(ipNumber(b)&ipNumber(mask))}
// One router-on-a-stick interface per line: VLAN, IPv4, mask, LAN port.
function parseRouterVlans(d){
 const lines=String(d?.vlanInterfaces||'').split(/[\n;]+/).map(x=>x.trim()).filter(Boolean),entries=[],errors=[],seen=new Set();
 for(const line of lines){
  const [v,ip,mask,port,...extra]=line.split(',').map(x=>x.trim()),vlan=Number(v),key=port+':'+vlan;
  if(extra.length||!/^\d+$/.test(v||'')||vlan<1||vlan>4094||!validIp(ip)||!validMask(mask)||!/^LAN[1-9]\d*$/.test(port||'')||!portChoices(d).includes(port)||seen.has(key)){
   errors.push('Geçersiz veya tekrarlanan VLAN arayüzü: '+line);continue;
  }
  const n=ipNumber(ip),m=ipNumber(mask),host=(~m)>>>0;if(host>1&&((n&m)>>>0)===n||host>1&&((n|host)>>>0)===n){errors.push('VLAN arayüzü için geçersiz ana makine IP: '+ip);continue}
  const overlaps=(otherIp,otherMask)=>validIp(otherIp)&&validMask(otherMask)&&(sameSubnet(ip,otherIp,mask)||sameSubnet(ip,otherIp,otherMask));
  if(overlaps(d.ip,d.mask)||d.wanMode==='static'&&overlaps(d.wanIp,d.wanMask)||entries.some(e=>overlaps(e.ip,e.mask))){
   errors.push('VLAN arayüzü farklı bir IP alt ağında olmalı: '+line);continue;
  }
  seen.add(key);entries.push({vlan,ip,mask,physical:port});
 }
 return {entries,errors};
}
// Read-only IPv4 diagnostic model. No host network access or project mutation.
function networkPing(devices,links,sourceId,target){
 const by=new Map(devices.map(d=>[d.id,d])),fail=reason=>({ok:false,reason,path:[]});
 const bridge=d=>['switch','ap','phone'].includes(d.kind)||d.kind==='router'&&d.routerMode==='ap';
 const routing=d=>d.kind==='router'&&d.routerMode!=='ap'||d.kind==='firewall';
 const active=d=>!!d&&(d.kind!=='server'||d.serverStatus!=='off');
 function interfaces(d){
  if(!d||d.kind==='patch'||!active(d))return [];
  const list=[];
  if(!(d.kind==='pc'&&d.ipMode&&d.ipMode!=='static')&&!(d.kind==='switch'&&d.managementMode==='dhcp')&&validIp(d.ip)&&validMask(d.mask))
   list.push({d,ip:d.ip,mask:d.mask,port:'LAN',gateway:d.gateway,vlan:null});
  if(routing(d)&&d.wanMode==='static'&&validIp(d.wanIp)&&validMask(d.wanMask))
   list.push({d,ip:d.wanIp,mask:d.wanMask,port:'WAN',gateway:d.wanGateway,vlan:null});
  if(d.kind==='router'&&routing(d))for(const v of parseRouterVlans(d).entries)
   list.push({d,ip:v.ip,mask:v.mask,port:v.physical+'.'+v.vlan,physical:v.physical,vlan:v.vlan});
  return list;
 }
 const all=devices.flatMap(interfaces),src=interfaces(by.get(sourceId))[0];
 if(!src)return fail('Kaynak cihazın etkin statik IPv4 adresi yok.');
 if(!validIp(target))return fail('Geçerli bir IPv4 adresi girin.');
 const matches=all.filter(i=>ipNumber(i.ip)===ipNumber(target));
 if(matches.length!==1)return fail(matches.length?'Hedef IP çakışması.':'Hedef IP bu projede bulunamadı.');
 const dst=matches[0];if(all.filter(i=>ipNumber(i.ip)===ipNumber(src.ip)).length!==1)return fail('Kaynak IP çakışması.');
 const edges=new Map(devices.map(d=>[d.id,[]]));
 for(const l of links){if(!by.has(l.a)||!by.has(l.b))continue;edges.get(l.a).push([l,'a','b']);edges.get(l.b).push([l,'b','a'])}
 const portOK=(i,p)=>!routing(i.d)||(i.physical?p===i.physical:i.port==='WAN'?p==='WAN':!!p&&p!=='WAN');
 const management=i=>i.d.kind==='switch'?Number(i.d.managementVlan||1):i.vlan;
 function encode(d,l,side,v){
  if(d.kind!=='switch')return v;
  const e=linkVlanEndpoint(l,side,d);if(!e?.valid)return undefined;
  if(e.mode==='access')return v===e.values[0]?null:undefined;
  if(!e.values.includes(v))return undefined;
  return v===Number(l[side+'NativeVlan']||1)?null:v;
 }
 function decode(d,l,side,wire){
  if(d.kind!=='switch')return wire;
  const e=linkVlanEndpoint(l,side,d);if(!e?.valid)return undefined;
  if(e.mode==='access')return wire===null?e.values[0]:undefined;
  const v=wire===null?Number(l[side+'NativeVlan']||1):wire;
  return e.values.includes(v)?v:undefined;
 }
 function layer2(a,b){
  if(a.d.id===b.d.id)return a.port===b.port?[a.d.name]:null;
  const q=[{d:a.d,v:management(a),path:[a.d.name],incoming:null}],seen=new Set();
  while(q.length){
   const s=q.shift(),key=JSON.stringify([s.d.id,s.v,s.incoming?links.indexOf(s.incoming):-1]);if(seen.has(key))continue;seen.add(key);
   for(const [l,x,y] of edges.get(s.d.id)||[]){
    const other=by.get(l[y]);if(!active(other)||s.incoming===l||s.d.id===a.d.id&&!portOK(a,l[x+'Port']))continue;
    const wire=encode(s.d,l,x,s.v);if(wire===undefined)continue;
    const v=decode(other,l,y,wire);if(v===undefined)continue;
    const path=[...s.path,other.name];
    if(other.id===b.d.id&&portOK(b,l[y+'Port'])&&v===management(b))return path;
    if(bridge(other))q.push({d:other,v,path,incoming:l});
   }
  }
  return null;
 }
 function via(a,b,visited){
  if(!validIp(a.gateway)||!sameSubnet(a.ip,a.gateway,a.mask))return null;
  const candidates=all.filter(i=>i.ip===a.gateway&&routing(i.d)&&i.d.id!==a.d.id);
  if(candidates.length!==1)return null;
  const g=candidates[0],p=layer2(a,g);if(!p)return null;
  const rest=route(g,b,visited);return rest?[...p,...rest.slice(1)]:null;
 }
 function route(a,b,visited=new Set()){
  const key=a.d.id+':'+a.port;if(visited.has(key))return null;
  visited=new Set(visited).add(key);if(a.d.id===b.d.id)return [a.d.name];
  if(routing(a.d)){
   if(a.d.kind==='firewall'&&a.d.defaultPolicy!=='İzin ver')return null;
   const connected=interfaces(a.d).filter(i=>sameSubnet(i.ip,b.ip,i.mask)).sort((x,y)=>ipNumber(y.mask)-ipNumber(x.mask));
   if(connected.length)return layer2(connected[0],b);
   for(const i of interfaces(a.d)){const p=via(i,b,visited);if(p)return p}
   return null;
  }
  if(sameSubnet(a.ip,b.ip,a.mask))return layer2(a,b);
  return via(a,b,visited);
 }
 const forward=route(src,dst),back=route(dst,src);
 if(forward&&back)return {ok:true,path:forward,reason:'IPv4 gidiş ve dönüş yolu mevcut.'};
 if(!forward&&sameSubnet(src.ip,dst.ip,src.mask))return fail('Aynı IP alt ağındaki hedefe Katman 2 yolu yok. Access/Trunk VLAN ayarlarını kontrol edin. Ayrı VLAN’lar için ayrı IP alt ağları ve router gerekir.');
 if(!forward)return fail('Gidiş yolu yok. Kaynak ağ geçidini, VLAN izinlerini ve router arayüzlerini kontrol edin.');
 return fail('Dönüş yolu yok. Hedefin ağ geçidini ve yönlendirmeyi kontrol edin.');
}
async function runSimulatedPing({target,probe,write,delay=ms=>new Promise(resolve=>setTimeout(resolve,ms)),cancelled=()=>false}){
 let sent=0,received=0,lastFailure='';
 write('Pinging '+target+' with 32 bytes of data:\n');
 for(let i=0;i<4&&!cancelled();i++){
  const initial=probe(),rtt=[28,34,26,31][i];
  await delay(initial.ok?rtt:1000);
  if(cancelled())break;
  const result=probe();sent++;
  if(initial.ok&&result.ok){received++;write('Reply from '+target+': bytes=32 time='+rtt+'ms TTL=64 (simülasyon)\n')}
  else {lastFailure=result.reason||initial.reason||'';write('Request timed out.\n')}
  if(i<3&&!cancelled()&&initial.ok)await delay(1000-rtt);
 }
 if(cancelled())return;
 write('\nPing statistics for '+target+': Sent='+sent+' Received='+received+' Lost='+(sent-received)+'\n');
 if(lastFailure)write('Tanı: '+lastFailure+'\n');
}
const terminals=new Map();let terminalZ=0;
function closeTerminals(){for(const el of terminals.values())el.remove();terminals.clear()}
function openTerminal(d){if(d.kind==='patch')return;const existing=terminals.get(d.id);if(existing){existing.style.zIndex=String(200+ ++terminalZ);existing.querySelector('input').focus();return}const el=root.createElement('section');el.className='net-terminal';el.setAttribute('aria-label',d.name+' terminal');el.style.left=Math.min(24+terminals.size*28,Math.max(8,innerWidth-480))+'px';el.style.top=Math.min(100+terminals.size*32,Math.max(8,innerHeight-330))+'px';el.style.zIndex=String(200+ ++terminalZ);el.innerHTML='<header><b></b><button type="button" aria-label="Terminali kapat">×</button></header><pre role="log" aria-live="polite"></pre><form><span>&gt;</span><input type="text" aria-label="Terminal komutu" autocomplete="off" spellcheck="false" placeholder="ping 192.168.1.1"><button type="submit">Gönder</button></form>';el.querySelector('b').textContent=d.name+' · IPv4 simülasyon terminali';const log=el.querySelector('pre'),input=el.querySelector('input');let pingToken=0,pingRunning=false;const write=t=>{log.textContent=(log.textContent+t).slice(-24000);log.scrollTop=log.scrollHeight};el.addEventListener('keydown',e=>{if(e.ctrlKey&&e.key.toLowerCase()==='c'&&pingRunning){e.preventDefault();pingToken++;pingRunning=false;write('^C\n')}});log.textContent='DTS ağ simülasyonu — gerçek ağ trafiği gönderilmez.\nhelp: komut listesi\n';el.querySelector('header button').onclick=()=>{el.remove();terminals.delete(d.id)};el.addEventListener('pointerdown',()=>el.style.zIndex=String(200+ ++terminalZ));const head=el.querySelector('header');head.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button'))return;const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;head.setPointerCapture(e.pointerId);head.onpointermove=m=>{el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,m.clientX-x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-40,m.clientY-y))+'px'};head.onpointerup=head.onpointercancel=()=>{head.onpointermove=null}});
 el.querySelector('form').onsubmit=e=>{e.preventDefault();e.stopPropagation();const cmd=input.value.trim();input.value='';if(!cmd)return;if(pingRunning){write('Ping sürüyor. Durdurmak için Ctrl+C kullanın.\n');return}const current=devices.find(x=>x.id===d.id);if(!current){el.remove();terminals.delete(d.id);return}const [verb,...args]=cmd.toLowerCase().split(/\s+/);if(verb==='ping'&&args.length===1){write('\n'+current.name+'> '+cmd+'\n');const token=++pingToken;pingRunning=true;runSimulatedPing({target:args[0],probe:()=>networkPing(devices,links,d.id,args[0]),write,cancelled:()=>token!==pingToken||!el.isConnected}).finally(()=>{if(token===pingToken)pingRunning=false});return}let result='';if(verb==='cls'||verb==='clear'){log.textContent='';return}if(verb==='help')result='ping <IPv4> | ipconfig [/all] | show interfaces | show vlan brief | cls | help';else if(verb==='ipconfig')result='IPv4: '+(current.ip||'—')+'\nMask: '+(current.mask||'—')+'\nGateway: '+(current.gateway||'—')+'\nIP modu: '+(current.ipMode||'static')+(current.wanIp?'\nWAN: '+current.wanIp+' / '+current.wanMask:'');else if(verb==='show'&&args.join(' ')==='interfaces')result=portChoices(current).map(p=>p+'  '+(links.some(l=>l.a===d.id&&l.aPort===p||l.b===d.id&&l.bPort===p)?'connected':'not connected')).join('\n');else if(verb==='show'&&args.join(' ')==='vlan brief'&&current.kind==='switch')result=links.flatMap(l=>['a','b'].filter(s=>l[s]===d.id).map(s=>linkEndpointLabel(l,s,current))).join('\n')||'Bağlı port yok.';else result='Komut desteklenmiyor. help yazın.';log.textContent=(log.textContent+'\n'+current.name+'> '+cmd+'\n'+result+'\n').slice(-24000);log.scrollTop=log.scrollHeight};page.append(el);terminals.set(d.id,el);input.focus();}

function example(sample='small-office'){closeTerminals();
 const before=historySnapshot();historyMuted=true;
 const samples={
  'small-office':{name:'Küçük Ofis Ağı',nodes:[['router',55,190],['switch',250,190],['pc',450,85],['pc',450,225],['printer',650,90],['ap',650,245],['server',860,130],['nas',860,255]],edges:[[0,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7]]},
  'wireless-office':{name:'Kablosuz Ofis',nodes:[['modem',45,190],['firewall',235,190],['router',425,190],['switch',615,190],['ap',805,75],['pc',805,240],['phone',1000,75],['printer',1000,240],['nas',1180,155]],edges:[[0,1],[1,2],[2,3],[3,4],[3,5],[3,6],[3,7],[3,8]]},
  'secure-office':{name:'Güvenli Ofis Ağı',nodes:[['modem',35,190],['firewall',220,190],['switch',405,190],['server',600,70],['nas',600,190],['ap',600,310],['camera',820,65],['pc',820,175],['phone',820,285],['printer',1020,175]],edges:[[0,1],[1,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[2,9]]}
 };
 const preset=samples[sample]||samples['small-office'];devices=[];links=[];selected=null;selectedLink=-1;panX=0;panY=0;seq=0;wireNumberSequence=1;projectId=null;projectName=preset.name;syncTitle();
 const created=preset.nodes.map(([kind,x,y])=>add(kind,x,y));
 links=preset.edges.map(([a,b])=>({a:created[a].id,b:created[b].id}));historyMuted=false;pushUndo(before);selected=null;selectedLink=-1;connecting=false;connectFrom=null;dialogOpen=false;root.querySelector('#networkSampleMenu').hidden=true;root.querySelector('[data-network-example]').setAttribute('aria-expanded','false');render();status.textContent=preset.name+' örnek projesi hazır. Cihazları inceleyip ayarları değiştir veya Farklı kaydet.';
}
function packProject(){validateNetworkPlan({devices,links});return {version:7,...(projectId?{projectId}:{}),name:projectName,workspaceMode:'network',components:[],wires:[],junctions:[],networkPlan:{devices,links,seq,wireNumberSequence}}}
function validateNetworkPlan(plan){if(!plan||!Array.isArray(plan.devices)||!Array.isArray(plan.links))throw Error('Ağ planı cihaz ve bağlantı listesi içermiyor.');if(plan.devices.length>200||plan.links.length>1000)throw Error('Ağ planı izin verilen cihaz veya bağlantı sınırını aşıyor.');const ids=new Set();for(const d of plan.devices){if(!d||typeof d!=='object'||typeof d.id!=='string'||!d.id||!kinds[d.kind]||!Number.isFinite(Number(d.x))||!Number.isFinite(Number(d.y))||Math.abs(Number(d.x))>50000||Math.abs(Number(d.y))>50000)throw Error('Ağ planında cihaz türü, kimliği veya konumu geçersiz.');if(ids.has(d.id))throw Error('Ağ planında yinelenen cihaz kimliği var: '+d.id);ids.add(d.id)}const seen=new Set();for(const l of plan.links){if(!l||!ids.has(l.a)||!ids.has(l.b)||l.a===l.b)throw Error('Ağ planında geçersiz veya boşa çıkan kablo bağlantısı var.');const key=[l.a,l.b].sort().join('|');if(seen.has(key))throw Error('Ağ planında aynı kablo bağlantısı birden fazla kez kayıtlı.');seen.add(key)}return true}
function applyProject(p){closeTerminals();if(p?.workspaceMode!=='network'||!p.networkPlan)throw Error('Bu dosya ağ atölyesi projesi değil.');validateNetworkPlan(p.networkPlan);undoStack=[];redoStack=[];propertyBefore=null;refreshHistoryButtons();devices=p.networkPlan.devices.map(d=>({...d}));links=p.networkPlan.links.map(l=>({...l}));seq=Number(p.networkPlan.seq)||devices.length;wireNumberSequence=p.networkPlan.wireNumberSequence||1;panX=0;panY=0;projectId=p.projectId||null;projectName=p.name||'Ofis Ağ Tasarımı';syncTitle();selected=null;selectedLink=-1;connecting=false;connectFrom=null;dialogOpen=false;try{localStorage.setItem('dts-network-workshop',JSON.stringify({projectId,projectName,devices,links,seq,wireNumberSequence}))}catch{}show();render();status.textContent='Ağ planı açıldı: '+projectName}
async function saveProject(saveAs=false){try{await window.DTSStudio?.ready;const store=window.DTSStudio?.store;if(!store)throw Error('Ortak proje kayıt sistemi yüklenemedi.');const result=await store.save(packProject(),{saveAs});if(result.cancelled){status.textContent='Kaydetme iptal edildi; tasarım değişmedi.';return}if(result.project){projectId=result.project.projectId||null;projectName=result.project.name||projectName;syncTitle();try{localStorage.setItem('dts-network-workshop',JSON.stringify({projectId,projectName,devices,links,seq,wireNumberSequence}))}catch{}}await window.DTSStudio?.renderProjects?.();if(result.saved)status.textContent=result.name+' dosyasına .odsdevre biçiminde kaydedildi.';else if(result.download)status.textContent=result.requiresOpen?'Kopya .odsdevre olarak indirildi; düzenlemek için Dosya Aç ile aç.':result.name+' (.odsdevre) indirildi.';if(result.cacheWarning)status.textContent+=' Tarayıcı taslak yedeği oluşturulamadı.'}catch(e){status.textContent='Proje kaydedilemedi: '+e.message}}
function save(){return saveProject(false)}
function load(){try{const x=JSON.parse(localStorage.getItem('dts-network-workshop')||'null');if(x&&Array.isArray(x.devices)&&Array.isArray(x.links)){validateNetworkPlan(x);devices=x.devices;links=x.links;seq=x.seq||devices.length;wireNumberSequence=x.wireNumberSequence||1;projectId=x.projectId||null;projectName=x.projectName||'Ofis Ağ Tasarımı';syncTitle();selected=null;return true}}catch{}return false}
async function openFile(){try{await window.DTSStudio?.ready;const store=window.DTSStudio?.store;if(!store)throw Error('Ortak proje kayıt sistemi yüklenemedi.');const result=await store.openFile({deferBinding:true});if(result.fallback){const input=root.createElement('input');input.type='file';input.accept='.odsdevre,.dtsproj,.json,application/json';input.onchange=async()=>{const file=input.files?.[0];if(!file)return;try{const text=await file.text();let p;try{p=Projects.parse(text)}catch{p=JSON.parse(text);if(!Array.isArray(p.devices)||!Array.isArray(p.links))throw Error('Dosya ağ planı biçiminde değil.');p={workspaceMode:'network',projectId:p.projectId||null,name:p.name||'Ağ Tasarımı',networkPlan:p}}applyProject(p)}catch(e){status.textContent='Proje açılamadı: '+e.message}};input.click();return}if(result.cancelled)return;const project=result.project;if(project?.workspaceMode!=='network'||!project.networkPlan)throw Error('Bu dosya ağ atölyesi projesi değil.');await result.bind?.();applyProject(project);status.textContent='Ağ projesi açıldı: '+projectName}catch(e){if(e.name!=='AbortError')status.textContent='Proje açılamadı: '+e.message}}
function buildAuditFindings(){
 const findings=[],seen=new Map(),needsIp=new Set(['pc','switch','router','ap','firewall','modem','nas','server','printer','phone']);
 const add=(severity,subject,issue,action)=>findings.push({severity,subject,issue,action});
 devices.forEach(d=>{
  const mode=d.kind==='pc'?(d.ipMode||'dhcp'):d.kind==='switch'?(d.managementMode||'static'):'static';
  const hasIp=String(d.ip||'').trim()!=='';
  if(!hasIp){if(needsIp.has(d.kind)){if(mode==='dhcp')add('info',d.name,'DHCP kullanıyor; atanmış IP proje dosyasında görünmüyor.','DHCP sunucusu ve bağlantı durumunu kontrol et.');else add('error',d.name,'Statik IP adresi girilmemiş.','Cihaz ayarlarından IP adresi ata.')}return}
  if(!validIp(d.ip)){add('error',d.name,'IP adresi biçimi geçersiz: '+d.ip,'IPv4 adresini dört adet 0–255 arası sayı olarak düzelt.');return}
  const ip=ipNumber(d.ip),previous=seen.get(ip);if(previous)add('error',d.name,'IP çakışması: '+d.ip+' adresi '+previous+' cihazında da kullanılıyor.','Cihazlardan birine ağ içinde boş bir IP adresi ata.');else seen.set(ip,d.name);
  if(!d.mask||!validMask(d.mask)){add('error',d.name,'Alt ağ maskesi geçersiz veya eksik: '+(d.mask||'boş'),'Geçerli, kesintisiz bir IPv4 alt ağ maskesi gir.');return}
  const prefix=prefixFromMask(d.mask),hostBits=32-prefix,host=ipNumber(d.ip),network=(host&ipNumber(d.mask))>>>0,broadcast=(network+(2**hostBits)-1)>>>0;
  if(prefix<=30&&(host===network||host===broadcast))add('error',d.name,'IP adresi alt ağın '+(host===network?'ağ adresi':'yayın adresi')+' olarak kullanılmış.','Bu alt ağdan kullanılabilir bir cihaz IP’si seç.');
  if(d.gateway&&String(d.gateway).trim()){
   if(!validIp(d.gateway))add('error',d.name,'Ağ geçidi geçersiz: '+d.gateway,'Ağ geçidini geçerli bir IPv4 adresi olarak düzelt.');
   else if(d.gateway===d.ip)add('error',d.name,'Ağ geçidi cihazın kendi IP adresiyle aynı.','Ağ geçidi olarak yönlendiricinin bu alt ağdaki adresini gir.');
   else if(!sameSubnet(d.ip,d.gateway,d.mask))add('error',d.name,'Ağ geçidi '+d.gateway+' cihazın '+d.ip+'/'+prefix+' alt ağı dışında.','Aynı yerel alt ağda bulunan yönlendirici adresini kullan.');
  }else if(d.kind!=='router'&&d.kind!=='modem'&&mode==='static')add('warning',d.name,'Statik yapılandırmada varsayılan ağ geçidi belirtilmemiş.','Başka ağlara erişim gerekiyorsa yönlendirici adresini ekle.');
 });
 links.forEach(l=>{
  const a=devices.find(d=>d.id===l.a),b=devices.find(d=>d.id===l.b);if(!a||!b){add('error','Bağlantı · '+(l.aPort||'Port')+' ↔ '+(l.bPort||'Port'),'Kablonun bağlı olduğu cihazlardan biri bulunamıyor.','Kabloyu silip geçerli cihaz portlarına yeniden bağla.');return}
  const compat=linkVlanCompatibility(l,a,b);if(!compat.ok)add('error',a.name+' · '+(l.aPort||'Port')+' ↔ '+b.name+' · '+(l.bPort||'Port'),compat.reason,'İki switch portundaki Access/Trunk modu ve VLAN listesini eşleştir.');
  for(const [side,d,port] of [['a',a,l.aPort],['b',b,l.bPort]])if(d.kind==='switch'&&port){const used=links.filter(x=>x!==l&&((x.a===d.id&&x.aPort===port)||(x.b===d.id&&x.bPort===port)));if(used.length)add('error',d.name+' · '+port,'Aynı switch portu birden fazla kablo bağlantısında kullanılmış.','Her kabloya ayrı bir switch portu ata.')}
 });
 return findings;
}
function report(){
 try{
  normalizeLinkMetadata();
  const generated=new Date().toLocaleString('tr-TR'),findings=buildAuditFindings(),issueCount=findings.filter(f=>f.severity==='error').length,warningCount=findings.filter(f=>f.severity==='warning').length,infoCount=findings.filter(f=>f.severity==='info').length,auditRows=findings.length?findings.map(f=>'<tr><td class="'+(f.severity==='error'?'bad':f.severity==='warning'?'warn':'info')+'">'+(f.severity==='error'?'Hata':f.severity==='warning'?'Uyarı':'Bilgi')+'</td><td>'+esc(f.subject)+'</td><td>'+esc(f.issue)+'</td><td>'+esc(f.action)+'</td></tr>').join(''):'<tr><td colspan="4" class="ok">Denetlenen IP, alt ağ, ağ geçidi ve VLAN bağlantılarında sorun bulunmadı.</td></tr>',deviceRows=devices.map(d=>{
   const ipMode=d.kind==='pc'?(d.ipMode==='static'?'Statik':'DHCP'):d.kind==='switch'?(d.managementMode==='dhcp'?'DHCP':'Statik'):'—';
   return '<tr><td>'+esc(d.name)+'</td><td>'+esc(kinds[d.kind]?.[0]||d.kind)+'</td><td>'+esc(d.model||'—')+'</td><td>'+esc(d.role||'—')+'</td><td>'+ipMode+'</td><td>'+esc(d.ip||'—')+'</td><td>'+esc(d.mask||'—')+'</td><td>'+esc(d.gateway||'—')+'</td></tr>'
  }).join('');
  const linkRows=links.map(l=>{const a=devices.find(d=>d.id===l.a),b=devices.find(d=>d.id===l.b);if(!a||!b)return '';const compat=linkVlanCompatibility(l,a,b),vlanA=a.kind==='switch'?(l.aMode==='trunk'?'Trunk · '+l.aAllowedVlans:'Access · VLAN '+l.aVlan):'—',vlanB=b.kind==='switch'?(l.bMode==='trunk'?'Trunk · '+l.bAllowedVlans:'Access · VLAN '+l.bVlan):'—';return '<tr><td>'+esc(a.name)+'</td><td>'+esc(l.aPort||'—')+'</td><td>'+esc(l.cableType||'Cat6 UTP')+'</td><td>'+esc(vlanA)+'</td><td>'+esc(b.name)+'</td><td>'+esc(l.bPort||'—')+'</td><td>'+esc(vlanB)+'</td><td class="'+(compat.ok?'ok':'bad')+'">'+(compat.ok?'VLAN uyumlu':'VLAN uyarısı · '+esc(compat.reason))+'</td></tr>'}).join('');
  const reportHtml='<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(projectName)+' · Ağ planı raporu</title><style>@page{size:A4 landscape;margin:9mm}*{box-sizing:border-box}body{margin:0;color:#172b3a;font:9px/1.35 Arial,sans-serif}header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #176d91;padding-bottom:7px;margin-bottom:8px}h1{margin:0 0 3px;font-size:17px}header small{color:#617682}.meta{display:flex;gap:14px;color:#425a68;font-size:9px}.summary{display:flex;gap:7px;margin:8px 0}.summary span{padding:5px 8px;border:1px solid #cbd8de;border-radius:4px;background:#f5f8f9}h2{margin:9px 0 4px;font-size:11px;color:#245166}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:8px}th,td{border:1px solid #cbd6db;padding:3px 4px;vertical-align:top;overflow-wrap:anywhere}th{background:#eaf1f4;text-align:left;color:#24495b}.ok{color:#18734b;font-weight:700}.bad{color:#a32727;font-weight:700;background:#fff0ed}.warn{color:#8a5a00;font-weight:700;background:#fff7df}.info{color:#435c70;font-weight:700}.foot{margin-top:7px;color:#71818a;font-size:7px}@media print{body{zoom:.92}}@media screen{body{padding:14px}header{margin-bottom:12px}}</style></head><body><header><div><h1>Ağ Planı ve Denetim Raporu</h1><small>'+esc(projectName)+' · DTS Network Yapılandırma Atölyesi</small></div><div class="meta"><span>Oluşturulma: '+esc(generated)+'</span></div></header><div class="summary"><span><b>'+devices.length+'</b> cihaz</span><span><b>'+links.length+'</b> kablo bağlantısı</span><span class="'+(issueCount?'bad':warningCount?'warn':'ok')+'"><b>'+issueCount+'</b> hata</span><span class="warn"><b>'+warningCount+'</b> uyarı</span><span><b>'+infoCount+'</b> bilgi</span></div><h2>Denetim bulguları</h2><table><thead><tr><th style="width:8%">Seviye</th><th style="width:20%">Cihaz / bağlantı ve port</th><th style="width:38%">Bulgu</th><th style="width:34%">Önerilen işlem</th></tr></thead><tbody>'+auditRows+'</tbody></table><h2>Cihaz ve IP planı</h2><table><thead><tr><th style="width:10%">Cihaz</th><th style="width:12%">Tür</th><th style="width:13%">Model</th><th style="width:14%">Görev</th><th style="width:8%">IP alma</th><th style="width:12%">IP adresi</th><th style="width:12%">Alt ağ maskesi</th><th style="width:12%">Ağ geçidi</th></tr></thead><tbody>'+deviceRows+'</tbody></table><h2>Port ve VLAN bağlantıları</h2><table><thead><tr><th style="width:13%">Cihaz A</th><th style="width:8%">Port</th><th style="width:13%">Kablo</th><th style="width:15%">VLAN modu</th><th style="width:13%">Cihaz B</th><th style="width:8%">Port</th><th style="width:15%">VLAN modu</th><th style="width:15%">VLAN durumu</th></tr></thead><tbody>'+linkRows+'</tbody></table><div class="foot">Rapor '+esc(generated)+' tarihinde oluşturuldu. Ağ denetimi için tasarım ekranındaki “Ağı denetle” düğmesini kullanın.</div></body></html>';
  const win=window.open('','_blank');if(!win){status.textContent='Rapor açılamadı. Tarayıcıda açılır pencerelere izin verip yeniden dene.';return}
  win.document.open();win.document.write(reportHtml);win.document.close();status.textContent='Ağ planı ve denetim raporu açıldı.';
  setTimeout(()=>{try{win.focus();win.print()}catch{}},350);
 }catch(e){status.textContent='Ağ raporu oluşturulamadı: '+e.message}
}
function csv(){const rows=[['Cihaz','Tür','Görev','IP','Alt ağ maskesi','Ağ geçidi','Port sayısı','Not'],...devices.map(d=>[d.name,kinds[d.kind]?.[0],d.role,d.ip,d.mask,d.gateway,d.ports,d.note])];const text=rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\\r\\n');const a=root.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'}));a.download='network-plani.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
root.addEventListener('toggle',e=>{const lesson=e.target.closest?.('details[data-learning-lesson]');if(lesson?.open){const state=readLearningProgress();state.last=lesson.dataset.learningLesson;saveLearningProgress(state);updateLearningProgress()}},true);
root.addEventListener('change',e=>{if(e.target.matches('[data-wizard-from],[data-wizard-to]'))updateWizard();if(e.target.matches('[data-wizard-cable]')){const a=devices.find(d=>d.id===root.querySelector('[data-wizard-from]').value),b=devices.find(d=>d.id===root.querySelector('[data-wizard-to]').value);root.querySelector('#networkWizardTip').textContent=cableTip(e.target.value,a,b)}});
root.addEventListener('change',e=>{if(e.target.matches('[data-learning-task-step]'))toggleLearningStep(e.target.dataset.learningTaskStep,Number(e.target.dataset.stepIndex),e.target.checked)});
root.addEventListener('click',e=>{
 const openLab=e.target.closest('[data-learning-lab-open]');if(openLab){openLearningLab(openLab.dataset.learningLabOpen);return}
 if(e.target.closest('[data-lab-back]')){closeLearningLab();return}
 if(e.target.closest('[data-lab-reset]')){resetLearningLab();return}
 if(e.target.closest('[data-lab-add]')){addLearningLabDevice();return}
 if(e.target.closest('[data-lab-connect]')){connectLearningLab();return}
 if(e.target.closest('[data-lab-config]')){configureLearningLab();return}
});
root.addEventListener('click',e=>{
 const open=e.target.closest('[data-learning-lab-open]');if(open){openLearningLab(open.dataset.learningLabOpen);return}
 if(e.target.closest('[data-lab-back]')){closeLearningLab();return}
 if(e.target.closest('[data-lab-reset]')){resetLearningLab();return}
 if(e.target.closest('[data-lab-add]')){addLearningLabDevice();return}
 if(e.target.closest('[data-lab-connect]')){connectLearningLab();return}
 if(e.target.closest('[data-lab-config]')){configureLearningLab();return}
});
root.addEventListener('click',e=>{
 const check=e.target.closest('[data-learning-check]');if(check){checkLearningAnswer(check.dataset.learningCheck);return}
 const complete=e.target.closest('[data-learning-complete]');if(complete){toggleLearningComplete(complete.dataset.learningComplete);return}
});
root.addEventListener('click',e=>{
 if(e.target.closest('.net-terminal'))return;
 const planner=root.querySelector('#networkIpPlanner'),plannerButton=root.querySelector('[data-network-ip-planner]');if(planner&&!planner.hidden&&!e.target.closest('.network-ip-planner-wrap')){planner.hidden=true;plannerButton?.setAttribute('aria-expanded','false')}
 if(e.target.closest('[data-wizard-close]')||e.target.id==='networkConnectionWizard'){root.querySelector('#networkConnectionWizard').hidden=true;return}
 if(e.target.closest('[data-learning-resume]')){resumeLearning();return}
 if(e.target.closest('[data-network-wizard-open]')){openConnectionWizard();return}
 if(e.target.closest('[data-wizard-create]')){createWizardLink();return}
 if(e.target.closest('[data-network-plan-close]')){if(planner)planner.hidden=true;plannerButton?.setAttribute('aria-expanded','false');return}
 if(e.target.closest('[data-network-ip-planner]')){toggleIpPlanner();return}
 if(e.target.closest('[data-network-plan-calc]')){calculateIpPlan();return}
 if(e.target.closest('[data-network-plan-assign]')){assignPlannedIp();return}
 if(e.target.closest('[data-network-explain-close]')||e.target.id==='networkExplainDialog'){root.querySelector('#networkExplainDialog').hidden=true;return}
 if(e.target.closest('[data-network-context]')){const action=e.target.closest('[data-network-context]').dataset.networkContext;if(action==='delete-link'){removeLink(contextLinkTarget);return}const d=devices.find(item=>item.id===contextTarget);closeContextMenu();if(!d)return;if(action==='settings'){selected=d.id;dialogOpen=false;render()}else if(action==='terminal')openTerminal(d);else if(action==='explain')explainDevice(d);else if(action==='delete')deleteDevice(d.id);return}
 if(!e.target.closest('#networkContextMenu'))closeContextMenu();
 if(!e.target.closest('.network-sample-wrap')){const sm=root.querySelector('#networkSampleMenu');if(sm)sm.hidden=true;root.querySelector('[data-network-example]')?.setAttribute('aria-expanded','false')}
 const sample=e.target.closest('[data-network-sample]');if(sample){example(sample.dataset.networkSample);return}
 if(e.target.closest('[data-network-example]')){const menu=root.querySelector('#networkSampleMenu'),open=menu.hidden;menu.hidden=!open;e.target.closest('[data-network-example]').setAttribute('aria-expanded',String(open));return}
 if(e.target.closest('[data-network-library-collapse]')){const workspace=root.querySelector('.network-workspace'),button=e.target.closest('[data-network-library-collapse]'),collapsed=workspace.classList.toggle('library-collapsed');button.setAttribute('aria-expanded',String(!collapsed));button.setAttribute('aria-label',collapsed?'Kütüphaneyi genişlet':'Kütüphaneyi daralt');return}
 if(e.target.closest('[data-network-undo]')){undo();return}
 if(e.target.closest('[data-network-redo]')){redo();return}
 if(e.target.closest('[data-network-zoom-in]')){zoom=Math.min(2.5,Math.round((zoom+.1)*10)/10);render();return}
 if(e.target.closest('[data-network-zoom-out]')){zoom=Math.max(.4,Math.round((zoom-.1)*10)/10);render();return}
 if(e.target.closest('[data-network-grid]')){const button=e.target.closest('[data-network-grid]'),shown=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(shown));root.querySelector('.network-canvas-wrap').classList.toggle('grid-hidden',!shown);return}
 if(e.target.closest('[data-open-network-learning]')){showLearning();return}
 if(e.target.closest('[data-learning-back]')){hideLearning();return}
 if(e.target.closest('[data-open-network]')){show();return}
 if(e.target.closest('[data-network-back]')){hide();return}
 if(dialogOpen){if(e.target.closest('[data-net-close]'))return;if(e.target.closest('#networkProperties'))return;dialogOpen=false;selected=null;page.classList.remove('dialog-open');render();return}
 const addButton=e.target.closest('[data-network-add]');if(addButton){const added=add(addButton.dataset.networkAdd);if(added)status.textContent=kinds[addButton.dataset.networkAdd][0]+' eklendi. Sağ panelden ayarlarını düzenle.';return}
 if(e.target.closest('[data-network-connect]')){connecting=!connecting;connectFrom=null;e.target.closest('[data-network-connect]').setAttribute('aria-pressed',String(connecting));status.textContent=connecting?'Bağlamak istediğin ilk cihazı seç.':'Bağlantı modu kapatıldı.';render();return}
 if(e.target.closest('[data-network-open]')){openFile();return}
 if(e.target.closest('[data-network-folder]')){window.DTSStudio?.chooseFolder?.();return}
 if(e.target.closest('[data-network-saveas]')){saveProject(true);return}
 if(e.target.closest('[data-network-check]')){check();return}
 if(e.target.closest('[data-network-new]')){closeTerminals();const before=historySnapshot();devices=[];links=[];selected=null;selectedLink=-1;panX=0;panY=0;seq=0;wireNumberSequence=1;projectId=null;projectName='Ofis Ağ Tasarımı';syncTitle();pushUndo(before);status.textContent='Boş ağ çalışma alanı hazır.';render();return}
 if(e.target.closest('[data-network-save]')){save();return}
 if(e.target.closest('[data-network-export]')){csv();return}
 if(e.target.closest('[data-network-report]')){report();return}
 if(e.target.closest('#networkCanvas')&&!e.target.closest('.net-node')){selected=null;selectedLink=-1;render()}
});
window.addEventListener('resize',()=>{if(!page.hidden)render()});
document.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'');if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!typing){e.preventDefault();if(e.shiftKey)redo();else undo();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'&&!typing){e.preventDefault();redo();return}if((e.key==='Delete'||e.key==='Backspace')&&!typing&&selectedLink>=0){e.preventDefault();removeLink(selectedLink);return}if(e.key!=='Escape')return;const explain=root.querySelector('#networkExplainDialog'),samples=root.querySelector('#networkSampleMenu'),planner=root.querySelector('#networkIpPlanner'),wizard=root.querySelector('#networkConnectionWizard');if(explain&&!explain.hidden){explain.hidden=true;return}if(wizard&&!wizard.hidden){wizard.hidden=true;return}if(learningLabPage&&!learningLabPage.hidden){closeLearningLab();return}if(planner&&!planner.hidden){planner.hidden=true;root.querySelector('[data-network-ip-planner]')?.setAttribute('aria-expanded','false');return}closeContextMenu();if(samples)samples.hidden=true;root.querySelector('[data-network-example]')?.setAttribute('aria-expanded','false');if(dialogOpen){dialogOpen=false;selected=null;render()}});
const learningLessons=[
 {id:'ccna-1',level:'CCNA',question:'Router’ın temel görevi nedir?',options:['Aynı VLAN’daki çerçeveleri MAC adresine göre iletmek','Farklı IP ağları arasında paket yönlendirmek','Cihazlara yalnızca kablo bağlantısı vermek'],answer:1,why:'Router, hedef IP ağına göre paketleri ağlar arasında yönlendirir.'},
 {id:'ccna-2',level:'CCNA',question:'255.255.255.0 maskesi hangi prefix’e karşılık gelir?',options:['/8','/24','/30'],answer:1,why:'Maskede 24 adet 1 biti bulunduğu için gösterim /24’tür.'},
 {id:'ccna-3',level:'CCNA',question:'Bir switch trunk portu ne taşımak için kullanılır?',options:['Tek bir cihazın güç beslemesini','Birden fazla VLAN trafiğini','Yalnızca DHCP isteklerini'],answer:1,why:'Trunk bağlantısı yapılandırmaya göre birden fazla VLAN’ı taşıyabilir.'},
 {id:'ccna-4',level:'CCNA',question:'Bir bilgisayar kendi alt ağı dışındaki IP’ye paket göndermek için nereye yollar?',options:['Varsayılan ağ geçidine','DNS sunucusuna','Patch panele'],answer:0,why:'Varsayılan ağ geçidi, yerel ağ dışındaki hedeflere çıkış yoludur.'},
 {id:'ccna-5',level:'CCNA',question:'DNS’in temel görevi hangisidir?',options:['Alan adını IP adresine çözümlemek','Switch portunu Trunk yapmak','IP paketlerini şifrelemek'],answer:0,why:'DNS, alan adları ile IP adresleri arasındaki eşlemeyi sağlar.'},
 {id:'ccna-6',level:'CCNA',question:'Bir istemci ağa bağlanamıyorsa ilk kontrol sırası için en doğru başlangıç hangisidir?',options:['Önce fiziksel linki, sonra IP ve gateway’i incelemek','Önce bütün cihazları fabrika ayarına döndürmek','Sadece DNS sunucusunu değiştirmek'],answer:0,why:'Fiziksel bağlantıdan başlayıp IP, gateway ve DNS’e ilerlemek sorunu katman katman daraltır.'},
 {id:'ccnp-1',level:'CCNP',question:'Kurumsal ağda erişim, dağıtım ve çekirdek katmanlarını ayırmanın yararı nedir?',options:['Görevleri ve arıza etki alanlarını düzenlemek','Bütün VLAN’ları kaldırmak','Her istemciye aynı IP’yi vermek'],answer:0,why:'Katmanlı mimari büyümeyi, yönetimi ve arıza etkisini daha kontrollü hale getirir.'},
 {id:'ccnp-2',level:'CCNP',question:'Layer 2 ağında STP’nin öncelikli amacı nedir?',options:['Switch döngülerini önlemek','DNS kayıtlarını dağıtmak','Kablosuz şifreyi yenilemek'],answer:0,why:'STP, yedekli fiziksel bağlantılardan doğabilecek Layer 2 döngülerini engeller.'},
 {id:'ccnp-3',level:'CCNP',question:'OSPF hangi iş için kullanılır?',options:['Yönlendiriciler arasında dinamik rota bilgisi paylaşmak','Bilgisayarlara ekran çözünürlüğü dağıtmak','Switch portlarına fiziksel güç vermek'],answer:0,why:'OSPF, aynı yönlendirme alanındaki router’ların rota bilgisi öğrenmesini sağlar.'},
 {id:'ccnp-4',level:'CCNP',question:'QoS politikasının amacı nedir?',options:['Trafiği sınıflandırıp önemli akışlara öncelik vermek','IP adreslerini otomatik silmek','VLAN’ları tek ağa birleştirmek'],answer:0,why:'QoS ses ve video gibi gecikmeye duyarlı trafiğin davranışını yönetmeye yardımcı olur.'},
 {id:'ccnp-5',level:'CCNP',question:'Ağ otomasyonunda API ve veri modeli ne sağlar?',options:['Tekrarlanan yapılandırma ve denetim işlerini tutarlı biçimde yürütmek','Kablo portlarını fiziksel olarak çoğaltmak','Her cihazı internete açık hale getirmek'],answer:0,why:'API ve standart veri modelleri ağ ayarlarını programlı ve tekrarlanabilir şekilde yönetmeyi sağlar.'}
];
const learningTaskSteps={
 'ccna-1':['Router, switch, iki PC ve yazıcıyı çalışma planına ekle.','PC ve yazıcıları switch’e bağla.','Router’ın LAN portunu ve varsayılan gateway görevini not et.'],
 'ccna-2':['192.168.10.0/24 ağını ve kullanılabilir host aralığını yaz.','Router, switch yönetimi ve iki istemciye farklı IP’ler seç.','Her cihazın maskesini ve gateway değerini kontrol et.'],
 'ccna-3':['Ofis ve yönetim için iki VLAN ID belirle.','PC portlarını doğru Access VLAN’a ata.','Switchler arası bağlantının iki ucunda Trunk ve izinli VLAN’ları eşleştir.'],
 'ccna-4':['İki ayrı IP alt ağı ve her biri için gateway belirle.','Ağları router’ın LAN arayüzlerine yerleştir.','Bir ağdan diğerine giden paketin izleyeceği yolu çiz.'],
 'ccna-5':['DHCP havuzunu ağ ve gateway adreslerini dışarıda bırakarak planla.','İstemci ve DNS sunucusu ayarlarını belirle.','Misafir ağının erişmesi gereken ve engellenecek hedefleri listele.'],
 'ccna-6':['Önce kablo, port ve link durumunu kontrol et.','IP, subnet ve gateway değerlerini karşılaştır.','IP erişimi varsa DNS çözümlemesini ayrıca kontrol et.'],
 'ccnp-1':['Erişim, dağıtım ve çekirdek katmanlarını çiz.','Dağıtım/çekirdek katmanında yedekli bağlantıları göster.','Tek cihaz arızasında hangi kullanıcıların etkileneceğini işaretle.'],
 'ccnp-2':['Switchler arasında iki fiziksel uplink planla.','STP’nin döngüyü önlemek için hangi yolu bloklayacağını belirle.','Uygun noktada LACP EtherChannel kullanımını değerlendir.'],
 'ccnp-3':['Merkez ve şube için farklı subnetler belirle.','Router’lar arasında OSPF komşuluğu ve duyurulacak ağları yaz.','Bir link kesildiğinde beklenen alternatif yolu takip et.'],
 'ccnp-4':['Ses, video ve dosya akışlarını sınıflandır.','Gecikmeye duyarlı trafiğe öncelik verilecek politikayı tasarla.','Şube-merkez trafiği için VPN/SD-WAN yolunu ve güvenlik sınırını işaretle.'],
 'ccnp-5':['İzlenecek arayüz, hata ve erişim olaylarını seç.','Syslog/SNMP veya akış telemetrisiyle hangi kanıtı alacağını belirt.','Tekrarlanan yapılandırma adımı için API/otomasyon girdisini tasarla.']
};
const learningLabSpecs=[
 {id:'ccna-1',level:'CCNA',title:'Cihazları ve temel Ethernet bağlantısını kur',summary:'Örnek ofiste router çıkışı switch’e, uç cihazlar switch’e bağlanır.',nodes:[['R1','router'],['SW1','switch'],['PC1','pc'],['PC2','pc'],['PR1','printer']],links:[['R1','LAN1','SW1','Gi0/1'],['SW1','Gi0/2','PC1','Eth1'],['SW1','Gi0/3','PC2','Eth1'],['SW1','Gi0/4','PR1','Eth1']],configs:[['R1','LAN IP adresi','192.168.10.1','Yerel ağdaki router arayüzü'],['PC1','IP adresi','192.168.10.10','192.168.10.0/24 içinden benzersiz host adresi'],['PC1','Varsayılan ağ geçidi','192.168.10.1','Router’ın yerel ağ IP adresi'],['PC2','IP adresi','192.168.10.11','PC1’den farklı benzersiz host adresi'],['PC2','Varsayılan ağ geçidi','192.168.10.1','Router’ın yerel ağ IP adresi'],['PR1','IP adresi','192.168.10.20','Aynı subnet içinde yazıcı için sabit adres']]},
 {id:'ccna-2',level:'CCNA',title:'IPv4 ve subnet planını uygula',summary:'Tek bir /24 yerel ağda benzersiz adresler ver; gateway’i tüm uçlarda eşleştir.',nodes:[['R1','router'],['SW1','switch'],['PC1','pc'],['PC2','pc']],links:[['R1','LAN1','SW1','Gi0/1'],['SW1','Gi0/2','PC1','Eth1'],['SW1','Gi0/3','PC2','Eth1']],configs:[['R1','LAN IP adresi','192.168.10.1','IPv4 noktalı ondalık biçimi'],['SW1','Yönetim IP adresi','192.168.10.2','Ağ yönetimi için sabit host adresi'],['PC1','IP adresi','192.168.10.10','192.168.10.0/24 içinden boş host adresi'],['PC1','Alt ağ maskesi','255.255.255.0','/24 maskesi'],['PC1','Varsayılan ağ geçidi','192.168.10.1','Router’ın LAN adresi'],['PC2','IP adresi','192.168.10.11','PC1’den farklı boş host adresi']]},
 {id:'ccna-3',level:'CCNA',title:'Access ve trunk VLAN bağlantısını yapılandır',summary:'İki VLAN uç cihaz portlarında Access, switch uplink’inde trunk olarak taşınır.',nodes:[['SW1','switch'],['SW2','switch'],['PC1','pc'],['PC2','pc']],links:[['SW1','Gi0/1','SW2','Gi0/1'],['SW1','Gi0/2','PC1','Eth1'],['SW2','Gi0/2','PC2','Eth1']],configs:[['SW1 Gi0/1 ↔ SW2 Gi0/1','Port modu','Trunk','İki switch uplink ucunda aynı mod'],['SW1 Gi0/1 ↔ SW2 Gi0/1','İzinli VLAN’lar','10,20','Virgülle ayrılmış VLAN ID listesi'],['SW1 Gi0/2','Port modu','Access','Uç cihaz portu tek VLAN taşır'],['SW1 Gi0/2','Access VLAN','10','Ofis VLAN ID’si'],['SW2 Gi0/2','Access VLAN','20','Yönetim VLAN ID’si']]},
 {id:'ccna-4',level:'CCNA',title:'İki subnet arasında yönlendir',summary:'İki LAN’ı router’larla bağla ve her bilgisayara kendi router arayüzünü gateway yap.',nodes:[['R1','router'],['R2','router'],['PC1','pc'],['PC2','pc']],links:[['PC1','Eth1','R1','LAN1'],['R1','LAN2','R2','LAN1'],['R2','LAN2','PC2','Eth1']],configs:[['R1 ↔ R2','R1 transit IP','10.0.0.1/30','Routerlar arası küçük transit subnet'],['R1 ↔ R2','R2 transit IP','10.0.0.2/30','R1 ile aynı /30 bağlantı ağı'],['PC1','IP / mask','192.168.10.10/24','Sol LAN içinden host adresi ve /24'],['PC1','Varsayılan ağ geçidi','192.168.10.1','PC1 ile aynı subnet içindeki router'],['PC2','IP / mask','192.168.20.10/24','Sağ LAN içinden host adresi ve /24'],['PC2','Varsayılan ağ geçidi','192.168.20.1','PC2 ile aynı subnet içindeki router'],['R1 ↔ R2','Yönlendirme','Statik rota: 192.168.20.0/24 via 10.0.0.2','Uzak ağı komşu router üzerinden belirt']]},
 {id:'ccna-5',level:'CCNA',title:'DHCP, DNS ve erişim kuralı ekle',summary:'Sunucu IP dağıtır ve isim çözer; misafir VLAN’ı iç sunuculardan ayrılır.',nodes:[['R1','router'],['SW1','switch'],['SRV1','server'],['PC1','pc']],links:[['R1','LAN1','SW1','Gi0/1'],['SW1','Gi0/2','SRV1','Eth1'],['SW1','Gi0/3','PC1','Eth1']],configs:[['SRV1','Sabit IP','192.168.10.2','Sunucuya sabit IPv4 ver'],['SRV1','DHCP havuzu','192.168.10.100–192.168.10.199','Ağ, gateway ve sunucu adreslerini havuz dışında tut'],['SRV1','DNS hizmeti','Etkin','İstemcilerin sorgulayacağı DNS hizmeti'],['PC1','Gateway / DNS','192.168.10.1 / 192.168.10.2','İstemci DHCP seçenekleri'],['SW1','Misafir ACL','Sunucu VLAN’ına erişimi engelle','İzin ve engel kurallarını kaynak/hedefe göre sırala']]},
 {id:'ccna-6',level:'CCNA',title:'Bağlantı sorununu katman katman gider',summary:'Örnek hatalı istemcide fiziksel hat, IP ve DNS sırasıyla incelenir.',nodes:[['R1','router'],['SW1','switch'],['PC1','pc'],['DNS1','server']],links:[['R1','LAN1','SW1','Gi0/1'],['SW1','Gi0/2','PC1','Eth1'],['SW1','Gi0/3','DNS1','Eth1']],configs:[['PC1','Link durumu','Up · SW1 Gi0/2','Kabloyu ve iki portu kontrol et'],['PC1','IP / mask','192.168.10.20 / 255.255.255.0','PC1 ve DNS aynı yerel subnet içinde'],['PC1','Gateway','192.168.10.1','R1 LAN adresi'],['PC1','DNS sunucusu','192.168.10.2','DNS1 sabit adresi']]},
 {id:'ccnp-1',level:'CCNP',title:'Kurumsal üç katmanlı ağı tasarla',summary:'Access, distribution ve core işlevlerini ayır; yedeklilik ve etki alanını incele.',nodes:[['CORE1','switch'],['DIST1','switch'],['ACC1','switch'],['PC1','pc']],links:[['CORE1','Gi0/1','DIST1','Gi0/1'],['DIST1','Gi0/2','ACC1','Gi0/1'],['ACC1','Gi0/2','PC1','Eth1'],['CORE1','Gi0/2','DIST1','Gi0/2']],configs:[['CORE1','Katman görevi','Core · hızlı omurga','Dağıtım katmanları arasında taşıma'],['DIST1','Katman görevi','Distribution · politika ve yönlendirme','Access ile core arasında sınır'],['ACC1','Katman görevi','Access · uç cihaz bağlantısı','İstemciler switch’e burada bağlanır'],['CORE1 ↔ DIST1','Yedeklilik','İki ayrı uplink','Tek link/cihaz arızasının etkisini azalt']]},
 {id:'ccnp-2',level:'CCNP',title:'STP ve EtherChannel yedekliliğini kur',summary:'Yedekli Layer 2 bağlantıda döngüyü önle; toplulaştırma hedefini doğrula.',nodes:[['SW1','switch'],['SW2','switch'],['PC1','pc']],links:[['SW1','Gi0/1','SW2','Gi0/1'],['SW1','Gi0/2','SW2','Gi0/2'],['SW1','Gi0/3','PC1','Eth1']],configs:[['SW1','STP rolü','Root bridge · VLAN 10','Root seçimini ve port durumlarını incele'],['SW1 Gi0/1 + Gi0/2 ↔ SW2','EtherChannel','LACP · Port-channel 1','İki uçta aynı üyeler ve uyumlu ayar'],['SW1 Gi0/3','Uç portu','Access · VLAN 10','PC portunda trunk kullanma']]},
 {id:'ccnp-3',level:'CCNP',title:'OSPF ile şube ağlarını yönlendir',summary:'Merkez ve şube LAN’larını OSPF komşuluğu ve doğru ağ duyurularıyla bağla.',nodes:[['R1','router'],['R2','router'],['PC1','pc'],['PC2','pc']],links:[['PC1','Eth1','R1','LAN1'],['R1','LAN2','R2','LAN1'],['R2','LAN2','PC2','Eth1']],configs:[['R1','OSPF router ID','1.1.1.1','Benzersiz router ID'],['R2','OSPF router ID','2.2.2.2','Komşudan farklı router ID'],['R1 ↔ R2','OSPF area','Area 0','Komşu arayüzlerde ortak area'],['R1','Duyurulacak LAN','192.168.10.0/24','Merkez LAN prefix’i'],['R2','Duyurulacak LAN','192.168.20.0/24','Şube LAN prefix’i']]},
 {id:'ccnp-4',level:'CCNP',title:'Ses trafiği ve SD-WAN yolunu planla',summary:'Ofis uçlarını bağla, ses VLAN’ını ayır ve gecikmeye duyarlı trafiğe öncelik tanımla.',nodes:[['R1','router'],['SW1','switch'],['AP1','ap'],['PC1','pc'],['PHONE1','phone']],links:[['R1','LAN1','SW1','Gi0/1'],['SW1','Gi0/2','AP1','Eth1'],['SW1','Gi0/3','PC1','Eth1'],['SW1','Gi0/4','PHONE1','Eth1']],configs:[['SW1 Gi0/4','Voice VLAN','20','Ses uçları için ayrılmış VLAN'],['SW1','QoS sınıfı','Voice · DSCP EF · yüksek öncelik','Ses paketleri için sınıflandırma ve öncelik'],['R1','WAN politika yolu','SD-WAN · SLA’ya göre yol seçimi','Gecikme/kayıp ölçümüne göre tünel yolu']]},
 {id:'ccnp-5',level:'CCNP',title:'Ağ izleme ve otomasyon akışını kur',summary:'Cihaz telemetrisini merkezi sunucuya gönder; tekrarlı ayarı otomasyonla uygula.',nodes:[['R1','router'],['SW1','switch'],['NMS1','server']],links:[['R1','LAN1','SW1','Gi0/1'],['SW1','Gi0/2','NMS1','Eth1']],configs:[['NMS1','Syslog hedefi','192.168.50.10','Merkezi log sunucusu IP’si'],['SW1','SNMPv3','Etkin · kimlik doğrulama ve gizlilik','Güvenli izleme kullanıcısı/kimliği'],['R1','Otomasyon arayüzü','HTTPS API · yetkili kullanıcı','Yalnız gerekli rol ve erişim kaynağı'],['R1','İzlenecek ölçüm','Port durumu, hata sayacı, CPU','Arıza belirtisi ve kanıtı eşleştir']]}
];
const learningProgressKey='dts-network-learning-progress-v1';
function readLearningProgress(){try{const value=JSON.parse(localStorage.getItem(learningProgressKey)||'{}');return {done:Array.isArray(value.done)?value.done:[],passed:Array.isArray(value.passed)?value.passed:[],attempted:Array.isArray(value.attempted)?value.attempted:[],steps:value.steps&&typeof value.steps==='object'?value.steps:{},last:typeof value.last==='string'?value.last:''}}catch{return {done:[],passed:[],attempted:[],steps:{},last:''}}}
function saveLearningProgress(value){try{localStorage.setItem(learningProgressKey,JSON.stringify(value))}catch{}}
const learningLabsKey='dts-network-interactive-labs-v1';
const labKindNames={router:'Router',switch:'Switch',pc:'Bilgisayar',server:'Sunucu',ap:'Erişim noktası',phone:'IP telefon',printer:'Yazıcı'};
function labPorts(kind){if(kind==='router')return ['WAN','LAN1','LAN2','LAN3'];if(kind==='switch')return Array.from({length:8},(_,i)=>'Gi0/'+(i+1));return ['Eth1','Eth2']}
function readLabState(id){try{const all=JSON.parse(localStorage.getItem(learningLabsKey)||'{}'),saved=all[id]||{};return {nodes:Array.isArray(saved.nodes)?saved.nodes:[],links:Array.isArray(saved.links)?saved.links:[],config:saved.config&&typeof saved.config==='object'?saved.config:{}}}catch{return {nodes:[],links:[],config:{}}}}
function saveLabState(){try{const all=JSON.parse(localStorage.getItem(learningLabsKey)||'{}');all[activeLearningLab]=activeLearningLabState;localStorage.setItem(learningLabsKey,JSON.stringify(all))}catch{}}
function labNodeText(node){return node[0]+' · '+(labKindNames[node[1]]||node[1])}
function labLinkDone(actual,expected){return actual.some(l=>(l.a===expected[0]&&l.ap===expected[1]&&l.b===expected[2]&&l.bp===expected[3])||(l.a===expected[2]&&l.ap===expected[3]&&l.b===expected[0]&&l.bp===expected[1]))}
function labReferenceSvg(spec,student){
 const coords=[[24,125],[170,125],[330,35],[430,125],[330,215],[24,35]],items=student?spec.nodes.filter(n=>activeLearningLabState.nodes.includes(n[0])):spec.nodes,edges=student?activeLearningLabState.links:spec.links;
 const itemIds=new Set(items.map(n=>n[0])),nodePositions={};
 spec.nodes.forEach((n,i)=>{if(itemIds.has(n[0]))nodePositions[n[0]]=coords[i]||[24+(i%3)*165,35+Math.floor(i/3)*95]});
 const wires=edges.map(l=>{const [a,ap,b,bp]=student?[l.a,l.ap,l.b,l.bp]:l,p1=nodePositions[a],p2=nodePositions[b];if(!p1||!p2)return '';const x1=p1[0]+52,y1=p1[1]+30,x2=p2[0]+52,y2=p2[1]+30;return '<g><path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" class="lab-wire"/><text x="'+((x1+x2)/2)+'" y="'+((y1+y2)/2-5)+'" class="lab-wire-label">'+esc(ap)+' ↔ '+esc(bp)+' · Cat6 UTP</text></g>'}).join('');
 const boxes=items.map(n=>{const pos=nodePositions[n[0]],kind=n[1],name=n[0],kindText=labKindNames[kind]||kind,k=kinds[kind]||kinds.pc,sx=(k[4]%3)*(1024/3),sy=Math.floor(k[4]/3)*256,settings=student?spec.configs.map((x,i)=>({x,i})).filter(q=>q.x[0]===n[0]&&activeLearningLabState.config[q.i]).map(q=>q.x[2]):[];return '<g class="lab-device"><svg x="'+(pos[0]+13.333333)+'" y="'+pos[1]+'" width="77.333334" height="58" viewBox="'+sx+' '+sy+' 341.333 256" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="assets/network-devices-atlas.png?rev=20261220-network-device-cgi1" x="0" y="0" width="1024" height="1024"/></svg><rect class="lab-device-label-bg" x="'+(pos[0]+8)+'" y="'+(pos[1]+61)+'" width="88" height="40" rx="5"/><text class="lab-device-name" x="'+(pos[0]+52)+'" y="'+(pos[1]+72)+'" text-anchor="middle">'+esc(name)+'</text><text class="lab-device-type" x="'+(pos[0]+52)+'" y="'+(pos[1]+85)+'" text-anchor="middle">'+esc(kindText)+'</text><text class="lab-device-ip" x="'+(pos[0]+52)+'" y="'+(pos[1]+97)+'" text-anchor="middle">'+esc(settings[0]||'')+'</text></g>'}).join('');
 return '<svg class="network-learning-topology" viewBox="0 0 550 330" role="img" aria-label="'+(student?'Öğrenci uygulama topolojisi, Network atölyesi cihaz görselleriyle':'Network atölyesi kütüphanesindeki cihazlarla önceden kurulmuş çalışan örnek')+'">'+wires+boxes+'</svg>';
}
function labPhase(spec,state){
 if(spec.nodes.some(n=>!state.nodes.includes(n[0])))return 'devices';
 if(spec.links.some(l=>!labLinkDone(state.links,l)))return 'links';
 if(spec.configs.some((_,i)=>!state.config[i]))return 'settings';
 return 'done';
}
function openLearningLab(id){
 const spec=learningLabSpecs.find(x=>x.id===id);if(!spec||!learningLabPage||!learningLabBody)return;
 activeLearningLab=id;activeLearningLabState=readLabState(id);activeLearningLabMessage='';if(page){page.classList.remove('dialog-open');page.hidden=true}dashboard.hidden=false;learningPage.hidden=true;learningLabPage.hidden=false;root.body.classList.add('dashboard-open');renderLearningLab();learningLabPage.scrollTop=0;
}
function closeLearningLab(){
 if(!learningLabPage)return;dialogOpen=false;if(page){page.classList.remove('dialog-open');page.hidden=true}learningLabPage.hidden=true;dashboard.hidden=false;learningPage.hidden=false;root.body.classList.add('dashboard-open');const details=root.querySelector('[data-learning-lesson="'+activeLearningLab+'"]');if(details){details.open=true;details.scrollIntoView({behavior:'smooth',block:'center'})}updateLearningProgress();
}
function markLabTaskStepsDone(id){
 const state=readLearningProgress();state.steps[id]=(learningTaskSteps[id]||[]).map(()=>true);if(!state.attempted.includes(id))state.attempted.push(id);state.last=id;saveLearningProgress(state);updateLearningProgress();
}
function renderLearningLab(){
 const spec=learningLabSpecs.find(x=>x.id===activeLearningLab);if(!spec||!activeLearningLabState)return;
 const state=activeLearningLabState,phase=labPhase(spec,state),doneNodes=spec.nodes.filter(n=>state.nodes.includes(n[0])).length,doneLinks=spec.links.filter(l=>labLinkDone(state.links,l)).length,doneConfigs=spec.configs.filter((_,i)=>state.config[i]).length;
 const reference=labReferenceSvg(spec,false),student=labReferenceSvg(spec,true);
 let step='';
 if(phase==='devices'){
  const next=spec.nodes.find(n=>!state.nodes.includes(n[0]));step='<div class="learning-lab-step"><small>ADIM 1 · CİHAZLARI YERLEŞTİR</small><h3>'+esc(labNodeText(next))+' ekle</h3><p>Örnek topolojideki bu cihazı çalışma alanına ekle. Cihaz sayısı tamamlanınca bağlantı adımına geçeceğiz.</p><button type="button" class="learning-lab-primary" data-lab-add>＋ '+esc(labNodeText(next))+' ekle</button></div>';
 }else if(phase==='links'){
  const target=spec.links.find(l=>!labLinkDone(state.links,l)),[a,ap,b,bp]=target,options=state.nodes.map(id=>'<option value="'+esc(id)+'">'+esc(id)+'</option>').join(''),ports=['Gi0/1','Gi0/2','Gi0/3','Gi0/4','Gi0/5','Gi0/6','Gi0/7','Gi0/8','LAN1','LAN2','LAN3','WAN','Eth1','Eth2'].map(p=>'<option value="'+esc(p)+'">'+esc(p)+'</option>').join('');
  step='<div class="learning-lab-step"><small>ADIM 2 · PORTLARI BAĞLA · '+(doneLinks+1)+'/'+spec.links.length+'</small><h3>'+esc(a)+' '+esc(ap)+' ↔ '+esc(b)+' '+esc(bp)+'</h3><p>Örnekteki iki ucu aynı port sırasıyla seç ve Cat6 UTP kablosunu oluştur.</p><div class="learning-lab-connect"><label>Uç A<select data-lab-a><option value="">Cihaz seç</option>'+options+'</select></label><label>Port A<select data-lab-ap><option value="">Port seç</option>'+ports+'</select></label><span>↔</span><label>Uç B<select data-lab-b><option value="">Cihaz seç</option>'+options+'</select></label><label>Port B<select data-lab-bp><option value="">Port seç</option>'+ports+'</select></label></div><label class="learning-lab-cable">Kablo türü<select data-lab-cable><option>Cat5e UTP</option><option selected>Cat6 UTP</option><option>Fiber optik (SFP)</option></select></label><button type="button" class="learning-lab-primary" data-lab-connect>Bağlantıyı oluştur</button></div>';
 }else if(phase==='settings'){
  const index=spec.configs.findIndex((_,i)=>!state.config[i]),config=spec.configs[index];step='<div class="learning-lab-step"><small>ADIM 3 · CİHAZI YAPILANDIR · '+(doneConfigs+1)+'/'+spec.configs.length+'</small><h3>'+esc(config[0])+' · '+esc(config[1])+'</h3><p>'+esc(config[3])+'. Bu ayarı örnekte gösterilen değerle gir.</p><label>Yapılandırma değeri<input type="text" data-lab-value autocomplete="off" spellcheck="false" placeholder="Değeri yaz"></label><p class="learning-lab-instruction">Örnekteki ayar: <b>'+esc(config[2])+'</b></p><button type="button" class="learning-lab-primary" data-lab-config>Uygula ve kontrol et</button></div>';
 }else step='<div class="learning-lab-step is-complete"><small>UYGULAMA TAMAMLANDI</small><h3>Topoloji çalışmaya hazır.</h3><p>Cihazları ekledin, bağlantı uçlarını seçtin ve istenen ayarları uyguladın. İstersen laboratuvarı sıfırlayıp yeniden kur.</p><button type="button" class="learning-lab-primary" data-lab-reset>Baştan tekrar et</button></div>';
 const configRows=spec.configs.map(x=>'<li><b>'+esc(x[0])+' · '+esc(x[1])+':</b> '+esc(x[2])+'</li>').join('');
 const currentStep=phase==='devices'?1:phase==='links'?2:phase==='settings'?3:4;
 learningLabPage.querySelector('#networkLessonLabTitle').textContent=spec.level+' · '+spec.title;
 learningLabBody.innerHTML='<div class="learning-lab-intro"><span>'+esc(spec.level)+' UYGULAMALI DERS</span><h2>'+esc(spec.title)+'</h2><p>'+esc(spec.summary)+' Üstte çalışan örneği incele, altta aynı ağı sırayla kur.</p></div><div class="learning-lab-columns"><article class="learning-lab-reference"><header><span>ÖRNEK</span><h3>Önceden kurulmuş çalışan ağ</h3></header><p>Cihazlar, port bağlantıları ve hedef ayarlar hazır. Bunu referans al.</p>'+reference+'<details><summary>Örnekteki ayarları gör</summary><ul>'+configRows+'</ul></details></article><article class="learning-lab-practice"><header><span>SIRA SENDE</span><h3>Aynı ağı adım adım kur</h3></header><div class="learning-lab-progress"><span class="'+(currentStep>=1?'active':'')+'">1 Cihazlar</span><span class="'+(currentStep>=2?'active':'')+'">2 Bağlantılar</span><span class="'+(currentStep>=3?'active':'')+'">3 Ayarlar</span></div><p class="learning-lab-count">Cihaz '+doneNodes+'/'+spec.nodes.length+' · bağlantı '+doneLinks+'/'+spec.links.length+' · ayar '+doneConfigs+'/'+spec.configs.length+'</p>'+student+step+(activeLearningLabMessage?'<div class="learning-lab-feedback" role="status">'+esc(activeLearningLabMessage)+'</div>':'')+'</article></div>';
}
function addLearningLabDevice(){
 const spec=learningLabSpecs.find(x=>x.id===activeLearningLab),next=spec?.nodes.find(n=>!activeLearningLabState.nodes.includes(n[0]));if(!next)return;
 activeLearningLabState.nodes.push(next[0]);activeLearningLabMessage=next[0]+' · '+labKindNames[next[1]]+' eklendi.';saveLabState();renderLearningLab();
}
function connectLearningLab(){
 const spec=learningLabSpecs.find(x=>x.id===activeLearningLab),target=spec?.links.find(l=>!labLinkDone(activeLearningLabState.links,l));if(!target)return;
 const a=root.querySelector('[data-lab-a]')?.value,ap=root.querySelector('[data-lab-ap]')?.value,b=root.querySelector('[data-lab-b]')?.value,bp=root.querySelector('[data-lab-bp]')?.value,cable=root.querySelector('[data-lab-cable]')?.value,[ea,eap,eb,ebp]=target;
 if(!a||!ap||!b||!bp){activeLearningLabMessage='İki cihazı, iki portu ve kabloyu seç.';renderLearningLab();return}
 const right=(a===ea&&ap===eap&&b===eb&&bp===ebp)||(a===eb&&ap===ebp&&b===ea&&bp===eap);
 if(!right||cable!=='Cat6 UTP'){activeLearningLabMessage='Bağlantı örnekle uyuşmadı. Doğru uçlar: '+ea+' '+eap+' ↔ '+eb+' '+ebp+' · Cat6 UTP.';renderLearningLab();return}
 activeLearningLabState.links.push({a,ap,b,bp,cable});activeLearningLabMessage='Doğru bağlantı. Bir sonraki port bağlantısına geç.';saveLabState();renderLearningLab();
}
function configureLearningLab(){
 const spec=learningLabSpecs.find(x=>x.id===activeLearningLab),index=spec?.configs.findIndex((_,i)=>!activeLearningLabState.config[i]);if(index===undefined||index<0)return;
 const config=spec.configs[index],value=(root.querySelector('[data-lab-value]')?.value||'').trim().toLowerCase();
 if(!value){activeLearningLabMessage='Yapılandırma değerini gir.';renderLearningLab();return}
 if(value!==config[2].trim().toLowerCase()){activeLearningLabMessage='Bu değer doğru değil. İstenen hedef: '+config[0]+' · '+config[1]+'. Örneği tekrar inceleyip düzelt.';renderLearningLab();return}
 activeLearningLabState.config[index]=true;activeLearningLabMessage='Ayar doğru uygulandı.';saveLabState();
 if(labPhase(spec,activeLearningLabState)==='done'){activeLearningLabMessage='Tüm cihazlar, bağlantılar ve ayarlar doğru. Bu dersin uygulama adımları tamamlandı.';markLabTaskStepsDone(activeLearningLab)}
 renderLearningLab();
}
function resetLearningLab(){
 if(!activeLearningLab)return;activeLearningLabState={nodes:[],links:[],config:{}};activeLearningLabMessage='Laboratuvar sıfırlandı. İlk cihazı ekleyerek başla.';saveLabState();renderLearningLab();
}
function returnFromLearning(){
 hideLearning();
 const restore=()=>{dashboard.hidden=false;homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=false});window.scrollTo(0,0);root.documentElement.scrollTop=0;root.body.scrollTop=0};
 if(typeof window.DTSStudio?.home==='function')Promise.resolve(window.DTSStudio.home()).catch(()=>{}).finally(restore);else restore();
}
function installLearningNavigation(){
 const handler=e=>{const target=e.target.closest?.('[data-learning-lab-open],[data-learning-back],[data-lab-back],[data-lab-reset],[data-lab-add],[data-lab-connect],[data-lab-config],[data-open-network]');if(!target)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(target.matches('[data-learning-lab-open]')){openLearningLab(target.dataset.learningLabOpen);return}
 if(target.matches('[data-learning-back]')){returnFromLearning();return}
 if(target.matches('[data-lab-back]')){closeLearningLab();return}
 if(target.matches('[data-lab-reset]')){resetLearningLab();return}
 if(target.matches('[data-lab-add]')){addLearningLabDevice();return}
 if(target.matches('[data-lab-connect]')){connectLearningLab();return}
 if(target.matches('[data-lab-config]')){configureLearningLab();return}
 if(target.matches('[data-open-network]')){show();return}
 };
 root.addEventListener('click',handler,true);
}
function initializeLearning(){
 const levels=[...root.querySelectorAll('#networkLearning .network-learning-level')];
 levels.forEach((level,index)=>{
  const lessons=learningLessons.filter(x=>x.level===(index===0?'CCNA':'CCNP'));
  const desc=level.querySelector('.network-learning-desc'),progress=root.createElement('div');progress.className='network-learning-progress';progress.innerHTML='<div><b>'+ (index===0?'CCNA':'CCNP Enterprise') +' ilerlemesi</b><span data-learning-progress-label></span></div><div class="learning-progress-track" role="progressbar" aria-label="'+(index===0?'CCNA':'CCNP Enterprise')+' ders ilerlemesi" aria-valuemin="0" aria-valuemax="'+lessons.length+'" aria-valuenow="0"><i></i></div>';desc?.after(progress);
  [...level.querySelectorAll('details')].forEach((lesson,i)=>{
   const data=lessons[i];if(!data)return;lesson.dataset.learningLesson=data.id;
   const quiz=root.createElement('div');quiz.className='network-learning-quiz';quiz.dataset.learningQuiz=data.id;
   const title=root.createElement('b');title.textContent='Mini kontrol';quiz.append(title);
   const question=root.createElement('p');question.textContent=data.question;quiz.append(question);
   data.options.forEach((option,n)=>{const label=root.createElement('label'),input=root.createElement('input');input.type='radio';input.name='quiz-'+data.id;input.value=String(n);label.append(input,root.createTextNode(option));quiz.append(label)});
   const taskBox=root.createElement('div');taskBox.className='network-learning-step-list';const taskTitle=root.createElement('b');taskTitle.textContent='Görevi adım adım yap';taskBox.append(taskTitle);
   (learningTaskSteps[data.id]||[]).forEach((step,index)=>{const label=root.createElement('label'),input=root.createElement('input');input.type='checkbox';input.dataset.learningTaskStep=data.id;input.dataset.stepIndex=String(index);label.append(input,root.createTextNode(step));taskBox.append(label)});
   quiz.before(taskBox);let labButton=root.querySelector('[data-learning-lab-open="'+data.id+'"]');if(!labButton){labButton=root.createElement('button');labButton.type='button';labButton.className='network-learning-lab-open';labButton.dataset.learningLabOpen=data.id;labButton.textContent='Uygulama ekranını aç · örneği gör, ağı kur →';quiz.before(labButton)}else labButton.dataset.learningLabOpen=data.id;
   const controls=root.createElement('div');controls.className='network-learning-actions';
   const check=root.createElement('button');check.type='button';check.dataset.learningCheck=data.id;check.textContent='Cevabı kontrol et';
   const complete=root.createElement('button');complete.type='button';complete.dataset.learningComplete=data.id;complete.textContent='Dersi tamamladım';complete.disabled=true;
   controls.append(check,complete);quiz.append(controls);
   const feedback=root.createElement('div');feedback.className='network-learning-feedback';feedback.dataset.learningFeedback=data.id;feedback.setAttribute('aria-live','polite');quiz.append(feedback);
   lesson.append(quiz);
  });
 });
 updateLearningProgress();
}
function updateLearningProgress(){
 const state=readLearningProgress();
 root.querySelectorAll('#networkLearning .network-learning-level').forEach((level,index)=>{
  const ids=learningLessons.filter(x=>x.level===(index===0?'CCNA':'CCNP')).map(x=>x.id),done=ids.filter(id=>state.done.includes(id)).length,passed=ids.filter(id=>state.passed.includes(id)).length,bar=level.querySelector('.learning-progress-track'),label=level.querySelector('[data-learning-progress-label]');
  if(bar){bar.setAttribute('aria-valuenow',String(done));bar.querySelector('i').style.width=(ids.length?done/ids.length*100:0)+'%'}
  if(label)label.textContent=done+'/'+ids.length+' tamamlandı · '+passed+'/'+ids.length+' mini kontrol';
 });
 const overall=root.querySelector('#networkLearningOverall'),completed=learningLessons.filter(x=>state.done.includes(x.id)).length;if(overall)overall.textContent=completed+' / '+learningLessons.length+' ders tamamlandı';
 const resume=root.querySelector('#networkLearningResume'),active=learningLessons.find(x=>x.id===state.last&&!state.done.includes(x.id))||learningLessons.find(x=>!state.done.includes(x.id))||learningLessons[0],activeSummary=root.querySelector('[data-learning-lesson="'+active.id+'"] summary');if(resume&&activeSummary)resume.textContent='Kaldığın derse devam et · '+activeSummary.textContent;
 learningLessons.forEach(lesson=>{const complete=root.querySelector('[data-learning-complete="'+lesson.id+'"]'),feedback=root.querySelector('[data-learning-feedback="'+lesson.id+'"]');if(!complete)return;const done=state.done.includes(lesson.id),passed=state.passed.includes(lesson.id),attempted=state.attempted.includes(lesson.id),savedSteps=state.steps[lesson.id]||[];root.querySelectorAll('[data-learning-task-step="'+lesson.id+'"]').forEach(input=>{input.checked=savedSteps[Number(input.dataset.stepIndex)]===true||attempted});complete.disabled=!(passed&&attempted);complete.textContent=done?'Tamamlandı ✓':!passed?'Mini kontrolü tamamla':!attempted?'Görev adımlarını tamamla':'Dersi tamamladım';complete.setAttribute('aria-pressed',String(done));if(feedback&&passed&&!feedback.textContent)feedback.textContent='Mini kontrol doğru. Görevi denediğini işaretleyince dersi tamamlayabilirsin.'});
}
function resumeLearning(){
 const state=readLearningProgress(),lesson=learningLessons.find(x=>x.id===state.last&&!state.done.includes(x.id))||learningLessons.find(x=>!state.done.includes(x.id))||learningLessons[0],target=root.querySelector('[data-learning-lesson="'+lesson.id+'"]');if(!target)return;
 state.last=lesson.id;saveLearningProgress(state);target.open=true;updateLearningProgress();target.scrollIntoView({behavior:'smooth',block:'center'});target.querySelector('summary')?.focus();
}
function checkLearningAnswer(id){
 const lesson=learningLessons.find(x=>x.id===id),quiz=root.querySelector('[data-learning-quiz="'+id+'"]'),feedback=root.querySelector('[data-learning-feedback="'+id+'"]'),choice=quiz?.querySelector('input:checked');if(!lesson||!feedback)return;
 if(!choice){feedback.className='network-learning-feedback is-warning';feedback.textContent='Önce bir cevap seç.';return}
 const state=readLearningProgress();
 if(Number(choice.value)===lesson.answer){if(!state.passed.includes(id))state.passed.push(id);saveLearningProgress(state);feedback.className='network-learning-feedback is-correct';feedback.textContent='Doğru. '+lesson.why}
 else{feedback.className='network-learning-feedback is-warning';feedback.textContent='Henüz değil. Doğru cevap: '+lesson.options[lesson.answer]+'. '+lesson.why}
 updateLearningProgress();
}
function toggleLearningStep(id,index,checked){
 const state=readLearningProgress(),items=[...(state.steps[id]||learningTaskSteps[id].map(()=>false))];items[index]=checked;state.steps[id]=items;
 const complete=items.length===learningTaskSteps[id].length&&items.every(Boolean);
 state.attempted=complete?[...new Set([...state.attempted,id])]:state.attempted.filter(x=>x!==id);
 if(!complete)state.done=state.done.filter(x=>x!==id);saveLearningProgress(state);updateLearningProgress();
}
function toggleLearningComplete(id){
 const state=readLearningProgress();if(!state.passed.includes(id)||!state.attempted.includes(id))return;
 state.done=state.done.includes(id)?state.done.filter(x=>x!==id):[...state.done,id];saveLearningProgress(state);updateLearningProgress();
}

window.DTSNetworkWorkshop={openProject:project=>{applyProject(project);return true},get isOpen(){return !page.hidden}};
initializeLearning();
installLearningNavigation();
if(load())render();refreshHistoryButtons();
})();
