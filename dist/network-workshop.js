(function(){
'use strict';
const root=document, page=root.querySelector('#networkWorkshop'), dashboard=root.querySelector('#dashboard');
if(!page||!dashboard)return;
const canvas=root.querySelector('#networkCanvas'), props=root.querySelector('#networkProperties'), status=root.querySelector('#networkStatus');
const homeParts=['.electrical-warning','.dashboard-welcome','.design-cards','.projects-section','.starter-section','.dashboard-footer'];
let devices=[],links=[],selected=null,connecting=false,connectFrom=null,seq=0,drag=null,suppressClick=false,dialogOpen=false;
const kinds={pc:['Bilgisayar','PC','#e8f3fb','▣'],switch:['Switch','SW','#e5f6f2','⇄'],router:['Router','R','#fff1df','↗'],server:['Sunucu','SRV','#eeeafd','▤']};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function id(){return 'net-'+(++seq)}
function add(kind,x,y){
 const n=devices.filter(d=>d.kind===kind).length+1, k=kinds[kind],d={id:id(),kind,name:k[1]+'-'+n,x:x??140+(devices.length%4)*155,y:y??100+Math.floor(devices.length/4)*120,ip:kind==='switch'?'192.168.1.'+(20+n):kind==='router'?'192.168.1.1':kind==='server'?'192.168.1.5':'192.168.1.'+(30+n),mask:'255.255.255.0',gateway:kind==='router'?'':'192.168.1.1',ipMode:kind==='pc'?'static':'static',dnsMode:'dhcp',dhcpMode:'off',wanIp:'',wanGateway:'',dns1:'',dns2:'',managementVlan:'1',model:'Generic '+k[1],role:kind==='server'?'DHCP / DNS':k[0],ports:kind==='switch'?'8':kind==='router'?'2':'1',note:''};devices.push(d);selected=d.id;render();return d
}
function render(){
 const rect=canvas.getBoundingClientRect(),w=Math.max(720,rect.width||900),h=Math.max(450,rect.height||520);canvas.setAttribute('viewBox','0 0 '+w+' '+h);
 const byId=new Map(devices.map(d=>[d.id,d]));
 const lines=links.map(l=>{const a=byId.get(l.a),b=byId.get(l.b);return a&&b?'<line class="net-link" x1="'+(a.x+62)+'" y1="'+(a.y+42)+'" x2="'+(b.x+62)+'" y2="'+(b.y+42)+'"/><circle class="net-link-dot" cx="'+(a.x+62)+'" cy="'+(a.y+42)+'" r="3"/><circle class="net-link-dot" cx="'+(b.x+62)+'" cy="'+(b.y+42)+'" r="3"/>':''}).join('');
 const nodes=devices.map(d=>{const k=kinds[d.kind];return '<g class="net-node '+(d.id===selected?'selected':'')+(connecting?' connect-ready':'')+'" data-node="'+d.id+'" transform="translate('+d.x+' '+d.y+')"><rect class="net-device" width="124" height="84" rx="9" fill="'+k[2]+'"/><text class="net-device-icon" x="62" y="35" text-anchor="middle">'+k[3]+'</text><text class="net-device-name" x="62" y="57" text-anchor="middle">'+esc(d.name)+'</text><text class="net-device-ip" x="62" y="72" text-anchor="middle">'+esc(d.ip||'IP yapılandırılmadı')+'</text></g>'}).join('');
 canvas.innerHTML='<g class="net-links">'+lines+'</g><g class="net-nodes">'+nodes+'</g>';
 canvas.querySelectorAll('.net-node').forEach(g=>{g.addEventListener('pointerdown',e=>{if(e.button!==0||connecting)return;const d=devices.find(x=>x.id===g.dataset.node);if(!d)return;selected=d.id;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse());drag={id:d.id,dx:pt.x-d.x,dy:pt.y-d.y,startX:e.clientX,startY:e.clientY,moved:false};try{canvas.setPointerCapture(e.pointerId)}catch{}e.preventDefault()});});
 if(selected&&byId.has(selected))renderProperties(byId.get(selected));else props.innerHTML='<div class="network-empty"><b>Cihaz özellikleri</b><p>Düzenlemek için çalışma alanında bir cihaz seç.</p></div>';
}
function renderProperties(d){
 const commonStart='<div class="net-props-head"><div><small>NETWORK CİHAZI · '+kinds[d.kind][0].toUpperCase()+'</small><b>'+esc(d.name)+'</b></div><button type="button" data-net-close aria-label="Ayar penceresini kapat">×</button></div><div class="net-dialog-tabs"><span class="active">Genel</span><span>'+ (d.kind==='pc'?'Alternatif yapılandırma':'Gelişmiş ayarlar')+'</span></div><label>Cihaz adı<input data-field="name" value="'+esc(d.name)+'"></label><label>Görev / açıklama<input data-field="role" value="'+esc(d.role)+'"></label>';
 const input=(label,key,value,placeholder='')=>'<label>'+label+'<input data-field="'+key+'" inputmode="decimal" value="'+esc(value||'')+'" placeholder="'+placeholder+'"></label>';
 let body='';
 if(d.kind==='pc'){
  body='<div class="net-dialog-section">Internet Protocol Version 4 (TCP/IPv4) · Genel</div><label>IP adresi atama<select data-field="ipMode"><option value="dhcp" '+(d.ipMode!=='static'?'selected':'')+'>Otomatik olarak bir IP adresi al (DHCP)</option><option value="static" '+(d.ipMode==='static'?'selected':'')+'>Aşağıdaki IP adresini kullan</option></select></label>'+input('IP adresi','ip',d.ip,'192.168.1.10')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+'<div class="net-dialog-section">DNS sunucusu</div><label>DNS atama<select data-field="dnsMode"><option value="dhcp" '+(d.dnsMode!=='static'?'selected':'')+'>DNS sunucusu adresini otomatik al</option><option value="static" '+(d.dnsMode==='static'?'selected':'')+'>Aşağıdaki DNS sunucu adreslerini kullan</option></select></label>'+input('Tercih edilen DNS','dns1',d.dns1,'8.8.8.8')+input('Diğer DNS','dns2',d.dns2,'1.1.1.1')+'<label class="net-check-row"><input type="checkbox" data-field="validateOnExit" '+(d.validateOnExit?'checked':'')+'> Çıkarken ayarları doğrula</label>';
 }else if(d.kind==='switch'){
  body='<div class="net-dialog-section">Switch yönetim yapılandırması</div>'+input('Yönetim IP adresi','ip',d.ip,'192.168.1.2')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+input('Model / seri','model',d.model||'Generic 8-Port Switch','')+input('Port sayısı','ports',d.ports,'8')+input('Yönetim VLAN ID','managementVlan',d.managementVlan||'1','1')+'<p class="net-dialog-note">Bu genel switch modeli portları aynı yerel ağda kabul eder. VLAN numarası yönetim ağını tanımlar.</p>';
 }else if(d.kind==='router'){
  body='<div class="net-dialog-section">LAN yapılandırması</div>'+input('LAN IP adresi','ip',d.ip,'192.168.1.1')+input('LAN alt ağ maskesi','mask',d.mask,'255.255.255.0')+'<div class="net-dialog-section">WAN · internet bağlantısı</div>'+input('WAN IP adresi','wanIp',d.wanIp,'Otomatik veya 10.0.0.2')+input('WAN ağ geçidi','wanGateway',d.wanGateway,'10.0.0.1')+'<div class="net-dialog-section">DHCP sunucusu</div><label>DHCP durumu<select data-field="dhcpMode"><option value="off" '+(d.dhcpMode==='on'?'':'selected')+'>Kapalı</option><option value="on" '+(d.dhcpMode==='on'?'selected':'')+'>Açık</option></select></label>'+input('Havuz başlangıcı','dhcpStart',d.dhcpStart||'192.168.1.100','192.168.1.100')+input('Havuz bitişi','dhcpEnd',d.dhcpEnd||'192.168.1.200','192.168.1.200')+input('DNS sunucusu','dns1',d.dns1||'8.8.8.8','8.8.8.8');
 }else{
  body='<div class="net-dialog-section">Sunucu IPv4 yapılandırması</div><label>IP adresi atama<select data-field="ipMode"><option value="static" selected>Statik IP kullan</option><option value="dhcp">DHCP ile otomatik al</option></select></label>'+input('IP adresi','ip',d.ip,'192.168.1.5')+input('Alt ağ maskesi','mask',d.mask,'255.255.255.0')+input('Varsayılan ağ geçidi','gateway',d.gateway,'192.168.1.1')+input('DNS sunucusu','dns1',d.dns1||'8.8.8.8','8.8.8.8');
 }
 props.innerHTML=commonStart+body+'<label>Not<textarea data-field="note" rows="2">'+esc(d.note)+'</textarea></label><div class="net-dialog-actions"><button type="button" data-net-close >Kapat</button><button type="button" class="apply" data-net-close>Uygula</button></div>';
 page.classList.toggle('dialog-open',dialogOpen);
 props.querySelectorAll('[data-field]').forEach(el=>{const update=()=>{d[el.dataset.field]=el.type==='checkbox'?el.checked:el.value;if(el.dataset.field==='name'||el.dataset.field==='ip')renderNodesOnly();if(el.dataset.field==='ipMode'||el.dataset.field==='dnsMode')syncAutoFields()};el.addEventListener('input',update);el.addEventListener('change',update)});
 function syncAutoFields(){const ipAuto=d.kind==='pc'&&d.ipMode!=='static',dnsAuto=d.kind==='pc'&&d.dnsMode!=='static';props.querySelectorAll('[data-field="ip"],[data-field="mask"],[data-field="gateway"]').forEach(el=>{if(d.kind==='pc')el.disabled=ipAuto});props.querySelectorAll('[data-field="dns1"],[data-field="dns2"]').forEach(el=>{if(d.kind==='pc')el.disabled=dnsAuto})}
 syncAutoFields();
 props.querySelectorAll('[data-net-close]').forEach(button=>button.onclick=()=>{dialogOpen=false;selected=null;render()});
}
function renderNodesOnly(){const d=devices.find(x=>x.id===selected);if(!d)return;const g=canvas.querySelector('[data-node="'+d.id+'"]');if(g){g.querySelector('.net-device-name').textContent=d.name;g.querySelector('.net-device-ip').textContent=d.ip||'IP yapılandırılmadı'}}
canvas.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<5)return;drag.moved=true;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse()),d=devices.find(x=>x.id===drag.id);if(!d)return;d.x=Math.max(4,pt.x-drag.dx);d.y=Math.max(4,pt.y-drag.dy);render()});
canvas.addEventListener('pointerup',()=>{if(!drag)return;const gesture=drag;drag=null;suppressClick=true;if(gesture.moved){render();return}selected=gesture.id;dialogOpen=true;render()});
canvas.addEventListener('click',e=>{if(suppressClick){suppressClick=false;e.stopPropagation();return}const g=e.target.closest?.('[data-node]');if(!g)return;e.stopPropagation();if(!connecting){selected=g.dataset.node;dialogOpen=true;render();return}const id=g.dataset.node,d=devices.find(x=>x.id===id);selected=id;if(!connectFrom){connectFrom=id;status.textContent=d.name+' seçildi. Şimdi bağlanacak ikinci cihazı seç.'}else if(connectFrom!==id){if(!links.some(l=>(l.a===connectFrom&&l.b===id)||(l.b===connectFrom&&l.a===id)))links.push({a:connectFrom,b:id});connectFrom=null;connecting=false;root.querySelector('[data-network-connect]').setAttribute('aria-pressed','false');status.textContent='Bağlantı eklendi.'}render()});
function show(){
 root.body.classList.add('dashboard-open');homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=true});page.hidden=false;dashboard.scrollTop=0;render();
}
function hide(){dialogOpen=false;page.classList.remove('dialog-open');page.hidden=true;homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=false});dashboard.scrollTop=0}
function check(){
 const errors=[],seen=new Map();
 devices.forEach(d=>{if((d.kind==='switch'&&!d.ip)||(d.kind==='pc'&&d.ipMode!=='static'))return;if(!validIp(d.ip))errors.push(d.name+': geçerli bir IPv4 adresi gir.');else if(seen.has(d.ip))errors.push(d.name+' ve '+seen.get(d.ip)+': IP adresi çakışıyor.');else seen.set(d.ip,d.name);if(d.ip&&!validIp(d.mask))errors.push(d.name+': alt ağ maskesi geçersiz.');if(d.gateway&&!validIp(d.gateway))errors.push(d.name+': ağ geçidi geçersiz.')});
 links.forEach(l=>{if(!devices.some(d=>d.id===l.a)||!devices.some(d=>d.id===l.b))errors.push('Bir bağlantının cihazı bulunamadı.')});
 status.textContent=errors.length?'Denetim: '+errors.join(' '):'Denetim tamam: '+devices.length+' cihaz, '+links.length+' bağlantı. Temel IP çakışması veya biçim hatası bulunmadı.';
 status.classList.toggle('has-errors',!!errors.length);
}
function validIp(v){if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(v||''))return false;return v.split('.').every(n=>+n>=0&&+n<=255)}
function example(){devices=[];links=[];selected=null;seq=0;const r=add('router',45,185),sw=add('switch',260,185),p1=add('pc',485,65),p2=add('pc',485,185),srv=add('server',485,305);links=[{a:r.id,b:sw.id},{a:sw.id,b:p1.id},{a:sw.id,b:p2.id},{a:sw.id,b:srv.id}];selected=null;render();status.textContent='Örnek ofis ağı hazır. Cihazları sürükle, seçip ayarlarını düzenle.'}
function save(){try{localStorage.setItem('dts-network-workshop',JSON.stringify({devices,links,seq}));status.textContent='Ağ taslağı bu tarayıcıya kaydedildi.'}catch{status.textContent='Tarayıcı depolaması kullanılamadı.'}}
function load(){try{const x=JSON.parse(localStorage.getItem('dts-network-workshop')||'null');if(x&&Array.isArray(x.devices)&&Array.isArray(x.links)){devices=x.devices;links=x.links;seq=x.seq||devices.length;selected=null;return true}}catch{}return false}
function saveAs(){const data=JSON.stringify({format:'DTS-Network-1',devices,links,seq},null,2),a=root.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='network-plani.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function openFile(){const input=root.createElement('input');input.type='file';input.accept='.json,application/json';input.onchange=async()=>{const file=input.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!Array.isArray(data.devices)||!Array.isArray(data.links))throw Error('Dosya ağ planı biçiminde değil.');devices=data.devices;links=data.links;seq=Number(data.seq)||devices.length;selected=null;dialogOpen=false;render();status.textContent='Ağ planı açıldı: '+file.name}catch(err){status.textContent='Dosya açılamadı: '+err.message}};input.click()}
function csv(){const rows=[['Cihaz','Tür','Görev','IP','Alt ağ maskesi','Ağ geçidi','Port sayısı','Not'],...devices.map(d=>[d.name,kinds[d.kind]?.[0],d.role,d.ip,d.mask,d.gateway,d.ports,d.note])];const text=rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n');const a=root.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'}));a.download='network-plani.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
root.addEventListener('click',e=>{
 if(e.target.closest('[data-open-network]')){show();return}
 if(e.target.closest('[data-network-back]')){hide();return}
 if(dialogOpen){if(e.target.closest('[data-net-close]'))return;if(e.target.closest('#networkProperties'))return;dialogOpen=false;page.classList.remove('dialog-open');render();return}
 const addButton=e.target.closest('[data-network-add]');if(addButton){add(addButton.dataset.networkAdd);status.textContent=kinds[addButton.dataset.networkAdd][0]+' eklendi. Açılan pencereden ayarlarını düzenle.';return}
 if(e.target.closest('[data-network-connect]')){connecting=!connecting;connectFrom=null;e.target.closest('[data-network-connect]').setAttribute('aria-pressed',String(connecting));status.textContent=connecting?'Bağlamak istediğin ilk cihazı seç.':'Bağlantı modu kapatıldı.';render();return}
 if(e.target.closest('[data-network-open]')){openFile();return}
 if(e.target.closest('[data-network-saveas]')){saveAs();return}
 if(e.target.closest('[data-network-check]')){check();return}
 if(e.target.closest('[data-network-example]')){example();return}
 if(e.target.closest('[data-network-new]')){devices=[];links=[];selected=null;seq=0;status.textContent='Boş ağ çalışma alanı hazır.';render();return}
 if(e.target.closest('[data-network-save]')){save();return}
 if(e.target.closest('[data-network-export]')){csv();return}
 if(e.target.closest('#networkCanvas')&&!e.target.closest('.net-node')){selected=null;render()}
});
window.addEventListener('resize',()=>{if(!page.hidden)render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialogOpen){dialogOpen=false;selected=null;render()}});
if(load())render();
})();