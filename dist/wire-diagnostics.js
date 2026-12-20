(function(root){
 'use strict';
 // Read-only structural diagnostics. Valid terminal IDs do NOT prove correct electrical behavior.
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // Endpoint identity does not depend on object key insertion order or UI metadata.
 const idValid=v=>(typeof v==='string'&&!!v.trim())||(typeof v==='number'&&Number.isFinite(v));
 const idLabel=v=>idValid(v)?String(v):'(geçersiz kimlik)';
 const own=(obj,key)=>obj!=null&&Object.prototype.hasOwnProperty.call(obj,key);
 function sameEndpoint(a,b){
  if(!a||!b)return false;
  if(a.j!=null||b.j!=null)return idValid(a.j)&&idValid(b.j)&&String(a.j)===String(b.j);
  return idValid(a.c)&&idValid(b.c)&&idValid(a.p)&&idValid(b.p)&&
   String(a.c)===String(b.c)&&String(a.p)===String(b.p);
 }
 function scan(project,byId){
  const rawComponents=project?.components;
  const componentRows=(Array.isArray(rawComponents)?rawComponents:[]).filter(c=>c&&typeof c==='object');
  const components=new Map(componentRows.filter(c=>idValid(c.id)).map(c=>[String(c.id),c]));
  const rawJunctions=project?.junctions;
  const junctionRows=Array.isArray(rawJunctions)?rawJunctions:[];
  const junctions=new Set(junctionRows.filter(j=>j&&idValid(j.id)).map(j=>String(j.id)));
  const rawWires=project?.wires;
  const issues=[],wires=Array.isArray(rawWires)?rawWires:[];
  if(rawComponents!=null&&!Array.isArray(rawComponents))
   issues.push({wire:'Bileşen',kind:'invalid-components',message:'Bileşen listesi geçersiz.'});
  if(Array.isArray(rawComponents))for(const c of rawComponents)if(!c||typeof c!=='object')
   issues.push({wire:'Bileşen',kind:'invalid-component',message:'Bileşen kaydı geçersiz.'});
  if(rawWires!=null&&!Array.isArray(rawWires))
   issues.push({wire:'Kablo',kind:'invalid-wires',message:'Kablo listesi geçersiz.'});
  if(rawJunctions!=null&&!Array.isArray(rawJunctions))
   issues.push({wire:'Düğüm',kind:'invalid-junctions',message:'Bağlantı düğümü listesi geçersiz.'});
  const seenComponents=new Set(),seenJunctions=new Set();
  for(const c of componentRows){const id=idValid(c.id)?String(c.id):'';if(!id.trim())issues.push({wire:'Bileşen',kind:'missing-component-id',message:'Bileşen kimliği eksik.'});else if(seenComponents.has(id))issues.push({wire:'Bileşen',kind:'duplicate-component-id',message:'Tekrarlı bileşen kimliği: '+id});else seenComponents.add(id)}
  for(const j of junctionRows){const id=idValid(j?.id)?String(j.id):'';if(!id.trim())issues.push({wire:'Düğüm',kind:'missing-junction-id',message:'Bağlantı düğümü kimliği eksik.'});else if(seenJunctions.has(id))issues.push({wire:'Düğüm',kind:'duplicate-junction-id',message:'Tekrarlı bağlantı düğümü kimliği: '+id});else seenJunctions.add(id)}
  function report(wire,kind,message){issues.push({wire:idValid(wire?.id)?String(wire.id):'Kablo',kind,message,...(!idValid(wire?.id)?{focusable:false}:{})})}
  function endpoint(wire,ref,side){
   if(!ref||typeof ref!=='object'){report(wire,'missing-endpoint',side+' bağlantı ucu tanımlı değil.');return false}
   if(ref.j!=null&&(ref.c!=null||ref.p!=null)){
    report(wire,'ambiguous-endpoint',side+' bağlantı ucu hem düğüm hem bileşen terminali gösteriyor.');
    return false;
   }
   if(ref.j!=null){
    if(!idValid(ref.j)||!junctions.has(String(ref.j))){report(wire,'unknown-junction',side+' bağlantı düğümü bulunamadı: '+idLabel(ref.j));return false}
    return true;
   }
   if(ref.c==null||ref.p==null){report(wire,'missing-pin',side+' bileşen veya terminal kimliği eksik.');return false}
   const c=idValid(ref.c)?components.get(String(ref.c)):undefined;
   if(!c){report(wire,'missing-component',side+' bağlı bileşen bulunamadı: '+idLabel(ref.c));return false}
   const def=typeof c.typeId==='string'&&own(byId,c.typeId)?byId[c.typeId]:undefined;
   if(!def){report(wire,'unknown-catalog',side+' bileşenin katalog modeli bulunamadı: '+idLabel(c.typeId));return false}
   if(!idValid(ref.p)||!Array.isArray(def.pins)||!def.pins.some(p=>p&&idValid(p.id)&&String(p.id)===String(ref.p))){
    report(wire,'unknown-pin',side+' terminal katalogda yok: '+idLabel(ref.p));return false}
   return true;
  }
  const seenWireIds=new Set();
  for(const wire of wires){
   if(!wire||typeof wire!=='object'){report(wire,'invalid-wire','Kablo kaydı geçersiz.');continue}
   const wireId=idValid(wire.id)?String(wire.id):'';
   if(!wireId.trim())report(wire,'missing-wire-id','Kablo kimliği eksik; benzersiz kablo kimliği gereklidir.');
   else if(seenWireIds.has(wireId))report(wire,'duplicate-wire-id','Aynı kablo kimliği birden fazla kez kullanılmış: '+wireId);
   else seenWireIds.add(wireId);
   const a=endpoint(wire,wire.from,'Başlangıç'),b=endpoint(wire,wire.to,'Bitiş');
   if(a&&b&&sameEndpoint(wire.from,wire.to))report(wire,'same-endpoint','Kablo aynı uca dönüyor; bağlantıyı kontrol edin.');
  }
  return {total:issues.length,checked:wires.length,issues:issues.slice(0,16),truncated:issues.length>16};
 }
 // Use the same static conductor classifier as the actual editor, on a copy.
 // Never mutate the active circuit, its color locks, or the simulation state.
 function scanDesign(project,byId,lines){
  const report=scan(project,byId);
  const blocked=reason=>({...report,electrical:{status:'BLOCKED',total:null,wireIds:[],issues:[],reason}});
  if(project?.workspaceMode==='panel')return blocked('Pano için şema hat analizi uygulanmaz.');
  if(report.total)return blocked('Önce bağlantı kimliği sorunlarını düzeltin.');
  if(!lines||typeof lines.synchronize!=='function')return blocked('Hat analizörü kullanılamıyor.');
  try{
   // The native net keys require non-empty string IDs; legacy numeric records
   // must not appear CLEAR when the analyzer cannot identify them reliably.
   const copy=JSON.parse(JSON.stringify(project));
   const strict=v=>typeof v==='string'&&!!v.trim();
   if(!Array.isArray(copy.components)||!Array.isArray(copy.wires)||!Array.isArray(copy.junctions)||
    copy.components.some(c=>!strict(c.id)||!strict(c.typeId)||!own(byId,c.typeId)||!Array.isArray(byId[c.typeId]?.pins)||byId[c.typeId].pins.some(p=>!strict(p?.id)))||
    copy.junctions.some(j=>!strict(j.id))||copy.wires.some(w=>!strict(w.id)||[w.from,w.to].some(r=>r.j!=null?!strict(r.j):!strict(r.c)||!strict(r.p))))return blocked('Hat analizinin gerektirdiği katalog veya kimlik biçimi doğrulanamadı.');
   const warnings=lines.synchronize(copy,byId);
   if(!Array.isArray(warnings)||warnings.some(n=>!Array.isArray(n?.wires)))return blocked('Hat analizörü geçerli sonuç vermedi.');
   const wireIds=new Set(),issues=[];
   for(const net of warnings){
    const roles=[...(net.roles||[])],domains=[...(net.domains||[])];
    const reason=roles.length>1?'Çakışan hat rolleri: '+roles.join(' / '):domains.length>1?'Ayrı besleme alanları doğrudan birleşiyor.':'Statik hat/polarite veya devreye özel bağlantı çakışması.';
    for(const wire of net.wires){if(!strict(wire?.id)||wireIds.has(wire.id))continue;wireIds.add(wire.id);if(issues.length<16)issues.push({wire:wire.id,kind:'electrical-net-conflict',message:reason})}
   }
   return {...report,electrical:{status:warnings.length?'CONFLICT':'CLEAR',total:warnings.length,wireIds:[...wireIds],issues}};
  }catch{return blocked('Hat analizörü bu projeyi tamamlayamadı.');}
 }
 function electricalMarkup(report){
  if(!report)return '';
  const head='<h4>Statik elektriksel hat denetimi</h4>';
  if(report.status==='BLOCKED')return head+'<p>Elektriksel hat denetimi yapılamadı: '+esc(report.reason)+'</p>';
  const note='<small>Bu sonuç dinamik kısa devre, fiziksel güvenlik veya üretici kabulü değildir.</small>';
  if(report.status==='CLEAR')return head+'<p class="dts-wire-audit-ok">Statik hat analizinde çakışma bulunmadı.</p>'+note;
  const rows=report.issues.map(x=>'<li><button type="button" data-audit-wire="'+esc(x.wire)+'" title="Şemada kabloyu işaretle">'+esc(x.wire)+'</button>: '+esc(x.message)+'</li>').join('');
  return head+'<p><strong>'+report.total+' çakışan bağlantı ağı</strong> · '+report.wireIds.length+' kablo. Devre değiştirilmedi.</p>'+(rows?'<ul>'+rows+'</ul>':'')+(report.wireIds.length>report.issues.length?'<small>İlk 16 kablo listelendi; tüm etkilenen kablolar işaretlendi.</small>':'')+note;
 }
 function structuralMarkup(report){
  if(!report)return '';
  if(!report.total)return '<p class="dts-wire-audit-ok">Kayıtlı '+report.checked+' kablonun bileşen ve terminal kimlikleri tanınıyor. Bu, elektriksel doğruluk veya güvenlik kabulü değildir.</p>';
  const detail=report.issues.map(x=>{
   const label=esc(x.wire),msg=esc(x.message);
   // Device/node identity errors are not wire objects; never create a fake wire-focus button.
   const focus=x.focusable===false||['duplicate-component-id','missing-component-id','invalid-component','invalid-components','duplicate-junction-id','missing-junction-id','invalid-junctions','invalid-wire','invalid-wires','missing-wire-id'].includes(x.kind)
    ?'<strong>'+label+'</strong>'
    :'<button type="button" data-audit-wire="'+label+'" title="Şemada kabloyu işaretle">'+label+'</button>';
   return '<li>'+focus+': '+msg+'</li>';
  }).join('');
  return '<p><strong>'+report.total+' referans sorunu</strong> bulundu. Kablolar değiştirilmedi.</p><ul>'+detail+'</ul>'+
   (report.truncated?'<small>İlk 16 sorun gösterildi; yeniden kontrol edin.</small>':'');
 }
 function markup(report){return structuralMarkup(report)+electricalMarkup(report?.electrical)}
 // Visually mark only current DOM wire groups; leave wire color, endpoints and native solver untouched.
 function mark(scene,report,onlyWire=null){
  if(!scene||typeof scene.querySelectorAll!=='function')return 0;
  const nonWire=new Set(['duplicate-component-id','missing-component-id','invalid-component','invalid-components','duplicate-junction-id','missing-junction-id','invalid-junctions','invalid-wire','invalid-wires','missing-wire-id']);
  const ids=new Set((report?.issues||[]).filter(i=>i.focusable!==false&&!nonWire.has(i.kind)).map(i=>String(i.wire)));
  for(const id of report?.electrical?.wireIds||[])ids.add(String(id));
  let marked=0;
  for(const group of scene.querySelectorAll('[data-wire]')){
   const visible=ids.has(String(group.dataset?.wire))&&
    (onlyWire===null||String(group.dataset.wire)===String(onlyWire));
   group.classList.toggle('dts-wire-audit-highlight',visible);
   if(visible)marked++;
  }
  return marked;
 }
 const api=Object.freeze({scan,scanDesign,markup,mark,sameEndpoint});
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSWireDiagnostics=api;
})(typeof window==='undefined'?globalThis:window);
