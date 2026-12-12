(function(root){'use strict';
 const CASES=Object.freeze([
  {id:'normal',file:'SEN10-V20-ready',label:'Arıza yok',required:['ai','ao'],why:'12 mA AI ve +10 mA AO nominal; motor 25 Hz.'},
  {id:'signal',file:'SEN10-V20-signal',label:'AI sinyal hattı açık',required:['signal','reference'],why:'T → AI1 sürekliliği yok; referans mevcut.'},
  {id:'reference',file:'SEN10-V20-reference',label:'AI referans hattı açık',required:['signal','reference'],why:'T → AI1 bağlı; dış dönüş yolu yok. SEN koruması RUN talebini engeller; özgün ham AI tek başına güvenilir değildir.'},
  {id:'meter',file:'SEN10-V20-measure',label:'AO ölçüm hattı açık',required:['hz','ao'],why:'Motor 25 Hz; AO ölçüm hattı açık, işaretli ölçüm geçersiz.'},
  {id:'reverse',file:'SEN11-V20-ao-reversed',label:'AO ölçü aleti ters',required:['hz','ao'],why:'Motor 25 Hz; native büyüklük +10 mA, SEN işaretli okuma −10 mA.'},
  {id:'supply',file:'SEN10-V20-ready',cut:'wire12',label:'Transmitter beslemesi açık',required:['supply','reference'],why:'Transmitter besleme çiftinde süreklilik yok; dış referans mevcut. RUN engellenir.'}
 ].map(c=>Object.freeze({...c,required:Object.freeze(c.required)})));
 const MEASURES=Object.freeze([{id:'ai',label:'AI · geçerli akım',run:true},{id:'raw',label:'AI · native ham akım',run:true},{id:'hz',label:'Motor frekansı',run:true},{id:'ao',label:'AO · işaretli DC akım',run:true},{id:'signal',label:'T → AI1 sürekliliği',run:false},{id:'reference',label:'LT− → V20/5 sürekliliği',run:false},{id:'supply',label:'Transmitter besleme çifti',run:false}]);
 function make(rt,guard,random=Math.random){
  if(!rt||!guard)throw Error('Native SEN runtime yok');
  const order=[...CASES];for(let i=order.length-1;i>0;i--){const x=random();if(!Number.isFinite(x)||x<0||x>=1)throw Error('Rastgelelik sınırı');const j=Math.floor(x*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  let index=0,project=null,run=false,done=false,score=0,record=[],log=[],solved=null,topo=null;
  const curr=()=>order[index];
  function load(){const c=curr();project=rt.store.parse(rt.projects[c.file]);if(c.cut){const n=project.wires.length;project.wires=project.wires.filter(w=>w.id!==c.cut);if(project.wires.length!==n-1)throw Error('Arıza senaryosu doğrulanmadı')}
   topo=guard.inspect(project);if(!topo.supported)throw Error('Senaryo topolojisi geçersiz');run=false;done=false;log=[];solved=null;
  }
  load();const format=(v,u)=>Number.isFinite(v)?v.toFixed(2)+' '+u:'Geçersiz';
  function switchRun(value){if(done)throw Error('Sonuç kilitli');if(typeof value!=='boolean')throw Error('Geçersiz durum');run=value;solved=null;return run;}
  function measure(id){if(done)throw Error('Sonuç kilitli');const m=MEASURES.find(x=>x.id===id);if(!m)throw Error('Ölçüm bilinmiyor');if(run!==m.run)throw Error(m.run?'Önce sanal RUN seçin.':'Önce STOP seçin; süreklilik yalnız enerjisiz sanal deneyde.');
   let value;if(m.run){if(!solved){const p=rt.store.parse(JSON.stringify(project));p.components.find(c=>c.id==='run').state=true;solved=guard.runV20(p,rt.store,rt.native,rt.defs);if(!solved.executed)throw Error('Native çözüm reddedildi')}
    value=id==='ai'?format(solved.ai,'mA'):id==='raw'?format(solved.rawAI,'mA'):id==='hz'?format(solved.motorHz,'Hz'):format(solved.signed?.value,'mA');
   }else value=topo[id==='reference'?'ref':id]?'Süreklilik var':'Açık devre';
   log.push({id,label:m.label,value});return value;
  }
  function view(){return {number:index+1,total:order.length,run,done,finished:done&&index===order.length-1,log:log.map(x=>({...x})),completed:record.length,score:done?score:null,options:CASES.map(({id,label})=>({id,label}))};}
  function submit(choice){if(done)throw Error('Bu vaka zaten teslim edildi');if(!CASES.some(x=>x.id===choice))throw Error('Teşhis seçin');const seen=new Set(log.map(x=>x.id));if(seen.size<2)throw Error('En az iki farklı ölçüm gerekli');const c=curr(),evidence=c.required.every(id=>seen.has(id)),correct=choice===c.id,points=Number(correct)*70+Number(evidence)*30;score+=points;done=true;run=false;const entry={number:index+1,choice,correct,evidence,points,answer:c.label,why:c.why,required:c.required.map(id=>MEASURES.find(m=>m.id===id).label),log:log.map(x=>({...x}))};record.push(entry);return JSON.parse(JSON.stringify(entry));}
  function next(){if(!done||index>=order.length-1)throw Error('Sonraki vaka yok');index++;load();return view();}
  function report(){if(!(done&&index===order.length-1))throw Error('Tüm vakalar tamamlanmadı');return JSON.parse(JSON.stringify({version:1,scope:'SEN12A ideal sanal teşhis',score,max:order.length*100,records:record}));}
  return {view,switchRun,measure,submit,next,report};
 }
 const api={make,MEASURES};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN12A=api;
})(typeof window==='undefined'?globalThis:window);
