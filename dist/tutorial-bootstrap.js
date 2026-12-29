(function(root){
'use strict';
if(root.DTSTutorialBootstrap)return;
let loading=null;
function load(src){
 return new Promise((resolve,reject)=>{
  const old=[...document.querySelectorAll('script[src]')].find(s=>s.getAttribute('src')?.split('?')[0]===src.split('?')[0]);
  if(old){
   // Never silently reuse the previous cache version of a curriculum layer.
   if(old.getAttribute('src')!==src)return reject(new Error(src+' önbellek sürümü uyuşmuyor; sayfayı yenileyin'));
   if(old.dataset.loadFailed==='1')old.remove();
   else{
    if(old.dataset.loaded==='1'||old.readyState==='complete')return resolve();
    old.addEventListener('load',()=>{old.dataset.loaded='1';resolve()},{once:true});
    old.addEventListener('error',()=>{old.dataset.loadFailed='1';old.remove();reject(new Error(src+' yüklenemedi'))},{once:true});
    return;
   }
  }
  const s=document.createElement('script');s.src=src;s.async=false;s.dataset.tutorialLazy='1';
  s.addEventListener('load',()=>{s.dataset.loaded='1';resolve()},{once:true});
  s.addEventListener('error',()=>{s.dataset.loadFailed='1';s.remove();reject(new Error(src+' yüklenemedi'))},{once:true});
  document.head.appendChild(s);
 });
}
async function ensure(){
 // Only a successfully completed full bootstrap is reusable. The mode
 // object appears before the final enhancements layer has loaded.
 if(loading)return loading;
 loading=(async()=>{
  await load('tutorial-lessons.js?v=20261025-illuminated-bell1');
  await load('tutorial-micro-hints.js?v=1.19.20-micro-hints1');
  await load('tutorial-mode.js?v=20261228-encoder-sound-pir-optical060-analog075-distance080-sensor090-classification100-sensor105-principles111-assess115-sensor120-thermal125-sensor128');
  await load('tutorial-enhancements.js?v=1.19.20-coach-restore1-a17-pointer1');
  // A browser can emit 'load' even if execution aborted before publishing an API.
  // Do not mark a partial initialization ready or rerun scripts that may have side effects.
  if(typeof root.DTSTutorialMode?.openHub!=='function'||
     typeof root.DTSTutorialEnhancements?.decorateQuiz!=='function'||
     typeof root.DTSTutorialEnhancements?.enforce!=='function')
   throw new Error('Öğretici Modu başlatılamadı: yüklenen API doğrulanamadı; sayfayı yenileyin');
  return root.DTSTutorialMode;
 })().catch(e=>{loading=null;throw e});
 return loading;
}
document.addEventListener('click',async e=>{
 const b=e.target.closest?.('[data-open-tutorial]');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 b.disabled=true;const old=b.innerHTML;b.innerHTML=old.replace(/<b>[\s\S]*?<\/b>/,'<b>Öğretici hazırlanıyor…</b>');
 try{const mode=await ensure();await mode.openHub()}
 catch(err){root.DTSEditor?.toast?.('Öğretici açılamadı: '+(err?.message||err));}
 finally{b.disabled=false;b.innerHTML=old}
},true);
root.DTSTutorialBootstrap={ensure};
})(typeof window==='undefined'?globalThis:window);
