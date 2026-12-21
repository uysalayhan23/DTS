(function(root){
  'use strict';
  const uid=()=> 'dts-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
  const filename=name=>{const base=(String(name||'Yeni Proje').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').replace(/[. ]+$/,'').replace(/(?:\.odsdevre)+$/i,'').replace(/[. ]+$/,'').slice(0,100)||'Yeni Proje');return (/^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³]|conin\$|conout\$)(?:[. ]|$)/i.test(base)?'_'+base:base)+'.odsdevre'};
  const CURRENT_VERSION=7,MIN_SUPPORTED_VERSION=5,LEGACY_BASELINE_VERSION=5;
  const MAX_PROJECT_BYTES=20*1024*1024;
  // Use UTF-8 byte limits for browser files and local persistence alike.
  function exceedsProjectBytes(text){
    if(typeof text!=='string'||text.length>MAX_PROJECT_BYTES)return true;
    let bytes=0;
    for(let i=0;i<text.length;i++){
      const c=text.charCodeAt(i);
      if(c<0x80)bytes++;
      else if(c<0x800)bytes+=2;
      else if(c>=0xD800&&c<=0xDBFF&&i+1<text.length&&text.charCodeAt(i+1)>=0xDC00&&text.charCodeAt(i+1)<=0xDFFF){bytes+=4;i++}
      else bytes+=3;
      if(bytes>MAX_PROJECT_BYTES)return true;
    }
    return false;
  }
  const WORKSPACE_ALIASES=Object.freeze({installation:'building',tesisat:'building',cabinet:'panel',pano:'panel','arduino-workshop':'arduino',kumanda:'control'});
  // Only finite numeric legacy IDs are valid aliases for string IDs.
  const legacyId=v=>typeof v==='number'&&Number.isFinite(v)?String(v):v;
  function canonicalShape(p){
    if(!p||typeof p!=='object'||Array.isArray(p))return p;
    const recognizable=Array.isArray(p.components)||Array.isArray(p.wires)||Array.isArray(p.devices)||Array.isArray(p.connections)||!!p.panel;
    if(!recognizable)return JSON.parse(JSON.stringify(p));
    const q=JSON.parse(JSON.stringify(p));
    // Synthesize missing legacy arrays, but never erase explicitly malformed saved collections.
    for(const key of ['components','wires','junctions','devices','connections']){
      if(q[key]!==undefined&&!Array.isArray(q[key]))throw Error('Proje '+key+' listesi geçersiz.');
    }
    // Never silently drop a non-empty legacy list in a mixed-format project.
    // Identical duplicates are compatible; conflicting lists require review.
    for(const [current,legacy] of [['components','devices'],['wires','connections']]){
      if(Array.isArray(q[current])&&Array.isArray(q[legacy])&&q[legacy].length&&
        JSON.stringify(q[current])!==JSON.stringify(q[legacy]))
        throw Error('Proje '+current+' / '+legacy+' listeleri çelişkili; veri kaybını önlemek için açılmadı.');
    }
    if(!Array.isArray(q.components))q.components=Array.isArray(q.devices)?q.devices:[];
    if(!Array.isArray(q.wires))q.wires=Array.isArray(q.connections)?q.connections:[];
    if(!Array.isArray(q.junctions))q.junctions=[];
    delete q.devices;delete q.connections;
    for(const c of q.components){
      if(!c||typeof c!=='object')continue;
      if(c.typeId===undefined&&typeof c.type==='string')c.typeId=c.type;
      if(c.id!==undefined)c.id=legacyId(c.id);
    }
    for(const j of q.junctions)if(j&&j.id!==undefined)j.id=legacyId(j.id);
    for(const w of q.wires){
      if(!w||typeof w!=='object')continue;
      if(w.id!==undefined)w.id=legacyId(w.id);
      for(const end of [w.from,w.to])if(end&&typeof end==='object'){if(end.c!==undefined)end.c=legacyId(end.c);if(end.j!==undefined)end.j=legacyId(end.j)}
    }
    // Legacy panel endpoints can refer to numeric part IDs. Normalize only
    // finite numeric component references before validating the saved graph.
    if(q.panel&&Array.isArray(q.panel.wires))for(const wire of q.panel.wires){
      for(const end of [wire?.from,wire?.to])if(end&&typeof end==='object'&&!Array.isArray(end)&&
        typeof end.c==='number'&&Number.isFinite(end.c))end.c=String(end.c);
    }
    return q;
  }
  function normalizeWorkspace(q){
    if(q.workspaceMode!=null&&typeof q.workspaceMode!=='string')throw Error('Proje çalışma alanı türü geçersiz.');
    if(Object.prototype.hasOwnProperty.call(WORKSPACE_ALIASES,q.workspaceMode))q.workspaceMode=WORKSPACE_ALIASES[q.workspaceMode];
    if(!q.workspaceMode)q.workspaceMode=q.panel?'panel':q.components.some(c=>/^arduino-/i.test(c?.typeId||''))?'arduino':'control';
    return q;
  }
  const migrations=Object.freeze({
    5:q=>{if(!Array.isArray(q.junctions))q.junctions=[];q.version=6;return q},
    6:q=>{normalizeWorkspace(q);q.version=7;return q}
  });
  // Schema versions may be legacy scalar strings, never coerced arrays or objects.
  const scalarVersion=v=>typeof v==='number'||typeof v==='string';
  function migrationPath(version){
    if(!scalarVersion(version))return [];
    const start=Number(version);if(!Number.isInteger(start))return [];
    const path=[];for(let v=start;v<CURRENT_VERSION;v++){if(typeof migrations[v]!=='function')break;path.push(v+'→'+(v+1))}
    return path;
  }
  function migrate(p){
    const q=canonicalShape(p);
    if(!q||typeof q!=='object'||Array.isArray(q))return q;
    const recognizable=Array.isArray(q.components)||Array.isArray(q.wires)||!!q.panel;
    if(!recognizable)return q;
    if(q.version!=null&&!scalarVersion(q.version))throw Error('Proje şema sürümü geçersiz.');
    let version=q.version===undefined||q.version===null?LEGACY_BASELINE_VERSION:Number(q.version);
    if(!Number.isInteger(version))throw Error('Proje şema sürümü geçersiz.');
    if(version<MIN_SUPPORTED_VERSION)throw Error('Bu proje şema sürümü artık desteklenmiyor: v'+version+'.');
    if(version>CURRENT_VERSION)throw Error('Bu proje daha yeni bir Devre Tasarım Stüdyosu sürümüyle kaydedilmiş: v'+version+'.');
    q.version=version;
    while(version<CURRENT_VERSION){
      const step=migrations[version];if(typeof step!=='function')throw Error('Eksik proje migration adımı: v'+version+'→v'+(version+1)+'.');
      step(q);if(Number(q.version)!==version+1)throw Error('Geçersiz proje migration sonucu: v'+version+'.');
      version=q.version;
    }
    normalizeWorkspace(q);
    return q;
  }
  // MQ-P1-016: legacy saved tutorial projects are user-owned files.
  // Detect the former PNP +24V / 1k pull-up branch, but NEVER rewrite it on load.
  function legacyCollectorPullup(project){
    if(!Array.isArray(project?.components)||!Array.isArray(project?.wires))return false;
    const byId=new Map(project.components.filter(c=>c&&typeof c==='object').map(c=>[c.id,c]));
    if(byId.get('g1')?.typeId!=='supply-dc-plus'||
      byId.get('s')?.typeId!=='proximity'||
      byId.get('h')?.typeId!=='lamp-green'||
      byId.get('r')?.typeId!=='resistor'||
      Number(byId.get('r')?.resistance)!==1000)return false;
    const same=(a,id,pin)=>a?.c===id&&a?.p===pin;
    const connected=(a,ap,b,bp)=>project.wires.some(w=>
      (same(w?.from,a,ap)&&same(w?.to,b,bp))||
      (same(w?.to,a,ap)&&same(w?.from,b,bp)));
    return connected('g1','P','r','1')&&connected('r','2','s','BK')&&
      connected('s','BK','h','X1')&&connected('h','X2','g1','M')&&
      connected('g1','P','s','BN')&&connected('s','BU','g1','M');
  }
  function compatibilityWarnings(project){
    if(!legacyCollectorPullup(project))return [];
    return [{
      code:'MQ-P1-016-LEGACY-PNP-PULLUP',
      message:'Eski PNP sensör devresinde 1 kΩ R1, +24 V ile BK arasındadır; sensör kapalıyken göstergeye istenmeyen akım yolu oluşturabilir. Kaydınız değiştirilmedi. Düzeltilmiş örnek için Öğretici Modu > Open Collector > 3. uygulamayı açın.'
    }];
  }
  function normalizeLegacy(p){return migrate(p)}
  function validate(p){
    // Browser storage keys stringify IDs; object/array/boolean IDs can alias unrelated drafts.
    if(p?.projectId!=null&&!(typeof p.projectId==='string'||(typeof p.projectId==='number'&&Number.isFinite(p.projectId))))
      throw Error('Proje kimliği metin veya sonlu sayı olmalıdır.');
    // Whitespace-only IDs persist successfully but disappear from the draft index.
    if(typeof p?.projectId==='string'&&p.projectId!==''&&!p.projectId.trim())
      throw Error('Proje kimliği yalnız boşluk olamaz.');
    // Reopen and save must reject the same unsupported project schema versions.
    if(p?.version!=null){
      if(!scalarVersion(p.version))throw Error('Proje şema sürümü geçersiz.');
      const version=Number(p.version);
      if(!Number.isInteger(version)||version<MIN_SUPPORTED_VERSION||version>CURRENT_VERSION)
        throw Error('Proje şema sürümü geçersiz veya desteklenmiyor.');
    }
    if(p?.workspaceMode!=null&&typeof p.workspaceMode!=='string')
      throw Error('Proje çalışma alanı türü geçersiz.');
    // A malformed name must not crash folder sorting and hide healthy projects.
    if(p?.name!=null&&typeof p.name!=='string')throw Error('Proje adı metin olmalıdır.');
    // An explicitly blank component type silently disappears from the catalog and drawing.
    if(Array.isArray(p?.components)&&p.components.some(c=>c&&typeof c.typeId==='string'&&!c.typeId.trim()))
      throw Error('Proje malzeme katalog türü boş olamaz.');
    if(!p||typeof p!=='object'||!Array.isArray(p.components)||!Array.isArray(p.wires)||!p.components.every(c=>c&&typeof c.id==='string'&&typeof c.typeId==='string')||!p.wires.every(w=>w&&w.from&&typeof w.from==='object'&&!Array.isArray(w.from)&&w.to&&typeof w.to==='object'&&!Array.isArray(w.to)))throw Error('Bu dosya geçerli bir Devre Tasarım Stüdyosu projesi değil.');
    const ids=new Set();for(const c of p.components){if(!c.id.trim()||ids.has(c.id)||['x','y','rotation'].some(k=>c[k]!==undefined&&(typeof c[k]!=='number'||!Number.isFinite(c[k])||Math.abs(c[k])>100000)))throw Error('Projedeki eleman kimliği veya konumu geçersiz.');ids.add(c.id)}
    if(p.junctions!==undefined&&(!Array.isArray(p.junctions)||p.junctions.some(j=>!j||typeof j.id!=='string'||!j.id.trim()||!Number.isFinite(j.x)||!Number.isFinite(j.y)||Math.abs(j.x)>100000||Math.abs(j.y)>100000)))throw Error('Projedeki kablo birleşim noktaları geçersiz.');
    // The junction graph is bounded like wire records; malformed huge node-only
    // imports must not bypass the project's existing 40k connection ceiling.
    if((p.junctions?.length||0)>40000)throw Error('Projede çok fazla kablo birleşim noktası var.');
    const junctionIds=new Set();for(const j of p.junctions||[]){if(junctionIds.has(j.id))throw Error('Projedeki kablo birleşim noktası kimliği tekrarlanıyor.');junctionIds.add(j.id)}
    // Legacy unnamed conductors remain readable; present wire identities must be unique.
    const wireIds=new Set();for(const w of p.wires)if(w.id!==undefined&&w.id!==null){
      if(typeof w.id!=='string'||!w.id.trim()||wireIds.has(w.id))throw Error('Projedeki kablo kimliği geçersiz veya tekrarlanıyor.');
      wireIds.add(w.id);
    }
    // A saved cable must name a terminal reference or a junction reference.
    // Empty/ambiguous endpoints were silently drawn at (0,0).
    // Validate endpoint shape and ownership. Deleted components or junctions
    // must not turn saved wires into invisible (0,0) ghost connections.
    // Legacy numeric IDs are normalized by migrate() before this check.
    const validWireEnd=end=>{
      if(!end||typeof end!=='object'||Array.isArray(end))return false;
      const hasComponent=Object.prototype.hasOwnProperty.call(end,'c');
      const hasJunction=Object.prototype.hasOwnProperty.call(end,'j');
      if(hasComponent===hasJunction)return false;
      return hasComponent?typeof end.c==='string'&&!!end.c.trim()&&
        typeof end.p==='string'&&!!end.p.trim()&&ids.has(end.c):
        typeof end.j==='string'&&!!end.j.trim()&&junctionIds.has(end.j);
    };
    if(p.wires.some(w=>!validWireEnd(w.from)||!validWireEnd(w.to)))
      throw Error('Projedeki kablo uç referansı geçersiz.');
    // A newly introduced, manufacturer-pinned NC accessory must never accept
    // generic NO terminal numbers from a hand-edited saved project. Do not
    // impose new catalog validation on legacy component IDs or old files.
    const siemensNcIds=new Set(p.components.filter(c=>c.typeId==='siemens-3rh2911-1ha01-nc').map(c=>c.id));
    if(siemensNcIds.size&&p.wires.some(w=>[w.from,w.to].some(end=>
      siemensNcIds.has(end.c)&&!['21','22'].includes(end.p))))
      throw Error('Siemens 3RH2911-1HA01 terminali 21 veya 22 olmalıdır.');
    // Malformed saved routes can reach routePoints(...manual.map(...)) and crash
    // file:/// project opening. Legacy absent/null route arrays remain supported.
    const validRoutePoints=points=>points==null||(Array.isArray(points)&&points.length<=1000&&points.every(pt=>
      pt&&typeof pt==='object'&&!Array.isArray(pt)&&Number.isFinite(pt.x)&&Number.isFinite(pt.y)&&
      Math.abs(pt.x)<=100000&&Math.abs(pt.y)<=100000));
    for(const w of p.wires){
      if(!validRoutePoints(w.points)||!validRoutePoints(w.fixedPoints))
        throw Error('Projedeki kablo güzergâhı geçersiz.');
    }
    // A panel is its own editable graph. A duplicate part or wire ID must never
    // resolve to an arbitrary object when reopening a saved panel project.
    if(p.panel!=null){
      if(typeof p.panel!=='object'||Array.isArray(p.panel))throw Error('Pano proje verisi geçersiz.');
      if(p.panel.items!==undefined&&!Array.isArray(p.panel.items))
        throw Error('Pano malzeme listesi geçersiz.');
      if(p.panel.wires!==undefined&&!Array.isArray(p.panel.wires))
        throw Error('Pano kablo listesi geçersiz.');
      // Fail closed before the panel editor clamps saved physical mm dimensions.
      for(const key of ['width','height','depth']){
        const value=p.panel[key],min=key==='depth'?100:200,max=key==='depth'?800:2400;
        if(value!=null&&(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max))
          throw Error('Pano '+key+' fiziksel ölçüsü geçersiz.');
      }
      // Explicitly corrupt saved door angles must not be silently clamped on reopening.
      const doorAngle=p.panel.doorAngle;
      if(doorAngle!=null&&(typeof doorAngle!=='number'||!Number.isFinite(doorAngle)||doorAngle<0||doorAngle>120))
        throw Error('Pano kapak açısı geçersiz.');
      // Reject corrupt rail/duct collections before panel.normalize silently discards them.
      for(const key of ['rails','ducts'])if(p.panel[key]!=null&&!Array.isArray(p.panel[key]))
        throw Error('Pano '+key+' listesi geçersiz.');
      // Apply the established schematic collection limits to the panel workspace too.
      if((p.panel.items?.length||0)>5000||(p.panel.wires?.length||0)>40000)
        throw Error('Pano projesi eğitim çalışma alanı için çok büyük.');
      // Mounting-only imports must not bypass the panel collection ceiling.
      if((p.panel.rails?.length||0)>1000||(p.panel.ducts?.length||0)>1000)
        throw Error('Pano ray/kanal sayısı eğitim çalışma alanı sınırını aşıyor.');
      const panelIds=new Set(),panelTerminalOwners=new Set();
      for(const item of p.panel.items||[]){
        const id=item?.id;
        if((typeof id!=='string'&&(typeof id!=='number'||!Number.isFinite(id)))||!String(id).trim()||
          panelIds.has(String(id)))throw Error('Pano malzeme kimliği eksik veya tekrarlı.');
        panelIds.add(String(id));
        panelTerminalOwners.add(String(id));
        // Optional legacy geometry may be absent, but an explicitly corrupt
        // coordinate or footprint must never be treated as real panel space.
        for(const key of ['x','y','w','h','depth']){
          const value=item[key];
          if(value===undefined)continue;
          if(typeof value!=='number'||!Number.isFinite(value)||Math.abs(value)>100000||
             (['w','h'].includes(key)&&value<5)||(key==='depth'&&value<0))
            throw Error('Pano malzeme geometrisi geçersiz.');
        }
        // Explicitly corrupt catalog identities cannot be rendered by the panel engine.
        // Older records without a type ID remain loadable for review.
        if(item.typeId!==undefined&&(typeof item.typeId!=='string'||!item.typeId.trim()))
          throw Error('Pano malzeme katalog türü geçersiz.');
        // Explicitly invalid mounting surfaces otherwise fail later in panel.normalize.
        if(item.mount!==undefined&&!['door','plate','rail','external'].includes(item.mount))
          throw Error('Pano malzeme montaj yüzeyi geçersiz.');
      }
      // Keep saved panel mounting identities consistent with the panel editor.
      // Wire IDs remain in their existing namespace and retain their old contract.
      const mountIds=new Set(panelIds);
      for(const kind of ['rails','ducts'])for(const part of p.panel[kind]||[]){
        const id=part?.id;
        if(typeof id!=='string'||!id.trim()||mountIds.has(id))
          throw Error('Pano ray/kanal kimliği eksik veya tekrarlı.');
        // Preserve absent legacy dimensions, but reject explicitly corrupted
        // mounting geometry before the panel renderer interprets it.
        for(const key of kind==='rails'?['x','y','length']:['x','y','width','length']){
          const value=part[key];
          if(value!==undefined&&(typeof value!=='number'||!Number.isFinite(value)||
             Math.abs(value)>100000||(['length','width'].includes(key)&&value<=0)))
            throw Error('Pano ray/kanal geometrisi geçersiz.');
        }
        if(kind==='ducts'&&part.vertical!==undefined&&typeof part.vertical!=='boolean')
          throw Error('Pano kablo kanalı yönü geçersiz.');
        mountIds.add(id);
      }
      // An explicitly selected DIN rail must still exist in this panel.
      // Legacy rail-mounted parts without a railId remain readable.
      const railIds=new Set((p.panel.rails||[]).map(r=>r.id));
      for(const item of p.panel.items||[])if(item.mount==='rail'&&item.railId!==undefined&&
         (typeof item.railId!=='string'||!railIds.has(item.railId)))
        throw Error('Pano ray montaj referansı geçersiz.');
      const panelWireIds=new Set();
      for(const wire of p.panel.wires||[]){
        if(!wire||typeof wire!=='object'||Array.isArray(wire))
          throw Error('Pano kablo kaydı geçersiz.');
        // Check saved panel endpoints before the editor dereferences from.c/to.c.
        // Keep legacy unnamed wire IDs and absent/null route arrays compatible.
        const validPanelEnd=end=>end&&typeof end==='object'&&!Array.isArray(end)&&
          typeof end.c==='string'&&!!end.c.trim()&&typeof end.p==='string'&&!!end.p.trim();
        if(!validPanelEnd(wire.from)||!validPanelEnd(wire.to)||
           (wire.from.c===wire.to.c&&wire.from.p===wire.to.p)||
           !panelTerminalOwners.has(wire.from.c)||!panelTerminalOwners.has(wire.to.c))
          throw Error('Pano kablo uç referansı geçersiz.');
        if(wire.points!=null&&(!Array.isArray(wire.points)||wire.points.length>1000||
           wire.points.some(pt=>!pt||typeof pt!=='object'||Array.isArray(pt)||
             !['plate','door'].includes(pt.surface)||!Number.isFinite(pt.x)||
             !Number.isFinite(pt.y)||Math.abs(pt.x)>10000||Math.abs(pt.y)>10000)))
          throw Error('Pano kablo güzergâhı geçersiz.');
        if(wire.id==null)continue; // Legacy unnamed panel wires remain readable.
        const id=wire.id;
        if((typeof id!=='string'&&(typeof id!=='number'||!Number.isFinite(id)))||!String(id).trim()||
          panelWireIds.has(String(id))||mountIds.has(String(id)))throw Error('Pano kablo kimliği eksik veya tekrarlı.');
        panelWireIds.add(String(id));
      }
    }
    if(p.components.length>10000||p.wires.length>40000)throw Error('Bu proje eğitim çalışma alanı için çok büyük.');return p;
  }
  // Windows text editors can prefix a valid UTF-8 .odsdevre with one BOM.
  // Preserve the original byte ceiling; strip only that leading marker.
  function parse(text){if(exceedsProjectBytes(text))throw Error('Proje dosyası 20 MB sınırını aşıyor.');return validate(migrate(JSON.parse(text.charCodeAt(0)===0xFEFF?text.slice(1):text)))}
  async function readProjectSnapshot(file){
    if(file?.size>MAX_PROJECT_BYTES)throw Error('Proje dosyası 20 MB sınırını aşıyor.');
    const text=await file.text();return {project:parse(text),text};
  }
  async function readProjectFile(file){return (await readProjectSnapshot(file)).project}
  function clean(p){return JSON.parse(JSON.stringify(p,(k,v)=>k.startsWith('_')?undefined:v))}
  const isProtected=p=>!!(p?.defaultTemplate?.id&&p.defaultTemplate.readOnly===true);
  function editableCopy(project){const p=clean(project);p.projectId=uid();if(isProtected(p)){p.sourceExample=p.defaultTemplate.id;p.name=(p.name||'Örnek')+' · Çalışma kopyam';delete p.defaultTemplate}return p}
  function create({storage=root.localStorage,indexedDB=root.indexedDB,env=root}={}){
    let dbPromise=null,directory=null,readOnlyFiles=null,permissionNeeded=false,folderChoiceEpoch=0,folderPickerRequest=0,openFileRequest=0;const handles=new Map(),indexFallback=new Map();
    const unboundKey=id=>'dts-handle-unbound:'+id;
    const readIndex=()=>{let rows=[];try{const parsed=JSON.parse(storage.getItem('dts-project-index')||'[]');if(Array.isArray(parsed))rows=parsed}catch{}const byId=new Map();for(const r of rows)if(r&&typeof r==='object'&&!Array.isArray(r)&&(typeof r.id==='string'||typeof r.id==='number')&&String(r.id).trim())byId.set(String(r.id),r);for(const r of indexFallback.values())byId.set(String(r.id),r);return [...byId.values()]};
    const readFolderIndex=()=>{try{const row=JSON.parse(storage.getItem('dts-folder-index')||'null');return row&&row.folderName===directory?.name&&Array.isArray(row.entries)?row.entries.filter(e=>e&&typeof e==='object'&&typeof e.key==='string'&&typeof e.name==='string'&&e.project&&typeof e.project==='object'):[]}catch{return []}};
    const writeFolderIndex=entries=>{try{storage.setItem('dts-folder-index',JSON.stringify({folderName:directory?.name||'',entries:entries.map(e=>({key:e.key,name:e.name,lastModified:e.lastModified||0,cached:true,project:{projectId:e.project?.projectId??'',name:e.project?.name||e.name,workspaceMode:e.project?.workspaceMode||'control',updatedAt:e.project?.updatedAt||''}}))}))}catch{}};
    const openDB=()=>{if(!indexedDB)return Promise.resolve(null);if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open('dts-projects',1);r.onupgradeneeded=()=>r.result.createObjectStore('objects');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)}).catch(()=>null);return dbPromise};
    async function db(action,key,value){const database=await openDB();if(!database)return null;return new Promise((resolve,reject)=>{const tx=database.transaction('objects',action==='get'?'readonly':'readwrite'),store=tx.objectStore('objects'),r=action==='get'?store.get(key):action==='delete'?store.delete(key):store.put(value,key);let result;r.onsuccess=()=>{result=r.result};tx.oncomplete=()=>resolve(action==='get'?result:true);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Kayıt tamamlanamadı.'))})}
    function metadata(p){return {id:p.projectId,name:p.name||'Adsız proje',workspaceMode:p.workspaceMode||'control',updatedAt:p.updatedAt||new Date().toISOString(),count:p.workspaceMode==='panel'?(p.panel?.items?.length||0):p.components.length}}
    async function put(project,{preserveUpdatedAt=false}={}){
      if(isProtected(project))return clean(project);
      validate(project);const copy=clean(project);if(copy.projectId==null||copy.projectId==='')copy.projectId=uid();if(!preserveUpdatedAt||!copy.updatedAt)copy.updatedAt=new Date().toISOString();if(exceedsProjectBytes(JSON.stringify(copy)))throw Error('Proje dosyası 20 MB sınırını aşıyor.');
      let persisted=false;try{persisted=await db('put','project:'+copy.projectId,copy)}catch{}if(!persisted)storage.setItem('dts-project:'+copy.projectId,JSON.stringify(copy));
      // Publish generated ID/timestamp only after a draft has been persisted.
      project.projectId=copy.projectId;project.updatedAt=copy.updatedAt;
      const row=metadata(copy),rows=readIndex().filter(r=>String(r.id)!==String(copy.projectId));indexFallback.set(String(copy.projectId),row);rows.unshift(row);try{storage.setItem('dts-project-index',JSON.stringify(rows))}catch{}return copy;
    }
    async function get(id){const sameId=p=>{if(p.projectId!==undefined&&p.projectId!==null&&p.projectId!==''&&String(p.projectId)!==String(id))throw Error('Taslak proje kimliği uyuşmuyor.');if(p.projectId===undefined||p.projectId===null||p.projectId==='')p.projectId=id;return p};let value,dbError=null;try{value=await db('get','project:'+id)}catch(e){dbError=e}let fromDB=null;if(value)try{fromDB=sameId(validate(migrate(value)))}catch(e){dbError=e}let raw=null,localError=null;try{raw=storage.getItem('dts-project:'+id)}catch(e){localError=e}let fromLocal=null;if(raw)try{fromLocal=sameId(parse(raw))}catch(e){localError=e}if(fromDB&&fromLocal){const dbTime=Date.parse(fromDB.updatedAt||'')||0,localTime=Date.parse(fromLocal.updatedAt||'')||0;return localTime>dbTime?fromLocal:fromDB}if(fromDB)return fromDB;if(fromLocal)return fromLocal;if(localError)throw localError;const legacy=storage.getItem('ods-project');if(legacy){try{const p=parse(legacy);if(p.projectId!=null&&String(p.projectId)===String(id))return p}catch{}}if(dbError)throw dbError;return null}
    async function hydrateIndex(){
      const recovered=new Map(),accept=value=>{try{const p=validate(migrate(value));if(p.projectId!=null&&p.projectId!==''&&String(p.projectId).trim())recovered.set(String(p.projectId),metadata(p))}catch{}};
      const database=await openDB();if(database)await new Promise(resolve=>{try{const tx=database.transaction('objects','readonly'),cursor=tx.objectStore('objects').openCursor();cursor.onsuccess=()=>{const item=cursor.result;if(!item)return;if(typeof item.key==='string'&&item.key.startsWith('project:'))accept(item.value);item.continue()};tx.oncomplete=resolve;tx.onerror=resolve;tx.onabort=resolve}catch{resolve()}});
      try{for(let i=0;i<storage.length;i++){const key=storage.key(i);if(typeof key!=='string'||!key.startsWith('dts-project:'))continue;const raw=storage.getItem(key);if(raw)try{accept(parse(raw))}catch{}}}catch{}
      for(const [id,row] of recovered)indexFallback.set(id,row);
      const rows=readIndex();try{storage.setItem('dts-project-index',JSON.stringify(rows))}catch{}return rows;
    }
    async function removeDraft(id){await db('delete','project:'+id);try{storage.removeItem?.('dts-project:'+id)}catch{}indexFallback.delete(String(id));const rows=readIndex().filter(r=>String(r.id)!==String(id));try{storage.setItem('dts-project-index',JSON.stringify(rows))}catch{}}
    async function permission(handle,mode='read',request=false){if(!handle?.queryPermission)return true;if(await handle.queryPermission({mode})==='granted')return true;return !!(request&&await handle.requestPermission({mode})==='granted')}
    async function restoreFolder(){
      const epoch=folderChoiceEpoch,restored=await db('get','directory');
      // Startup restore must not replace a folder chosen while IndexedDB/permissions were pending.
      if(epoch!==folderChoiceEpoch)return false;
      directory=restored;if(!restored)return false;
      const needsPermission=!await permission(restored);
      if(epoch!==folderChoiceEpoch||directory!==restored)return false;
      permissionNeeded=needsPermission;return !permissionNeeded;
    }
    async function chooseFolder(){
      if(!env.showDirectoryPicker)return {fallback:true};
      const request=++folderPickerRequest,epoch=folderChoiceEpoch;
      try{const chosen=await env.showDirectoryPicker({id:'dts-project-folder',mode:'readwrite'});
      // Earlier pickers and obsolete selections must never displace the latest user choice.
      if(request!==folderPickerRequest||epoch!==folderChoiceEpoch)return {cancelled:true};
      folderChoiceEpoch++;directory=chosen;readOnlyFiles=null;permissionNeeded=false;try{storage.setItem('dts-folder-index','[]')}catch{}await db('put','directory',directory);return {name:directory.name}}catch(e){if(e.name==='AbortError')return {cancelled:true};throw e}
    }
    function useFolderFiles(files){folderChoiceEpoch++;readOnlyFiles=[...files].filter(f=>/\.(odsdevre|dtsproj|json)$/i.test(f.name));directory=null;permissionNeeded=false;return readOnlyFiles.length}
    async function scan(request=false){
      const entries=[],warnings=[],scanDirectory=directory,selectionEpoch=folderChoiceEpoch;
      if(scanDirectory){
        const needsPermission=!await permission(scanDirectory,'read',request);
        // A stale scan must not change permission or cache state of a newly selected folder.
        if(directory===scanDirectory)permissionNeeded=needsPermission;
        if(needsPermission)return {entries:directory===scanDirectory?readFolderIndex().map(e=>({...e,selectionEpoch})):[],warnings,permissionNeeded:true};
        for await(const [name,handle] of scanDirectory.entries())if(handle.kind==='file'&&/\.(odsdevre|dtsproj|json)$/i.test(name)){
          try{const file=await handle.getFile();entries.push({key:name,name,project:await readProjectFile(file),handle,lastModified:file.lastModified,selectionEpoch})}catch(e){warnings.push(name+': '+e.message)}
        }
      }else if(readOnlyFiles){for(const file of readOnlyFiles)try{entries.push({key:file.webkitRelativePath||file.name,name:file.name,project:await readProjectFile(file),handle:null,lastModified:file.lastModified,selectionEpoch})}catch(e){warnings.push(file.name+': '+e.message)}}
      entries.sort((a,b)=>(a.project.name||a.name).localeCompare(b.project.name||b.name,'tr',{numeric:true}));
      if(scanDirectory&&directory===scanDirectory)writeFolderIndex(entries);
      return {entries,warnings,permissionNeeded:false};
    }
    async function remember(project,handle,lastModified,{sourceDirectory=null,revisionText=null}={}){
      if(project.projectId==null||project.projectId==='')project.projectId=uid();
      if(handle){
        const data={handle,lastModified,revisionText,...(sourceDirectory?{sourceDirectory}:{scope:'picker'})};
        handles.set(project.projectId,data);
        // The selected directory is already persisted. Folder file handles are
        // only valid within that selection and must never outlive it in IDB.
        if(!sourceDirectory){
          let persisted=false;try{persisted=await db('put','handle:'+project.projectId,data)}catch{}
          if(persisted||!indexedDB)try{storage.removeItem?.(unboundKey(project.projectId))}catch{}
        }
      }
    }
    async function readEntry(entry,request=false,{deferBinding=false}={}){
      if(!entry)throw Error('Proje kaydı bulunamadı.');
      // Direct scan results carry a folder selection too; their file handles
      // must not reopen a project after the user has switched folders.
      const ensureSelection=()=>{if(entry.selectionEpoch!==undefined&&entry.selectionEpoch!==folderChoiceEpoch)throw Error('Proje klasörü değişti; projeyi yeniden seçin.');};
      ensureSelection();
      // Cached folder cards contain no file handle. Never resolve them against
      // a different folder chosen while a permission, file or text read awaits.
      const sourceDirectory=entry.cached?directory:null,sourceEpoch=folderChoiceEpoch;
      const sameFolder=()=>sourceDirectory===directory&&sourceEpoch===folderChoiceEpoch;
      const ensureFolder=()=>{if(!sourceDirectory||!sameFolder())throw Error('Proje klasörü değişti; projeyi yeniden seçin.');};
      let handle=entry.handle||null;
      if(entry.cached)ensureFolder();
      if(!handle&&entry.cached){
        if(!await permission(sourceDirectory,'read',request))throw Error('Proje klasörünü açmak için izin gerekli.');
        ensureFolder();
        handle=await sourceDirectory.getFileHandle(entry.name);
        ensureFolder();
      }
      if(handle&&!await permission(handle,'read',request))throw Error('Proje dosyasını açmak için izin gerekli.');
      ensureSelection();
      const file=handle?await handle.getFile():null;
      ensureSelection();
      const snapshot=file?await readProjectSnapshot(file):null;
      const p=snapshot?snapshot.project:validate(migrate(clean(entry.project)));
      ensureSelection();
      if(entry.cached)ensureFolder();
      if(p.projectId==null||p.projectId==='')p.projectId=uid();
      const assertCurrent=()=>{ensureSelection();if(entry.cached)ensureFolder()};
      let published=false;
      const bind=async()=>{
      assertCurrent();if(published)throw Error('Dosya bağlantısı zaten kullanıldı.');published=true;
      if(handle&&(entry.cached||entry.selectionEpoch!==undefined)&&directory){
        // No asynchronous IDB write may publish an obsolete folder card.
        remember(p,handle,file?.lastModified??entry.lastModified,{sourceDirectory:directory,revisionText:snapshot.text});
      }else if(!handle){
        // A browser fallback import has no writable file handle. Its ID must
        // not revive an unrelated picker/folder handle with the same ID.
        const unbound={scope:'readonly'};
        handles.set(p.projectId,unbound);
        // Also guard a restart if IndexedDB rejects the tombstone write.
        try{storage.setItem(unboundKey(p.projectId),'1')}catch{}
        try{await db('put','handle:'+p.projectId,unbound)}catch{}
      }else await remember(p,handle,file?.lastModified??entry.lastModified,{revisionText:snapshot.text});
      assertCurrent();
      };
      if(deferBinding)return {project:p,assertCurrent,bind};
      await bind();return p
    }
    async function openFile({deferBinding=false}={}){
      if(!env.showOpenFilePicker)return {fallback:true};
      const request=++openFileRequest;
      try{
        const [handle]=await env.showOpenFilePicker({id:'dts-open-project',types:[{description:'Devre projesi',accept:{'application/json':['.odsdevre','.dtsproj','.json']}}]});
        if(request!==openFileRequest)return {cancelled:true};
        const file=await handle.getFile(),snapshot=await readProjectSnapshot(file),p=snapshot.project;
        // The editor already discards obsolete Open results. Do not let one
        // poison the remembered Save handle for a newer file of the same ID.
        if(request!==openFileRequest)return {cancelled:true};
        // Assign a legacy identity during preparation, before the editor clones it.
        if(p.projectId==null||p.projectId==='')p.projectId=uid();
        const assertCurrent=()=>{if(request!==openFileRequest)throw Error('Dosya seçimi değişti.')};
        let published=false;
        const bind=async()=>{assertCurrent();if(published)throw Error('Dosya bağlantısı zaten kullanıldı.');published=true;await remember(p,handle,file.lastModified,{revisionText:snapshot.text})};
        if(deferBinding)return {project:p,assertCurrent,bind};
        await bind();
        if(request!==openFileRequest)return {cancelled:true};
        return {project:p};
      }catch(e){if(e.name==='AbortError')return {cancelled:true};throw e}
    }
    function download(project){validate(project);const serialized=JSON.stringify(clean(project),null,2);if(exceedsProjectBytes(serialized))throw Error('Proje dosyası 20 MB sınırını aşıyor.');const blob=new env.Blob([serialized],{type:'application/json'}),a=env.document.createElement('a');a.href=env.URL.createObjectURL(blob);a.download=filename(project.name);a.click();env.setTimeout(()=>env.URL.revokeObjectURL(a.href),1000);return {download:true,name:a.download}}
    async function save(project,{saveAs=false}={}){
      validate(project);if(isProtected(project)&&!saveAs)throw Error('Hazır örnek korunuyor. Düzenlemek için önce Farklı Kaydet ile kendi kopyanızı oluşturun.');
      const copy=saveAs?editableCopy(project):clean(project);if(!saveAs&&(copy.projectId==null||copy.projectId===''))copy.projectId=uid();copy.updatedAt=new Date().toISOString();
      if(exceedsProjectBytes(JSON.stringify(copy,null,2)))throw Error('Proje dosyası 20 MB sınırını aşıyor.');
      const selectedDirectory=directory,selectedEpoch=folderChoiceEpoch;
      const ensureSelectedFolder=()=>{if(selectedDirectory!==directory||selectedEpoch!==folderChoiceEpoch)throw Error('Proje klasörü değişti; yeniden kaydedin.');};
      let existing=handles.get(project.projectId),handle,createdFolderFile=null;
      let saveAsDirectory=null,saveAsName=null;
      // showSaveFilePicker clears an existing file BEFORE returning its handle.
      // Its post-picker size check cannot protect user data. Pick a directory
      // instead and refuse any pre-existing name before creating a new entry.
      // Old persisted handle records have no provenance. With a selected folder,
      // use one only when it can be proven to belong to that folder. Picker
      // handles created by this version retain their explicit independent scope.
      const usableRecord=async record=>{
        if(!record?.handle)return null;
        if(record.sourceDirectory){
          if(!selectedDirectory)return null;
          if(record.sourceDirectory===selectedDirectory)return record;
          try{
            const same=await record.sourceDirectory.isSameEntry?.(selectedDirectory);
            ensureSelectedFolder();
            return same?{...record,sourceDirectory:selectedDirectory}:null;
          }catch{return null}
        }
        if(record.scope==='picker')return record;
        if(!selectedDirectory)return null;
        try{
          const inFolder=await selectedDirectory.getFileHandle(record.handle.name);
          ensureSelectedFolder();
          const same=record.handle===inFolder||await record.handle.isSameEntry?.(inFolder);
          ensureSelectedFolder();
          return same?{...record,sourceDirectory:selectedDirectory}:null;
        }catch{return null}
      };
      try{
        // Open the safe folder picker before IndexedDB/permissions can consume
        // the click activation required by Chromium's native picker.
        if(saveAs&&typeof env.showDirectoryPicker==='function'){
          saveAsDirectory=await env.showDirectoryPicker({id:'dts-save-project-folder',mode:'readwrite',...(directory?{startIn:directory}:{})});
          const requested=typeof env.prompt==='function'
            ?env.prompt('Yeni proje dosyasının adını yazın. Mevcut dosyaların üzerine yazılmaz:',filename(copy.name))
            :filename(copy.name);
          if(requested===null)return {cancelled:true};
          if(!String(requested).trim())throw Error('Yeni proje dosyası adı boş olamaz.');
          saveAsName=filename(requested);
        }
        // A native Save picker is deliberately never used: selecting an
        // existing file there can truncate it before our guards are reached.
        let detached=false;try{detached=storage.getItem(unboundKey(project.projectId))==='1'}catch{}
        const unbound=existing?.scope==='readonly'||(!existing&&detached);
        existing=await usableRecord(existing);
        if(!handle&&!saveAs){if(!existing&&!unbound){try{existing=await usableRecord(await db('get','handle:'+project.projectId))}catch{}}handle=existing?.handle}
        if(saveAsDirectory){
          if(!await permission(saveAsDirectory,'readwrite',true))throw Error('Klasöre yazma izni verilmedi.');
          try{
            await saveAsDirectory.getFileHandle(saveAsName);
            throw Error('Farklı Kaydet mevcut bir dosyanın üzerine yazamaz. Yeni bir dosya adı seçin.');
          }catch(e){if(e.name!=='NotFoundError')throw e}
          handle=await saveAsDirectory.getFileHandle(saveAsName,{create:true});
          createdFolderFile={directory:saveAsDirectory,name:saveAsName,handle,initialLastModified:null};
          // Source identity matters even when its remembered folder is not the
          // current dashboard folder. Never give rollback ownership to an alias.
          const sourceRecord=handles.get(project.projectId)||(!unbound?await db('get','handle:'+project.projectId):null);
          const sourceHandle=sourceRecord?.handle;
          if(sourceHandle&&(handle===sourceHandle||await handle.isSameEntry?.(sourceHandle)||await sourceHandle.isSameEntry?.(handle)))
            throw Error(isProtected(project)?'Özgün örneğin üzerine kaydedilemez. Farklı bir dosya seçin.':'Farklı Kaydet özgün proje dosyasının üzerine yazamaz. Başka bir dosya seçin.');
          const createdMetadata=await handle.getFile();
          if(createdMetadata.size===0&&Number.isFinite(createdMetadata.lastModified))
            createdFolderFile.initialLastModified=createdMetadata.lastModified;
        }
        if(!handle&&selectedDirectory&&!saveAs){
          ensureSelectedFolder();
          if(!await permission(selectedDirectory,'readwrite',true))throw Error('Klasöre yazma izni verilmedi.');
          ensureSelectedFolder();
          let name=filename(copy.name),n=2;
          // Keep the collision number before the extension, including names
          // already ending in .odsdevre. Reserve room for (2), (3), ...
          // inside the 100-character stem limit to prevent a retry loop.
          const stem=name.slice(0,-'.odsdevre'.length);
          while(true){
            try{
              await selectedDirectory.getFileHandle(name);
              ensureSelectedFolder();
              const suffix=' ('+(n++)+')';
              name=stem.slice(0,Math.max(0,100-suffix.length))+suffix+'.odsdevre';
            }catch(e){ensureSelectedFolder();if(e.name!=='NotFoundError')throw e;break}
          }
          handle=await selectedDirectory.getFileHandle(name,{create:true});
          createdFolderFile={directory:selectedDirectory,name,handle,initialLastModified:null};
          // Record the empty file's initial metadata before an async folder switch
          // can abort the write, so the existing guarded cleanup can remove it.
          const createdMetadata=await handle.getFile();
          if(createdMetadata.size===0&&Number.isFinite(createdMetadata.lastModified))
            createdFolderFile.initialLastModified=createdMetadata.lastModified;
          ensureSelectedFolder();
        }
        // Without a selected folder or an owned file handle, fall back to a
        // browser download. It cannot be mistaken for a confirmed disk save.
        if(saveAs&&typeof handle?.name==='string'&&/\.odsdevre$/i.test(handle.name)){
          // The user renamed the file in Save As. Give the new editable copy
          // the same visible title so its tab, draft and dashboard agree.
          const chosenName=handle.name.slice(0,-'.odsdevre'.length).trim();
          if(chosenName)copy.name=chosenName;
          if(exceedsProjectBytes(JSON.stringify(copy,null,2)))throw Error('Proje dosyası 20 MB sınırını aşıyor.');
        }
        if(!handle){const result=download(copy);let cacheWarning=false;try{await put(copy,{preserveUpdatedAt:true});if(!saveAs){project.projectId=copy.projectId;project.updatedAt=copy.updatedAt}}catch{cacheWarning=true}return {...result,project:copy,requiresOpen:saveAs,cacheWarning}}
        if(!await permission(handle,'readwrite',true))throw Error('Dosyaya yazma izni verilmedi.');
        if(createdFolderFile)ensureSelectedFolder();
        // A copy must never replace a bundled example, even if chosen in Save As.
        const target=await handle.getFile();let targetProject,targetText='';
        // A second tab/process may create the same filename between the free-name
        // probe and getFileHandle({create:true}). Even a valid copy carrying the
        // same project ID is not ours: do not overwrite it without a remembered handle.
        if(createdFolderFile&&target.size!==0)
          throw Error('Klasöre kayıt sırasında dosya adı başka bir işlem tarafından kullanıldı; mevcut dosyanın üzerine yazılmadı. Yeniden kaydedin.');
        // Keep the first observed empty revision immutable. A later empty
        // snapshot with a different timestamp may belong to another writer.
        // Never promote it to our own creation or rollback authority.
        if(createdFolderFile&&(createdFolderFile.initialLastModified===null||target.lastModified!==createdFolderFile.initialLastModified))
          throw Error('Yeni dosya kayıt sırasında başka bir işlem tarafından değiştirildi; üzerine yazılmadı. Yeniden kaydedin.');
        // An existing invalid or oversized target is user data, never a blank new file.
        // Do not silently overwrite it after a failed parse or allocate an oversized read.
        if(target.size!==0){
          try{if(target.size>MAX_PROJECT_BYTES)throw Error('Proje dosyası 20 MB sınırını aşıyor.');targetText=await target.text();targetProject=parse(targetText)}
          catch(e){throw Error('Hedef proje dosyası geçersiz veya okunamadı; üzerine yazılmadı: '+e.message)}
        }
        if(isProtected(targetProject))throw Error('Bu dosya korunan bir hazır örnek. Farklı bir dosya adı veya klasör seçin.');
        // A picker may return the original file even when no handle was remembered.
        // Save As must never replace a non-empty project, including one with the same ID.
        if(saveAs&&target.size!==0)throw Error('Farklı Kaydet mevcut bir proje dosyasının üzerine yazamaz. Yeni bir dosya adı seçin.');
        // ID-less legacy files can be saved in place only through their remembered handle.
        // A fresh picker selection alone must never authorize overwriting someone else's file.
        if(!saveAs&&target.size!==0&&(targetProject?.projectId==null||targetProject.projectId==='')){
          if(!existing){try{existing=await usableRecord(await db('get','handle:'+project.projectId))}catch{}}
          const known=existing?.handle;
          if(!known||!(handle===known||await handle.isSameEntry?.(known)))
            throw Error('Kimliği olmayan eski proje dosyasının sahipliği doğrulanamadı; üzerine yazılmadı. Farklı Kaydet kullanın.');
        }
        // Never replace another editable project's file, even if it parses cleanly.
        // Keep legacy files without an ID openable through their remembered handle.
        if(targetProject?.projectId!=null&&targetProject.projectId!==''&&String(targetProject.projectId)!==String(project.projectId))
          throw Error('Hedef dosya başka bir projeye ait; üzerine yazılmadı. Farklı bir dosya seçin.');
        if(saveAs){
          existing=existing||await usableRecord(await db('get','handle:'+project.projectId));
          if(existing?.handle&&(handle===existing.handle||await handle.isSameEntry?.(existing.handle))){
            if(createdFolderFile)createdFolderFile.initialLastModified=null;
            throw Error(isProtected(project)?'Özgün örneğin üzerine kaydedilemez. Farklı bir dosya seçin.':'Farklı Kaydet özgün proje dosyasının üzerine yazamaz. Başka bir dosya seçin.');
          }
        }
        if(existing&&!saveAs){
          // The revision belongs to the actual Open (or our own last commit),
          // not to a fresh snapshot taken at Save time. Old metadata-only
          // records cannot prove what was opened; require an explicit reopen.
          if(typeof existing.revisionText!=='string')throw Error('Dosya sürümü doğrulanamadı; dosyayı yeniden açın veya Farklı Kaydet kullanın.');
          if(target.lastModified!==existing.lastModified||targetText!==existing.revisionText)
            throw Error('Dosya açıldıktan sonra başka bir uygulamada değişmiş. Üzerine yazılmadı; dosyayı yeniden açın veya Farklı Kaydet kullanın.');
        }
        if(createdFolderFile||existing?.sourceDirectory)ensureSelectedFolder();
        // A separate tab/process can change the target after the first guard.
        // Compare the original file snapshot before staging and again before
        // committing the temporary writable. This is not an atomic OS lock.
        const ensureUnchangedTarget=async()=>{
          const current=await handle.getFile();
          if(current.size!==target.size||current.lastModified!==target.lastModified||
            (current.size!==0&&await current.text()!==targetText))
            throw Error('Dosya kayıt sırasında başka bir işlem tarafından değiştirildi. Üzerine yazılmadı; dosyayı yeniden açın veya Farklı Kaydet kullanın.');
        };
        const writtenText=JSON.stringify(copy,null,2);
        const writable=await handle.createWritable();try{
          if(createdFolderFile||existing?.sourceDirectory)ensureSelectedFolder();
          await ensureUnchangedTarget();
          if(createdFolderFile||existing?.sourceDirectory)ensureSelectedFolder();
          await writable.write(writtenText);
          await ensureUnchangedTarget();
          if(createdFolderFile||existing?.sourceDirectory)ensureSelectedFolder();
          await writable.close();
        }catch(e){try{await writable.abort()}catch{}throw e}
        let saved=null,cacheWarning=false;
        // A successful writable.close() confirms the disk write. A later metadata
        // read failure must not turn that confirmed save into a false failure.
        try{saved=await handle.getFile()}catch{cacheWarning=true}
        // Without fresh metadata, do not cache a stale lastModified guard.
        // A Save As directory is selected independently of the dashboard
        // folder. Its new file handle must remain usable for ordinary Save.
        if(saved){
          // The bytes we intended to commit are our revision. A different
          // post-close snapshot may already belong to another writer; never
          // adopt that content as our own. Keep the guard even on read error.
          try{if(saved.size>MAX_PROJECT_BYTES||await saved.text()!==writtenText)cacheWarning=true}catch{cacheWarning=true}
          try{await remember(copy,handle,saved.lastModified,{sourceDirectory:saveAs?null:(createdFolderFile?.directory||existing?.sourceDirectory||null),revisionText:writtenText})}catch{cacheWarning=true}
        }
        else{
          // Disk write succeeded, but the old lastModified guard is now stale.
          // Forget it so the next save requires a fresh picker, not a false conflict.
          // A failed cache deletion must not revive the stale writable handle.
          // Retain the same in-memory and durable detachment used by imports.
          const unbound={scope:'readonly'};
          handles.set(copy.projectId,unbound);
          try{storage.setItem(unboundKey(copy.projectId),'1')}catch{}
          try{await db('put','handle:'+copy.projectId,unbound)}catch{}
        }
        try{await put(copy,{preserveUpdatedAt:true})}catch{cacheWarning=true}
        if(!saveAs){project.projectId=copy.projectId;project.updatedAt=copy.updatedAt;}
        return {saved:true,name:handle.name,project:copy,cacheWarning};
      }catch(e){
        // A failed first folder save may have created an empty .odsdevre file.
        // Roll back only our freshly created, still-empty, unchanged entry.
        // Never delete an existing file or rely on filename equality alone.
        if(createdFolderFile&&createdFolderFile.initialLastModified!==null){
          try{
            const {directory:dir,name,handle:created,initialLastModified:stamp}=createdFolderFile;
            if(typeof created.isSameEntry==='function'&&typeof dir.removeEntry==='function'){
              const current=await dir.getFileHandle(name);
              if(await created.isSameEntry(current)){
                const file=await current.getFile();
                if(file.size===0&&file.lastModified===stamp)await dir.removeEntry(name);
              }
            }
          }catch{} // A cleanup failure must not hide the original write error.
        }
        if(e.name==='AbortError')return {cancelled:true};throw e
      }
    }
    return {put,get,list:readIndex,hydrateIndex,removeDraft,restoreFolder,chooseFolder,useFolderFiles,scan,readEntry,openFile,remember,save,download,get folderName(){return directory?.name||(readOnlyFiles?.[0]?.webkitRelativePath||'').split('/')[0]||''},get permissionNeeded(){return permissionNeeded}};
  }
  const api={CURRENT_VERSION,MIN_SUPPORTED_VERSION,LEGACY_BASELINE_VERSION,migrations,migrationPath,migrate,create,parse,validate,normalizeLegacy,clean,uid,filename,isProtected,editableCopy,legacyCollectorPullup,compatibilityWarnings};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSProjects=api;
})(typeof window==='undefined'?globalThis:window);
