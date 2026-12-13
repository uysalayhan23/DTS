/* SEC-06H: reference-only module comparison and live-model training tasks. */
(function(root){'use strict';
const potter='https://www.pottersignal.com/addressable-fire-alarm-system/fire-alarm-modules',hochiki='https://web.hochikieurope.com/en-gb/knowledge-base/miou-chq-fio-replacement-eight-input-output-chq-pcm';
const references=Object.freeze([
 ['DIM','Potter PAD100-DIM','İki ayrı izleme girişi.',potter,'Sanal giriş modülü tek girişlidir; çift kanal emülasyonu yok.'],
 ['MIM','Potter PAD100-MIM','Kompakt mikro giriş modülü.',potter,'Boyut ve donanım bağlantısı aktarılmadı.'],
 ['SIM','Potter PAD100-SIM','Tek giriş modülü.',potter,'Sanal giriş modülü yalnız işlev benzetimidir.'],
 ['SOM','Hochiki CHQ-SOM','Tek kuru kontak çıkışı.',hochiki,'Sanal röle modülü üretici ürünü değildir.'],
 ['DOM','Hedef ürün eşleşmesi belirsiz','Honeywell VARIODYN D1 DOM4-8, ayrı sesli alarm sistemine ait dijital çıkış modülüdür.','https://www.hls-turkey.com/tr-tr/business/public-address-and-voice-alarm-systems/products/variodyn-d1/digital-output-module-dom/583361-22','DOM4-8 bir loop röle modülü olarak sunulmaz. Kastedilen DOM modeli doğrulanmadı.'],
 ['SCI','Hochiki SCI donanımlı ürün ailesi','Kısa devreyi sınırlama işlevi.','https://www.hochikieurope.com/product/our-sci-enabled-products','Sanal izolatör ideal modeldir; üretici protokolü değildir.']
].map(([term,model,role,url,limit])=>Object.freeze({term,model,role,url,limit,simulationEnabled:false,pinGeometry:null})));
const roles={S1:'Gözetim / giriş devresi, birinci bağımsız uç',S2:'Gözetim / giriş devresi, ikinci bağımsız uç',K1:'Sanal röle komut kontağı, birinci uç',K2:'Sanal röle komut kontağı, ikinci uç',CMD1:'Harici ekipman komut girişi, birinci uç',CMD2:'Harici ekipman komut girişi, ikinci uç',FB1:'Ayrı geri bildirim kontağı, birinci uç',FB2:'Ayrı geri bildirim kontağı, ikinci uç',C1:'Kuru kontak, birinci uç',C2:'Kuru kontak, ikinci uç',R1:'Direnç bağlantısı, birinci uç',R2:'Direnç bağlantısı, ikinci uç'};
function atlas(m,p,id){const d=p.devices.find(x=>x.id===id);if(!d)return null;return {id:d.id,type:d.type,name:m.catalog[d.type].name,terminals:Object.keys(m.pinLayout(d)).map(pin=>{const hits=m.terminalConnections(p,id,pin);return {pin,role:roles[pin]||(pin.startsWith('IN')?'Sanal hat girişi':pin.startsWith('OUT')?'Sanal hat çıkışı':pin.startsWith('RETURN')?'Sanal loop dönüşü':'Sanal model bağlantı ucu'),connections:hits.length,broken:hits.filter(x=>x.broken).length};})};}
// Ignore display coordinates and transient contact/feedback/alarm state, but retain
// every configured device, address, group, cable end and fault-injection flag.
function signature(p){return JSON.stringify({devices:p.devices.map(({x,y,closed,feedback,...rest})=>rest).sort((a,b)=>a.id.localeCompare(b.id)),cables:p.cables.slice().sort((a,b)=>a.id.localeCompare(b.id))});}
const steps=Object.freeze({input:Object.freeze(['A kablosunun eksik ikinci ucunu C2 terminaline bağla; normal gözetimi doğrula.','Kuru kontağı etkinleştir; giriş alarmını gözle.','Kontağı geri al ve paneli resetle.']),feedback:Object.freeze(['C kablosunun eksik ilk ucunu FB1 terminaline bağla; pasif geri bildirimi doğrula.','Kuru kontağı etkinleştir; komut aktif, geri bildirim henüz OFF olmalı.','Harici ekipmanın ayrı geri bildirimini ON yap; uyumu gözle.'])});
function start(m,kind){if(!Object.hasOwn(steps,kind))throw Error('Bilinmeyen eğitim görevi');const project=m.trainingCircuit('fan'),expected=signature(project);m.disconnectEnd(project,kind==='input'?'A':'C',kind==='input'?1:0,'b');return {project,task:{kind,project,expected,phase:0}};}
function observe(t,m,p,s,running){if(!t)return 0;if(!running||t.project!==p||signature(p)!==t.expected||!s.loop?.closed||!s.loop.topologyValid){t.phase=0;return 0;}const input=s.loop.devices.find(x=>x.id==='I'),plant=s.loop.plants?.find(x=>x.id==='V'),normal=input?.supervisionState==='normal'&&input.signalState==='off'&&!s.alarm&&plant?.feedback==='off'&&!plant.commanded,active=input?.active===true&&input.supervisionState==='alarm'&&s.alarm&&plant?.commanded===true;
 if(t.kind==='input'){if(t.phase===0&&normal&&!s.faults.length)t.phase=1;else if(t.phase===1&&active)t.phase=2;else if(t.phase===2&&normal&&!s.faults.length)t.phase=3;}
 else if(t.kind==='feedback'){if(t.phase===0&&normal&&!s.faults.length)t.phase=1;else if(t.phase===1&&active&&plant.feedback==='off')t.phase=2;else if(t.phase===2&&active&&plant.feedback==='on'&&plant.timingStatus==='matched'&&!s.faults.length)t.phase=3;}
 return t.phase;
}
const api={references,atlas,start,observe,steps};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSFireEducation=api;
})(typeof window==='undefined'?globalThis:window);
