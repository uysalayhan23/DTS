'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{pathToFileURL}=require('node:url'),{execFile,spawn}=require('node:child_process'),{promisify}=require('node:util'),{chromium}=require('playwright');
const exec=promisify(execFile),root=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);fs.mkdirSync(out,{recursive:true});
const report={candidate:'fb7a998164413c8c7736acef96390e1f13d374fd',distTree:'7e3a479b3e616a6195f08588fc152f9f05999f55',platform:process.platform,checks:[],errors:[],requests:[],scope:'ANA 769 native launcher, open picker, disk save; no inherited PASS.'};
const assert=(v,m)=>{if(!v)throw Error(m)};
const flush=()=>fs.writeFileSync(path.join(out,'browser-report.json'),JSON.stringify(report,null,2));
const check=async(name,fn)=>{try{const evidence=await fn();report.checks.push({name,pass:true,evidence});console.log('PASS '+name)}catch(e){report.checks.push({name,pass:false,error:String(e.stack||e)});console.error('FAIL '+name+': '+e.message)}finally{flush()}};
const ps=async(s,env={},timeout=40000)=>{const r=await exec('powershell.exe',['-NoProfile','-NonInteractive','-Command',s],{env:{...process.env,...env},timeout,maxBuffer:1024*1024,windowsHide:true});return r.stdout.trim()};
const launcher=String.raw`
$ErrorActionPreference='Stop'
$wins=@(Get-Process msedge,chrome,firefox,brave,opera -ErrorAction SilentlyContinue | Where-Object {$_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -like '*Devre Tasar*'})
@{windows=@($wins|ForEach-Object {@{pid=$_.Id;title=$_.MainWindowTitle;handle=$_.MainWindowHandle.ToInt64()}})}|ConvertTo-Json -Depth 5
`;
async function launchNormally(){
 const env={...process.env};delete env.DTS_LAUNCHER_TEST;
 const before=JSON.parse(await ps(launcher));assert(before.windows.length===0,'Pre-existing DTS window');
 const cmd=await new Promise((resolve,reject)=>{
  const stdout=fs.openSync(path.join(out,'launcher-stdout.log'),'w'),stderr=fs.openSync(path.join(out,'launcher-stderr.log'),'w');
  const child=spawn(process.env.ComSpec||'cmd.exe',['/d','/c','call','BASLAT.bat'],{cwd:root,env,stdio:['ignore',stdout,stderr],windowsHide:false});
  fs.closeSync(stdout);fs.closeSync(stderr);
  const timer=setTimeout(()=>{child.kill();reject(Error('Launcher timed out'))},125000);
  child.once('error',e=>{clearTimeout(timer);reject(e)});
  child.once('exit',(code,signal)=>{clearTimeout(timer);resolve({code,signal})});
 });
 const ev=JSON.parse(await ps(launcher));const evidence={exit:cmd.code,signal:cmd.signal,windows:ev.windows,mode:'normal BASLAT.bat'};
 fs.writeFileSync(path.join(out,'native-launcher.log'),JSON.stringify(evidence,null,2));
 assert(cmd.code===0,'Actual cmd exit '+cmd.code);
 assert(ev.windows.some(w=>w.handle>0),'No actual browser DTS window');
 for(const w of ev.windows)await ps('try{[void](Get-Process -Id '+w.pid+').CloseMainWindow()}catch{}');
 return evidence;
}
const permission=String.raw`
$ErrorActionPreference='Stop'
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
$ae=[Windows.Automation.AutomationElement];$scope=[Windows.Automation.TreeScope]
$pidFilter=[int]$env:ANA_BROWSER_PID
$seen=New-Object 'System.Collections.Generic.HashSet[string]'
function Capture([string]$name) {
 try {
  Add-Type -AssemblyName System.Windows.Forms,System.Drawing
  $bounds=[Windows.Forms.Screen]::PrimaryScreen.Bounds
  $bmp=New-Object Drawing.Bitmap($bounds.Width,$bounds.Height)
  $g=[Drawing.Graphics]::FromImage($bmp)
  $g.CopyFromScreen($bounds.Location,[Drawing.Point]::Empty,$bounds.Size)
  $bmp.Save((Join-Path $env:ANA_OUT $name),[Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose();$bmp.Dispose()
 } catch {}
}
$end=(Get-Date).AddSeconds(27)
$first=$true
do {
 foreach($w in $ae::RootElement.FindAll($scope::Children,[Windows.Automation.Condition]::TrueCondition)){
  try{
   if($w.Current.ProcessId -ne $pidFilter -or $w.Current.IsOffscreen){continue}
   $nodes=$w.FindAll($scope::Descendants,[Windows.Automation.Condition]::TrueCondition)
   $labels=@()
   foreach($node in $nodes){
    try{if(-not $node.Current.IsOffscreen -and $node.Current.Name){$labels+=$node.Current.Name;[void]$seen.Add($node.Current.Name)}}catch{}
   }
   $prompt=($labels -join ' ') -match '(?i)(edit files?|save changes|write access|file access|native-open\.odsdevre|edit access|modify files?)'
   if(-not $prompt){continue}
   foreach($bt in $nodes){
    try{
     if($bt.Current.ControlType -ne [Windows.Automation.ControlType]::Button -or $bt.Current.IsOffscreen -or $bt.Current.Name -notmatch '^(Allow|Allow this time|Allow editing|Allow changes|Allow access|Allow edit|Allow file access|Allow once|Allow for this visit|Edit files|Save changes)$'){continue}
     $name=$bt.Current.Name
     Capture 'permission-before.png'
     $bt.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
     @{permissionButton=$name;pid=$pidFilter;labels=@($seen|Select-Object -First 150)}|ConvertTo-Json -Depth 4;exit 0
    }catch{}
   }
  }catch{}
 }
 if($first){Capture 'permission-initial-desktop.png';$first=$false}
 Start-Sleep -Milliseconds 300
}while((Get-Date) -lt $end)
Capture 'permission-last-desktop.png'
@{permissionButton=$null;pid=$pidFilter;labels=@($seen|Select-Object -First 200);result='No matching visible permission control'}|ConvertTo-Json -Depth 4
`;
const url=pathToFileURL(path.join(root,'dist','index.html')).href;
let browser,ctx,page,edgeProcess;
async function start(b){
 if(ctx)await ctx.close();
 ctx=b.contexts()[0];assert(ctx,'Default persistent browser context missing');
 await ctx.route(/^https?:\/\//,r=>{report.requests.push(r.request().url());return r.abort()});
 page=await ctx.newPage();page.on('pageerror',e=>report.errors.push(e.message));page.on('requestfailed',r=>{if(r.url().startsWith('file:'))report.errors.push('LOCAL REQUEST FAILED '+r.url())});
 page.on('dialog',async d=>{(report.dialogs??=[]).push({type:d.type(),message:d.message()});if(d.type()==='beforeunload')await d.accept();else await d.dismiss()});
 await page.goto(url,{waitUntil:'load',timeout:60000});await page.waitForFunction(()=>window.DTSStudio&&window.DTSEditor,{},{timeout:30000});await page.evaluate(async()=>{await DTSStudio.ready});
 const a=page.locator('#safetyAcknowledge');if(await a.isVisible())await a.click();await page.locator('#dashboard').waitFor({state:'visible'});
}
const shot=async n=>{await page.screenshot({path:path.join(out,n+'.png')});return n+'.png'};
async function named(mode,name){await page.locator('[data-new-mode="'+mode+'"]').click();await page.locator('#newProjectName').fill(name);await page.locator('#modalConfirm').click();await page.locator('#modal').waitFor({state:'hidden'});await page.waitForFunction(([m,n])=>!DTSStudio.isHome&&DTSEditor.getProject().workspaceMode===m&&DTSEditor.getProject().name===n,[mode,name]);}
(async()=>{try{
 assert(process.platform==='win32','Not Windows');
 await check('normal BASLAT.bat and actual Windows Edge window',launchNormally);
 let nativeReady=false,fixture,id;
 await check('actual Windows native open picker and disk project import',async()=>{const profile=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'r60-edge-'));
 const edge= [path.join(process.env['ProgramFiles(x86)']||'C:\\Program Files (x86)','Microsoft','Edge','Application','msedge.exe'),path.join(process.env.ProgramFiles||'C:\\Program Files','Microsoft','Edge','Application','msedge.exe')].find(x=>fs.existsSync(x));
 assert(edge,'Edge executable missing');
 edgeProcess=spawn(edge,['--user-data-dir='+profile,'--remote-debugging-port=0','--no-first-run','--no-default-browser-check','--disable-background-mode','about:blank'],{stdio:'ignore',windowsHide:false});
 const portfile=path.join(profile,'DevToolsActivePort');for(let i=0;i<100&&!fs.existsSync(portfile);i++)await new Promise(r=>setTimeout(r,250));
 assert(fs.existsSync(portfile),'Edge DevTools port missing');
 browser=await chromium.connectOverCDP('http://127.0.0.1:'+fs.readFileSync(portfile,'utf8').split(/\r?\n/)[0]);
 await start(browser);assert(await page.evaluate(()=>typeof window.showOpenFilePicker==='function'),'Native File System Access picker unavailable');const p=await page.evaluate(()=>{const p=DTSProjects.editableCopy(DTSProjects.validate(DTSProjects.migrate(JSON.parse(JSON.stringify(DTSEnergy37R7.catalog['plc-r37r7-transfer'])))));p.name='R60 Native File Fixture';return DTSProjects.clean(p)});id=p.projectId;const dir=fs.mkdtempSync(path.join(process.env.RUNNER_TEMP||require('node:os').tmpdir(),'ana-r60-'));fixture=path.join(dir,'native-open.odsdevre');fs.writeFileSync(fixture,JSON.stringify(p,null,2));const pick=exec('powershell.exe',['-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',path.join(__dirname,'..','ana-r60-remote','r60-source-repair','native-picker.ps1'),'-Fixture',fixture,'-BrowserPid',String(edgeProcess.pid)],{timeout:55000,maxBuffer:1048576}).then(r=>r.stdout.trim());const [,raw]=await Promise.all([page.locator('#dashboardOpen').click({timeout:50000}),pick]);const ev=JSON.parse(raw);assert(ev.handle>0&&ev.method==='Win32 native dialog'&&ev.chosen===fixture,'wrong native picker proof');await page.waitForFunction(id=>!DTSStudio.isHome&&DTSEditor.getProject().projectId===id,id,{timeout:20000});await page.waitForFunction(()=>!document.querySelector('#saveBtn').disabled);nativeReady=true;return {...ev,prerequisiteOnly:true}});
 await check('actual disk save to opened native project file',async()=>{assert(nativeReady,'Native open prerequisite did not pass');const prior=crypto.createHash('sha256').update(fs.readFileSync(fixture)).digest('hex');await page.evaluate(()=>{const p=DTSEditor.getProject();p.components.find(x=>x.id==='tx').r7Period=.321;DTSEditor.changed()});await page.bringToFront();const perm=ps(permission,{ANA_BROWSER_PID:String(edgeProcess.pid),ANA_OUT:out},40000).catch(e=>String(e));await page.locator('#saveBtn').click();let result=null;for(let i=0;i<120;i++){await new Promise(r=>setTimeout(r,300));try{const v=JSON.parse(fs.readFileSync(fixture,'utf8'));if(v.projectId===id&&v.components.find(x=>x.id==='tx')?.r7Period===.321){result=v;break}}catch{}}const permissionLog=await perm;const state=await page.evaluate(()=>({text:document.body.innerText.slice(-12000),buttonDisabled:document.querySelector('#saveBtn')?.disabled,buttonTitle:document.querySelector('#saveBtn')?.title,ariaBusy:document.querySelector('#saveBtn')?.getAttribute('aria-busy'),projectId:DTSEditor.getProject().projectId,period:DTSEditor.getProject().components.find(x=>x.id==='tx')?.r7Period,active: navigator.userActivation?.isActive}));fs.writeFileSync(path.join(out,'save-diagnostics.json'),JSON.stringify({permissionLog,state,fixture,actual:JSON.parse(fs.readFileSync(fixture,'utf8'))},null,2));await shot('10-save-outcome');assert(result,'Actual file on disk was not updated; see save-diagnostics.json');const after=crypto.createHash('sha256').update(fs.readFileSync(fixture)).digest('hex');assert(prior!==after,'Disk bytes unchanged');fs.copyFileSync(fixture,path.join(out,'native-saved.odsdevre'));await shot('10-native-saved');return {prior,after,period:.321,permissionLog}});
 }catch(e){report.fatal=String(e.stack||e)}finally{try{await ctx?.close();await browser?.close();edgeProcess?.kill()}catch{}flush();console.log(JSON.stringify(report,null,2));if(report.checks.length!==3||report.checks.some(x=>!x.pass)||report.errors.length||report.requests.length||report.fatal)process.exitCode=1}})();
