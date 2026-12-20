(function(root){
 'use strict';
 // Pure read-only PLC/Ladder watch. No project mutation, simulation commands or fake I/O.
 const Ladder=typeof module==='object'&&module.exports?require('./ladder-runtime.js'):root.DTSLadderRuntime;
 const Editor=typeof module==='object'&&module.exports?require('./ladder-editor.js'):root.DTSLadderEditorBootstrap;
 const Monitor=typeof module==='object'&&module.exports?require('./ladder-monitor.js'):root.DTSLadderMonitor;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const validInputs=d=>(d?.pins||[]).filter(p=>p.signalType==='DI');
 const validOutputs=d=>(d?.pins||[]).filter(p=>p.signalType==='DO');
 function choices(project,byId){
  return (project?.components||[]).filter(c=>{
   const d=byId?.[c.typeId];
   return Ladder?.supportedPLC?.(d)===true;
  });
 }
 function read(editor,id){
  const project=editor?.getProject?.(),supported=choices(project,editor?.byId);
  const cpu=supported.find(c=>c.id===id)||supported[0];
  if(!cpu)return {available:supported,live:false,message:'Doğrulanmış Ladder PLC bulunamadı.',rungs:[]};
  const d=editor.byId[cpu.typeId],program=cpu.ladderProgram;
  const limits={inputCount:validInputs(d).length,outputCount:validOutputs(d).length};
  const valid=cpu.plcProgram==='dts-ladder-v1'&&Ladder?.validate?.(program,limits)?.ok===true;
  const io=Monitor.snapshot(cpu,d,editor.running,valid);
  const rows=valid?Editor.monitorRows(program,program,cpu._dtsLadderTraces,editor.running,cpu.plcProgram,cpu._plcRuntime?.powered,cpu._dtsLadderError,cpu._plcRuntime?.program,limits,io.live):[];
  const live=valid&&io.live===true&&rows.length===program.rungs.length&&rows.every(r=>Array.isArray(r.pathStates));
  // Only expose real physical DI and validated scan values while native scan is healthy.
  const values=live?{...(cpu._dtsLadderMemory?.values||{})}:null;
  if(live)validInputs(d).forEach((p,i)=>{values['I'+(i+1)]=io.inputs[i].value===true});
  return {available:supported,cpu,program,rows,live,valid,values,io,limits,
   message:!valid?'Önce geçerli Ladder programını kaydedin.':!live&&io.live?'PLC Network izleme doğrulanamadı.':io.message};
 }
 function contactState(contact,values,live){
  if(!live||!contact||!values||!Object.prototype.hasOwnProperty.call(values,contact.ref))return null;
  const bit=values[contact.ref]===true;
  return contact.type==='NC'?!bit:bit;
 }
 function rungHtml(rung,row,values,live,i){
  const paths=Array.isArray(rung.paths)?rung.paths:[];
  // Reject stale/contradictory scan traces; this is read-only visualization.
  const traceReady=live&&Array.isArray(row?.pathStates)&&row.pathStates.length===paths.length&&
   row.pathStates.every(v=>typeof v==='boolean')&&typeof row.active==='boolean'&&
   typeof row.value==='boolean'&&row.active===row.pathStates.some(Boolean);
  const pathMarkup=paths.map((path,pi)=>{
   const pathOn=traceReady&&row.pathStates[pi]===true;
   // Current on a lower parallel branch flows through both shared vertical buses.
   const bridgeOn=traceReady&&pi>0&&row.pathStates.slice(pi).some(Boolean);
   const bridge=pi?'<div class="dts-watch-parallel-bridge'+(bridgeOn?' is-on':'')+'" aria-hidden="true"></div>':'';
   const wireClass='dts-watch-segment'+(pathOn?' is-on':'');
   const contacts=path.length?path.map((contact,index)=>{
    // Final scan memory can include Q/M/T/C writes from *later* networks.
    // A true native path trace proves every contact conducted at this rung;
    // an inactive path cannot prove the earlier internal-bit state.
    const internal=/^[QMTC][1-9][0-9]*$/.test(String(contact.ref||''));
    const on=!traceReady?null:pathOn?true:internal?null:contactState(contact,values,live);
    const onClass=on===true?'is-on':on===false?'is-off':'is-unknown';
    const sym=contact.type==='NC'?'|/|':'| |';
    return (index?'<span class="'+wireClass+'" aria-hidden="true"></span>':'')+
     '<span class="dts-watch-contact '+onClass+'" data-ref="'+esc(contact.ref)+'" aria-label="'+esc(contact.ref+' '+contact.type+(on===null?' bilinmiyor':on?' iletimde':' açık'))+'"><span>'+sym+'</span><b>'+esc(contact.ref)+'</b></span>';
   }).join(''):'<span class="dts-watch-empty">Boş · açık devre</span>';
   return bridge+'<div class="dts-watch-path '+(pathOn?'is-on':'')+'" data-path="'+i+':'+pi+'">'+
    '<span class="dts-watch-rail left" aria-hidden="true"></span>'+(pi?'<small>VEYA</small>':'')+
    '<span class="'+wireClass+' start" aria-hidden="true"></span>'+contacts+
    '<span class="'+wireClass+' tail" aria-hidden="true"></span>'+
    '<span class="dts-watch-rail right" aria-hidden="true"></span></div>';
  }).join('');
  const coil=rung.coil||{},coilOn=traceReady&&coil.type!=='NOP'&&row.value===true,
   flowOn=traceReady&&coil.type!=='NOP'&&row.active===true;
  const ref=coil.type==='NOP'?'Çıkış yok':(coil.ref||'?');
  const value=traceReady?Editor.signalText(row):'—';
  return '<article class="dts-watch-network" data-network="'+esc(rung.id)+'">'+
   '<header><strong>Network '+(i+1)+'</strong><span>'+(traceReady?(row.active?'Akış var':'Bekliyor'):'Canlı veri yok')+'</span></header>'+
   '<div class="dts-watch-circuit"><div class="dts-watch-paths">'+pathMarkup+'</div>'+
   '<span class="dts-watch-output-wire '+(flowOn?'is-on':'')+'" aria-hidden="true"></span>'+
   '<div class="dts-watch-result '+(coilOn?'is-on':flowOn?'is-flowing':'')+'"><small>'+esc(coil.type||'NOP')+'</small><strong>'+esc(ref)+'</strong><span>'+esc(value)+'</span></div></div>'+
   (rung.comment?'<p>'+esc(rung.comment)+'</p>':'')+'</article>';
 }
 function matches(r,i,query){
  const q=String(query??'').trim().normalize('NFKC');if(!q)return true;
  const address=q.toUpperCase();
  if(/^[IQMTC][0-9]+$/.test(address))return r.coil?.ref===address||r.paths.some(path=>path.some(c=>c.ref===address));
  const network=/^(?:network\s*|ağ\s*|)[0-9]+$/i;
  if(network.test(q))return Number(q.match(/[0-9]+$/)[0])===i+1;
  return String(r.comment??'').normalize('NFKC').toLocaleLowerCase('tr-TR').includes(q.toLocaleLowerCase('tr-TR'))||String(r.id??'').toUpperCase()===address;
 }
 function markup(view,{activeOnly=false,query=''}={}){
  if(!view?.cpu)return '<p class="dts-watch-note">'+esc(view?.message||'PLC bulunamadı')+'</p>';
  // A valid program and a validated native scan are separate gates.
  const live=view.live===true,io=view.io;
  const safeIo=io&&{...io,message:live&&io.live===true?io.message:view.message,live:live&&io.live===true,inputs:io.inputs.map(x=>({...x,value:live&&io.live===true?x.value:null})),outputs:io.outputs.map(x=>({...x,value:live&&io.live===true?x.value:null}))};
  const ioCount=(items,label)=>live&&safeIo?.live?items.filter(x=>x.value===true).length+'/'+items.length+' '+label:'— '+label;
  const ioHtml=safeIo?'<section class="dts-watch-io"><div class="dts-watch-counts">'+ioCount(safeIo.inputs,'giriş')+' · '+ioCount(safeIo.outputs,'çıkış')+'</div>'+Monitor.markup(safeIo)+'</section>':'';
  if(view.valid===false||!view.program||!Array.isArray(view.program.rungs))return '<p class="dts-watch-note">'+esc(view.message)+'</p>'+ioHtml;
  const rows=view.program.rungs.map((r,i)=>({r,i,row:view.rows[i]})),visible=rows.filter(x=>matches(x.r,x.i,query)&&(!live||!activeOnly||x.row?.active===true||x.row?.value===true));
  return '<div class="dts-watch-status '+(live?'is-live':'')+'" role="status">'+esc(live?'● Canlı · proje butonlarını kullanabilirsiniz':view.message)+'</div>'+ioHtml+
    '<p class="dts-watch-counts">'+visible.length+'/'+rows.length+' Network'+(activeOnly&&!live?' · Filtre için canlı veri bekleniyor':'')+'</p>'+
    (visible.length?visible.map(({r,row,i})=>rungHtml(r,row,view.values,live,i)).join(''):'<p class="dts-watch-note">'+(String(query).trim()?'Aramaya uygun Network yok.':'Etkin Network yok.')+'</p>');
 }
 function init(doc=root.document,editor=root.DTSEditor){
  const button=doc?.getElementById?.('dtsLadderWatchBtn');
  if(!button||!editor||!Ladder||!Editor||!Monitor)return false;
  if(button.dataset.ready)return true;
  button.dataset.ready='1';
  const panel=doc.createElement('aside');panel.id='dtsLadderWatch';panel.className='dts-ladder-watch';panel.hidden=true;
  panel.setAttribute('aria-label','Canlı Ladder program izleme');
  panel.innerHTML='<header class="dts-watch-heading"><strong>◉ Canlı Ladder</strong><button type="button" data-watch="close" aria-label="İzleme penceresini kapat">×</button></header><div class="dts-watch-toolbar"><label>PLC <select id="dtsWatchCPU" aria-label="İzlenen PLC"></select></label><label class="dts-watch-filter"><input type="checkbox" id="dtsWatchActiveOnly"> Yalnız etkin Network</label><label class="dts-watch-search">Ara <input type="search" id="dtsWatchQuery" aria-label="Network, PLC adresi veya açıklama ara" placeholder="I1, Q2, Network 3…" maxlength="100" autocomplete="off"></label></div><div class="dts-watch-body" aria-live="off"></div>';
  doc.body.appendChild(panel);
  const body=panel.querySelector('.dts-watch-body'),select=panel.querySelector('#dtsWatchCPU'),filter=panel.querySelector('#dtsWatchActiveOnly'),search=panel.querySelector('#dtsWatchQuery');
  let timer=null,id=null,lastKey=null,location=null;
  function refresh(){
   if(panel.hidden)return;
   const v=read(editor,id);
   if(v.cpu)id=v.cpu.id;
   const options=v.available.map(c=>[c.id,c.ref||c.label||editor.byId[c.typeId].name]);
   const optionKey=JSON.stringify(options);
   if(select.dataset.options!==optionKey){select.innerHTML=options.map(([key,label])=>'<option value="'+esc(key)+'">'+esc(label)+'</option>').join('');select.dataset.options=optionKey}
   select.value=id||'';
   const key=JSON.stringify([id,v.live,v.valid,v.message,v.program,v.rows,v.values,v.io,filter.checked,search?.value||'']);
   if(key!==lastKey){const scroll=body.scrollTop;lastKey=key;body.innerHTML=markup(v,{activeOnly:filter.checked,query:search?.value||''});body.scrollTop=scroll}
  }
  function open(requested){
   if(panel.hidden){panel.hidden=false;button.setAttribute('aria-pressed','true')}
   if(typeof requested==='string')id=requested;
   lastKey=null;refresh();
   if(timer===null)timer=root.setInterval(refresh,160);
   return true;
  }
  function close(){location=null;panel.hidden=true;button.setAttribute('aria-pressed','false');if(timer!==null){root.clearInterval(timer);timer=null}lastKey=null}
  button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>panel.hidden?open():close());
  panel.addEventListener('click',e=>{if(e.target.closest?.('[data-watch="close"]'))close()});
  select.addEventListener('change',()=>{id=select.value;lastKey=null;refresh()});
  filter.addEventListener('change',()=>{lastKey=null;refresh()});
  search?.addEventListener('input',()=>{lastKey=null;refresh()});
  // Drag only the header; no full-page backdrop, focus trap or interception of circuit controls.
  const heading=panel.querySelector('.dts-watch-heading');
  heading.addEventListener('pointerdown',e=>{
   if(location||e.button!==0||e.target.closest?.('button'))return;
   e.preventDefault();
   const box=panel.getBoundingClientRect(),dx=e.clientX-box.left,dy=e.clientY-box.top;
   location={dx,dy,pointerId:e.pointerId};try{heading.setPointerCapture?.(e.pointerId)}catch{location=null}
  });
  heading.addEventListener('pointermove',e=>{
   if(!location||location.pointerId!==e.pointerId)return;
   const x=Math.max(0,Math.min(root.innerWidth-panel.offsetWidth,e.clientX-location.dx)),y=Math.max(0,Math.min(root.innerHeight-70,e.clientY-location.dy));
   panel.style.left=x+'px';panel.style.top=y+'px';panel.style.right='auto';
  });
  const end=e=>{if(location?.pointerId===e.pointerId)location=null};heading.addEventListener('pointerup',end);heading.addEventListener('pointercancel',end);heading.addEventListener('lostpointercapture',end);
  root.DTSLadderWatch=Object.freeze({open,close,refresh,visible:()=>!panel.hidden});return true;
 }
 const api={choices,read,contactState,rungHtml,markup,init};
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root?.document)init(root.document,root.DTSEditor);
})(typeof window==='undefined'?globalThis:window);
