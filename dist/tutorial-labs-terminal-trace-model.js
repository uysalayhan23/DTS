/* Read-only conductor topology inspector. Windings are never treated as wires. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.DTSLabTerminalTrace=api;
})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 function analyze(pins,wires){
  if(!Array.isArray(pins)||!pins.length||new Set(pins).size!==pins.length||!pins.every(p=>typeof p==='string'&&p))throw Error('Geçersiz terminal listesi');
  if(!Array.isArray(wires))throw Error('Geçersiz iletken listesi');
  const adj=new Map(pins.map(p=>[p,[]])),ids=new Set(),pairs=new Set();
  for(const w of wires){
   if(!w||typeof w.id!=='string'||!w.id||ids.has(w.id)||!adj.has(w.a)||!adj.has(w.b)||w.a===w.b)throw Error('Geçersiz iletken');
   const pair=JSON.stringify([w.a,w.b].sort());
   if(pairs.has(pair))throw Error('Yinelenen iletken');
   pairs.add(pair);ids.add(w.id);adj.get(w.a).push({to:w.b,id:w.id});adj.get(w.b).push({to:w.a,id:w.id});
  }
  function path(from,to,excluded){
   if(!adj.has(from)||!adj.has(to))throw Error('Bilinmeyen terminal');
   const queue=[from],prev=new Map([[from,null]]);
   for(let i=0;i<queue.length;i++){
    const p=queue[i];if(p===to)break;
    for(const e of adj.get(p))if(e.id!==excluded&&!prev.has(e.to)){prev.set(e.to,{from:p,id:e.id});queue.push(e.to);}
   }
   if(!prev.has(to))return null;
   const terminals=[to],wireIds=[];let p=to;
   while(p!==from){const e=prev.get(p);wireIds.unshift(e.id);terminals.unshift(e.from);p=e.from;}
   return {terminals,wireIds};
  }
  const seen=new Set(),groups=[];
  for(const p of pins){
   if(seen.has(p))continue;
   const members=pins.filter(q=>path(p,q)!==null);
   members.forEach(q=>seen.add(q));
   const set=new Set(members),links=wires.filter(w=>set.has(w.a)&&set.has(w.b));
   groups.push({members,wireIds:links.map(w=>w.id),cycles:links.length-members.length+1,
    redundant:links.filter(w=>path(w.a,w.b,w.id)!==null).map(w=>w.id)});
  }
  return {groups,path,groupOf:p=>groups.find(g=>g.members.includes(p))||null};
 }
 return Object.freeze({analyze});
});
