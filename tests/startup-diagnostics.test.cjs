'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {install,filename}=require('../dist/startup-diagnostics.js');

function fixture(){
  const handlers={};
  const diagnostics=install({addEventListener(type,fn,capture){assert.equal(capture,true);handlers[type]=fn}});
  return {diagnostics,emit:(type,event)=>handlers[type](event)};
}

test('resource failures, runtime errors and missing exports are distinguished',()=>{
  const {diagnostics:d,emit}=fixture();
  assert.match(d.describe('app.js','DTSEditor'),/başlatılamadı/);
  emit('load',{target:{tagName:'SCRIPT',src:'file:///D:/dist/app.js?rev=1'}});
  assert.match(d.describe('app.js','DTSEditor'),/yüklendi ancak DTSEditor oluşturulmadı/);
  emit('error',{filename:'file:///D:/dist/app.js?rev=1',message:'ReferenceError: example'});
  assert.match(d.describe('app.js','DTSEditor'),/çalışırken hata oluştu: ReferenceError/);
  emit('error',{target:{tagName:'SCRIPT',src:'file:///D:/dist/safety.js'}});
  assert.match(d.describe('safety.js','DTSSafety'),/dosyası yüklenemedi/);
});

test('unrelated errors do not misidentify required modules',()=>{
  const {diagnostics:d,emit}=fixture();
  emit('error',{filename:'https://example.org/other.js',message:'error'});
  assert.match(d.describe('app.js','DTSEditor'),/başlatılamadı/);
  assert.equal(filename('file:///C:/dist/app.js?rev=2#x'),'app.js');
});
