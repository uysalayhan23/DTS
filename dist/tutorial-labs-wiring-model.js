/* DTS LAB VISUAL08-A — ideal, isolated educational terminal topology. No physical control. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabWiring=api;})(typeof window==='object'?window:globalThis,function(){'use strict';
const P=Object.freeze({motor:Object.freeze(['L1','L2','L3','U1','U2','V1','V2','W1','W2']),transformer:Object.freeze(['L','N','P1','P2','X1','X2','Y1','Y2','A','B'])});
const MW=[['U1','U2'],['V1','V2'],['W1','W2']];const TW=[['X1','X2'],['Y1','Y2']];
const result=(reason,extra={})=>({ready:false,reason,topology:null,direction:null,windingVolts:null,outputVolts:null,...extra});
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function nets(pins,wires){const parent=new Map(pins.map(p=>[p,p]));const find=p=>{while(parent.get(p)!==p)p=parent.get(p);return p};for(const w of wires)parent.set(find(w.a),find(w.b));return new Map(pins.map(p=>[p,find(p)]))}
const distinct=a=>new Set(a).size===a.length;
const pair=(a,b)=>[a,b].sort().join('|');
function motor(n,c){const lines=['L1','L2','L3'].map(x=>n.get(x));if(!distinct(lines))return result('source-short');const ws=MW.map(w=>w.map(x=>n.get(x)));if(ws.some(([a,b])=>a===b))return result('winding-short');const all=new Set(ws.flat());const supply=new Set(lines);if(lines.some(l=>!all.has(l)))return result('incomplete');let topology=null;const extra=[...all].filter(x=>!supply.has(x));
if(extra.length===1){const common=extra[0];if([0,1].some(i=>ws.every(w=>w[i]===common)&&distinct(ws.map(w=>w[1-i]))&&ws.every(w=>supply.has(w[1-i]))))topology='star';}
else if(extra.length===0&&ws.every(w=>supply.has(w[0])&&supply.has(w[1]))&&distinct(ws.map(w=>pair(...w)))&&lines.every(l=>ws.filter(w=>w[0]===l).length===1&&ws.filter(w=>w[1]===l).length===1))topology='delta';
if(!topology)return result('unsupported');
const phase=c.supply/Math.sqrt(3),values=new Map(lines.map((l,i)=>[l,[phase*Math.cos(-i*2*Math.PI/3),phase*Math.sin(-i*2*Math.PI/3)]]));if(topology==='star')values.set(extra[0],[0,0]);const vectors=ws.map(([a,b])=>values.get(a).map((v,i)=>v-values.get(b)[i]));const v=topology==='star'?phase:c.supply;const cross=vectors[0][0]*vectors[1][1]-vectors[0][1]*vectors[1][0];const direction=cross<0?'forward':'reverse';const ratio=v/c.plate;const reason=ratio>1.05?'overvoltage':ratio<.95?'undervoltage':'ready';return result(reason,{ready:reason!=='overvoltage',topology,direction,windingVolts:v,vectors,ratio})}
function transformer(n){const l=n.get('L'),z=n.get('N');if(l===z)return result('source-short');const primary=['L','N','P1','P2'].map(x=>n.get(x)),secondary=['X1','X2','Y1','Y2','A','B'].map(x=>n.get(x));if(primary.some(p=>secondary.includes(p)))return result('isolation');const a=n.get('A'),b=n.get('B');if(a===b)return result('output-short');const p1=n.get('P1'),p2=n.get('P2');if(p1===p2)return result('winding-short');if(!((p1===l&&p2===z)||(p1===z&&p2===l)))return result('incomplete');const sign=p1===l?1:-1;const edges=TW.map(w=>w.map(x=>n.get(x)));if(edges.some(([x,y])=>x===y))return result('winding-short');const all=new Set(edges.flat());if(!all.has(a)||!all.has(b))return result('incomplete');const signed=(w,start)=>w[0]===start?12*sign:-12*sign;
if(all.size===2){const v=edges.map(w=>signed(w,a));if(v[0]!==v[1])return result('opposed-parallel');return result('ready',{ready:true,topology:'parallel',outputVolts:v[0]});}
if(all.size===3){const m=[...all].find(x=>x!==a&&x!==b),e1=edges.find(w=>w.includes(a)&&w.includes(m)),e2=edges.find(w=>w.includes(m)&&w.includes(b));if(e1&&e2&&e1!==e2){const v=signed(e1,a)+signed(e2,m);return result('ready',{ready:true,topology:v===0?'series-opposing':'series-aiding',outputVolts:v});}}
return result('unsupported')}
class Workbench{
 #wires=[];#config;#energized=false;#next=1;#kind;
 constructor(kind){assert(Object.hasOwn(P,kind),'Bilinmeyen atölye');this.#kind=kind;this.#config=kind==='motor'?{supply:400,plate:230}:{};}
 get kind(){return this.#kind}get terminals(){return P[this.kind].slice()}get wires(){return this.#wires.map(w=>({...w}))}get config(){return {...this.#config}}get energized(){return this.#energized}
 #edit(){assert(!this.#energized,'Önce sanal enerjiyi kesin.')}
 configure(patch){this.#edit();assert(patch&&typeof patch==='object'&&!Array.isArray(patch),'Geçersiz ayar');const next={...this.#config};for(const k of Object.keys(patch)){assert(this.kind==='motor'&&Object.hasOwn(next,k)&& (k==='supply'?[230,400,690]:[230,400]).includes(patch[k]),'Geçersiz eğitim ayarı');next[k]=patch[k];}this.#config=next;}
 connect(a,b){this.#edit();assert(a!==b&&this.terminals.includes(a)&&this.terminals.includes(b),'Geçersiz terminal');assert(!this.#wires.some(w=>pair(w.a,w.b)===pair(a,b)),'Bu iletken zaten bağlı');const id='w'+this.#next++;this.#wires.push({id,a,b});return id}
 disconnect(id){this.#edit();assert(this.#wires.some(w=>w.id===id),'İletken bulunamadı');this.#wires=this.#wires.filter(w=>w.id!==id)}
 reset(){this.#edit();this.#wires=[];this.#next=1;}
 inspect(){const n=nets(this.terminals,this.#wires);return this.kind==='motor'?motor(n,this.#config):transformer(n)}
 start(){if(!this.inspect().ready)return false;this.#energized=true;return true}
 stop(){this.#energized=false;}
 status(){const s=this.inspect();return {...s,energized:this.energized,measuredWindingVolts:this.energized?s.windingVolts:null,measuredOutputVolts:this.energized?s.outputVolts:null}}
 export(){return {kind:this.kind,config:this.config,wires:this.wires}}
}
return Object.freeze({Workbench});});
