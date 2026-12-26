(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('BJT dersleri yüklenmedi');
 const copy=x=>JSON.parse(JSON.stringify(x));
 const ids=[74,75,76,91].map(n=>'electronic-switching-outline-'+String(n).padStart(3,'0'));
 const [npn,relay,photo,test]=ids.map(id=>L.byId[id]);
 for(const l of [npn,relay,photo,test]){
  if(l?.kind!=='wiring'||l.project?.components?.find(c=>c.id==='q1')?.typeId!=='bd139-npn'||
     l.project.wires.length!==8){L._bjtSourceRepair=false;return;}
 }
 const opto=L.byId['electronic-switching-outline-061'];
 if(opto?.project?.components?.find(c=>c.id==='u1')?.typeId!=='arduino-tlp521-1'||
    opto.project.wires.length!==7){L._bjtSourceRepair=false;return;}
 const C=(id,typeId,x,y,ref,label,extra={})=>({id,typeId,x,y,rotation:0,ref,label,state:false,...extra});
 function wire(p,id,a,ap,b,bp,why,role='SIGNAL',color='#8b5cf6'){
  p.wires.push({id,from:{c:a,p:ap},to:{c:b,p:bp},role,color,size:'1.5',points:[],
   tutorialHint:a+'/'+ap+' → '+b+'/'+bp,tutorialWhy:why});
 }
 function finish(l,p,explanation,goal,quiz,steps){
  p.projectId=l.project.projectId;p.name='Öğretici · '+l.title;
  p.tutorialLesson={id:l.id,topicId:l.topicId,phase:'demo',step:0,level:l.variant};
  p.referenceOnly=false;l.project=p;l.kind='wiring';l.summary=goal;l.learningGoal=goal;
  l.explanation=explanation;l.quiz=quiz;l.beginnerSteps=steps;
  l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,
   why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
  l.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,
   why:c.tutorialPurpose||c.label+' bu sanal örnekte gösterilen görevi üstlenir.'}));
  l.practiceGuide={version:'bjt-source-repair-v1',heading:'Sanal inceleme rehberi',method:'virtual-circuit-check',
   virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,
   fullyRich:false,steps:copy(steps),observations:[explanation,quiz.why]};
  l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),
   titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,bjtSourceRepair:'BJT-075-076-091-V1'};
 }
 // 074: unpowered NPN junction test with the same probe model as 091.
 {
  const p={...copy(npn.project),components:[
   C('pg0','bd139-npn',140,170,'Q1','BD139 NPN'),
   C('pg1','unit-ut33d-plus',420,150,'M1','UNI-T UT33D+ · diyot kademesi',{meterPosition:13}),
   C('pg1-red','test-probe-red',210,350,'PR1','Kırmızı prob',{probeTarget:{c:'pg0',p:'B'}}),
   C('pg1-black','test-probe-black',470,350,'PB1','Siyah prob',{probeTarget:{c:'pg0',p:'E'}})
  ],wires:[],junctions:[],virtualBjtJunction:'NPN-UNPOWERED-JUNCTION-V1'};
  wire(p,'bjt74-red','pg1','V','pg1-red','PLUG','Kırmızı prob VΩmA yuvasındadır.','MEASUREMENT','#dc2626');
  wire(p,'bjt74-black','pg1','COM','pg1-black','PLUG','Siyah prob COM yuvasındadır.','MEASUREMENT','#111827');
  finish(npn,p,
   'Devreden ayrılmış NPN transistörde baz P, emetör ve kolektör N bölgesidir. Diyot kademesinde kırmızı prob B, siyah prob E veya C ucundayken ideal birleşim ileri yöndedir. Ters yönde OL beklenir. Bu ölçüm tek başına E ile C uçlarını veya yük altındaki sağlamlığı kesin belirlemez. Sanal örneğe harici besleme bağlama.',
   'NPN birleşimlerinin prob yönünü ve diyot testinin sınırını açıklayabilmek.',
   {question:'Sanal NPN’de kırmızı prob B, siyah prob E ucundayken ne beklenir?',
    options:['İleri yön birleşim gerilimi','Ters yön OL','Yük altında kazanç değeri'],answer:0,
    why:'NPN’de baz P bölgesidir. Siyah prob N tipi emitöre veya kolektöre bağlıyken ilgili birleşim ileri yönde ölçülür.'},
   ['Harici besleme olmadığını kontrol et ve M1’i diyot kademesinde tut.',
    'Kırmızı probu B, siyah probu E ucuna yerleştir. Sonra B–C ve ters yönleri karşılaştır.',
    'OL ile ileri yön değerini karşılaştır. Bu testin kazancı ve E/C ayrımını kesin kanıtlamadığını anlat.']);
 }
 // Logical coil/contact operation. Coil transients and real saturation are not calibrated.
 {
  const p={...copy(relay.project),components:[],wires:[],junctions:[]};
  p.components=[
   C('g1','arduino-bench-supply',70,190,'G1','Sanal 24 V DC kaynak',{dcVoltage:24}),
   C('s1','push-no',270,420,'S1','NO kumanda butonu'),
   C('rb','resistor',460,420,'RB','4,7 kΩ beyz direnci',{resistance:4700}),
   C('q1','bd139-npn',680,370,'Q1','BD139 NPN'),
   C('k1','coil-relay',680,140,'KA1','Sanal röle bobini'),
   C('d1','arduino-diode-1n4007',470,120,'D1','1N4007 bobin koruma diyodu'),
   C('k1no','contact-no',930,110,'KA1','KA1 NO yardımcı kontak'),
   C('h1','standard-light',1130,160,'H1','Sanal sinyal lambası')
  ];
  for(const [i,a,ap,b,bp,why,role,color] of [
   [1,'g1','P','k1','A1','Bobine pozitif besleme gelir.','DC+','#8b5a2b'],
   [2,'k1','A2','q1','C','Bobin dönüşü NPN kolektörüne gider.'],
   [3,'q1','E','g1','M','Emitör 0 V dönüşüne bağlıdır.','0V','#111827'],
   [4,'g1','P','s1','13','Butonun girişine besleme gelir.','CONTROL','#8b5a2b'],
   [5,'s1','14','rb','1','Buton kapanınca beyz direnci beslenir.'],
   [6,'rb','2','q1','B','Beyz direnci sürme akımını sınırlar.'],
   [7,'d1','K','k1','A1','Koruma diyodunun katodu bobinin pozitif ucundadır.','DC+','#8b5a2b'],
   [8,'d1','A','k1','A2','Anot kolektör tarafındadır. Diyot normal beslemede ters polarmalıdır.'],
   [9,'g1','P','k1no','13','Rölenin NO kontağına yük beslemesi gelir.','DC+','#8b5a2b'],
   [10,'k1no','14','h1','X1','Röle çekince kontak lambaya besleme verir.'],
   [11,'h1','X2','g1','M','Lamba 0 V dönüşüne bağlanır.','0V','#111827']
  ])wire(p,'bjt75-'+i,a,ap,b,bp,why,role,color);
  finish(relay,p,
   'S1 kapanınca RB üzerinden Q1 beyzine sürme gelir. Q1 iletime geçince KA1 bobininin dönüş yolu tamamlanır ve KA1 NO kontağı H1 lambasını yakar. D1 normal çalışmada ters polarmalıdır ve bobinin bırakılmasında oluşabilecek gerilimi sınırlamak için paralel bağlanır. Sanal model kontak durumunu gösterir. Bobin geçici rejimi ve gerçek beyz sürme yeterliliği doğrulanmaz.',
   'NPN ile röle bobininin sürülmesini ve koruma diyodunun yönünü açıklayabilmek.',
   {question:'D1 katodu neden bobinin pozitif ucundadır?',options:['Normal beslemede ters polarmalı kalması için','Bobini sürekli kısa devre etmek için','Beyz akımını ölçmek için'],answer:0,
    why:'Koruma diyodu normal beslemede iletmemeli. Bobin bırakıldığında akım için geri dönüş yolu sağlar.'},
   ['S1, RB, Q1, KA1 ve D1 görevlerini bul.','Sanal S1 açıkken KA1 ve H1 durumunu tahmin et.',
    'S1 kapalıyken bobin ve NO kontağın durumunu karşılaştır.','D1 yönünü ve sanal modelin geçici rejimi hesaplamadığını açıkla.']);
 }
 {
  const original=photo.project,p=copy(opto.project);
  p.projectId=original.projectId;p.name=original.name;
  finish(photo,p,
   'TLP521-1 içindeki fototransistör ışığa bağlı kolektör akımı üretir. SG, giriş LED’ini yakar ve ışık çıkış tarafındaki fototransistörü etkiler. G1 ve G2 dönüşleri ayrıdır. Sanal CTR varsayımıyla kolektör gerilimini karşılaştır. Bu optokuplör örneği ayrık fototransistörün ortam ışığı veya üretici kalibrasyonu değildir.',
   'Fototransistörün ışıkla değişen akımını ve kolektör yükünün görevini açıklayabilmek.',
   {question:'TLP521-1 giriş LED’i söndüğünde kolektör gerilimi nasıl değişir?',options:['ROUT üzerinden G2 gerilimine yaklaşır','Her zaman sıfır olur','G1 ve G2 dönüşleri birleşir'],answer:0,
    why:'Işık azalınca fototransistör akımı azalır. Yük direnci üzerindeki gerilim düşümü küçülür.'},
   ['G1 giriş LED’i ile G2 çıkış yolunu ayrı ayrı izle.','SG açık ve kapalı durumlarında kolektör gerilimini karşılaştır.',
    'Fototransistör akımı azalınca yük direncindeki gerilimin neden değiştiğini açıkla.']);
  photo.pedagogyReview.sourceReusedFrom=opto.id;
 }
 {
  const lesson=L.byId['electronic-switching-outline-077'];
  if(lesson?.kind==='reference' || lesson?.project?.wires?.length===0){
   const original=lesson.project,p=copy(photo.project);
   p.projectId=original.projectId;p.name=original.name;
   finish(lesson,p,
    'Optokuplörün girişindeki LED ışığı çıkıştaki fototransistörü etkiler. İki tarafın elektrik bağlantıları ayrıdır. SG ile LED’i açıp kapatmadan önce çıkış geriliminin nasıl değişeceğini tahmin et. Sonra ROUT üzerindeki gerilimle tahminini karşılaştır. Sanal CTR sabittir ve gerçek üretici eğrisini göstermez.',
    'Optokuplörde ışıkla sinyal aktarımını ve giriş ile çıkışın elektriksel ayrımını açıklayabilmek.',
    {question:'Giriş ve çıkış arasında sinyal nasıl aktarılır?',options:['LED ışığıyla','Ortak besleme kablosuyla','Kısa devreyle'],answer:0,
     why:'LED ışığı fototransistörü etkiler. İki devrenin dönüş uçlarını birleştirmek gerekmez.'},
    ['G1 ve G2 taraflarını bul. Dönüş uçlarının ayrı olduğunu kontrol et.',
     'SG açıkken çıkış gerilimini tahmin et. SG’yi kapatıp sonucu karşılaştır.',
     'Giriş ışığı kesilince çıkış akımının neden azaldığını kendi sözlerinle açıkla.']);
   lesson.pedagogyReview.sourceReusedFrom=photo.id;
  }
 }
 {
  const p={...copy(test.project),components:[
   C('pg0','bd140-pnp',140,170,'Q1','BD140 PNP'),
   C('pg1','unit-ut33d-plus',420,150,'M1','UNI-T UT33D+ · diyot kademesi',{meterPosition:13}),
   C('pg1-red','test-probe-red',210,350,'PR1','Kırmızı prob',{probeTarget:{c:'pg0',p:'E'}}),
   C('pg1-black','test-probe-black',470,350,'PB1','Siyah prob',{probeTarget:{c:'pg0',p:'B'}})
  ],wires:[],junctions:[],virtualBjtJunction:'PNP-UNPOWERED-JUNCTION-V1'};
  wire(p,'bjt91-red','pg1','V','pg1-red','PLUG','Kırmızı prob VΩmA yuvasındadır.','MEASUREMENT','#dc2626');
  wire(p,'bjt91-black','pg1','COM','pg1-black','PLUG','Siyah prob COM yuvasındadır.','MEASUREMENT','#111827');
  finish(test,p,
   'Devreden ayrılmış PNP transistörde emetör ve kolektör P, baz N bölgesidir. Diyot kademesinde kırmızı prob E veya C, siyah prob B ucundayken ideal birleşim ileri yöndedir. Ters yönde OL beklenir. İki birleşim testi tek başına E ile C uçlarını veya yük altındaki sağlamlığı kesin belirlemez. Bu sanal örneğe harici besleme bağlama.',
   'PNP birleşimlerinin prob yönünü ve diyot testinin sınırını açıklayabilmek.',
   {question:'Sanal PNP’de kırmızı prob E, siyah prob B ucundayken ne beklenir?',
    options:['İleri yön birleşim gerilimi','Ters yön OL','Yük altında kazanç değeri'],answer:0,
    why:'PNP’de E ve C, P bölgesidir. Siyah prob N tipi baza bağlıyken ilgili birleşim ileri yönde ölçülür.'},
   ['Harici besleme olmadığını kontrol et ve M1’i diyot kademesinde tut.',
    'Kırmızı probu E, siyah probu B ucuna yerleştir. Sonra C–B ve ters yönleri karşılaştır.',
    'OL ile ileri yön değerini karşılaştır. Bu testin kazancı ve E/C ayrımını kesin kanıtlamadığını anlat.']);
 }
 // 078: low-voltage MOSFET switching with a defined gate return.
 {
  const lesson=L.byId['electronic-switching-outline-078'];
  if(lesson?.kind==='quiz'&&lesson.project?.wires?.length===0&&
     lesson.project.components.some(c=>c.typeId==='irf540n-mosfet')){
   const p={...copy(lesson.project),components:[
    C('g1','arduino-bench-supply',70,200,'G1','Sanal 12 V DC kaynak',{dcVoltage:12}),
    C('s1','push-no',270,420,'S1','Gate kumanda butonu'),
    C('rp','resistor',460,420,'RP','10 kΩ gate dönüş direnci',{resistance:10000}),
    C('q1','irf540n-mosfet',680,320,'Q1','IRF540N N-MOSFET'),
    C('rl','resistor',680,100,'RL','1 kΩ yük direnci',{resistance:1000})
   ],wires:[],junctions:[]};
   for(const [i,a,ap,b,bp,why,role,color] of [
    [1,'g1','P','rl','1','Pozitif kaynak yük direncini besler.','DC+','#8b5a2b'],
    [2,'rl','2','q1','D','Yükün dönüşü drain ucuna gider.'],
    [3,'q1','S','g1','M','Source 0 V dönüşüne bağlıdır.','0V','#111827'],
    [4,'g1','P','s1','13','Buton gate kumandasına pozitif gerilim verir.','DC+','#8b5a2b'],
    [5,'s1','14','q1','G','Gate gerilimi source ucuna göre oluşur.'],
    [6,'q1','G','rp','1','Gate bırakılınca RP gate gerilimini düşürür.'],
    [7,'rp','2','g1','M','RP, source referansına döner.','0V','#111827']
   ])wire(p,'fet78-'+i,a,ap,b,bp,why,role,color);
   finish(lesson,p,
    'IRF540N bir N kanal MOSFET’tir. Gate ile source arasındaki gerilim kanalı kontrol eder. S1 açıkken RP gate ucunu 0 V’a çeker. S1 kapanınca sanal modelde kanal iletime geçer ve RL üzerinden akım akar. Gerçek parçada eşik gerilimi tam iletim garantisi değildir. Sürme gerilimini veri sayfasındaki RDS(on) koşuluyla karşılaştır.',
    'Gate–source gerilimi ile yük akımı arasındaki ilişkiyi açıklayabilmek.',
    {question:'S1 açıldığında RP ne işe yarar?',options:['Gate gerilimini source düzeyine çeker','Drain akımını artırır','Gate ucunu sürekli pozitif yapar'],answer:0,
     why:'Gate boşta kalırsa yük durumu belirsizleşebilir. RP gate için bir dönüş yolu sağlar.'},
    ['S1 açıkken gate gerilimini ve yük akımını tahmin et.',
     'S1’i kapat. RL üzerinden akımın değişimini gözle.',
     'S1’i yeniden aç. RP olmasaydı gate için hangi belirsizlik oluşabileceğini açıkla.']);
  }
 }
 {
  const lesson=L.byId['electronic-switching-outline-079'];
  if(lesson?.kind==='quiz'&&lesson.project?.wires?.length===0){
   lesson.summary=lesson.learningGoal='BJT ile MOSFET’in kumanda uçlarını ve sürme gereksinimlerini karşılaştırabilmek.';
   lesson.explanation='NPN BJT’de baz-emetör birleşiminden geçen akım kolektör akımını kontrol eder. N kanal MOSFET’te gate-source gerilimi kanalı kontrol eder. Gate yalıtılmıştır ve anahtarlama sırasında gate kapasitesi şarj olur. İkisinde de yük yolu ve kumanda yolu ayrı incelenir. Bu kavram ekranında bağlı bir devre ölçümü yapılmaz.';
   lesson.quiz={question:'N kanal MOSFET’in kanalını hangi büyüklük kontrol eder?',options:['Gate–source gerilimi','BJT’nin baz akımı','Yalnız drain direnci'],answer:0,
    why:'Gate–source gerilimi kanalı etkiler. BJT’de baz akımı ve baz-emetör birleşimi önemlidir.'};
   lesson.beginnerSteps=['BJT’de B, C, E ve MOSFET’te G, D, S uçlarını bul.',
    'Kumanda büyüklüklerini tahmin et ve iki elemanın yük yoluyla karşılaştır.',
    'Gate yalıtımının anahtarlama akımını neden tamamen ortadan kaldırmadığını kendi sözlerinle açıkla.'];
   lesson.pedagogyReview={...lesson.pedagogyReview,independentPedagogicalAcceptance:false,windowsVisualAcceptance:false};
  }
 }
 L._bjtSourceRepair=true;
})(typeof window==='undefined'?globalThis:window);
