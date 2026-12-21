'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
const studio=fs.readFileSync(path.join(root,'dist/studio.js'),'utf8');
const launcher=fs.readFileSync(path.join(root,'BASLAT.bat'),'utf8');

test('startup diagnostics name every required application module and global',()=>{
  for(const [file,global] of [
    ['app.js','DTSEditor'],
    ['workspaces.js','DTSWorkspaces'],
    ['project-store.js','DTSProjects'],
    ['safety.js','DTSSafety']
  ]){
    assert.match(html,new RegExp('src="'+file.replace('.','\\.')+'(?:\\?[^" ]*)?"'));
    assert.ok(studio.includes('dist/'+file+' → '+global),file+' is not named in startup diagnostics');
    assert.ok(launcher.includes('if not exist "%ROOT%dist\\'+file+'" goto :stale_package'),file+' is not checked by BASLAT.bat');
  }
  assert.match(studio,/missingModules\.length/);
  assert.doesNotMatch(studio,/Gerekli uygulama modüllerinden biri yüklenemedi\./);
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

  assert.ok((html.match(/data-example=/g)||[]).length>=47,'prepared example groups are incomplete');
});

test('changed startup modules have fresh cache revisions',()=>{
  assert.match(html,/safety\.js\?rev=20261221-startup-module-reload1/);
  assert.match(html,/studio\.js\?rev=20261221-startup-module-diagnostic1/);
});
