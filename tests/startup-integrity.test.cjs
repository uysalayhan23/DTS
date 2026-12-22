'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('dist/index.html'),studio=read('dist/studio.js'),launcher=read('BASLAT.bat');

test('startup checks every required module and its global',()=>{
  for(const [file,global] of [
    ['app.js','DTSEditor'],['workspaces.js','DTSWorkspaces'],
    ['project-store.js','DTSProjects'],['safety.js','DTSSafety']
  ]){
    assert.match(html,new RegExp('src="'+file.replace('.','\\.')+'(?:\\?[^" ]*)?"'));
    assert.ok(studio.includes("'"+file+"','"+global+"'"),file+' global not checked');
    assert.ok(launcher.includes('if not exist "%ROOT%dist\\'+file+'" goto :stale_package'));
  }
  assert.match(studio,/missingModules\.length/);
  assert.match(studio,/DTSStartupDiagnostics\?\.describe/);
});

test('dashboard keeps project, starter-example, and editor entry points',()=>{
  for(const id of [
    'projectCards','folderStatus','folderNotice','dashboardOpen',
    'chooseProjectFolder','refreshProjects','homeBtn','newBtn','saveBtn',
    'openBtn','exportBtn','exampleProtection','saveExampleCopy',
    'safetyModal','safetyAcknowledge','showOpeningWarning','replayOpeningWarning',
    'componentLibrary','workspace','propertiesPanel'
  ]) assert.ok(html.includes('id="'+id+'"'),'dashboard is missing #'+id);
  for(const example of [
    'control','acs800panel','v20bop','ht2115',
    'hcfa_x2e_pulse_npn','dold_bg5933','encoder_control_119'
  ]) assert.ok(html.includes('data-example="'+example+'"'),'starter example is missing: '+example);
  assert.ok((html.match(/data-example=/g)||[]).length>=47);
});

test('launcher preflight rejects missing essential markup',()=>{
  const checks=[...launcher.matchAll(/findstr \/C:"([^"]+)" "%INDEX%" >nul 2>&1 \|\| goto :stale_package/g)].map(m=>m[1]);
  for(const marker of ['projectCards','folderStatus','dashboardOpen','homeBtn','safetyModal','safetyAcknowledge','componentLibrary','workspace','propertiesPanel','v20bop']){
    assert.ok(checks.includes(marker),'missing preflight check: '+marker);
    assert.ok(html.includes(marker),'missing markup: '+marker);
    const damaged=html.split(marker).join('');
    assert.equal(checks.every(x=>damaged.includes(x)),false);
  }
});

test('diagnostics precede application modules and cache revisions are current',()=>{
  const diag=html.indexOf('startup-diagnostics.js?rev=');
  assert.ok(diag>=0&&diag<html.indexOf('workspaces.js?rev='));
  assert.ok(diag<html.indexOf('app.js?rev='));
  assert.match(html,/safety\.js\?rev=20261221-startup-module-reload1/);
  assert.match(html,/studio\.js\?rev=20261222-startup-diagnostic2/);
});
