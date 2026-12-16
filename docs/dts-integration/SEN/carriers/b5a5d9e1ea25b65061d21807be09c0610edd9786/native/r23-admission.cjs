const blockedReplayKey=k=>k==='__proto__'||k==='constructor'||k==='prototype';
const admissionFailures=new WeakMap();
function rejectAdmission(reason){const token={};admissionFailures.set(token,reason);throw token;}
// These are evidence fields, not a required-field schema: genuinely absent
// values retain the historical missing/invalid semantics. A hidden own field or
// an inherited/virtual read contradicting the descriptor inventory is rejected.
const evidenceFields={
 packet:['id','arrival','value','status','epoch','drop','physical'],
 decision:['target','decision','kind','value','ids','bound','bt','u','epoch','version','slope','plc','plcStandard','qualityBlock','boundAssumptionValid','asymmetryViolationIds'],
 status:['reason','version','stamp','bt'],quality:['reason','t','liveQualityBlock','liveQuality']
};
const captureDescriptor=Object.getOwnPropertyDescriptor,captureKeys=Reflect.ownKeys,captureProto=Object.getPrototypeOf,captureExtensible=Object.isExtensible,captureSame=Object.is;
const captureLimits=Object.freeze({depth:64,nodes:100000,slots:1000000,array:1000000,arraySlots:1000000});
// A source-wide descriptor inventory precedes ordinary reads, including
// both ledgers. A single flat value buffer replaces per-node baseline arrays.
// No foreign references survive in the private evidence graph.
const roleBits={packets:1,decisions:2,packet:4,decision:8,status:16,quality:32};
// Two descriptor attribute bits per slot, packed into 32-bit words.
// No extra foreign descriptor reads; writable/configurable changes now fail closed.
function descriptorBits(d){return (d.writable?1:0)|(d.configurable?2:0);}
// Default writable/configurable data properties need no stored exception.
function rememberAttributes(ctx,i,d){if(d.writable&&d.configurable)return;const w=i>>>4;ctx.attributes[w]=(ctx.attributes[w]??0)|((descriptorBits(d)^3)<<((i&15)*2));}
function checkOmitted(v,node,role){
 // A single private list is sufficient for the usual one-role record.
 // Multi-role aliases retain independent ordered lists.
 let absent;
 if(node.omittedRole===role)absent=node.omittedKeys;
 else{
  absent=node.omitted?.[role];
  if(absent===undefined){
   absent=[];
   for(const k of evidenceFields[role])if(!node.keys.includes(k))absent.push(k);
   if(node.omittedRole===undefined){node.omittedRole=role;node.omittedKeys=absent;}
   else (node.omitted??=Object.create(null))[role]=absent;
  }
 }
 for(let i=0;i<absent.length;i++){
  const k=absent[i];if(captureDescriptor(v,k)||v[k]!==undefined)rejectAdmission('omitted-evidence');
 }
}
function childRole(role,key){return role==='packets'?'packet':role==='decisions'?'decision':key==='status'&&role==='packet'?'status':key==='qualityBlock'&&role==='decision'?'quality':'';}
function validateRole(node,ctx,role,depth){
 if(!role)return;
 const bit=roleBits[role];if(node.roles&bit)return;
 if(depth>captureLimits.depth)rejectAdmission('ledger-depth');
 node.roles|=bit;
 // Leaf evidence roles have no nested role edges.
 if(role==='status'||role==='quality')return;
 if(role==='packets'||role==='decisions'){
  if(!node.array||node.keys.length!==node.length+1)rejectAdmission('ledger-array');
 }
 // Revisit nested alias roles even if first encountered through extra data.
 for(let i=0;i<node.keys.length;i++){
  const key=node.keys[i];if(node.array&&key==='length')continue;
  const next=childRole(role,key);if(!next)continue;
  const v=ctx.values[node.offset+i];
  if(v!==null&&typeof v==='object'){const child=ctx.nodes.get(v);if(!child||child.active)rejectAdmission('cycle');validateRole(child,ctx,next,depth+1);}
 }
}
function inventoryLedger(v,ctx,role='',depth=0){
 const requiredArray=role==='packets'||role==='decisions';
 if(v===null||typeof v!=='object'){
  if(requiredArray)rejectAdmission('ledger-array');
  if(typeof v==='function'||typeof v==='symbol'||typeof v==='bigint')rejectAdmission('unsupported-value');
  return;
 }
 if(depth>captureLimits.depth)rejectAdmission('ledger-depth');
 const previous=ctx.nodes.get(v);
 if(previous){if(previous.active)rejectAdmission('cycle');if(depth+previous.height>captureLimits.depth)rejectAdmission('ledger-depth');validateRole(previous,ctx,role,depth);return previous.height;}
 if(ctx.nodes.size>=captureLimits.nodes)rejectAdmission('ledger-budget');
 const array=Array.isArray(v),proto=captureProto(v),extensible=captureExtensible(v);
 if(requiredArray&&!array)rejectAdmission('ledger-array');
 if(array?proto!==Array.prototype:proto!==Object.prototype&&proto!==null)rejectAdmission('prototype');
 const keys=captureKeys(v),lengthDescriptor=array?captureDescriptor(v,'length'):null,length=array?lengthDescriptor?.value:null;
 if(array&&(!lengthDescriptor||!('value' in lengthDescriptor)||lengthDescriptor.enumerable))rejectAdmission('descriptor');
 if(array&&(!Number.isSafeInteger(length)||length<0||length>captureLimits.array||requiredArray&&keys.length!==length+1))rejectAdmission('ledger-length');
 if(array&&(ctx.arraySlots+=length)>captureLimits.arraySlots)rejectAdmission('ledger-budget');
 const offset=ctx.values.length;
 if(offset+keys.length>captureLimits.slots)rejectAdmission('ledger-budget');
 const node={v,array,proto,extensible,keys,length,offset,roles:0,active:true,copy:null,height:0,hasAttributes:array};
 ctx.nodes.set(v,node);ctx.values.length=offset+keys.length;
 for(let i=0;i<keys.length;i++){
  const key=keys[i];
  if(array&&key==='length'){ctx.values[offset+i]=length;rememberAttributes(ctx,offset+i,lengthDescriptor);continue;}
  if(typeof key!=='string')rejectAdmission('descriptor');
  if(array){const index=Number(key);if(!Number.isInteger(index)||index<0||index>=length||String(index)!==key)rejectAdmission('descriptor');}
  else if(blockedReplayKey(key))rejectAdmission('descriptor');
  const d=captureDescriptor(v,key);
  if(!d||!('value' in d)||!d.enumerable)rejectAdmission('descriptor');
  ctx.values[offset+i]=d.value;if(!d.writable||!d.configurable){node.hasAttributes=true;rememberAttributes(ctx,offset+i,d);}
 }
 // Primitive leaves do not create inventory nodes or role edges. Keep the
 // unsupported-value rejection and the exact object-depth check.
 for(let i=0;i<keys.length;i++){
  const key=keys[i];if(array&&key==='length')continue;
  const value=ctx.values[offset+i],kind=typeof value;
  if(value===null||kind!=='object'){
   if(kind==='function'||kind==='symbol'||kind==='bigint')rejectAdmission('unsupported-value');
   continue;
  }
  const height=inventoryLedger(value,ctx,childRole(role,key),depth+1);
  node.height=Math.max(node.height,height+1);
 }
 // The first traversal already propagated child roles; only alias promotion needs a second walk.
 node.active=false;node.roles|=roleBits[role]??0;return node.height;
}
function projectLedger(v,ctx){
 if(v===null||typeof v!=='object')return v;
 const node=ctx.nodes.get(v);if(!node)rejectAdmission('descriptor');
 if(node.copy)return node.copy;
 const copy=node.array?new Array(node.length):Object.create(null);
 for(let i=0;i<node.keys.length;i++){
  const key=node.keys[i];if(node.array&&key==='length')continue;
  const value=ctx.values[node.offset+i];copy[key]=value!==null&&typeof value==='object'?projectLedger(value,ctx):value;
 }
 if(!node.array&&node.proto!==null)Object.setPrototypeOf(copy,node.proto);
 node.copy=Object.freeze(copy);return node.copy;
}
function verifyBaseline(node,ctx){
 const {v,keys,offset,array,proto}=node,finalKeys=captureKeys(v);
 if(finalKeys.length!==keys.length||captureProto(v)!==proto||captureExtensible(v)!==node.extensible)rejectAdmission('capture-mutation');
 // Common mutable data records need no packed-attribute lookup.
 if(!node.hasAttributes){
  const values=ctx.values;
  for(let i=0;i<keys.length;i++){
   const key=keys[i];if(finalKeys[i]!==key)rejectAdmission('capture-mutation');
   const d=captureDescriptor(v,key);
   if(!d||!('value' in d)||!captureSame(d.value,values[offset+i])||!d.enumerable||!d.writable||!d.configurable)rejectAdmission('capture-mutation');
  }
  return;
 }
 let word=ctx.attributes[offset>>>4];
 for(let i=0;i<keys.length;i++){
  const key=keys[i];if(finalKeys[i]!==key)rejectAdmission('capture-mutation');
  const d=captureDescriptor(v,key);
  if(!d||!('value' in d)||!captureSame(d.value,ctx.values[offset+i])||d.enumerable===(array&&key==='length'))rejectAdmission('capture-mutation');
  const slot=offset+i;if(i&&(slot&15)===0)word=ctx.attributes[slot>>>4];
  if(word===undefined?!(d.writable&&d.configurable):((((word>>>((slot&15)*2))&3)^3)!==((d.writable?1:0)|(d.configurable?2:0))))rejectAdmission('capture-mutation');
 }
}
function admitSourceLedger(raw,id,issues){
 try{
  const proto=raw&&captureProto(raw);
  if(!raw||typeof raw!=='object'||Array.isArray(raw)||(proto!==Object.prototype&&proto!==null))rejectAdmission('source-shape');
  const extensible=captureExtensible(raw),keys=captureKeys(raw),ctx={nodes:new Map(),values:[],attributes:[],arraySlots:0};
  if(keys.length>captureLimits.slots)rejectAdmission('ledger-budget');
  let rootHasAttributes=false;
  for(let i=0;i<keys.length;i++){
   const key=keys[i];if(typeof key!=='string'||blockedReplayKey(key))rejectAdmission('descriptor');
   const d=captureDescriptor(raw,key);if(!d||!('value' in d)||!d.enumerable)rejectAdmission('descriptor');
   ctx.values.push(d.value);if(!d.writable||!d.configurable){rootHasAttributes=true;rememberAttributes(ctx,i,d);}
  }
  for(let i=0;i<keys.length;i++)if(keys[i]==='decisions'||keys[i]==='packets')inventoryLedger(ctx.values[i],ctx,keys[i]);
  // All ordinary reads happen after the entire source baseline exists.
  for(let i=0;i<keys.length;i++)if(!captureSame(raw[keys[i]],ctx.values[i]))rejectAdmission('read-mismatch');
  for(const node of ctx.nodes.values()){
   for(let i=0;i<node.keys.length;i++)if(!captureSame(node.v[node.keys[i]],ctx.values[node.offset+i]))rejectAdmission('read-mismatch');
   // Only evidence-bearing roles have omission fields. Preserve observation order.
   const roles=node.roles;
   if(roles&4)checkOmitted(node.v,node,'packet');
   if(roles&8)checkOmitted(node.v,node,'decision');
   if(roles&16)checkOmitted(node.v,node,'status');
   if(roles&32)checkOmitted(node.v,node,'quality');
  }
  // Final source-wide recheck catches observable edits to earlier records.
  for(const node of ctx.nodes.values())verifyBaseline(node,ctx);
  const rootBaseline={v:raw,keys,offset:0,array:false,proto,extensible,hasAttributes:rootHasAttributes};
  verifyBaseline(rootBaseline,ctx);
  // Re-observe absent evidence after the first final descriptor pass. A
  // virtual or inherited field can appear without changing the own-key list.
  for(const node of ctx.nodes.values()){
   const roles=node.roles;
   if(roles&4)checkOmitted(node.v,node,'packet');
   if(roles&8)checkOmitted(node.v,node,'decision');
   if(roles&16)checkOmitted(node.v,node,'status');
   if(roles&32)checkOmitted(node.v,node,'quality');
  }
  // A later descriptor trap can mutate an already checked record. A second
  // observation catches persistent one-shot edits, not coordinated ABA.
  for(const node of ctx.nodes.values())verifyBaseline(node,ctx);
  verifyBaseline(rootBaseline,ctx);
  const copy=Object.create(null);
  for(let i=0;i<keys.length;i++){const key=keys[i],v=ctx.values[i];copy[key]=key==='decisions'||key==='packets'?projectLedger(v,ctx):v;}
  if(!Object.hasOwn(copy,'decisions')||!Object.hasOwn(copy,'packets')||!Array.isArray(copy.decisions)||!Array.isArray(copy.packets))rejectAdmission('ledger-array');
  Object.setPrototypeOf(copy,Object.prototype);return Object.freeze(copy);
 }catch(e){
  const detail=admissionFailures.get(e)??'source-access-failure';
  issues.push(Object.freeze({id,reason:'source-ledger-unverified',detail,decision:null,scope:'source-ledger'}));
  return Object.freeze({decisions:Object.freeze([]),packets:Object.freeze([])});
 }
}

module.exports=admitSourceLedger;
