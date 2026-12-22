(function(){
  'use strict';
  const E=window.DTSEditor,W=window.DTSWorkspaces,Projects=window.DTSProjects,$=s=>document.querySelector(s);
  function ensureDashboardIntegrity(){
    const dashboard=$('#dashboard'),cards=dashboard?.querySelector('.design-cards');if(!dashboard||!cards)return false;
    if(!cards.querySelector('[data-new-mode="arduino"]'))cards.insertAdjacentHTML('beforeend','<button class="design-card arduino-card" data-new-mode="arduino"><span class="mode-number">04</span><svg viewBox="0 0 80 60" aria-hidden="true"><rect x="8" y="10" width="64" height="40" rx="7"/><path d="M16 17h12v8H16ZM51 18h13M51 24h13M18 41h8m6 0h8m6 0h8m6 0h4M35 20h10v18H35Z"/><circle cx="60" cy="34" r="4"/></svg><strong>ARDUINO ATÖLYESİ</strong><span>Arduino UNO, sensörler, motorlar ve ekranlar.<br>IDE’de kodla, devresini kur ve simüle et.</span><b>Yeni Arduino projesi →</b></button>');
    if(!cards.querySelector('[data-open-tutorial]'))cards.insertAdjacentHTML('beforeend','<button class="design-card tutorial-card" type="button" data-open-tutorial><span class="mode-number">05</span><svg viewBox="0 0 80 60" aria-hidden="true"><path d="M12 10h24v38H12zM44 10h24v38H44zM18 18h12M18 25h12M18 32h8M50 18h12M50 25h12M50 32h8"/><path d="M34 28h12M40 22v12"/></svg><strong>ÖĞRETİCİ MODU</strong><span>Devreyi gör, çalışma mantığını öğren.<br>Sonra terminal terminal kendin yeniden kur.</span><b>Genişletilmiş uygulamalı derslere gir →</b></button>');
    if(!dashboard.querySelector('#tutorialDashboard')){
      const section=document.createElement('section');section.id='tutorialDashboard';section.setAttribute('class','tutorial-dashboard tutorial-page');section.setAttribute('aria-labelledby','tutorialTitle');section.hidden=true;
      section.innerHTML='<div class="tutorial-page-nav"><button type="button" data-tutorial-back>← Dashboard</button><span>ÖĞRETİCİ MODU · kaynak temelli geniş müfredat</span></div><div class="tutorial-hero"><div><span class="tutorial-kicker">ÖĞRETİCİ MODU</span><h2 id="tutorialTitle">Devreyi gör, anla, sonra terminal terminal kendin kur.</h2><p>Önce çalışan örneği ve konu anlatımını incele; sonra <b>Devreyi yeniden kur</b> ile terminal terminal kendin bağla.</p></div><strong id="tutorialStats">0 uygulama tamamlandı</strong></div><div class="tutorial-toolbar"><input id="tutorialSearch" type="search" placeholder="Konu ara…" aria-label="Öğretici konu ara"><div id="tutorialGroupFilters" class="tutorial-group-filters" aria-label="Öğretici konu grupları"></div></div><div id="tutorialTopicGrid" class="tutorial-topic-grid" aria-live="polite"></div>';
      const projects=dashboard.querySelector('.projects-section'),content=dashboard.querySelector('.dashboard-content');(projects?.parentNode||content)?.insertBefore(section,projects||null);
    }
    dashboard.setAttribute('data-dashboard-revision','1.19.20-dashboard4');
    const version=dashboard.querySelector('.dashboard-version');if(version)version.textContent='ÇEVRİMDIŞI · v1.19.20';
    const offline=document.querySelector('.topbar .offline');if(offline)offline.textContent='ÇEVRİMDIŞI · v1.19.20';
    return ['control','building','panel','arduino'].every(mode=>!!cards.querySelector('[data-new-mode="'+mode+'"]'))&&!!cards.querySelector('[data-open-tutorial]')&&!!dashboard.querySelector('#tutorialDashboard');
  }
  const dashboardReady=ensureDashboardIntegrity();
  function startupFault(message){
    const host=document.querySelector('#dashboard .dashboard-content')||document.body;
    const box=document.createElement('div');box.className='dashboard-startup-fault';box.setAttribute('role','alert');
    box.innerHTML='<strong>STÜDYO BAŞLATILAMADI</strong><span>'+String(message||'Bilinmeyen başlangıç hatası').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</span><small>BASLAT.bat ile aynı v1.19.20 klasöründeki dist dosyalarını açtığınızdan emin olun.</small>';
    host.prepend(box);
  }
  if(!dashboardReady){startupFault('Beş onaylı dashboard bölümünden biri eksik. ZIP paketini yeniden çıkarın.');return}
  const missingModules=[
    [E,'app.js','DTSEditor'],
    [W,'workspaces.js','DTSWorkspaces'],
    [Projects,'project-store.js','DTSProjects'],
    [window.DTSSafety,'safety.js','DTSSafety']
  ].filter(([value])=>!value).map(([,file,global])=>
    window.DTSStartupDiagnostics?.describe(file,global)||'dist/'+file+' başlatılamadı ('+global+')');
  if(missingModules.length){startupFault(missingModules.join(' · ')+'. Ayrıntı için tarayıcı konsolunu kontrol edin. Paket eksikse ZIP’i yeni ve boş bir klasöre tamamen çıkarıp BASLAT.bat ile açın.');return}
  const store=Projects.create(),safety=window.DTSSafety.create({document,storage:localStorage});
  const projectRequests=window.DTSDashboardOpenRequests?.create?.();
  if(!projectRequests){startupFault('Dashboard proje seçim denetleyicisi yüklenemedi.');return}
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let isHome=true,saveQueue=Promise.resolve(),scanToken=0,diskEntries=[],templateOriginal=null,fileDirty=false;
  // Read-only preparation may be superseded. Publication and writes are exclusive.
  // Never queue a picker: Chromium requires the original user activation.
  let fileOperation=null;
  function fileBusy(){if(!fileOperation)return false;E.toast('Dosya işlemi devam ediyor. Tamamlandıktan sonra yeniden deneyin.');return true}
  function beginFileOperation(kind='exclusive'){
    if(fileOperation&&!(kind==='read'&&fileOperation.kind==='read')&&fileBusy())return null;
    const token={kind};fileOperation=token;return token
  }
  function cancelReadOperation(){
    if(fileOperation?.kind==='read'){fileOperation=null;projectRequests.invalidate();return false}
    return fileBusy()
  }
  function claimOpen(operation,ticket){
    if(fileOperation!==operation||!projectRequests.isCurrent(ticket)||safety.visible)return false;
    operation.kind='exclusive';return true
  }
  async function publishOpen(operation,ticket,prepared){
    if(!claimOpen(operation,ticket))return false;
    prepared.assertCurrent?.();
    // Network projects use the same .odsdevre store and dashboard folder, then
    // open in their own workshop instead of the electrical circuit editor.
    if(prepared.project?.workspaceMode==='network'&&window.DTSNetworkWorkshop){
      await prepared.bind?.();prepared.assertCurrent?.();
      return !!window.DTSNetworkWorkshop.openProject(prepared.project);
    }
    // Load and start binding in the same JS turn. No stale read may publish a
    // handle; keep the exclusive guard until persistent binding has settled.
    load(prepared.project);
    await prepared.bind?.();
    return true
  }
  function endFileOperation(token){if(fileOperation===token)fileOperation=null}
  const protectedProject=()=>Projects.isProtected(E.getProject());
  function protectedNotice(){
    if(!protectedProject())return false;
    $('#modalTitle').textContent='Hazır örnek korunuyor';
    $('#modalBody').innerHTML='<p>Bu örneği inceleyebilir ve simülasyonda çalıştırabilirsiniz. Devresini, kablolarını, etiketlerini veya ayarlarını değiştirmek için önce <b>Farklı Kaydet</b> ile kendi kopyanızı oluşturun.</p><p>Özgün örnek değişmeden kalır.</p>';
    $('#modalConfirm').textContent='Farklı Kaydet';$('#modalCancel').textContent='Örneği incele';$('#modal').hidden=false;
    const close=()=>{$('#modal').hidden=true;$('#modalConfirm').textContent='Onayla';$('#modalCancel').textContent='İptal'};
    $('#modalCancel').onclick=close;$('#modalConfirm').onclick=()=>{close();save(true)};return true;
  }
  function templateUI(){const p=protectedProject();document.body.classList.toggle('protected-example',p);$('#exampleProtection').hidden=!p;$('#sheetName').textContent=E.getProject().name+(p?' · Salt okunur':'')}
  function restoreExample(){if(!protectedProject()||!templateOriginal||templateOriginal.defaultTemplate.id!==E.getProject().defaultTemplate.id)return;const p=E.getProject(),base=Projects.clean(templateOriginal);for(const key of Object.keys(p))delete p[key];Object.assign(p,base)}
  const modeName=id=>id==='network'?'Ağ Yapılandırma Atölyesi':W.modes.find(([key])=>key===W.normalize(id))?.[1];
  function showEditor(){isHome=false;templateUI();$('#dashboard').hidden=true;document.body.classList.remove('dashboard-open');document.querySelector('.topbar').inert=false;document.querySelector('.app-shell').inert=false;E.modeUI();if(document.querySelector('#componentLibrary')?.dataset.catalogReady!=='1')E.renderLibrary();if(E.needsInitialScene)E.render();if(E.getProject().workspaceMode==='panel')window.DTSPanelEditor.fit()}
  function markDirty(){if(!isHome&&!protectedProject()&&!E.getProject().tutorialLesson)fileDirty=true}
  function markClean(){fileDirty=false}
  function checkpoint(project){
    if(isHome||Projects.isProtected(project)||project.tutorialLesson)return saveQueue;const data=Projects.clean(project);
    saveQueue=saveQueue.then(()=>store.put(data)).catch(e=>{E.toast('Taslak kaydedilemedi: '+e.message)});return saveQueue;
  }
  async function home(){if(fileBusy())return;projectRequests.invalidate();window.DTSArduinoIDE?.closeSerialMonitor?.();E.stop();await checkpoint(E.getProject());isHome=true;document.body.classList.remove('tutorial-active');$('#dashboard').hidden=false;document.body.classList.add('dashboard-open');document.querySelector('.topbar').inert=true;document.querySelector('.app-shell').inert=true;$('#resumeProject').hidden=E.getProject().projectId==null||E.getProject().projectId==='';await renderProjects();$('#dashboard').scrollTop=0}
  function showLegacyCircuitWarning(project){
    const found=Projects.compatibilityWarnings?.(project)||[];
    if(!found.length)return;
    const modal=$('#modal'),title=$('#modalTitle'),body=$('#modalBody'),confirm=$('#modalConfirm'),cancel=$('#modalCancel');
    if(!modal||!title||!body||!confirm||!cancel){E.toast(found[0].message);return}
    title.textContent='Eski PNP sensör bağlantısı tespit edildi';
    body.textContent=found[0].message;
    confirm.textContent='Anladım';cancel.textContent='Kapat';
    const close=()=>{modal.hidden=true;confirm.textContent='Onayla';cancel.textContent='İptal'};
    confirm.onclick=close;cancel.onclick=close;modal.hidden=false;
  }
  function load(project){if(project?.workspaceMode==='network'&&window.DTSNetworkWorkshop){projectRequests.invalidate();window.DTSNetworkWorkshop.openProject(project);return}projectRequests.invalidate();templateOriginal=null;E.load(project);templateOriginal=Projects.isProtected(project)?Projects.clean(E.getProject()):null;markClean();showEditor();if(project.preferredAppearance==='material')E.setAppearance('material');templateUI();checkpoint(E.getProject());showLegacyCircuitWarning(project)}
  async function preserve(){E.stop();if(!isHome)await checkpoint(E.getProject())}
  function createProject(mode){
    if(safety.visible||cancelReadOperation())return;
    projectRequests.invalidate();mode=W.normalize(mode);const title=modeName(mode),defaults={control:'Kumanda Devrem',building:'Tesisat Devrem',panel:'Eğitim Panom',arduino:'Arduino Projem'};
    $('#modalTitle').textContent='Yeni proje';$('#modalBody').innerHTML=`<p>${esc(title)}</p><label>Proje adı<input id="newProjectName" maxlength="100" value="${esc(defaults[mode]||title||'Yeni Proje')}"></label>`;$('#modal').hidden=false;$('#newProjectName').focus();
    $('#modalConfirm').onclick=async()=>{
      const operation=beginFileOperation('read');if(!operation)return;
      const ticket=projectRequests.begin();
      const name=$('#newProjectName').value.trim()||title||'Yeni Proje';$('#modal').hidden=true;
      try{await preserve();if(!claimOpen(operation,ticket))return;E.create(mode,name);showEditor();markDirty();if(mode==='panel')E.setAppearance('material');await checkpoint(E.getProject())}
      catch(e){if(projectRequests.isCurrent(ticket))E.toast('Atölye açılamadı: '+(e?.message||e))}finally{endFileOperation(operation)}
    };
    $('#modalCancel').onclick=()=>$('#modal').hidden=true;
  }
  async function renderProjects(request=false){
    const token=++scanToken;let scan;try{scan=await store.scan(request)}catch(e){scan={entries:[],warnings:[e.message]}}
    if(token!==scanToken)return;diskEntries=scan.entries;const folder=store.folderName;
    $('#folderStatus').textContent=scan.permissionNeeded?folder+' · Klasör erişimi bekliyor; proje kartına tıkla veya aşağıdan izin ver.':folder?folder+' · '+diskEntries.length+' proje dosyası':'Proje klasörü seçilmedi. Dosyalarını listelemek için bir klasör seç.';
    const notice=$('#folderNotice');notice.innerHTML='';notice.hidden=!(scan.permissionNeeded||scan.warnings?.length);
    if(scan.permissionNeeded){const msg=document.createElement('span');msg.textContent='Bu klasör daha önce seçilmiş. Projeleri yeniden açmak için tarayıcı klasör iznini yenilemelidir. ';const grant=document.createElement('button');grant.id='grantFolderPermission';grant.className='secondary';grant.textContent='Klasör iznini ver ve projeleri yükle';grant.onclick=()=>renderProjects(true);notice.appendChild(msg);notice.appendChild(grant)}
    if(scan.warnings?.length){const warn=document.createElement('span');warn.textContent=(scan.permissionNeeded?' · ':'')+'Açılamayan dosyalar: '+scan.warnings.join(' · ');notice.appendChild(warn)}
    const diskIds=new Set(diskEntries.map(e=>e.project.projectId).filter(id=>id!==undefined&&id!==null&&id!=='').map(String)),drafts=store.list().filter(p=>!diskIds.has(String(p.id)));
    const date=value=>{const d=new Date(value);return Number.isNaN(d.getTime())?'':d.toLocaleDateString('tr-TR',{day:'2-digit',month:'short',year:'numeric'})};
    const card=(p,key,source)=>`<button class="project-card" data-project-key="${esc(key)}" data-project-source="${source}"><span class="project-mode ${p.workspaceMode==='network'?'network':W.normalize(p.workspaceMode)}">${p.workspaceMode==='network'?`<svg class="project-network-icon" viewBox="0 0 80 60" aria-hidden="true"><rect x="29" y="4" width="22" height="15" rx="3"/><rect x="7" y="40" width="22" height="15" rx="3"/><rect x="51" y="40" width="22" height="15" rx="3"/><path d="M40 19v11M18 40V30h44v10"/><circle cx="35" cy="11" r="1"/><circle cx="40" cy="11" r="1"/><circle cx="45" cy="11" r="1"/></svg>`:p.workspaceMode==='panel'?'▤':p.workspaceMode==='building'?'⌂':p.workspaceMode==='arduino'?'A':'⌁'}</span><span class="project-card-text"><strong>${esc(p.name||'Adsız proje')}</strong><span>${esc(modeName(p.workspaceMode))}</span><small>${source==='disk'?'Klasör dosyası':'Tarayıcı taslağı'} · ${esc(date(p.updatedAt))}</small></span><b>↗</b></button>`;
    $('#projectCards').innerHTML=diskEntries.map(e=>card(e.project,e.key,'disk')).join('')+drafts.map(p=>card(p,p.id,'draft')).join('')||'<div class="projects-empty">Henüz proje yok. Yukarıdan bir tasarım alanı seçerek ilk projeni oluştur.</div>';
    for(const b of document.querySelectorAll('[data-project-key]'))b.onclick=async()=>{
      const operation=beginFileOperation('read');if(!operation)return;
      const ticket=projectRequests.begin();b.disabled=true;b.setAttribute('aria-busy','true');
      try{
       await preserve();
       if(!projectRequests.isCurrent(ticket)||!isHome||safety.visible)return;
       const prepared=b.dataset.projectSource==='disk'?await store.readEntry(diskEntries.find(e=>e.key===b.dataset.projectKey),true,{deferBinding:true}):{project:await store.get(b.dataset.projectKey)};
       if(!projectRequests.isCurrent(ticket)||!isHome||safety.visible)return;
       if(!prepared.project)throw Error('Proje taslağı bulunamadı.');await publishOpen(operation,ticket,prepared);
      }catch(e){if(projectRequests.isCurrent(ticket))E.toast(e.message)}
      finally{endFileOperation(operation);b.disabled=false;b.removeAttribute('aria-busy')}
    };
    $('#resumeProject').hidden=!(E.getProject().components.length||E.getProject().panel?.items?.length||store.list().some(p=>p.id===E.getProject().projectId));
  }
  async function chooseFolder(){const operation=beginFileOperation();if(!operation)return;try{const result=await store.chooseFolder();if(result.fallback){$('#projectFolderInput').click();return}if(!result.cancelled)await renderProjects()}catch(e){if(e.name==='SecurityError'||e.name==='NotSupportedError'){$('#projectFolderInput').click();return}E.toast('Klasör açılamadı: '+e.message)}finally{endFileOperation(operation)}}
  async function open(){
    if(safety.visible)return;
    const operation=beginFileOperation('read');if(!operation)return;
    const ticket=projectRequests.begin();
    try{
      const result=await store.openFile({deferBinding:true});
      if(!projectRequests.isCurrent(ticket)||safety.visible)return;
      if(result.fallback){$('#fileInput').click();return}
      if(result.cancelled)return;
      await preserve();
      if(!projectRequests.isCurrent(ticket)||safety.visible)return;
      await publishOpen(operation,ticket,result);
    }catch(e){
      if(!projectRequests.isCurrent(ticket)||safety.visible)return;
      if(e.name==='SecurityError'||e.name==='NotSupportedError'){$('#fileInput').click();return}
      E.toast('Proje açılamadı: '+e.message);
    }finally{endFileOperation(operation)}
  }
  async function save(saveAs=false){
    if(isHome||safety.visible||fileBusy())return;
    if(!saveAs&&protectedNotice())return;
    const openedProject=E.getProject();
    const project=protectedProject()&&templateOriginal?Projects.clean(templateOriginal):openedProject;
    const button=saveAs?$('#exportBtn'):$('#saveBtn');
    if(button.disabled)return;
    // File pickers and disk writes are asynchronous. The editor can change
    // while the saved snapshot is being written. Never mark new edits clean or
    // replace the user's live project with an older Save As result.
    const contentSignature=value=>{
      const copy={...Projects.clean(value)};
      delete copy.projectId;delete copy.updatedAt;
      return JSON.stringify(copy);
    };
    const before=contentSignature(openedProject);
    const stillCurrent=()=>!isHome&&!safety.visible&&E.getProject()===openedProject&&
      contentSignature(openedProject)===before;
    const operation=beginFileOperation();if(!operation)return;
    button.disabled=true;
    try{
      const result=await store.save(project,{saveAs});
      if(result.cancelled){E.toast('Kaydetme iptal edildi; mevcut proje değişmedi.');return}
      if(result.requiresOpen){
        E.toast('Kopya için indirme isteği gönderildi. Dosyanın indirildiğini doğrulayın; düzenlemek için Dosya Aç kullanın.');
        if(result.cacheWarning)E.toast('Tarayıcı taslak yedeği kaydedilemedi; indirilen dosyayı ayrıca doğrulayın.');
        return;
      }
      if(saveAs&&result.saved){
        if(stillCurrent()){
          load(result.project);markClean();
          E.toast('Kopya kaydedildi. Artık düzenleyebilirsiniz.');
        }else E.toast('Kopya dosyası kaydedildi, ancak bu sırada proje değişti. Mevcut çalışma korunuyor; yeni değişiklikleri ayrıca kaydedin.');
      }else if(result.saved){
        const unchanged=stillCurrent();
        if(unchanged)markClean();
        E.toast(result.name+' dosyasına kaydedildi.'+(unchanged?'':' Bu sırada yapılan yeni değişiklikler henüz kaydedilmedi.'));
      }else if(result.download){
        // Keep one actionable status visible. A later generic cache toast must not
        // obscure the fact that a download is only a request, not a disk commit.
        let backupWarning=!!result.cacheWarning;
        try{localStorage.setItem('ods-project',JSON.stringify(Projects.clean(E.getProject())))}catch{backupWarning=true}
        E.toast('İndirme isteği gönderildi; dosyanın gerçekten indirildiğini doğrulayın.'+(backupWarning?' Tarayıcı taslak yedeği doğrulanamadı; çalışmanızı kapatmadan dosyayı doğrulayın.':' Değişiklikler tarayıcı taslağında korunuyor.'));
        return;
      }else throw Error('Kaydetme sonucu doğrulanamadı.');
      try{localStorage.setItem('ods-project',JSON.stringify(Projects.clean(E.getProject())))}
      catch(e){E.toast('Dosya işlemi tamamlandı; tarayıcı taslak yedeği güncellenemedi.')}
      if(result.cacheWarning)E.toast('Dosya işlemi tamamlandı; tarayıcı proje arşivi güncellenemedi.');
    }catch(e){E.toast('Kaydedilemedi: '+e.message)}finally{endFileOperation(operation);button.disabled=false}
  }
  $('#projectFolderInput').onchange=async e=>{if(!e.target.files?.length)return;const operation=beginFileOperation();if(!operation){e.target.value='';return}try{store.useFolderFiles(e.target.files);await renderProjects();$('#folderStatus').textContent+=' · Bu tarayıcıda klasör salt okunur; Kaydet dosya indirir.'}catch(e){E.toast('Klasör açılamadı: '+e.message)}finally{endFileOperation(operation);e.target.value=''}};
  $('#fileInput').onchange=async e=>{
    const f=e.target.files?.[0];if(!f)return;
    const operation=beginFileOperation('read');if(!operation){e.target.value='';return}
    const ticket=projectRequests.begin();
    try{
      if(f.size>20*1024*1024)throw Error('Proje dosyası 20 MB sınırını aşıyor.');
      const raw=await f.text();
      if(!projectRequests.isCurrent(ticket)||safety.visible)return;
      const p=Projects.parse(raw);
      await preserve();
      if(!projectRequests.isCurrent(ticket)||safety.visible)return;
      // File input supplies bytes, not ownership of any writable handle. Use
      // the same detachment/tombstone path as read-only folder imports.
      const imported=await store.readEntry({project:p},false,{deferBinding:true});
      if(!projectRequests.isCurrent(ticket)||safety.visible)return;
      await publishOpen(operation,ticket,imported);
    }catch(e){if(projectRequests.isCurrent(ticket))E.toast('Proje açılamadı: '+e.message)}
    finally{endFileOperation(operation);e.target.value=''}
  };
  $('#homeBtn').onclick=home;$('#dashboardOpen').onclick=open;$('#chooseProjectFolder').onclick=chooseFolder;$('#refreshProjects').onclick=()=>renderProjects(true);$('#resumeProject').onclick=()=>{if(fileBusy())return;showEditor();showLegacyCircuitWarning(E.getProject())};
  $('#newBtn').onclick=()=>createProject(E.getProject().workspaceMode);$('#openBtn').onclick=open;$('#saveBtn').onclick=()=>save();$('#exportBtn').onclick=()=>save(true);
  $('#dashboard').addEventListener('click',e=>{const b=e.target.closest?.('[data-new-mode]');if(!b||!$('#dashboard').contains(b))return;e.preventDefault();createProject(b.dataset.newMode)});
  for(const [id,p] of Object.entries(window.DTSStarterProjects)){p.defaultTemplate={id:'starter:'+id,readOnly:true};p.projectId='dts-default-'+id;const freeze=value=>{if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value)}};freeze(p)}
  async function openStarter(id){
    if(safety.visible||!isHome)return;
    const operation=beginFileOperation('read');if(!operation)return;
    const ticket=projectRequests.begin();
    try{
      await preserve();
      if(!projectRequests.isCurrent(ticket)||!isHome||safety.visible)return;
      const examples=window.DTSStarterProjects;
      const starter=examples&&Object.prototype.hasOwnProperty.call(examples,id)?examples[id]:null;
      if(!starter){E.toast('Hazır örnek bulunamadı.');return}
      if(!claimOpen(operation,ticket))return;
      load(Projects.clean(starter));protectedNotice();
    }catch(e){if(projectRequests.isCurrent(ticket))E.toast('Örnek açılamadı: '+(e?.message||e))}finally{endFileOperation(operation)}
  }
  // Energy36: bundled independent practice seeds, never a protected-example unlock.
  async function openEducationPractice(key){
    if(safety.visible||!isHome||$('#modal')?.hidden===false)return false;
    const operation=beginFileOperation('read');if(!operation)return false;
    const ticket=projectRequests.begin();
    try{
      const catalog=(window.DTSTeachCatalog36&&Object.hasOwn(window.DTSTeachCatalog36,key))?window.DTSTeachCatalog36:Object.hasOwn(window.DTSEnergy37R2?.catalog||{},key)?window.DTSEnergy37R2.catalog:Object.hasOwn(window.DTSEnergy37R3?.catalog||{},key)?window.DTSEnergy37R3.catalog:Object.hasOwn(window.DTSEnergy37R4?.catalog||{},key)?window.DTSEnergy37R4.catalog:Object.hasOwn(window.DTSEnergy37R5?.catalog||{},key)?window.DTSEnergy37R5.catalog:Object.hasOwn(window.DTSEnergy37R6?.catalog||{},key)?window.DTSEnergy37R6.catalog:Object.hasOwn(window.DTSEnergy37R7?.catalog||{},key)?window.DTSEnergy37R7.catalog:Object.hasOwn(window.DTSEnergy37R8?.catalog||{},key)?window.DTSEnergy37R8.catalog:window.DTSEnergy37R9?.catalog;
      if(typeof window.DTSTeachCenter36?.practice!=='function')throw Error('Bu bağımsız eğitim deneyi mevcut DTS paketinde bulunmuyor.');
      const p=window.DTSTeachCenter36.practice(catalog||{},key,Projects);
      if(p.components.some(c=>!E.byId[c.typeId]))throw Error('Bilinmeyen malzeme.');
      await preserve();
      if(!isHome||!claimOpen(operation,ticket))return false;
      // Persist the fresh ID before publication; never overwrite the seed or an existing project.
      if(store.list().some(x=>String(x.id)===String(p.projectId)))throw Error('Çalışma kimliği çakıştı.');
      await store.put(p);
      if(!projectRequests.isCurrent(ticket)||!isHome||safety.visible)return false;
      load(p);E.setAppearance(p.preferredAppearance);return true;
    }catch(e){E.toast('Eğitim deneyi açılamadı: '+e.message);return false}
    finally{endFileOperation(operation)}
  }
  const quickStartButton=$('#quickStartProject');if(quickStartButton)quickStartButton.onclick=()=>openStarter('control');
  for(const b of document.querySelectorAll('[data-example]'))b.onclick=()=>openStarter(b.dataset.example);
  $('#saveExampleCopy').onclick=()=>save(true);
  $('#showOpeningWarning').checked=window.DTSSafety.showOnStart(localStorage);$('#showOpeningWarning').onchange=e=>{try{window.DTSSafety.setShow(localStorage,e.target.checked)}catch{e.target.checked=true;E.toast('Açılış tercihi kaydedilemedi.')}};$('#replayOpeningWarning').onclick=()=>safety.show('opening');
  document.addEventListener('keydown',e=>{if(isHome||safety.visible||e.isComposing||!((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='s'))return;e.preventDefault();if($('#modal')?.hidden===false||document.querySelector?.('#arduinoIdeModal:not([hidden]),#hc05GuideModal:not([hidden])'))return;save(e.shiftKey)});
  // Drafts are automatic. Browser security still owns disk-file permissions and the tab-close confirmation UI.
  window.addEventListener('pagehide',()=>{if(!isHome&&!protectedProject())E.flushDraftSync?.()});
  window.addEventListener('beforeunload',e=>{if(isHome||protectedProject()||E.getProject().tutorialLesson||!fileDirty)return;E.flushDraftSync?.();e.preventDefault();e.returnValue=''});
  window.DTSStudio={store,safety,checkpoint,markDirty,markClean,home,load,open,save,createProject,renderProjects,repairDashboard:ensureDashboardIntegrity,openEducationPractice,protectedNotice,restoreExample,templateUI,chooseFolder,get hasUnsavedFileChanges(){return fileDirty},get isProtected(){return protectedProject()},get isHome(){return isHome}};
  document.querySelector('.topbar').inert=true;document.querySelector('.app-shell').inert=true;
  if(window.DTSSafety.showOnStart(localStorage))safety.show('opening');
  window.DTSStudio.ready=(async()=>{const p=E.getProject();if(Projects.isProtected(p))templateOriginal=Projects.clean(p);if(p.components.length||p.panel?.items?.length)try{await store.put(p)}catch(e){E.toast('Eski taslak taşınamadı: '+e.message)}try{await store.restoreFolder()}catch{}try{await store.hydrateIndex?.()}catch{}await renderProjects()})();
})();
