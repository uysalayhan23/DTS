(function(root,factory){
'use strict';
const api=factory(root);
if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSTutorialLabs=api;
})(typeof window==='undefined'?globalThis:window,function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):a)),num=(v,d=0)=>Number.isFinite(Number(v))?Number(v):d;
const fmt=(v,d=1)=>Number.isFinite(v)?Number(v).toLocaleString('tr-TR',{maximumFractionDigits:d}):'—';
const T0={mode:'step-down',n1:1000,n2:104,vin:230,freq:50,ratedVA:500,loadPct:60,pf:.9,efficiency:92,regulationPct:4,coreAreaCm2:20,bMax:1.5,coreLossW:10,magnetizingPct:5,testMode:'open',testLevel:100,characterLoad:60,characterPF:.8,characterKind:'lag',phasorFocus:'seriesR'};
const M0={type:'induction',voltage:400,ratedVoltage:400,freq:50,poles:4,loadPct:75,ratedKW:2.2,efficiency:88,pf:.82,slipPct:4,connection:'star',direction:'cw',fieldPct:100,ratedSpeed:1500,starterDeltaEligible:'no',starterVoltagePct:60,starterLoadPct:40,starterFreqPct:25,curveVoltagePct:100,curveSlipPct:4};
const state={transformer:{...T0,running:false,phase:0,last:null},motor:{...M0,running:false,angle:0,fieldAngle:0,last:null}};let active='',raf=0,last=0;

function transformerMode(n1,n2){const r=n2/Math.max(1,n1);return r>1.02?'step-up':r<.98?'step-down':'isolation'}
function calcTransformer(raw={}){
 const x={...T0,...raw},n1=clamp(x.n1,1,1e5),n2=clamp(x.n2,1,1e5),vin=clamp(x.vin,0,1e4),freq=clamp(x.freq,1,1e3),ratedVA=clamp(x.ratedVA,1,1e7);
 const loadPct=clamp(x.loadPct,0,150),load=loadPct/100,pf=clamp(x.pf,.05,1),eta=clamp(x.efficiency,1,100)/100,reg=clamp(x.regulationPct,0,30);
 const ratio=n2/n1,v2Ideal=vin*ratio,v2=Math.max(0,v2Ideal*(1-reg*load/100)),soutVA=vin>0?ratedVA*load:0,i2=v2?soutVA/v2:0,poutW=soutVA*pf;
 // Approximate steady-state loss budget, referenced to rated VA at unity PF.
 // Core loss is the entered constant energized loss, not a nonlinear V/f material model.
 // Load is an apparent-power fraction; regulation changes actual secondary RMS current.
 const ratedCoreLoss=clamp(x.coreLossW,0,1e6),ratedLoss=ratedVA*(1/eta-1),lossBudgetConflict=ratedCoreLoss>ratedLoss+1e-9;
 const ratedCopperLoss=Math.max(0,ratedLoss-ratedCoreLoss),ratedI2=v2Ideal?ratedVA/(v2Ideal*(1-reg/100)):0;
 const coreLoss=vin>0?ratedCoreLoss:0,copperLoss=ratedI2?ratedCopperLoss*(i2/ratedI2)**2:0,loss=coreLoss+copperLoss,pinW=poutW+loss;
 // Lagging load PF: add reactive currents algebraically, active current in quadrature.
 const magI=vin?(ratedVA/vin)*(clamp(x.magnetizingPct,0,30)/100):0,qoutVAR=soutVA*Math.sqrt(Math.max(0,1-pf*pf)),qinVAR=qoutVAR+vin*magI;
 const sinVA=Math.hypot(pinW,qinVAR),i1=vin?sinVA/vin:0,inputPF=sinVA?pinW/sinVA:null,actualEfficiency=pinW?100*poutW/pinW:null;
 const phiMax=vin/(4.44*freq*n1),area=Math.max(.01,num(x.coreAreaCm2,20))*1e-4,fluxDensity=phiMax/area,bMax=clamp(x.bMax,.1,3);
 return {n1,n2,vin,freq,ratedVA,loadPct,pf,ratio,v2Ideal,v2,soutVA,i1,i2,poutW,pinW,totalLoss:loss,coreLoss,copperLoss,ratedCoreLoss,ratedCopperLoss,lossBudgetConflict,qoutVAR,qinVAR,sinVA,inputPF,actualEfficiency,magI,phiMax,coreAreaCm2:area*1e4,fluxDensity,bMax,actualMode:transformerMode(n1,n2),saturation:fluxDensity>bMax,overload:loadPct>100,regulationActual:v2Ideal?100*(v2Ideal-v2)/v2Ideal:0};
}
// One power budget for the meter and accessible stacked graphic. Values are active watts, not VA.
// Independent virtual specimen, linear equivalent circuit, primary-referred.
// Chosen example parameters (not measured manufacturer data).
function transformerTest(raw={}){
 const mode=raw.testMode??'open',level=num(raw.testLevel,100),k=clamp(level,0,100)/100;
 const invalid={valid:false,mode,voltage:null,current:null,watts:null,va:null,pf:null,secondaryVoltage:null,secondaryCurrent:null,rc:null,xm:null,req:null,xeq:null,zeq:null};
 if(mode!=='open'&&mode!=='short')return invalid;
 const ratedV=230,ratedVA=500,ratedI=ratedVA/ratedV,ratio=24/230;
 const fullVoltage=mode==='open'?ratedV:ratedV*.08;
 const fullCurrent=mode==='open'?Math.hypot(10/ratedV,.05*ratedI):ratedI;
 const voltage=fullVoltage*k,current=fullCurrent*k,watts=(mode==='open'?10:30)*k*k,va=voltage*current;
 const r={...invalid,valid:true,clamped:level<0||level>100,voltage,current,watts,va,pf:va?watts/va:null,secondaryVoltage:mode==='open'?voltage*ratio:0,secondaryCurrent:mode==='open'?0:current/ratio};
 if(voltage&&current){if(mode==='open'){const iw=watts/voltage,im=Math.sqrt(Math.max(0,current*current-iw*iw));r.rc=watts?voltage*voltage/watts:null;r.xm=im?voltage/im:null;}else{r.zeq=voltage/current;r.req=watts/(current*current);r.xeq=Math.sqrt(Math.max(0,r.zeq*r.zeq-r.req*r.req));}}
 return r;
}
function transformerTestVisual(s){
 return '<section style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3>Trafo deney tezgâhı</h3><p>Bağımsız sanal örnek: 230/24 V, 500 VA, 50 Hz. Gerçek şebekede deneme yapmayın.</p>'+select('Deney','testMode',s.testMode,[['open','Boşta (açık devre)'],['short','Kısa devre (sanal düşük gerilim)']])+field('Deney gerilim düzeyi','testLevel',s.testLevel,0,100,5,'%')+'<svg viewBox="0 0 320 126" width="100%" role="img" aria-label="Sanal ölçüm paneli: voltmetre, ampermetre, wattmetre ve sekonder durumu"><rect x="4" y="6" width="312" height="112" rx="9" fill="#e6edf0" stroke="#8297a0"/>'+[['V','voltage',12],['A','current',112],['W','watts',212]].map(([unit,key,x])=>'<rect x="'+x+'" y="17" width="96" height="66" rx="5" fill="#283e48"/><text x="'+(x+48)+'" y="36" text-anchor="middle" fill="#c8e3dc" font-size="12">'+unit+(unit==='W'?' aktif':' RMS')+'</text><text x="'+(x+48)+'" y="64" text-anchor="middle" fill="#fff" font-size="15" data-t-test-'+key+'>—</text>').join('')+'<text x="160" y="104" text-anchor="middle" font-size="11" fill="#263f49" data-t-test-secondary></text></svg><div data-t-test-result></div><p data-t-test-explain></p><details><summary>İleri: eşdeğer devre parametreleri (primere indirgenmiş)</summary><div data-t-test-params></div><p>Boşta: R₀=V²/P, Xₘ=V/√(I²−(P/V)²). Kısa devre: Zₖ=V/I, Rₖ=P/I², Xₖ=√(Zₖ²−Rₖ²).</p><p>Lineer örnek: anma boşta demir kaybı 10 W, mıknatıslanma akımı %5; kısa devre gerilimi %8, anma akımındaki bakır kaybı 30 W. Boşta seri kayıplar ve kısa devrede mıknatıslanma ihmal edilir. Gerçek kayıplar/doğrusal olmayan doyum, sıcaklık ve ölçüm hataları modellenmez.</p></details></section>';
}
function updateTransformerTest(panel,s){
 const r=transformerTest(s),q=k=>panel.querySelector('[data-t-test-'+k+']');
 for(const k of ['voltage','current','watts'])q(k).textContent=fmt(r[k],3);
 q('secondary').textContent=r.mode==='open'?'Sekonder açık: I₂=0 A':'Sanal kısa devre: U₂=0 V';
 q('result').textContent='Görünür güç: '+fmt(r.va,3)+' VA · cosφ: '+fmt(r.pf,3)+' · Sekonder: '+fmt(r.secondaryVoltage,2)+' V, '+fmt(r.secondaryCurrent,3)+' A';
 q('explain').textContent=!r.valid?'Geçersiz deney.':r.voltage===0?'Besleme sıfır; ölçüm yok, empedans hesaplanamaz.':r.mode==='open'?'Yük bağlı değilken de nüve enerji tüketebilir.':'Sanal düşük gerilimle sargı kaybını gözlemle; %100 deney düzeyi örnekte yalnız 18,4 V.';
 q('params').textContent=['rc','xm','req','xeq','zeq'].map((k,i)=>['R₀','Xₘ','Rₖ','Xₖ','Zₖ'][i]+' = '+fmt(r[k],3)+' Ω').join(' · ');
}

// Independent LAB07 specimen; current fraction, not constant-VA load.
function transformerCharacteristic(raw={}){
 const kind=raw.characterKind??'lag',load=clamp(raw.characterLoad??60,0,100),pf=clamp(raw.characterPF??.8,.1,1);
 if(kind!=='lag'&&kind!=='lead')return {valid:false,load,pf,v2:null,efficiency:null,regulation:null};
 const z=transformerTest({testMode:'short',testLevel:100}),i=500/230*load/100,sin=(kind==='lead'?-1:1)*Math.sqrt(1-pf*pf);
 const a=i*(z.req*pf+z.xeq*sin),b=i*(z.xeq*pf-z.req*sin),vRef=Math.sqrt(Math.max(0,230*230-b*b))-a;
 const v2=vRef*24/230,pout=vRef*i*pf,copper=i*i*z.req,core=10,pin=pout+copper+core;
 return {valid:true,load,pf,kind,v2,pout,copper,core,pin,efficiency:100*pout/pin,regulation:100*(24-v2)/v2};
}
function transformerCharacteristicPlot(raw={}){
 const samples=Array.from({length:101},(_,i)=>transformerCharacteristic({...raw,characterLoad:i}));
 return {samples};
}
function transformerCharacteristicVisual(s){
 return '<section style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3>Yük ve güç katsayısı deneyi</h3><p>LAB07 sanal örneği: 230/24 V, 500 VA. Yük = anma akımının yüzdesi. Primer anma gerilimi sabit.</p>'+field('Deney yük akımı','characterLoad',s.characterLoad,0,100,1,'%')+field('Deney güç katsayısı','characterPF',s.characterPF,.1,1,.01,'cosφ')+select('Yük türü','characterKind',s.characterKind,[['lag','Endüktif (geciken)'],['lead','Kapasitif (ilerleyen)']])+'<svg viewBox="0 0 320 190" width="100%" role="img" aria-label="Yüke göre sekonder gerilim ve verim, ortak yüzde yük ekseni"><g fill="#294750" font-size="10"><text x="32" y="11">Sekonder gerilim (20–28 V)</text><text x="32" y="100">Verim (0–100%)</text><text x="32" y="187">0%</text><text x="290" y="187">100%</text></g><g stroke="#8ca1ab" fill="none"><path d="M32 18V82H300 M32 50H300 M32 107V171H300"/></g><polyline data-character-voltage stroke="#087eaf" stroke-width="2.5" fill="none"/><polyline data-character-efficiency stroke="#28795a" stroke-width="2.5" fill="none"/><line data-character-cursor x1="32" x2="32" y1="18" y2="171" stroke="#566a73" stroke-dasharray="4 3"/><circle data-character-vpoint r="4" fill="#087eaf"/><circle data-character-epoint r="4" fill="#28795a"/></svg><p data-character-result aria-live="polite"></p><p data-character-explain></p><details><summary>İleri: seri eşdeğer devre</summary><p>LAB07 kısa devre deneyinden Rₖ ve Xₖ kullanılır. Primer referanslı akım, yük gerilimine göre geciken veya ilerleyen fazördür. U₂′ = √(U₁²−[I(Xₖ cosφ−Rₖ sinφ)]²)−I(Rₖ cosφ+Xₖ sinφ). Regülasyon = 100·(U₂boşta−U₂yükte)/U₂yükte. Demir kaybı 10 W, bakır kaybı I²Rₖ. Şönt dalın seri düşüme etkisi, sıcaklık, harmonik ve doyum ihmal edilir. Sanal sabit primer örneğidir; ana trafo ayarlarından bağımsızdır.</p></details></section>';
}
function updateTransformerCharacteristic(panel,s){
 const r=transformerCharacteristic(s),p=transformerCharacteristicPlot(s),q=k=>panel.querySelector('[data-character-'+k+']'),x=l=>32+268*l/100,yv=v=>82-(v-20)*8,ye=e=>171-e*.64;
 q('voltage').setAttribute('points',p.samples.map(a=>x(a.load)+','+yv(a.v2)).join(' '));q('efficiency').setAttribute('points',p.samples.map(a=>x(a.load)+','+ye(a.efficiency)).join(' '));
 for(const key of ['x1','x2'])q('cursor').setAttribute(key,x(r.load));for(const [key,y] of [['vpoint',yv(r.v2)],['epoint',ye(r.efficiency)]]){q(key).setAttribute('cx',x(r.load));q(key).setAttribute('cy',y);}
 q('result').textContent='U₂: '+fmt(r.v2,3)+' V · Verim: '+fmt(r.efficiency,2)+' % · Regülasyon: '+fmt(r.regulation,2)+' % · Bakır kaybı: '+fmt(r.copper,2)+' W';
 q('explain').textContent=r.load===0?'Boşta çıkış gücü yok, demir kaybı var.':r.regulation<0?'İlerleyen akımda gerilim boşta değerini aşabilir; regülasyon negatiftir.':'Yük akımı sargıda gerilim düşümü ve ısı oluşturur. Aynı akımda düşük cosφ yararlı gücü azaltır.';
}
// LAB10: common LAB07/08 approximate circuit, all voltages RMS referred to primary.
// No independent R1/R2 or X1/X2 split is identifiable from the two virtual tests.
function transformerPhasors(raw={}){
 const c=transformerCharacteristic(raw);
 if(!c.valid)return {valid:false,source:null,terminal:null,current:null,resistive:null,reactive:null};
 const oc=transformerTest({testMode:'open',testLevel:100}),sc=transformerTest({testMode:'short',testLevel:100});
 const i=500/230*c.load/100,theta=(c.kind==='lead'?1:-1)*Math.acos(c.pf),current={x:i*c.pf,y:i*Math.sin(theta)},terminal={x:c.v2*230/24,y:0};
 const resistive={x:sc.req*current.x,y:sc.req*current.y},reactive={x:-sc.xeq*current.y,y:sc.xeq*current.x};
 const source={x:terminal.x+resistive.x+reactive.x,y:resistive.y+reactive.y};
 return {valid:true,rc:oc.rc,xm:oc.xm,req:sc.req,xeq:sc.xeq,current,terminal,resistive,reactive,source,currentAngle:i?theta*180/Math.PI:null,coreCurrent:230/oc.rc,magnetizingCurrent:230/oc.xm,load:c.load,kind:c.kind};
}
const phasorParts={seriesR:['Rₖ','Bakır sargıların toplam eşdeğer direnci. Akım geçince ısı oluşur: I²Rₖ.'],seriesX:['Xₖ','Her iki sargının toplam kaçak reaktansı. Bütün akı karşı sargıya ulaşmaz; gerilim fazı değişir.'],coreR:['R₀','Demir nüvedeki aktif kayıpları temsil eder. Boşta da girişten aktif güç alır.'],coreX:['Xₘ','Nüvede alan oluşturmak için gereken mıknatıslanma akımını temsil eder. İdeal reaktif dal, aktif güç tüketmez.']};
function transformerPhasorVisual(s){
 const line=(k,color,dash='')=>'<line data-phasor-'+k+' stroke="'+color+'" stroke-width="2.5" stroke-dasharray="'+dash+'" marker-end="url(#lab10-arrow-'+k+')"/>';
 const colors=[['terminal','#177da7'],['resistive','#a06a27'],['reactive','#8756a5'],['source','#28795a'],['current','#b34b4b']];
 return '<section style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3>Eşdeğer devre ve fazörler</h3><p>Bir önceki yük ve güç katsayısı ayarlarıyla birlikte değişir. Nüve ve sargıları elektriksel devre elemanları olarak düşün. Bu, bağımsız 230/24 V sanal örneğidir.</p>'+select('İncele','phasorFocus',s.phasorFocus,[['seriesR','Bakır sargılar (Rₖ)'],['seriesX','Kaçak akı (Xₖ)'],['coreR','Demir kaybı (R₀)'],['coreX','Mıknatıslanma (Xₘ)']])+
 '<svg viewBox="0 0 320 132" width="100%" role="img" aria-label="Yaklaşık eşdeğer devre: girişe paralel demir kaybı ve mıknatıslanma; yük ile seri toplam direnç ve kaçak reaktans"><g stroke="#526773" fill="none" stroke-width="1.8"><path d="M12 27H114 M12 112H302V75 M48 27V47 M48 85V112 M87 27V47 M87 85V112 M164 27H181 M226 27H302V48"/><circle cx="12" cy="27" r="2.5"/><circle cx="12" cy="112" r="2.5"/><path d="M302 48l-8 5 16 6 -16 6 8 5V75"/></g><g fill="none" stroke="#526773" stroke-width="2.5"><path data-phasor-part-coreR d="M48 47l-8 5 16 6 -16 6 16 6 -16 6 8 9"/><path data-phasor-part-coreX d="M87 47q17 5 0 10q17 5 0 10q17 5 0 10v8"/><path data-phasor-part-seriesR d="M114 27l6 -7 8 14 8 -14 8 14 8 -14 8 7h4"/><path data-phasor-part-seriesX d="M181 27q7 -17 14 0q7 -17 14 0q7 -17 14 0h3"/></g><g fill="#294750" font-size="10" text-anchor="middle"><text x="12" y="18">U₁</text><text x="33" y="67">R₀</text><text x="103" y="67">Xₘ</text><text x="139" y="16">Rₖ</text><text x="203" y="16">Xₖ</text><text x="287" y="63">Z′</text><text x="160" y="128">Primere indirgenmiş, yaklaşık devre</text></g><g fill="#526773"><circle cx="48" cy="27" r="2.5"/><circle cx="87" cy="27" r="2.5"/><circle cx="48" cy="112" r="2.5"/><circle cx="87" cy="112" r="2.5"/></g></svg><p data-phasor-focus aria-live="polite"></p><p data-phasor-values></p>'+
 '<svg viewBox="0 0 320 215" width="100%" role="img" aria-label="Gerilim fazörleri aynı volt ölçeğinde, akım yönü ayrı bağıl ölçekle çizilir"><defs>'+colors.map(([k,c])=>'<marker id="lab10-arrow-'+k+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="'+c+'"/></marker>').join('')+'</defs><g stroke="#8ca1ab" opacity=".6" fill="none"><path d="M20 48H304 M20 125H304 M20 93V157"/></g><g fill="#294750" font-size="10"><text x="20" y="12">Gerilim fazörleri (ortak V ölçeği)</text><text x="20" y="92">Akım yönü (ayrı bağıl ölçek)</text><text x="20" y="175">U₂′: mavi · IRₖ: kahverengi</text><text x="20" y="190">jIXₖ: mor · U₁: yeşil (kesikli)</text><text x="20" y="205">I′: kırmızı</text></g>'+line('terminal','#177da7')+line('resistive','#a06a27')+line('reactive','#8756a5')+line('source','#28795a','5 3')+line('current','#b34b4b')+'</svg><p data-phasor-result></p><p data-phasor-explain></p><details><summary>İleri: fazör denklemi ve model sınırı</summary><p>U₂′ yatay referanstır. I′ = I∠(±φ), U₁ = U₂′ + I′Rₖ + jI′Xₖ. Gerilimler RMS ve primere indirgenmiştir. Akım ayrı bağıl ölçekte çizilir; volt ile amper toplanmaz. Rₖ/Xₖ her iki sargının toplamıdır; R₁/R′₂ ve X₁/X′₂ ayrı ayrı belirlenemez. R₀ ve Xₘ yaklaşık olarak girişe paraleldir, şönt akımın seri düşüme etkisi ihmal edilir. Bu lineer kararlı hâl sanal örneğidir; gerçek üretici veya fiziksel test sonucu değildir.</p></details></section>';
}
function updateTransformerPhasors(panel,s){
 const p=transformerPhasors(s),q=k=>panel.querySelector('[data-phasor-'+k+']'),focus=Object.hasOwn(phasorParts,s.phasorFocus)?s.phasorFocus:'seriesR';
 for(const k of Object.keys(phasorParts)){const el=q('part-'+k);el.setAttribute('stroke',k===focus?'#087eaf':'#526773');el.setAttribute('stroke-width',k===focus?4:2.5);}
 q('focus').textContent=phasorParts[focus].join(': ');
 const keys=['terminal','resistive','reactive','source','current'];
 if(!p.valid){for(const k of keys)q(k).setAttribute('visibility','hidden');q('values').textContent='—';q('result').textContent='—';q('explain').textContent='Geçersiz yük türü; fazör hesaplanamaz.';return;}
 const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),zero={x:0,y:0},endR=add(p.terminal,p.resistive);
 const draw=(k,a,b,x,y,scale)=>{const el=q(k);for(const [key,value] of [['x1',x+a.x*scale],['y1',y-a.y*scale],['x2',x+b.x*scale],['y2',y-b.y*scale]])el.setAttribute(key,value);el.setAttribute('visibility',Math.hypot(b.x-a.x,b.y-a.y)>1e-10?'visible':'hidden');};
 draw('terminal',zero,p.terminal,20,48,1.05);draw('resistive',p.terminal,endR,20,48,1.05);draw('reactive',endR,p.source,20,48,1.05);draw('source',zero,p.source,20,48,1.05);draw('current',zero,p.current,20,125,30/(500/230));
 q('values').textContent='Rₖ: '+fmt(p.req,3)+' Ω · Xₖ: '+fmt(p.xeq,3)+' Ω · R₀: '+fmt(p.rc,1)+' Ω · Xₘ: '+fmt(p.xm,1)+' Ω';
 const mag=v=>Math.hypot(v.x,v.y);
 q('result').textContent='|U₂′|: '+fmt(mag(p.terminal),2)+' V · |IRₖ|: '+fmt(mag(p.resistive),2)+' V · |jIXₖ|: '+fmt(mag(p.reactive),2)+' V · |U₁|: '+fmt(mag(p.source),2)+' V · I′: '+fmt(mag(p.current),3)+' A · ∠I′: '+fmt(p.currentAngle,2)+'°';
 q('explain').textContent=p.load===0?'Boşta seri akım ve gerilim düşümleri sıfır; nüve ve mıknatıslanma akımları sürer.':p.currentAngle>0?'İlerleyen akım: kaçak reaktans düşümü gerilimi yükseltebilir.':p.currentAngle<0?'Geciken akım: kaçak reaktans düşümü gerilimi azaltabilir.':'Birim güç katsayısı: akım ve yük gerilimi aynı fazdadır.';
}

// VISUAL07: detail views of the same independent LAB07/10 specimen. No new circuit solver.
function transformerPhasorExperiment(){
 const button=(k,v,t)=>'<button type="button" data-ph-exp-'+k+'="'+v+'" data-ph-exp-'+k+'-'+v+' aria-pressed="false">'+t+'</button>';
 const arrow=(k,c)=>'<line data-ph-exp-'+k+' stroke="'+c+'" stroke-width="2.8" marker-end="url(#labv7-arrow-'+k+')"/>';
 const defs=parts=>'<defs>'+parts.map(([k,c])=>'<marker id="labv7-arrow-'+k+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="'+c+'"/></marker>').join('')+'</defs>';
 const drops=[['r','#a06a27'],['x','#8756a5'],['sum','#28795a']],exc=[['ic','#a06a27'],['im','#177da7'],['i0','#28795a']];
 const rows=[['lag','Geciken'],['unity','Birim'],['lead','İlerleyen']];
 return '<section style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3>Fazörleri yakından incele</h3><p>Bağımsız LAB07/10 örneği: 230/24 V, 500 VA. Buradaki yük, anma akımının yüzdesidir; üstteki genel trafo modelinin VA yükü değildir.</p><div class="lab-preset-row">'+button('load','zero','Boşta')+button('load','rated','Anma akımı')+button('select','lag','Geciken')+button('select','unity','cosφ = 1')+button('select','lead','İlerleyen')+'</div><p data-ph-exp-status aria-live="polite"></p><svg data-ph-exp-zoom viewBox="0 0 320 224" width="100%" role="img" aria-label="Büyütülmüş seri gerilim düşümleri, primere indirgenmiş volt ölçeği">'+defs(drops)+'<g fill="#294750" font-size="10"><text x="12" y="14">Seri düşüm — büyütülmüş V ölçeği</text><text x="12" y="30" data-ph-exp-zoom-scale></text><text x="12" y="193">Kahverengi: IRₖ · Mor: jIXₖ · Yeşil: toplam</text><text x="12" y="210">U₂′ ucu burada orijin olarak alınır.</text></g><g stroke="#a4b4bb" stroke-dasharray="3 3"><path d="M18 105H302 M160 42V176"/></g><circle cx="160" cy="105" r="3" fill="#526773"/>'+drops.map(([k,c])=>arrow(k,c)).join('')+'</svg><p>Toplam seri düşüm büyüklüğü: <b data-ph-exp-drop-magnitude></b>. Bu büyüklük |U₁| − |U₂′| ile aynı değildir; gerilim farkı fazör toplamıyla belirlenir.</p><svg data-ph-exp-excitation viewBox="0 0 320 185" width="100%" role="img" aria-label="Boşta uyarma akımı üçgeni, giriş gerilimi referanslı amper ölçeği">'+defs(exc)+'<g fill="#294750" font-size="10"><text x="12" y="14">Şönt kolu: boşta uyarma akımı</text><text x="12" y="30" data-ph-exp-exc-scale></text><text x="12" y="151">I demir: kahverengi · I mıknatıslanma: mavi</text><text x="12" y="166">I₀: yeşil · U₁ yönü yatay referanstır.</text></g><path d="M36 48H304 M36 48V140" stroke="#a4b4bb" stroke-dasharray="3 3" fill="none"/>'+exc.map(([k,c])=>arrow(k,c)).join('')+'</svg><p>Demir akımı: <b data-ph-exp-ic-value></b> · Mıknatıslanma: <b data-ph-exp-im-value></b> · Bileşke I₀: <b data-ph-exp-i0-value></b></p><p>Şönt kol giriş gerilimine göre çizilir. Seri akımın referansı U₂′ olduğu için bu iki çizimin okları doğrudan toplanmaz.</p><div data-ph-exp-comparison style="overflow-x:auto"><table style="width:100%;font-size:11px;text-align:right"><caption data-ph-exp-caption></caption><thead><tr><th scope="col">Yük türü</th><th scope="col">U₂ (V)</th><th scope="col">Reg. (%)</th><th scope="col">Cu (W)</th></tr></thead><tbody>'+rows.map(([k,t])=>'<tr><th scope="row">'+t+'</th>'+['v2','reg','copper'].map(m=>'<td data-ph-exp-'+k+'-'+m+'>—</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>Negatif regülasyon: yüklü sekonder gerilimi boşta 24 V değerinin üzerine çıkabilir. Bu, güç üretildiği anlamına gelmez.</p><p><b>Tahmin:</b> Sekonder açıkken girişte uyarma akımı kalabilir mi?</p>'+button('quiz','yes','Evet')+button('quiz','no','Hayır')+'<p data-ph-exp-answer aria-live="polite"></p><small>Lineer, sabit 230 V girişli sanal örnek; şönt akımın seri düşüme etkisi, doyum ve sıcaklık ihmal edilir. Fiziksel ölçüm değildir.</small></section>';
}
function updateTransformerPhasorExperiment(panel,s){
 const p=transformerPhasors(s),q=k=>panel.querySelector('[data-ph-exp-'+k+']'),keys=['r','x','sum','ic','im','i0'],mkeys=['drop-magnitude','ic-value','im-value','i0-value',...['lag','unity','lead'].flatMap(k=>['v2','reg','copper'].map(m=>k+'-'+m))];
 const write=(k,v,unit='',digits=3)=>{const e=q(k);e.setAttribute('data-value',Number.isFinite(v)?String(v):'');e.textContent=fmt(v,digits)+unit;};
 const draw=(k,a,b,x,y,scale)=>{const e=q(k);for(const [n,v] of [['x1',x+a.x*scale],['y1',y-a.y*scale],['x2',x+b.x*scale],['y2',y-b.y*scale]])e.setAttribute(n,v);const visible=Math.hypot(b.x-a.x,b.y-a.y)>1e-10;e.setAttribute('visibility',visible?'visible':'hidden');e.setAttribute('marker-end',visible?'url(#labv7-arrow-'+k+')':'none');};
 const controls=panel.querySelectorAll('[data-ph-exp-load],[data-ph-exp-select],[data-ph-exp-quiz]');for(const b of controls)b.disabled=!p.valid;
 const signature=[s.characterLoad,s.characterKind,s.characterPF].join('|');if(q('comparison').getAttribute('data-signature')!==signature){q('comparison').setAttribute('data-signature',signature);q('answer').textContent='';panel.querySelectorAll('[data-ph-exp-quiz]').forEach(b=>b.setAttribute('aria-pressed','false'));}
 if(!p.valid){for(const k of keys){q(k).setAttribute('visibility','hidden');q(k).setAttribute('marker-end','none');}for(const k of mkeys)write(k,null);for(const k of ['zoom','excitation'])q(k).setAttribute(k==='zoom'?'data-px-per-v':'data-px-per-a','');q('zoom-scale').textContent='—';q('exc-scale').textContent='—';q('caption').textContent='—';q('status').textContent='Geçersiz yük türü; deney hesaplanamaz.';return;}
 const zero={x:0,y:0},r=p.resistive,x=p.reactive,sum={x:r.x+x.x,y:r.y+x.y};
 // Fixed rated-impedance scale, shared by all three voltage arrows and all load states.
 const scale=62/Math.max(1e-9,(500/230)*Math.hypot(p.req,p.xeq));q('zoom').setAttribute('data-px-per-v',scale);q('zoom-scale').textContent='1 V = '+fmt(scale,2)+' çizim birimi';draw('r',zero,r,160,105,scale);draw('x',r,sum,160,105,scale);draw('sum',zero,sum,160,105,scale);write('drop-magnitude',Math.hypot(sum.x,sum.y),' V');
 const ic={x:p.coreCurrent,y:0},i0={x:p.coreCurrent,y:-p.magnetizingCurrent},ascale=80/Math.max(p.coreCurrent,p.magnetizingCurrent,1e-9);q('excitation').setAttribute('data-px-per-a',ascale);q('exc-scale').textContent='A ölçeği · 1 A = '+fmt(ascale,1)+' çizim birimi';draw('ic',zero,ic,36,48,ascale);draw('im',ic,i0,36,48,ascale);draw('i0',zero,i0,36,48,ascale);write('ic-value',p.coreCurrent,' A');write('im-value',p.magnetizingCurrent,' A');write('i0-value',Math.hypot(i0.x,i0.y),' A');
 const currentPF=clamp(s.characterPF,.1,1),cmp=q('comparison');if(currentPF<1)cmp.setAttribute('data-compare-pf',currentPF);const pf=Number(cmp.getAttribute('data-compare-pf'))||.8;q('caption').textContent='Aynı akım: %'+fmt(p.load,1)+' · Geciken/ilerleyen cosφ = '+fmt(pf,2)+' · Birim = 1';
 for(const [k,kind,f] of [['lag','lag',pf],['unity','lag',1],['lead','lead',pf]]){const c=transformerCharacteristic({...s,characterKind:kind,characterPF:f});write(k+'-v2',c.v2);write(k+'-reg',c.regulation);write(k+'-copper',c.copper);}
 q('status').textContent=p.load===0?'Boşta: seri düşümler yok, şönt uyarma akımı var.':p.currentAngle>0?'İlerleyen akım: jIXₖ yatay bileşeni negatif olabilir.':p.currentAngle<0?'Geciken akım: jIXₖ yatay bileşeni pozitiftir.':'Birim güç katsayısı: seri akım ve yük gerilimi aynı fazda.';
 for(const k of ['zero','rated'])q('load-'+k).setAttribute('aria-pressed',String(p.load===(k==='zero'?0:100)));for(const k of ['lag','unity','lead'])q('select-'+k).setAttribute('aria-pressed',String(k==='unity'?currentPF===1:currentPF<1&&p.kind===k));
}
function transformerPhasorExperimentAction(panel,target){
 const load=target.closest?.('[data-ph-exp-load]'),kind=target.closest?.('[data-ph-exp-select]'),quiz=target.closest?.('[data-ph-exp-quiz]');if(!load&&!kind&&!quiz)return false;if(active!=='transformer'||!transformerPhasors(state.transformer).valid)return true;
 if(load){const v=load.dataset.phExpLoad;if(v==='zero'||v==='rated'){set(panel,'characterLoad',v==='zero'?0:100);updateT(panel);}return true;}
 if(kind){const v=kind.dataset.phExpSelect;if(['lag','lead','unity'].includes(v)){const pf=Number(panel.querySelector('[data-ph-exp-comparison]').getAttribute('data-compare-pf'))||.8;set(panel,'characterKind',v==='unity'?'lag':v);set(panel,'characterPF',v==='unity'?1:pf);updateT(panel);}return true;}
 panel.querySelectorAll('[data-ph-exp-quiz]').forEach(b=>b.setAttribute('aria-pressed',String(b===quiz)));panel.querySelector('[data-ph-exp-answer]').textContent=quiz.dataset.phExpQuiz==='yes'?'Doğru! R₀ demir kaybı akımını, Xₘ mıknatıslanma akımını taşır. Seri yük akımı sıfırdır.':'Tekrar düşün: sekonder açık olsa da enerjili nüvede mıknatıslanma ve demir kaybı vardır.';return true;
}

function transformerPowerBalance(r){
 const inputW=r.pinW,outputW=r.poutW,coreW=r.coreLoss,copperW=r.copperLoss;
 const pct=v=>inputW?100*v/inputW:0;
 return {inputW,outputW,coreW,copperW,outputPct:pct(outputW),corePct:pct(coreW),copperPct:pct(copperW)};
}
function transformerPowerVisual(){
 return '<section style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3 style="margin:0 0 6px">Güç nereye gidiyor?</h3><b data-power-input></b><div role="img" data-power-chart style="display:flex;height:16px;overflow:hidden;border-radius:6px;background:#e1e7ea;margin:7px 0"><span data-power-output-bar style="background:#277b5b;width:0%"></span><span data-power-core-bar style="background:#a26524;width:0%"></span><span data-power-copper-bar style="background:#a54d4d;width:0%"></span></div><div data-power-output></div><div data-power-core></div><div data-power-copper></div><p data-power-explanation style="margin:6px 0"></p><details><summary>İleri: güç ve akım hesabı</summary><p>Giriş aktif gücü = çıkış aktif gücü + demir kaybı + bakır kaybı. Bakır kaybı, bağıl sekonder RMS akımının karesiyle artar. VA görünür güç, W aktif güçtür. Endüktif yükte primer reaktif akımı yük ve mıknatıslanma bileşenlerinden oluşur.</p><p>Basitleştirilmiş kararlı hâl: girilen demir kaybı enerjiliyken sabittir; anma verimi cosφ=1, %100 yük için kalibrasyondur. Gerilim regülasyonu verilen yaklaşık modeldir. Primer boşta bakır kaybı, doğrusal olmayan doyum ve gerçek V/f kayıp modeli dahil değildir. Sıfıra yakın gerilimde sabit VA varsayımı fiziksel çalışma tahmini değildir.</p></details></section>';
}
function updateTransformerPower(panel,r){
 const p=transformerPowerBalance(r),write=(key,value)=>{panel.querySelector('[data-power-'+key+']').textContent=value};
 write('input','Giriş: '+fmt(p.inputW,2)+' W');
 for(const [key,label,watts,percent] of [['output','Yararlı çıkış',p.outputW,p.outputPct],['core','Demir kaybı',p.coreW,p.corePct],['copper','Bakır kaybı',p.copperW,p.copperPct]]){
  write(key,label+': '+fmt(watts,2)+' W ('+fmt(percent,1)+' %)');panel.querySelector('[data-power-'+key+'-bar]').style.width=percent+'%';
 }
 panel.querySelector('[data-power-chart]').setAttribute('aria-label','Giriş '+fmt(p.inputW,2)+' W; çıkış '+fmt(p.outputW,2)+' W; demir kaybı '+fmt(p.coreW,2)+' W; bakır kaybı '+fmt(p.copperW,2)+' W');
 write('explanation',r.vin===0?'Besleme yok: güç aktarımı ve kayıplar sıfır.':r.loadPct===0?'Sekonder boşta, akım yok. Primer enerjili olduğu için demir kaybı oluşabilir.':'Yük akımı arttığında sargılar daha çok ısınır. Akım iki katına çıkarsa bakır kaybı dört katına çıkar.');
}
// VISUAL06: live absolute-W comparison, tied only to the existing main transformer model.
const LOSS_EXP_LOADS=[0,50,100,150];
const LOSS_EXP_ROWS=[['current','Seçili yük'],...LOSS_EXP_LOADS.map(v=>[String(v),'%'+v+' yük'])];
const LOSS_EXP_PARTS=[['output','Yararlı güç','#26785b'],['core','Demir kaybı','#b17a28'],['copper','Bakır kaybı','#b34f45']];
function transformerLossExperiment(){
 const buttons=LOSS_EXP_LOADS.map(v=>`<button type="button" data-loss-exp-load-${v} data-loss-exp-load="${v}" aria-pressed="false">%${v}</button>`).join('');
 const rows=LOSS_EXP_ROWS.map(([k,label],i)=>{const y=16+i*42;return `<g font-size="10" fill="#24434d"><text x="12" y="${y}" data-loss-exp-${k}-label>${label}</text><rect x="12" y="${y+5}" width="208" height="15" rx="2" fill="#e0e9ed"/>${LOSS_EXP_PARTS.map(([part,_,color])=>`<rect data-loss-exp-${k}-${part} x="12" y="${y+5}" height="15" fill="${color}"/>`).join('')}<text data-loss-exp-${k}-total x="226" y="${y+17}" font-size="10"/></g>`;}).join('');
 const legend=LOSS_EXP_PARTS.map(([_,label,color],i)=>`<rect x="${12+i*104}" y="245" width="10" height="10" fill="${color}"/><text x="${26+i*104}" y="254" font-size="9" fill="#24434d">${label}</text>`).join('');
 const metrics=[['i1','Primer RMS','A'],['i2','Sekonder RMS','A'],['drop','Gerilim düşümü','V'],['eta','Verim','%']].map(([k,label,unit],i)=>`<g><rect x="${8+i%2*154}" y="${8+Math.floor(i/2)*56}" width="146" height="48" rx="6" fill="#edf3f6" stroke="#c9dce3"/><text x="${16+i%2*154}" y="${23+Math.floor(i/2)*56}" font-size="10" fill="#315260">${label}</text><text data-loss-exp-live-${k} x="${16+i%2*154}" y="${43+Math.floor(i/2)*56}" font-size="15" font-weight="bold" fill="#183e51"/></g>`).join('');
 return `<section data-loss-exp-section style="border:1px solid #bdd5df;border-radius:10px;padding:10px;min-width:0;font-size:12px"><h3>Yük, akım ve güç kayıpları</h3><p>Aynı trafonun yükünü değiştir. Yeşil bölüm işe yarayan aktif güç, sarı demir kaybı, kırmızı bakır kaybıdır. Çubuğun tamamı giriş aktif gücüdür; her satır aynı Watt ölçeğini kullanır.</p><div style="display:flex;flex-wrap:wrap;gap:6px" role="group" aria-label="Yük seçimi">${buttons}</div><svg data-loss-exp-chart viewBox="0 0 340 270" width="100%" role="img" aria-label="Seçili yük ve dört yük durumunun aktif güç bütçesi, ortak Watt ölçeği">${rows}<text data-loss-exp-scale x="12" y="232" font-size="10" fill="#24434d"/>${legend}</svg><svg data-loss-exp-meters viewBox="0 0 320 120" width="100%" role="img" aria-label="Primer ve sekonder RMS akımları, gerilim düşümü ve verim">${metrics}</svg><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:11px;text-align:right" aria-label="Aynı trafonun yük karşılaştırması"><thead><tr><th scope="col" style="text-align:left">Yük</th><th scope="col">I₂ (A)</th><th scope="col">U₂ (V)</th><th scope="col">Pcu (W)</th><th scope="col">η (%)</th></tr></thead><tbody>${LOSS_EXP_ROWS.map(([k,label])=>`<tr><th scope="row" style="text-align:left">${label}</th>${['i2','v2','copper','eta'].map(m=>`<td data-loss-exp-table-${k}-${m} style="padding:4px;border-bottom:1px solid #dce6e9"></td>`).join('')}</tr>`).join('')}</tbody></table></div><h4>Bakır kaybı: akımın karesi</h4><svg data-loss-exp-curve viewBox="0 0 320 172" width="100%" role="img" aria-label="Gerçek bağıl sekonder RMS akımına göre bakır kaybı eğrisi"><g fill="none" stroke="#9aafb9"><path d="M35 18V134H294"/><path d="M35 76H294 M35 18H294" stroke-dasharray="3 4"/></g><g font-size="10" fill="#24434d"><text x="166" y="11" text-anchor="middle">Pcu (W)</text><text x="27" y="147">0</text><text data-loss-exp-curve-ymax x="39" y="14"/><text data-loss-exp-curve-xmax x="294" y="147" text-anchor="end"/><text x="166" y="165" text-anchor="middle">I₂ / I₂, anma yükü</text></g><polyline data-loss-exp-curve-line stroke="#b34f45" stroke-width="2.4" fill="none"/><line data-loss-exp-curve-rated x1="35" x2="35" y1="18" y2="134" stroke="#456d7b" stroke-dasharray="4 3"/><circle data-loss-exp-curve-point r="5" fill="#b34f45" stroke="#fff" stroke-width="1.5"/></svg><p data-loss-exp-square></p><h4>Güç katsayısı deneyi</h4><p>Aynı görünür yükte güç katsayısını değiştir: akım ve bakır kaybı aynı kalabilir, yararlı aktif güç azalır.</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-loss-exp-pf-100 data-loss-exp-pf="1" aria-pressed="false">cosφ = 1</button><button type="button" data-loss-exp-pf-80 data-loss-exp-pf="0.8" aria-pressed="false">cosφ = 0,8</button></div><p data-loss-exp-pf-note></p><p data-loss-exp-status role="status"></p><p><b>Tahmin:</b> Aynı eşdeğer dirençte gerçek RMS akım tam iki katına çıkarsa bakır kaybı ne olur?</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-loss-exp-quiz="two" data-loss-exp-quiz-two aria-pressed="false">İki kat</button><button type="button" data-loss-exp-quiz="four" data-loss-exp-quiz-four aria-pressed="false">Dört kat</button></div><p data-loss-exp-answer aria-live="polite"></p><small>Yük yüzdesi VA oranıdır, doğrudan akım oranı değildir. Sabit enerjili demir kaybı, yaklaşık regülasyon ve doğrusal eşdeğer kayıp bütçesi kullanılır. Sıcaklık, gerçek V/f kayıp eğrisi, doğrusal olmayan doyum ve koruma açması modellenmez. Bu matematiksel karşılaştırma gerçek çalışma veya güvenli aşırı yük garantisi değildir.</small></section>`;
}
function updateTransformerLossExperiment(panel,r,s){
 const q=k=>panel.querySelector('[data-loss-exp-'+k+']'),rows=[r,...LOSS_EXP_LOADS.map(loadPct=>calcTransformer({...s,loadPct}))],scale=Math.max(1,...rows.map(a=>a.pinW));
 q('chart').setAttribute('data-scale-w',scale);q('scale').textContent='Ortak aktif güç ölçeği: 0–'+fmt(scale,2)+' W';q('current-label').textContent='Seçili yük: %'+fmt(r.loadPct,1);
 for(const [i,[key]] of LOSS_EXP_ROWS.entries()){
  const a=rows[i];let x=12;
  for(const [part,v] of [['output',a.poutW],['core',a.coreLoss],['copper',a.copperLoss]]){const el=q(key+'-'+part),width=208*v/scale;el.setAttribute('data-w',v);el.setAttribute('x',x);el.setAttribute('width',width);x+=width;}
  q(key+'-total').textContent=fmt(a.pinW,1)+' W';q(key+'-total').setAttribute('data-w',a.pinW);
  for(const [m,v] of [['i2',a.i2],['v2',a.v2],['copper',a.copperLoss],['eta',a.actualEfficiency]]){const el=q('table-'+key+'-'+m);el.textContent=fmt(v,2);el.setAttribute('data-value',v??'');}
 }
 for(const [key,v,unit] of [['i1',r.i1,' A'],['i2',r.i2,' A'],['drop',r.v2Ideal-r.v2,' V'],['eta',r.actualEfficiency,' %']]){const el=q('live-'+key);el.setAttribute('data-value',v??'');el.textContent=Number.isFinite(v)?fmt(v,3)+unit:'—';}
 const rated=rows[3],valid=!!r.vin&&!r.lossBudgetConflict&&rated.i2>0&&rated.copperLoss>0;
 const curve=q('curve'),point=q('curve-point'),ratedLine=q('curve-rated');
 if(valid){
  const rel=r.i2/rated.i2,xMax=Math.max(1,...rows.map(a=>a.i2/rated.i2)),yMax=Math.max(1,rated.copperLoss*xMax*xMax),x=v=>35+259*v/xMax,y=v=>134-116*v/yMax;
  curve.setAttribute('data-x-max',xMax);curve.setAttribute('data-y-max',yMax);q('curve-ymax').textContent=fmt(yMax,2)+' W';q('curve-xmax').textContent=fmt(xMax,3)+' ×';
  q('curve-line').setAttribute('points',Array.from({length:61},(_,i)=>{const t=xMax*i/60;return x(t)+','+y(rated.copperLoss*t*t)}).join(' '));ratedLine.setAttribute('x1',x(1));ratedLine.setAttribute('x2',x(1));ratedLine.setAttribute('visibility','visible');point.setAttribute('visibility','visible');point.setAttribute('cx',x(rel));point.setAttribute('cy',y(r.copperLoss));point.setAttribute('data-i-rel',rel);point.setAttribute('data-w',r.copperLoss);
  q('square').textContent='I²R: I₂ / I₂, anma = '+fmt(rel,4)+'; karesi = '+fmt(rel*rel,4)+'. '+fmt(rated.copperLoss,3)+' W × '+fmt(rel*rel,4)+' = '+fmt(r.copperLoss,3)+' W. %50 VA yükü tam %50 akım demek değildir.';
 }else{
  curve.setAttribute('data-x-max','');curve.setAttribute('data-y-max','');q('curve-ymax').textContent='—';q('curve-xmax').textContent='—';q('curve-line').setAttribute('points','');ratedLine.setAttribute('visibility','hidden');point.setAttribute('visibility','hidden');point.setAttribute('data-i-rel','');point.setAttribute('data-w','');q('square').textContent='I²R oran eğrisi gösterilemiyor: besleme veya pozitif, tutarlı bakır kaybı referansı gerekli.';
 }
 q('pf-note').textContent='Çıkış görünür gücü '+fmt(r.soutVA,2)+' VA; aktif güç '+fmt(r.poutW,2)+' W (cosφ = '+fmt(r.pf,2)+'). Aynı VA ve U₂ için I₂ değişmez.';
 const warnings=[];if(!r.vin)warnings.push('Besleme yok: giriş, çıkış ve kayıplar sıfır; verim tanımsız.');else{if(r.loadPct===0)warnings.push('Boşta: sekonder akımı sıfır; enerjili nüve kaybı ve mıknatıslanma akımı bulunabilir.');if(r.overload)warnings.push('Aşırı yük: %100 aşıldı; sonuç yalnız matematiksel eğitim hesabıdır.');if(r.lossBudgetConflict)warnings.push('Kayıp bütçesi uyumsuz: demir kaybı anma kayıp bütçesini aşıyor; bakır kaybı sıfıra sınırlandı.');if(r.saturation)warnings.push('Doyum riski: seçilen Bmax aşıldı; gösterilen kayıplar yalnız doğrusal matematiksel sonuçtur.');if(r.actualEfficiency===null)warnings.push('Giriş aktif gücü sıfır; verim tanımsız.');}
 q('status').textContent=warnings.join(' ')||'Kararlı hâl eğitim modeli; seçili yükte aktif güç dengesi hesaplandı.';
 for(const v of LOSS_EXP_LOADS){const b=q('load-'+v);b.disabled=!r.vin;b.setAttribute('aria-pressed',String(r.loadPct===v));}
 for(const [k,v] of [['100',1],['80',.8]]){const b=q('pf-'+k);b.disabled=!r.vin;b.setAttribute('aria-pressed',String(r.pf===v));}
 const question=[r.vin,r.freq,r.n1,r.n2,r.ratedVA,r.loadPct,r.pf,r.ratedCoreLoss,r.ratedCopperLoss,r.v2Ideal,r.v2,r.coreAreaCm2,r.bMax,r.magI,r.lossBudgetConflict].join('|');
 if(q('chart').getAttribute('data-question-key')!==question){q('chart').setAttribute('data-question-key',question);q('answer').textContent='';panel.querySelectorAll('[data-loss-exp-quiz]').forEach(b=>b.setAttribute('aria-pressed','false'));}
 for(const k of ['two','four'])q('quiz-'+k).disabled=!valid;
}
function transformerLossExperimentAction(panel,target){
 const load=target.closest?.('[data-loss-exp-load]'),pf=target.closest?.('[data-loss-exp-pf]'),quiz=target.closest?.('[data-loss-exp-quiz]');if(!load&&!pf&&!quiz)return false;if(active!=='transformer')return true;
 const s=state.transformer,r=s.last;if(!r?.vin)return true;
 if(load){const v=Number(load.dataset.lossExpLoad);if(LOSS_EXP_LOADS.includes(v)){set(panel,'loadPct',v);updateT(panel);}return true;}
 if(pf){const v=Number(pf.dataset.lossExpPf);if(v===1||v===.8){set(panel,'pf',v);updateT(panel);}return true;}
 if(!r.lossBudgetConflict&&r.ratedCopperLoss>0){panel.querySelectorAll('[data-loss-exp-quiz]').forEach(b=>b.setAttribute('aria-pressed',String(b===quiz)));panel.querySelector('[data-loss-exp-answer]').textContent=quiz.dataset.lossExpQuiz==='four'?'Doğru! (2I)²R = 4I²R. Yükün VA yüzdesi değil, gerçek akım oranı önemlidir.':'Tekrar düşün: akımın karesi alınır. 2² = 4; aynı dirençte kayıp dört katına çıkar.';}return true;
}
// Sinusoidal educational steady-state model; like-polarity voltage reference.
function transformerFrame(r,phase){
 const t=num(phase),wave=Math.sin(t),fluxWave=-Math.cos(t),flux=r.vin>0?r.phiMax*fluxWave:0;
 return {v1:r.vin?Math.SQRT2*r.vin*wave:0,v2:r.v2?Math.SQRT2*r.v2*wave:0,flux,direction:Math.abs(flux)<1e-12?0:Math.sign(flux),strength:r.vin>0?Math.abs(fluxWave):0};
}
function transformerPhaseAdvance(r,dt){return r.vin>0?clamp(dt,0,100)*.0025*r.freq/50:0;}
function transformerPlot(r){
 const voltagePeak=Math.SQRT2*Math.max(r.vin,r.v2),fluxPeak=r.phiMax;
 const points=(f,scale)=>Array.from({length:81},(_,i)=>{const t=2*Math.PI*i/80;return (24+i*3.4).toFixed(2)+','+(50-(scale?36*f(transformerFrame(r,t))/scale:0)).toFixed(3)}).join(' ');
 return {voltagePeak,fluxPeak,primary:points(f=>f.v1,voltagePeak),secondary:points(f=>f.v2,voltagePeak),flux:points(f=>f.flux,fluxPeak)};
}
function transformerVisual(){
 const arrows=(reverse)=>[[[108,34],[160,34],[212,34]],[[253,84],[253,132]],[[212,188],[160,188],[108,188]],[[67,132],[67,84]]].map((edge,i)=>edge.map(([x,y])=>'<path d="M-7 -5L0 0 -7 5" transform="translate('+x+' '+y+') rotate('+((i*90+(reverse?180:0))%360)+')" fill="none" stroke="#00799e" stroke-width="3" stroke-linecap="round"/>').join('')).join('');
 return '<div style="background:#f1f6f7;border-radius:12px;padding:8px;min-width:0"><svg data-transformer-cutaway viewBox="0 0 320 226" width="100%" role="img" aria-label="Kapalı demir nüve, ayrı primer ve sekonder sargılar; oklar manyetik akı yönünü gösterir">'+
 '<rect x="48" y="16" width="224" height="190" rx="16" fill="#85959e" stroke="#465660" stroke-width="2"/><rect x="86" y="53" width="148" height="116" rx="4" fill="#f1f6f7" stroke="#465660" stroke-width="2"/>'+[4,8,12].map(k=>'<rect x="'+(48+k)+'" y="'+(16+k)+'" width="'+(224-k*2)+'" height="'+(190-k*2)+'" rx="12" fill="none" stroke="#adbac0" stroke-width="1"/>').join('')+'<g data-t-winding-primary></g><g data-t-winding-secondary></g>'+
 '<path d="M38 56H15V38 M38 152H15V176 M282 56H305V38 M282 152H305V176" fill="none" stroke="#92501e" stroke-width="2"/><rect x="67" y="34" width="186" height="154" rx="8" fill="none" stroke="#00799e" stroke-width="2" stroke-dasharray="5 4" data-flux-track/><g data-flux-positive>'+arrows(false)+'</g><g data-flux-negative>'+arrows(true)+'</g><text x="160" y="105" text-anchor="middle" fill="#24434d" font-size="12" font-weight="bold">Kapalı demir nüve</text><text x="160" y="120" text-anchor="middle" fill="#24434d" font-size="10">Ortak manyetik akı Φ</text><text x="67" y="220" text-anchor="middle" fill="#77421d" font-size="11">Primer N₁</text><text x="253" y="220" text-anchor="middle" fill="#77421d" font-size="11">Sekonder N₂</text></svg><div style="display:flex;justify-content:space-between;gap:8px;font-size:12px"><b data-t-n1></b><b data-t-n2></b></div><p style="font-size:12px;margin:6px 0" data-flux-description></p><small>Sargı şeritleri sarım oranına göre temsili (2–12 şerit); gerçek tur sayısı etiketlerde. Renkler iki ayrı sargıyı ayırır.</small></div>';
}
// Schematic band density encodes ordering, not literal turns or calibrated geometry.
function transformerWindingBands(r){
 const max=Math.max(r.n1,r.n2),band=n=>Math.max(2,Math.round(12*n/max));
 let a=band(r.n1),b=band(r.n2);if(a===b&&r.n1!==r.n2){if(r.n1>r.n2)b=Math.max(2,a-1);else a=Math.max(2,b-1);}return [a,b];
}
function transformerConversionVisual(){
 return `<section style="border:1px solid #bdd5df;border-radius:10px;padding:10px;min-width:0;font-size:12px"><h3>Sarım oranı ve gerilim dönüşümü</h3><p>Primeri değiştirmeden sekonder sarımı değiştir. Üç çubuk aynı V RMS ölçeğindedir. Yarıya indirme yalnız sonuç tam sayı ve izinli aralıktaysa etkinleşir.</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-transformer-ratio-double>N₂ × 2</button><button type="button" data-transformer-ratio-half>N₂ ÷ 2</button></div><svg data-transformer-ratio-chart viewBox="0 0 320 155" width="100%" role="img" aria-label="Primer, ideal sekonder ve yüklü sekonder gerilimleri ortak RMS ölçeğinde"><g fill="#294750" font-size="10"><text x="12" y="15">Primer</text><text x="12" y="59">Sekonder ideal</text><text x="12" y="103">Sekonder yüklü</text></g><g fill="#d9e5e9"><rect x="12" y="21" width="230" height="17" rx="3"/><rect x="12" y="65" width="230" height="17" rx="3"/><rect x="12" y="109" width="230" height="17" rx="3"/></g><rect data-transformer-ratio-primary x="12" y="21" height="17" rx="3" fill="#a05b24"/><rect data-transformer-ratio-ideal x="12" y="65" height="17" rx="3" fill="#227c9a"/><rect data-transformer-ratio-loaded x="12" y="109" height="17" rx="3" fill="#28795a"/><g font-size="10" fill="#23434e"><text data-transformer-ratio-primary-label x="246" y="33"/><text data-transformer-ratio-ideal-label x="246" y="77"/><text data-transformer-ratio-loaded-label x="246" y="121"/><text data-transformer-ratio-scale x="12" y="145"/></g></svg><p data-transformer-ratio-formula></p><p data-transformer-ratio-status role="status"></p><p><b>Tahmin:</b> N₂ iki katına çıkarsa ideal sekonder gerilimi ne olur? (U₁, f ve N₁ sabit.)</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-transformer-ratio-quiz="same" data-transformer-ratio-quiz-same aria-pressed="false">Aynı kalır</button><button type="button" data-transformer-ratio-quiz="double" data-transformer-ratio-quiz-double aria-pressed="false">İki katına çıkar</button></div><p data-transformer-ratio-answer aria-live="polite"></p></section>`;
}
// Comparison of sinusoidal peak B, not a B-H or hysteresis model. All alternatives use calcTransformer.
const DENSITY_CASES=[['current','Mevcut koşul'],['frequency','Frekans yarı, U₁ sabit'],['area','Nüve kesiti iki kat'],['vf','U₁ ve frekans yarı']];
function transformerDensityCases(s,r){
 const exact=(v,min,max,step)=>Number.isFinite(v)&&v>=min&&v<=max&&Math.abs(v/step-Math.round(v/step))<1e-9;
 const baseOK=r.vin>0&&exact(r.vin,0,1000,1)&&exact(r.freq,10,400,1)&&exact(r.coreAreaCm2,1,500,.5)&&exact(r.n1,10,10000,1);
 const halfF=baseOK&&exact(r.freq/2,10,400,1),doubleA=baseOK&&exact(r.coreAreaCm2*2,1,500,.5),halfV=baseOK&&exact(r.vin/2,1,1000,1);
 const changes={current:{},frequency:halfF?{freq:r.freq/2}:null,area:doubleA?{coreAreaCm2:r.coreAreaCm2*2}:null,vf:halfF&&halfV?{freq:r.freq/2,vin:r.vin/2}:null};
 return DENSITY_CASES.map(([key,label])=>({key,label,changes:changes[key],result:key==='current'?r:changes[key]?calcTransformer({...s,...changes[key]}):null}));
}
function transformerDensityVisual(){
 return `<section style="border:1px solid #bdd5df;border-radius:10px;padding:10px;min-width:0;font-size:12px"><h3>Frekans, nüve kesiti ve doyum riski</h3><p>Önce örnek koşulu seç. Aynı trafoda üç değişikliği karşılaştır: frekans azalırsa akı artar; nüve büyürse aynı akı daha geniş kesite yayılır. Gerilim ve frekansı birlikte azaltınca U₁/f sabit kalır.</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-density-example>Örnek koşul (230 V, 50 Hz)</button><button type="button" data-density-apply-frequency>f ÷ 2</button><button type="button" data-density-apply-area>A × 2</button><button type="button" data-density-apply-vf>U₁ ve f ÷ 2</button></div><p data-density-formula></p><svg data-density-chart viewBox="0 0 320 272" width="100%" role="img" aria-label="Dört koşulun tepe akı yoğunluğu ortak Tesla ölçeğinde ve Bmax sınırı">${DENSITY_CASES.map(([key,label],i)=>{const y=16+53*i;return `<g font-size="10" fill="#24434d"><text x="12" y="${y}">${label}</text><rect x="12" y="${y+7}" width="220" height="18" rx="3" fill="#dce6e9"/><rect data-density-${key} x="12" y="${y+7}" height="18" rx="3"/><text data-density-${key}-label x="240" y="${y+20}"/></g>`;}).join('')}<line data-density-limit y1="23" y2="200" stroke="#8b422c" stroke-width="1.8" stroke-dasharray="3 3"/><g fill="#24434d" font-size="10"><text data-density-scale x="12" y="229"/><text data-density-limit-label x="12" y="245"/><text x="12" y="261">Kırmızı: seçilen sınır aşıldı</text></g></svg><svg data-density-core viewBox="0 0 320 106" width="100%" role="img" aria-label="Aynı akının mevcut ve iki kat büyütülmüş nüve kesitine dağılımı"><rect x="15" y="9" width="290" height="89" rx="8" fill="#eef3f5"/><g fill="#8b9aa1" stroke="#465660"><rect data-density-area-now/><rect data-density-area-next/></g><g fill="#24434d" font-size="10"><text data-density-area-now-label x="80" y="89" text-anchor="middle"/><text data-density-area-next-label x="240" y="89" text-anchor="middle"/><text x="160" y="13" text-anchor="middle">Temsili kesit, ölçekli alan oranı</text></g></svg><p data-density-instant></p><p data-density-status role="status"></p><p><b>Tahmin:</b> U₁, N₁ ve A sabitken frekans tam yarıya inerse doğrusal modelde tepe B ne olur?</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-density-quiz="same" data-density-quiz-same aria-pressed="false">Aynı kalır</button><button type="button" data-density-quiz="double" data-density-quiz-double aria-pressed="false">İki katına çıkar</button></div><p data-density-answer aria-live="polite"></p><small>Bmax kullanıcı tarafından seçilen eğitim eşiğidir. Doğrusal B hesabı gerçek B-H eğrisini, histerezisi, doyum akımını veya ısınmayı modellemez; sınır ötesindeki sayılar yalnız matematiksel uzatmadır. Kesit şeması üretici geometrisi değildir.</small></section>`;
}
function updateTransformerDensity(panel,r,s){
 const q=k=>panel.querySelector('[data-density-'+k+']'),cases=transformerDensityCases(s,r),scale=Math.max(r.bMax,...cases.map(c=>c.result?.fluxDensity||0));
 q('chart').setAttribute('data-scale-t',scale);q('limit').setAttribute('x1',12+220*r.bMax/scale);q('limit').setAttribute('x2',12+220*r.bMax/scale);
 q('scale').textContent='Ortak ölçek: 0–'+fmt(scale,3)+' T';q('limit-label').textContent='Kesikli çizgi: Bmax = '+fmt(r.bMax,3)+' T';
 for(const c of cases){const a=c.result,el=q(c.key);el.setAttribute('width',a?220*a.fluxDensity/scale:0);el.setAttribute('data-b-t',a?a.fluxDensity:'');el.setAttribute('data-risk',String(!!a?.saturation));el.setAttribute('fill',a?.saturation?'#b54e38':'#237d99');q(c.key+'-label').textContent=a?fmt(a.fluxDensity,3)+' T':'—';if(c.key!=='current')q('apply-'+c.key).disabled=!c.changes;}
 const areaCase=cases.find(c=>c.key==='area').result;for(const [key,cx,area,visible] of [['now',80,r.coreAreaCm2,true],['next',240,areaCase?.coreAreaCm2||0,!!areaCase]]){const size=visible?56*Math.sqrt(area/(areaCase?.coreAreaCm2||r.coreAreaCm2)):0,el=q('area-'+key);el.setAttribute('x',cx-size/2);el.setAttribute('y',46-size/2);el.setAttribute('width',size);el.setAttribute('height',size);q('area-'+key+'-label').textContent=visible?fmt(area,2)+' cm²':'Aralık dışı';}
 const fMin=r.freq*r.fluxDensity/r.bMax,aMin=r.phiMax/r.bMax*1e4,vMax=4.44*r.freq*r.n1*r.coreAreaCm2*1e-4*r.bMax;
 q('formula').textContent='Btepe = U₁ / (4,44 × f × N₁ × A) = '+fmt(r.fluxDensity,3)+' T · U₁/f = '+fmt(r.vin/r.freq,3)+' V/Hz.';
 q('status').textContent=!r.vin?'Besleme yok: B = 0 T; enerjili karşılaştırma yok.':(r.saturation?'Doyum riski: doğrusal hesap seçilen sınırı aşıyor; gerçek çalışma noktası doğrulanmadı.':r.fluxDensity===r.bMax?'Seçilen Bmax sınırında; emniyet payı yok.':'Seçilen eğitim sınırının altında; gerçek güvenli çalışma garantisi değildir.')+' B/Bmax = '+fmt(100*r.fluxDensity/r.bMax,1)+' %. Sınır eşitliği için (diğerleri sabit): f ≥ '+fmt(fMin,2)+' Hz; A ≥ '+fmt(aMin,2)+' cm²; U₁ ≤ '+fmt(vMax,2)+' V.';
 const key=[r.vin,r.freq,r.n1,r.coreAreaCm2,r.bMax].join('|');if(q('chart').getAttribute('data-question-key')!==key){q('chart').setAttribute('data-question-key',key);q('answer').textContent='';panel.querySelectorAll('[data-density-quiz]').forEach(b=>b.setAttribute('aria-pressed','false'));}
 for(const k of ['same','double'])q('quiz-'+k).disabled=!r.vin;
}
function transformerDensityAction(panel,target){
 const example=target.closest?.('[data-density-example]'),quiz=target.closest?.('[data-density-quiz]'),key=['frequency','area','vf'].find(k=>target.closest?.('[data-density-apply-'+k+']'));if(!example&&!quiz&&!key)return false;if(active!=='transformer')return true;
 const s=state.transformer,r=s.last;if(!r)return true;
 if(example){for(const [k,v] of Object.entries({mode:'custom',vin:230,freq:50,n1:500,coreAreaCm2:20,bMax:1.5}))set(panel,k,v);updateT(panel);return true;}
 if(key){const changes=transformerDensityCases(s,r).find(c=>c.key===key)?.changes;if(changes){for(const [k,v] of Object.entries(changes))set(panel,k,v);updateT(panel);}return true;}
 if(quiz&&r.vin){panel.querySelectorAll('[data-density-quiz]').forEach(b=>b.setAttribute('aria-pressed',String(b===quiz)));panel.querySelector('[data-density-answer]').textContent=quiz.dataset.densityQuiz==='double'?'Doğru! Btepe frekansla ters orantılıdır; doyum sınırı aşılırsa bu yalnız doğrusal matematiksel sonuçtur.':'Tekrar düşün: f paydadadır. Diğer büyüklükler sabitken f yarıya inerse B iki katına çıkar.';}return true;
}
function transformerPhaseVisual(){
 return `<section style="border:1px solid #bdd5df;border-radius:10px;padding:10px;min-width:0;font-size:12px"><h3>Akı ve gerilim: bir periyodu adımla</h3><p>Çeyrek periyot adımı canlı animasyonu durdurur. Gerilim en büyükken akı sıfırdan geçer; akı tepedeyken gerilim sıfırdır.</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-transformer-phase-reset>0° başlangıç</button><button type="button" data-transformer-phase-step>+90° / T÷4</button></div><svg data-transformer-phase-chart viewBox="0 0 320 130" width="100%" role="img" aria-label="Akı ve gerilim faz farkı, ayrı normalize edilmiş ölçekler"><g font-size="10" fill="#294750"><text x="8" y="12">Gerilim (±tepe)</text><text x="8" y="72">Akı (±tepe)</text></g><g stroke="#9ab0b7"><path d="M20 35H300 M20 95H300"/></g><rect data-transformer-phase-voltage-bar x="160" y="25" height="20" rx="3" fill="#a05b24"/><rect data-transformer-phase-flux-bar x="160" y="85" height="20" rx="3" fill="#087eaf"/><g fill="#24434d" font-size="10"><text data-transformer-phase-voltage-text x="8" y="59"/><text data-transformer-phase-flux-text x="8" y="119"/></g></svg><p data-transformer-phase-readout></p><small>Akı ve gerilim çubukları kendi tepe değerlerine göre ölçeklenir. Bu fiziksel zaman ölçeğinde bir animasyon değildir.</small></section>`;
}
function updateTransformerConversion(panel,r){
 const q=k=>panel.querySelector('[data-transformer-ratio-'+k+']'),max=Math.max(r.vin,r.v2Ideal,r.v2),bands=transformerWindingBands(r);
 for(const [i,k,x,fill,stroke] of [[0,'primary',38,'#d89748','#92501e'],[1,'secondary',224,'#d8a75f','#725025']]){const g=panel.querySelector('[data-t-winding-'+k+']'),n=bands[i],pitch=108/n;g.setAttribute('data-bands',n);g.innerHTML=Array.from({length:n},(_,j)=>`<rect x="${x}" y="${(52+j*pitch).toFixed(2)}" width="58" height="${(pitch*.73).toFixed(2)}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`).join('');}
 for(const [k,v] of [['primary',r.vin],['ideal',r.v2Ideal],['loaded',r.v2]]){q(k).setAttribute('width',max?230*v/max:0);q(k+'-label').textContent=fmt(v,1)+' V';}
 q('chart').setAttribute('data-linear-valid',String(r.vin>0&&!r.saturation));q('scale').textContent='Ortak ölçek: 0–'+fmt(max,1)+' V RMS';q('formula').textContent='N₂/N₁ = '+fmt(r.ratio,3)+'; ideal U₂ = U₁ × N₂/N₁ = '+fmt(r.v2Ideal,2)+' V. Yükte düşüm: '+fmt(r.v2Ideal-r.v2,2)+' V.';
 q('status').textContent=!r.vin?'Besleme yok: gerilim dönüşümü yok.':r.saturation?'Doyum uyarısı: doğrusal eğitim modeli; değerler gerçek doyumdaki gerilimi veya akımı doğrulamaz.':r.overload?'Aşırı yük: yalnız doğrusal eğitim modeli.':'Aynı kapalı nüve akısı iki ayrı sargıyı bağlar; sarım sayısı ideal gerilim oranını belirler.';
 q('double').disabled=!Number.isInteger(r.n2)||r.n2*2>10000;q('half').disabled=!Number.isInteger(r.n2/2)||r.n2/2<10;
 const valid=r.vin>0&&!r.saturation;for(const k of ['same','double']){q('quiz-'+k).disabled=!valid;if(!valid)q('quiz-'+k).setAttribute('aria-pressed','false');}if(!valid)q('answer').textContent='';
 panel.querySelector('[data-transformer-phase-step]').disabled=!r.vin;
}
function updateTransformerPhaseVisual(panel,r,f,phase){
 const q=k=>panel.querySelector('[data-transformer-phase-'+k+']'),chart=q('chart');
 chart.setAttribute('data-flux-mwb',f.flux*1000);chart.setAttribute('data-primary-v',f.v1);chart.setAttribute('data-secondary-v',f.v2);
 for(const [k,v,max] of [['voltage',f.v1,Math.SQRT2*r.vin],['flux',f.flux,r.phiMax]]){const w=max?140*v/max:0;q(k+'-bar').setAttribute('x',160+Math.min(0,w));q(k+'-bar').setAttribute('width',Math.abs(w));}
 q('voltage-text').textContent='u₁ = '+fmt(f.v1,1)+' V';q('flux-text').textContent='Φ = '+fmt(f.flux*1000,3)+' mWb';const deg=((phase%(2*Math.PI)+2*Math.PI)%(2*Math.PI))*180/Math.PI;
 q('readout').textContent='Faz: '+fmt(deg,1)+'° · T/4 = '+fmt(250/r.freq,3)+' ms (model zamanı) · '+(!r.vin?'Besleme yok.':Math.abs(f.flux)<1e-12?'Akı sıfırdan geçiyor.':Math.abs(f.v1)<1e-9?'Gerilim sıfır, akı tepede.':'Akı ve gerilim değişiyor.');
}
function transformerLearningAction(panel,target){
 const step=target.closest?.('[data-transformer-phase-step]'),reset=target.closest?.('[data-transformer-phase-reset]'),dbl=target.closest?.('[data-transformer-ratio-double]'),half=target.closest?.('[data-transformer-ratio-half]'),quiz=target.closest?.('[data-transformer-ratio-quiz]');if(!step&&!reset&&!dbl&&!half&&!quiz)return false;if(active!=='transformer')return true;
 const s=state.transformer,r=s.last;if(!r)return true;
 if(step||reset){if(step&&!r.vin)return true;s.running=false;stopAnimation();s.phase=reset?0:(s.phase+Math.PI/2)%(Math.PI*2);updateT(panel);return true;}
 if(dbl||half){const n=r.n2*(dbl?2:.5);if(!Number.isInteger(r.n2)||!Number.isInteger(n)||n<10||n>10000)return true;set(panel,'mode','custom');set(panel,'n2',n);updateT(panel);return true;}
 if(quiz&&r.vin&&!r.saturation){panel.querySelectorAll('[data-transformer-ratio-quiz]').forEach(b=>b.setAttribute('aria-pressed',String(b===quiz)));panel.querySelector('[data-transformer-ratio-answer]').textContent=quiz.dataset.transformerRatioQuiz==='double'?'Doğru! U₂ideal = U₁ × N₂/N₁, N₂ iki katına çıkınca ideal gerilim iki katına çıkar.':'Tekrar düşün: N₁ ve U₁ sabitken ideal gerilim N₂ ile doğru orantılıdır.';}return true;
}
function transformerGraphs(){
 const graph=(type,label)=>'<svg viewBox="0 0 320 100" width="100%" role="img" aria-label="'+label+'"><path d="M24 10V90H296 M24 50H296" stroke="#9baeb7" fill="none"/><text x="24" y="98" font-size="8" fill="#40545d">0</text><text x="296" y="98" font-size="8" text-anchor="end" fill="#40545d">1 periyot</text>'+(type==='v'?'<polyline data-wave-v1 fill="none" stroke="#1c668f" stroke-width="2.4"/><polyline data-wave-v2 fill="none" stroke="#9a5122" stroke-width="2" stroke-dasharray="5 3"/>':'<polyline data-wave-flux fill="none" stroke="#00799e" stroke-width="2.4"/>')+'<line data-wave-cursor x1="24" x2="24" y1="10" y2="90" stroke="#394651" stroke-dasharray="3 2"/></svg>';
 return '<div style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:8px;font-size:12px"><b>Bir periyotta ne değişir?</b><div style="color:#1c668f">━━ Primer gerilim</div><div style="color:#9a5122">┅┅ Sekonder gerilim (aynı V ölçeği)</div><small data-voltage-scale></small>'+graph('v','Primer ve sekonder anlık gerilim, ortak ölçek')+'<div style="color:#00799e">━━ Nüve akısı (ayrı mWb ölçeği)</div><small data-flux-scale></small>'+graph('f','Manyetik akı zaman grafiği')+'<p style="margin:4px 0">Gerilim ve akı 90° faz farklıdır. Aynı polarite referansıyla iki gerilim aynı fazdadır. Yavaşlatılmış temsili gösterim.</p></div>';
}
function updateTransformerFrame(panel,r,phase){
 const f=transformerFrame(r,phase),positive=panel.querySelector('[data-flux-positive]'),negative=panel.querySelector('[data-flux-negative]');
 positive.setAttribute('opacity',f.direction>0?f.strength:0);negative.setAttribute('opacity',f.direction<0?f.strength:0);
 panel.querySelector('[data-flux-track]').setAttribute('opacity',f.strength*.8+.12);
 panel.querySelector('[data-live-v1]').textContent=fmt(f.v1,0)+' V';panel.querySelector('[data-live-v2]').textContent=fmt(f.v2,0)+' V';
 panel.querySelector('[data-flux-description]').textContent=r.vin===0?'Besleme yok: akı ve gerilim sıfır.':(state.transformer.running?'Canlı: ':'Duraklatılmış örnek: ')+(f.direction===0?'Akı sıfırdan geçiyor.':f.direction>0?'Akı saat yönünde.':'Akı saat yönünün tersinde.')+' Φ = '+fmt(f.flux*1000,3)+' mWb.';
 updateTransformerPhaseVisual(panel,r,f,phase);
 const b=f.flux/(r.coreAreaCm2*1e-4),instant=panel.querySelector('[data-density-instant]');instant.setAttribute('data-b-t',b);instant.textContent='Anlık işaretli B(t) = '+fmt(b,3)+' T · Tepe B = '+fmt(r.fluxDensity,3)+' T (doğrusal model).';
 const x=24+272*((phase%(Math.PI*2)+Math.PI*2)%(Math.PI*2))/(Math.PI*2);panel.querySelectorAll('[data-wave-cursor]').forEach(el=>{el.setAttribute('x1',x);el.setAttribute('x2',x)});
}
function calcMotor(raw={}){
 const x={...M0,...raw},type=x.type||'induction',ratedKW=clamp(x.ratedKW,.01,1e4),loadPct=clamp(x.loadPct,0,150),load=loadPct/100,eta=clamp(x.efficiency,1,100)/100;
 const voltage=clamp(x.voltage,0,1e4),ratedVoltage=clamp(x.ratedVoltage,1,1e4),direction=x.direction==='ccw'?'ccw':'cw',poutKW=voltage>0?ratedKW*load:0,pinKW=poutKW/eta;
 if(type==='dc'){const fieldPct=clamp(x.fieldPct,20,150),ratedSpeed=clamp(x.ratedSpeed,10,1e5),speed=Math.max(0,ratedSpeed*(voltage/ratedVoltage)*(100/fieldPct)*(1-.06*load)),current=voltage?pinKW*1000/voltage:0,torque=speed?9550*poutKW/speed:0;return {type,direction,ratedKW,loadPct,poutKW,pinKW,voltage,ratedVoltage,fieldPct,ratedSpeed,speed,current,torque,status:voltage===0?'unpowered':loadPct>100?'overload':fieldPct<70?'field-weakening':'normal'};}
 const freq=clamp(x.freq,1,400),poles=Math.max(2,Math.round(clamp(x.poles,2,24)/2)*2),pf=clamp(x.pf,.05,1),connection=x.connection==='delta'?'delta':'star',ns=120*freq/poles;
 const phaseVoltage=connection==='star'?voltage/Math.sqrt(3):voltage,nominalPhase=connection==='star'?ratedVoltage/Math.sqrt(3):ratedVoltage,vf=phaseVoltage/freq,vfRel=vf/(nominalPhase/50);
 const overload=loadPct>100,overFlux=voltage>0&&vfRel>1.12,underFlux=voltage>0&&vfRel<.72;
 if(type==='induction'){
  // Linear near-synchronous approximation: constant requested SHAFT torque, not constant power.
  // Nominal slip is at 50 Hz, rated flux and rated load; approximate friction contributes 18% of slip.
  const ratedSlipPct=clamp(x.slipPct,0,20),ratedNs=120*50/poles,ratedSpeed=ratedNs*(1-ratedSlipPct/100),ratedTorque=9550*ratedKW/ratedSpeed;
  const deltaRPM=voltage>0&&vfRel>0?(ratedNs*ratedSlipPct/100)*(.18+.82*load)/(vfRel*vfRel):null;
  const slip=deltaRPM===null?null:deltaRPM/ns;
  // These bounds delimit the illustrative model, not a measured pull-out or starting torque.
  const operatingPointValid=voltage>0&&!overFlux&&!underFlux&&ratedSlipPct>0&&slip!==null&&slip<=.15;
  const speed=voltage===0?0:operatingPointValid?ns-deltaRPM:null,torque=voltage===0?0:operatingPointValid?ratedTorque*load:null;
  const output=voltage===0?0:operatingPointValid?torque*speed/9550:null,input=output===null?null:output/eta;
  const current=voltage===0?0:input===null?null:input*1000/(Math.sqrt(3)*voltage*pf);
  return {type,direction,ratedKW,loadPct,poutKW:output,pinKW:input,voltage,ratedVoltage,freq,poles,pf,connection,synchronousSpeed:ns,speed,slipPct:operatingPointValid?slip*100:null,current,torque,phaseVoltage,vf,vfRel,ratedSlipPct,ratedTorque,efficiency:eta*100,operatingPointValid,overload,overFlux,underFlux,status:voltage===0?'unpowered':!operatingPointValid?'outside-model':overload?'overload':'normal'};
 }
 const speed=voltage>0?ns:0,current=voltage?pinKW*1000/(Math.sqrt(3)*voltage*pf):0,torque=speed?9550*poutKW/speed:0;
 return {type,direction,ratedKW,loadPct,poutKW,pinKW,voltage,ratedVoltage,freq,poles,pf,connection,synchronousSpeed:ns,speed,slipPct:voltage>0?0:null,current,torque,phaseVoltage,vf,vfRel,overload,overFlux,underFlux,status:voltage===0?'unpowered':overload?'overload':overFlux?'over-flux':underFlux?'under-flux':'normal'};
}
// Separate illustrative power-flow experiment: use the existing shaft operating point,
// but do not pretend the fixed main-model efficiency supplies measured individual losses.
function motorPowerFlow(raw={}){
 const r=calcMotor(raw);if(r.type!=='induction')return null;
 const keys=['input','statorCopper','core','airGap','rotorCopper','converted','mechanicalLoss','shaft','totalLoss'];
 if(r.voltage===0)return {valid:true,powered:false,slip:null,efficiency:null,...Object.fromEntries(keys.map(k=>[k,0]))};
 if(!r.operatingPointValid)return {valid:false,powered:true,slip:null,efficiency:null,...Object.fromEntries(keys.map(k=>[k,null]))};
 const slip=r.slipPct/100,shaft=r.poutKW*1000,base=r.ratedKW*1000,load=r.loadPct/100;
 // Explicit illustrative loss assumptions, not a fitted manufacturer equivalent circuit.
 const statorCopper=base*.04*(.2+.8*load*load),core=base*.03,mechanicalLoss=base*.02*r.speed/(120*50/r.poles);
 const converted=shaft+mechanicalLoss,airGap=converted/(1-slip),rotorCopper=slip*airGap,input=airGap+statorCopper+core;
 return {valid:true,powered:true,slip,shaft,statorCopper,core,mechanicalLoss,converted,airGap,rotorCopper,input,totalLoss:statorCopper+core+rotorCopper+mechanicalLoss,efficiency:input>0?100*shaft/input:null};
}
function motorPowerVisual(){
 const stages=[['input','Elektriksel giriş'],['airGap','Hava aralığı'],['converted','İç mekanik güç'],['shaft','Mil çıkışı']];
 const losses=[['statorCopper','Stator bakır'],['core','Demir'],['rotorCopper','Rotor bakır'],['mechanicalLoss','Sürtünme/havalandırma']];
 return '<section data-motor-power-visual style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3 style="margin:0 0 6px">Motorun enerjisi nereye gider?</h3><p>Seçili yük ve hız için bağımsız örnek kayıp modeli; ana verim ayarı bu deneyi değiştirmez.</p><svg viewBox="0 0 320 210" width="100%" role="img" aria-label="Asenkron motor güç akışı ve kayıplar"><g stroke="#78909c" fill="none" stroke-width="1.5"><path d="M70 44V65 M70 94V115 M70 144V165"/><path d="M134 30H152V22H168 M152 30V52H168 M134 80H168 M134 130H168"/></g>'+stages.map(([k,n],i)=>'<g><rect x="4" y="'+(12+i*50)+'" width="130" height="33" rx="5" fill="#dbe9ed" stroke="#819aa6"/><text x="10" y="'+(24+i*50)+'" font-size="10" fill="#23444e">'+n+'</text><text data-motor-power-'+k+' x="10" y="'+(39+i*50)+'" font-size="12" font-weight="bold" fill="#23444e">—</text></g>').join('')+losses.map(([k,n],i)=>'<g><text x="171" y="'+([15,43,75,125][i])+'" font-size="9" fill="#805120">'+n+'</text><text data-motor-power-'+k+' x="171" y="'+([28,56,88,138][i])+'" font-size="11" font-weight="bold" fill="#805120">—</text></g>').join('')+'</svg><div data-motor-power-bars style="display:flex;height:12px;overflow:hidden;border-radius:5px;background:#e4ecef" aria-hidden="true">'+['shaft','statorCopper','core','rotorCopper','mechanicalLoss'].map((k,i)=>'<span data-motor-power-bar="'+k+'" style="width:0%;background:'+['#28876a','#b87d38','#ac6750','#be5252','#8870a2'][i]+'"></span>').join('')+'</div><p data-motor-power-summary aria-live="polite"></p><details><summary>İleri: güç dengesi ve varsayımlar</summary><p>Kayma s=(nₛ−n)/nₛ. P_rotor,Cu=s·P_ag; P_conv=(1−s)·P_ag. P_ag=(P_mil+P_mek.kayıp)/(1−s). Stator kaybı örnek olarak anma mil gücünün %4’ü × (0,2+0,8·yük²); demir kaybı %3 sabit; mekanik kayıp %2 × n/nₛ,50Hz. P_giriş=P_ag+P_stator,Cu+P_demir. Bu katsayılar varsayımdır, gerçek akım/sıcaklık/doyum ve ölçülen verim değildir. Kalkış, rejenerasyon ve geçici rejim kapsam dışıdır.</p></details></section>';
}
function updateMotorPower(panel,raw){
 const section=panel.querySelector('[data-motor-power-visual]'),p=motorPowerFlow(raw);section.hidden=p===null;if(!p)return;
 for(const k of ['input','statorCopper','core','airGap','rotorCopper','converted','mechanicalLoss','shaft'])section.querySelector('[data-motor-power-'+k+']').textContent=Number.isFinite(p[k])?fmt(p[k],1)+' W':'—';
 for(const k of ['shaft','statorCopper','core','rotorCopper','mechanicalLoss'])section.querySelector('[data-motor-power-bar="'+k+'"]').style.width=(p.valid&&p.input>0?100*p[k]/p.input:0)+'%';
 section.querySelector('[data-motor-power-summary]').textContent=!p.valid?'Bu çalışma noktası model dışında; kayıp tahmini yapılmadı.':!p.powered?'Besleme yok: tüm güçler sıfır, verim tanımsız.':'Kayma: %'+fmt(p.slip*100,2)+' · Toplam kayıp: '+fmt(p.totalLoss,1)+' W · Örnek verim: %'+fmt(p.efficiency,1)+(p.shaft===0?' · Boşta da enerji tüketilir.':' · Kayma arttıkça hava aralığı gücünün daha büyük bölümü rotor ısısına dönüşür.');
}
// Curves use the same calculation as the live readout; invalid regions have no line.
function motorLoadPlot(r){
 if(r.type!=='induction')return null;
 const samples=Array.from({length:31},(_,i)=>{const loadPct=i*5,p=calcMotor({...r,slipPct:r.ratedSlipPct,loadPct});return {loadPct,speed:p.operatingPointValid?p.speed:null,torque:p.operatingPointValid?p.torque:null};});
 const path=(key,scale,base)=>{let pen=false;return samples.map(p=>{if(p[key]===null){pen=false;return '';}const d=(pen?'L':'M')+(28+p.loadPct*1.76).toFixed(2)+' '+(base-52*p[key]/scale).toFixed(2);pen=true;return d;}).join(' ')};
 return {samples,speedPath:path('speed',r.synchronousSpeed,74),torquePath:path('torque',r.ratedTorque*1.5,156)};
}
function motorLoadVisual(){
 return '<section data-motor-load-visual style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3 style="margin:0 0 6px">Yük artarsa ne olur?</h3><svg viewBox="0 0 320 184" width="100%" role="img" data-motor-load-chart aria-label="Yüke göre hız ve tork grafikleri"><g stroke="#8b9ca4" stroke-width="1" fill="none"><path d="M28 18V74H292 M28 100V156H292"/><path d="M28 22H292 M28 104H292" stroke-dasharray="3 3"/></g><g fill="currentColor" font-size="10"><text x="28" y="12">Mil hızı (dev/dk)</text><text x="28" y="94">Mil torku (N·m)</text><text x="28" y="173">0</text><text x="116" y="173">50</text><text x="204" y="173">100</text><text x="272" y="173">150 %</text></g><path data-load-speed-path fill="none" stroke="#087eaf" stroke-width="2.5"/><path data-load-torque-path fill="none" stroke="#b8791d" stroke-width="2.5"/><line data-load-cursor y1="18" y2="156" stroke="#52656c" stroke-dasharray="3 3"/><circle data-load-speed-dot r="4" fill="#087eaf"/><circle data-load-torque-dot r="4" fill="#b8791d"/></svg><div data-load-speed-scale></div><div data-load-torque-scale></div><p data-load-explanation></p><details><summary>İleri: model ve sınırları</summary><p>Yük, 50 Hz anma mil torkunun yüzdesidir. Yaklaşık hız farkı, yük ve bağıl akının karesiyle ilişkilidir: Δn ∝ (0,18 + 0,82·yük)/akı². P = T·n/9550 (kW). V/f bağıl akı göstergesidir; stator gerilim düşümü, mıknatıslanma akımı, doyum, kalkış ve devrilme torku modellenmez. %15 kayma ve %72–112 V/f sınırları yalnız bu eğitim yaklaşımının çizim alanıdır; motorun fiziksel sınırları değildir. Boşta akım ve kayıp bu modelde gösterilmez.</p></details></section>';
}
function updateMotorLoad(panel,r){
 const section=panel.querySelector('[data-motor-load-visual]'),p=motorLoadPlot(r);section.hidden=!p;if(!p)return;
 const q=k=>panel.querySelector('[data-load-'+k+']');q('speed-path').setAttribute('d',p.speedPath);q('torque-path').setAttribute('d',p.torquePath);
 const x=28+r.loadPct*1.76;q('cursor').setAttribute('x1',x);q('cursor').setAttribute('x2',x);
 for(const [key,value,scale,base] of [['speed',r.speed,r.synchronousSpeed,74],['torque',r.torque,r.ratedTorque*1.5,156]]){const dot=q(key+'-dot');dot.style.display=r.operatingPointValid?'':'none';if(r.operatingPointValid){dot.setAttribute('cx',x);dot.setAttribute('cy',base-52*value/scale);}}
 q('speed-scale').textContent='Hız ölçeği: 0–'+fmt(r.synchronousSpeed,0)+' dev/dk';q('torque-scale').textContent='Tork ölçeği: 0–'+fmt(r.ratedTorque*1.5,2)+' N·m';
 q('explanation').textContent=r.voltage===0?'Besleme yok; çalışma eğrisi çizilmez.':!r.operatingPointValid?'Bu ayarlarda kararlı çalışma noktası tahmin edilmez. Bu, motorun durduğunun kanıtı değildir.':'Yük %'+fmt(r.loadPct,0)+': mil '+fmt(r.speed,1)+' dev/dk, tork '+fmt(r.torque,2)+' N·m. Yük arttıkça rotor alandan daha fazla geri kalır.';
 panel.querySelector('[data-motor-load-chart]').setAttribute('aria-label',q('explanation').textContent+' '+q('speed-scale').textContent+'; '+q('torque-scale').textContent);
}
// VISUAL03: compare the SAME near-synchronous operating point, without adding a motor model.
function motorLoadExperiment(){
 const buttons=[0,50,100,150].map(n=>'<button type="button" data-load-lab-preset-'+n+' data-load-lab-preset="'+n+'" aria-pressed="false">%'+n+'</button>').join('');
 return '<section data-load-lab-section style="min-width:0;border:1px solid #cbdbe0;border-radius:10px;padding:10px;font-size:13px;line-height:1.5"><h3 style="margin:0 0 6px">Deney · Yük, kayma ve mil torku</h3><p>Frekans ve kutup sayısını sabit tut. Yükü değiştir; dönen alanın hızı ile milin hızını karşılaştır.</p><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><b>Yük seç:</b>'+buttons+'</div><svg xmlns="http://www.w3.org/2000/svg" data-load-lab-chart viewBox="0 0 320 278" width="100%" role="img" aria-label="Alan ve mil hız karşılaştırması" style="display:block;margin:10px 0;border-radius:8px;background:#edf4f6"><rect width="320" height="278" rx="8" fill="#edf4f6"/><g font-family="sans-serif" fill="#173e53"><text x="18" y="21" font-size="11" font-weight="bold">Dönen alan hızı</text><text data-load-lab-field-value x="302" y="21" font-size="11" text-anchor="end">—</text><rect x="18" y="27" width="264" height="12" rx="3" fill="#d5e2e8"/><rect data-load-lab-field-bar x="18" y="27" width="0" height="12" rx="3" fill="#227caa"/><text x="18" y="58" font-size="11" font-weight="bold">Mil hızı</text><text data-load-lab-shaft-value x="302" y="58" font-size="11" text-anchor="end">—</text><rect x="18" y="64" width="264" height="12" rx="3" fill="#d5e2e8"/><rect data-load-lab-shaft-bar x="18" y="64" width="0" height="12" rx="3" fill="#aa7126"/><text x="18" y="93" font-size="9">Aynı hız ölçeği: 0 - nₛ</text><text x="302" y="93" font-size="10" font-weight="bold" text-anchor="end" data-load-lab-gap>—</text><text x="18" y="115" font-size="11" font-weight="bold">Mil torku</text><text data-load-lab-torque-value x="302" y="115" font-size="11" text-anchor="end">—</text><rect x="18" y="121" width="264" height="12" rx="3" fill="#d5e2e8"/><rect data-load-lab-torque-bar x="18" y="121" width="0" height="12" rx="3" fill="#258368"/><path d="M194 118V137" stroke="#354d5b" stroke-width="1.5"/><text x="18" y="150" font-size="9">0</text><text x="194" y="150" font-size="9" text-anchor="middle">Anma torku</text><text x="282" y="150" font-size="9" text-anchor="end">%150</text><path d="M18 159H302" stroke="#bfced4"/><text x="18" y="176" font-size="10" font-weight="bold">Bir mekanik alan turu (360°)</text><circle cx="66" cy="224" r="35" fill="#fff" stroke="#819aa6" stroke-width="1.5"/><path data-load-lab-lag-arc visibility="hidden" fill="none" stroke="#be6c27" stroke-width="6" stroke-linecap="round"/><line data-load-lab-field-end x1="66" y1="224" x2="66" y2="189" stroke="#227caa" stroke-width="3" visibility="hidden"/><line data-load-lab-shaft-end x1="66" y1="224" x2="66" y2="190" stroke="#aa7126" stroke-width="2" stroke-dasharray="3 2" visibility="hidden"/><circle cx="66" cy="224" r="3" fill="#405e6c"/><text x="66" y="273" font-size="9" text-anchor="middle">Tur sonu · temsili</text><text x="118" y="196" font-size="10" fill="#227caa" data-load-lab-field-degrees>Alan: —</text><text x="118" y="213" font-size="11" data-load-lab-shaft-degrees>Mil: —</text><text x="118" y="232" font-size="13" font-weight="bold" fill="#914b16" data-load-lab-lag-degrees>Geri kalma: —</text><text x="118" y="251" font-size="11" data-load-lab-slip>Kayma: —</text></g></svg><p data-load-lab-status aria-live="polite"></p><button type="button" data-load-lab-turn>Bir mekanik alan turu ilerlet</button><p style="font-size:11px;margin:4px 0 10px">Adım, mevcut kesit ve faz grafiğini aynı kararlı hız oranıyla ilerletir; simülasyonu duraklatır. Turdaki açı farkı gerçek rotor kutbu konumu veya tork açısı değildir. Kalkış ve yük geçiş dinamiği modellenmez.</p><div style="border-top:1px solid #cbdbe0;padding-top:8px"><b>Tahmin:</b> Besleme, frekans ve kutuplar sabitken geçerli çalışma bölgesinde yük artarsa mil hızı ne olur?<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"><button type="button" data-load-lab-quiz-faster data-load-lab-quiz="faster" aria-pressed="false">Artar</button><button type="button" data-load-lab-quiz-slower data-load-lab-quiz="slower" aria-pressed="false">Azalır</button><button type="button" data-load-lab-quiz-same data-load-lab-quiz="same" aria-pressed="false">Değişmez</button></div><p data-load-lab-answer aria-live="polite">Önce tahminini seç, sonra yükü değiştir.</p></div></section>';
}
function updateMotorLoadExperiment(panel,r){
 const section=panel.querySelector('[data-load-lab-section]'),q=k=>section.querySelector('[data-load-lab-'+k+']'),induction=r.type==='induction';section.hidden=!induction;
 const valid=induction&&r.operatingPointValid===true&&r.voltage>0,chart=q('chart');chart.setAttribute('data-valid',String(valid));
 for(const b of section.querySelectorAll('[data-load-lab-preset]')){b.disabled=!induction;b.setAttribute('aria-pressed',String(induction&&Number(b.dataset.loadLabPreset)===r.loadPct));}
 q('turn').disabled=!valid;
 for(const b of section.querySelectorAll('[data-load-lab-quiz]')){b.disabled=!valid;if(!valid)b.setAttribute('aria-pressed','false');}
 const width=264,lag=valid?360*r.slipPct/100:0,shaft=valid?360*r.speed/r.synchronousSpeed:0,ratio=valid?r.speed/r.synchronousSpeed:0;
 q('field-bar').setAttribute('width',valid?width:0);q('shaft-bar').setAttribute('width',width*ratio);q('torque-bar').setAttribute('width',valid?width*r.torque/(1.5*r.ratedTorque):0);
 q('field-value').textContent=valid?fmt(r.synchronousSpeed,1)+' dev/dk':'—';q('shaft-value').textContent=valid?fmt(r.speed,1)+' dev/dk':'—';q('torque-value').textContent=valid?fmt(r.torque,2)+' N·m':'—';q('gap').textContent=valid?'Δn = '+fmt(r.synchronousSpeed-r.speed,2)+' dev/dk':'Δn = —';
 q('field-degrees').textContent='Alan: '+(valid?'360°':'—');q('shaft-degrees').textContent='Mil: '+(valid?fmt(shaft,2)+'°':'—');q('lag-degrees').textContent='Geri kalma: '+(valid?fmt(lag,2)+'°':'—');q('slip').textContent='Kayma: '+(valid?'%'+fmt(r.slipPct,2):'—');
 const direction=r.direction==='ccw'?-1:1,t=-direction*lag*Math.PI/180,x=66+35*Math.sin(t),y=224-35*Math.cos(t);
 q('lag-arc').setAttribute('d',valid?'M'+x+' '+y+' A35 35 0 0 '+(direction===1?1:0)+' 66 189':'');q('lag-arc').setAttribute('data-degrees',valid?lag:0);q('lag-arc').setAttribute('visibility',valid&&lag>0?'visible':'hidden');
 q('shaft-end').setAttribute('x2',valid?x:66);q('shaft-end').setAttribute('y2',valid?y:190);for(const k of ['shaft-end','field-end'])q(k).setAttribute('visibility',valid?'visible':'hidden');
 q('status').textContent=!induction?'Bu deney asenkron motora özeldir.':!r.voltage?'Besleme yok: dönen alan ve çalışma noktası gösterilmez.':!valid?'Bu ayarlar model dışında; mil hızı, kayma ve tork tahmin edilmez.':(r.overload?'Aşırı yük! ':'')+'Yük %'+fmt(r.loadPct,0)+': alan '+fmt(r.synchronousSpeed,1)+' dev/dk, mil '+fmt(r.speed,1)+' dev/dk. Alan ile mil arasındaki hız farkı '+fmt(r.synchronousSpeed-r.speed,2)+' dev/dk.';
 if(!valid)q('answer').textContent='Tahmin için hesaplanabilir, beslemeli bir asenkron çalışma noktası seç.';else if(!Array.from(section.querySelectorAll('[data-load-lab-quiz]')).some(b=>b.getAttribute('aria-pressed')==='true'))q('answer').textContent='Önce tahminini seç, sonra yükü değiştir.';
 chart.setAttribute('aria-label',q('status').textContent+' '+q('lag-degrees').textContent+' '+q('slip').textContent);
}
function motorLoadAction(panel,eventTarget){
 const b=eventTarget.closest?.('[data-load-lab-preset],[data-load-lab-turn],[data-load-lab-quiz]');if(!b)return false;
 const s=state.motor,r=s.last;if(active!=='motor'||!r||r.type!=='induction'||b.disabled)return true;
 if(b.dataset.loadLabPreset!==undefined){const v=Number(b.dataset.loadLabPreset);if([0,50,100,150].includes(v)){set(panel,'loadPct',v);updateM(panel);}return true;}
 if(!r.operatingPointValid||!r.voltage)return true;
 if(b.dataset.loadLabQuiz!==undefined){const correct=b.dataset.loadLabQuiz==='slower';panel.querySelectorAll('[data-load-lab-quiz]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));panel.querySelector('[data-load-lab-answer]').textContent=correct?'Doğru! Yük artınca mil hızı azalır, kayma ve mil torku artar. Alan hızı aynı kalır (nₛ = 120f/P).':'Tekrar düşün: yük artınca rotorun alanı yakalaması zorlaşır. Alan hızı yalnız frekans ve kutup sayısıyla belirlenir.';return true;}
 s.running=false;stopAnimation();const d=r.direction==='ccw'?-360:360;s.fieldAngle=(s.fieldAngle+d)%360;s.angle=(s.angle+d*r.speed/r.synchronousSpeed)%360;updateM(panel);return true;
}
// Ideal balanced winding currents, normalized to peak = 1, not measured line amperes.
// Electrical angle = mechanical angle × pole pairs; swap V/W to reverse sequence.
function motorPhaseFrame(r,mechanicalAngle){
 if(r.type==='dc')return null;
 const sign=r.direction==='ccw'?-1:1,theta=((num(mechanicalAngle)*r.poles/2*sign%360+360)%360)*Math.PI/180;
 const sequence=sign>0?'UVW':'UWV';
 if(!r.voltage)return {theta,sequence,u:0,v:0,w:0,x:0,y:0};
 const u=Math.cos(theta),v=Math.cos(theta-sign*2*Math.PI/3),w=Math.cos(theta+sign*2*Math.PI/3);
 return {theta,sequence,u,v,w,x:(2*u-v-w)/3,y:(v-w)/Math.sqrt(3)};
}
function motorPhasePlot(r){
 if(r.type==='dc')return null;
 const sign=r.direction==='ccw'?-1:1;
 const samples=Array.from({length:81},(_,i)=>motorPhaseFrame(r,360*i/80/(r.poles/2)*sign));
 const path=k=>samples.map((p,i)=>(24+272*i/80).toFixed(2)+','+(50-34*p[k]).toFixed(3)).join(' ');
 return {u:path('u'),v:path('v'),w:path('w')};
}
// The three winding axes are fixed at 0°, +120°, -120° in electrical coordinates.
// Signed contributions have the same normalization as motorPhaseFrame's resultant.
function motorPhaseComponents(f){
 return [{key:'u',x:2*f.u/3,y:0},{key:'v',x:-f.v/3,y:f.v/Math.sqrt(3)},{key:'w',x:-f.w/3,y:-f.w/Math.sqrt(3)}];
}
function motorPhaseVisual(){
 const styles=[['u','#ac3939',''],['v','#1766a0','6 3'],['w','#287957','2 3']];
 const markers=[...styles,['result','#087eaf','']].map(([k,c])=>'<marker id="lab-phase-arrow-'+k+'" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L5 2.5L0 5Z" fill="'+c+'"/></marker>').join('');
 const vectors=styles.map(([k,c,d])=>'<line data-phase-component-'+k+' x1="80" y1="70" x2="80" y2="70" stroke="'+c+'" stroke-width="1.8" stroke-dasharray="'+d+'" marker-end="url(#lab-phase-arrow-'+k+')"/>').join('');
 return '<section data-phase-visual style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3>Üç faz alanı nasıl döndürür?</h3><p>Üç sargı sabit yerindedir. Akımlar değiştikçe her sargının manyetik katkısı değişir. Bu katkıların toplamı döner.</p><div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0"><button type="button" data-phase-reset style="min-height:36px">↺ Açıları sıfırla</button><button type="button" data-phase-step style="min-height:36px">60° elektriksel ilerlet →</button></div><p>Adım düğmesi animasyonu durdurur. Altı adım bir elektriksel çevrimdir; mekanik dönüş kutup sayısına bağlıdır. Sürekli hareket için üstteki simülasyonu başlat.</p><b data-phase-sequence></b><svg viewBox="0 0 320 100" width="100%" role="img" aria-label="Üç ideal sargı akımı, 120 derece faz farkı"><path d="M24 10V90H296 M24 50H296" stroke="#9baeb7" fill="none"/><polyline data-phase-u fill="none" stroke="#ac3939" stroke-width="2.2"/><polyline data-phase-v fill="none" stroke="#1766a0" stroke-width="2.2" stroke-dasharray="6 3"/><polyline data-phase-w fill="none" stroke="#287957" stroke-width="2.2" stroke-dasharray="2 3"/><line data-phase-cursor x1="24" x2="24" y1="10" y2="90" stroke="currentColor" stroke-dasharray="3 2"/><text x="24" y="98" font-size="9" fill="currentColor">0°</text><text x="296" y="98" text-anchor="end" font-size="9" fill="currentColor">360° elektriksel</text></svg><div data-phase-values></div><svg data-phase-vector-diagram xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 140" width="100%" style="display:block;max-width:340px;margin:auto;background:#edf3f7;border-radius:10px;color:#193f52" role="img" aria-label="U, V, W sargılarının işaretli manyetik katkıları ve vektörel toplamı, elektriksel koordinatlarda"><defs>'+markers+'</defs><circle cx="80" cy="70" r="47" fill="none" stroke="#8da0a9"/><path d="M33 70H127 M103.5 29.3L56.5 110.7 M56.5 29.3L103.5 110.7" stroke="#8da0a9" stroke-dasharray="3 3"/><text x="135" y="73" font-size="10" fill="#ac3939" font-weight="bold">U</text><text x="49" y="123" font-size="10" fill="#1766a0" font-weight="bold">V</text><text x="49" y="20" font-size="10" fill="#287957" font-weight="bold">W</text>'+vectors+'<line data-phase-vector x1="80" y1="70" x2="80" y2="70" stroke="#087eaf" stroke-width="3" marker-end="url(#lab-phase-arrow-result)"/><circle data-phase-vector-tip cx="80" cy="70" r="2" fill="#087eaf"/><circle cx="80" cy="70" r="2" fill="#193f52"/></svg><p style="line-height:1.6;background:#edf3f7;color:#193f52;padding:6px;border-radius:6px"><b style="color:#ac3939">U düz</b> · <b style="color:#1766a0">V kesik</b> · <b style="color:#287957">W noktalı</b> · <b style="color:#087eaf">Kalın ok: bileşke</b>. Negatif akım, katkı okunu sargı ekseninin tersine çevirir.</p><div data-phase-angles style="padding:8px;border:1px solid #9bb5c4;border-radius:6px;line-height:1.6;font-weight:bold"></div><p data-phase-description></p><div style="border-top:1px solid #cbdbe0;padding-top:8px"><b>Mini deney: kutup sayısı ve yön</b><p>Önce tahmin et: frekans sabitken kutup sayısı iki katına çıkarsa alanın mekanik hızı ne olur?</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-phase-quiz="same" aria-pressed="false">Değişmez</button><button type="button" data-phase-quiz="half" aria-pressed="false">Yarıya iner</button><button type="button" data-phase-quiz="double" aria-pressed="false">İki katına çıkar</button></div><p data-phase-answer aria-live="polite" style="min-height:2.8em">Bir tahmin seç, ardından deneyi yap.</p><ol><li>Açıları sıfırla, 4 kutup seç ve bir adım ilerlet. Mekanik açı 30° olur.</li><li>8 kutup seç, sıfırla ve tekrar ilerlet. Aynı elektriksel adımda mekanik açı 15° olur.</li><li>Yönü tersle, sıfırla ve bir adım ilerlet. V/W sırası ve okların dönüş yönü değişir.</li></ol><p>Sonucu canlı açı değerlerinden doğrula. Altı adımda alan bir elektriksel tur tamamlar, 4 kutupta mekanik yarım tur.</p></div><details><summary>İleri: elektriksel ve mekanik açı</summary><p>Üç dengeli sinüsoidal sargı akımı 120° elektriksel açı farklıdır. İdeal temel uzay harmoniğinde bileşke alan sabit büyüklükte döner. Elektriksel açı = mekanik açı × kutup çifti. Bu çizimde tepe akımı 1 kabul edilir; gerçek amper, doyum, kaçak ve harmonik modeli değildir. Alan vektörü elektriksel koordinatlardadır; ana kesitteki alan mekanik açıyla döner. Yavaşlatılmış kararlı hâl gösterimi; faz sırası değişiminde gerçek geçici rejim modellenmez.</p></details></section>';
}
function updateMotorPhaseFrame(panel,r,angle){
 const f=motorPhaseFrame(r,angle);if(!f)return;
 const q=k=>panel.querySelector('[data-phase-'+k+']');
 const x=24+272*f.theta/(2*Math.PI),vx=80+47*f.x,vy=70+47*f.y;
 q('cursor').setAttribute('x1',x);q('cursor').setAttribute('x2',x);
 q('vector').setAttribute('x2',vx);q('vector').setAttribute('y2',vy);
 q('vector-tip').setAttribute('cx',vx);q('vector-tip').setAttribute('cy',vy);q('vector-tip').style.display=r.voltage?'':'none';
 for(const c of motorPhaseComponents(f)){const line=q('component-'+c.key);line.setAttribute('x2',80+47*c.x);line.setAttribute('y2',70+47*c.y);line.setAttribute('opacity',Math.hypot(c.x,c.y)>1e-10?'1':'0');}
 q('vector').setAttribute('opacity',r.voltage?'1':'0');
 q('angles').textContent='Elektriksel çevrim: '+fmt(f.theta*180/Math.PI,1)+'° · Mekanik alan açısı: '+fmt(angle,1)+'° · '+r.poles+' kutup · |Bileşke|: '+fmt(Math.hypot(f.x,f.y),2)+' (bağıl)';
 q('values').textContent='U (düz): '+fmt(f.u,2)+' | V (kesik): '+fmt(f.v,2)+' | W (noktalı): '+fmt(f.w,2)+' (bağıl tepe)';
}
function updateMotorPhase(panel,r,angle){
 const section=panel.querySelector('[data-phase-visual]'),plot=motorPhasePlot(r);section.hidden=!plot;if(!plot)return;
 const q=k=>panel.querySelector('[data-phase-'+k+']');for(const k of ['u','v','w'])q(k).setAttribute('points',plot[k]);
 q('step').disabled=!r.voltage;
 q('sequence').textContent=r.direction==='ccw'?'Faz sırası U-W-V':'Faz sırası U-V-W';
 q('description').textContent=!r.voltage?'Besleme yok: üç akım ve alan sıfır.':(r.direction==='ccw'?'Alan saat yönünün tersinde.':'Alan saat yönünde.')+' İdeal sargı akımları bağıl gösterilir; gerçek hat akımı değildir.';
 updateMotorPhaseFrame(panel,r,angle);
}
// Independent standstill teaching example; not a transient motor or a starter selector.
// The chosen example assumes 6 In and 1.5 Tn under direct delta at nominal line voltage.
function motorStartingComparison(raw={}){
 const r={...M0,...raw};if(r.type!=='induction')return null;
 const voltage=clamp(r.ratedVoltage,1,1e4),load=clamp(r.starterLoadPct,0,150)/100,softFraction=clamp(r.starterVoltagePct,0,100)/100,freqFraction=clamp(r.starterFreqPct,0,100)/100;
 const sample=(current,torque,windingVoltage)=>({current,torque,windingVoltage,canBreakAway:torque===null?null:torque>load});
 return {load,voltage,dol:sample(6,1.5,voltage),star:r.starterDeltaEligible==='yes'?sample(2,.5,voltage/Math.sqrt(3)):sample(null,null,null),soft:sample(6*softFraction,1.5*softFraction**2,voltage*softFraction),vfd:{...sample(null,null,null),frequency:50*freqFraction,voltage:voltage*freqFraction}};
}
function motorStartingVisual(s){
 return '<section data-starter-visual style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3>Motor kalkarken ne değişir?</h3><p>Bağımsız örnek: anma hat geriliminde, üçgen anma sargılı örnek motor. İlk anda rotor duruyor; seçilen 6 Iₙ ve 1,5 Tₙ örnek değerlerdir, cihaz verisi değildir. Önce tahmin et: akımı azaltınca tork ne olur?</p>'+select('Örnek motor yıldız-üçgene uygun mu?','starterDeltaEligible',s.starterDeltaEligible,[['no','Uygunluk bilinmiyor / hayır'],['yes','Evet: altı uçlu, şebekede üçgen anmalı örnek']])+field('Softstarter eşdeğer gerilim','starterVoltagePct',s.starterVoltagePct,0,100,5,'%')+field('Kalkışta karşı koyan yük torku','starterLoadPct',s.starterLoadPct,0,150,5,'% Tₙ')+field('İnverter frekans referansı','starterFreqPct',s.starterFreqPct,0,100,5,'% 50 Hz')+'<svg viewBox="0 0 320 208" width="100%" role="img" data-starter-chart aria-label="Kalkışta bağıl hat akımı ve motor torku"><g fill="currentColor" font-size="10"><text x="8" y="15">Hat akımı / anma akımı (Iₙ)</text><text x="8" y="112">Motor torku / anma torku (Tₙ)</text></g>'+['dol','star','soft','vfd'].map((key,i)=>{const y=27+i*19;return '<g fill="currentColor" font-size="10"><text x="8" y="'+(y+9)+'">'+['DOL','Yıldız','Soft','VFD'][i]+'</text><text x="274" y="'+(y+9)+'" data-starter-'+key+'-i-text>—</text><text x="8" y="'+(y+106)+'">'+['DOL','Yıldız','Soft','VFD'][i]+'</text><text x="274" y="'+(y+106)+'" data-starter-'+key+'-t-text>—</text></g><rect x="54" y="'+y+'" width="0" height="12" rx="2" fill="#087eaf" data-starter-'+key+'-i/><rect x="54" y="'+(y+97)+'" width="0" height="12" rx="2" fill="#b8791d" data-starter-'+key+'-t/>';}).join('')+'<line data-starter-load-line y1="120" y2="199" stroke="currentColor" stroke-dasharray="3 2"/></svg><p data-starter-summary></p><details><summary>İleri: model ve güvenlik sınırları</summary><p>Sabit frekans ve aynı durgun rotor empedansı yaklaşımı: I ∝ U, T ∝ U². Üçgen anma motorunda yıldızın sargı gerilimi U/√3, şebeke hat akımı ve torku doğrudan üçgene göre yaklaşık 1/3. Softstarter faz kesimi burada eşdeğer temel gerilimle temsil edilir; harmonikler, anahtarlama darbesi, kalkış süresi ve termik sınırlar yoktur. İnverterin V/f referansı gösterilir; gerçek akım, tork, hız ve hızlanma hesaplanmaz. T_motor &gt; T_yük yalnız ilk hareket için yaklaşık gerekli koşuldur, başarılı kalkış garantisi değildir. Bu deney bir şebeke bağlantı talimatı değildir.</p></details></section>';
}
function updateMotorStarting(panel,r){
 const sec=panel.querySelector('[data-starter-visual]'),p=motorStartingComparison(r);sec.hidden=!p;if(!p)return;
 const q=k=>panel.querySelector('[data-starter-'+k+']');
 const messages=[];for(const [key,name] of [['dol','Doğrudan'],['star','Yıldız'],['soft','Softstarter'],['vfd','İnverter']]){
  const v=p[key];for(const [k,val,scale] of [['i',v.current,6],['t',v.torque,1.5]]){q(key+'-'+k).setAttribute('width',val===null?0:210*val/scale);q(key+'-'+k+'-text').textContent=val===null?'—':fmt(val,2);}
  if(v.canBreakAway!==null)messages.push(name+': '+(v.canBreakAway?'ilk hareket için tork fazla':'ilk hareket için tork yetersiz'));
 }
 const x=54+210*p.load/1.5;q('load-line').setAttribute('x1',x);q('load-line').setAttribute('x2',x);
 q('summary').textContent=messages.join(' · ')+(p.star.current===null?' · Yıldız-üçgen uygunluğu doğrulanmadığından değer yok.':'')+' · İnverter referansı: '+fmt(p.vfd.frequency,1)+' Hz / '+fmt(p.vfd.voltage,1)+' V; akım ve tork bu modelde hesaplanmaz. Kesikli çizgi yük torkudur.';
 q('chart').setAttribute('aria-label',q('summary').textContent+' Mavi akım, turuncu tork. '+['dol','star','soft','vfd'].map(k=>k+': '+(p[k].current===null?'hesaplanmadı':fmt(p[k].current,2)+' Iₙ, '+fmt(p[k].torque,2)+' Tₙ')).join('; '));
}

// Independent fixed-frequency, balanced 3-phase series equivalent-circuit experiment.
// No magnetizing branch, core/mechanical loss, saturation, or transient dynamics.
function motorTorqueSlip(raw={}){
 const x={...M0,...raw};if(x.type!=='induction')return null;
 const pct=Number(x.curveSlipPct),voltagePct=Number(x.curveVoltagePct);
 if(!Number.isFinite(pct)||pct<0||pct>100||!Number.isFinite(voltagePct)||voltagePct<0||voltagePct>100)return {valid:false,region:'invalid'};
 const r1=2,r2=1.2,xeq=8,ns=1500,omegaSync=ns*Math.PI/30,vphase=400/Math.sqrt(3)*voltagePct/100;
 const slip=pct/100,powered=vphase>0,den=(r1*slip+r2)**2+(xeq*slip)**2;
 const current=vphase*slip/Math.sqrt(den),airGap=3*vphase*vphase*r2*slip/den,rotorCopper=slip*airGap,converted=(1-slip)*airGap,torque=airGap/omegaSync,statorCopper=3*current*current*r1;
 const critical=r2/Math.hypot(r1,xeq),peakSlip=powered?Math.min(1,critical):null;
 const peakTorque=powered?3*vphase*vphase*r2*peakSlip/(omegaSync*((r1*peakSlip+r2)**2+(xeq*peakSlip)**2)):0;
 const region=!powered?'unpowered':Math.abs(slip-critical)<1e-10?'peak':slip<critical?'stable-slope':'unstable-slope';
 return {valid:true,powered,region,slip,voltagePct,r1,r2,xeq,ns,omegaSync,vphase,rpm:ns*(1-slip),current,airGap,rotorCopper,converted,torque,statorCopper,input:airGap+statorCopper,peakSlip,peakTorque};
}
function motorTorqueSlipPlot(raw={}){
 const p=motorTorqueSlip(raw);if(!p||!p.valid)return null;
 const slips=Array.from({length:201},(_,i)=>i/200);if(p.peakSlip!==null&&!slips.includes(p.peakSlip))slips.push(p.peakSlip);slips.sort((a,b)=>a-b);
 const samples=slips.map(s=>motorTorqueSlip({...raw,curveSlipPct:s*100}));
 // Fixed axes across voltage adjustment, referenced to this specimen at 100% voltage.
 const maxTorque=motorTorqueSlip({curveVoltagePct:100}).peakTorque*1.1;
 const point=q=>[32+268*q.slip,132-102*q.torque/maxTorque];
 const path=samples.map((q,i)=>(i?'L':'M')+point(q).map(v=>v.toFixed(3)).join(' ')).join(' ');
 return {samples,path,maxTorque,peakSlip:p.peakSlip,point:point(p),peak:p.peakSlip===null?null:point(motorTorqueSlip({...raw,curveSlipPct:p.peakSlip*100}))};
}
function motorTorqueSlipVisual(s){
 return '<section data-torque-slip-visual style="min-width:0;border:1px solid #cbdbe0;border-radius:8px;padding:10px;font-size:12px"><h3 style="margin:0 0 6px">Kalkıştan senkron hıza: tork-kayma eğrisi</h3><p>Bağımsız sanal örnek: 400 V yıldız, 50 Hz, 4 kutup. Ana motor ayarları bu deneyi değiştirmez. Kaymayı seçerek rotorun varsayımsal hızını ve elektromanyetik torkunu incele.</p>'+field('Deney gerilimi','curveVoltagePct',s.curveVoltagePct,0,100,1,'%')+field('Seçilen kayma','curveSlipPct',s.curveSlipPct,0,100,.1,'%')+'<svg viewBox="0 0 320 174" width="100%" role="img" aria-label="Asenkron motor tork kayma eğrisi; senkron, devrilme ve kalkış noktaları"><path d="M32 24V132H300" fill="none" stroke="#78909c"/><g font-size="9" fill="currentColor"><text x="3" y="16">T (Nm)</text><text x="31" y="146">0</text><text x="155" y="146">50%</text><text x="281" y="146">100%</text><text x="32" y="164">Senkron hız</text><text x="260" y="164">Kalkış</text><text data-ts-scale x="1" y="30">—</text></g><path data-ts-path fill="none" stroke="#1681b0" stroke-width="2.5"/><line data-ts-peak-line y1="24" y2="132" stroke="#b8791d" stroke-dasharray="3 3"/><circle data-ts-peak r="4" fill="#b8791d"/><line data-ts-cursor y1="24" y2="132" stroke="#657b85" stroke-dasharray="2 3"/><circle data-ts-point r="4" fill="#28876a" stroke="#fff"/></svg><p data-ts-values aria-live="polite"></p><p data-ts-region></p><details><summary>İleri: yaklaşık eşdeğer devre ve enerji</summary><svg viewBox="0 0 320 82" width="100%" role="img" aria-label="Faz başına seri yaklaşık eşdeğer devre, stator direnci, toplam kaçak reaktans ve rotora indirgenmiş kayma direnci"><path d="M12 23H34L39 17 47 29 55 17 63 29 71 17 79 29 84 23H100Q108 6 116 23Q124 6 132 23Q140 6 148 23H178L183 17 191 29 199 17 207 29 215 17 223 29 228 23H300V66H12" stroke="#78909c" stroke-width="1.8" fill="none"/><g font-size="10" fill="currentColor"><text x="44" y="11">R₁</text><text x="110" y="11">Xₑq</text><text x="190" y="11">R′₂/s</text><text x="8" y="48">Uφ</text><text x="90" y="79">Primere indirgenmiş seri devre</text></g></svg><p>R₁=2 Ω, R′₂=1,2 Ω, Xₑq=8 Ω (seçilmiş örnek). I = Uφ·s / √((R₁s+R′₂)²+(Xₑq·s)²). P_ag = 3·I²·R′₂/s (s=0 limitinde 0); T_e=P_ag/ωₛ. P_rotor,Cu=s·P_ag, P_conv=(1−s)·P_ag. Mıknatıslanma dalı ve demir/mekanik kayıplar ihmal; bu akım hat akımının tam modeli, tork mil torku veya hızlanma hesabı değildir. Sabit yük torku varsayımında eğri eğimi kararlı bölgeyi gösterir; denge noktası hesaplanmıyor.</p><p data-ts-power></p></details></section>';
}
function updateMotorTorqueSlip(panel,raw){
 const el=panel.querySelector('[data-torque-slip-visual]'),p=motorTorqueSlip(raw);el.hidden=p===null;if(!p)return;
 const q=k=>el.querySelector('[data-ts-'+k+']'),plot=motorTorqueSlipPlot(raw),valid=!!plot;
 q('path').setAttribute('d',valid?plot.path:'');q('scale').textContent=valid?fmt(plot.maxTorque,1):'—';
 for(const k of ['peak','peak-line','cursor','point'])q(k).setAttribute('visibility',valid&&(k.startsWith('peak')?p.powered:true)?'visible':'hidden');
 if(!valid){q('values').textContent='Geçersiz deney parametresi.';q('region').textContent='';q('power').textContent='';return;}
 q('point').setAttribute('cx',plot.point[0]);q('point').setAttribute('cy',plot.point[1]);q('cursor').setAttribute('x1',plot.point[0]);q('cursor').setAttribute('x2',plot.point[0]);
 if(plot.peak){q('peak').setAttribute('cx',plot.peak[0]);q('peak').setAttribute('cy',plot.peak[1]);q('peak-line').setAttribute('x1',plot.peak[0]);q('peak-line').setAttribute('x2',plot.peak[0]);}
 q('values').textContent='Kayma %'+fmt(p.slip*100,2)+' · Seçilen kinematik hız '+fmt(p.rpm,0)+' dev/dk · T_e '+fmt(p.torque,2)+' Nm · Seri akım '+fmt(p.current,2)+' A';
 q('region').textContent=!p.powered?'Deney beslemesi yok; tork sıfır, seçilen hız gerçek çalışma noktası değildir.':p.region==='peak'?'Devrilme torku (eğri maksimumu).':p.region==='stable-slope'?'Sabit yük torku için kararlı eğim bölgesi (denge garantisi değildir).':'Sabit yük torku için kararsız eğim bölgesi. '+(p.slip===1?'Durgun rotor: tork olabilir, mekanik güç sıfır.':'');
 q('power').textContent='Giriş '+fmt(p.input,1)+' W = stator bakır '+fmt(p.statorCopper,1)+' W + hava aralığı '+fmt(p.airGap,1)+' W. Rotor bakır '+fmt(p.rotorCopper,1)+' W + iç mekanik güç '+fmt(p.converted,1)+' W = hava aralığı gücü.';
}

// Schematic cross-sections, not manufacturer dimensions or exact winding layouts.
function motorCutaway(){
 return '<section style="width:100%;min-width:0;color:#23444e"><h3 style="margin:0 0 6px">Motorun içinde ne oluyor?</h3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" data-motor-cutaway role="img" aria-label="Temsili motor kesiti" style="display:block;width:100%;max-width:420px;margin:auto;border-radius:12px;background:#eaf0f4"><g data-cutaway-body></g></svg><p data-motor-cutaway-caption style="font-size:13px;line-height:1.55;margin:8px 0"></p><p style="font-size:11px;line-height:1.45;margin:4px 0">Temsili kesit; sargı ve kafes çubuk sayıları gerçek ürün verisi değildir. N/S etiketleri ideal kutupları gösterir. Hareket 1/50 ölçekli kararlı hâl gösterimidir.</p></section>';
}
function motorCutawayBody(r){
 const dc=r.type==='dc',sync=r.type==='synchronous',rot=(i,n)=>'rotate('+(360*i/n)+' 180 139)',title=dc?'DC · Fırçalı örnek':sync?'SENKRON · Kutuplu rotor örneği':'ASENKRON · Kafes rotor örneği';
 const pole=(i,n,rad,attr,opposite=false)=>{const t=2*Math.PI*i/n,x=(180+rad*Math.sin(t)).toFixed(3),y=(139-rad*Math.cos(t)).toFixed(3),south=(i+(opposite?1:0))%2;return '<g '+attr+'><circle cx="'+x+'" cy="'+y+'" r="'+(n>12?7:10)+'" fill="'+(south?'#236998':'#a72d39')+'" stroke="#fff"/><text data-pole-label x="'+x+'" y="'+(Number(y)+3)+'" text-anchor="middle" font-size="'+(n>12?7:9)+'" font-weight="bold" fill="#fff">'+(south?'S':'N')+'</text></g>';};
 const ring='<rect x="0" y="0" width="360" height="300" rx="12" fill="#eaf0f4"/><text x="180" y="21" text-anchor="middle" font-size="12" font-weight="bold" fill="#173e53">'+title+'</text><circle cx="180" cy="139" r="103" fill="#465a67" stroke="#253c49" stroke-width="2"/><circle cx="180" cy="139" r="95" fill="#778c99" stroke="#c8d6dd" stroke-width="2"/><circle cx="180" cy="139" r="77" fill="#d8e5e9" stroke="#304c5b" stroke-width="2"/><circle cx="180" cy="139" r="64" fill="#edf5f6" stroke="#617e8a" stroke-dasharray="3 3"/>';
 const stator=dc?'<g data-dc-stator>'+[0,1].map(i=>'<g transform="'+rot(i,2)+'"><rect x="152" y="51" width="56" height="19" rx="5" fill="#b46d34" stroke="#704521"/><path d="M155 56H205 M155 62H205" stroke="#f8c580" stroke-width="3"/><path d="M148 71H212V80H148Z" fill="#3d5362"/></g>').join('')+'</g>':Array.from({length:24},(_,i)=>'<g data-ac-winding transform="'+rot(i,24)+'"><rect x="175" y="49" width="10" height="16" rx="2" fill="#b46d34" stroke="#704521"/><path d="M177 53H183 M177 58H183" stroke="#ffe1a9" stroke-width="1.5"/><rect x="176" y="66" width="8" height="8" fill="#516775"/></g>').join('');
 const rotorBase='<circle cx="180" cy="139" r="59" fill="#485d6b" stroke="#203a49" stroke-width="2"/><circle cx="180" cy="139" r="49" fill="#6d8793" stroke="#a5b9c3"/>';
 const rotor=dc?'<g data-armature>'+Array.from({length:12},(_,i)=>'<rect x="176" y="85" width="8" height="25" rx="2" fill="#d39450" stroke="#764421" transform="'+rot(i,12)+'"/>').join('')+'</g><g data-commutator><circle cx="180" cy="139" r="23" fill="#a9602e" stroke="#ffd49a" stroke-width="2"/>'+Array.from({length:8},(_,i)=>'<path d="M180 117V131" stroke="#53351f" stroke-width="2" transform="'+rot(i,8)+'"/>').join('')+'</g>':sync?'<g data-rotor-poles>'+Array.from({length:r.poles},(_,i)=>pole(i,r.poles,38,'data-rotor-pole',true)).join('')+'</g>':'<g data-rotor-cage><circle cx="180" cy="139" r="51" fill="none" stroke="#e0a65c" stroke-width="3"/>'+Array.from({length:16},(_,i)=>'<circle cx="180" cy="89" r="3.8" fill="#f4b96d" stroke="#744821" transform="'+rot(i,16)+'"/>').join('')+'</g>';
 const shaft='<circle cx="180" cy="139" r="13" fill="#ccd8de" stroke="#304b5c" stroke-width="2"/><path d="M180 139V109" stroke="#ffda71" stroke-width="5" stroke-linecap="round"/>';
 const field=dc?'<g data-motor-field opacity="0"></g><g data-dc-field>'+pole(0,2,70,'data-fixed-pole')+pole(1,2,70,'data-fixed-pole')+'</g><g data-brushes fill="#24333d" stroke="#8aa0ad"><rect x="149" y="131" width="12" height="16" rx="2"/><rect x="199" y="131" width="12" height="16" rx="2"/></g>':'<g data-motor-field>'+Array.from({length:r.poles},(_,i)=>pole(i,r.poles,70,'data-field-pole')).join('')+'</g>';
 const label=dc?'Sargılı armatür · kolektör · fırçalar':sync?'Rotor kutupları · stator sargıları':'Kafes çubuk uçları · stator sargıları';
 return ring+stator+'<g data-motor-rotor>'+rotorBase+rotor+shaft+'</g>'+field+'<g fill="#173e53" font-size="11" font-weight="bold"><path d="M90 90L53 65H12" stroke="#526c79" fill="none"/><text x="12" y="59">Stator</text><path d="M222 162L289 190H348" stroke="#526c79" fill="none"/><text x="348" y="204" text-anchor="end">Rotor</text><text x="180" y="260" text-anchor="middle">'+label+'</text><text x="180" y="279" text-anchor="middle" font-weight="normal">Sarı çizgi: milin açısal konumu</text></g>';
}
function updateMotorCutaway(panel,r,s){
 const svg=panel.querySelector('[data-motor-cutaway]'),key=r.type+':'+(r.poles||0);
 if(svg.getAttribute('data-layout')!==key){panel.querySelector('[data-cutaway-body]').innerHTML=motorCutawayBody(r);svg.setAttribute('data-layout',key);}
 svg.setAttribute('data-motor-type',r.type);
 const field=panel.querySelector('[data-motor-field]');field.setAttribute('opacity',r.type!=='dc'&&r.voltage>0?'1':'0');
 const fixed=panel.querySelector('[data-dc-field]');if(fixed)fixed.setAttribute('opacity',r.voltage>0?'1':'0');
 updateMotorCutawayAngles(panel,s);
 let caption=!r.voltage?'Besleme yok: eğitim modelinde mil hareketi ve alan göstergesi kapalı.':r.type==='dc'?'DC: stator alanı sabit, armatür döner. Kolektör ve fırçalar akımı dönen armatüre ileten temsili parçalardır. Ayrı alan beslemesi bu modelde hesaplanmaz.':r.poles+' kutup ('+(r.poles/2)+' çift): nₛ = 120 × '+fmt(r.freq,0)+' / '+r.poles+' = '+fmt(r.synchronousSpeed,0)+' dev/dk. '+(r.operatingPointValid===false?'Rotor hızı bu model sınırında bilinmiyor.':r.type==='synchronous'?'Rotor alanla aynı hızda döner.':'Kafes rotor alandan '+fmt(r.synchronousSpeed-r.speed,1)+' dev/dk geri kalır; bu fark kaymadır.');
 panel.querySelector('[data-motor-cutaway-caption]').textContent=caption;svg.setAttribute('aria-label',(r.type==='dc'?'DC':r.type==='synchronous'?'Senkron':'Asenkron')+' motor temsili kesiti. '+caption);
}
function updateMotorCutawayAngles(panel,s){
 panel.querySelector('[data-motor-rotor]').setAttribute('transform','rotate('+s.angle+' 180 139)');
 panel.querySelector('[data-motor-field]').setAttribute('transform','rotate('+s.fieldAngle+' 180 139)');
 // Keep pole letters upright while their positions rotate with the model.
 for(const [selector,angle] of [['[data-motor-rotor]',s.angle],['[data-motor-field]',s.fieldAngle]])panel.querySelector(selector).querySelectorAll('[data-pole-label]').forEach(label=>label.setAttribute('transform','rotate('+(-angle)+' '+label.getAttribute('x')+' '+label.getAttribute('y')+')'));
}
// Shared slowed mechanical-angle clock: 0.00012 deg/(rpm·ms) = real speed / 50.
function motorMotion(r,dt){
 if(!r||r.voltage<=0)return {field:0,rotor:0};
 const k=clamp(dt,0,100)*.00012*(r.direction==='ccw'?-1:1);
 return {field:r.type==='dc'?0:k*r.synchronousSpeed,rotor:r.operatingPointValid===false?0:k*r.speed};
}
const meter=(a,b,u='',c='')=>'<div class="lab-meter '+c+'"><small>'+a+'</small><strong>'+b+'</strong><span>'+u+'</span></div>';
const field=(a,k,v,min,max,step,u='',cls='')=>'<label class="lab-field '+cls+'"><span>'+a+(u?' <em>'+u+'</em>':'')+'</span><input type="number" data-lab-field="'+k+'" value="'+v+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>';
const select=(a,k,v,o,cls='')=>'<label class="lab-field '+cls+'"><span>'+a+'</span><select data-lab-field="'+k+'">'+o.map(x=>'<option value="'+x[0]+'" '+(String(x[0])===String(v)?'selected':'')+'>'+x[1]+'</option>').join('')+'</select></label>';

function transformerTemplate(){
 const s=state.transformer;
 return '<div class="lab-page"><header class="lab-page-head"><button data-tutorial-lab-back>← Laboratuvarlar</button><div><span>ELEKTRİK MAKİNELERİ</span><h2>Transformatörler Laboratuvarı</h2><p>Sarım, gerilim, frekans, yük ve nüve parametrelerini değiştir.</p></div><button class="lab-run" data-lab-sim-toggle>▶ Simülasyonu başlat</button></header>'+
 '<div class="lab-safety">Sanal eğitim alanıdır; gerçek şebeke üzerinde deneme yapmayın.</div>'+
 '<div class="lab-preset-row"><b>Hazır deney:</b><button data-lab-preset="step-down">230→24 V step-down</button><button data-lab-preset="step-up">230→400 V step-up</button><button data-lab-preset="isolation">1:1 izolasyon</button><button data-lab-preset="freq-drop">Frekansı düşür</button><button data-lab-preset="no-load">Boşta deney (%0 yük)</button></div>'+
 '<div class="lab-workbench"><section class="lab-controls"><h3>Parametreler</h3>'+
 select('Çalışma seçimi','mode',s.mode,[['step-down','Step-down'],['step-up','Step-up'],['isolation','1:1 izolasyon'],['custom','Serbest']])+
 field('Primer sarım','n1',s.n1,10,10000,1,'tur')+field('Sekonder sarım','n2',s.n2,10,10000,1,'tur')+field('Giriş gerilimi','vin',s.vin,0,1000,1,'V RMS')+field('Frekans','freq',s.freq,10,400,1,'Hz')+
 field('Anma gücü','ratedVA',s.ratedVA,10,100000,10,'VA')+field('Yük','loadPct',s.loadPct,0,150,1,'%')+field('Güç katsayısı','pf',s.pf,.1,1,.01,'cosφ')+field('Anma verimi (cosφ=1)','efficiency',s.efficiency,50,100,.1,'%')+
 field('Regülasyon','regulationPct',s.regulationPct,0,20,.1,'%')+field('Nüve kesiti','coreAreaCm2',s.coreAreaCm2,1,500,.5,'cm²')+field('Bmax','bMax',s.bMax,.2,2.5,.05,'T')+field('Nüve kaybı','coreLossW',s.coreLossW,0,10000,1,'W')+field('Mıknatıslanma akımı','magnetizingPct',s.magnetizingPct,0,25,.1,'%')+
 '</section><section class="lab-visual">'+transformerVisual()+'<div class="lab-live-line"><span>v₁(t): <b data-live-v1>0 V</b></span><span>v₂(t): <b data-live-v2>0 V</b></span></div><div class="lab-ratio-banner" data-transformer-mode></div>'+transformerConversionVisual()+transformerDensityVisual()+transformerPhaseVisual()+transformerGraphs()+transformerPowerVisual()+transformerLossExperiment()+transformerTestVisual(s)+transformerCharacteristicVisual(s)+transformerPhasorVisual(s)+transformerPhasorExperiment()+'<div class="lab-experiment"><h3>Dene ve gözle</h3><ol><li>Tahmin et: N₂ iki katına çıkarsa hangi gerilim değişir? Değeri değiştir ve grafiği karşılaştır.</li><li>Boşta deneyini aç: sekonder akımı sıfırken giriş gücüne bak. Sonra yükü artır ve bakır kaybını karşılaştır.</li><li>Yükü artır: regülasyon gerilim düşümünü büyütür.</li><li>Frekansı yarıya indir: akının büyüklüğünü ve doyum uyarısını gözle. Gerilim sabitse akı yaklaşık iki katına çıkar.</li><li>Step-up/down arasında geç: gerilim-akım ilişkisini karşılaştır.</li></ol></div></section><section class="lab-readout"><h3>Canlı sonuçlar</h3><div class="lab-meter-grid" data-transformer-meters></div><div class="lab-warning" data-transformer-warning></div></section></div>'+
 '<section class="lab-theory"><h3>Önemli bilgiler</h3><div class="lab-theory-grid"><article><b>Dönüşüm oranı</b><p>V₂/V₁≈N₂/N₁. N₂>N₁ step-up, N₂<N₁ step-down.</p></article><article><b>Akım ilişkisi</b><p>Gerilim yükselirken idealde akım azalır; güç yaklaşık korunur.</p></article><article><b>Faraday / nüve</b><p>Φmax≈V/(4,44·f·N). Frekans düşerse doyum riski artar.</p></article><article><b>Yük ve verim</b><p>Bakır+nüve kayıpları giriş gücünü artırır; yükte çıkış gerilimi düşebilir.</p></article></div></section></div>';
}
function motorTemplate(){
 const s=state.motor;
 return '<div class="lab-page"><header class="lab-page-head"><button data-tutorial-lab-back>← Laboratuvarlar</button><div><span>ELEKTRİK MAKİNELERİ</span><h2>Motorlar Laboratuvarı</h2><p>Asenkron, senkron ve DC motorların temel parametrelerini karşılaştır.</p></div><button class="lab-run" data-lab-sim-toggle>▶ Simülasyonu başlat</button></header>'+
 '<div class="lab-safety">Sanal eğitim alanıdır; gerçek motor/şebeke bağlantısını tek başınıza denemeyin.</div>'+
 '<div class="lab-preset-row"><b>Hazır deney:</b><button data-lab-preset="motor-nominal">50 Hz · 4 kutup</button><button data-lab-preset="motor-vf">25 Hz · V/f sabit</button><button data-lab-preset="motor-overload">%120 yük</button><button data-lab-preset="motor-reverse">Yönü tersle</button><button data-lab-preset="motor-sync">Senkron</button><button data-lab-preset="motor-dc">DC</button></div>'+
 '<div class="lab-workbench"><section class="lab-controls"><h3>Parametreler</h3>'+
 select('Motor tipi','type',s.type,[['induction','3~ asenkron'],['synchronous','3~ senkron'],['dc','DC motor']])+field('Uygulanan gerilim','voltage',s.voltage,0,1000,1,'V')+field('Anma gerilimi','ratedVoltage',s.ratedVoltage,12,1000,1,'V')+
 field('Frekans','freq',s.freq,5,200,1,'Hz','motor-ac-only')+select('Kutup sayısı','poles',s.poles,[['2','2'],['4','4'],['6','6'],['8','8'],['10','10'],['12','12']],'motor-ac-only')+select('Bağlantı','connection',s.connection,[['star','Yıldız Y'],['delta','Üçgen Δ']],'motor-ac-only')+
 field('Güç katsayısı','pf',s.pf,.1,1,.01,'cosφ','motor-ac-only')+field('Tam yük kayması','slipPct',s.slipPct,0,15,.1,'%','motor-induction-only')+field('Anma mekanik gücü','ratedKW',s.ratedKW,.05,1000,.05,'kW')+field('Mekanik yük (asenkron: anma torku)','loadPct',s.loadPct,0,150,1,'%')+field('Verim','efficiency',s.efficiency,40,100,.1,'%')+
 select('Dönüş yönü','direction',s.direction,[['cw','CW'],['ccw','CCW']])+field('Alan akısı','fieldPct',s.fieldPct,20,150,1,'%','motor-dc-only')+field('Anma devri','ratedSpeed',s.ratedSpeed,100,10000,10,'rpm','motor-dc-only')+
 '</section><section class="lab-visual"><div class="motor-graphic">'+motorCutaway()+'<div class="motor-speed"><strong data-motor-rpm>0</strong><span>rpm</span></div></div><div style="padding:8px 10px;border:1px solid #bddce4;border-radius:8px;color:#23444e;font-size:12px;line-height:1.45" data-field-legend></div><div class="lab-ratio-banner" data-motor-status></div>'+motorLoadVisual()+motorLoadExperiment()+motorPhaseVisual()+motorStartingVisual(s)+motorPowerVisual()+motorTorqueSlipVisual(s)+'<div class="lab-experiment"><h3>Dene ve gözle</h3><ol><li>50 Hz/4 kutupta nₛ=1500 rpm.</li><li>Önce tahmin et: yükü artırınca mil hızı artar mı? Grafikten kaymayı ve torku karşılaştır.</li><li>25 Hz’e inerken gerilimi de yarıya indir: V/f sabit kalır. Aynı yük torkunda hız ve mekanik güç azalır.</li><li>Yıldız/üçgen faz gerilimini karşılaştır.</li><li>DC motorda armatür gerilimi ve alan akısını değiştir.</li></ol></div></section><section class="lab-readout"><h3>Canlı sonuçlar</h3><div class="lab-meter-grid" data-motor-meters></div><div class="lab-warning" data-motor-warning></div></section></div>'+
 '<section class="lab-theory"><h3>Motorlarda temel kavramlar</h3><div class="lab-theory-grid"><article><b>Asenkron</b><p>nₛ=120·f/p; rotor nₛ’den biraz yavaştır, fark kaymadır.</p></article><article><b>Senkron</b><p>Rotor döner alanla kilitlenir; kararlı durumda kayma sıfırdır.</p></article><article><b>Yıldız / üçgen</b><p>Yıldızda faz gerilimi Uhat/√3, üçgende Uhat’tır.</p></article><article><b>V/f kontrolü</b><p>Frekansla gerilimi orantılı azaltmak manyetik akıyı yaklaşık sabit tutar.</p></article><article><b>Tork</b><p>T≈9550·P(kW)/n(rpm).</p></article><article><b>DC motor</b><p>Armatür gerilimi ve alan akısı hız-tork dengesini belirler.</p></article></div></section></div>';
}
function read(panel,target){panel.querySelectorAll('[data-lab-field]').forEach(el=>{target[el.dataset.labField]=el.tagName==='SELECT'?el.value:num(el.value,target[el.dataset.labField])})}
function set(panel,k,v){const el=panel.querySelector('[data-lab-field="'+k+'"]');if(el)el.value=v}
function updateT(panel){
 read(panel,state.transformer);const r=calcTransformer(state.transformer);state.transformer.last=r;updateTransformerConversion(panel,r);updateTransformerDensity(panel,r,state.transformer);updateTransformerPower(panel,r);updateTransformerLossExperiment(panel,r,state.transformer);updateTransformerTest(panel,state.transformer);updateTransformerCharacteristic(panel,state.transformer);updateTransformerPhasors(panel,state.transformer);updateTransformerPhasorExperiment(panel,state.transformer);
 const plot=transformerPlot(r);panel.querySelector('[data-wave-v1]').setAttribute('points',plot.primary);panel.querySelector('[data-wave-v2]').setAttribute('points',plot.secondary);panel.querySelector('[data-wave-flux]').setAttribute('points',plot.flux);panel.querySelector('[data-voltage-scale]').textContent='Tepe ölçeği ±'+fmt(plot.voltagePeak,1)+' V';panel.querySelector('[data-flux-scale]').textContent='Tepe ölçeği ±'+fmt(plot.fluxPeak*1000,3)+' mWb';updateTransformerFrame(panel,r,state.transformer.phase);
 panel.querySelector('[data-t-n1]').textContent=fmt(r.n1,0)+' tur';panel.querySelector('[data-t-n2]').textContent=fmt(r.n2,0)+' tur';
 const mode=r.actualMode==='step-up'?'STEP-UP · yükseltici':r.actualMode==='step-down'?'STEP-DOWN · düşürücü':'1:1 · izolasyon';
 panel.querySelector('[data-transformer-mode]').innerHTML='<b>'+mode+'</b><span>N₂/N₁='+fmt(r.ratio,3)+' · '+fmt(r.vin,1)+' V → '+fmt(r.v2,1)+' V</span>';
 panel.querySelector('[data-transformer-meters]').innerHTML=[
  meter('Sekonder ideal',fmt(r.v2Ideal,2),'V'),meter('Sekonder yüklü',fmt(r.v2,2),'V',r.overload?'warn':''),
  meter('Primer akımı',fmt(r.i1,3),'A'),meter('Sekonder akımı',fmt(r.i2,3),'A'),meter('Çıkış görünür güç',fmt(r.soutVA,1),'VA'),meter('Çıkış aktif güç',fmt(r.poutW,1),'W'),
  meter('Giriş aktif güç',fmt(r.pinW,1),'W'),meter('Toplam kayıp',fmt(r.totalLoss,1),'W'),meter('Demir kaybı',fmt(r.coreLoss,2),'W'),meter('Bakır kaybı',fmt(r.copperLoss,2),'W'),meter('Giriş görünür güç',fmt(r.sinVA,1),'VA'),meter('Giriş güç katsayısı',fmt(r.inputPF,3)),meter('Hesaplanan çalışma verimi',fmt(r.actualEfficiency,1),'%'),meter('Gerilim düşümü',fmt(r.regulationActual,2),'%'),
  meter('Φ max',fmt(r.phiMax*1000,3),'mWb'),meter('Akı yoğunluğu B',fmt(r.fluxDensity,3),'T',r.saturation?'danger':''),meter('Mıknatıslanma',fmt(r.magI,3),'A')
 ].join('');
 const w=[];if(r.vin===0)w.push('Besleme yok: enerji aktarımı yok.');if(r.lossBudgetConflict)w.push('⚠ Anma verimi ve girilen demir kaybı birbiriyle uyumsuz; bakır kaybı bütçesi sıfırla sınırlandı.');if(r.saturation)w.push('⚠ Nüve doyum riski: B='+fmt(r.fluxDensity,2)+' T > Bmax='+fmt(r.bMax,2)+' T.');if(r.overload)w.push('⚠ Yük %100’ü aşıyor.');if(!w.length)w.push('✓ Çalışma noktası ayarlanan sınırlar içinde.');
 panel.querySelector('[data-transformer-warning]').innerHTML=w.join('<br>');panel.querySelector('[data-lab-sim-toggle]').textContent=state.transformer.running?'■ Simülasyonu durdur':'▶ Simülasyonu başlat';
}
function updateM(panel){
 read(panel,state.motor);const r=calcMotor(state.motor),s=state.motor;
 if(s.last?.type!==r.type){s.angle=0;s.fieldAngle=0;}
 s.last=r;const dc=r.type==='dc';updateMotorLoad(panel,r);updateMotorLoadExperiment(panel,r);updateMotorPhase(panel,r,s.fieldAngle);updateMotorStarting(panel,state.motor);updateMotorPower(panel,state.motor);updateMotorTorqueSlip(panel,state.motor);
 updateMotorCutaway(panel,r,s);
 panel.querySelector('[data-field-legend]').textContent=r.voltage===0?'Besleme yok: motor güç üretmez.':r.operatingPointValid===false?'N/S kutupları dönebilir; rotor için bu ayarlarda güvenilir hız tahmini yok.':dc?'DC motor: stator alanı dönmez; sarı çizgi mili gösterir.':(r.type==='synchronous'?'N/S kutupları ve mil aynı hızla döner.':'N/S kutupları milden hızlı döner. Hız farkı kaymadır: '+fmt(r.synchronousSpeed-r.speed,1)+' dev/dk.')+' Yavaşlatılmış gösterim (1/50).';
 panel.querySelectorAll('.motor-ac-only').forEach(x=>x.hidden=dc);panel.querySelectorAll('.motor-induction-only').forEach(x=>x.hidden=r.type!=='induction');panel.querySelectorAll('.motor-dc-only').forEach(x=>x.hidden=!dc);
 panel.querySelector('[data-motor-rpm]').textContent=fmt(r.speed,0);
 panel.querySelector('[data-motor-status]').innerHTML='<b>'+(r.type==='induction'?'3~ ASENKRON':r.type==='synchronous'?'3~ SENKRON':'DC MOTOR')+'</b><span>'+fmt(r.poutKW,2)+' kW · '+r.direction.toUpperCase()+'</span>';
 panel.querySelector('[data-motor-meters]').innerHTML=[
  r.synchronousSpeed!=null?meter('Senkron hız nₛ',fmt(r.synchronousSpeed,0),'rpm'):'',meter('Mil hızı',fmt(r.speed,0),'rpm'),r.slipPct!=null?meter('Kayma',fmt(r.slipPct,2),'%'):'',
  meter(dc?'Armatür akımı':'Hat akımı',fmt(r.current,2),'A'),meter('Mil torku',fmt(r.torque,2),'N·m'),meter('Çıkış gücü',fmt(r.poutKW,3),'kW'),meter('Giriş gücü',fmt(r.pinKW,3),'kW'),
  !dc?meter('Faz gerilimi',fmt(r.phaseVoltage,1),'V'):'',!dc?meter('V/f',fmt(r.vf,2),'V/Hz',r.overFlux?'danger':''):'',!dc?meter('V/f bağıl',fmt(r.vfRel*100,0),'%'):'',dc?meter('Alan akısı',fmt(r.fieldPct,0),'%'):'',meter('Yük',fmt(r.loadPct,0),'%',(r.overload||r.status==='overload')?'warn':'')
 ].join('');
 const w=[];if(r.status==='unpowered')w.push('Besleme yok: durgun eğitim modeli.');if(r.overload||r.status==='overload')w.push('⚠ Aşırı mekanik yük.');if(r.overFlux||r.status==='over-flux')w.push('⚠ V/f yüksek: doyum/ısınma riski.');if(r.underFlux||r.status==='under-flux')w.push('⚠ V/f düşük: kullanılabilir tork azalabilir.');if(r.voltage>0&&r.operatingPointValid===false)w.push('⚠ Eğitim modeli dışında: kararlı hız, tork ve akım hesaplanmadı.');if(r.status==='field-weakening')w.push('ℹ DC alan zayıflatma: hız artabilir, tork kapasitesi azalır.');if(!w.length)w.push('✓ Eğitim modeli normal çalışma bölgesinde.');
 panel.querySelector('[data-motor-warning]').innerHTML=w.join('<br>');panel.querySelector('[data-lab-sim-toggle]').textContent=state.motor.running?'■ Simülasyonu durdur':'▶ Simülasyonu başlat';
}
function preset(panel,n){
 if(active==='transformer'){
  const s=state.transformer;if(n==='step-down')Object.assign(s,{mode:'step-down',n1:1000,n2:104,vin:230,freq:50,loadPct:60,coreAreaCm2:20});if(n==='step-up')Object.assign(s,{mode:'step-up',n1:500,n2:870,vin:230,freq:50,loadPct:60,coreAreaCm2:25});if(n==='isolation')Object.assign(s,{mode:'isolation',n1:800,n2:800,vin:230,freq:50,loadPct:50});if(n==='freq-drop')Object.assign(s,{mode:'custom',n1:500,n2:250,vin:230,freq:25,loadPct:40,coreAreaCm2:20,bMax:1.5});if(n==='no-load')s.loadPct=0;Object.keys(T0).forEach(k=>set(panel,k,s[k]));updateT(panel);
 }else{
  const s=state.motor;if(n==='motor-nominal')Object.assign(s,{type:'induction',voltage:400,ratedVoltage:400,freq:50,poles:4,loadPct:75,ratedKW:2.2,efficiency:88,pf:.82,slipPct:4,connection:'star',direction:'cw'});if(n==='motor-vf')Object.assign(s,{type:'induction',voltage:200,ratedVoltage:400,freq:25,poles:4,loadPct:70});if(n==='motor-overload')Object.assign(s,{type:'induction',voltage:400,freq:50,poles:4,loadPct:120});if(n==='motor-reverse')s.direction=s.direction==='cw'?'ccw':'cw';if(n==='motor-sync')Object.assign(s,{type:'synchronous',voltage:400,ratedVoltage:400,freq:50,poles:4,loadPct:70,ratedKW:3,efficiency:92,pf:.9});if(n==='motor-dc')Object.assign(s,{type:'dc',voltage:230,ratedVoltage:230,loadPct:70,ratedKW:1.5,efficiency:86,fieldPct:100,ratedSpeed:1500,direction:'cw'});Object.keys(M0).forEach(k=>set(panel,k,s[k]));updateM(panel);
 }
}
function modePreset(panel,v){const s=state.transformer;s.mode=v;if(v==='step-down'){s.n1=1000;s.n2=104}if(v==='step-up'){s.n1=500;s.n2=870}if(v==='isolation'){s.n1=800;s.n2=800}set(panel,'n1',s.n1);set(panel,'n2',s.n2);updateT(panel)}
// LAB12: structured, local-only experiments. No names, dates, or free text.
const NOTEBOOK_KEY='dts-lab-notebook-v1',NOTEBOOK_LIMIT=20;
const NOTEBOOK_FIELDS={transformer:['mode','n1','n2','vin','freq','ratedVA','loadPct','pf','efficiency','regulationPct','coreAreaCm2','bMax','coreLossW','magnetizingPct'],motor:['type','voltage','ratedVoltage','freq','poles','loadPct','ratedKW','efficiency','pf','slipPct','connection','direction','fieldPct','ratedSpeed']};
const NOTEBOOK_ENUMS={mode:['step-down','step-up','isolation','custom'],type:['induction','synchronous','dc'],connection:['star','delta'],direction:['cw','ccw']};
const NOTEBOOK_METRICS={transformer:{v2:['Sekonder gerilimi','V RMS'],i2:['Sekonder akımı','A RMS'],pinW:['Giriş aktif gücü','W'],poutW:['Çıkış aktif gücü','W'],coreLoss:['Demir kaybı','W'],copperLoss:['Bakır kaybı','W'],actualEfficiency:['Verim','%']},motor:{speed:['Mil hızı','dev/dk'],torque:['Mil torku','N·m'],current:['Model akımı','A'],poutKW:['Mil çıkış gücü','kW'],pinKW:['Model giriş gücü','kW'],slipPct:['Kayma','%']}};
const PREDICTIONS={increase:'Artar',decrease:'Azalır',same:'Değişmez'};
function experimentSnapshot(kind,raw={}){
 if(!Object.hasOwn(NOTEBOOK_FIELDS,kind)||!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const defaults=kind==='transformer'?T0:M0,inputs={};
 for(const k of NOTEBOOK_FIELDS[kind]){const value=raw[k]??defaults[k],v=k==='poles'&&typeof value==='string'&&['2','4','6','8','10','12'].includes(value)?Number(value):value;if(Object.hasOwn(NOTEBOOK_ENUMS,k)){if(!NOTEBOOK_ENUMS[k].includes(v))return null;}else if(typeof v!=='number'||!Number.isFinite(v)||Math.abs(v)>1e8)return null;inputs[k]=v;}
 const r=kind==='transformer'?calcTransformer(inputs):calcMotor(inputs),values={};
 for(const k of Object.keys(NOTEBOOK_METRICS[kind]))values[k]=Number.isFinite(r[k])?r[k]:null;
 return {kind,model:kind==='motor'?r.type:'transformer-main',inputs,values};
}
function compareExperiment(before,after,metric,prediction){
 if(!before||!after||before.kind!==after.kind||before.model!==after.model||!Object.hasOwn(NOTEBOOK_METRICS,before.kind)||!Object.hasOwn(NOTEBOOK_METRICS[before.kind],metric)||!Object.hasOwn(PREDICTIONS,prediction))return null;
 const x=before.values?.[metric],y=after.values?.[metric];if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 const delta=y-x,observation=Math.abs(delta)<=1e-8*Math.max(1,Math.abs(x),Math.abs(y))?'same':delta>0?'increase':'decrease';
 return {before,after,metric,prediction,observation,delta,matches:prediction===observation};
}
function canonicalExperiment(record){
 if(!record||typeof record!=='object')return null;
 const before=experimentSnapshot(record.before?.kind,record.before?.inputs),after=experimentSnapshot(record.after?.kind,record.after?.inputs),canonical=compareExperiment(before,after,record.metric,record.prediction);
 // Strict versioned format: don't trust calculated values or arbitrary metadata from storage.
 return canonical&&JSON.stringify(canonical)===JSON.stringify(record)?canonical:null;
}
function encodeExperiments(records){try{if(!Array.isArray(records)||records.length>NOTEBOOK_LIMIT||!records.every(r=>canonicalExperiment(r)))return null;return JSON.stringify({version:1,records});}catch{return null;}}
function decodeExperiments(raw){try{if(raw===null)return [];if(typeof raw!=='string'||raw.length>100000)return null;const value=JSON.parse(raw);if(!value||value.version!==1||Object.keys(value).length!==2||!Array.isArray(value.records)||value.records.length>NOTEBOOK_LIMIT)return null;const records=value.records.map(canonicalExperiment);return records.every(Boolean)?records:null;}catch{return null;}}
function mergeExperiments(records,raw){const imported=typeof raw==='string'?decodeExperiments(raw):null;if(!imported?.length||!encodeExperiments(records))return null;const merged=[...records,...imported];return encodeExperiments(merged)?merged:null;}
function removeExperiment(records,index){if(!encodeExperiments(records)||!Number.isInteger(index)||index<0||index>=records.length)return null;return records.filter((_,i)=>i!==index);}
let notebookDraft=null,notebookSelectionRaw=null,notebookImport=null,notebookImportToken=0;
function clearNotebookImport(){notebookImport=null;notebookImportToken++;}

function readNotebook(){try{const storage=root.localStorage;if(!storage||typeof storage.getItem!=='function')return {error:'Yerel saklama kullanılamıyor.'};const raw=storage.getItem(NOTEBOOK_KEY),records=decodeExperiments(raw);return records===null?{error:'Deney defteri bozuk veya uyumsuz; mevcut kayıt korunuyor.'}:{records,raw};}catch{return {error:'Yerel saklama kullanılamıyor.'};}}
function notebookTemplate(kind){const options=Object.entries(NOTEBOOK_METRICS[kind]).map(([k,m])=>'<option value="'+k+'">'+m[0]+' ('+m[1]+')</option>').join('');return '<section class="lab-theory" aria-label="Öğrenci deney defteri"><h3>Deney defteri — Tahmin, gözlem, sonuç</h3><p>Ölçümü ve tahminini seç, başlangıcı kaydet, bir parametreyi değiştir, sonucu karşılaştır. Sanal ana model ölçümleri; kişisel bilgi girilmez. Bu tarayıcıda en fazla 20 deney saklanır.</p><label>Ölçüm <select data-notebook-metric>'+options+'</select></label> <label>Tahmin <select data-notebook-prediction><option value="decrease">Azalır</option><option value="increase">Artar</option><option value="same">Değişmez</option></select></label> <button type="button" data-notebook-start>Başlangıç ve tahmini kaydet</button> <button type="button" data-notebook-save disabled>Sonucu karşılaştır ve sakla</button> <button type="button" data-notebook-cancel disabled>Tahmini iptal et</button><p data-notebook-status role="status" aria-live="polite"></p><p data-notebook-baseline></p><div data-notebook-records style="overflow-x:auto"></div><details><summary>Deney kayıtlarını yönet</summary><p>Silme yalnız seçili deneyi etkiler. JSON dosyası iki laboratuvarın kayıtlarını içerir. İçe aktarma mevcut kayıtları değiştirmeden sona ekler; toplam sınır 20. Aynı deney tekrar eklenebilir.</p><label>Silinecek deney <select data-notebook-select><option value="">Deney seçin</option></select></label> <label><input type="checkbox" data-notebook-confirm-delete> Seçili deneyi silmeyi onaylıyorum</label> <button type="button" data-notebook-delete>Seçili deneyi sil</button> <button type="button" data-notebook-export>JSON dışa aktar</button><p><label>Yerel JSON dosyası <input type="file" accept=".json,application/json" data-notebook-import-file></label></p><p data-notebook-import-preview role="status" aria-live="polite"></p><button type="button" data-notebook-import-apply disabled>Önizlenen kayıtları ekle</button> <button type="button" data-notebook-import-cancel disabled>Aktarımı iptal et</button></details></section>';}
function renderNotebook(panel,message){
 const status=panel.querySelector('[data-notebook-status]'),table=panel.querySelector('[data-notebook-records]');if(!status||!table)return;
 const result=readNotebook(),draft=notebookDraft?.before.kind===active?notebookDraft:null;
 renderNotebookManagement(panel,result);
 const baseline=panel.querySelector('[data-notebook-baseline]');if(baseline){const metric=draft&&NOTEBOOK_METRICS[active][draft.metric];baseline.textContent=metric?'Başlangıç: '+metric[0]+' '+fmt(draft.before.values[draft.metric],6)+' '+metric[1]+' · Tahmin: '+PREDICTIONS[draft.prediction]:'';}
 panel.querySelector('[data-notebook-save]').disabled=!draft||!!result.error;panel.querySelector('[data-notebook-cancel]').disabled=!draft;panel.querySelector('[data-notebook-start]').disabled=!!draft||!!result.error;panel.querySelector('[data-notebook-metric]').disabled=!!draft;panel.querySelector('[data-notebook-prediction]').disabled=!!draft;
 status.textContent=result.error||message||(draft?'Başlangıç kaydedildi. Parametreyi değiştirip sonucu karşılaştır.':'Ölçüm ve tahmin seçerek yeni deney başlat.');
 if(result.error){table.textContent='Kayıtlar okunamadı; veri değiştirilmedi.';return;}
 const records=result.records.filter(r=>r.before.kind===active);if(!records.length){table.textContent='Henüz kayıtlı deney yok.';return;}
 table.innerHTML='<table><caption>Kaydedilen sanal ölçümler ('+records.length+')</caption><thead><tr><th scope="col">Ölçüm</th><th scope="col">Başlangıç</th><th scope="col">Sonuç</th><th scope="col">Fark</th><th scope="col">Tahmin</th><th scope="col">Gözlem</th><th scope="col">Değerlendirme</th></tr></thead><tbody>'+records.map(r=>{const [label,unit]=NOTEBOOK_METRICS[active][r.metric];return '<tr><th scope="row">'+label+' ('+unit+')</th><td>'+fmt(r.before.values[r.metric],6)+'</td><td>'+fmt(r.after.values[r.metric],6)+'</td><td>'+fmt(r.delta,6)+'</td><td>'+PREDICTIONS[r.prediction]+'</td><td>'+PREDICTIONS[r.observation]+'</td><td>'+(r.matches?'Tahmin uyumlu':'Tahmin farklı')+'</td></tr>';}).join('')+'</tbody></table>'+records.map(notebookDetails).join('');
}
const NOTEBOOK_INPUT_NAMES={mode:'Çalışma seçimi',n1:'Primer sarım',n2:'Sekonder sarım',vin:'Giriş gerilimi',freq:'Frekans',ratedVA:'Anma gücü',loadPct:'Yük (%)',pf:'Güç katsayısı',efficiency:'Verim ayarı (%)',regulationPct:'Regülasyon (%)',coreAreaCm2:'Nüve kesiti',bMax:'Bmax',coreLossW:'Nüve kaybı',magnetizingPct:'Mıknatıslanma (%)',type:'Motor tipi',voltage:'Besleme gerilimi',ratedVoltage:'Anma gerilimi',poles:'Kutup sayısı',ratedKW:'Anma gücü (kW)',slipPct:'Anma kayması (%)',connection:'Bağlantı',direction:'Yön',fieldPct:'Alan akısı (%)',ratedSpeed:'Anma devri'};
function notebookDetails(record,index){
 const metricRows=Object.entries(NOTEBOOK_METRICS[record.before.kind]).map(([key,[label,unit]])=>'<tr><th scope="row">'+label+' ('+unit+')</th><td>'+fmt(record.before.values[key],6)+'</td><td>'+fmt(record.after.values[key],6)+'</td></tr>').join('');
 const inputRows=Object.entries(record.before.inputs).filter(([k,v])=>v!==record.after.inputs[k]).map(([k,v])=>'<tr><th scope="row">'+NOTEBOOK_INPUT_NAMES[k]+'</th><td>'+v+'</td><td>'+record.after.inputs[k]+'</td></tr>').join('');
 return '<details data-notebook-details><summary>Deney '+(index+1)+' — tüm ölçümler ve değişen ayarlar</summary><table><caption>Tüm sanal ölçümler</caption><thead><tr><th scope="col">Ölçüm</th><th scope="col">Başlangıç</th><th scope="col">Sonuç</th></tr></thead><tbody>'+metricRows+'</tbody></table>'+(inputRows?'<table><caption>Değiştirilen ayarlar</caption><thead><tr><th scope="col">Parametre</th><th scope="col">Başlangıç</th><th scope="col">Sonuç</th></tr></thead><tbody>'+inputRows+'</tbody></table>':'<p>Ayar değişikliği yok.</p>')+'</details>';
}
function renderNotebookManagement(panel,data){
 const select=panel.querySelector('[data-notebook-select]'),confirm=panel.querySelector('[data-notebook-confirm-delete]'),preview=panel.querySelector('[data-notebook-import-preview]');
 if(!select||!confirm||!preview)return;
 notebookSelectionRaw=data.raw;
 select.innerHTML='<option value="">Deney seçin</option>'+(data.records||[]).map((r,i)=>r.before.kind===active?'<option value="'+i+'">Deney '+(i+1)+' — '+NOTEBOOK_METRICS[active][r.metric][0]+' ('+fmt(r.after.values[r.metric],6)+')</option>':'').join('');select.value='';confirm.checked=false;
 select.disabled=confirm.disabled=panel.querySelector('[data-notebook-delete]').disabled=!!data.error||!(data.records||[]).some(r=>r.before.kind===active);
 panel.querySelector('[data-notebook-export]').disabled=!!data.error||!data.records?.length;
 panel.querySelector('[data-notebook-import-file]').disabled=!!data.error;
 const ready=!!notebookImport&&!data.error;
 panel.querySelector('[data-notebook-import-apply]').disabled=!ready;panel.querySelector('[data-notebook-import-cancel]').disabled=!ready;
 preview.textContent=ready?notebookImport.count+' deney eklenmeye hazır. Onaydan sonra toplam '+(data.records.length+notebookImport.count)+' kayıt.':'İçe aktarım henüz seçilmedi.';
}
function storeNotebookRecords(records,expectedRaw){const raw=encodeExperiments(records);if(!raw)return false;try{const storage=root.localStorage;if(storage.getItem(NOTEBOOK_KEY)!==expectedRaw)return false;storage.setItem(NOTEBOOK_KEY,raw);return storage.getItem(NOTEBOOK_KEY)===raw;}catch{return false;}}
async function notebookFileSelected(panel,input){
 clearNotebookImport();const token=notebookImportToken,kind=active,file=input.files?.[0];input.value='';const data=readNotebook();renderNotebook(panel);
 if(data.error||!file)return;
 const fail=msg=>{if(token===notebookImportToken&&active===kind&&!panel.hidden)renderNotebook(panel,msg);};
 if(typeof file.text!=='function'||!Number.isFinite(file.size)||file.size<1||file.size>100000){fail('JSON dosyası okunamadı veya boyut sınırını aşıyor.');return;}
 try{const raw=await file.text();if(token!==notebookImportToken||active!==kind||panel.hidden)return;const current=readNotebook();if(current.error||current.raw!==data.raw){fail('Kayıtlar değişti; dosyayı yeniden seçin.');return;}const merged=mergeExperiments(current.records,raw);if(!merged){fail('JSON bozuk, uyumsuz, boş veya 20 kayıt sınırını aşıyor.');return;}notebookImport={raw,expectedRaw:current.raw,count:merged.length-current.records.length};renderNotebook(panel,'Önizleme hazır. Henüz kayıt değiştirilmedi.');}catch{fail('JSON dosyası okunamadı.');}
}
function notebookManagementAction(panel,action){
 if(action==='import-cancel'){clearNotebookImport();renderNotebook(panel,'Aktarım iptal edildi.');return;}
 const data=readNotebook();if(data.error){clearNotebookImport();renderNotebook(panel);return;}
 if(action==='delete'){
  const select=panel.querySelector('[data-notebook-select]'),confirm=panel.querySelector('[data-notebook-confirm-delete]');
  if(!confirm.checked||!/^\d+$/.test(select.value)){panel.querySelector('[data-notebook-status]').textContent='Önce deney seçin ve silmeyi onaylayın.';return;}
  if(data.raw!==notebookSelectionRaw){clearNotebookImport();renderNotebook(panel,'Kayıtlar değişti; yeniden seçim yapın.');return;}
  const index=Number(select.value),record=data.records[index],next=removeExperiment(data.records,index);
  if(!next||record?.before.kind!==active){renderNotebook(panel,'Seçim geçersiz; veri değiştirilmedi.');return;}
  if(!storeNotebookRecords(next,data.raw)){renderNotebook(panel,'Kayıt saklanamadı; silme tamamlanmadı.');return;}
  clearNotebookImport();renderNotebook(panel,'Silindi. Diğer deneyler korundu.');return;
 }
 if(action==='import-apply'){
  if(!notebookImport)return;
  if(data.raw!==notebookImport.expectedRaw){clearNotebookImport();renderNotebook(panel,'Kayıtlar değişti; dosyayı yeniden seçin.');return;}
  const next=mergeExperiments(data.records,notebookImport.raw);if(!next){clearNotebookImport();renderNotebook(panel,'Aktarım geçersiz; veri değiştirilmedi.');return;}
  if(!storeNotebookRecords(next,data.raw)){renderNotebook(panel,'Kayıt saklanamadı; aktarım tamamlanmadı.');return;}
  clearNotebookImport();renderNotebook(panel,'Aktarıldı. Önceki deneyler korundu.');return;
 }
 if(action==='export'){
  const raw=encodeExperiments(data.records);if(!raw||!data.records.length)return;
  let url,link;try{url=root.URL.createObjectURL(new root.Blob([raw],{type:'application/json'}));link=root.document.createElement('a');link.setAttribute('href',url);link.setAttribute('download','dts-lab-deneyleri.json');root.document.body.appendChild(link);link.click();renderNotebook(panel,'Dışa aktarım istendi. JSON dosyası tarayıcıya sunuldu.');}catch{renderNotebook(panel,'Dışa aktarım kullanılamıyor.');}finally{link?.remove();if(url)root.setTimeout(()=>root.URL.revokeObjectURL(url),1000);}
 }
}
function notebookAction(panel,action){
 if(action==='cancel'){notebookDraft=null;renderNotebook(panel,'Tahmin iptal edildi.');return;}
 const data=readNotebook();if(data.error){renderNotebook(panel);return;}
 if(action==='start'){if(notebookDraft)return;const before=experimentSnapshot(active,state[active]),metric=panel.querySelector('[data-notebook-metric]').value,prediction=panel.querySelector('[data-notebook-prediction]').value;if(!before||!Object.hasOwn(NOTEBOOK_METRICS[active],metric)||!Object.hasOwn(PREDICTIONS,prediction)||!Number.isFinite(before.values[metric])){renderNotebook(panel,'Bu ölçüm başlangıçta hesaplanamıyor.');return;}notebookDraft={before,metric,prediction};renderNotebook(panel);return;}
 if(action==='save'&&notebookDraft){const {before,metric,prediction}=notebookDraft,record=compareExperiment(before,experimentSnapshot(active,state[active]),metric,prediction);if(!record){renderNotebook(panel,'Aynı model ve hesaplanabilir ölçüm gerekli.');return;}
 if(data.records.length>=NOTEBOOK_LIMIT){renderNotebook(panel,'20 deney sınırına ulaşıldı; eski kayıtlar korunuyor.');return;}
 const raw=encodeExperiments([...data.records,record]);if(!raw){renderNotebook(panel,'Kayıt doğrulanamadı; veri değiştirilmedi.');return;}try{root.localStorage.setItem(NOTEBOOK_KEY,raw);if(root.localStorage.getItem(NOTEBOOK_KEY)!==raw)throw Error('readback');}catch{renderNotebook(panel,'Kayıt saklanamadı; tarayıcı yerel depolamasını kontrol edin.');return;}
 notebookDraft=null;renderNotebook(panel,'Kaydedildi. '+(record.matches?'Tahmin gözlemle uyumlu.':'Tahmini ölçüme göre yeniden değerlendir.'));}
}
const RELEASE="20261203-lab-visual07-release1", RELEASE_LABEL="LAB VISUAL-07 · 2026-12-03 / R1";
function verifyRelease(){const d=root.document,h=d?.querySelector("#tutorialLabHub"),status=d?.querySelector("#labReleaseStatus");if(!h)return false;const ok=h.getAttribute("data-lab-release")===RELEASE;for(const b of h.querySelectorAll("[data-tutorial-lab-open]")){b.disabled=!ok;if(ok)b.removeAttribute("disabled");else b.setAttribute("disabled","");}if(status)status.textContent=ok?RELEASE_LABEL:"LAB HTML ve JavaScript sürümü uyuşmuyor. Yeni paketi ayrı klasöre çıkarıp yeniden başlatın.";return ok;}
function open(name){if(!verifyRelease())return;const panel=root.document?.querySelector('#tutorialLabPanel'),dash=root.document?.querySelector('#tutorialDashboard');if(!panel||!dash||!Object.hasOwn(state,name))return;if(active&&active!==name){state[active].running=false;stopAnimation();}notebookDraft=null;clearNotebookImport();active=name;panel.hidden=false;dash.classList.add('lab-open');panel.innerHTML=(name==='transformer'?transformerTemplate():motorTemplate())+notebookTemplate(name);panel.querySelector('.lab-page-head').insertAdjacentHTML('beforeend','<div class="lab-release-label">'+RELEASE_LABEL+'</div>');name==='transformer'?updateT(panel):updateM(panel);renderNotebook(panel);panel.scrollIntoView({block:'start'});animate()}
function close(){notebookDraft=null;clearNotebookImport();const p=root.document?.querySelector('#tutorialLabPanel'),d=root.document?.querySelector('#tutorialDashboard');state.motor.running=false;state.transformer.running=false;stopAnimation();active='';if(p){p.hidden=true;p.innerHTML=''}d?.classList.remove('lab-open')}
function stopAnimation(){if(raf)root.cancelAnimationFrame?.(raf);raf=0;last=0;}
function animate(){
 if(!active||!state[active]?.running){stopAnimation();return;}
 if(raf||!root.requestAnimationFrame)return;
 const loop=ts=>{
  raf=0;
  const p=root.document?.querySelector('#tutorialLabPanel'),s=state[active];
  if(!p||p.hidden||!s?.running){last=0;return;}
  const dt=last?clamp(ts-last,0,100):0;last=ts;
  if(active==='transformer'&&s.last){const r=s.last;s.phase=(s.phase+transformerPhaseAdvance(r,dt))%(Math.PI*2);updateTransformerFrame(p,r,s.phase);}
  if(active==='motor'&&s.last){const m=motorMotion(s.last,dt);s.angle=(s.angle+m.rotor)%360;s.fieldAngle=(s.fieldAngle+m.field)%360;updateMotorCutawayAngles(p,s);updateMotorPhaseFrame(p,s.last,s.fieldAngle);}
  raf=root.requestAnimationFrame(loop);
 };raf=root.requestAnimationFrame(loop);
}
function motorPhaseStep(panel,reset){
 const s=state.motor,r=s.last;
 if(active!=='motor'||!r||r.type==='dc'||(!reset&&!r.voltage))return;
 s.running=false;stopAnimation();
 if(reset){s.angle=0;s.fieldAngle=0;}
 else{const d=(r.direction==='ccw'?-1:1)*120/r.poles;s.fieldAngle=(s.fieldAngle+d)%360;if(r.operatingPointValid!==false&&r.synchronousSpeed>0)s.angle=(s.angle+d*r.speed/r.synchronousSpeed)%360;}
 updateM(panel);
}
function bind(){const d=root.document;if(!d||d.documentElement.dataset.tutorialLabsBound)return;d.documentElement.dataset.tutorialLabsBound='1';verifyRelease();
 d.addEventListener('click',e=>{const o=e.target.closest?.('[data-tutorial-lab-open]');if(o){e.preventDefault();open(o.dataset.tutorialLabOpen);return}if(e.target.closest?.('[data-tutorial-lab-back]')){e.preventDefault();close();return}if(e.target.closest?.('[data-tutorial-back],[data-open-tutorial]')){close();return}const p=d.querySelector('#tutorialLabPanel');if(!p||p.hidden)return;for(const action of ['delete','export','import-apply','import-cancel'])if(e.target.closest?.('[data-notebook-'+action+']')){notebookManagementAction(p,action);return;}for(const action of ['start','save','cancel'])if(e.target.closest?.('[data-notebook-'+action+']')){notebookAction(p,action);return;}if(transformerPhasorExperimentAction(p,e.target))return;if(transformerDensityAction(p,e.target))return;if(transformerLossExperimentAction(p,e.target))return;if(transformerLearningAction(p,e.target))return;if(motorLoadAction(p,e.target))return;const phaseQuiz=e.target.closest?.('[data-phase-quiz]');if(phaseQuiz){if(active==='motor'&&state.motor.last?.type!=='dc'){const answer=phaseQuiz.dataset.phaseQuiz;const correct=answer==='half';p.querySelectorAll('[data-phase-quiz]').forEach(b=>b.setAttribute('aria-pressed',String(b===phaseQuiz)));p.querySelector('[data-phase-answer]').textContent=correct?'Doğru! nₛ = 120f/P: P iki katına çıkınca mekanik hız yarıya iner.':'Tekrar düşün: nₛ = 120f/P. Frekans değişmiyor, kutup sayısı paydada.';}return;}const phaseReset=e.target.closest?.('[data-phase-reset]'),phaseStep=e.target.closest?.('[data-phase-step]');if(phaseReset||phaseStep){motorPhaseStep(p,!!phaseReset);return;}const s=e.target.closest?.('[data-lab-sim-toggle]');if(s){const st=active==='transformer'?state.transformer:state.motor;st.running=!st.running;active==='transformer'?updateT(p):updateM(p);animate();return}const pr=e.target.closest?.('[data-lab-preset]');if(pr)preset(p,pr.dataset.labPreset)});
 d.addEventListener('change',e=>{const el=e.target.closest?.('[data-notebook-import-file]'),p=d.querySelector('#tutorialLabPanel');if(el&&p&&!p.hidden)void notebookFileSelected(p,el)});
 d.addEventListener('input',e=>{const el=e.target.closest?.('[data-lab-field]');if(!el)return;const p=d.querySelector('#tutorialLabPanel');if(!p||p.hidden)return;if(active==='transformer'){read(p,state.transformer);el.dataset.labField==='mode'?modePreset(p,el.value):updateT(p)}else if(active==='motor')updateM(p)});
}
const api={release:RELEASE,experimentSnapshot,compareExperiment,encodeExperiments,decodeExperiments,mergeExperiments,removeExperiment,calcTransformer,transformerTest,transformerCharacteristic,transformerCharacteristicPlot,transformerPhasors,transformerPowerBalance,calcMotor,motorPowerFlow,motorMotion,motorLoadPlot,motorPhaseFrame,motorPhasePlot,motorStartingComparison,motorTorqueSlip,motorTorqueSlipPlot,transformerMode,transformerFrame,transformerPlot,transformerPhaseAdvance,open,close,state,defaults:{transformer:T0,motor:M0},bind};if(root.document){if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',bind,{once:true});else bind()}return api;
});