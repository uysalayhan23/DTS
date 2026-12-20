/* SC242-248: correct oscillator TEMRIN source claims without modifying native or locked two-BD139 models. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;
if(!L||L._oscillatorTemrinTruthBatchAE)return;
const rows=[
 ['061',['arduino-bd139','reactor','capacitor'],
  'Hartley osilatöründe geri besleme ne üzerinden alınır?',
  ['Tapli veya manyetik kuplajlı endüktans üzerinden','Colpitts gibi yalnız iki kondansatör bölücüsü üzerinden','Bobin ve transistör simgeleri bağlantısızken doğrudan çıkıştan'],
  'Hartley geri beslemesi endüktiftir. Bu kartta tek bobin, bir kondansatör ve BD139 gösterilir; tap/kuplaj veya tamamlanmış osilatör devresi yoktur.',
  ['Hartley için rezonans tankını ve endüktif geri besleme tap noktasını kavramsal olarak ayır.','Ekrandaki üç parçanın bağlantısız olduğunu gör; buradan ölçülmüş frekans çıkarma.']],
 ['062',['hc49-4mhz-crystal','arduino-bd139','arduino-capacitor-100n'],
  'Kristal osilatörde kararlı bir sinyal üretimi için kristalin yanında ne gerekir?',
  ['Uygun sürücü, geri besleme ve yük şartları','Kristalin bağlantısız durması','Üzerindeki 4 MHz yazısının ölçülmüş çıkış sayılması'],
  'Kuvars kristal frekans seçen rezonatördür; bu kartta bağlantılı sürücü, yük kapasitesi veya ölçülmüş 4 MHz dalga yoktur.',
  ['HC49 kristali, BD139 ve kondansatörü birer katalog referansı olarak tanı.','Kristalin üzerinde yazan değeri gerçek çıkış ölçümüyle karıştırma.']],
 ['063',['lm358p-dip8','resistor','capacitor'],
  'RC faz kaymalı osilatörde salınım için R-C elemanlarına ek olarak ne gerekir?',
  ['Faz ve kazanç koşulunu sağlayan aktif geri besleme çevrimi','Kablolanmadan yalnız LM358P resmine bakmak','Bir direnci tek başına enerji kaynağı olarak saymak'],
  'RC faz kayması tek başına periyodik çıkış değildir. Burada yalnız LM358P, R ve C katalog öğeleri var; bağlantı veya faz/kazanç ölçümü yok.',
  ['RC ağının faz etkisini, aktif yükseltecin gerekli çevrim kazancından ayır.','Bu kartın bağlı üç kademeli RC osilatör şeması olmadığını öğren.']],
 ['064',['lm358p-dip8','resistor','capacitor'],
  'Wien köprü osilatöründe RC köprüsü hangi amaçla kullanılır?',
  ['Uygun frekans çevresinde seçici geri besleme oluşturmak','Harici besleme olmadan kendi başına güç üretmek','Tüm frekanslarda aynı genlik kararlılığını garanti etmek'],
  'Wien köprüsünde seri/paralel RC oranı frekans seçer; aktif kazanç ve genlik denetimi gerekir. Bu kartta ikisi de bağlı ve ölçülmüş değildir.',
  ['Wien köprüsünün frekans seçme işlevini, yükseltecin kazanç görevinden ayır.','Görünen R/C/LM358P referansını çalışan sinüs osilatörü kabul etme.']],
 ['065',['arduino-bench-supply','push-no','resistor','bd139-npn','resistor','unit-ut33d-plus','test-probe-red','test-probe-black'],
  'Bu sanal şema neden gerçek bir tek kararlı multivibratör deneyini göstermiyor?',
  ['Yalnız bir BD139, buton ve dirençli anahtarlama yolu içeriyor; zamanlama RC ve ikinci transistor yok.','Yalnız bir butona basmak otomatik 693 ms tek darbe üretir.','Voltmeter takılı olması ikinci kararlı durum üretir.'],
  'Kaynak bağlantıları tek BD139 anahtarı gösterir; RC zamanlaması ve iki-BJT geçici darbe düzeni yok. Önceki kilitli iki-BD139 tek kararlı sanal model ayrı derstedir; buraya aktarılmamıştır.',
  ['Sanal S1 bırakılmış ve basılmışken Q1 anahtarlama farkını incele.','Bu örnekte ikinci BD139 ve zamanlama kondansatörü bulunmadığını belirle.','Tek kararlı multivibratör için geçici darbe ve kararlı duruma dönüşün ayrıca gerektiğini öğren.']],
 ['066',['arduino-bench-supply','push-no','resistor','bd139-npn','resistor','unit-ut33d-plus','test-probe-red','test-probe-black'],
  'Bu şema neden çift kararlı multivibratörün SET/RESET belleğini kanıtlamaz?',
  ['Tek BD139 ve tek buton vardır; ikinci durum kolu ve çapraz geri besleme bulunmaz.','Tek buton bırakılınca her zaman iki farklı kalıcı bellek durumu oluşur.','Voltmetrenin V/COM uçları iki transistor gibi görev yapar.'],
  'Kaynak, yalnız BD139 butonlu anahtarlama örneğidir. SET/RESET ve iki transistorlu bellek topolojisi bulunmaz; kilitli iki-BD139 çift kararlı dersine dokunulmamıştır.',
  ['Sanal butonun Q1 üzerindeki bas-bırak etkisini, durum saklamayla karıştırma.','SET/RESET ve çapraz bağlı ikinci aktif kola neden ihtiyaç olduğunu kavramsal olarak açıkla.','Bu karttan gerçek bistable bellek kabulü çıkarma.']],
 ['067',['arduino-bench-supply','push-no','resistor','bd139-npn','resistor','unit-ut33d-plus','test-probe-red','test-probe-black'],
  'Bu tek BD139 şeması neden kendiliğinden çalışan kararsız multivibratör değil?',
  ['İkinci transistor ve çapraz RC geri besleme olmadan periyodik salınım ağı yoktur.','Her 1 kΩ direnç 0,721 Hz dalga üretir.','Tek buton otomatik ikinci bir kapasitör oluşturur.'],
  'Kaynakta tek BD139, bir buton ve iki direnç bulunur: periyodik iki-BJT osilatör veya ölçülmüş dalga yoktur. Kilitli sanal iki-BD139 kararsız model başka derstedir.',
  ['Q1 anahtarlama davranışıyla iki transistörün dönüşümlü anahtarlamasını ayır.','İkinci BD139 ve çapraz zamanlama kondansatörünün eksikliğini belirle.','Önceden doğrulanmış ideal iki-BD139 frekansını bu farklı kaynağın ölçümü gibi sunma.']]
];
// N already installed the locked SC725–727 two-transistor models. Verify the
// exact authored electrical graph and acceptance limits, and never rewrite them.
const locked={"065":{"n":725,"type":"mono","lines":[["g","P","rc1","1"],["rc1","2","q1","C"],["g","P","rc2","1"],["rc2","2","q2","C"],["q1","E","g","M"],["q2","E","g","M"],["g","P","rb2","1"],["rb2","2","q2","B"],["q2","C","rfb","1"],["rfb","2","q1","B"],["q1","C","c1","1"],["c1","2","q2","B"],["g","P","s1","13"],["s1","14","rtr","1"],["rtr","2","q1","B"],["q1","B","rpd","1"],["rpd","2","g","M"]],"quiz":{"question":"Tek kararlı devrede tetiklemeden sonra ne olur?","options":["Kısa süre sonra başlangıç durumuna döner.","Sürekli iki yönde sayar.","Giriş olmadan motoru hızlandırır."],"answer":0,"why":"Bu üç farklı devrede buton tetiklemesi, bellek ve sürekli salınım aynı şey değildir."},"guide":{"version":"practice-n1","method":"virtual-circuit-check","heading":"Tek kararlı: butona basınca kısa süreli darbe","virtualOnly":true,"canonicalGraphUnchanged":false,"physicalTestAccepted":false,"pedagogicalAcceptance":false,"fullyRich":false,"steps":["5 V kaynak ve iki BD139 transistörün B/C/E terminallerini bul.","Kollektör dirençlerini, C1 kondansatörünü ve geri besleme kolunu sırayla bağla.","S1 butonuna bas: Q1 etkin, Q2 pasif olur.","Yaklaşık 0,693 saniye sonra Q1 söner, Q2 etkinleşir. Kablo koparsa darbe geçersiz olur."],"observations":["SET düğmesi Q1 iletimini yaklaşık 0,693 saniye sürdürür; süre dolunca iki BD139 başlangıç durumuna döner.","Native model, yalnız doğru 5 V kaynak ve eksiksiz RC grafiğinde davranış üretir.","Kopuk kablo, gerçek donanım ve 3D görsel kabulü bağımsız takip edilir."],"repairModel":"SC725-TWO-BD139-MONO-RC-V1"}},"066":{"n":726,"type":"bistable","lines":[["g","P","rc1","1"],["rc1","2","q1","C"],["g","P","rc2","1"],["rc2","2","q2","C"],["q1","E","g","M"],["q2","E","g","M"],["q1","C","rfb1","1"],["rfb1","2","q2","B"],["q2","C","rfb2","1"],["rfb2","2","q1","B"],["g","P","sset","13"],["sset","14","rset","1"],["rset","2","q1","B"],["g","P","sreset","13"],["sreset","14","rreset","1"],["rreset","2","q2","B"]],"quiz":{"question":"Çift kararlı devre SET butonu bırakılınca ne yapar?","options":["Son durumu korur.","Her zaman hemen sıfıra döner.","Sürekli frekans üretir."],"answer":0,"why":"Bu üç farklı devrede buton tetiklemesi, bellek ve sürekli salınım aynı şey değildir."},"guide":{"version":"practice-n1","method":"virtual-circuit-check","heading":"Çift kararlı: SET ve RESET ile durumu sakla","virtualOnly":true,"canonicalGraphUnchanged":false,"physicalTestAccepted":false,"pedagogicalAcceptance":false,"fullyRich":false,"steps":["5 V beslemeyi ve iki BD139 kollektör direncini bağla.","Kollektörleri çapraz geri besleme dirençleriyle karşı transistörlerin beyzine bağla.","SET tuşuna basıp bırak: Q1 durumu korunur.","RESET tuşuna bas: Q2 etkinleşir. Aynı anda SET ve RESET basılması geçerli komut değildir."],"observations":["Çapraz kolektör-beyz geri beslemesi iki BD139 ile iki kararlı durumu oluşturur. SET ve RESET ayrı butonlardır.","Native model, yalnız doğru 5 V kaynak ve eksiksiz RC grafiğinde davranış üretir.","Kopuk kablo, gerçek donanım ve 3D görsel kabulü bağımsız takip edilir."],"repairModel":"SC726-TWO-BD139-BISTABLE-RC-V1"}},"067":{"n":727,"type":"astable","lines":[["g","P","rc1","1"],["rc1","2","q1","C"],["g","P","rc2","1"],["rc2","2","q2","C"],["q1","E","g","M"],["q2","E","g","M"],["g","P","rb1","1"],["rb1","2","q1","B"],["g","P","rb2","1"],["rb2","2","q2","B"],["q1","C","c1","1"],["c1","2","q2","B"],["q2","C","c2","1"],["c2","2","q1","B"]],"quiz":{"question":"Kararsız multivibratörde hangi davranış beklenir?","options":["İki transistör dönüşümlü iletime geçer.","SET olmadan durum değişmez.","Sadece bir kez darbe verir."],"answer":0,"why":"Bu üç farklı devrede buton tetiklemesi, bellek ve sürekli salınım aynı şey değildir."},"guide":{"version":"practice-n1","method":"virtual-circuit-check","heading":"Kararsız: iki transistör sırayla çalışır","virtualOnly":true,"canonicalGraphUnchanged":false,"physicalTestAccepted":false,"pedagogicalAcceptance":false,"fullyRich":false,"steps":["İki BD139, iki kondansatör ve dört direnci yerleştir.","Q1 kollektöründen C1 ile Q2 beyzine; Q2 kollektöründen C2 ile Q1 beyzine bağla.","Sanal zamanı ilerlet: yaklaşık 0,693 saniyede etkin transistör değişir.","Bir RC kolunu kopar: periyodik geçiş kaybolur."],"observations":["İki çapraz RC kolu BD139 transistörlerini yaklaşık 0,72 Hz ile dönüşümlü sürer; ayrı bir buton gerekmez.","Native model, yalnız doğru 5 V kaynak ve eksiksiz RC grafiğinde davranış üretir.","Kopuk kablo, gerçek donanım ve 3D görsel kabulü bağımsız takip edilir."],"repairModel":"SC727-TWO-BD139-ASTABLE-RC-V1"}}};
function verifyRepaired(l,id,s){
 const p=l.project,r=l.pedagogyReview,g=l.practiceGuide,marker='SC'+s.n+'-TWO-BD139-'+s.type.toUpperCase()+'-RC-V1';
 const reject=()=>{throw Error('Previously repaired two-BD139 source changed '+id)};
 if(L._practiceGuideBatchN!==true||l.id!==id||l.topicId!=='oscillator-filter-apps'||l.kind!=='wiring'||p?.referenceOnly===true||p?.tutorialLesson?.id!==id||p.junctions?.length!==0||r.scBjtRcRealCircuitRepair!==marker||r.titleTopologyStatus!=='REVIEW'||r.titleTopologyIssue!=='WINDOWS_3D_AND_PHYSICAL_RC_ACCEPTANCE_PENDING'||r.realWiredCircuit!==true||!['nativeDynamicAcceptance','physicalAcceptance','windowsVisualAcceptance','independentPedagogicalAcceptance'].every(k=>r[k]===false))reject();
 for(const record of [r,l.topicReview,g])if(Object.entries(record||{}).some(([k,v])=>/(Acceptance|Accepted)$/.test(k)&&v===true))reject();
 const ids=[...new Set(s.lines.flatMap(w=>[w[0],w[2]]))];
 if(p.components?.length!==ids.length||p.wires?.length!==s.lines.length||l.steps?.length!==s.lines.length||l.materials?.length!==ids.length)reject();
 for(let i=0;i<ids.length;i++){
  const part=ids[i],c=p.components[i],type=part==='g'?'arduino-bench-supply':part==='q1'||part==='q2'?'bd139-npn':part.startsWith('c')?'capacitor':part.startsWith('s')?'push-no':'resistor';
  if(c.id!==part||c.ref!==part.toUpperCase()||c.typeId!==type||l.materials[i]?.id!==part)reject();
  if(type==='arduino-bench-supply'&&c.dcVoltage!==5||type==='resistor'&&c.resistance!==(part.startsWith('rc')?1000:10000)||type==='capacitor'&&c.capacitance!==0.0001)reject();
  if(type==='bd139-npn'&&(c.mq07StandaloneBjtMonostable!==(s.type==='mono')||c.mq07StandaloneBjtBistable!==(s.type==='bistable')||c.mq07StandaloneBjtAstable!==(s.type==='astable')))reject();
 }
 for(let i=0;i<s.lines.length;i++){
  const [a,ap,b,bp]=s.lines[i],w=p.wires[i],step=l.steps[i];
  if(w.id!=='sc'+s.n+'-rc-'+(i+1)||w.role!=='SIGNAL'||w.color!=='#43857f'||w.size!=='1.5'||w.points?.length!==0||w.from?.c!==a||w.from?.p!==ap||w.to?.c!==b||w.to?.p!==bp||step.from?.c!==a||step.from?.p!==ap||step.to?.c!==b||step.to?.p!==bp||step.role!==w.role||step.color!==w.color||step.size!==w.size)reject();
 }
 if(JSON.stringify(l.quiz)!==JSON.stringify(s.quiz)||JSON.stringify(g)!==JSON.stringify(s.guide))reject();
}
function verify(suffix,types){
 const id='oscillator-filter-apps-outline-'+suffix,l=L.byId[id];
 if(locked[suffix]&&l?.pedagogyReview?.scBjtRcRealCircuitRepair!==undefined){verifyRepaired(l,id,locked[suffix]);return true;}
 if(!l||l.topicId!=='oscillator-filter-apps'||!l.project||l.project.components.length!==types.length||
    l.project.components.some((c,i)=>c.typeId!==types[i]))throw Error('Oscillator source changed '+id);
 const concept=Number(suffix)<=64,wires=concept?0:8;
 if(l.project.wires.length!==wires||l.steps?.length!==wires||
  l.kind!==(concept?'quiz':'wiring')||
  (concept&&l.project.referenceOnly!==true)||(!concept&&l.project.referenceOnly===true))
   throw Error('Source graph/lesson kind unexpectedly changed '+id);
 if(!concept){
  if(l.project.components.filter(c=>c.typeId==='bd139-npn').length!==1||
     l.project.components.some(c=>c.typeId==='capacitor'||c.typeId==='arduino-capacitor-100n'||c.typeId==='arduino-capacitor-100u'))
    throw Error('Previously repaired two-BD139 source: do not overwrite '+id);
 }
 const generic='“'+l.title+'” konusunda hangi temel teknik ilke doğrudur?';
 if(l.quiz?.question!==generic||l.quiz?.answer!==0||l.quiz?.options?.length!==3)
   throw Error('Source quiz already customized '+id);
 if(l.pedagogyReview?.nativeDynamicAcceptance===true||l.pedagogyReview?.physicalAcceptance===true||
    l.pedagogyReview?.independentPedagogicalAcceptance===true)throw Error('Accepted source: preserve '+id);
 return false;
}
const preserved=new Set();
for(const [suffix,types] of rows)if(verify(suffix,types))preserved.add(suffix);
for(const [suffix,types,question,options,why,guide] of rows){
 if(preserved.has(suffix))continue;
 const id='oscillator-filter-apps-outline-'+suffix,l=L.byId[id],concept=Number(suffix)<=64;
 const protectedData=JSON.stringify([l.project,l.steps,l.materials,l.kind,l.title,l.topicId]);
 l.quiz={question,options:[...options],answer:0,why};
 l.beginnerSteps=[...guide];
 l.explanation=why+' '+l.explanation;
 if(!concept){
  l.summary='Bu dersin başlığı multivibratör temrinidir; ancak kayıtlı sanal şema yalnız tek BD139 ve butonlu bir anahtarlama devresidir. Zamanlama darbesi, iki kararlı bellek veya sürekli osilasyon bu şemada doğrulanmamıştır.';
 }else{
  l.summary='Bu Hartley/kristal/RC/Wien osilatör temrininin bu sayfası yalnız katalog malzemelerini karşılaştırır; bağlı osilatör ve ölçülmüş çıkış yoktur. '.replace('Hartley/kristal/RC/Wien',suffix==='061'?'Hartley':suffix==='062'?'kristal':suffix==='063'?'RC faz kaymalı':'Wien köprü')+l.summary;
 }
 l.pedagogyReview={...l.pedagogyReview,titleTopologyStatus:'REVIEW',
  titleTopologyIssue:concept?'NO_WIRED_OSCILLATOR':'SINGLE_BD139_SWITCH_NOT_MULTIVIBRATOR',
  nativeDynamicAcceptance:false,physicalAcceptance:false,independentPedagogicalAcceptance:false,windowsVisualAcceptance:false,
  sourceTruthQuizVersion:'v1.19.20-oscillator-temrin-ae',sourceCircuitPreserved:true};
 if(protectedData!==JSON.stringify([l.project,l.steps,l.materials,l.kind,l.title,l.topicId]))
  throw Error('Oscillator graph/locked resource modified '+id);
}
// AH also encounters these same repaired lessons later in the loader. Reuse
// the exact live verification (not a flag or a stale snapshot) at that boundary.
Object.defineProperty(L,'_verifyNLockedBjtSource',{enumerable:false,configurable:false,writable:false,value:id=>{
 const suffix=id.slice(-3),spec=locked[suffix];
 if(!spec||id!=='oscillator-filter-apps-outline-'+suffix)throw Error('Unknown repaired two-BD139 source '+id);
 verifyRepaired(L.byId[id],id,spec);
 return true;
}});
L._oscillatorTemrinTruthBatchAE=true;
})(typeof window==='undefined'?globalThis:window);