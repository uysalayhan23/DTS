'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const path=require('node:path');

const root=path.resolve(__dirname,'..');
function check(event,ref,base=''){
  return spawnSync(process.execPath,['scripts/check-v11920-lock.cjs'],{
    cwd:root,encoding:'utf8',
    env:{...process.env,GITHUB_EVENT_NAME:event,GITHUB_REF_NAME:ref,GITHUB_BASE_REF:base}
  });
}
test('manual main validation and release PR are permitted',()=>{
  for(const args of [['workflow_dispatch','main'],['workflow_dispatch','v1.19.20'],['pull_request','42/merge','v1.19.20']]){
    const r=check(...args);assert.equal(r.status,0,r.stdout+r.stderr);
  }
});
test('other refs and PR targets remain rejected',()=>{
  for(const args of [['push','main'],['workflow_dispatch','other'],['pull_request','42/merge','main']]){
    const r=check(...args);assert.notEqual(r.status,0);
  }
});
