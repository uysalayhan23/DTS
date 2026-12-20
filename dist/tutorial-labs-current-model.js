/* VISUAL09-B · ideal non-invasive AC clamp, actual balanced parallel-model phasors only. */
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSLabCurrent=api})(typeof window==='object'?window:globalThis,function(){'use strict';
const conductors=Object.freeze(['A','B','load'].flatMap(branch=>['a','b','c'].map((phase,index)=>Object.freeze({id:branch+':'+phase,branch,phase,index,key:{A:'iA',B:'iB',load:'iLoad'}[branch],label:({A:'Trafo A',B:'Trafo B',load:'Yük'}[branch])+' · faz '+phase}))));
const finiteVector=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite),keys=['bus','iA','iB','iLoad'];
const norm=d=>((d+180)%360+360)%360-180, angle=v=>Math.atan2(v[1],v[0])*180/Math.PI;
function rotate(v,d){const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180);return [v[0]*c-v[1]*s,v[0]*s+v[1]*c]}
class Meter{
 #solution=null;#on=false;#id=null;#reversed=false;
 update(s){this.#on=false;this.#solution=s&&typeof s.closeEligible==='boolean'&&keys.every(k=>finiteVector(s.phasors?.[k]))?{eligible:s.closeEligible,phasors:Object.fromEntries(keys.map(k=>[k,s.phasors[k].slice()]))}:null;}
 get energized(){return this.#on}get eligible(){return this.#solution?.eligible===true}get available(){return this.#solution!==null}
 start(){this.#on=this.eligible;return this.#on}stop(){this.#on=false}
 select(id){if(id!==null&&!conductors.some(c=>c.id===id))throw Error('Tek bir geçerli faz iletkeni seçin.');this.#id=id}reverse(){this.#reversed=!this.#reversed}
 read(){const c=conductors.find(c=>c.id===this.#id),base={conductor:this.#id,reversed:this.#reversed,energized:this.#on,rms:null,angle:null,relativeAngle:null,vector:null};if(!this.available)return {...base,reason:'unavailable'};if(!this.eligible)return {...base,reason:'blocked'};if(!this.#on)return {...base,reason:'off'};if(!c)return {...base,reason:'probe'};const p=this.#solution.phasors,shift=-120*c.index,v=rotate(p[c.key],shift).map(x=>this.#reversed?-x:x),bus=rotate(p.bus,shift),rms=Math.hypot(...v);const zero=rms<1e-10,ang=zero?null:norm(angle(v));return {...base,reason:zero?'zero':'ok',rms:zero?0:rms,angle:ang,relativeAngle:zero||Math.hypot(...bus)<1e-10?null:norm(angle(v)-angle(bus)),vector:zero?[0,0]:v};}
}
return Object.freeze({Meter,conductors});});
