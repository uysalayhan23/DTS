(function(root){
  'use strict';
  // Read-only view of the editor's undo/redo stacks. No saved-project schema changes.
  function sync(history,future,doc=root.document){
    if(!doc?.getElementById)return;
    for(const [id,label,keys,stack] of [['undoBtn','Geri al','Ctrl+Z',history],['redoBtn','Yinele','Ctrl+Y / Ctrl+Shift+Z',future]]){
      const button=doc.getElementById(id),count=Array.isArray(stack)?stack.length:0;
      if(!button)continue;
      const display=button.querySelector('[data-history-count]'),number=String(count),description=label+' · '+count+' işlem · '+keys;
      if(display&&display.textContent!==number)display.textContent=number;
      if(button.title!==description)button.title=description;
      if(button.getAttribute('aria-label')!==description)button.setAttribute('aria-label',description);
    }
  }
  const api={sync};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSHistoryUI=api;
})(typeof window==='undefined'?globalThis:window);
