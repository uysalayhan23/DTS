(function(root){
  'use strict';
  const Sensors=typeof module==='object'&&module.exports?require('./sensors.js'):root.CCSSensors;
  const Leads=typeof module==='object'&&module.exports?require('./probe-leads.js'):root.DTSProbeLeads;
  const defaults={'#e53935':'L1','#f97316':'L2','#f4c430':'L3','#1e88e5':'N','#16a34a':'PE','#8b5a2b':'+24V','#111827':'0V','#8b5cf6':'SIGNAL','#808080':'CONTROL','#b57b40':'DC+'};
  const colorNames={'#e53935':'Kırmızı','#f97316':'Turuncu','#f4c430':'Sarı','#1e88e5':'Mavi','#16a34a':'Yeşil','#8b5a2b':'Kahverengi','#111827':'Siyah','#8b5cf6':'Mor','#808080':'Gri','#b57b40':'Bakır','#ffffff':'Beyaz','#f472b6':'Pembe','#22d3ee':'Açık mavi','#0d9488':'Turkuaz','#1e3a8a':'Lacivert','#65a30d':'Zeytin','#fbbf24':'Kehribar','#7f1d1d':'Bordo','#c0c0c0':'Gümüş','#d6b48c':'Bej'};
  for(const c of Object.keys(colorNames))if(!defaults[c])defaults[c]='SPARE';
  const voltageOptions=['Otomatik','0 V','5 V DC','10 V DC','12 V DC','24 V DC','48 V DC','110 V DC','110 V AC','220 V AC','230 V AC','380 V AC','400 V AC','0–10 V DC','mV sinyal','4–20 mA'];
  const freePins=d=>d?.id==='load-cell'?['EX+','EX−','SIG+','SIG−']:d?.instrument==='tx11'?['EX+','EX−','S+','S−']:[];
  const sizes=['0,75 mm²','1,5 mm²','2,5 mm²','4 mm²','6 mm²','10 mm²','16 mm²'];
  const key=r=>r?.j?JSON.stringify(['j',r.j]):r?.c&&r?.p?JSON.stringify(['p',r.c,r.p]):'';
  const normalizeColor=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c.toLowerCase():'#808080';
  function sizeNumber(s){const n=parseFloat(String(s||'').replace(',','.'));return Number.isFinite(n)&&n>0?Math.max(.25,Math.min(240,n)):1.5}
  const sizeLabel=s=>String(sizeNumber(s)).replace('.',',')+' mm²';
  const width=s=>2.5*Math.sqrt(sizeNumber(s)/1.5);
  // Fixed DC supply colors are determined by an electrical power TERMINAL,
  // never from generic signal +/- names or AC L/N/PE wire roles.
  const DC_POSITIVE='#e53935',DC_NEGATIVE='#111827',B6_M_BLUE='#1e88e5',SC141_DC_POSITIVE='#8b5a2b';
  const fixedSupplyRole=color=>color===DC_POSITIVE?'+24V':color===SC141_DC_POSITIVE?'DC+':'0V';
  // SC141 optocoupler lessons use separate modeled DC+ rails.
  // SC142 has one separate 5V LED/timer supply and an isolated virtual AC one.
  // General bench supplies and earlier lessons are unchanged.
  const sc141Supply=(project,c,d)=>Sensors.optoLesson(project)&&
    ['g1','g2'].includes(c?.id)&&c?.typeId==='arduino-bench-supply'&&
    c?.dcVoltage===5&&d?.arduinoRole==='bench-supply';
  const sc142Project=p=>p?.tutorialLesson?.id==='electronic-switching-src-19'&&
    p?.components?.length>=10;
  const sc142Supply=(project,c,d)=>sc142Project(project)&&c?.id==='g1'&&
    c?.typeId==='arduino-bench-supply'&&c?.dcVoltage===5&&
    d?.arduinoRole==='bench-supply';
  // Only the authored SC143 NTC and SC144 PTC 24V comparator lessons use
  // brown +24V; generic bench supplies keep their established red wires.
  const sc143Project=p=>Sensors.ldrMode(p)==='ntc-lamp'&&
    p?.components?.length===13;
  const sc144Project=p=>p?.tutorialLesson?.id==='sensor-analog-apps-src-02'&&
    p?.components?.length===13;
  const thermalProject=p=>sc143Project(p)||sc144Project(p);
  const sc145Lesson=p=>['sensor-analog-apps-src-03','sensor-analog-apps-outline-029'].includes(p?.tutorialLesson?.id);
  const sc145Project=p=>sc145Lesson(p)&&
    p?.components?.some(c=>c.id==='tc'&&c.typeId==='thermocouple')&&
    p.components.some(c=>c.id==='ctl'&&c.typeId==='temperature-controller');
  const sc146Project=p=>['sensor-analog-apps-src-04','electronic-component-basics-outline-025'].includes(p?.tutorialLesson?.id);
  // SC147 only: truthful role for the authored LM35 / UNO common 5 V rail.
  const reedLesson=project=>['sensor-analog-apps-src-06','sensor-analog-apps-outline-036','sensor-analog-apps-outline-038'].includes(project?.tutorialLesson?.id);
  const sc147Supply=(project,c,d)=>(sc147Project(project)||reedLesson(project))&&
    c?.id==='ps'&&c.typeId==='arduino-bench-supply'&&c.dcVoltage===5&&d?.arduinoRole==='bench-supply';
  const sc147Rail=(project,byId,members)=>members.some(({c,p})=>
    sc147Supply(project,c,byId[c.typeId])&&p.id==='P')&&members.every(({c,p})=>
      (sc147Supply(project,c,byId[c.typeId])&&p.id==='P')||
      (c.id==='s1'&&(c.typeId==='arduino-lm35'||(reedLesson(project)&&c.typeId==='arduino-reed'))&&p.id==='VCC')||
      (c.id==='u1'&&c.typeId==='arduino-uno'&&p.id==='5V'));
  // SC147: the three independent virtual LM35 nets cannot be bridged.
  const sc147Project=p=>['sensor-analog-apps-src-05','sensor-analog-apps-outline-030','electronic-component-basics-outline-027'].includes(p?.tutorialLesson?.id);
  const sc147NetClass=(c,p)=>({ps:{P:1,M:2},s1:{VCC:1,GND:2,AO:3},u1:{'5V':1,IOREF:1,ICSP_5V:1,USBICSP_5V:1,GND:2,GND2:2,DGND:2,ICSP_GND:2,USBICSP_GND:2,A0:3,'3V3':4,VIN:5}}[c]?.[p]||0);
  const sc147NetConflict=(project,members)=>sc147Project(project)&&
    new Set(members.map(({c,p})=>sc147NetClass(c.id,p.id)).filter(Boolean)).size>1;
  // Three equivalent RTD sensor-side contacts do not authorize a *wire*
  // bridge between independent measurement leads, nor a 230 VAC bridge.
  // PIR 059 has five electrically distinct nodes: supply, return,
  // sensor input, output before the resistor, and LED anode.
  function pir059SeparateNets(project,byId,from,to,ignoreWireId){
    if(project?.tutorialLesson?.id!=='sensor-analog-apps-outline-059')return true;
    const groups=[[['uno','5V'],['pir','VCC']],[['uno','GND'],['pir','GND'],['led','K']],
      [['uno','D2'],['pir','OUT']],[['uno','D9'],['limit','1']],[['limit','2'],['led','A']]];
    const parent=new Map(),find=k=>{if(!parent.has(k))parent.set(k,k);let x=k;while(parent.get(x)!==x)x=parent.get(x);return x;};
    const join=(a,b)=>parent.set(find(key(a)),find(key(b)));
    for(const w of project.wires||[]){
      if((ignoreWireId!==undefined&&w.id===ignoreWireId)||w.mechanical||w.role==='MECHANICAL')continue;
      if(Leads.info(project,byId,w))continue;
      join(w.from,w.to);
    }
    if(!Leads.info(project,byId,{from,to}))join(from,to);
    const seen=new Map();
    for(const [i,group] of groups.entries())for(const [c,p] of group){
      const r=find(key({c,p}));if(seen.has(r)&&seen.get(r)!==i)return false;seen.set(r,i);
    }
    return true;
  }
  function sc146SeparateNets(project,from,to,ignoreWireId){
    if(!sc146Project(project))return true;
    const parents=new Map(),find=k=>{
      if(!parents.has(k))parents.set(k,k);
      let x=k;while(parents.get(x)!==x)x=parents.get(x);
      while(parents.get(k)!==k){const n=parents.get(k);parents.set(k,x);k=n}return x;
    };
    const join=(a,b)=>{const x=find(key(a)),y=find(key(b));if(x!==y)parents.set(x,y)};
    for(const w of project.wires||[])if(w.id!==ignoreWireId&&
      w.role!=='MECHANICAL'&&!w.mechanical&&!w.probeLead)join(w.from,w.to);
    join(from,to);
    const anchors=['pt/A','pt/B1','pt/B2','g1/L','g1/N'];
    return new Set(anchors.map(s=>{const [c,p]=s.split('/');return find(key({c,p}))})).size===anchors.length;
  }
  function sc145SeparateNets(project,from,to,ignoreWireId){
    if(!sc145Project(project))return true;
    const parents=new Map(),find=k=>{
      if(!parents.has(k))parents.set(k,k);
      let x=k;while(parents.get(x)!==x)x=parents.get(x);
      while(parents.get(k)!==k){const n=parents.get(k);parents.set(k,x);k=n}return x;
    };
    const join=(a,b)=>{const x=find(key(a)),y=find(key(b));if(x!==y)parents.set(x,y);};
    for(const w of project.wires||[])if(w.id!==ignoreWireId&&
      w.role!=='MEASURE'&&w.role!=='MECHANICAL'&&!w.mechanical)join(w.from,w.to);
    join(from,to);
    const anchors=['tc/+','tc/−','g1/L','g1/N'];
    return new Set(anchors.map(s=>{const [c,p]=s.split('/');return find(key({c,p}));})).size===anchors.length;
  }
  const thermalSupply=(project,c,d)=>thermalProject(project)&&c?.id==='g1'&&
    c?.typeId==='arduino-bench-supply'&&c?.dcVoltage===24&&
    d?.arduinoRole==='bench-supply';
  function thermalSeparateNets(project,from,to,ignoreWireId){
    if(!thermalProject(project))return true;
    const parents=new Map(),find=k=>{
      if(!parents.has(k))parents.set(k,k);
      let x=k;while(parents.get(x)!==x)x=parents.get(x);
      while(parents.get(k)!==k){const n=parents.get(k);parents.set(k,x);k=n}return x;
    };
    const join=(a,b)=>{const x=find(key(a)),y=find(key(b));if(x!==y)parents.set(x,y)};
    for(const w of project.wires||[])if(w.id!==ignoreWireId&&!w.probeLead&&
      w.role!=='MEASURE'&&w.role!=='MECHANICAL'&&!w.mechanical)join(w.from,w.to);
    join(from,to);
    const anchors=['g1/P','g1/M','s1/2','r2/2','u1/1','rg/2','h1/X2'];
    return new Set(anchors.map(s=>{const [c,p]=s.split('/');return find(key({c,p}))})).size===anchors.length;
  }
  const sc142Route=(a,b)=>{
    const lhs=a?.c+'/'+a?.p,rhs=b?.c+'/'+b?.p;
    const known=[
      ['g1/P','t1/V+','DC+','#8b5a2b'],
      ['t1/GND','g1/M','0V','#111827'],
      ['t1/OUT','rin/1','SIGNAL','#8b5cf6'],
      ['rin/2','u1/1','SIGNAL','#8b5cf6'],
      ['u1/2','g1/M','0V','#111827'],
      ['ac1/AC','h1/X1','L1','#e53935'],
      ['h1/X2','q1/MT2','LOAD','#8b5cf6'],
      ['q1/MT1','ac1/RET','N','#1e88e5'],
      ['q1/MT2','rdrive/1','SIGNAL','#8b5cf6'],
      ['rdrive/2','u1/6','SIGNAL','#8b5cf6'],
      ['u1/4','rg/1','SIGNAL','#8b5cf6'],
      ['rg/2','q1/G','SIGNAL','#8b5cf6'],
      ['q1/G','rref/1','SIGNAL','#8b5cf6'],
      ['rref/2','q1/MT1','N','#1e88e5']
    ];
    return known.find(x=>(x[0]===lhs&&x[1]===rhs)||(x[0]===rhs&&x[1]===lhs));
  };
  function sc142SeparateNets(project,from,to,ignoreWireId){
    if(!sc142Project(project))return true;
    const root=new Map(),find=k=>{
      if(!root.has(k))root.set(k,k);
      let x=k;while(root.get(x)!==x)x=root.get(x);
      while(root.get(k)!==k){const n=root.get(k);root.set(k,x);k=n}return x;
    };
    const join=(a,b)=>{if(!a||!b)return;const x=find(key(a)),y=find(key(b));if(x!==y)root.set(x,y);};
    for(const w of project.wires||[])if(w?.id!==ignoreWireId&&
      !w.mechanical&&w.role!=='MECHANICAL'&&!w.probeLead)join(w.from,w.to);
    join(from,to);
    const anchors=['g1/P','g1/M','t1/OUT','rin/2',
      'ac1/AC','ac1/RET','h1/X2','rdrive/2','u1/4','rg/2'];
    return new Set(anchors.map(x=>{const [c,p]=x.split('/');return find(key({c,p}));})).size===anchors.length;
  }
  function sc142LoadDriverNet(project,n){
    if(!sc142Project(project)||n.roles.size!==2||
      !n.roles.has('LOAD')||!n.roles.has('SIGNAL')||n.domains.size>1||
      n.wires.length<2||n.wires.length>4)return false;
    const pins=['h1/X2','q1/MT2','rdrive/1'];
    if(n.members.length!==pins.length||
      n.members.some(({c,p})=>!pins.includes(c.id+'/'+p.id)))return false;
    const junctionDegrees=new Map();
    for(const w of n.wires)for(const ref of [w.from,w.to]){
      if(ref?.j!=null){if(!(project.junctions||[]).some(j=>j.id===ref.j))return false;
        junctionDegrees.set(ref.j,(junctionDegrees.get(ref.j)||0)+1)}
      else if(!pins.includes(ref?.c+'/'+ref?.p))return false;
    }
    if([...junctionDegrees.values()].some(degree=>degree!==2))return false;
    const linked=(role,left,right)=>{
      const parents=new Map(),find=x=>{
        if(!parents.has(x))parents.set(x,x);
        let p=x;while(parents.get(p)!==p)p=parents.get(p);
        return p;
      };
      for(const w of n.wires.filter(w=>w.role===role)){
        const a=find(key(w.from)),b=find(key(w.to));if(a!==b)parents.set(a,b);
      }
      const [lc,lp]=left.split('/'),[rc,rp]=right.split('/');
      return find(key({c:lc,p:lp}))===find(key({c:rc,p:rp}));
    };
    return linked('LOAD','h1/X2','q1/MT2')&&
      linked('SIGNAL','q1/MT2','rdrive/1');
  }
  function powerTerminalPolarity(d,p){
    if(!d||!p||d.diagramOnly||d.visualOnly||p.mechanical)return null;
    const id=String(p.id||'').toUpperCase().replace(/\\s+/g,'').replace(/[−–]/g,'-');
    const kind=String(d.kind||'');
    const supply=kind.startsWith('supply-dc')||kind==='power24'||d.arduinoRole==='bench-supply'||d.excitationSource===true;
    if(supply&&id==='P')return 'positive';
    if(supply&&id==='M')return 'negative';
    if((kind==='battery'||kind==='rectifier')&&id==='+')return 'positive';
    if((kind==='battery'||kind==='rectifier')&&id==='-')return 'negative';
    if((d.id==='load-cell'||d.instrument==='tx11')&&id==='EX+')return 'positive';
    if((d.id==='load-cell'||d.instrument==='tx11')&&id==='EX-')return 'negative';
    if(['sensor','detector'].includes(kind)&&id==='BN')return 'positive';
    if(['sensor','detector'].includes(kind)&&id==='BU')return 'negative';
    if(/^(?:GND[0-9]*|AGND|DGND|PGND|SGND|0V|VSS[0-9]*|V-|DC-|PWR-|SUPPLY-)$/.test(id))return 'negative';
    if(/^(?:V\\+|VCC[0-9]*|VDD[0-9]*|VS\\+|VIN\\+?|VBAT\\+?|DC\\+|PWR\\+|SUPPLY\\+|\\+?(?:3V3|5V|12V|24V|48V))$/.test(id))return 'positive';
    return null;
  }
  function netPowerColor(project,byId,members=[]){
    const polarity=new Set();
    for(const {c,p} of members){const v=powerTerminalPolarity(byId[c?.typeId],p);if(v)polarity.add(v)}
    if(polarity.size>1)return 'CONFLICT';
    if(polarity.has('positive')){
      const sources=members.filter(({c,p})=>powerTerminalPolarity(byId[c.typeId],p)==='positive');
      if(sc147Rail(project,byId,sources))return SC141_DC_POSITIVE;
      if(sources.length&&sources.every(({c})=>
        sc141Supply(project,c,byId[c.typeId])||sc142Supply(project,c,byId[c.typeId])||
        thermalSupply(project,c,byId[c.typeId])))
        return SC141_DC_POSITIVE;
      return DC_POSITIVE;
    }
    if(polarity.has('negative')){
      // DT50 pin 3 is manufacturer-defined blue (0 V). Keep its physical
      // conductor color through load, save, and later connection edits.
      if(members.some(({c,p})=>byId[c?.typeId]?.id==='sensor-laser-distance'&&p?.id==='M'))return B6_M_BLUE;
      return DC_NEGATIVE;
    }
    return null;
  }
  // EX/SIG wires are independently colored, but an actual supply or grounded
  // terminal in the same net must keep its fixed polarity color.
  function isolatedFreeColor(net,byId){
    return !!net.freeColor&&!net.anchors?.length&&!net.members.some(({c,p})=>{
      const d=byId[c.typeId];
      return !!powerTerminalPolarity(d,p)&&!freePins(d).includes(p.id);
    });
  }
  function endpointPowerColor(project,byId,...refs){
    const members=[];
    for(const ref of refs){if(!ref?.c||!ref?.p)continue;
      const c=project.components.find(c=>c.id===ref.c),d=c&&byId[c.typeId],p=d?.pins?.find(p=>p.id===ref.p);
      if(c&&p)members.push({c,p});
    }
    return netPowerColor(project,byId,members);
  }
  function permanentPairs(d,c){
    if(!d||d.diagramOnly||d.isPLC||d.visualOnly)return [];
    if(d.terminalCount)return Array.from({length:d.terminalCount},(_,i)=>[String(2*i+1),String(2*i+2)]);
    if(d.id==='abb-acs800-r5')return [['PE','PE2'],['X20:2','X21:2'],['X22:7','X22:8'],...(c?.acs800?.j1!==false?[['X22:9','X22:10']]:[]),...(c?.acs800?.diilBridge!==false?[['X22:8','X22:11']]:[])];
    if(d.id==='sinamics-v20-1p')return [['13','13b'],['14','14b'],['14','5'],['PE','PE2']];
    const ids=d.pins.map(p=>p.id);
    if(['terminal','fuse','meter-a'].includes(d.kind))return ids.length>1?[[ids[0],ids[1]]]:[];
    if(['distribution-block','splice'].includes(d.kind))return ids.slice(1).map(id=>[ids[0],id]);
    if(d.kind==='current-transformer')return [['P1','P2']];
    // Switching contacts, windings, loads and semiconductor outputs separate
    // design nets. Never merge all possible contact states: a reversing starter
    // intentionally feeds U/W through different, mutually exclusive contactors.
    return [];
  }
  function sourceLines(c,d,project){
    if(!d||d.diagramOnly||d.isPLC||d.visualOnly)return [];
    const line=(p,role,domain)=>({ref:{c:c.id,p},role,domain});
    if(d.id==='abb-acs800-r5')return [line('X22:7','+24V','acsdi:'+c.id),line('X22:10','0V','acsdi:'+c.id),...['U2','V2','W2'].map((p,i)=>line(p,'L'+(i+1),'out:'+c.id))];
    if(d.id==='sinamics-v20-1p')return [line('13','+24V','control:'+c.id),line('14','0V','control:'+c.id),...['U','V','W'].map((p,i)=>line(p,'L'+(i+1),'out:'+c.id))];
    if(sc141Supply(project,c,d))return [line('P','DC+','sc141-dc:'+c.id),line('M','0V','sc141-dc:'+c.id)];
    if(sc147Supply(project,c,d))return [line('P','DC+','sc147-dc:'+c.id),line('M','0V','sc147-dc:'+c.id)];
    if(sc142Supply(project,c,d))return [line('P','DC+','sc142-dc'),line('M','0V','sc142-dc')];
    if(thermalSupply(project,c,d))return [line('P','+24V',sc144Project(project)?'sc144-dc':'sc143-dc'),line('M','0V',sc144Project(project)?'sc144-dc':'sc143-dc')];
    // Generic bench supplies are independent sources; equal voltage does not
    // make their outputs safe to parallel.
    if(d.id==='arduino-bench-supply'&&d.arduinoRole==='bench-supply'){
      const voltage=Number.isFinite(Number(c.dcVoltage))?Number(c.dcVoltage):5;
      const label='+'+String(voltage).replace(/\.0+$/,'')+'V';
      return [line('P',label,'arduino-bench:'+c.id),line('M','0V','arduino-bench:'+c.id)];
    }
    if(sc142Project(project)&&c.id==='ac1'&&d.id==='virtual-isolated-ac-12v')
      return [line('AC','L1','sc142-ac'),line('RET','N','sc142-ac')];
    // Display L1/N using the existing project palette, but never join the
    // floating 12 VAC secondary to mains or another transformer. S1/S2 IDs
    // stay stable for saved circuits, lesson steps and the native solver.
    if(d.kind==='bell-transformer')return [line('S1','L1','bell-secondary:'+c.id),line('S2','N','bell-secondary:'+c.id)];
    if(['supply','supply3'].includes(d.kind))return d.pins.map(p=>line(p.id,p.id==='L'?'L1':p.id,'mains'));
    if(String(d.kind||'').startsWith('supply-dc'))return [line('P',d.excitationSource?'DC+':'+24V','dc:'+c.id),line('M','0V','dc:'+c.id)];
    if(d.kind==='power24')return [line('P','+24V','out:'+c.id),line('M','0V','out:'+c.id)];
    if(['transformer','autotransformer'].includes(d.kind))return [line('3','L1','out:'+c.id),line('4','N','out:'+c.id)];
    if(d.kind==='rectifier')return [line('+','+24V','out:'+c.id),line('−','0V','out:'+c.id)];
    if(['transformer-3p','softstarter','vfd'].includes(d.kind))return (d.kind==='transformer-3p'?['T1','T2','T3']:d.kind==='vfd'?['U','V','W']:['T1','T2','T3']).map((p,i)=>line(p,'L'+(i+1),'out:'+c.id));
    return [];
  }
  function analyze(project,byId,options={}){
    for(const c of project.components||[]){const d=byId?.[c.typeId];if(d&&(!Array.isArray(d.pins)||d.pins.some(p=>!p||typeof p.id!=='string')))return {invalidCatalog:true,nets:new Map(),at:()=>({members:[],anchors:[],wires:[],roles:new Set(),domains:new Set(),conflict:true})};}
    const parents=new Map(),nets=new Map(),sources=[];
    const find=k=>{if(!parents.has(k))parents.set(k,k);let r=k;while(parents.get(r)!==r)r=parents.get(r);while(parents.get(k)!==k){const next=parents.get(k);parents.set(k,r);k=next}return r};
    const join=(a,b)=>{if(a&&b)parents.set(find(a),find(b))};
    for(const c of project.components){const d=byId[c.typeId];for(const p of d?.pins||[])find(key({c:c.id,p:p.id}));for(const [a,b] of permanentPairs(d,c))join(key({c:c.id,p:a}),key({c:c.id,p:b}));sources.push(...sourceLines(c,d,project));}
    for(const j of project.junctions||[])find(key({j:j.id}));
    const wires=project.wires.filter(w=>w.id!==options.ignoreWireId&&!w.mechanical&&w.role!=='MECHANICAL'&&!Leads.info(project,byId,w,options.componentIndex));
    for(const w of wires)join(key(w.from),key(w.to));
    function net(r){const id=find(key(r));if(!nets.has(id))nets.set(id,{id,wires:[],members:[],anchors:[],roles:new Set(),domains:new Set(),color:null,freeColor:false});return nets.get(id)}
    for(const s of sources){const n=net(s.ref);n.anchors.push(s);n.roles.add(s.role);n.domains.add(s.domain)}
    for(const c of project.components){const d=byId[c.typeId];for(const p of freePins(d))net({c:c.id,p}).freeColor=true;
      if(['sensor','detector'].includes(d?.kind))for(const p of (d.pins||[]).filter(p=>['BK','WH'].includes(p.id))){const role=(c.sensorOutput||d.outputType||'PNP')==='NPN'?'0V':'+24V',supply=net({c:c.id,p:role==='0V'?'BU':'BN'}),n=net({c:c.id,p:p.id}),a={ref:{c:c.id,p:p.id},role,designOnly:true};n.anchors.push(a);n.roles.add(role);for(const domain of supply.domains)n.domains.add(domain)}
    }
    for(const w of wires){const n=net(w.from);n.wires.push(w);if(!n.freeColor&&!n.anchors.length&&w.role&&w.role!=='FREE')n.roles.add(w.role);if(!n.color)n.color=normalizeColor(w.color)}
    for(const c of project.components)for(const p of byId[c.typeId]?.pins||[])net({c:c.id,p:p.id}).members.push({c,p});
    const at=r=>{
      const n=net(r);return {...n,role:n.roles.size===1?[...n.roles][0]:null,conflict:n.roles.size>1||n.domains.size>1};
    };
    return {at,nets};
  }
  function check(project,byId,from,to,ignoreWireId){
    // A visual snap is not an electrical connection until both endpoint IDs
    // resolve to real catalog terminals or existing junctions.
    // A visual snap is not a unique physical socket when IDs collide.
    const uniqueEndpoint=r=>{
      if(r?.j!=null)return (project.junctions||[]).filter(j=>j?.id===r.j).length===1;
      if(r?.c!=null){
        const matches=(project.components||[]).filter(c=>c?.id===r.c);
        if(matches.length!==1)return false;
        const pins=byId?.[matches[0].typeId]?.pins;
        return Array.isArray(pins)&&pins.filter(p=>p?.id===r.p).length===1;
      }
      return false;
    };
    if(!uniqueEndpoint(from)||!uniqueEndpoint(to))return {ok:false,reason:'Kablo uç kimliği tekil değil veya katalog terminali doğrulanamadı.'};
    // Damaged catalog pin arrays must never enter the electrical net analyzer.
    if(project.components.some(c=>Array.isArray(byId[c.typeId]?.pins)&&byId[c.typeId].pins.some(p=>!p||typeof p.id!=='string')))
      return {ok:false,reason:'Katalog terminal listesi eksik veya bozuk.'};
    const endpointValid=r=>!!r&&typeof r==='object'&&(
      (typeof r.j==='string'&&!!r.j&&!r.c&&!r.p&&(project.junctions||[]).some(j=>j.id===r.j))||
      (typeof r.c==='string'&&!!r.c&&typeof r.p==='string'&&!!r.p&&!r.j&&
       project.components.some(c=>c.id===r.c&&(Array.isArray(byId[c.typeId]?.pins)&&byId[c.typeId].pins.some(p=>p?.id===r.p))))
    );
    if(!endpointValid(from)||!endpointValid(to))return {ok:false,reason:'Kablo ucu geçerli bir malzeme terminaline veya ek noktasına bağlı değil.'};
    if(key(from)===key(to))return {ok:false,reason:'Kablonun iki ucu aynı terminale bağlanamaz.'};
    if(!pir059SeparateNets(project,byId,from,to,ignoreWireId))return {ok:false,reason:'PIR deneyinde besleme, giriş, çıkış ve LED akım düğümleri ayrı kalmalıdır.'};
    if(!sc142SeparateNets(project,from,to,ignoreWireId))
      return {ok:false,reason:'SC142 sanal DC flaşör, opto-triyak gate ve izole AC güç netleri kısa devreyle birleştirilemez.'};
    if(!thermalSeparateNets(project,from,to,ignoreWireId))
      return {ok:false,reason:'Sanal NTC/PTC algılama, LM358 karşılaştırıcı ve MOSFET güç/gate netleri kısa devreyle birleştirilemez.'};
    if(!sc145SeparateNets(project,from,to,ignoreWireId))
      return {ok:false,reason:'SC145 termokupl mV sensör uçları ile 230 V besleme ve birbirinden ayrı girişler kısa devreyle birleştirilemez.'};
    if(!sc146SeparateNets(project,from,to,ignoreWireId))
      return {ok:false,reason:'SC146 PT100 üç ayrı sanal ölçüm teli ile 230 V besleme netleri köprülenemez.'};
    if(['ntc-lamp','ptc-lamp','ptc-dual'].includes(Sensors.ldrMode(project))&&!Sensors.ldrWiring(project,from,to,ignoreWireId,byId))
      return {ok:false,reason:'Sıcaklık deneyinde ayrı besleme, ölçüm ve yük düğümleri köprülenemez.'};
    const socketCheck=Leads.check(project,byId,from,to,ignoreWireId);if(!socketCheck.ok)return socketCheck;
    if(!Sensors.optoWiring(project,from,to,ignoreWireId))return {ok:false,reason:'TLP521 deneyinde giriş ve çıkış hatları ile ayrı düğümler birleştirilemez.'};
    const lead=Leads.info(project,byId,{from,to});if(lead)return {ok:true,...lead,probeLead:true};
    if(!Sensors.photoWiring(project,from,to,ignoreWireId))return {ok:false,reason:'BPW34 deneyinde ters polarma, okuma ve dönüş düğümleri köprülenemez.'};
    if(!Sensors.ldrWiring(project,from,to,ignoreWireId,byId))return {ok:false,reason:'LDR deneyinde ölçüm, referans ve yük düğümleri köprülenemez.'};
    if(!Sensors.proximityWiring(project,from,to,ignoreWireId,byId))return {ok:false,reason:'Sensör deneyinde besleme, çıkış ve yük hatları doğrudan köprülenemez.'};
    if(!Sensors.reedWiring(project,from,to,ignoreWireId,byId))return {ok:false,reason:'Reed deneyinde 5 V, GND ve D2 sinyal düğümleri ayrı kalmalıdır.'};
    if(!Sensors.hallWiring(project,from,to,ignoreWireId,byId))return {ok:false,reason:'Hall deneyinde besleme, BK sinyali ve NO yük yolu doğrudan köprülenemez.'};
    const graph=analyze(project,byId,{ignoreWireId});if(graph.invalidCatalog)return {ok:false,reason:'Katalog terminal listesi bozuk.'};const a=graph.at(from),b=graph.at(to);
    // Protect the authored temperature-input nets even if a separate source
    // was added after the original graph was saved.
    const temperatureInput=({c,p})=>sc145Lesson(project)?
      (c.id==='tc'&&['+','−'].includes(p.id)||c.id==='ctl'&&['9','10'].includes(p.id)):
      sc146Project(project)&&(c.id==='pt'&&['A','B1','B2'].includes(p.id)||c.id==='ctl'&&['8','9','10'].includes(p.id));
    if((sc145Lesson(project)||sc146Project(project))&&
       [...a.members,...b.members].some(temperatureInput)&&[...a.anchors,...b.anchors].length)
      return {ok:false,reason:'Sıcaklık sensörü ölçüm girişine harici besleme bağlanamaz.'};
    if(sc147NetConflict(project,[...a.members,...b.members]))return {ok:false,reason:'SC147 LM35 AO/A0 sinyali 5 V veya 0 V beslemeye köprülenemez.'};
    const provisional=n=>!n.anchors.length&&n.wires.every(w=>!w.roleBound);
    if(a.anchors.length&&provisional(b)){b.roles=new Set();b.conflict=false}
    if(b.anchors.length&&provisional(a)){a.roles=new Set();a.conflict=false}
    const members=[...a.members,...b.members],supplyRoles=new Set([...a.roles,...b.roles]);
    if(members.some(({c,p})=>{const d=byId[c.typeId];return (['sensor','detector'].includes(d.kind)&&['BN','BU'].includes(p.id))||(d.id==='sensor-level-analog'&&['+','−'].includes(p.id))||(d.id==='sensor-linear-position'&&['1','3'].includes(p.id))})&&[...supplyRoles].some(r=>!['+24V','0V','CONTROL','SIGNAL'].includes(r)))return {ok:false,reason:'Bu sensörün beslemesi yalnızca 24 VDC olabilir.'};
    const roles=new Set([...a.roles,...b.roles]),domains=new Set([...a.domains,...b.domains]);
    if(a.conflict||b.conflict||roles.size>1)return {ok:false,reason:'Farklı hatlar doğrudan bağlanamaz: '+[...roles].join(' / ')};
    if(domains.size>1)return {ok:false,reason:'Ayrı besleme kaynaklarının çıkışları doğrudan birleştirilemez.'};
    return {ok:true,role:[...roles][0]||null,a,b,freeColor:a.freeColor||b.freeColor};
  }
  function state(project){
    project.colorRoles={...defaults,...project.colorRoles};project.colorLocks={...(project.colorLocks||{})};
    project.colorPreferences={...(project.colorPreferences||{})};project.colorVoltages={...(project.colorVoltages||{})};
    project.lineColors={...(project.lineColors||{})};project.colorSizes={...(project.colorSizes||{})};
    for(const [color,role] of Object.entries(project.colorLocks))project.colorRoles[color]=role;
  }
  function releaseUnused(project,byId,componentIndex=null){
    const wires=project.wires.filter(w=>!w.mechanical&&w.role!=='MECHANICAL'&&!w.freeColor&&w.role!=='FREE'&&!Leads.info(project,byId,w,componentIndex)),used=new Set(wires.map(w=>normalizeColor(w.color)));
    for(const color of Object.keys(project.colorLocks))if(!used.has(color))delete project.colorLocks[color];
    for(const [role,color] of Object.entries(project.lineColors))if(!wires.some(w=>w.role===role&&normalizeColor(w.color)===color))delete project.lineColors[role];
  }
  function chooseColor(project,role,preferred){
    const lock=project.colorLocks||{},canonical=project.colorPreferences?.[role]||project.lineColors?.[role];
    if(canonical&&(!lock[canonical]||lock[canonical]===role))return canonical;
    const wanted=Object.entries(defaults).find(([,r])=>r===role)?.[0];
    const candidates=[project.colorRoles?.[preferred]===role?preferred:null,wanted,...Object.keys({...defaults,...project.colorRoles}),'#64748b','#db2777','#0d9488','#a16207'];
    for(const raw of candidates){if(!raw)continue;const c=normalizeColor(raw);if(!lock[c]||lock[c]===role)return c;}
    for(let n=1;n<255;n++){const c='#'+(0x303030+n*521).toString(16).padStart(6,'0');if(!lock[c]||lock[c]===role)return c;}
    throw Error('Hat için kullanılabilir renk bulunamadı.');
  }
  function bind(project,role,color){
    if(role==='MEASURE'||role==='FREE')return {ok:true,role,color};
    state(project);color=normalizeColor(color);
    if(project.colorLocks[color]&&project.colorLocks[color]!==role)return {ok:false,reason:'Bu renk '+project.colorLocks[color]+' hattına kilitli.'};
    project.colorLocks[color]=role;project.colorRoles[color]=role;project.lineColors[role]=color;return {ok:true,color,role};
  }
  function plan(project,byId,from,to,preferred,size,ignoreWireId){
    // An existing SC142 MT2 branch may be split through a real junction.
    // Its exact, previously valid segment keeps its authored per-wire role,
    // even though the full electrical MT2 net carries LOAD and SIGNAL labels.
    if(sc142Project(project)&&ignoreWireId&&(project.junctions||[]).length){
      const wire=project.wires.find(w=>w.id===ignoreWireId),same=wire&&
        ((key(wire.from)===key(from)&&key(wire.to)===key(to))||
         (key(wire.from)===key(to)&&key(wire.to)===key(from)));
      const graph=same&&analyze(project,byId);
      if(same&&!graph.invalidCatalog&&
        sc142LoadDriverNet(project,graph.at(from))&&
        sc142SeparateNets(project,from,to,ignoreWireId))
        return {ok:true,role:wire.role,color:wire.color,freeColor:false,
          size:sizeLabel(project.colorSizes?.[wire.color]||size)};
    }
    const result=check(project,byId,from,to,ignoreWireId);if(!result.ok)return result;
    if(result.probeLead)return {...result,size:'6 mm²'};
    const sc142=sc142Project(project)&&sc142Route(from,to);
    if(sc142)return {...result,freeColor:false,role:sc142[2],color:sc142[3],
      size:sizeLabel(project.colorSizes?.[sc142[3]]||size)};
    const members=[...result.a.members,...result.b.members];
    const fixed=netPowerColor(project,byId,members);
    if(fixed==='CONFLICT')return {ok:false,reason:'DC+ ile DC−/GND besleme uçları doğrudan birleştirilemez.'};
    if(fixed&&!isolatedFreeColor({freeColor:result.freeColor,anchors:[...result.a.anchors,...result.b.anchors],members},byId))return {...result,freeColor:false,role:result.role||fixedSupplyRole(fixed),color:fixed,size:sizeLabel(project.colorSizes?.[fixed]||size)};
    if(result.freeColor)return {...result,role:'FREE',color:normalizeColor(preferred),size:sizeLabel(project.colorSizes?.[preferred]||size)};
    const role=result.role||project.colorLocks?.[preferred]||project.colorRoles?.[preferred]||'CONTROL';
    const color=chooseColor(project,role,result.b.color||result.a.color||preferred);
    return {...result,role,color,size:sizeLabel(project.colorSizes?.[color]||size)};
  }
  function synchronize(project,byId,{legacy=false}={}){
    const componentIndex=new Map();for(const c of project.components)if(!componentIndex.has(c.id))componentIndex.set(c.id,c);
    Leads.prepare(project,byId,componentIndex);state(project);releaseUnused(project,byId,componentIndex);const graph=analyze(project,byId,{legacy,componentIndex}),warnings=[];if(graph.invalidCatalog){for(const w of project.wires||[])w._lineConflict=true;return [{reason:'Katalog terminal listesi bozuk.'}]}
    for(const c of project.components)c._terminalLines={};
    const ordered=[...graph.nets.values()].sort((a,b)=>b.anchors.length-a.anchors.length);
    for(const n of ordered){
      if(sc147NetConflict(project,n.members)){warnings.push(n);for(const w of n.wires)w._lineConflict=true;continue}
      const fixed=netPowerColor(project,byId,n.members);
      if(sc142LoadDriverNet(project,n)){
        // Q1/MT2 drives both the load return and a current-limited optical
        // trigger spur. These two truthful per-wire labels share one AC net.
        const color='#8b5cf6',size=project.colorSizes[color]||
          sizeLabel(n.wires.find(w=>w.size)?.size||1.5);
        project.colorSizes[color]=size;
        for(const w of n.wires){w.color=color;w.size=size;w._lineConflict=false;
          delete w.freeColor;}
        for(const {c,p} of n.members){
          const own=n.wires.find(w=>w.from?.c===c.id&&w.from.p===p.id||
            w.to?.c===c.id&&w.to.p===p.id);
          c._terminalLines[p.id]={role:own?.role||'LOAD',color,size};
        }
        continue;
      }
      if(n.roles.size>1||n.domains.size>1||fixed==='CONFLICT'){warnings.push(n);for(const w of n.wires)w._lineConflict=true;continue}
      if(!n.wires.length)continue;
      if(fixed&&!isolatedFreeColor(n,byId)){
        const role=[...n.roles][0]||fixedSupplyRole(fixed);
        if(role==='DC+'&&fixed===SC141_DC_POSITIVE&&
          sc147Rail(project,byId,n.members.filter(({c,p})=>powerTerminalPolarity(byId[c.typeId],p)==='positive'))&&
          project.wires.every(w=>normalizeColor(w.color)!==fixed||n.wires.includes(w))){
          // Migrate the old saved +24V map only for the scoped 5V rail.
          if(project.colorLocks[fixed]==='+24V')delete project.colorLocks[fixed];
          if(project.lineColors['+24V']===fixed)delete project.lineColors['+24V'];
          bind(project,role,fixed);
        }
        if(!project.colorSizes[fixed])project.colorSizes[fixed]=sizeLabel(n.wires.find(w=>w.size)?.size||1.5);
        const bound=!!n.anchors.length||n.wires.some(w=>w.roleBound);
        for(const w of n.wires){delete w.freeColor;w.roleBound=bound;w.color=fixed;w.role=role;w.size=project.colorSizes[fixed];w._lineConflict=false}
        for(const {c,p} of n.members)c._terminalLines[p.id]={role,color:fixed,size:project.colorSizes[fixed]};
        continue;
      }
      if(n.freeColor){for(const w of n.wires){w.color=normalizeColor(w.color);w.role='FREE';w.freeColor=true;w.roleBound=false;w.size=project.colorSizes[w.color]||sizeLabel(w.size);w._lineConflict=false}for(const {c,p} of n.members)c._terminalLines[p.id]={role:'FREE',freeColor:true,color:n.wires[0].color,size:n.wires[0].size};continue}
      for(const w of n.wires)delete w.freeColor;
      const role=[...n.roles][0]||project.colorRoles[n.color]||'CONTROL';
      // Independent nets may share a generic role (such as SIGNAL) while using different cable colors.
      // Keep a consistent existing net color; role preferences select colors for new or mixed-color nets.
      const existingColors=new Set(n.wires.map(w=>normalizeColor(w.color)));
      const existingColor=existingColors.size===1&&n.wires.every(w=>/^#[0-9a-f]{6}$/i.test(w.color||''))?[...existingColors][0]:null;
      const color=existingColor&&(!project.colorLocks?.[existingColor]||project.colorLocks[existingColor]===role)
        ?existingColor:chooseColor(project,role,n.color);
      bind(project,role,color);
      if(!project.colorSizes[color])project.colorSizes[color]=sizeLabel(n.wires.find(w=>w.size)?.size||1.5);
      const bound=!!n.anchors.length||n.wires.some(w=>w.roleBound);
      for(const w of n.wires){w.roleBound=bound;w.color=color;w.role=role;w.size=project.colorSizes[color];w._lineConflict=false;}
      // Derived terminal identity is rebuilt from surviving wires every time.
      // Never write the inherited name into a component's physical pin record.
      for(const {c,p} of n.members)c._terminalLines[p.id]={role,color,size:project.colorSizes[color]};
    }
    releaseUnused(project,byId,componentIndex);project.conductorVersion=1;return warnings;
  }
  function initialize(project,byId){
    const legacy=project.conductorVersion!==1;state(project);
    if(legacy){project.colorLocks={};project.lineColors={};}
    return synchronize(project,byId,{legacy});
  }
  function recolor(project,byId,wireId,color,size){
    const w=project.wires.find(w=>w.id===wireId);if(!w)return {ok:false,reason:'Kablo bulunamadı.'};
    const lead=Leads.info(project,byId,w);if(lead){w.probeSize=sizeLabel(size||w.probeSize||6);Leads.prepare(project,byId);return {ok:true,role:lead.role,color:lead.color}}
    const graph=analyze(project,byId);if(graph.invalidCatalog)return {ok:false,reason:'Katalog terminal listesi bozuk.'};
    const net=graph.at(w.from);
    const fixed=netPowerColor(project,byId,net.members);
    if(fixed==='CONFLICT')return {ok:false,reason:'DC+ ve DC−/GND polariteleri aynı hatta bağlanmış.'};
    if(fixed&&!isolatedFreeColor(net,byId)){if(normalizeColor(color)!==fixed)return {ok:false,reason:'DC besleme ucu sabit kablo rengi: '+(fixed===DC_POSITIVE?'kırmızı':fixed===SC141_DC_POSITIVE?'kahverengi':'siyah')+'.'};
      if(size)project.colorSizes[fixed]=sizeLabel(size);synchronize(project,byId);return {ok:true,role:net.role||fixedSupplyRole(fixed),color:fixed};}
    if(net.freeColor){w.color=normalizeColor(color);if(size)setSize(project,w.color,size);synchronize(project,byId);return {ok:true,role:'FREE',color:w.color}}
    const role=net.role||w.role;
    color=normalizeColor(color);if(project.colorLocks?.[color]&&project.colorLocks[color]!==role)return {ok:false,reason:'Bu renk '+project.colorLocks[color]+' hattına kilitli; '+role+' olarak atanamaz.'};
    bind(project,role,color);project.colorPreferences[role]=color;if(size)project.colorSizes[color]=sizeLabel(size);for(const wire of project.wires)if(!wire.freeColor&&!Leads.info(project,byId,wire)&&wire.role===role)wire.color=color;synchronize(project,byId);return {ok:true,role,color};
  }
  function setSize(project,color,size){state(project);color=normalizeColor(color);project.colorSizes[color]=sizeLabel(size);for(const w of project.wires)if(!w.probeLead&&w.color===color)w.size=project.colorSizes[color];}
  function configureColor(project,byId,color,role){
    state(project);color=normalizeColor(color);const old=project.colorLocks[color]||project.colorRoles[color];
    if(old!==role){delete project.colorLocks[color];delete project.lineColors[old];if(project.colorPreferences[old]===color)delete project.colorPreferences[old];project.colorLocks[color]=role;
      const oldWires=project.wires.filter(w=>!w.freeColor&&!Leads.info(project,byId,w)&&w.role===old&&w.color===color);if(oldWires.length){const replacement=chooseColor(project,old,null);project.colorPreferences[old]=replacement;bind(project,old,replacement);for(const w of oldWires)w.color=replacement}}
    project.colorRoles[color]=role;project.colorPreferences[role]=color;delete project.colorLocks[color];for(const w of project.wires)if(!w.freeColor&&!Leads.info(project,byId,w)&&w.role===role)w.color=color;
    synchronize(project,byId);return {ok:true,role,color};
  }
  function setVoltage(project,color,value){if(!voltageOptions.includes(value))return false;state(project);project.colorVoltages[normalizeColor(color)]=value;return true}
  const voltageLabel=(project,color)=>project.colorVoltages?.[color]&&project.colorVoltages[color]!=='Otomatik'?project.colorVoltages[color]:'';
  const api={colorNames,voltageOptions,freePins,isolatedFreeColor,configureColor,setVoltage,voltageLabel,defaults,sizes,key,sizeNumber,sizeLabel,width,sourceLines,permanentPairs,powerTerminalPolarity,endpointPowerColor,netPowerColor,DC_POSITIVE,DC_NEGATIVE,analyze,check,plan,bind,initialize,synchronize,recolor,setSize,chooseColor};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.CCSConductors=api;
})(typeof window==='undefined'?globalThis:window);
