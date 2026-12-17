/* SC182–189: precise oscillator theory and virtual two-BD139 questions.
   Existing oscillator HOLD, transistor graphs, native switching and acceptance flags stay locked. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;
if(!L||L._oscillatorSourceBatchZ)return;
const lessons=[
 ['01','Colpitts osilatör',0,4,
  'Colpitts osilatörde geri besleme oranını hangi eleman grubu belirler?',
  ['LC ağındaki iki kondansatörün oluşturduğu kapasitif bölücü','Yalnız bir rölenin normalde açık kontağı','Tek başına besleme geriliminin kutbu'],
  'İki kapasitenin oranı geri beslemeyi; bobin ve eşdeğer kapasite rezonansı etkiler. Burada bağlanmış osilatör veya ölçülmüş frekans yoktur.'],
 ['02','Hartley osilatör',0,4,
  'Hartley osilatörün geri beslemesini Colpitts’ten ayıran temel parça hangisidir?',
  ['Bölünmüş/endüktif bobin yolu ya da bobin tap noktası','Colpitts tipi iki kondansatör bölücüsü','Ayrı bir dijital saat sayacı'],
  'Hartley endüktif geri besleme kullanır. Bobin ve kondansatörün şemada yan yana görünmesi salınım kanıtı değildir.'],
 ['03','Kristal osilatör',0,4,
  'Bu kristal osilatör referansında kuvars rezonatörün temel katkısı nedir?',
  ['Dar bantlı rezonansla frekans kararlılığına katkı sağlamak','Dış sürücü olmadan devreyi otomatik beslemek','Her koşulda tam 4 MHz çıkışın ölçüldüğünü kanıtlamak'],
  'Kristal uygun osilatör sürücüsü ve yük koşullarıyla kullanılır. Referans materyalinde çalışan sürücü veya ölçülmüş çıkış bulunmaz.'],
 ['04','RC faz kaymalı osilatör',0,7,
  'RC faz kaymalı osilatörün salınım koşulunda hangi iki etki birlikte gerekir?',
  ['RC kademelerinin faz kaydırması ve aktif yükseltecin yeterli çevrim kazancı','Kondansatörleri yalnız aynı sırada dizmek','Bir filtreyi çıkışa bağlamadan doğrudan ses ürettiğini varsaymak'],
  'RC ağı fazı değiştirir; aktif geri besleme döngüsünün faz ve kazanç koşulu ayrıca sağlanmalıdır. Çalışan bağlantı henüz yoktur.'],
 ['05','Wien köprü osilatörü',0,5,
  'Eşit R ve C varsayımıyla Wien köprüsü hangi özelliği seçmeye yardım eder?',
  ['Yaklaşık 1/(2πRC) frekansındaki uygun geri besleme noktasını','Herhangi bir frekansta kazançsız osilasyonu','Ölçüm yapılmadan gerçek cihazın frekans kararlılığını'],
  'Wien RC köprüsü frekans seçer. Genlik denetimi ve yeterli aktif kazanç ayrıca gerekir; bağlantılı devre yoktur.'],
 ['06','Transistörlü tek kararlı multivibratör',21,13,
  'Sanal iki-BD139 tek kararlı devrede S1 kısa tetiklemesinden sonra ne olur?',
  ['Yaklaşık 693 ms darbenin ardından devre kararlı başlangıç durumuna döner','SET ve RESET ile son durum sonsuza kadar saklanır','Q1 ve Q2 sürekli, tetiklemesiz sırayla yanar'],
  'Tek kararlı model geçici darbe üretir, tuş basılıyken kendini tekrar tetiklemez. Süre ideal RB2×C1×ln2 modelidir.',
  ['S1’in darbe tetikleyicisi olduğunu ve Q1/Q2’nin ayrı görevlerini tanı.','Sanal S1 bas/bırak sonrasında yaklaşık 693 ms geçici Q1 durumu ile Q2 kararlı durumunu karşılaştır.','Bu ideal darbe modelinin fiziksel BD139 veya SPICE doğrulaması olmadığını hatırla.']],
 ['07','Transistörlü çift kararlı multivibratör',20,13,
  'Sanal iki-BD139 çift kararlı devrede SET bırakıldığında ne gerçekleşir?',
  ['Son seçilen durum, RESET verilinceye kadar sanal bellekte kalır','Devre her 693 ms’de otomatik olarak yön değiştirir','İki buton aynı anda basıldığında gerçek cihaz güvenliği doğrulanmış olur'],
  'Çapraz bağlı iki BD139, sanal SET/RESET belleği olarak modellenir. Her iki komutun birlikte verilmesi yalnız yazılımda güvenli kapalı çıkış üretir.',
  ['Q1 ve Q2 çapraz geri besleme kollarını, S1 SET ile S2 RESET’i ayırt et.','Sanal SET bas/bırak ve RESET bas/bırak durumlarında Q1/Q2 bellek durumunu karşılaştır.','Gerçek metastabilite, üretici toleransı veya fiziksel güvenlik kabulü verilmediğini belirt.']],
 ['08','Transistörlü kararsız multivibratör',14,9,
  'Sanal iki-BD139 kararsız multivibratörde tetikleme olmadan hangi değişim görülür?',
  ['Q1 ve Q2 ideal çapraz RC zamanlamayla dönüşümlü iletime geçer','Bir kez SET basıldıktan sonra çıkış sonsuza kadar sabit kalır','İki transistör de yalnız manüel STOP ile kapanabilir'],
  'İdeal simülatörde her yarım periyot yaklaşık 693 ms, tam periyot yaklaşık 1,386 s ve frekans yaklaşık 0,721 Hz’dir.',
  ['Q1 ve Q2’nin çapraz C1/C2 yollarını ve RB1/RB2 zamanlama dirençlerini tanı.','Sanal zaman ilerledikçe Q1 ve Q2’nin dönüşümlü durumlarını izle; yaklaşık 0,721 Hz ideal frekansı yorumla.','Bu sayıları fiziksel BD139 osilasyon veya SPICE kabulü sayma.']]
];
for(const [suffix,title,wires,parts,question,options,why,steps] of lessons){
 const id='oscillator-filter-apps-src-'+suffix,l=L.byId[id];
 if(!l||l.topicId!=='oscillator-filter-apps'||l.title!==title||!l.project||l.project.wires.length!==wires||
    l.project.components.length!==parts||l.steps?.length!==(wires||0))
   throw Error('Locked oscillator source not matched '+id);
 // Earlier authored conceptual oscillator cards remain unwired; no circuit acceptance is inferred.
 const authored={
  "01": {
    "components": [
      [
        "pg0",
        "arduino-bd139",
        "Transistör"
      ],
      [
        "pg1",
        "reactor",
        "Bobin / endüktans"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "c2",
        "capacitor",
        "İkinci Colpitts bölücü kondansatörü"
      ]
    ],
    "materials": [
      [
        "pg0",
        "arduino-bd139",
        "Transistör"
      ],
      [
        "pg1",
        "reactor",
        "Bobin / endüktans"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "c2",
        "capacitor",
        "İkinci Colpitts bölücü kondansatörü"
      ]
    ],
    "quiz": {
      "question": "LC osilatörde rezonans frekansını hangi iki büyüklük belirler?",
      "options": [
        "Kablo rengi ve uzunluğu",
        "Eşdeğer endüktans ve kapasite",
        "Besleme akımı ve sigorta rengi"
      ],
      "answer": 1,
      "why": "İdeal LC rezonansı f=1/(2π√(LC)) ile ilişkilidir; gerçek salınım şartları ayrıca gerekir."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "LC osilatörde rezonans frekansını hangi iki büyüklük belirler?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "referenceOnly": true,
    "acceptance": null
  },
  "02": {
    "components": [
      [
        "pg0",
        "arduino-bd139",
        "Transistör"
      ],
      [
        "pg1",
        "reactor",
        "Bobin / endüktans"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "l2",
        "reactor",
        "İkinci Hartley endüktans/tap bölümü"
      ]
    ],
    "materials": [
      [
        "pg0",
        "arduino-bd139",
        "Transistör"
      ],
      [
        "pg1",
        "reactor",
        "Bobin / endüktans"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "l2",
        "reactor",
        "İkinci Hartley endüktans/tap bölümü"
      ]
    ],
    "quiz": {
      "question": "Hartley osilatöründe bobin bölücü hangi görevi görür?",
      "options": [
        "Sinyali daima doğrultur",
        "Yük akımını kesin sıfırlar",
        "Rezonans ağından geri besleme sağlar"
      ],
      "answer": 2,
      "why": "Endüktif bölücü ve yükselteç birlikte salınım koşullarına katkı sağlar."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "Hartley osilatöründe bobin bölücü hangi görevi görür?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "referenceOnly": true,
    "acceptance": null
  },
  "03": {
    "components": [
      [
        "pg0",
        "hc49-4mhz-crystal",
        "Kuvars kristal"
      ],
      [
        "pg1",
        "arduino-bd139",
        "Transistör"
      ],
      [
        "pg2",
        "capacitor",
        "C1 · temsili 22 pF kristal yük kapasitesi"
      ],
      [
        "c2",
        "capacitor",
        "Temsili 22 pF ikinci kristal yük kapasitesi"
      ]
    ],
    "materials": [
      [
        "pg0",
        "hc49-4mhz-crystal",
        "Kuvars kristal"
      ],
      [
        "pg1",
        "arduino-bd139",
        "Transistör"
      ],
      [
        "pg2",
        "capacitor",
        "C1 · temsili 22 pF kristal yük kapasitesi"
      ],
      [
        "c2",
        "capacitor",
        "Temsili 22 pF ikinci kristal yük kapasitesi"
      ]
    ],
    "quiz": {
      "question": "Kuvars osilatörde kristal tek başına çıkış sinyali üretir mi?",
      "options": [
        "Hayır, uygun aktif devre ve besleme gerekir",
        "Evet, her koşulda",
        "Evet, yalnız kristal adı yazıyorsa"
      ],
      "answer": 0,
      "why": "Kristal rezonans elemanıdır; sürdürülen salınım için uygun devre gerekir."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "Kuvars osilatörde kristal tek başına çıkış sinyali üretir mi?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "referenceOnly": true,
    "acceptance": null
  },
  "04": {
    "components": [
      [
        "pg0",
        "lm358p-dip8",
        "İşlemsel yükselteç"
      ],
      [
        "pg1",
        "resistor",
        "Direnç"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "r2",
        "resistor",
        "İkinci RC faz kaydırma direnci"
      ],
      [
        "c2",
        "capacitor",
        "İkinci RC faz kaydırma kondansatörü"
      ],
      [
        "r3",
        "resistor",
        "Üçüncü RC faz kaydırma direnci"
      ],
      [
        "c3",
        "capacitor",
        "Üçüncü RC faz kaydırma kondansatörü"
      ]
    ],
    "materials": [
      [
        "pg0",
        "lm358p-dip8",
        "İşlemsel yükselteç"
      ],
      [
        "pg1",
        "resistor",
        "Direnç"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "r2",
        "resistor",
        "İkinci RC faz kaydırma direnci"
      ],
      [
        "c2",
        "capacitor",
        "İkinci RC faz kaydırma kondansatörü"
      ],
      [
        "r3",
        "resistor",
        "Üçüncü RC faz kaydırma direnci"
      ],
      [
        "c3",
        "capacitor",
        "Üçüncü RC faz kaydırma kondansatörü"
      ]
    ],
    "quiz": {
      "question": "RC faz kaymalı osilatörde faz koşulu yanında hangi koşul önemlidir?",
      "options": [
        "Kablo etiketi",
        "Çevrim kazancı",
        "Sadece kondansatör sayısı"
      ],
      "answer": 1,
      "why": "Salınımın başlaması ve sürmesi için faz ve kazanç koşulları birlikte değerlendirilir."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "RC faz kaymalı osilatörde faz koşulu yanında hangi koşul önemlidir?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "referenceOnly": true,
    "acceptance": null
  },
  "05": {
    "components": [
      [
        "pg0",
        "lm358p-dip8",
        "İşlemsel yükselteç"
      ],
      [
        "pg1",
        "resistor",
        "Direnç"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "r2",
        "resistor",
        "Wien köprü ikinci direnç referansı"
      ],
      [
        "c2",
        "capacitor",
        "Wien köprü ikinci kondansatör"
      ]
    ],
    "materials": [
      [
        "pg0",
        "lm358p-dip8",
        "İşlemsel yükselteç"
      ],
      [
        "pg1",
        "resistor",
        "Direnç"
      ],
      [
        "pg2",
        "capacitor",
        "Kondansatör"
      ],
      [
        "r2",
        "resistor",
        "Wien köprü ikinci direnç referansı"
      ],
      [
        "c2",
        "capacitor",
        "Wien köprü ikinci kondansatör"
      ]
    ],
    "quiz": {
      "question": "Wien köprü osilatörünün ideal eşit R ve C ağı için seçici frekans nedir?",
      "options": [
        "RC/2π",
        "R+C",
        "1/(2πRC)"
      ],
      "answer": 2,
      "why": "Eşit bileşenli ideal Wien ağı belirli frekansta uygun faz koşulu sağlar."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "Wien köprü osilatörünün ideal eşit R ve C ağı için seçici frekans nedir?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "referenceOnly": true,
    "acceptance": null
  }
};
 const prior=authored[suffix];
 if(prior&&['01','02','03','04','05'].includes(suffix)){
   // Repair the source-specific Colpitts concept; never promote it to a live circuit.
   if(l.kind!=='quiz'||l.project.referenceOnly!==true||
      l.project.wires.length!==0||l.steps.length!==0||
      l.project.components.length!==prior.components.length)
     throw Error('ANA840 oscillator topology changed '+id);
   l.project.components.forEach((c,i)=>{
     if(c.id!==prior.components[i][0])throw Error('ANA840 oscillator identity changed '+id);
     c.typeId=prior.components[i][1];c.label=prior.components[i][2];
   });
   l.materials=prior.materials.map(([componentId,typeId,label])=>({componentId,typeId,label}));
   l.quiz=JSON.parse(JSON.stringify(prior.quiz));
   l.beginnerSteps=[...prior.guide];
   l.pedagogyReview={...l.pedagogyReview,batch:'MIXED-ENGINEERING-CONCEPT-03',
     physicalAcceptance:false,windowsVisualAcceptance:false};
   if(prior.acceptance===null)delete l.pedagogyReview.independentPedagogicalAcceptance;
 }
 if(prior){
   const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   if(l.kind!=='quiz'||l.project.referenceOnly!==true||
      l.pedagogyReview?.batch!=='MIXED-ENGINEERING-CONCEPT-03'||
      l.pedagogyReview.physicalAcceptance!==false||l.pedagogyReview.windowsVisualAcceptance!==false||
      (l.pedagogyReview.independentPedagogicalAcceptance??null)!==prior.acceptance||
      !same(l.project.components.map(c=>[c.id,c.typeId,c.label]),prior.components)||
      !same(l.materials?.map(c=>[c.componentId,c.typeId,c.label]),prior.materials)||
      !same(l.quiz,prior.quiz)||!same(l.beginnerSteps,prior.guide))
      throw Error('Authored oscillator concept changed '+id+'; differences='+JSON.stringify({kind:l.kind!=='quiz',reference:l.project.referenceOnly!==true,batch:l.pedagogyReview?.batch!=='MIXED-ENGINEERING-CONCEPT-03',acceptance:(l.pedagogyReview.independentPedagogicalAcceptance??null)!==prior.acceptance,components:!same(l.project.components.map(c=>[c.id,c.typeId,c.label]),prior.components),materials:!same(l.materials?.map(c=>[c.componentId,c.typeId,c.label]),prior.materials),quiz:!same(l.quiz,prior.quiz),guide:!same(l.beginnerSteps,prior.guide)}));
   continue;
 }
 if(wires===0){
   if(l.kind!=='quiz'||l.project.referenceOnly!==true||l.pedagogyReview?.titleTopologyIssue!=='NO_WIRED_CIRCUIT')throw Error('Unwired oscillator unexpectedly converted '+id);
 }else{
   if(l.kind!=='wiring'||l.pedagogyReview?.nativeDynamicAcceptance!==false)throw Error('Protected BD139 dynamics changed '+id);
   if(l.project.components.filter(c=>c.typeId==='bd139-npn').length!==2||
      !l.project.components.some(c=>c.mq07StandaloneBjtMonostable||c.mq07StandaloneBjtBistable||c.mq07StandaloneBjtAstable))
     throw Error('Locked two-BD139 graph absent '+id);
 }
 if(l.pedagogyReview?.physicalAcceptance!==false||
    l.pedagogyReview?.independentPedagogicalAcceptance!==false)throw Error('Unexpected acceptance change '+id);
 const generic='“'+title+'” konusunda hangi temel teknik ilke doğrudur?';
 if(l.quiz?.question!==generic||l.quiz.answer!==0||l.quiz.options?.length!==3)
   throw Error('Existing source-specific question: preserve '+id);
 const canonicalProject=JSON.stringify(l.project),canonicalSteps=JSON.stringify(l.steps);
 l.quiz={question,options:[...options],answer:0,why};
 if(steps)l.beginnerSteps=[...steps];
 l.pedagogyReview={...l.pedagogyReview,oscillatorSourceQuizVersion:'v1.19.20-oscillator-batch-z',
  circuitPreserved:true,physicalAcceptance:false,independentPedagogicalAcceptance:false,windowsVisualAcceptance:false};
 if(JSON.stringify(l.project)!==canonicalProject||JSON.stringify(l.steps)!==canonicalSteps)
   throw Error('Oscillator electrical source changed '+id);
}
L._oscillatorSourceBatchZ=true;
})(typeof window==='undefined'?globalThis:window);