(function(){
'use strict';
const root=document, page=root.querySelector('#networkWorkshop'), dashboard=root.querySelector('#dashboard');
if(!page||!dashboard)return;
const canvas=root.querySelector('#networkCanvas'), props=root.querySelector('#networkProperties'), status=root.querySelector('#networkStatus');
const homeParts=['.electrical-warning','.dashboard-welcome','.design-cards','.projects-section','.starter-section','.dashboard-footer'];
let devices=[],links=[],selected=null,connecting=false,connectFrom=null,seq=0,drag=null,suppressClick=false;
const kinds={pc:['Bilgisayar','PC','#e8f3fb','▣'],switch:['Switch','SW','#e5f6f2','⇄'],router:['Router','R','#fff1df','↗'],server:['Sunucu','SRV','#eeeafd','▤']};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function id(){return 'net-'+(++seq)}
function add(kind,x,y){
 const n=devices.filter(d=>d.kind===kind).length+1, k=kinds[kind],d={id:id(),kind,name:k[1]+'-'+n,x:x??140+(devices.length%4)*155,y:y??100+Math.floor(devices.length/4)*120,ip:kind==='switch'?'192.168.1.'+(20+n):kind==='router'?'192.168.1.1':kind==='server'?'192.168.1.5':'192.168.1.'+(30+n),mask:'255.255.255.0',gateway:kind==='router'?'':'192.168.1.1',role:kind==='server'?'DHCP / DNS':k[0],ports:kind==='switch'?'8':kind==='router'?'2':'1',note:''};devices.push(d);selected=d.id;render();return d
}
function render(){
 const rect=canvas.getBoundingClientRect(),w=Math.max(720,rect.width||900),h=Math.max(450,rect.height||520);canvas.setAttribute('viewBox','0 0 '+w+' '+h);
 const byId=new Map(devices.map(d=>[d.id,d]));
 const lines=links.map(l=>{const a=byId.get(l.a),b=byId.get(l.b);return a&&b?'<line class="net-link" x1="'+(a.x+62)+'" y1="'+(a.y+42)+'" x2="'+(b.x+62)+'" y2="'+(b.y+42)+'"/><circle class="net-link-dot" cx="'+(a.x+62)+'" cy="'+(a.y+42)+'" r="3"/><circle class="net-link-dot" cx="'+(b.x+62)+'" cy="'+(b.y+42)+'" r="3"/>':''}).join('');
 const nodes=devices.map(d=>{const k=kinds[d.kind];return '<g class="net-node '+(d.id===selected?'selected':'')+(connecting?' connect-ready':'')+'" data-node="'+d.id+'" transform="translate('+d.x+' '+d.y+')"><rect class="net-device" width="124" height="84" rx="9" fill="'+k[2]+'"/><text class="net-device-icon" x="62" y="35" text-anchor="middle">'+k[3]+'</text><text class="net-device-name" x="62" y="57" text-anchor="middle">'+esc(d.name)+'</text><text class="net-device-ip" x="62" y="72" text-anchor="middle">'+esc(d.ip||'IP yapılandırılmadı')+'</text></g>'}).join('');
 canvas.innerHTML='<g class="net-links">'+lines+'</g><g class="net-nodes">'+nodes+'</g>';
 canvas.querySelectorAll('.net-node').forEach(g=>{g.addEventListener('pointerdown',e=>{if(e.button!==0||connecting)return;const d=devices.find(x=>x.id===g.dataset.node);if(!d)return;selected=d.id;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse());drag={id:d.id,dx:pt.x-d.x,dy:pt.y-d.y,moved:false};try{canvas.setPointerCapture(e.pointerId)}catch{}e.preventDefault()});
 g.addEventListener('click',e=>{e.stopPropagation();if(suppressClick){suppressClick=false;return}selected=g.dataset.node;if(connecting){const d=devices.find(x=>x.id===selected);if(!connectFrom){connectFrom=selected;status.textContent=d.name+' seçildi. Şimdi bağlanacak ikinci cihazı seç.'}else if(connectFrom!==selected){if(!links.some(l=>(l.a===connectFrom&&l.b===selected)||(l.b===connectFrom&&l.a===selected)))links.push({a:connectFrom,b:selected});connectFrom=null;connecting=false;root.querySelector('[data-network-connect]').setAttribute('aria-pressed','false');status.textContent='Bağlantı eklendi.'}}render()})});
 if(selected&&byId.has(selected))renderProperties(byId.get(selected));else props.innerHTML='<div class="network-empty"><b>Cihaz özellikleri</b><p>Düzenlemek için çalışma alanında bir cihaz seç.</p></div>';
}
function renderProperties(d){
 const ports=d.kind==='switch'||d.kind==='router';
 props.innerHTML='<div class="net-props-head"><span>'+kinds[d.kind][0]+'</span><button type="button" data-net-delete>Sil</button></div><label>Cihaz adı<input data-field="name" value="'+esc(d.name)+'"></label><label>Görev / açıklama<input data-field="role" value="'+esc(d.role)+'"></label><div class="net-props-rule">IPv4 yapılandırması</div><label>IP adresi<input data-field="ip" inputmode="decimal" value="'+esc(d.ip)+'" placeholder="192.168.1.10"></label><label>Alt ağ maskesi<input data-field="mask" inputmode="decimal" value="'+esc(d.mask)+'" placeholder="255.255.255.0"></label><label>Ağ geçidi<input data-field="gateway" inputmode="decimal" value="'+esc(d.gateway)+'" placeholder="192.168.1.1"></label>'+(ports?'<label>Port sayısı<input data-field="ports" type="number" min="1" max="48" value="'+esc(d.ports)+'"></label>':'')+'<label>Not<textarea data-field="note" rows="3">'+esc(d.note)+'</textarea></label><small>Statik IPv4 ayarları. DHCP sunucusu kullanıyorsan cihazları aynı alt ağda tut.</small>';
 props.querySelectorAll('[data-field]').forEach(el=>el.addEventListener('input',()=>{d[el.dataset.field]=el.value;if(el.dataset.field==='name'||el.dataset.field==='ip')renderNodesOnly()}));
 props.querySelector('[data-net-delete]').onclick=()=>{devices=devices.filter(x=>x.id!==d.id);links=links.filter(l=>l.a!==d.id&&l.b!==d.id);selected=null;render()};
}
function renderNodesOnly(){const d=devices.find(x=>x.id===selected);if(!d)return;const g=canvas.querySelector('[data-node="'+d.id+'"]');if(g){g.querySelector('.net-device-name').textContent=d.name;g.querySelector('.net-device-ip').textContent=d.ip||'IP yapılandırılmadı'}}
canvas.addEventListener('pointermove',e=>{if(!drag)return;const p=canvas.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const pt=p.matrixTransform(canvas.getScreenCTM().inverse()),d=devices.find(x=>x.id===drag.id);if(!d)return;d.x=Math.max(4,pt.x-drag.dx);d.y=Math.max(4,pt.y-drag.dy);drag.moved=true;render()});\ncanvas.addEventListener('pointerup',()=>{if(drag?.moved)suppressClick=true;drag=null});\nfunction show(){
 root.body.classList.add('dashboard-open');homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=true});page.hidden=false;dashboard.scrollTop=0;render();
}
function hide(){page.hidden=true;homeParts.forEach(sel=>{const el=dashboard.querySelector(sel);if(el)el.hidden=false});dashboard.scrollTop=0}
function check(){
 const errors=[],seen=new Map();
 devices.forEach(d=>{if(d.kind==='switch'&&!d.ip)return;if(!validIp(d.ip))errors.push(d.name+': geçerli bir IPv4 adresi gir.');else if(seen.has(d.ip))errors.push(d.name+' ve '+seen.get(d.ip)+': IP adresi çakışıyor.');else seen.set(d.ip,d.name);if(d.ip&&!validIp(d.mask))errors.push(d.name+': alt ağ maskesi geçersiz.');if(d.gateway&&!validIp(d.gateway))errors.push(d.name+': ağ geçidi geçersiz.')});
 links.forEach(l=>{if(!devices.some(d=>d.id===l.a)||!devices.some(d=>d.id===l.b))errors.push('Bir bağlantının cihazı bulunamadı.')});
 status.textContent=errors.length?'Denetim: '+errors.join(' '):'Denetim tamam: '+devices.length+' cihaz, '+links.length+' bağlantı. Temel IP çakışması veya biçim hatası bulunmadı.';
 status.classList.toggle('has-errors',!!errors.length);
}
function validIp(v){if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(v||''))return false;return v.split('.').every(n=>+n>=0&&+n<=255)}
function example(){devices=[];links=[];selected=null;seq=0;const r=add('router',45,185),sw=add('switch',260,185),p1=add('pc',485,65),p2=add('pc',485,185),srv=add('server',485,305);links=[{a:r.id,b:sw.id},{a:sw.id,b:p1.id},{a:sw.id,b:p2.id},{a:sw.id,b:srv.id}];selected=null;render();status.textContent='Örnek ofis ağı hazır. Cihazları sürükle, seçip ayarlarını düzenle.'}
function save(){try{localStorage.setItem('dts-network-workshop',JSON.stringify({devices,links,seq}));status.textContent='Ağ taslağı bu tarayıcıya kaydedildi.'}catch{status.textContent='Tarayıcı depolaması kullanılamadı.'}}
function load(){try{const x=JSON.parse(localStorage.getItem('dts-network-workshop')||'null');if(x&&Array.isArray(x.devices)&&Array.isArray(x.links)){devices=x.devices;links=x.links;seq=x.seq||devices.length;selected=null;return true}}catch{}return false}
function csv(){const rows=[['Cihaz','Tür','Görev','IP','Alt ağ maskesi','Ağ geçidi','Port sayısı','Not'],...devices.map(d=>[d.name,kinds[d.kind]?.[0],d.role,d.ip,d.mask,d.gateway,d.ports,d.note])];const text=rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n');const a=root.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'}));a.download='network-plani.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
root.addEventListener('click',e=>{
 if(e.target.closest('[data-open-network]')){show();return}
 if(e.target.closest('[data-network-back]')){hide();return}
 const addButton=e.target.closest('[data-network-add]');if(addButton){add(addButton.dataset.networkAdd);status.textContent=kinds[addButton.dataset.networkAdd][0]+' eklendi. Özelliklerini sağ panelden düzenle.';return}
 if(e.target.closest('[data-network-connect]')){connecting=!connecting;connectFrom=null;e.target.closest('[data-network-connect]').setAttribute('aria-pressed',String(connecting));status.textContent=connecting?'Bağlamak istediğin ilk cihazı seç.':'Bağlantı modu kapatıldı.';render();return}
 if(e.target.closest('[data-network-check]')){check();return}
 if(e.target.closest('[data-network-example]')){example();return}
 if(e.target.closest('[data-network-new]')){devices=[];links=[];selected=null;seq=0;status.textContent='Boş ağ çalışma alanı hazır.';render();return}
 if(e.target.closest('[data-network-save]')){save();return}
 if(e.target.closest('[data-network-export]')){csv();return}
 if(e.target.closest('#networkCanvas')&&!e.target.closest('.net-node')){selected=null;render()}
});
window.addEventListener('resize',()=>{if(!page.hidden)render()});
if(load())render();
})();