(function(root){
 'use strict';
 const T=typeof module==='object'&&module.exports?require('./thermal.js'):root.DTSThermal;
 const UT=typeof module==='object'&&module.exports?require('./multimeter.js'):root.DTSMultimeter;
 const num=(v,a,b,f)=>Number.isFinite(Number(v))?Math.max(a,Math.min(b,Number(v))):f;
 const key=(c,p)=>JSON.stringify([c.id,p]);
 const same=(net,a,ap,b,bp)=>net.find(key(a,ap))===net.find(key(b,bp));
 const cfg=(c,k,f)=>c.instrumentSettings?.[k]??f;
 const output=(fraction,mode='4-20mA')=>{const f=num(fraction,0,1,0);return mode==='0-10V'?{value:10*f,unit:'V'}:mode==='2-10V'?{value:2+8*f,unit:'V'}:mode==='0-20mA'?{value:20*f,unit:'mA'}:{value:4+16*f,unit:'mA'}};
 // A two-wire HMT loop has no independent supply terminals. Follow the
 // external series path through wires, probe contacts, meters and resistors.
 // The transmitter itself must never be used to close that path.
 function passiveNetwork(c,project,byId){
  if(!project?.components||!byId)return null;
  const edges=new Map(),key=(id,p)=>JSON.stringify([id,p]);
  const endpoint=e=>e?.j?JSON.stringify(['junction',e.j]):e?.c&&e?.p?key(e.c,e.p):null;
  const join=(a,b,r=0)=>{if(!a||!b||a===b)return;for(const [x,y] of [[a,b],[b,a]]){if(!edges.has(x))edges.set(x,[]);edges.get(x).push([y,r]);}};
  const valid=e=>e?.j?(project.junctions||[]).some(j=>j.id===e.j):!!byId[project.components.find(x=>x.id===e?.c)?.typeId]?.pins?.some(p=>p.id===e?.p);
  for(const w of project.wires||[])if(!w.mechanical&&w.role!=='MECHANICAL'&&valid(w.from)&&valid(w.to))join(endpoint(w.from),endpoint(w.to));
  for(const x of project.components){
   const d=byId[x.typeId];if(!d||x===c)continue;
   if(d.probeColor&&valid(x.probeTarget)){join(key(x.id,'TIP'),endpoint(x.probeTarget));if(x.hmtLoopProbe===true||x.sc11MeasurementProbe===true||x.mq07ThermocoupleMeterProbe===true||x.seriesMeasurementProbe===true)join(key(x.id,'PLUG'),key(x.id,'TIP'));}
   if(d.kind==='resistor'){const r=Number(x.resistance??d.resistance??1000);if(Number.isFinite(r)&&r>=0)join(key(x.id,'1'),key(x.id,'2'),r);}
   if(d.kind==='meter-a')join(key(x.id,d.pins[0].id),key(x.id,d.pins[1].id),.01);
   if(d.kind==='multimeter'&&UT?.setting(x,d)[0]==='DCA'){
    const jack=UT.jack(x,d),other=jack==='V'?'10A':'V';
    const wired=p=>(project.wires||[]).some(w=>[w.from,w.to].some(e=>e?.c===x.id&&e.p===p));
    if(wired(jack)&&wired('COM')&&!wired(other))join(key(x.id,jack),key(x.id,'COM'),UT.setting(x,d)[1]===10?.01:1);
   }
  }
  function distances(start){
   const out=new Map([[start,0]]),queue=[start];
   while(queue.length){const a=queue.shift(),v=out.get(a);for(const [b,r] of edges.get(a)||[]){if(!out.has(b)||v+r<out.get(b)){out.set(b,v+r);queue.push(b);}}}
   return out;
  }
  return {key,distances};
 }
 // WAZ5 8540300000: manufacturer specifies a maximum 600 ohm current load.
 // Outside that range the model cannot guarantee a calibrated output.
 // https://datasheet.weidmueller.com/pdf/en/8540300000/scope/1/
 function wazLoop(c,project,byId){
  const graph=passiveNetwork(c,project,byId);
  if(!graph)return 'Çıkış döngüsü doğrulanamadı';
  const {key,distances}=graph,from=distances(key(c.id,'7')),to=distances(key(c.id,'8'));
  const resistance=from.get(key(c.id,'8'));
  if(resistance===undefined)return 'Çıkış döngüsü açık / seri ölçer bağlantısı eksik';
  if(resistance<=0)return 'Çıkış kısa devre / seri ölçüm yolu yok';
  if(resistance>600)return 'WAZ5 toplam yükü 600 Ω sınırını aşıyor';
  for(const x of project.components){
   const d=byId[x.typeId];
   if(d&&(d.arduinoRole==='bench-supply'||d.kind==='supply-dc-plus')&&
      ['P','M'].some(p=>from.has(key(x.id,p))||to.has(key(x.id,p))))
    return 'Aktif çıkışa harici besleme bağlanmış';
  }
  return '';
 }
 function hmtLoop(c,project,byId,net){
  if(!net)return null;
  const graph=passiveNetwork(c,project,byId);if(!graph)return null;
  const {key,distances}=graph;
  const plus=distances(key(c.id,'2')),minus=distances(key(c.id,'1'));
  if(plus.has(key(c.id,'1')))return null;
  for(const src of project.components){
   const d=byId[src.typeId];
   if(!d||!(d.arduinoRole==='bench-supply'||d.kind==='supply-dc-plus')||src.sourceEnabled===false)continue;
   const rp=plus.get(key(src.id,'P')),rm=minus.get(key(src.id,'M'));
   if(rp===undefined||rm===undefined||plus.has(key(src.id,'M'))||minus.has(key(src.id,'P')))continue;
   const voltage=net.dcVoltage(src,'P','M'),min=cfg(c,'input','PT100')==='PT100'?8:10;
   if(Number.isFinite(voltage)&&voltage>=min&&voltage<=36)return {voltage,resistance:rp+rm,min};
  }
  return null;
 }
 function powered(c,d,net,project,byId){
  if(d.instrument==='hmt'&&project)return !!hmtLoop(c,project,byId,net);
  const pins=d.instrument==='waz5'?['4','5']:d.instrument==='hmt'?['2','1']:d.instrument==='et4420'?['11','12']:['+','−'];
  const dc=net.dcVoltage(c,...pins);
  if(d.instrument==='et4420'&&cfg(c,'supply','UV')==='UV')return net.at(c,pins[0]).some(a=>a.type==='ac'&&/^L/.test(a.leg)&&a.volts>=90&&a.volts<=250&&net.at(c,pins[1]).some(b=>b.domain===a.domain&&b.leg==='N'));
  if(d.instrument==='et4420'&&cfg(c,'supply','UV')==='LV'&&net.at(c,pins[0]).some(a=>a.type==='ac'&&a.leg!=='N'&&a.volts>=8&&a.volts<=24&&net.at(c,pins[1]).some(b=>b.domain===a.domain&&b.leg==='N')))return true;
  const range=d.instrument==='hmt'?[cfg(c,'input','PT100')==='PT100'?8:10,36]:d.instrument==='waz5'?[18,30]:d.instrument==='ht2'?[21.6,26.4]:d.instrument==='et4420'?[10,30]:[12,28];
  return dc!==null&&dc>=range[0]&&dc<=range[1];
 }
 function sensor(c,d,project,byId,net){
  if(cfg(c,'input','K')==='L')return {error:'L tipi için sayısal eğri desteklenmiyor'};
  const pt=cfg(c,'input',d.instrument==='hmt'?'PT100':'K').startsWith('PT'),a=d.instrument==='hmt'?'4':'9',b=d.instrument==='hmt'?'5':'10';

  // MQ-07 SC23: explicit THREE-lead ET4420 PT100 virtual source validation.
  // B1/B2 are equivalent sensor-side contacts but independent lead edges;
  // the 8-9 bridge from the TWO-wire model must not certify a three-wire lead.
  if(pt&&d.instrument==='et4420'&&c.mq07Pt100ThreeWireInput===true){
   const sensors=project.components.filter(s=>byId[s.typeId]?.id==='sensor-pt100'&&byId[s.typeId]?.ptWires===3);
   if(sensors.length!==1)return {error:'PT100 3 telli sensör eksik / belirsiz'};
   const s=sensors[0],sc146=['sensor-analog-apps-src-04','electronic-component-basics-outline-025'].includes(project?.tutorialLesson?.id)&&
     c.id==='ctl'&&s.id==='pt';
   let findWire;
   if(sc146){
     // Wire-only paths include a valid junction split; intrinsic B1–B2 RTD
     // metal equivalence must never stand in for either missing lead edge.
     const parents=new Map(),find=k=>{
       if(!parents.has(k))parents.set(k,k);
       let x=k;while(parents.get(x)!==x)x=parents.get(x);
       while(parents.get(k)!==k){const n=parents.get(k);parents.set(k,x);k=n}return x;
     };
     for(const w of project.wires||[]){if(w.mechanical||w.role==='MECHANICAL'||w.probeLead)continue;
       const a=JSON.stringify(w.from?.j?['j',w.from.j]:['p',w.from?.c,w.from?.p]);
       const b=JSON.stringify(w.to?.j?['j',w.to.j]:['p',w.to?.c,w.to?.p]);
       const x=find(a),y=find(b);if(x!==y)parents.set(x,y);
     }
     findWire=(id,p)=>find(JSON.stringify(['p',id,p]));
   }
   const has=(a,b)=>sc146?findWire(s.id,a)===findWire(c.id,b):project.wires.some(w=>
    w.from?.c===s.id&&w.from.p===a&&w.to?.c===c.id&&w.to.p===b||
    w.to?.c===s.id&&w.to.p===a&&w.from?.c===c.id&&w.from.p===b);
   const paired=has('B1','8')&&has('B2','9')||has('B1','9')&&has('B2','8');
   if(!has('A','10')||!paired)return {error:'PT100 3 telli giriş bağlantısı eksik / yanlış'};
   if(sc146){
     const anchors=['pt/A','pt/B1','pt/B2','g1/L','g1/N'];
     const roots=anchors.map(s=>{const [id,p]=s.split('/');return findWire(id,p)});
     if(new Set(roots).size!==roots.length||
        ['8','9','10'].some(p=>net.at(c,p).some(a=>a.type==='ac'||a.type==='dc')))
       return {error:'PT100 üç telli giriş kısa devre / harici besleme köprüsü'};
   }
   const value=num(s.temperature,-200,850,25);
   return {value,source:s.id,resistance:T.resistance(value),leadModel:'ideal-3-wire-no-resistance-compensation'};
  }

  // An RTD input tied to itself or an external rail is not a temperature sample.
  if(pt&&d.instrument==='hmt'&&(same(net,c,'4',c,'5')||['4','5','6'].some(p=>net.at(c,p).some(v=>v.type==='ac'||v.type==='dc'))))return {error:'PT100 girişi kısa devre / harici beslemeye bağlı'};
  for(const s of project.components){const sd=byId[s.typeId];if(!sd)continue;
   if(pt&&sd.ptWires){
    const direct=same(net,s,'A',c,a)&&same(net,s,'B1',c,b),reverse=same(net,s,'A',c,b)&&same(net,s,'B1',c,a);
    if(!direct&&!reverse)continue;
    if(d.instrument==='hmt'&&(!same(net,c,'5',c,'6')||sd.ptWires!==2))continue;
    if(d.instrument==='et4420'&&!same(net,c,'8',c,'9'))continue;
    const value=num(s.temperature,-200,850,25);if(d.instrument==='hmt'&&value>840)return {error:'HMT-R üst ölçüm sınırı: 840 °C'};
    return {value,source:s.id,resistance:T.resistance(value)};
   }
   if(!pt&&sd.id==='thermocouple'){
    // SC145's 230 VAC display input must never certify a shorted mV pair
    // or a thermocouple input bridged to the mains as a valid temperature.
    if(['sensor-analog-apps-src-03','sensor-analog-apps-outline-029'].includes(project?.tutorialLesson?.id)&&
       c.id==='ctl'&&s.id==='tc'&&(
        same(net,s,'+',s,'−')||
        ['9','10'].some(p=>net.at(c,p).some(a=>a.type==='ac'||(a.type==='dc'&&!String(a.domain).startsWith('tc:'+s.id+':'))))))
      return {error:'Termokupl girişi kısa devre / harici beslemeye bağlı'};
    for(let j=0;j+1<sd.pins.length;j+=2){const plus=sd.pins[j].id,minus=sd.pins[j+1].id;
      if(same(net,s,plus,c,a)&&same(net,s,minus,c,b))return (s.thermocoupleType||'K')===cfg(c,'input','K')?{value:num(s.temperature,...T.range(sd,s),25),source:s.id}:{error:'Sensör tipi uyuşmuyor'};
      if(same(net,s,plus,c,b)&&same(net,s,minus,c,a))return {error:'Termokupl polaritesi ters'};
    }
   }
  }
  return {error:pt?'PT100 bağlantısı açık / köprü eksik':'Termokupl bağlantısı açık'};
 }
 function state(c,d,project,byId,net){
  const on=powered(c,d,net,project,byId),type=d.instrument,s={on,voltage:[],current:[],error:on?'':'Besleme yok / geçersiz'};
  const signal=(a,b,o)=>{s[o.unit==='V'?'voltage':'current'].push({a,b,value:o.unit==='V'?o.value:o.value/1000});return o};
  if(!on)return s;
  if(type==='ht2'){
   s.temperature=num(cfg(c,'temperature',25),-40,80,25);s.humidity=num(cfg(c,'humidity',50),0,100,50);
   const mode=cfg(c,'output','4-20mA');s.t=signal('T','−',output((s.temperature+40)/120,mode));s.rh=signal('RH','−',output(s.humidity/100,mode));
  }else if(type==='waz5'){
   const seriesLesson=c.wazSeriesModel===true;
   s.input=!seriesLesson&&cfg(c,'source','manual')==='manual'?num(cfg(c,'inputValue',5),0,10,5):net.dcVoltage(c,'2','3');
   if(s.input===null||s.input<0||s.input>10){s.error='Giriş yok / 0–10 V dışında';return s}
   if(seriesLesson){s.error=wazLoop(c,project,byId);if(s.error)return s;}
   s.output=signal('7','8',output(s.input/10));
  }else if(type==='hmt'){
   const r=sensor(c,d,project,byId,net);if(r.error){s.error=r.error;return s}s.temperature=r.value;
   const lo=num(cfg(c,'low',0),-200,1800,0),hi=num(cfg(c,'high',100),-199,1800,100);if(hi<=lo){s.error='Üst sınır alt sınırdan büyük olmalı';return s}
   const loop=hmtLoop(c,project,byId,net);if(!loop){s.error='Seri loop dönüşü açık / besleme geçersiz';return s;}
   const requested=output((r.value-lo)/(hi-lo)),limit=loop.resistance>0?(loop.voltage-loop.min)/loop.resistance*1000:Infinity;
   if(limit<4){s.error='Loop yükü için gerilim payı yetersiz';return s;}
   if(requested.value>limit){requested.value=limit;s.error='Loop yükü nedeniyle çıkış akımı sınırlı';}
   s.output=signal('1','2',requested);s.model=cfg(c,'input','PT100')==='PT100'?'HMT-R':'HMT-T';
  }else if(type==='tx11'){
   const authoredLoad=['sensor-analog-apps-src-09','sensor-analog-apps-outline-046','sensor-analog-apps-outline-048'].includes(project?.tutorialLesson?.id);
   if(authoredLoad&&new Set(['+','−','EX+','EX−','S+','S−'].map(p=>net.find(key(c,p)))).size!==6){s.error='Loadcell ölçüm / besleme uçları kısa devre';return s;}
   s.voltage.push({a:'EX+',b:'EX−',value:5});
   const cell=project.components.find(p=>byId[p.typeId]?.id==='load-cell'&&same(net,p,'EX+',c,'EX+')&&same(net,p,'EX−',c,'EX−')&&same(net,p,'SIG+',c,'S+')&&same(net,p,'SIG−',c,'S−'));
   if(!cell){s.error='Loadcell bağlantısı eksik / ters';return s}
   s.input=net.dcVoltage(c,'S+','S−');if(s.input===null){s.error='Loadcell sinyali yok';return s}
   s.input*=1000;
   const zero=num(cfg(c,'zeroMv',0),-19,19,0),span=num(cfg(c,'spanMv',10),.01,38,10),capacity=num(cfg(c,'capacity',1000),.01,1e6,1000),f=(s.input-zero)/span;
   s.weight=f*capacity;s.outputMode=same(net,c,'T',c,'R')?'0-10V':cfg(c,'output','4-20mA');s.output=output(f,s.outputMode);s.outputPins=s.output.unit==='V'?['V','G']:['I','G'];
   if(s.input< -19||s.input>19||f>1.05){s.error='Ölçüm aralığı aşıldı';s.output.value=s.output.unit==='V'?11:24}else if(f<-.05){s.error='Sıfır altı';s.output.value=s.output.unit==='V'?-4:0}
   signal(s.output.unit==='V'?'V':'I','G',s.output);
  }
  return s;
 }
 function links(c,d,actuators){
  if(d.instrument==='waz5')return [['4','10'],['5','11']];
  if(d.instrument==='tx11'&&cfg(c,'output','4-20mA')==='0-10V')return [['T','R']];
  if(d.instrument==='et4420')return [["14",actuators.get('@'+c.id+':main')?'15':'13'],...(actuators.get('@'+c.id+':alarm1')?[['16','17']]:[])];
  return [];
 }
 const limits={PT100:[-200,600],K:[-30,1300],J:[-30,600],L:[-30,600],T:[-30,400],S:[-40,1700],R:[-40,1700],B:[200,1700]};
 function alarm(c,n,pv,sp,old,error){
  if(error)return cfg(c,'a'+n+'Error','off')==='on';
  const set=Number(cfg(c,'a'+n+'Set',500)),hy=num(cfg(c,'a'+n+'Hy',2),1,50,2),type=cfg(c,'a'+n+'Type','indE'),high=cfg(c,'a'+n+'State','Hi')==='Hi';
  if(type==='band'||type==='bAni'){const outside=Math.abs(pv-sp)>Math.abs(set)+(old?-hy:0);if(type==='bAni'&&!c['_alarmArmed'+n]){if(!outside)c['_alarmArmed'+n]=true;return false}return high?outside:!outside}
  const threshold=type==='dE'?sp+set:set;
  return high?pv>=threshold-(old?hy:0):pv<=threshold+(old?hy:0);
 }
 function controller(c,d,project,byId,net,now){
  const prev=c._controller||{},on=powered(c,d,net);if(!on){delete c._pid;delete c._alarmArmed1;delete c._alarmArmed2;return c._controller={on:false,main:false,alarm1:false,ssr:false,error:'Besleme yok'}}
  const input=cfg(c,'input','K'),read=sensor(c,d,project,byId,net),baseRange=limits[input]||limits.K,range=cfg(c,'decimal','off')==='on'?[baseRange[0],Math.min(baseRange[1],999.9)]:baseRange;
  let error=read.error||'',pv=read.value;
  if(!error&&(pv<range[0]||pv>range[1]))error=pv<range[0]?'Alt ölçüm sınırı':'Üst ölçüm sınırı';
  if(!error)pv+=num(cfg(c,'offset',0),-10,10,0);
  const din=same(net,c,'6',c,'7'),dinFn=cfg(c,'din','none'),manual=cfg(c,'mode','auto')==='manual'||din&&dinFn==='manual',second=cfg(c,'secondSet','off')==='on'||din&&dinFn==='second';
  const lo=Number(cfg(c,'setLow',0)),hi=Number(cfg(c,'setHigh',600)),sp=num(cfg(c,second?'set2':'set',400),lo,Math.max(lo,hi),400),heat=cfg(c,'direction','heat')==='heat',pb=num(cfg(c,'pb',4),0,100,4),hy=num(cfg(c,'hy',2),1,50,2);
  let pid=c._pid||{at:now,start:now,integral:0,lastPV:pv,power:0,filtered:pv};
  const authoredDisplay=c.id==='ctl'&&cfg(c,'displayOnly','off')==='on'&&(
    ['sensor-analog-apps-src-03','sensor-analog-apps-outline-029'].includes(project?.tutorialLesson?.id)||
    ['sensor-analog-apps-src-04','electronic-component-basics-outline-025'].includes(project?.tutorialLesson?.id)&&
      c.mq07Pt100ThreeWireInput===true&&cfg(c,'input','')==='PT100');
  if(!error&&Number.isFinite(pv)&&authoredDisplay){
   // The authored display-only lesson has no PID-controlled process to wait
   // for; a same-now changed virtual junction must update PV immediately.
   pid.filtered=pv;pid.lastPV=pv;pid.at=now;pid.power=0;
  }else if(!error&&Number.isFinite(pv)){const elapsed=Math.max(0,now-pid.at)/1000;if(elapsed>=.1||!c._pid){const filter=num(cfg(c,'filter',10),1,200,10);pid.filtered=Number.isFinite(pid.filtered)?pid.filtered+(pv-pid.filtered)/filter:pv;pv=pid.filtered;const e=(sp-pv)*(heat?1:-1),band=(range[1]-range[0])*pb/100,ti=num(cfg(c,'ti',4),0,100,4)*60,td=num(cfg(c,'td',1),0,10,1)*60;
    if(pb){const p=e/band*100,bias=num(cfg(c,'bias',0),0,100,0),delta=ti?p*elapsed/ti:0,derivative=elapsed?-(pv-pid.lastPV)*(heat?1:-1)/band*100*td/elapsed:0,trial=p+pid.integral+delta+derivative+bias;if(trial>=0&&trial<=100||trial>100&&delta<0||trial<0&&delta>0)pid.integral+=delta;pid.power=num(p+pid.integral+derivative+bias,0,100,0)}else pid.power=(heat?(pv<sp-(prev.power>0?0:hy)):(pv>sp+(prev.power>0?0:hy)))?100:0;
    pid.at=now;pid.lastPV=pv;
   }else pv=pid.filtered;
  }
  let power=error?(cfg(c,'failure','percent')==='last'?prev.power||0:num(cfg(c,'errorPower',0),0,100,0)):manual?num(cfg(c,'manualPower',50),0,100,50):pid.power;
  let tune=c._autoTune;
  if(tune?.active){
   if(error||manual){tune.active=false;tune.status='Durduruldu: sensör / elle kontrol'}
   else if(tune.start===undefined){if(pv>sp*.6){tune.active=false;tune.status='Başlangıç sıcaklığı ayarın %60 altında olmalı'}else Object.assign(tune,{start:now,high:true,min:pv,max:pv,crossings:[],status:'PID hesaplanıyor; proses cevabı bekleniyor'})}
   if(tune.active){tune.min=Math.min(tune.min,pv);tune.max=Math.max(tune.max,pv);const high=pv<=sp-hy?true:pv>=sp+hy?false:tune.high;if(high!==tune.high){tune.crossings.push(now);tune.high=high}power=tune.high?100:0;
    if(tune.crossings.length>=6&&tune.max-tune.min>hy){const a=(tune.max-tune.min)/2,ku=4*50/(Math.PI*a),pu=(tune.crossings.at(-1)-tune.crossings.at(-5))/2000;c.instrumentSettings={...(c.instrumentSettings||{}),pb:num(10000/(.6*ku*(range[1]-range[0])),.1,100,4),ti:num(pu/120,.1,100,4),td:num(pu/480,.01,10,1)};tune.active=false;tune.status='PID ayarları hesaplandı';pid.integral=0}
   }
  }
  const soft=num(cfg(c,'softStart',0),0,250,0)*60000;if(soft)power=Math.min(power,Math.max(0,(now-pid.start)/soft)*100);
  const displayOnly=cfg(c,'displayOnly','off')==='on'||din&&dinFn==='display';if(displayOnly)power=0;
  const period=num(cfg(c,'cycle',20),1,125,20)*1000,active=power>0&&(now-pid.start)%period<period*power/100,ssr=cfg(c,'controlOutput','relay')==='ssr';
  let a1=alarm(c,1,pv,sp,prev.alarm1,error);const a2=alarm(c,2,pv,sp,prev.alarm2,error),a1mode=cfg(c,'a1Type','indE');
  if(['cool','relativeCool'].includes(a1mode)){
   const ap=num(cfg(c,'a1Pb',0),0,100,0),aset=num(cfg(c,'a1Set',500),Number(cfg(c,'a1Low',0)),Number(cfg(c,'a1High',600)),500)+(a1mode==='relativeCool'?sp:0),e=pv-aset,a=c._a1pid||{at:now,integral:0,lastPV:pv,power:0};
   if(now-a.at>=100||!c._a1pid){const dt=Math.max(.1,(now-a.at)/1000),band=(range[1]-range[0])*ap/100,ti=num(cfg(c,'a1Ti',0),0,100,0)*60,td=num(cfg(c,'a1Td',0),0,25,0)*60,p=ap?e/band*100:0;if(ti&&a.power>0&&a.power<100)a.integral+=p*dt/ti;a.power=ap?num(p+a.integral+(pv-a.lastPV)/dt/band*100*td+Number(cfg(c,'a1Bias',0)),0,100,0):pv>aset+(prev.alarm1?0:Number(cfg(c,'a1Hy',2)))?100:0;a.at=now;a.lastPV=pv}
   const powerA=error?num(cfg(c,'a1ErrorPower',0),0,100,0):a.power,periodA=num(cfg(c,'a1Cycle',20),1,125,20)*1000;a1=powerA>0&&(now-pid.start)%periodA<periodA*powerA/100;c._a1pid=a;
  }
  if(displayOnly)a1=false;
  c._pid=pid;return c._controller={on,pv,sp,power,error,main:!displayOnly&&(ssr?a2:active),alarm1:a1,alarm2:!displayOnly&&a2,ssr:ssr&&active,manual,displayOnly,tune:tune?.status};
 }
 function migrate(project,byId){for(const c of project.components){const d=byId[c.typeId];if(!d?.instrument)continue;if(project.wires.some(w=>[w.from,w.to].some(e=>e.c===c.id&&!d.pins.some(p=>p.id===e.p)))&&byId[c.typeId+'-legacy-v114'])c.typeId+='-legacy-v114'}return project}
 const api={cfg,num,output,hmtLoop,powered,sensor,state,links,controller,limits,migrate};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSInstruments=api;
})(typeof window==='undefined'?globalThis:window);
