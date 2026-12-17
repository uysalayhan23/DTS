/* SC157–164: source-specific sensor teaching, no invented circuit acceptance. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;if(!L||L._sensorFollowupBatchX)return;
const specs=[
 {n:'15',parts:5,wires:2,kind:'quiz',title:'Güneş pili uygulaması',
 q:'Bir güneş hücresinde açık devre gerilimi ile yük bağlandığındaki gerilim aynı mıdır?',
 opts:['Her zaman değil; ışınım ve yük çalışma noktasını etkiler.','Evet, yükten bağımsız daima sabittir.','Güneş hücresi PNP yakınlık sensörüdür.'],
 why:'Buradaki güneş pili ve prob görselleri kavramsal referanstır; pil uçlarıyla tamamlanmış, ölçülmüş bir yük devresi bulunmuyor.',
 guide:['Güneş hücresini, yük direncini ve ölçüm aracını ayrı kavramlar olarak tanı.','Yalnız prob fişlerinin bağlı olmasını güneş hücresinin ölçüldüğü anlamına getirme.','Işık ve yük değişince ölçülen değerin değişebileceğini açıkla; burada sayı uydurma.']},
 {n:'16',parts:4,wires:8,kind:'wiring',title:'Alkışla çalışan devre',
 q:'Sanal ses eşiği algılandığında program, sensör DO sinyalini hangi yoldan buzzer komutuna çevirir?',
 opts:['UNO D2 girişini okuyup D9 çıkışını değiştirir.','Sensör doğrudan 230 V şebeke çıkışı üretir.','Buzzer yalnız rölenin NC kontağıyla çalışır.'],
 why:'Katalogdaki ses sensörü DO çıkışı UNO D2’ye bağlıdır; sanal UNO programı D9 üzerinden buzzer kontrol sinyali üretir. Gerçek desibel kalibrasyonu değildir.',
 guide:['5 V sanal kaynak, sensör, UNO ve buzzer görevlerini karşılaştır.','Sensör DO bilgisinin UNO D2’de okunduğunu ve D9 kontrolü ürettiğini gör.','120→800→120 sanal ses düzeyi değişimini örnek programın sonucuyla karşılaştır; gerçek mikrofon kabulü yapma.']},
 {n:'17',parts:3,wires:0,kind:'quiz',title:'Sensörlerde enerji dönüşümü',
 q:'NTC, termokupl ve piezo öğeleri hangi elektriksel değişimi örnekler?',
 opts:['Sırasıyla direnç değişimi, sıcaklık farkına bağlı gerilim ve mekanik etkiden elektriksel tepki.','Üçü de yalnız manyetik alanla PNP çıkış üretir.','Üçü de aynı sensörün farklı kablo rengidir.'],
 why:'NTC, termokupl ve piezo örnekleri farklı dönüştürme prensiplerini gösterir. Referans kartlarında çalışan ölçüm devresi yoktur.',
 guide:['NTC için direnç, termokupl için sıcaklık farkı, piezo için mekanik etki kavramlarını ayır.','Bu kartlardaki sembollerin tek başına ölçüm devresi olmadığını belirt.','Sinyalin nasıl ölçüleceği için ek devre ve üretici bilgisi gerektiğini fark et.'],
 refs:[['sensor-ntc','NTC · direnç değişimi'],['thermocouple','Termokupl · sıcaklık farkından gerilim'],['tutorial-piezo','Piezo · mekanik etkiye elektriksel tepki']]},
 {n:'18',parts:3,wires:0,kind:'quiz',title:'Otomobillerde kullanılan sensörler',
 q:'Araçta sıcaklık, hareket/konum ve yaklaşma bilgileri neden tek bir sensörle temsil edilmez?',
 opts:['Farklı fiziksel büyüklükler farklı algılama ilkeleri gerektirir.','Çünkü her sensörün çıkışı daima aynı voltajdadır.','Yalnız sensörün kasasının rengi önemlidir.'],
 why:'Hall, NTC ve endüktif sensörler yalnız algılama ilkesi örnekleridir. Belirli bir araca uygun parça veya ECU bağlantısı doğrulanmış değildir.',
 guide:['Sıcaklık için NTC, manyetik hareket/konum için Hall, metal yaklaşımı için endüktif örneği incele.','Bu genel katalog örneklerinin araç tipi veya ECU bağlantısı kabulü olmadığını ayırt et.','Gerçek araç üreticisinin elektriksel değerleri bu sayfada doğrulanmadı.'],
 refs:[['sensor-hall','Hall · manyetik hareket/konum ilkesi'],['sensor-ntc','NTC · sıcaklık algılama ilkesi'],['proximity','Endüktif · metal yaklaşma ilkesi']]},
 {n:'19',parts:3,wires:0,kind:'quiz',title:'Sıcaklık ölçümünde sensör seçimi',
 q:'NTC, PT100 ve termokupl arasındaki temel ölçüm farkı nedir?',
 opts:['NTC/PT100 direnç değişimi, termokupl sıcaklık farkına bağlı gerilim üretimi kullanır.','Hepsi üç telli PNP yaklaşım çıkışıdır.','Hepsi aynı termal eğri ve aynı pinlere sahiptir.'],
 why:'NTC ile PT100 direnç ilkesi paylaşsa da karakteristikleri farklıdır; termokuplun sinyali termoelektrik gerilimdir. Yalnız kavram görselleri vardır.',
 guide:['NTC ve PT100 direnç özelliklerini, termokuplun gerilim ilkesini karşılaştır.','Üç elemanın da kendi ölçüm katı ve bağlantı tanımı gerektiğini öğren.','Katalog görsellerinden doğruluk veya gerçek kablolu ölçüm sonucu çıkarma.'],
 refs:[['sensor-ntc','NTC · sıcaklığa bağlı direnç'],['sensor-pt100','PT100 · platin direnç'],['thermocouple','Termokupl · termoelektrik gerilim']]},
 {n:'20',parts:5,wires:7,kind:'wiring',title:'Hall etkili sensör yapımı',
 q:'Sanal mıknatıs Hall sensörüne yaklaştırıldığında H1 neden yanabilir?',
 opts:['B1 BK PNP algılama çıkışı K1 bobinini etkinleştirir; K1 NO kontağı H1 yükünü anahtarlar.','Mıknatıs doğrudan H1 için 24 V üreten pil haline gelir.','H1 yalnız sıcaklık sensörünün direnciyle çalışır.'],
 why:'Bu devre yalnız sanal manyetik algılama, K1 röle bobini ve H1 gösterge yolunu içerir; gerçek sensör tasarım/üretim deneyi değildir.',
 guide:['B1 Hall sensörü ile K1 bobinini ve H1 göstergeyi ayır.','Mıknatıs uzaktayken ve yakınken sanal algılama sonucunu karşılaştır.','K1 yardımcı kontağının ayrı yük yolunu etkilediğini gözlemle; fiziksel kabul çıkarma.']},
 {n:'21',parts:3,wires:0,kind:'quiz',title:'Güneş pilli bahçe aydınlatma ve şarj sensörü',
 q:'Bahçe ışığında güneş hücresi, pil ve lamba hangi ayrı görevleri üstlenir?',
 opts:['Üretim, depolama ve elektriksel yük görevlerini.','Üçü de şarj denetleyicisi olarak çalışır.','Güneş hücresi akü korumasını tek başına doğrular.'],
 why:'Bu kartta şarj denetleyicisi, gece/gündüz algılama ve güvenli pil yönetimi kablolanmamış veya simüle edilmemiştir.',
 guide:['Güneş pili, depolama birimi ve aydınlatma yükünün görevlerini ayırt et.','Güvenli şarj yönetimi ve gün ışığı algılamasının bu kartta gösterilmediğini belirt.','Üç referans sembolünü çalışan şarj devresi olarak kabul etme.']},
 {n:'22',parts:5,wires:7,kind:'wiring',title:'Optik sensör yapımı',
 q:'Sanal optik hedef algılama mesafesine girdiğinde yük göstergesi neden değişir?',
 opts:['B1 BK PNP sinyali K1 bobinini sürer; K1 NO kontağı H1 yolunu kapatır/açar.','Optik hedef doğrudan AC şebeke enerjisi üretir.','Sanal algılama için röle bobininin bağlantısı önemsizdir.'],
 why:'Bu birleştirilmiş sanal optik sensör ve röle örneğidir; ayrı gerçek verici/alıcı donanım çifti ve üretici testi değildir.',
 guide:['B1 optik sensör, K1 röle ve H1 göstergenin görevlerini tanı.','Sanal hedef uzaktayken ve yakındayken sensör ile lambanın durumunu karşılaştır.','Tek sanal sensör kartının gerçek fiziksel verici/alıcı çiftini doğrulamadığını fark et.']}
];
const list=[];
for(const s of specs){
 const id='sensor-analog-apps-src-'+s.n,l=L.byId[id];if(!l||l.topicId!=='sensor-analog-apps'||l.kind!==s.kind||l.title!==s.title)throw Error('Sensor lesson altered '+id);
 const p=l.project;
 if(p.components?.length!==s.parts||p.wires?.length!==s.wires||l.steps?.length!==(s.kind==='quiz'?0:s.wires))throw Error('Sensor graph size changed '+id);
 if(s.kind==='quiz'&&p.referenceOnly!==true)throw Error('Concept acceptance changed '+id);
 if(s.kind==='wiring'&&p.referenceOnly===true)throw Error('Wire lesson changed '+id);
 // Earlier independently authored concept cards and Hall fault isolation take precedence.
 const authored={
  "17": {
    "types": [
      [
        "pg0",
        "thermocouple",
        "Termokupl · Çift Elemanlı"
      ],
      [
        "pg1",
        "load-cell",
        "Yük Hücresi · Kobastar SB2"
      ],
      [
        "pg2",
        "ldr-gl5528",
        "GL5528 LDR Foto Direnç"
      ]
    ],
    "materials": [
      [
        "pg0",
        "thermocouple",
        "Termokupl · Çift Elemanlı"
      ],
      [
        "pg1",
        "load-cell",
        "Yük Hücresi · Kobastar SB2"
      ],
      [
        "pg2",
        "ldr-gl5528",
        "GL5528 LDR Foto Direnç"
      ]
    ],
    "wires": [],
    "quiz": {
      "question": "Hangi eleman termoelektrik gerilim üretir?",
      "options": [
        "LDR",
        "Yük hücresinin mekanik gövdesi",
        "Termokupl"
      ],
      "answer": 2,
      "why": "Termoelektrik gerilim malzeme çifti ve birleşim sıcaklıklarına bağlıdır."
    },
    "guide": [
      "Elemanları ve ölçülen büyüklükleri karşılaştır.",
      "Üç elemanın giriş, dönüşüm ve çıkış büyüklüklerini eşleştir.",
      "Cevabını düşün, ardından konu kontrolündeki açıklamayı incele."
    ],
    "review": [
      "batch",
      "SENSOR-CONCEPT-02"
    ]
  },
  "18": {
    "types": [
      [
        "pg0",
        "sensor-ntc",
        "NTC Sıcaklık Sensörü"
      ],
      [
        "pg1",
        "sensor-hall",
        "Hall Etkili Sensör"
      ],
      [
        "pg2",
        "sensor-ultrasonic-analog",
        "Ultrasonik Mesafe Sensörü · Analog"
      ]
    ],
    "materials": [
      [
        "pg0",
        "sensor-ntc",
        "NTC Sıcaklık Sensörü"
      ],
      [
        "pg1",
        "sensor-hall",
        "Hall Etkili Sensör"
      ],
      [
        "pg2",
        "sensor-ultrasonic-analog",
        "Ultrasonik Mesafe Sensörü · Analog"
      ]
    ],
    "wires": [],
    "quiz": {
      "question": "Tekerleğin dönüşü hangi ilkeyle darbeye dönüştürülebilir?",
      "options": [
        "Manyetik Hall algılama",
        "Bağıl nem ölçümü",
        "Foto dirençle yağ seviyesi ölçümü"
      ],
      "answer": 0,
      "why": "Uygun manyetik hedef ve Hall algılayıcı hareket bilgisi üretebilir."
    },
    "guide": [
      "Elemanları ve ölçülen büyüklükleri karşılaştır.",
      "Üç araç ölçüm noktasının fiziksel büyüklüğünü ayrı yaz.",
      "Cevabını düşün, ardından konu kontrolündeki açıklamayı incele."
    ],
    "review": [
      "batch",
      "SENSOR-CONCEPT-02"
    ]
  },
  "19": {
    "types": [
      [
        "pg0",
        "sensor-ntc",
        "NTC Sıcaklık Sensörü"
      ],
      [
        "pg1",
        "sensor-pt100",
        "PT100 Direnç Termometresi · 3 Telli"
      ],
      [
        "pg2",
        "thermocouple",
        "Termokupl · Çift Elemanlı"
      ]
    ],
    "materials": [
      [
        "pg0",
        "sensor-ntc",
        "NTC Sıcaklık Sensörü"
      ],
      [
        "pg1",
        "sensor-pt100",
        "PT100 Direnç Termometresi · 3 Telli"
      ],
      [
        "pg2",
        "thermocouple",
        "Termokupl · Çift Elemanlı"
      ]
    ],
    "wires": [],
    "quiz": {
      "question": "PT100 ve termokupl aynı girişe doğrudan bağlanır mı?",
      "options": [
        "Evet, ikisi de 0–10 V verir",
        "Hayır, ölçüm arayüzleri farklıdır",
        "Evet, tel rengi yeterlidir"
      ],
      "answer": 1,
      "why": "Ölçüm türleri farklı olduğu için uygun sinyal koşullandırma seçilmelidir."
    },
    "guide": [
      "Elemanları ve ölçülen büyüklükleri karşılaştır.",
      "Bir fırın için ölçüm aralığı ve giriş gereksinimini belirle.",
      "Cevabını düşün, ardından konu kontrolündeki açıklamayı incele."
    ],
    "review": [
      "batch",
      "SENSOR-CONCEPT-02"
    ]
  },
  "20": {
    "types": [
      [
        "g1",
        "arduino-bench-supply",
        "24 V sanal DC masa kaynağı"
      ],
      [
        "s1",
        "sensor-hall",
        "Hall etkili PNP manyetik algılayıcı"
      ],
      [
        "k1",
        "coil-relay",
        "24 V röle bobini"
      ],
      [
        "ka1",
        "contact-no",
        "K1 NO yardımcı kontak"
      ],
      [
        "h1",
        "lamp-green",
        "Sensör kontrollü yük"
      ]
    ],
    "materials": [
      [
        "g1",
        "arduino-bench-supply",
        "24 V sanal DC masa kaynağı"
      ],
      [
        "s1",
        "sensor-hall",
        "Hall etkili PNP manyetik algılayıcı"
      ],
      [
        "k1",
        "coil-relay",
        "24 V röle bobini"
      ],
      [
        "ka1",
        "contact-no",
        "K1 NO yardımcı kontak"
      ],
      [
        "h1",
        "lamp-green",
        "Sensör kontrollü yük"
      ]
    ],
    "wires": [
      "g1/P>s1/BN",
      "g1/M>s1/BU",
      "s1/BK>k1/A1",
      "k1/A2>g1/M",
      "g1/P>ka1/13",
      "ka1/14>h1/X1",
      "h1/X2>g1/M"
    ],
    "quiz": {
      "question": "Mıknatıs algılanıyor ve K1 çekiyor, ama H1 sönük. Hangi yolu kontrol edelim?",
      "options": [
        "K1 NO 13/14 ile H1 besleme ve dönüş yolunu.",
        "BN ile BK uçlarını köprüleyelim.",
        "Mıknatıs kesinlikle uzaktadır."
      ],
      "answer": 0,
      "why": "Röle kontrolü ile lamba güç halkası ayrıdır."
    },
    "guide": [
      "G1/P → BN ve G1/M → BU beslemesini izle; BK → A1 sinyal yolunu ayrı bul.",
      "Mıknatısı 8 mm uzakta tut; sonra 4 mm sınırına ve 2 mm yakına getir. K1 ve H1 durumunu karşılaştır.",
      "2 mm konumunda plastik ve hedef yok seç: algılama OFF olmalı. Mıknatısı geri seçip 7 mm yana kaydır; algılama kaybolmalı.",
      "Mıknatısı 2 mm ve sıfır yana kaymaya getir. BK–A1 kablosunu ayır; hedef yakın olsa da K1 ve H1 sönük kalabilir.",
      "BK kablosunu geri bağla; yalnız 14–H1/X1 kablosunu ayır. K1 çekebilir ama H1 yanmaz.",
      "Yük kablosunu geri bağla. BN veya BU beslemesini ayrı kes ve geri bağla. 0 V ile 24 V sanal kaynak durumlarını karşılaştır.",
      "Besleme, çıkış ve yük düğümlerini köprüleme. Bu sanal deney gerçek Hall imalatı ya da üretici kalibrasyonu değildir."
    ],
    "review": [
      "hallTargetAndNetGuide",
      "HALL-MAGNET-PNP-NO-FAULT-V1"
    ],
    "hall": {
      "target": "magnet",
      "range": 4,
      "distance": 8,
      "offset": 0,
      "auto": false,
      "face": "right",
      "travelDirection": -1
    },
    "output": "PNP",
    "voltage": 24
  }
};
 const prior=authored[s.n];
 if(prior&&['17','18','19'].includes(s.n)){
   // Restore the already-authored, unwired sensor concept without altering the circuit.
   if(l.kind!=='quiz'||p.referenceOnly!==true||p.wires.length!==0||
      p.components.length!==prior.types.length||l.steps.length!==0)
     throw Error('ANA838 sensor topology changed '+id);
   p.components.forEach((c,i)=>{
     if(c.id!==prior.types[i][0])throw Error('ANA838 sensor component identity changed '+id);
     c.typeId=prior.types[i][1];c.label=prior.types[i][2];
   });
   l.materials=prior.materials.map(([componentId,typeId,label])=>({componentId,typeId,label}));
   l.quiz=JSON.parse(JSON.stringify(prior.quiz));
   l.beginnerSteps=[...prior.guide];
   l.pedagogyReview={...l.pedagogyReview,[prior.review[0]]:prior.review[1]};
 }
 if(prior&&s.n==='20'){
   // Restore authored Hall measurement behavior, preserving the actual seven wired nets.
   const net=c=>c.from.c+'/'+c.from.p+'>'+c.to.c+'/'+c.to.p;
   if(l.kind!=='wiring'||p.components.length!==prior.types.length||
      p.wires.length!==prior.wires.length||
      JSON.stringify(p.wires.map(net))!==JSON.stringify(prior.wires))
     throw Error('ANA839 Hall wired topology changed '+id);
   p.components.forEach((c,i)=>{
     if(c.id!==prior.types[i][0])throw Error('ANA839 Hall identity changed '+id);
     c.typeId=prior.types[i][1];c.label=prior.types[i][2];
   });
   l.materials=prior.materials.map(([componentId,typeId,label])=>({componentId,typeId,label}));
   l.quiz=JSON.parse(JSON.stringify(prior.quiz));
   l.beginnerSteps=[...prior.guide];
   l.pedagogyReview={...l.pedagogyReview,[prior.review[0]]:prior.review[1]};
   const hall=p.components.find(c=>c.id==='s1');
   const supply=p.components.find(c=>c.id==='g1');
   if(!hall||!supply)throw Error('ANA839 Hall physical components missing '+id);
   hall.sensing=JSON.parse(JSON.stringify(prior.hall));
   hall.outputType=prior.output;
   supply.dcVoltage=prior.voltage;
 }
 if(prior){
   const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   if(l.pedagogyReview?.[prior.review[0]]!==prior.review[1]||
      !same(p.components.map(c=>[c.id,c.typeId,c.label]),prior.types)||
      !same(l.materials?.map(c=>[c.componentId,c.typeId,c.label]),prior.materials)||
      !same(p.wires.map(w=>w.from.c+'/'+w.from.p+'>'+w.to.c+'/'+w.to.p),prior.wires)||
      !same(l.quiz,prior.quiz)||!same(l.beginnerSteps,prior.guide)||
      (s.n==='20'&&(!same(p.components.find(c=>c.id==='s1')?.sensing,prior.hall)||
        p.components.find(c=>c.id==='s1')?.outputType!==prior.output||
        p.components.find(c=>c.id==='g1')?.dcVoltage!==prior.voltage)))
     throw Error('Authored sensor lesson changed '+id+'; differences='+JSON.stringify({review:l.pedagogyReview?.[prior.review[0]]!==prior.review[1],components:!same(p.components.map(c=>[c.id,c.typeId,c.label]),prior.types),materials:!same(l.materials?.map(c=>[c.componentId,c.typeId,c.label]),prior.materials),wires:!same(p.wires.map(w=>w.from.c+'/'+w.from.p+'>'+w.to.c+'/'+w.to.p),prior.wires),quiz:!same(l.quiz,prior.quiz),guide:!same(l.beginnerSteps,prior.guide),hall:s.n==='20'&&!same(p.components.find(c=>c.id==='s1')?.sensing,prior.hall)}));
   list.push(id);
   continue;
 }
 const expected='“'+l.title+'” konusunda hangi temel teknik ilke doğrudur?';
 if(l.quiz?.question!==expected||l.quiz.answer!==0||l.quiz.options?.length!==3)throw Error('Specific quiz already exists '+id);
 const originalProject=JSON.stringify(p),originalSteps=JSON.stringify(l.steps),oldReview={...l.pedagogyReview};
 if(s.refs){
  if(s.kind!=='quiz'||p.wires.length!==0||p.components.some((c,i)=>!['proximity','capacitive-detector','photoeye'][i]||c.typeId!==['proximity','capacitive-detector','photoeye'][i]))throw Error('Concept donor unexpectedly changed '+id);
  const oldTypes=p.components.map(c=>c.typeId);
  p.components.forEach((c,i)=>{c.typeId=s.refs[i][0];c.label=s.refs[i][1]});
  l.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,
   why:'Yalnız kavramsal katalog örneği; bu sayfada kablolu simülasyon, fiziksel model veya üretici testi bulunmaz.'}));
  l.pedagogyReview={...l.pedagogyReview,previousConceptComponents:oldTypes,componentIds:p.components.map(c=>c.typeId)};
 }
 l.quiz={question:s.q,options:[...s.opts],answer:0,why:s.why};
 l.beginnerSteps=[...s.guide];
 l.pedagogyReview={...l.pedagogyReview,sourceSpecificQuizVersion:'v1.19.20-sensor-followup-batch-x',
  physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,
  sourceCircuitPreserved:!s.refs,conceptualMaterialsCorrected:!!s.refs};
 if(JSON.stringify(l.steps)!==originalSteps||(!s.refs&&JSON.stringify(l.project)!==originalProject))throw Error('Protected circuit modified '+id);
 if(l.pedagogyReview.titleTopologyStatus!==oldReview.titleTopologyStatus||l.pedagogyReview.titleTopologyIssue!==oldReview.titleTopologyIssue)throw Error('Review altered '+id);
 list.push(id);
}
L._sensorFollowupBatchX=true;
L._sensorFollowupBatchXTargets=list;
})(typeof window==='undefined'?globalThis:window);