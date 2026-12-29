(function(root){
  'use strict';
  const MM=5,materials=[['none','Hedef yok · elle tetikle'],['metal','Metal parça'],['plastic','Plastik parça'],['wood','Ahşap parça'],['liquid','Sıvı dolu kap'],['reflector','Reflektör'],['magnet','Mıknatıs']];
  const attr=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp=(v,a,b,f=a)=>Number.isFinite(Number(v))?Math.max(a,Math.min(b,Number(v))):f;
  const supported=d=>!!d&&(d.reedSensor||(['sensor','detector'].includes(d.kind)&&(['inductive','capacitive','optical','ultrasonic'].includes(d.sensorPrinciple)||(d.id==='sensor-hall'&&d.sensorPrinciple==='magnetic'))));
  function settings(c,d){
    const s=c.sensing||{},laser=!!(d.laserDistanceSensor||d.laser),laserMax=Number(d.laser?.maxMm)||10000,range=clamp(s.range,.1,d.sensorMaxRange||(laser?laserMax:400),d.sensingRange||(laser?laserMax:d.sensorPrinciple==='optical'?40:d.sensorPrinciple==='capacitive'?10:4));
    // Incomplete manufacturer pin metadata is not allowed to crash sensor controls.
    const pins=(Array.isArray(d.pins)?d.pins:[]).filter(p=>p&&typeof p==='object');
    const freeSide=['right','left','bottom','top'].sort((a,b)=>pins.filter(p=>p.side===a).length-pins.filter(p=>p.side===b).length)[0];
    return {mm:laser?.12:d.sensorPrinciple==='ultrasonic'?.35:MM,target:d.reedSensor?'magnet':materials.some(([v])=>v===s.target)?s.target:d.defaultSensorTarget||(laser?'metal':'none'),range,distance:clamp(s.distance,0,d.sensorMaxRange||(laser?laserMax:1000),d.defaultSensingDistance??(laser?(Number(d.laser?.initialMm)||1000):range*1.5)),offset:clamp(s.offset,-200,200,0),face:['right','left','bottom','top'].includes(s.face)?s.face:laser?'right':freeSide,auto:!!s.auto,travelDirection:s.travelDirection===-1?-1:1};
  }
  function detect(c,d){
    if(!supported(d))return {enabled:false,detected:!!c.state};
    const s=settings(c,d),laser=!!(d.laserDistanceSensor||d.laser),enabled=s.target!=='none';
    // Authored Hall exercises require a real virtual magnetic target, never
    // a stale manual state or a clamped malformed persisted value.
    if(d.id==='sensor-hall'&&c.tutorialHallTarget===true){
      const raw=c.sensing||{},numeric=v=>typeof v==='number'&&Number.isFinite(v);
      const valid=numeric(raw.distance)&&raw.distance>=0&&raw.distance<=1000&&
        numeric(raw.offset)&&Math.abs(raw.offset)<=200&&numeric(raw.range)&&raw.range>=.1&&raw.range<=400;
      const compatible=raw.target==='magnet',within=valid&&raw.distance>=(d.sensorMinimum||0)&&raw.distance<=raw.range+1e-8&&Math.abs(raw.offset)<=6;
      return {...s,enabled:true,compatible,within,detected:compatible&&within,valid};
    }
    if((c.tutorialProximityTarget===true&&['inductive','capacitive'].includes(d.sensorPrinciple))||(d.sensorPrinciple==='optical'&&['diffuse','barrier','retro','fiber'].includes(c.tutorialOpticalMode))){
      const raw=c.sensing||{},numeric=v=>typeof v==='number'&&Number.isFinite(v);
      const valid=numeric(raw.distance)&&raw.distance>=0&&raw.distance<=1000&&numeric(raw.offset)&&Math.abs(raw.offset)<=200&&numeric(raw.range)&&raw.range>=.1&&raw.range<=400;
      const mode=c.tutorialOpticalMode,optical=!!mode,reflection=mode==='diffuse'||mode==='fiber';
      const compatible=optical?(reflection?['metal','plastic','wood','reflector']:['metal','plastic','wood']).includes(raw.target):d.sensorPrinciple==='inductive'?raw.target==='metal':['metal','plastic','wood','liquid','reflector','magnet'].includes(raw.target);
      const within=valid&&raw.distance>=(d.sensorMinimum||0)&&raw.distance<=raw.range+1e-8&&Math.abs(raw.offset)<=6,detected=compatible&&within;
      return {...s,enabled:true,compatible,within,detected,valid,...(optical?{opticalMode:mode,opticalValid:valid,beamInterrupted:!reflection&&detected,lightReturned:reflection?detected:valid&&!detected}:{})};
    }
    if(c.tutorialProximityTarget===true&&d.id==='ultrasonic-switch'){
      const raw=c.sensing||{},numeric=v=>typeof v==='number'&&Number.isFinite(v);
      const valid=numeric(raw.distance)&&raw.distance>=0&&raw.distance<=1000&&numeric(raw.offset)&&Math.abs(raw.offset)<=200&&numeric(raw.range)&&raw.range>=.1&&raw.range<=400;
      const compatible=['metal','plastic','wood','liquid','reflector','magnet'].includes(raw.target);
      const within=valid&&raw.distance>=(d.sensorMinimum||30)&&raw.distance<=raw.range+1e-8&&Math.abs(raw.offset)<=Math.max(3,raw.distance*Math.tan(Math.PI/30));
      return {...s,enabled:true,compatible,within,detected:compatible&&within,valid};
    }
    const compatible=d.reedSensor?s.target==='magnet':d.id==='sensor-hall'&&d.sensorPrinciple==='magnetic'?s.target==='magnet':d.sensorPrinciple==='inductive'?s.target==='metal':d.sensorPrinciple==='optical'?['metal','plastic','wood','reflector'].includes(s.target):s.target!=='none';
    const within=s.distance<=s.range+1e-8&&s.distance>=(d.sensorMinimum||0)&&Math.abs(s.offset)<=(laser?15:d.sensorPrinciple==='ultrasonic'?Math.max(3,s.distance*Math.tan(Math.PI/30)):6);
    return {...s,enabled,compatible,within,detected:enabled?compatible&&within:!!c.state};
  }
  const actuated=(c,d)=>{const result=detect(c,d);return result.enabled?result.detected:!!c.state};
  function setDistance(c,d,value,{auto=false,offset=0}={}){
    if(!supported(d)||!Number.isFinite(Number(value)))return false;
    const laser=!!d.laser,min=laser?(Number(d.laser?.minMm)||0):0,max=laser?(Number(d.laser?.maxMm)||10000):(d.sensorMaxRange||1000);
    const distance=clamp(Number(value),min,max,settings(c,d).distance);
    c.sensing={...settings(c,d),distance,auto:!!auto,offset:clamp(offset,-200,200,0)};
    if(laser){c.distanceMeters=distance/1000;delete c.analogPosition}
    return true;
  }
  function geometry(c,d){
    const s=settings(c,d),side=s.face,v={right:{x:1,y:0},left:{x:-1,y:0},top:{x:0,y:-1},bottom:{x:0,y:1}}[side],n={x:-v.y,y:v.x};
    const origin={x:side==='right'?d.w:side==='left'?0:d.w/2,y:side==='bottom'?d.h:side==='top'?0:d.h/2};
    const center={x:origin.x+v.x*(s.distance*s.mm+20)+n.x*s.offset*s.mm,y:origin.y+v.y*(s.distance*s.mm+20)+n.y*s.offset*s.mm};
    const angle=(c.rotation||0)*Math.PI/180,rotateVector=p=>({x:p.x*Math.cos(angle)-p.y*Math.sin(angle),y:p.x*Math.sin(angle)+p.y*Math.cos(angle)});
    return {s,origin,center,v,n,worldV:rotateVector(v),worldN:rotateVector(n)};
  }
  function beginDrag(c,d){return {...settings(c,d),...geometry(c,d)}}
  function drag(c,d,start,delta){
    // Ignore invalid pointer deltas rather than resetting a valid target position.
    if(!Number.isFinite(delta?.x)||!Number.isFinite(delta?.y)||
       !Number.isFinite(start?.s?.distance)||!Number.isFinite(start?.s?.offset)||
       !Number.isFinite(start?.s?.mm)||start.s.mm<=0||
       ![start.worldV?.x,start.worldV?.y,start.worldN?.x,start.worldN?.y].every(Number.isFinite))return;
    const laser=!!(d.laserDistanceSensor||d.laser),min=laser?(Number(d.laser?.minMm)||0):0,max=laser?(Number(d.laser?.maxMm)||10000):1000;
    c.sensing={...settings(c,d),auto:false,distance:clamp(start.s.distance+(delta.x*start.worldV.x+delta.y*start.worldV.y)/start.s.mm,min,max),offset:clamp(start.s.offset+(delta.x*start.worldN.x+delta.y*start.worldN.y)/start.s.mm,-200,200)};
    if(d.laser)c.distanceMeters=clamp(c.sensing.distance,d.laser.minMm,d.laser.maxMm,d.laser.initialMm)/1000;
  }
  function advance(c,d,dt){
    // Invalid or paused frames must not teleport or rewrite a virtual sensor target.
    if(!Number.isFinite(dt)||dt<=0||!supported(d))return false;
    if((c.tutorialHallTarget===true||c.tutorialProximityTarget===true||c.tutorialOpticalMode)&&detect(c,d).valid===false)return false;
    const s=settings(c,d);if(s.target==='none'||!s.auto)return false;
    const low=s.range*.2,high=s.range*1.8,span=high-low,speed=span/1.4;
    let next=s.distance+speed*Math.max(0,Math.min(.1,dt))*s.travelDirection,dir=s.travelDirection;
    if(next>high){next=high-(next-high);dir=-1}if(next<low){next=low+(low-next);dir=1}
    c.sensing={...s,distance:clamp(next,low,high),offset:0,travelDirection:dir};
    if(d.laser)c.distanceMeters=clamp(c.sensing.distance,d.laser.minMm,d.laser.maxMm,d.laser.initialMm)/1000;
    return true;
  }
  function markup(c,d){
    if(!supported(d)||!detect(c,d).enabled||((c.tutorialHallTarget===true||c.tutorialProximityTarget===true)&&settings(c,d).target==='none'))return '';
    if(d.sensorPrinciple==='optical'&&['diffuse','barrier','retro','fiber'].includes(c.tutorialOpticalMode)){
      const {s,origin,center,v,n}=geometry(c,d),status=detect(c,d),mode=status.opticalMode;
      const point=(dist,offset=0)=>({x:origin.x+v.x*dist+n.x*offset,y:origin.y+v.y*dist+n.y*offset});
      const line=(a,b,color,dash='')=>'<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+color+'" stroke-width="2.5" stroke-dasharray="'+dash+'"/>';
      const end=point(s.range*s.mm+20),hit=point(s.distance*s.mm+20);
      const near=point(Math.max(0,s.distance*s.mm+2)),targetColor={metal:'#94a3b8',plastic:'#f59e0b',wood:'#ad7046',liquid:'#38bdf8',reflector:'#ef4444',magnet:'#cbd5e1'}[s.target]||'#64748b';
      let rays='',fixture='';
      if((mode==='diffuse'||mode==='fiber')){
        rays=line(origin,status.detected?near:end,'#d97706',status.detected?'':'5 5');
        if(status.lightReturned)rays+=line(near,point(0,9),'#0284c7');
      }else{
        const label=mode==='barrier'?'Sanal verici':'Pasif reflektör';
        fixture='<g data-optical-fixture="'+mode+'" transform="translate('+end.x+' '+end.y+')"><rect x="-9" y="-23" width="18" height="46" rx="3" fill="'+(mode==='barrier'?'#334155':'#94a3b8')+'" stroke="#475569"/><circle r="5" fill="#fbbf24"/><text y="-30" font-size="11" text-anchor="middle" fill="#334155">'+label+'</text></g>';
        if(mode==='barrier')rays=status.beamInterrupted?line(end,point(Math.min(s.range*s.mm+20,s.distance*s.mm+38)),'#d97706'):line(end,origin,'#d97706');
        else {rays=line(origin,status.beamInterrupted?near:end,'#d97706');rays+=status.beamInterrupted?'':line(end,point(0,9),'#0284c7');}
      }
      if(mode==='fiber'){
        const head=point(55),returnHead=point(55,9);
        fixture='<g data-fiber-guides="1"><path d="M'+origin.x+' '+origin.y+' Q'+head.x+' '+(head.y-30)+' '+head.x+' '+head.y+'" fill="none" stroke="#d97706" stroke-width="4"/><path d="M'+point(0,9).x+' '+point(0,9).y+' Q'+returnHead.x+' '+(returnHead.y+28)+' '+returnHead.x+' '+returnHead.y+'" fill="none" stroke="#0284c7" stroke-width="4"/><text x="'+head.x+'" y="'+(head.y+42)+'" font-size="11" fill="#334155">Temsili fiber uçları</text></g>';
        rays=line(head,status.detected?near:end,'#d97706',status.detected?'':'5 5')+(status.lightReturned?line(near,returnHead,'#0284c7'):'');
      }
      const target=s.target==='none'?'':'<g class="sensor-target" data-sensor-target="'+attr(c.id)+'" transform="translate('+center.x+' '+center.y+')" role="button" tabindex="0" aria-label="Optik hedefi sürükleyin"><rect class="target-hit" x="-25" y="-25" width="50" height="50" rx="5"/><rect x="-18" y="-18" width="36" height="36" rx="4" fill="'+targetColor+'" stroke="#475569"/><text y="32" text-anchor="middle" font-size="11" fill="#334155">'+attr(materials.find(x=>x[0]===s.target)?.[1]||'Hedef')+'</text></g>';
      const caption=!status.opticalValid?'Geçersiz sanal konum':(mode==='diffuse'||mode==='fiber')?(status.detected?'Hedeften geri dönüş var':'Hedeften geri dönüş yok'):(status.beamInterrupted?'Işık yolu kesik':'Işık yolu açık');
      return '<g class="sensor-environment" data-optical-mode="'+mode+'" transform="rotate('+(c.rotation||0)+' '+d.w/2+' '+d.h/2+')">'+rays+fixture+target+'<text x="'+origin.x+'" y="'+(origin.y-32)+'" font-size="12" fill="#334155">'+caption+' · temsili</text></g>';
    }
    if(d.laserDistanceSensor||d.laser){
      const {s,origin,center,v,n}=geometry(c,d),reading=detect(c,d),hit=reading.compatible&&reading.within;
      const beamEnd={x:center.x-v.x*18,y:center.y-v.y*18};
      const barrier='<rect x="-8" y="-37" width="16" height="74" rx="2" fill="#8494a4" stroke="#3b5266" stroke-width="2"/><path d="M-5 -32v64M1 -32v64" stroke="#dce5ed" stroke-width="2" opacity=".8"/><rect x="-23" y="-43" width="46" height="9" rx="2" fill="#475569"/><rect x="-23" y="34" width="46" height="9" rx="2" fill="#475569"/>';
      const distanceText=(s.distance/1000).toFixed(3)+' m';
      return `<g class="sensor-environment dt50-measurement" transform="rotate(${c.rotation||0} ${d.w/2} ${d.h/2})">
        <path d="M${origin.x} ${origin.y} L${beamEnd.x} ${beamEnd.y}" stroke="#ff273d" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 3" opacity=".85" fill="none" pointer-events="none"/>
        <circle cx="${beamEnd.x}" cy="${beamEnd.y}" r="5" fill="#ff2b36" opacity=".7" pointer-events="none"/>
        <g class="sensor-target" data-sensor-target="${attr(c.id)}" transform="translate(${center.x} ${center.y})" role="slider" tabindex="0" aria-label="Mesafe engelini sürükleyin" aria-valuemin="0" aria-valuemax="${s.range}" aria-valuenow="${s.distance.toFixed(0)}">
          <rect class="target-hit" x="-30" y="-50" width="60" height="100" rx="5" fill="transparent"/>
          ${barrier}
          <text x="0" y="-53" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b" stroke="#f8fafc" stroke-width="3" paint-order="stroke">${distanceText}</text>
          <text x="0" y="57" text-anchor="middle" font-size="9" fill="#334155">↔ Sürükle</text>
        </g>
        <text x="${origin.x+v.x*48+n.x*17}" y="${origin.y+v.y*48+n.y*17}" font-size="9" font-weight="bold" fill="${hit?'#047857':'#b45309'}" stroke="#fff" stroke-width="3" paint-order="stroke">${hit?'MESAFE ÖLÇÜLÜYOR':'MENZİL DIŞI'}</text>
      </g>`;
    }
    if(d.reedSensor){
      const {s,center}=geometry(c,d),detected=detect(c,d).detected,id='reed-magnet-'+attr(c.id||d.id);
      return `<g class="sensor-environment reed-environment" transform="rotate(${c.rotation||0} ${d.w/2} ${d.h/2})"><g class="sensor-target" data-sensor-target="${attr(c.id)}" transform="translate(${center.x} ${center.y})" role="button" tabindex="0" aria-label="Kablosuz mıknatısı sürükleyin"><rect class="target-hit" x="-29" y="-29" width="58" height="58" rx="4"/><svg x="-27" y="-25" width="54" height="50" viewBox="214 205 214 187"><defs><clipPath id="${id}"><path d="M216 316L334 207L424 259L423 278L306 389L217 350Z"/></clipPath></defs><image href="assets/products/reed-mr228b-v113.jpg" width="500" height="500" clip-path="url(#${id})"/></svg><path d="M-14 33h28m-6-4l6 4-6 4m-16-8l-6 4 6 4" fill="none" stroke="#64748b" stroke-width="2"/><text y="50" transform="rotate(${-Number(c.rotation||0)} 0 50)" text-anchor="middle" font-size="10" fill="#334155">Mıknatıs · ${s.distance.toFixed(1)} mm</text></g><text x="${d.w/2}" y="${d.h+8}" transform="rotate(${-Number(c.rotation||0)} ${d.w/2} ${d.h+8})" text-anchor="middle" font-size="9" fill="${detected?'#15803d':'#64748b'}">${detected?'Mıknatıs yakın':'Mıknatıs uzak'}</text></g>`;
    }
    const {s,origin,center,v,n}=geometry(c,d),r=s.range*s.mm,status=detect(c,d),active=status.detected&&c._active;
    const end={x:origin.x+v.x*r,y:origin.y+v.y*r};
    const color={metal:'#94a3b8',plastic:'#f59e0b',wood:'#ad7046',liquid:'#38bdf8',reflector:'#ef4444',magnet:'#cbd5e1'}[s.target];
    let texture='';
    if(s.target==='metal')texture='<path d="M-14 -10h22m-22 6h12m-12 7h28" stroke="#dbeafe" stroke-width="2"/><circle cx="11" cy="10" r="3" fill="#64748b"/>';
    if(s.target==='wood')texture='<path d="M-15 -9q18 8 30 0M-15 0q18 8 30 0M-15 9q18 8 30 0" fill="none" stroke="#774929"/>';
    if(s.target==='liquid')texture='<path d="M-16 -3q8-5 16 0t16 0v18h-32z" fill="#0284c7"/><path d="M-9 -15v7" stroke="white" stroke-width="3"/>';
    if(s.target==='reflector')texture='<path d="M-14 -12l28 24m0-24l-28 24M0-17v34M-17 0h34" stroke="#fecaca" stroke-width="2"/>';if(s.target==='magnet')texture='<g data-hall-magnet-icon="1"><rect x="-15" y="-12" width="15" height="24" fill="#d94646"/><rect x="0" y="-12" width="15" height="24" fill="#3776bd"/><text x="-8" y="4" text-anchor="middle" fill="white" font-size="10">N</text><text x="8" y="4" text-anchor="middle" fill="white" font-size="10">S</text></g>';
    const targetName={metal:'METAL',plastic:'PLASTİK',wood:'AHŞAP',reflector:'REFLEKTÖR'}[s.target]||'HEDEF';
    const targetArt=d.id==='sensor-diffuse'
      ? `<path class="target-solid" d="M-18 -14h23l13 8v26H-5l-13-8z" fill="${color}" stroke="#475569" stroke-width="1.5"/><path d="M5 -14v26l13 8V-6z" fill="#334155" opacity=".55"/><path d="M-18 -14L-5 -22h22L5 -14z" fill="#fff" opacity=".36"/><text x="-2" y="2" text-anchor="middle" font-size="7" font-weight="bold" fill="#17212b">${targetName}</text>`
      : `<rect class="target-solid" x="-18" y="-18" width="36" height="36" rx="4" fill="${color}"/>${texture}`;
    return `<g class="sensor-environment ${active?'target-detected':''}" transform="rotate(${c.rotation||0} ${d.w/2} ${d.h/2})"><path class="sensor-range" d="M${origin.x} ${origin.y}L${end.x+n.x*14} ${end.y+n.y*14}L${end.x-n.x*14} ${end.y-n.y*14}Z"/><path class="sensor-beam" d="M${origin.x} ${origin.y}L${end.x} ${end.y}"/><line class="sensor-limit" x1="${end.x+n.x*18}" y1="${end.y+n.y*18}" x2="${end.x-n.x*18}" y2="${end.y-n.y*18}"/><g class="sensor-target" data-sensor-target="${attr(c.id)}" transform="translate(${center.x} ${center.y})" role="button" tabindex="0" aria-label="${d.id==='sensor-diffuse'?'Sürükle: '+targetName.toLocaleLowerCase('tr-TR')+' hedefi':'Sensör hedefini sürükleyin'}"><rect class="target-hit" x="-25" y="-25" width="50" height="50" rx="6"/>${targetArt}<path d="M-8 24h16m-5-4l5 4-5 4m-6-8l-5 4 5 4" fill="none" stroke="#64748b" stroke-width="1.5"/></g></g>`;
  }
  const proximityModes={"sensor-analog-apps-outline-121":"relay","sensor-analog-apps-outline-124":"relay","sensor-analog-apps-outline-118":"relay","sensor-analog-apps-outline-112":"relay","sensor-analog-apps-outline-113":"relay","sensor-analog-apps-outline-103":"relay","sensor-analog-apps-outline-104":"relay","sensor-analog-apps-outline-086":"relay","sensor-analog-apps-outline-089":"ultrasonic-relay","sensor-analog-apps-outline-067":"pnp","sensor-analog-apps-outline-060":"relay","sensor-analog-apps-outline-049":"relay","sensor-analog-apps-outline-133":"relay","sensor-analog-apps-outline-084":"relay","sensor-analog-apps-outline-131":"relay","sensor-analog-apps-outline-063":"pnp","sensor-analog-apps-outline-064":"pnp","sensor-analog-apps-outline-125":"pnp","inductive-capacitive-3":"dual","bero-2":"dual","inductive-capacitive-1":"pnp","inductive-capacitive-2":"npn","inductive-capacitive-4":"nc","bero-1":"pnp","bero-3":"pnp","bero-4":"pnp","sensor-analog-apps-src-13":"relay","sensor-analog-apps-outline-081":"relay","sensor-analog-apps-outline-082":"relay"};
  function proximityMode(project){const id=project?.tutorialLesson?.id;return Object.prototype.hasOwnProperty.call(proximityModes,id)?proximityModes[id]:null}
  function proximityWiring(project,from,to,ignoreWireId,byId){
    const mode=proximityMode(project);if(!mode)return true;
    const groups=mode==='ultrasonic-relay'?[['g1/P','s1/BN','ka1/13'],['g1/M','s1/BU','k1/A2','h1/2'],['s1/BK','k1/A1'],['ka1/14','h1/1'],['s1/WH']]:mode==='dual'?[['g1/P','s/BN'],['g1/M','s/BU','h/X2','h2/X2'],['s/BK','h/X1'],['s/WH','h2/X1']]:mode==='relay'?[['g1/P','s1/BN','ka1/13'],['g1/M','s1/BU','k1/A2','h1/X2'],['s1/BK','k1/A1'],['ka1/14','h1/X1']]:mode==='npn'?[['g1/P','s/BN','h/X1'],['g1/M','s/BU'],['s/BK','h/X2']]:[['g1/P','s/BN'],['g1/M','s/BU','h/X2'],['s/BK','h/X1']];
    const parent=new Map(),find=x=>{if(!parent.has(x))parent.set(x,x);let y=x;while(parent.get(y)!==y)y=parent.get(y);return y};
    const ep=r=>r?.j?'J/'+r.j:r?.c&&r?.p?r.c+'/'+r.p:null;
    const join=(a,b)=>{a=ep(a);b=ep(b);if(a&&b)parent.set(find(a),find(b))};
    // Persisted probeLead flags cannot hide a physical bridge. Only an
    // actual meter-to-probe lead is excluded from the wire-only net graph.
    const leads=typeof module==='object'&&module.exports?require('./probe-leads.js'):root.DTSProbeLeads;
    for(const w of project.wires||[]){
      if((ignoreWireId!==undefined&&w.id===ignoreWireId)||w.mechanical||w.role==='MECHANICAL')continue;
      const lead=byId&&leads?.info(project,byId,w);
      if(lead?.meter&&lead?.probe)continue;
      join(w.from,w.to);
    }
    if(from&&to)join(from,to);
    const seen=new Map();for(const [i,group] of groups.entries())for(const pin of group){const r=find(pin);if(seen.has(r)&&seen.get(r)!==i)return false;seen.set(r,i);}
    const sourceKinds=new Set(['supply','supply3','supply-dc-plus','supply-dc-minus','battery','bell-transformer','ac-virtual-source','virtual-bipolar-study-source','power24','rectifier']);
    if(byId)for(const c of project.components||[]){const d=byId[c.typeId];if(c.id==='g1'||!d||!(sourceKinds.has(d.kind)||d.arduinoRole==='bench-supply'||d.excitationSource===true))continue;if((d.pins||[]).some(p=>p?.id&&seen.has(find(c.id+'/'+p.id))))return false;}
    return true;
  }
  const ldrMode=project=>{
    const id=project?.tutorialLesson?.id;
    if(id==='sensor-analog-apps-outline-105')return 'temperature-selection';
    if(id==='sensor-analog-apps-outline-055')return 'ntc-compare';
    if(id==='sensor-analog-apps-src-02')return 'ptc-lamp';
    if(id==='sensor-analog-apps-outline-032')return 'ptc-dual';
    if(['sensor-analog-apps-src-01','sensor-analog-apps-outline-031','sensor-analog-apps-outline-085'].includes(id))return 'ntc-lamp';
    return ["sensor-analog-apps-src-10","sensor-analog-apps-outline-050","sensor-analog-apps-outline-051","sensor-analog-apps-outline-137","sensor-analog-apps-outline-143"].includes(id)?'dark':["sensor-analog-apps-src-11","sensor-analog-apps-outline-052"].includes(id)?'dim':["opamp-apps-src-07","sensor-analog-apps-outline-054"].includes(id)?'compare':null;
  };
  function ldrWiring(project,from,to,ignoreWireId,byId){
    const mode=ldrMode(project);if(!mode)return true;
    const thermalLamp=mode==='ntc-lamp'||mode==='ptc-lamp',ptcDual=mode==='ptc-dual';
    const groups=mode==='temperature-selection'?
      [['g1/P','rN/1','rP/1'],['g1/M','ntc/2','ptc/2','vN/2','vP/2'],['rN/2','ntc/1','vN/1'],['rP/2','ptc/1','vP/1']]:
      ptcDual?
      [['g1/P','s1/1','r2/1','u1/8','rf/1','r5/1'],['g1/M','r1/2','r3/2','u1/4','r6/1'],
       ['s1/2','r1/1','rf/2','u1/2'],['r2/2','r3/1','u1/3','u1/6'],['u1/1','r4/1'],
       ['r4/2','r5/2','r6/2','u1/5'],['u1/7']]:
      mode==='dim'?
      [['g1/P','s1/1','h1/X1'],['g1/M','r1/2','q1/S'],['s1/2','r1/1','q1/G'],['h1/X2','q1/D']]:
      thermalLamp?
      [['g1/P','s1/1','r2/1','u1/8','h1/X1'],['g1/M','r1/2','r3/2','u1/4','rp/2','q1/S'],
       ['s1/2','r1/1',mode==='ptc-lamp'?'u1/2':'u1/3'],['r2/2','r3/1',mode==='ptc-lamp'?'u1/3':'u1/2'],['u1/1','rg/1'],['rg/2','rp/1','q1/G'],['h1/X2','q1/D']]:
      mode==='dark'?
      [['g1/P','s1/1','r2/1','u1/8','h1/X1'],['g1/M','r1/2','r3/2','u1/4','rp/2','q1/S'],
       ['s1/2','r1/1','u1/2'],['r2/2','r3/1','u1/3'],['u1/1','rg/1'],['rg/2','rp/1','q1/G'],['h1/X2','q1/D']]:
      [['g1/P','s1/1','r2/1','u1/8'],['g1/M','r1/2','r3/2','u1/4','u1/5'],
       ['s1/2','r1/1','u1/3'],['r2/2','r3/1','u1/2'],['u1/1'],['u1/7','u1/6']];
    if(mode==='ntc-compare'){
      groups[0].push('rb/1');
      groups[3].push('rb/2');
    }
    const parent=new Map(),find=x=>{if(!parent.has(x))parent.set(x,x);let y=x;while(parent.get(y)!==y)y=parent.get(y);return y};
    const ep=r=>r?.j?'J/'+r.j:r?.c&&r?.p?r.c+'/'+r.p:null;
    const join=(a,b)=>{a=ep(a);b=ep(b);if(a&&b)parent.set(find(a),find(b))};
    const leads=typeof module==='object'&&module.exports?require('./probe-leads.js'):root.DTSProbeLeads;
    const usedSockets=new Set();
    const wire=(w)=>{
      const lead=byId&&leads?.info(project,byId,w);
      if(ptcDual&&(lead||[w.from,w.to].some(e=>['v1','v1-red','v1-black'].includes(e?.c)))){
        const a=w.from,b=w.to,jack=a?.c==='v1'?a:b?.c==='v1'?b:null,
          probe=jack===a?b:jack===b?a:null;
        if(!jack||probe?.p!=='PLUG'||(byId&&(!lead?.meter||!lead?.probe)))return false;
        if(!(probe.c==='v1-red'&&['V','10A'].includes(jack.p)||probe.c==='v1-black'&&jack.p==='COM'))return false;
        if(usedSockets.has(probe.c)||usedSockets.has(jack.p))return false;
        usedSockets.add(probe.c);usedSockets.add(jack.p);return true;
      }
      if(thermalLamp&&lead){
        const jack=[w.from,w.to].find(e=>e?.c==='v1')?.p;
        return lead.meter?.id==='v1'&&
          ((lead.probe?.id==='v1-red'&&['V','10A'].includes(jack))||
           (lead.probe?.id==='v1-black'&&jack==='COM'));
      }
      if(!lead&&(byId||thermalLamp||ptcDual||w.role!=='MEASURE'))join(w.from,w.to);
      return true;
    };
    for(const w of project.wires||[]){
      if(ignoreWireId!==undefined&&w.id===ignoreWireId||w.mechanical||w.role==='MECHANICAL')continue;
      if(!wire(w))return false;
    }
    if(from&&to){
      if(thermalLamp||ptcDual){if(!wire({from,to}))return false;}
      else join(from,to);
    }
    const seen=new Map();
    for(const [i,group] of groups.entries())for(const pin of group){const r=find(pin);if(seen.has(r)&&seen.get(r)!==i)return false;seen.set(r,i);}
    const sourceKinds=new Set(['supply','supply3','supply-dc-plus','supply-dc-minus','battery','bell-transformer','ac-virtual-source','virtual-bipolar-study-source','power24','rectifier']);
    if(byId)for(const c of project.components||[]){const d=byId[c.typeId];if(c.id==='g1'||!d||!(sourceKinds.has(d.kind)||d.arduinoRole==='bench-supply'||d.excitationSource===true))continue;if((d.pins||[]).some(p=>p?.id&&seen.has(find(c.id+'/'+p.id))))return false;}
    return true;
  }
  // The authored KY-021 exercises use three separate nets. Open wires remain
  // valid edits; bridges, foreign pins and phantom endpoints do not.
  const reedLesson=project=>['sensor-analog-apps-src-06','sensor-analog-apps-outline-036','sensor-analog-apps-outline-038'].includes(project?.tutorialLesson?.id);
  function reedWiring(project,from,to,ignoreWireId,byId){
    if(!reedLesson(project))return true;
    const groups=[['ps/P','s1/VCC','u1/5V'],['ps/M','s1/GND','u1/GND'],['s1/DO','u1/D2']];
    const pins=new Set(groups.flat()),junctions=new Set((project.junctions||[]).map(j=>j.id));
    const parent=new Map(),find=x=>{if(!parent.has(x))parent.set(x,x);let y=x;while(parent.get(y)!==y)y=parent.get(y);return y};
    const ep=r=>r?.j?(junctions.has(r.j)?'J/'+r.j:null):r?.c&&r?.p?r.c+'/'+r.p:null;
    let valid=true;
    const join=(a,b)=>{const x=ep(a),y=ep(b);if(!x||!y){valid=false;return;}parent.set(find(x),find(y));};
    for(const w of project.wires||[])if((ignoreWireId===undefined||w.id!==ignoreWireId)&&!w.mechanical&&w.role!=='MECHANICAL')join(w.from,w.to);
    if(from&&to)join(from,to);
    const seen=new Map();
    for(const [i,g] of groups.entries())for(const pin of g){const r=find(pin);if(seen.has(r)&&seen.get(r)!==i)valid=false;seen.set(r,i);}
    // A second pin on the board or an added source cannot share an authored net.
    if(byId)for(const c of project.components||[])for(const pin of byId[c.typeId]?.pins||[]){
      const name=c.id+'/'+pin.id;
      if(!pins.has(name)&&seen.has(find(name))&&!byId[c.typeId]?.probeColor)valid=false;
    }
    return valid;
  }
  const hallLesson=project=>['sensor-analog-apps-outline-104','sensor-analog-apps-src-20','sensor-analog-apps-src-07','sensor-analog-apps-outline-035','sensor-analog-apps-outline-037','sensor-analog-apps-outline-039','sensor-analog-apps-outline-083','sensor-analog-apps-outline-112','sensor-analog-apps-outline-129'].includes(project?.tutorialLesson?.id);
  // Distinct wire-only nets: positive supply, return, sensor signal, switched load.
  // Open wires are allowed as teaching faults. Active switches are not merged.
  function hallWiring(project,from,to,ignoreWireId,byId){
    if(!hallLesson(project))return true;
    const groups=[['g1/P','s1/BN','ka1/13'],['g1/M','s1/BU','k1/A2','h1/X2'],['s1/BK','k1/A1'],['ka1/14','h1/X1']];
    const parent=new Map(),find=x=>{if(!parent.has(x))parent.set(x,x);let y=x;while(parent.get(y)!==y)y=parent.get(y);return y};
    const ep=r=>r?.j?'J/'+r.j:r?.c&&r?.p?r.c+'/'+r.p:null;
    const join=(a,b)=>{a=ep(a);b=ep(b);if(a&&b)parent.set(find(a),find(b))};
    // Saved probeLead flags are untrusted. A normal wire carrying that flag
    // must still participate in the Hall supply/signal net checks.
    const probeLeads=typeof module==='object'&&module.exports?require('./probe-leads.js'):root.DTSProbeLeads;
    for(const w of project.wires||[]){
      if(ignoreWireId!==undefined&&w.id===ignoreWireId||w.mechanical||w.role==='MECHANICAL')continue;
      const lead=byId&&probeLeads?.info(project,byId,w);
      if(lead?.meter&&lead?.probe)continue;
      join(w.from,w.to);
    }
    if(from&&to)join(from,to);
    const seen=new Map();
    for(const [i,group] of groups.entries())for(const pin of group){const r=find(pin);if(seen.has(r)&&seen.get(r)!==i)return false;seen.set(r,i);}
    // A saved graph may bypass editor checks with an independent supply.
    // Reject external source terminals merged into any authored net.
    const sourceKinds=new Set(['supply','supply3','supply-dc-plus','supply-dc-minus','battery','bell-transformer','ac-virtual-source','virtual-bipolar-study-source','power24','rectifier']);
    if(byId)for(const c of project.components||[]){
      const d=byId[c.typeId];
      if(c.id==='g1'||!d||!(sourceKinds.has(d.kind)||d.arduinoRole==='bench-supply'||d.excitationSource===true))continue;
      if((d.pins||[]).some(p=>p?.id&&seen.has(find(c.id+'/'+p.id))))return false;
    }
    return true;
  }
  const photoLesson=project=>['electronic-component-basics-outline-028','electronic-component-basics-outline-113'].includes(project?.tutorialLesson?.id);
  const photoGroups=[['g1/P','pd/K'],['pd/A','r1/1','v1/1'],['g1/M','r1/2','v1/2']];
  // Closed, scoped teaching graph. Missing edges may be rebuilt, but different
  // nets, unknown terminal/junction IDs and foreign sources must never merge.
  function photoTopology(project,from,to,ignoreWireId){
    const parent=new Map(),find=x=>{if(!parent.has(x))parent.set(x,x);let y=x;while(parent.get(y)!==y)y=parent.get(y);return y};
    const pins=new Set(photoGroups.flat()),junctions=new Set((project.junctions||[]).map(j=>j.id));
    const ep=r=>r?.j?(junctions.has(r.j)?'J/'+r.j:null):r?.c&&r?.p&&pins.has(r.c+'/'+r.p)?r.c+'/'+r.p:null;
    let valid=true;const join=(a,b)=>{a=ep(a);b=ep(b);if(a&&b)parent.set(find(a),find(b));else valid=false};
    for(const w of project.wires||[])if((ignoreWireId===undefined||w.id!==ignoreWireId)&&!w.mechanical&&w.role!=='MECHANICAL')join(w.from,w.to);
    if(from&&to)join(from,to);
    const seen=new Map();for(const [i,g] of photoGroups.entries())for(const pin of g){const r=find(pin);if(seen.has(r)&&seen.get(r)!==i)valid=false;seen.set(r,i);}
    return {valid,complete:valid&&photoGroups.every(g=>g.every(pin=>find(pin)===find(g[0])))};
  }
  function photoWiring(project,from,to,ignoreWireId){return !photoLesson(project)||photoTopology(project,from,to,ignoreWireId).valid}
  function photoReady(project){
    if(!photoLesson(project))return true;
    const parts=[['g1','arduino-bench-supply'],['pd','bpw34-photodiode'],['r1','resistor'],['v1','meter-voltmeter']];
    if(project.components.length!==parts.length||!parts.every(([id,type])=>project.components.filter(c=>c.id===id&&c.typeId===type).length===1))return false;
    const get=id=>project.components.find(c=>c.id===id),lux=get('pd').illuminationLux;
    return get('g1').sourceEnabled!==false&&get('g1').dcVoltage===5&&get('r1').resistance===10000&&typeof lux==='number'&&Number.isFinite(lux)&&lux>=0&&lux<=1000&&photoTopology(project).complete;
  }
  const optoIds=['electronic-switching-src-18',...['057','059','061','076','077'].map(n=>'electronic-switching-outline-'+n)];
  function optoLesson(project){
    return optoIds.includes(project?.tutorialLesson?.id)||
      optoIds.some(id=>project?.projectId==='tutorial-session-source-'+id)||
      project?.projectId==='tutorial-electronic-switching-src-18';
  }
  const optoGroups=[['g1/P','sg/13'],['sg/14','rin/1'],['rin/2','u1/1'],['g1/M','u1/2'],
    ['g2/P','rout/1'],['rout/2','u1/4'],['g2/M','u1/3']];
  const optoPins=new Set(optoGroups.flat());
  function optoWiring(project,from,to,ignoreWireId){
    if(!optoLesson(project))return true;
    const meterLesson=project.tutorialLesson?.id==='electronic-switching-outline-059'||
      project.projectId==='tutorial-session-source-electronic-switching-outline-059';
    const types=new Map(project.components.map(c=>[c.id,c.typeId]));
    if(types.size!==project.components.length)return false;
    const junctions=new Set((project.junctions||[]).map(j=>j.id));
    const parent=new Map();
    function find(x){
      if(!parent.has(x))parent.set(x,x);
      while(parent.get(x)!==x)x=parent.get(x);
      return x;
    }
    const key=e=>e?.j?(junctions.has(e.j)?'J/'+e.j:null):e?.c&&e?.p?e.c+'/'+e.p:null;
    function validLead(a,b){
      if(!meterLesson||types.get('v1')!=='unit-ut33d-plus')return false;
      if(b.startsWith('v1/'))[a,b]=[b,a];
      return ((a==='v1/V'||a==='v1/10A')&&b==='v1-red/PLUG'&&types.get('v1-red')==='test-probe-red')||
        (a==='v1/COM'&&b==='v1-black/PLUG'&&types.get('v1-black')==='test-probe-black');
    }
    function add(a,b){
      a=key(a);b=key(b);
      if(!a||!b)return false;
      if(validLead(a,b))return true;
      if(!(optoPins.has(a)||a.startsWith('J/'))||!(optoPins.has(b)||b.startsWith('J/')))return false;
      parent.set(find(a),find(b));
      return true;
    }
    for(const w of project.wires||[]){
      if(w.id===ignoreWireId&&ignoreWireId!==undefined||w.mechanical||w.role==='MECHANICAL')continue;
      if(!add(w.from,w.to))return false;
    }
    if(from&&to&&!add(from,to))return false;
    const groups=new Map();
    for(const [index,terminals] of optoGroups.entries())for(const pin of terminals){
      const node=find(pin);
      if(groups.has(node)&&groups.get(node)!==index)return false;
      groups.set(node,index);
    }
    return true;
  }
  const api={MM,materials,supported,settings,detect,actuated,setDistance,geometry,beginDrag,drag,advance,markup,reedLesson,reedWiring,hallLesson,hallWiring,proximityMode,proximityWiring,ldrMode,ldrWiring,photoLesson,photoWiring,photoReady,optoLesson,optoWiring};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.CCSSensors=api;
})(typeof window==='undefined'?globalThis:window);
