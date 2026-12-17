'use strict';
// Real repository solver outputs, adapted to the documented K4 dataset contract.
// Synthetic DOM; this does not execute the embedded K4 HTML or a browser.
function verify(source,motorSource,trafoSource){
  const win={};
  Function('window','module',motorSource)(win,undefined);
  Function('window','module',trafoSource)(win,undefined);
  const M=win.DTSDynamicMotor,T=win.DTSLabAdvanced;
  const angle=(x,y)=>Math.atan2(y,x)*180/Math.PI;
  let count=0;
  const check=(ok,label)=>{if(!ok)throw Error(label);count++;};
  function fixture(kind){
    const registry=new Map(), observers=[];
    class Node{
      constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attrs={};this.textContent='';this.listeners={};this.value='0';}
      set id(v){this._id=v;registry.set(v,this);}
      get id(){return this._id;}
      set innerHTML(s){for(const m of s.matchAll(/<(\w+)[^>]*\bid="([^"]+)"/g)){const n=new Node(m[1]);n.id=m[2];this.append(n);}}
      append(n){n.parent=this;this.children.push(n);}
      after(n){n.parent=this.parent;this.parent.children.splice(this.parent.children.indexOf(this)+1,0,n);}
      replaceChildren(){this.children=[];}
      setAttribute(k,v){this.attrs[k]=v;}
      addEventListener(k,cb){this.listeners[k]=cb;}
      dispatch(k){this.listeners[k]?.();}
      querySelectorAll(s){if(s!=='[data-metric]')throw Error('Unexpected selector');return this.children;}
    }
    const create=(tag,id)=>{const n=new Node(tag);if(id)n.id=id;return n;};
    const host=create('section','v15c'),probe=create('select','v15c-probe'),value=create('p','v15c-probe-value'),data=create('div','v15c-metrics'),anchor=create('section','k4-phasor-guide');
    host.dataset.kind=kind;host.dataset.live='false';host.append(probe);host.append(value);host.append(data);host.append(anchor);
    class Observer{constructor(cb){this.cb=cb;observers.push(this);}observe(){}}
    const document={getElementById:id=>registry.get(id)||null,createElement:t=>create(t),createElementNS:(_,t)=>create(t)};
    const run=Function('document','MutationObserver',source+'\nk4WaveformGuide();');
    run(document,Observer);run(document,Observer);
    const $=id=>registry.get(id),notify=()=>observers.forEach(o=>o.cb());
    const select=(k,label=k)=>{probe.value=k;probe.selectedOptions=[{textContent:label}];probe.dispatch('change');};
    const setMetrics=v=>{data.children=Object.entries(v).map(([metric,trial])=>{const n=create('span');n.dataset={metric,trial:String(trial??'')};return n;});};
    const plot=$('kw-plot'),cursor=$('kw-cursor'),out=$('kw-readout'),status=$('kw-status');
    const curves=()=>plot.children.filter(n=>n.tag==='polyline');
    check(host.children.filter(n=>n.id==='k4-waveform-guide').length===1,'single panel');
    check(cursor.disabled&&out.textContent===''&&curves().length===0,'initial invalid state');
    return {host,probe,value,select,setMetrics,notify,plot,cursor,out,status,curves};
  }
  const f=fixture('motor');
  for(const speed of [0,.5,1]){
    const r=M.solve(M.defaults,M.synchronous(M.defaults)*speed,true);
    for(const [key,z] of [['supply',{re:r.voltage,im:0}],['statorI',r.input],['rotorI',r.rotor]]){
      f.host.dataset.live='true';f.value.dataset.value=String(Math.hypot(z.re,z.im));f.value.dataset.angle=String(angle(z.re,z.im));f.select(key);
      check(f.curves().length===1&&!f.cursor.disabled,'motor valid solver sample');
      f.cursor.value='180';f.cursor.dispatch('input');
      check(f.out.textContent.startsWith('180°')&&f.out.textContent.includes(key==='supply'?' V RMS':' A RMS'),'motor cursor and unit');
    }
  }
  f.value.dataset.value='';f.notify();check(f.cursor.disabled&&f.curves().length===0&&f.out.textContent==='','missing probe cleared');
  f.host.dataset.live='false';f.notify();check(f.cursor.disabled&&f.curves().length===0,'motor cleared');
  const g=fixture('transformer'),a={volts:400,clock:0,kva:100,r:2,x:4},b={...a,kva:200,r:1.5,x:3};
  g.host.dataset.live='true';g.setMetrics({bus:400});g.select('bus');
  check(g.curves().length===1&&!g.cursor.disabled,'bus independent of unavailable current angles');
  g.select('loss');check(g.cursor.disabled&&g.status.textContent.includes('watt'),'loss is not waveform independent of angles');
  for(const pf of [.6,1])for(const kind of ['lag','lead'])for(const kva of [0,30,60]){
    const r=T.parallel(a,b,{kva,pf,kind}),p=r.phasors,rel=z=>{let d=angle(z[0],z[1])-angle(p.bus[0],p.bus[1]);return ((d+180)%360+360)%360-180;};
    check(r.closeEligible,'solver eligible');
    g.setMetrics({bus:r.busVolts,currentA:r.currentA,currentB:r.currentB,current:r.loadCurrent,angleA:rel(p.iA),angleB:rel(p.iB),angleLoad:rel(p.iLoad)});
    g.select('current');check(g.curves().length===3&&!g.cursor.disabled&&g.status.textContent.includes('denge sağlandı'),'three currents and KCL');
    g.cursor.value='90';g.cursor.dispatch('input');check(g.out.textContent.includes('90°')&&g.out.textContent.includes('A RMS'),'transformer cursor');
    g.select('bus');check(g.curves().length===1&&g.out.textContent.includes('V RMS'),'phase voltage');
    g.select('loss');check(g.cursor.disabled&&g.curves().length===0,'loss clears chart');
  }
  g.setMetrics({bus:400,currentA:1,currentB:1,current:3,angleA:0,angleB:0,angleLoad:0});g.select('current');
  check(g.status.textContent.includes('tolerans dışında'),'inconsistent dataset not reported as balanced');
  g.host.dataset.live='false';g.notify();check(g.cursor.disabled&&g.out.textContent==='','transformer cleared');
  const api=Function(source+';return k4WaveformGuide();')();
  check(api.series(Number.MAX_VALUE,90)===null,'reject nonfinite peak before plotting');
  return count;
}
if(typeof module!=='undefined'&&module.exports){
  const fs=require('node:fs'),path=require('node:path'),read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
  console.log('K4 solver-to-synthetic-DOM assertions: '+verify(read('waveform-guide.js'),read('../../../dist/tutorial-labs-dynamic-motor-model.js'),read('../../../dist/tutorial-labs-advanced-model.js')));
}
