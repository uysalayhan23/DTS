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

test('changed startup modules have fresh cache revisions',()=>{
  assert.match(html,/safety\.js\?rev=20261221-startup-module-reload1/);
  assert.match(html,/studio\.js\?rev=20261221-startup-module-diagnostic1/);
});
