/* Energy09: genuine DTS solver, slow-motion rendering only. No project writes. */
(function(){'use strict';
 const $=id=>document.getElementById(id), V=window.DTSRLCVisualModel, W=window.DTSMeasurementWidgets, by=Object.fromEntries(window.COMPONENT_LIBRARY.map(d=>[d.id,d]));
 const TAU=Math.PI*2, reduced=matchMedia('(prefers-reduced-motion: reduce)'), fmt=(n,d=2)=>Number.isFinite(n)?(Math.abs(n)<.5*10**(-d)?0:n).toFixed(d).replace('.',','):'—';
 const initial=(function(){try{const q=new URL(location.href).searchParams;const num=(k,d,min,max)=>{const raw=q.get(k);if(raw===null||raw==='')return d;const v=Number(raw);return Number.isFinite(v)?Math.min(max,Math.max(min,v)):d};const top=q.get('topology');return {topology:top==='parallel'?'parallel':'series',voltage:num('voltage',24,6,48),r:num('r',100,50,300),c:num('c',30,10,100),l:num('l',300,50,600),speed:num('speed',.25,.125,.5),scopeCycles:num('scopeCycles',2,1,4)};}catch(_){return {topology:'series',voltage:24,r:100,c:30,l:300,speed:.25,scopeCycles:2}}})();
 const teach=window.DTSTeach29?.mount($('teachRlcHost'),'lab');
 for(const b of document.querySelectorAll('[data-teach-topic]'))b.addEventListener('click',()=>teach?.select(b.dataset.teachTopic));
 let closed=true,paused=reduced.matches,theta=0,model=null,last=0,paths=[],parts=[],maxCurrent=0,frame=0,scopeCache=null;
 const put=(id,v)=>{$(id).textContent=v}, set=(id,attr,v)=>$(id).setAttribute(attr,v), val=id=>Number($(id).value);
 const pin=(c,p)=>({c,p}),j=id=>({j:id});
 function network(){
  const components=[{id:'g',typeId:'supply-1p',phaseVoltages:{L:val('voltage')}},{id:'r',typeId:'resistor',resistance:val('r')},{id:'c',typeId:'capacitor',capacitance:val('c')*1e-6},{id:'l',typeId:'reactor',inductance:val('l')*1e-3}],junctions=[],wires=[],layout=[];
  function wire(id,from,to,d){layout.push({id,d,disconnected:id==='w0'&&!closed});if(id!=='w0'||closed)wires.push({id,from,to})}
  if($('topology').value==='series'){
   parts=[{id:'r',x:265,y:80,rotate:0},{id:'c',x:480,y:80,rotate:0},{id:'l',x:695,y:80,rotate:0}];
   wire('w0',pin('g','L'),pin('r','1'),'M74 104V80H207');wire('w1',pin('r','2'),pin('c','1'),'M323 80H422');wire('w2',pin('c','2'),pin('l','1'),'M538 80H637');wire('w3',pin('l','2'),pin('g','N'),'M753 80H817V230H74V166');
  }else{
   parts=[{id:'r',x:285,y:135,rotate:90},{id:'c',x:495,y:135,rotate:90},{id:'l',x:705,y:135,rotate:90}];
   for(const [i,k] of ['r','c','l'].entries()){
    let x=parts[i].x;const t='t'+i,b='b'+i;junctions.push({id:t},{id:b});
    if(i===0){wire('w0',pin('g','L'),j(t),`M74 104V45H${x}`);wire('ret',j(b),pin('g','N'),`M${x} 225H74V166`)}else{wire('top'+i,j('t'+(i-1)),j(t),`M${parts[i-1].x} 45H${x}`);wire('bottom'+i,j(b),j('b'+(i-1)),`M${x} 225H${parts[i-1].x}`)}
    wire('in'+k,j(t),pin(k,'1'),`M${x} 45V77`);wire('out'+k,pin(k,'2'),j(b),`M${x} 193V225`);
   }
  }
  return {project:{version:7,workspaceMode:'control',components,junctions,wires},layout};
 }
 const defs=`<defs><linearGradient id="resBody" x2="0" y2="1"><stop stop-color="#f5dab0"/><stop offset=".48" stop-color="#c79c61"/><stop offset="1" stop-color="#805b34"/></linearGradient><linearGradient id="capBody" x2="0" y2="1"><stop stop-color="#e3edf5"/><stop offset=".45" stop-color="#7998b2"/><stop offset="1" stop-color="#344f68"/></linearGradient><linearGradient id="coilBody" x2="0" y2="1"><stop stop-color="#f8d0a0"/><stop offset=".4" stop-color="#c27d42"/><stop offset="1" stop-color="#74421d"/></linearGradient><radialGradient id="heat"><stop stop-color="#ffa94d" stop-opacity=".8"/><stop offset="1" stop-color="#ff6b35" stop-opacity="0"/></radialGradient><radialGradient id="sourceFace"><stop stop-color="#314c65"/><stop offset="1" stop-color="#182b3e"/></radialGradient><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#203347" stroke-width=".6"/></pattern></defs>`;
 function material(part){
  const k=part.id, body=k==='r'?`<ellipse id="heatField" class="field" rx="57" ry="38" fill="url(#heat)" opacity="0"/><rect x="-39" y="-16" width="78" height="32" rx="12" fill="url(#resBody)" stroke="#d2b187"/><rect x="-30" y="-8" width="60" height="16" rx="3" fill="#9b7549"/><text x="0" y="4" font-size="10" text-anchor="middle" font-weight="bold">${val('r')} Ω</text>`:k==='c'?`<rect x="-39" y="-22" width="78" height="44" rx="8" fill="url(#capBody)" stroke="#92b0c7"/><rect x="-27" y="-16" width="54" height="32" rx="4" fill="#102738" opacity=".8"/><path d="M-7 -15V15M7 -15V15" stroke="#c2d7e6" stroke-width="4"/><g id="electricField" class="field" stroke="#63c6ff" stroke-width="2" opacity="0"><path d="M-4 -10H4M-4 0H4M-4 10H4"/></g><g font-size="12" font-weight="bold"><text id="chargeLeft" x="-19" y="4" text-anchor="middle">+</text><text id="chargeRight" x="19" y="4" text-anchor="middle">−</text></g>`:`<rect x="-39" y="-19" width="78" height="38" rx="5" fill="#344b57" stroke="#78909c"/><g fill="none" stroke="url(#coilBody)" stroke-width="7">${Array.from({length:8},(_,i)=>`<path d="M${-33+i*9} 15Q${-38+i*9} -8 ${-33+i*9} -15"/>`).join('')}</g><g id="magneticField" class="field" fill="none" stroke="#72e1ad" opacity="0"><ellipse rx="46" ry="26" stroke-width="2"/><ellipse rx="54" ry="33" stroke-width="1.5" stroke-dasharray="5 3"/></g>`;
  const label=k==='r'?'R · Direnç':k==='c'?'C · Kondansatör':'L · Bobin';
  const details=k==='r'?val('r')+' Ω':k==='c'?val('c')+' µF':val('l')+' mH';
  const labelX=part.rotate?85:0,labelY=part.rotate?-20:45;
  return `<g transform="translate(${part.x} ${part.y})"><g transform="rotate(${part.rotate})"><path d="M-58 0H-39M39 0H58" stroke="#8da6b7" stroke-width="4"/>${body}<circle class="terminal" cx="-58" cy="0" r="4"/><circle class="terminal" cx="58" cy="0" r="4"/></g><text class="component-title" x="${labelX}" y="${labelY}">${label}</text><text class="component-detail" x="${labelX}" y="${labelY+17}">${details}</text><text class="component-detail" id="part-${k}" x="${labelX}" y="${labelY+34}">—</text></g>`;
 }
 function drawCircuit(layout){
  const sy=$('topology').value==='series'?80:45;
  const source=`<g><path d="M74 104V107M74 163V166" stroke="#8da6b7" stroke-width="4"/><circle cx="74" cy="135" r="29" fill="url(#sourceFace)" stroke="#95a9bc" stroke-width="2"/><path d="M55 135Q64 114 74 135T93 135" fill="none" stroke="#63c6ff" stroke-width="3"/><text x="74" y="189" class="component-title">${val('voltage')} V AC</text><text x="74" y="205" class="component-detail">50 Hz · RMS</text></g>`;
  $('circuit').innerHTML=defs+`<rect width="880" height="285" fill="url(#grid)"/>`+layout.map(w=>`<path id="path-${w.id}" class="wire-base${w.disconnected?' wire-open':''}" d="${w.disconnected?w.d.replace(`H${$('topology').value==='series'?207:285}`,`H115 M145 ${sy}H${$('topology').value==='series'?207:285}`):w.d}"/>`).join('')+source+`<g><circle cx="115" cy="${sy}" r="4" fill="#cad9e5"/><circle cx="145" cy="${sy}" r="4" fill="#cad9e5"/><path d="M115 ${sy}L145 ${closed?sy:sy-19}" stroke="${closed?'#72e1ad':'#f59f91'}" stroke-width="4"/><text x="130" y="${sy-25}" font-size="11" text-anchor="middle">S1</text></g>`+parts.map(material).join('')+layout.map(w=>`<g id="flow-${w.id}" opacity="0">${[0,1,2].map(n=>`<path data-arrow="${n}" class="flow-arrow" d="M-7 -4L7 0L-7 4L-3 0Z"/>`).join('')}</g>`).join('')+`<text x="858" y="269" text-anchor="end" font-size="11" fill="#93a8bb">${closed?'KAPALI DEVRE':'AÇIK DEVRE · w0 KESİK'}</text>`;
  paths=layout.map(w=>{let p=$('path-'+w.id),g=$('flow-'+w.id),length=p.getTotalLength();for(const child of [...g.children].slice(Math.max(1,Math.min(3,Math.floor(length/55)))))child.remove();return {id:w.id,p,g,length,arrows:[...g.children]}});
 }
 function drawScopeGrid(){
  const rows=[],left=24,top=18,w=472,h=170;
  for(let i=0;i<=10;i++)rows.push(`<path d="M${left+i*w/10} ${top}V${top+h}" stroke="#21443b" stroke-width="${i===5?1.4:.8}"/>`);
  for(let i=0;i<=8;i++)rows.push(`<path d="M${left} ${top+i*h/8}H${left+w}" stroke="#21443b" stroke-width="${i===4?1.4:.8}"/>`);
  $('scopeGrid').innerHTML=rows.join('');
 }
 function drawGaugeTicks(id,labels){
  const host=$(id).querySelector('.gauge-ticks');
  host.innerHTML=labels.map((label,idx)=>{const a=-130+260*idx/(labels.length-1),r1=44,r2=52,rad=a*Math.PI/180,x1=70+r1*Math.cos(rad),y1=78+r1*Math.sin(rad),x2=70+r2*Math.cos(rad),y2=78+r2*Math.sin(rad),lx=70+61*Math.cos(rad),ly=78+61*Math.sin(rad)+3;return `<line class="gauge-tick ${idx%2===0?'major':''}" x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"/><text class="gauge-mark" x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" text-anchor="middle">${label}</text>`}).join('');
 }
 function redraw(){
  put('voltageVal',val('voltage')+' V');put('rVal',val('r')+' Ω');put('cVal',val('c')+' µF');put('lVal',val('l')+' mH');
  const {project,layout}=network();drawCircuit(layout);model=null;
  try{const r=window.CCSSimulation.solve(project,by,{now:0,visualRlc:true});if(r.stable&&!r.blocked&&!r.shortCircuit)model=r.visualRlc||null;}catch(e){console.error(e);} 
  maxCurrent=model?Math.max(1e-9,...model.wires.map(w=>w.current?V.magnitude(w.current):0)):0;
  put('state',model?(closed?'Kapalı devre · gerçek çözücü sonucu':'Açık devre · kararlı hâl'):'Bu topoloji için doğrulanmış fazör sonucu yok');
  $('switch').setAttribute('aria-pressed',String(closed));put('switch',closed?'Devreyi aç':'Devreyi kapat');
  const s=V.sample(model,0);for(const [id,x,u,d] of [['iRms',model?V.magnitude(model.input):null,' A',3],['p',s?.P,' W',2],['q',s?.Q,' var',2],['s',s?.S,' VA',2],['pf',s?.pf,'',3],['angle',s?.phaseDeg,'°',1]])put(id,Number.isFinite(x)?fmt(x,d)+u:'—');
  put('character',!s||s.phaseDeg===null?'Faz farkı tanımsız (akım yok)':Math.abs(s.phaseDeg)<.1?'Gerilim ve akım aynı fazda':s.phaseDeg>0?'Endüktif · akım gerilimden geride':'Kapasitif · akım gerilimden ileride');
  const line=v=>{if(!v)return '';const m=Math.max(V.magnitude(v)*Math.SQRT2,1e-9);return Array.from({length:181},(_,i)=>`${i?'L':'M'}${30+440*i/180} ${96-73*V.instant(v,i/180*TAU)/m}`).join(' ')};
  set('waveU','d',line(model?.voltage));set('waveI','d',line(model?.input));
  scopeCache=W.scopeData(model,{points:320,cycles:val('scopeCycles'),width:520,height:206});
  renderScope();renderGauges();paint();
 }
 function renderScope(){
  $('scopeTraceU').setAttribute('d',scopeCache.traceU);$('scopeTraceI').setAttribute('d',scopeCache.traceI);
  $('scopeTraceU').style.opacity=$('scopeShowU').checked?'1':'0';$('scopeTraceI').style.opacity=$('scopeShowI').checked?'1':'0';
  const st=W.phaseStats(model), open=!closed || !model || st.irms<1e-9;
  put('scopeVrms',fmt(st.vrms,2)+' V');put('scopeVpp',fmt(scopeCache.statsU.vpp,2)+' V');put('scopeIrms',fmt(st.irms,3)+' A');put('scopeIpp',fmt(scopeCache.statsI.vpp,3)+' A');put('scopeHz',fmt(st.frequencyHz,1)+' Hz');put('scopePhase',Number.isFinite(st.phaseDeg)?fmt(st.phaseDeg,1)+'°':'—');
  put('scopeInfo1',`CH1 ${fmt(st.vrms,2)} Vrms · ${fmt(scopeCache.statsU.vpp,2)} Vpp`);
  put('scopeInfo2',`CH2 ${fmt(st.irms,3)} Arms · ${fmt(scopeCache.statsI.vpp,3)} App`);
  put('scopeInfo3',`Tetik 50,0 Hz · ${(Number.isFinite(st.phaseDeg)?fmt(st.phaseDeg,1)+'°':'—')}`);
  put('scopeInfo4',open?'Durum beklemede / açık devre':'Durum kilitli · canlı örnekleme');
  put('scopeState',open?'CH1 kaynak gerilimi, CH2 akım · açık devrede akım sıfır':'CH1 kaynak gerilimi, CH2 devre akımı · canlı örnekleme');
 }
 function renderGauges(){
  const st=W.phaseStats(model), v=st.vrms, i=st.irms, pf=st.pf, phase=st.phaseDeg;
  function setNeedle(id,angle){$(id).setAttribute('transform',`rotate(${angle} 70 78)`)}
  setNeedle('needleV',W.gaugeAngle(v,0,48)); setNeedle('needleI',W.gaugeAngle(i,0,Math.max(1,Math.ceil(Math.max(i,1)*2)/2)));
  setNeedle('needlePF',Number.isFinite(phase)?phase*(130/90):0);
  put('gaugeValV',fmt(v,1)+' V'); put('gaugeValI',fmt(i,3)+' A'); put('gaugeValPF',Number.isFinite(pf)?`PF ${fmt(pf,2)} · ${fmt(phase,1)}°`:'Beklemede');
  put('gaugeNote',!Number.isFinite(pf)?'Açık devre veya akım yok: faz ve güç faktörü tanımsız.':phase>0?`Endüktif yük · PF ${fmt(pf,2)} · akım ${fmt(phase,1)}° geride.`:phase<0?`Kapasitif yük · PF ${fmt(pf,2)} · akım ${fmt(Math.abs(phase),1)}° ileride.`:`Dirence yakın davranış · PF ${fmt(pf,2)}.`);
 }
 $('waveGrid').innerHTML=Array.from({length:5},(_,i)=>`<path d="M${30+110*i} 14V179" stroke="#35485b"/><text x="${30+110*i}" y="198" font-size="10" text-anchor="middle" fill="#a5b6ca">${90*i}°</text>`).join('')+`<path d="M30 23H470M30 96H470M30 169H470" stroke="#35485b"/><text x="5" y="27" fill="#a5b6ca" font-size="10">+1</text><text x="11" y="99" fill="#a5b6ca" font-size="10">0</text><text x="5" y="173" fill="#a5b6ca" font-size="10">−1</text>`;
 function paint(){
  const s=V.sample(model,theta);teach?.sync(model,s,theta,$('topology').value);const deg=paused&&theta===TAU?360:(theta%TAU+TAU)%TAU/TAU*360;$('phase').value=Math.round(deg);put('phaseVal',Math.round(deg)+'°');
  for(const path of paths){const wire=s?.wires.find(w=>w.id===path.id);const a=wire?.instant;const show=Number.isFinite(a)&&Math.abs(a)>Math.max(1e-8,maxCurrent*.015);path.g.setAttribute('opacity',show?String(.35+.65*Math.min(1,Math.abs(a)/(maxCurrent*Math.SQRT2))):'0');path.g.dataset.direction=show?String(Math.sign(a)):'0';if(!show)continue;
   const current=wire.current,travel=.16*V.instant(current,theta-Math.PI/2)/(maxCurrent*Math.SQRT2);
   for(const [n,arrow] of path.arrows.entries()){const pos=((n+.5)/path.arrows.length+travel+10)%1;const t=Math.min(path.length-1,Math.max(1,pos*path.length)),p=path.p.getPointAtLength(t),z=path.p.getPointAtLength(t+.8);const ang=Math.atan2(z.y-p.y,z.x-p.x)*180/Math.PI+(a<0?180:0);arrow.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${ang})`)}}
  const x=30+440*deg/360;set('cursor','x1',x);set('cursor','x2',x);
  const scopeX=24+472*((deg/360)*val('scopeCycles')%1);set('scopeCursor','x1',scopeX);set('scopeCursor','x2',scopeX);
  for(const [id,v] of [['U',model?.voltage],['I',model?.input]]){const m=v?V.magnitude(v):0,k=m>1e-10?V.instant(v,theta)/(Math.SQRT2*m):0;set('dot'+id,'cx',x);set('dot'+id,'cy',96-73*k);set('dot'+id,'opacity',model?1:0);const arg=v?Math.atan2(v[1],v[0])+theta:0,len=m>1e-10?76:0;set('vec'+id,'x2',140+len*Math.cos(arg));set('vec'+id,'y2',100-len*Math.sin(arg));set('vec'+id,'opacity',len?1:0)}
  put('uInstant',s?'u = '+fmt(s.u,2)+' V':'u = —');put('iInstant',s?'i = '+fmt(s.i,3)+' A':'i = —');
  const e=id=>s?.elements.find(a=>a.id===id),r=e('r'),c=e('c'),l=e('l'); for(const id of ['r','c','l']){const a=e(id);put('part-'+id,a?fmt(V.magnitude(a.current),3)+' A RMS':'—')}
  const ratio=(a,x)=>a&&x>1e-12?Math.max(0,Math.min(1,a/x)):0, rMax=r?2*V.magnitude(r.current)**2*r.value:0,cMax=c?c.value*V.magnitude(c.voltage)**2:0,lMax=l?l.value*V.magnitude(l.current)**2:0;
  const pr=ratio(r?.power,rMax),pc=ratio(c?.energy,cMax),pl=ratio(l?.energy,lMax);
  put('rPower',r?fmt(r.power,2)+' W':'—');put('cEnergy',c?fmt(c.energy*1000,2)+' mJ':'—');put('lEnergy',l?fmt(l.energy*1000,2)+' mJ':'—');
  function exchange(a){return !a?'—':(a.power>1e-7?'Enerji depoluyor':a.power< -1e-7?'Enerjiyi geri veriyor':'Anlık alışveriş yok')+' · '+fmt(a.power,2)+' W'}
  put('cPower',exchange(c));put('lPower',exchange(l));for(const [id,v] of [['rBar',pr],['cBar',pc],['lBar',pl]])$(id).style.width=(100*v)+'%';
  set('heatField','opacity',pr);set('electricField','opacity',pc);set('magneticField','opacity',pl);put('chargeLeft',c&&Math.abs(c.v)>1e-8?(c.v>0?'+':'−'):'·');put('chargeRight',c&&Math.abs(c.v)>1e-8?(c.v>0?'−':'+'):'·');
 }
 function pause(value){paused=value;$('pause').setAttribute('aria-pressed',String(paused));put('pause',paused?'Oynat':'Duraklat')}
 for(const id of ['topology','voltage','r','c','l','scopeCycles'])$(id).addEventListener('input',redraw);
 for(const id of ['scopeShowU','scopeShowI'])$(id).addEventListener('input',renderScope);
 $('switch').addEventListener('click',()=>{closed=!closed;redraw()});$('pause').addEventListener('click',()=>pause(!paused));$('phase').addEventListener('input',()=>{pause(true);theta=val('phase')*Math.PI/180;paint()});$('reset').addEventListener('click',()=>{for(const [id,v] of Object.entries(initial))$(id).value=v;$('scopeShowU').checked=true;$('scopeShowI').checked=true;theta=0;closed=true;pause(reduced.matches);redraw()});
 reduced.addEventListener('change',e=>{if(e.matches)pause(true)});
 function animate(t){if(!last)last=t;const dt=Math.min(.1,(t-last)/1000);last=t;if(!paused&&!document.hidden){theta=(theta+dt*TAU*val('speed'))%TAU;paint()}frame=requestAnimationFrame(animate)}
 window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));window.addEventListener('pageshow',e=>{if(e.persisted){last=0;frame=requestAnimationFrame(animate)}});
 drawScopeGrid();drawGaugeTicks('gaugeV',['0','12','24','36','48']);drawGaugeTicks('gaugeI',['0','.5','1.0','1.5','2.0']);drawGaugeTicks('gaugePF',['−90','−45','0','45','90']);
 for(const [id,v] of Object.entries(initial))if($(id))$(id).value=String(v); pause(paused);redraw();frame=requestAnimationFrame(animate);
})();
