(function(root){'use strict';
const M=typeof module==='object'&&module.exports?{di:require('./sensor-lab-sen03-models.js'),rtd:require('./sensor-lab-sen04-models.js'),hsc:require('./sensor-lab-sen08b-models.js'),loop:require('./sensor-lab-sen10-model.js')}:{di:root.Sen03,rtd:root.SEN04,hsc:root.SEN08B,loop:root.SEN10};
const f=(n,u,d=2)=>Number.isFinite(n)?n.toFixed(d)+' '+u:'Geçersiz';
const yes=b=>b?'Var':'Açık';
const groups={
 di:{title:'PNP / NPN · PLC dijital giriş',task:'24 V DC, NO sensör, metal hedef deneyde yakında. Algılama çıkışını ve PLC ortak ucunu ölçün.',blocks:['24 V DC','Sensör BN/BU/BK','PLC DI / COM'],measures:[['q','BK – 0 V',true],['com','COM – 0 V',true],['wire','BK → DI sürekliliği',false],['bit','PLC giriş biti',true]]},
 rtd:{title:'PT100 · Sıcaklık ölçümü',task:'Referans banyo 100 °C. Nominal PT100 ve ideal tel kompanzasyonu. Ölçüm yöntemini ve hata kaynağını ayırt edin.',blocks:['PT100','Bağlantı hattı','RTD modülü'],measures:[['leads','Bağlı tel sayısı',false],['leadR','A / B tel direnci',false],['res','Modülün eşdeğer direnci',true],['temp','Modül sıcaklığı',true],['ref','Referans sıcaklık',true]]},
 loop:{title:'4–20 mA · Burden',task:'Transmitter talebi 20 mA, kaynak 24 V, transmitter minimumu 10 V, kablo 20 Ω. Ampermetre ve yükü kontrol edin.',blocks:['24 V / TX','AI yükü','DMM mA'],measures:[['load','AI yük direnci',false],['burden','DMM burden direnci',false],['series','DMM bağlantı konumu',false],['ma','Seri akım',true],['margin','Gerilim payı',true]]},
 cal:{title:'Kalibratör · SOURCE / SIMULATE',task:'Pasif AI, 250 Ω, 12 mA hedef. Akım üretimi ve harici beslemeli transmitter simülasyonu farklıdır.',blocks:['Besleme alanı','CAL+ / CAL−','Pasif AI'],measures:[['mode','Kalibratör seçili modu',false],['feed','Harici besleme yolu',false],['pol','CAL → AI polaritesi',false],['ma','AI akımı',true],['raw','PLC ham değeri',true]]},
 hsc:{title:'Enkoder · HSC',task:'CPU 1211C, Ia.0–Ia.5. 1000 PPR, kanal frekansı ile kenar sayım hızını karıştırmayın.',blocks:['Enkoder A/B','HSC girişi','PLC sayacı'],measures:[['mode','HSC yapılandırması',false],['freq','A kanalı frekansı',true],['phase','A/B yön bilgisi',true],['limit','Yapılandırma sınırı',false],['count','Doğrulanabilir sayım hızı',true]]}
};
const cases=[];function add(group,id,label,config,required,why){cases.push({group,id,label,config,required,why});}
add('di','pnp','PNP uyumlu bağlantı',{pol:'PNP',com:0,connected:true},['q','com','wire'],'PNP aktif çıkışı +24 V, COM 0 V ve sinyal hattı bağlıdır.');
add('di','npn','NPN uyumlu bağlantı',{pol:'NPN',com:24,connected:true},['q','com','wire'],'NPN aktif çıkışı 0 V, COM +24 V ve sinyal hattı bağlıdır.');
add('di','wrongcom','NPN yanlış COM',{pol:'NPN',com:0,connected:true},['q','com','wire'],'NPN akım çeken çıkış için bu eğitim girişinde COM +24 V olmalıdır.');
add('di','bkopen','PNP BK hattı kopuk',{pol:'PNP',com:0,connected:false},['q','com','wire'],'Sensör çıkışı doğru olsa da BK ile DI arasında süreklilik yoktur.');
add('rtd','two','2 tel: kablo direnci hatası',{wires:2,a:2,b:2},['leads','leadR','temp'],'İki telin toplam 4 Ω direnci nominal PT100 direncine eklenir.');
add('rtd','three','3 tel: eşit olmayan hatlar',{wires:3,a:3,b:1},['leads','leadR','temp'],'İdeal üç tel telafisi eşit direnç varsayar; fark 2 Ω kalır.');
add('rtd','four','4 tel: ideal Kelvin ölçümü',{wires:4,a:3,b:1},['leads','temp'],'İdeal Kelvin ölçümünde gerilim algılama hatlarının direnci ölçüme eklenmez.');
add('rtd','rtdopen','PT100 açık devre',{wires:4,a:3,b:1,open:true},['leads','res'],'Açık ölçüm devresinde geçerli direnç ve sıcaklık hesaplanmaz.');
add('loop','loopok','Normal seri akım ölçümü',{load:250,burden:10,parallel:false},['series','ma','margin'],'Toplam 280 Ω yükte 20 mA için gerilim payı 8,4 V.');
add('loop','burden','Ampermetre burden çok yüksek',{load:250,burden:500,parallel:false},['load','burden','margin'],'770 Ω toplam yük 20 mA için 15,4 V ister; 14 V bütçe yetmez.');
add('loop','load','AI yükü çok yüksek',{load:750,burden:10,parallel:false},['load','burden','margin'],'780 Ω toplam yük gerilim bütçesini aşar; gerçek akım uydurulmaz.');
add('loop','parallel','mA soketi paralel bağlanmış',{load:250,burden:10,parallel:true},['series','ma'],'mA girişini paralel bağlamak doğru ölçüm değildir; model akımı geçersiz sayar.');
add('cal','source','SOURCE: doğru bağlantı',{mode:'source'},['mode','feed','ma'],'SOURCE kendi ideal akım kaynağını kullanır; pasif AI için harici döngü kaynağı gerekmez.');
add('cal','simulate','SIMULATE: doğru bağlantı',{mode:'simulate'},['mode','feed','ma'],'SIMULATE için harici kaynak ve kapalı dönüş gerekir.');
add('cal','nofeed','SIMULATE: besleme yolu açık',{mode:'simulate',cut:true},['mode','feed','ma'],'Harici kaynak yolu açık; kalibratör pasif simülasyonda akım sağlayamaz.');
add('cal','calreverse','SOURCE: CAL uçları ters',{mode:'source',reverse:true},['mode','pol','ma'],'Bu ideal pasif AI modeli ters kaynak bağlantısını reddeder.');
add('hsc','quadok','A/B: ileri, sınır içinde',{rpm:3600,quad:true},['mode','freq','phase'],'60 kHz kanal frekansı 80 kHz sınırı içinde; ideal ×4 240000 kenar/s.');
add('hsc','quadrev','A/B: geri, sınır içinde',{rpm:-3600,quad:true},['mode','freq','phase'],'A/B faz sırası ters; 60 kHz, ideal net sayım −240000/s.');
add('hsc','quadfast','A/B: kanal frekansı aşımı',{rpm:5400,quad:true},['mode','freq','limit'],'90 kHz, quadrature sınırı 80 kHz üzerinde; güvenilir sayım garanti edilmez.');
add('hsc','singlefast','Tek faz: kanal frekansı aşımı',{rpm:6600,quad:false},['mode','freq','limit'],'110 kHz, tek faz sınırı 100 kHz üzerinde; yön de tek fazdan belirlenmez.');
function reading(c,id){const x=c.config;switch(c.group){
 case 'di':{const q=x.pol==='PNP'?24:0, d=M.di.di(q,x.pol,x.com,x.connected);return {q:f(q,'V'),com:f(x.com,'V'),wire:yes(x.connected),bit:d.bit===null?'Geçersiz':String(d.bit)}[id];}
 case 'rtd':{const d=M.rtd.rtd({t:100,...x});return {leads:String(x.wires),leadR:f(x.a,'Ω')+' / '+f(x.b,'Ω'),res:f(d.measured,'Ω',3),temp:f(d.read,'°C'),ref:'100.00 °C'}[id];}
 case 'loop':{const cfg={...M.loop.defaults(),meter:'mA',level:100,pressure:9.80665,load:x.load,burden:x.burden};const w=x.parallel?[...M.loop.base.tx.map(a=>[...a]),['AI+','DMM mA'],['AI−','DMM COM']]:M.loop.ready('tx','mA');const d=M.loop.evaluate(cfg,w);return {load:f(x.load,'Ω'),burden:f(x.burden,'Ω'),series:x.parallel?'Paralel':'Seri',ma:f(d.reading,'mA'),margin:f(d.margin,'V')}[id];}
 case 'cal':{const cfg={...M.loop.defaults(),mode:x.mode,meter:'V'},w=M.loop.ready(x.mode,'V');if(x.cut)w.splice(0,1);if(x.reverse){for(const pair of w){for(let i=0;i<pair.length;i++){if(pair[i]==='CAL+')pair[i]='CAL−';else if(pair[i]==='CAL−')pair[i]='CAL+';}}}const d=M.loop.evaluate(cfg,w);return {mode:x.mode.toUpperCase(),feed:x.mode==='source'?'Harici yol kullanılmıyor':yes(!x.cut),pol:x.reverse?'Ters':'Doğru',ma:f(d.actual,'mA'),raw:Number.isFinite(d.raw)?String(d.raw):'Geçersiz'}[id];}
 case 'hsc':{const d=M.hsc.hsc(1000,x.rpm,x.quad);return {mode:x.quad?'A/B ×4':'Tek faz ×1',freq:f(d.hz/1000,'kHz'),phase:!x.quad?'Yön belirlenemez':x.rpm<0?'B önce':'A önce',limit:f(d.limit/1000,'kHz'),count:d.ok?f(d.counts*Math.sign(x.rpm),'/s',0):'Geçersiz'}[id];}
 default:throw Error('Bilinmeyen grup');}}
const copy=x=>JSON.parse(JSON.stringify(x));
function shuffle(a,rng){a=[...a];for(let i=a.length-1;i>0;i--){let x=rng();if(!Number.isFinite(x)||x<0||x>=1)throw Error('Rastgelelik geçersiz');let j=Math.floor(x*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function make(rng=Math.random){const order=shuffle(cases,rng);let index=0,run=false,done=false,log=[],records=[],options=[];const curr=()=>order[index];const init=()=>{run=false;done=false;log=[];options=shuffle(cases.filter(c=>c.group===curr().group).map(({id,label})=>({id,label})),rng)};init();
 function view(){const g=groups[curr().group];return copy({number:index+1,total:order.length,group:curr().group,title:g.title,task:g.task,blocks:g.blocks,measures:g.measures.map(([id,label,run])=>({id,label,run})),options,run,done,finished:done&&index===order.length-1,log,completed:records.length});}
 function switchRun(v){if(done||typeof v!=='boolean')throw Error('Durum değiştirilemez');run=v;return view();}
 function measure(id){if(done)throw Error('Vaka kilitli');const m=groups[curr().group].measures.find(a=>a[0]===id);if(!m)throw Error('Bilinmeyen ölçüm');if(m[2]!==run)throw Error(m[2]?'RUN gerekli':'STOP gerekli');if(log.length>=80)throw Error('Ölçüm kayıt sınırı');const value=reading(curr(),id);if(typeof value!=='string')throw Error('Ölçüm sonucu yok');log.push({id,label:m[1],value,mode:run?'RUN':'STOP'});return value;}
 function submit(choice){if(done)throw Error('Vaka kilitli');if(!options.some(o=>o.id===choice))throw Error('Geçerli teşhis seçin');const seen=new Set(log.map(x=>x.id));if(seen.size<2)throw Error('En az iki farklı ölçüm gerekli');const c=curr(),correct=choice===c.id,evidence=c.required.every(id=>seen.has(id));const rec={number:index+1,group:c.group,choice,correct,evidence,points:70*Number(correct)+30*Number(evidence),answer:c.label,why:c.why,required:c.required.map(id=>groups[c.group].measures.find(m=>m[0]===id)[1]),log:copy(log)};records.push(rec);done=true;run=false;return copy(rec);}
 function next(){if(!done||index===order.length-1)throw Error('Sonraki vaka yok');index++;init();return view();}
 function report(){if(!done||index!==order.length-1)throw Error('Sınav bitmedi');return copy({version:1,scope:'SEN12B ideal eğitim modelleri',score:records.reduce((s,r)=>s+r.points,0),max:order.length*100,records});}
 return {view,switchRun,measure,submit,next,report};}
const api={make};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN12B=api;
})(globalThis);
