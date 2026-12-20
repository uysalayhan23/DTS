(function(root){
 'use strict';
 const norm=s=>String(s??'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').trim();
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function resolve(project,byId,id,pin){
  if(typeof id!=='string'||!id||typeof pin!=='string'||!pin)return null;
  const cs=(project?.components||[]).filter(c=>c?.id===id);if(cs.length!==1)return null;
  const ps=byId[cs[0].typeId]?.pins;if(!Array.isArray(ps)||ps.filter(p=>p?.id===pin).length!==1)return null;
  return {c:id,p:pin};
 }
 function rows(project,byId,query,selected,Ladder,filter='all',scope='auto'){
  if(!['all','wired','unwired'].includes(filter)||!['auto','selected','project'].includes(scope))return [];
  const words=norm(query).split(/\s+/).filter(Boolean);if(scope==='selected'&&!selected)return [];
  if(scope==='auto'&&!words.length&&!selected&&filter==='all')return [];
  const restrict=scope==='selected'||(scope==='auto'&&!words.length&&!!selected);
  const counts=new Map(),identities=new Map();
  for(const c of project?.components||[])identities.set(c?.id,(identities.get(c?.id)||0)+1);
  for(const w of project?.wires||[]){if(w?.probeLead||w?.mechanical||w?.role==='MECHANICAL')continue;for(const e of [w?.from,w?.to])if(e?.c&&e?.p){const k=JSON.stringify([e.c,e.p]);counts.set(k,(counts.get(k)||0)+1)}}
  const result=[];
  for(const c of project?.components||[]){if(!c||typeof c.id!=='string'||!c.id||identities.get(c.id)!==1||(restrict&&c.id!==selected))continue;
   const d=byId[c.typeId];if(!d||!Array.isArray(d.pins))continue;
   const plc=!!Ladder?.supportedPLC?.(d);let di=0,qo=0;
   const pinIds=new Map();for(const p of d.pins)pinIds.set(p?.id,(pinIds.get(p?.id)||0)+1);
   for(const p of d.pins){if(!p||typeof p.id!=='string'||!p.id||pinIds.get(p.id)!==1)continue;
    const operand=plc?(p.signalType==='DI'?'I'+(++di):p.signalType==='DO'?'Q'+(++qo):''):'';
    const device=norm([c.ref,c.label,d.name,d.model].filter(Boolean).join(' '));const exact=[p.id,p.label,p.signalType,operand].map(norm).filter(Boolean);
    // Terminal-shaped tokens match exact identifiers, not I1 within I10.
    if(!words.every(w=>exact.includes(w)||(!/^[a-z]*\d|^\d|[:+−-]/.test(w)&&device.includes(w))||norm(c.ref)===w))continue;
    const wires=counts.get(JSON.stringify([c.id,p.id]))||0;
    if((filter==='wired'&&!wires)||(filter==='unwired'&&wires))continue;
    result.push({component:c.id,ref:String(c.ref||c.label||d.name||c.id),pin:p.id,label:String(p.label||p.id),type:String(p.signalType||''),operand,wires});
   }
  }
  return result;
 }
 function page(list,index=0){
  const total=list.length,pages=Math.ceil(total/100),safe=Number.isSafeInteger(index)&&index>=0?index:0;
  const current=Math.min(safe,Math.max(0,pages-1)),offset=current*100;
  return {rows:list.slice(offset,offset+100),index:current,pages,total,start:total?offset+1:0,end:Math.min(offset+100,total)};
 }
 function markup(list,pending,disabled,index=0){
  const result=page(list,index);
  if(!list.length)return '<small>Terminal bulunamadı. Cihaz adı veya tam terminal kimliği yazın.</small>';
  return '<small>'+result.start+'–'+result.end+' / '+result.total+' terminal</small>'+result.rows.map(r=>{const active=pending?.c===r.component&&pending?.p===r.pin;return '<button type="button" data-terminal-component="'+esc(r.component)+'" data-terminal-pin="'+esc(r.pin)+'" aria-pressed="'+active+'"'+(disabled?' disabled':'')+'><strong>'+esc(r.ref)+' · '+esc(r.pin)+'</strong><span>'+esc([r.label!==r.pin?r.label:'',r.type,r.operand?'Ladder '+r.operand:'',r.wires+' kablo'].filter(Boolean).join(' · '))+'</span></button>'}).join('');
 }
 const api={resolve,rows,page,markup};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSTerminalNavigator=api;
})(typeof window==='undefined'?globalThis:window);
