(function(root,factory){
  'use strict';
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root&&root.addEventListener)root.DTSStartupDiagnostics=api.install(root);
})(typeof window==='undefined'?null:window,function(){
  'use strict';
  const required=new Set(['app.js','workspaces.js','project-store.js','safety.js']);
  function filename(url){
    return String(url||'').split(/[?#]/,1)[0].split(/[\\/]/).pop();
  }
  function install(target){
    const errors=new Map(),loaded=new Set();
    target.addEventListener('error',event=>{
      const element=event.target;
      if(element&&String(element.tagName).toUpperCase()==='SCRIPT'){
        const file=filename(element.src);
        if(required.has(file))errors.set(file,{kind:'resource'});
        return;
      }
      const file=filename(event.filename);
      if(required.has(file))errors.set(file,{kind:'runtime',message:String(event.message||'JavaScript hatası').slice(0,300)});
    },true);
    target.addEventListener('load',event=>{
      if(event.target&&String(event.target.tagName).toUpperCase()==='SCRIPT'){
        const file=filename(event.target.src);
        if(required.has(file))loaded.add(file);
      }
    },true);
    return {describe(file,global){
      const error=errors.get(file);
      if(error?.kind==='resource')return 'dist/'+file+' dosyası yüklenemedi';
      if(error?.kind==='runtime')return 'dist/'+file+' çalışırken hata oluştu: '+error.message;
      if(loaded.has(file))return 'dist/'+file+' yüklendi ancak '+global+' oluşturulmadı';
      return 'dist/'+file+' başlatılamadı ('+global+')';
    }};
  }
  return {install,filename};
});
