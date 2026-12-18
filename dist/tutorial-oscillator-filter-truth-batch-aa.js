/* Follow-up to accepted SC182–189: correct source-specific SC190+ teaching only.
 * SC201/202 are PASSIVE RC examples, not their original "aktif filtre" labels.
 * All wires and component instances stay byte-for-byte unchanged. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;
if(!L||L._oscillatorFilterTruthBatchAA)return;
const specs=[
['09',8,12,'DIODE_CLIPPER_GRAPH_REPAIRED',
 'Sanal 1N4148 kırpıcıda D1 diyodu neyi sınırlar?',
 ['Çıkışın referans düğümünün üzerine çıkabileceği gerilimi','İşaretin frekansını her zaman 50 Hz yapmayı','Devreyi kendi başına osilatöre çevirmeyi'],
 'D1, çıkış düğümü ile sanal 12 V referans arasında bulunur. Diyodun iletimi çıkış yükselmesini sınırlar; gerçek DC aktarım eğrisi henüz kabul edilmedi.',
 ['Önce RV1 ayarını, D1 A/K yönünü ve ayrı referans bölücüsünü bul.','Çıkış sınırlama ile salınım üretmenin neden farklı şeyler olduğunu açıkla.','Sayısal gerilim aktarımını ölçülmüş/kalibre edilmiş sonuç olarak sunma.']],
['11',3,0,'REVIEW',
 'Miller etkisinde geri besleme kapasitesinin girişteki etkisi neye bağlıdır?',
 ['Yükseltecin gerilim kazancına ve uçlar arası kapasiteye','Yalnız 50 Hz şebeke frekansına','Kondansatörün fiziksel renginin seçimine'],
 'Miller etkisi, yükselteç giriş-çıkış arasındaki kapasitenin girişteki görünen etkisini değiştirebilir. Bu sayfa bağlantılı devre veya frekans ölçümü değildir.',
 ['Bir giriş-çıkış kazancı ile aradaki kapasite arasında ilişki kur.','Referans elemanlarını çalışan yükselteç gibi değerlendirme.']],
['12',3,0,'REVIEW',
 'Bootstrap devresinde kondansatörün yeniden şarj edilmesi neden gerekir?',
 ['Yükseltilen sürücü seviyesinin zamanla korunabilmesi için','Her kondansatörü sınırsız enerji kaynağı yapmak için','Transistörün tüm uçlarını aynı potansiyele bağlamak için'],
 'Bootstrap tekniği uygun koşullarda geçici bir referans/gerilim kaydırma sağlar. Bağlantılı sürücü ve gerçek yük testi burada yoktur.',
 ['Kondansatörün enerji depolama ve yeniden şarj görevini ayır.','Bu kavramsal sayfadan çalışan gerçek sürücü sonucu çıkarma.']],
['13',8,14,'LM358_SCHMITT_GRAPH_REPAIRED',
 'LM358P Schmitt Trigger neden iki farklı anahtarlama eşiği gösterebilir?',
 ['Pozitif geri besleme, girişin artış ve azalış yönünde ayrı eşikler oluşturabilir','Çıkış yalnız osilatör olduğu için','Tüm LM358 çıkışları her zaman besleme gerilimine eşit olduğu için'],
 'R2 pozitif geri beslemesi histerezis davranışının temelidir. Sayısal eşikler veya üretici çıkış sınırları bu derste doğrulanmış sayılmaz.',
 ['RV1 girişini, R1 ve R2 pozitif geri besleme yolunu ayırt et.','Giriş artarken ve azalırken anahtarlama eşiklerinin neden ayrılabildiğini anlat.','Native histerezis ve fiziksel LM358P kabulünün hâlâ açık olduğunu unutma.']],
['20',6,8,'SOURCE_TOPOLOGY_REPAIRED_NATIVE_PENDING',
 'Pasif RC bant geçiren şemada yüksek ve alçak frekanslar nasıl bastırılır?',
 ['C1/R1 yüksek geçişi ile R2/C2 alçak geçişi art arda davranır','Devrede bulunmayan bir op-amp osilasyon üretir','Filtre her frekansta aynı kazancı garanti eder'],
 'Şemada op-amp veya aktif kazanç elemanı yoktur; verilen devre pasif RC bant geçiren örnektir. Native frekans cevabı ve gerçek aktarım kabul edilmemiştir.',
 ['Önce C1/R1 yüksek geçiren kolu tanı.','Ardından R2/C2 alçak geçiren kolu ve ortak çıkışı incele.','Bunun gerçek aktif filtre olmadığını ve frekans kabulünün açık olduğunu belirt.'],
 'Bant geçiren RC filtre (pasif örnek)'],
['21',8,11,'SOURCE_TOPOLOGY_REPAIRED_NATIVE_PENDING',
 'Twin-T pasif bant durduran ağda hangi iki kol birlikte çentik oluşturur?',
 ['R1/R2 ve C3 koluyla C1/C2 ve R3 kolu','Bir op-ampın bulunmayan iki çıkışı','PWM üreteciyle bir röle bobini'],
 'İki T kolu belirli frekansın bastırılmasına yardımcı olur; bu şemada aktif yükselteç bulunmaz. Native frekans cevabı bekliyor.',
 ['Dirençli R1/R2 kolunu ve C3 şöntünü bul.','Kapasitif C1/C2 kolunu ve R3 şöntünü ayırt et.','Bu pasif twin-T örneğinin aktif filtre kabulü taşımadığını açıkla.'],
 'Bant durduran twin-T filtre (pasif örnek)'],
['22',2,0,'REVIEW',
 'FM modülasyonunda gönderilen bilgi taşıyıcı sinyalin neyini değiştirir?',
 ['Anlık frekansını','Her durumda yalnız DC gerilimini','Bir rölenin NO/NC kontağını'],
 'Bu sayfada FM verici bloku kavramsal referanstır. Anten çıkışı, yayın gücü ve modülasyon spektrumu doğrulanmış değildir.',
 ['FM’de taşıyıcının anlık frekans değişimi ile bilgi iletimini ilişkilendir.','Bu referansı çalışan RF verici veya yayın testi olarak değerlendirme.']],
['23',1,0,'REVIEW',
 'FM alıcı, seçilen radyo kanalındaki ses veya veriyi nasıl geri elde eder?',
 ['Taşıyıcının anlık frekans değişimlerini demodüle ederek.','Alıcı çıkışına yalnızca daha büyük bir direnç ekleyerek.','RF alıcı simgesini ölçülmüş ses çıkışı sayarak.'],
 'FM alıcı önce uygun RF kanalını seçer, ardından taşıyıcının frekans değişiminden bilgiyi geri elde eder. Bu kart yalnız kablosuz bir alıcı referansıdır; gerçek alım, duyarlılık veya ses çıkışı ölçülmedi.',
 ['Önce bir radyo kanalını seçmekle o kanaldaki bilgiyi çözmenin farklı işler olduğunu düşün.',
  'Demodülasyonun frekans değişimindeki bilgiyi ses veya veri işaretine dönüştürdüğünü açıkla.',
  'Bu kartta tek alıcı sembolü var; anten, kablo ve ölçüm bulunmadığından çalışır devre sayma.']]
];
for(const [suffix,count,wires,status,question,options,why,guide,displayTitle] of specs){
 const id='oscillator-filter-apps-src-'+suffix,l=L.byId[id];
 // Preserve previously authored concept cards; do not infer a wired or accepted circuit.
 const authored={
  "11": {
    "title": "Miller devresi",
    "components": [
      {
        "id": "pg0",
        "typeId": "lm358p-dip8",
        "x": 100,
        "y": 170,
        "rotation": 0,
        "ref": "X1",
        "label": "Yükselteç / karşılaştırıcı bloğu",
        "state": false,
        "address": "",
        "note": "",
        "realElectronicsReplacement": true
      },
      {
        "id": "pg1",
        "typeId": "resistor",
        "x": 330,
        "y": 170,
        "rotation": 0,
        "ref": "X2",
        "label": "Direnç",
        "state": false,
        "address": "",
        "note": ""
      },
      {
        "id": "pg2",
        "typeId": "capacitor",
        "x": 560,
        "y": 170,
        "rotation": 0,
        "ref": "X3",
        "label": "Kondansatör",
        "state": false,
        "address": "",
        "note": ""
      }
    ],
    "materials": [
      {
        "componentId": "pg0",
        "typeId": "lm358p-dip8",
        "label": "Yükselteç / karşılaştırıcı bloğu",
        "why": "Bu eleman ders başlığındaki gerçek işlevi doğrudan göstermek için seçildi."
      },
      {
        "componentId": "pg1",
        "typeId": "resistor",
        "label": "Direnç",
        "why": "Akıma karşı direnç oluşturur; Ohm Kanunu ve dirençli devrelerin temel elemanıdır."
      },
      {
        "componentId": "pg2",
        "typeId": "capacitor",
        "label": "Kondansatör",
        "why": "Elektrik yükü depolar; simülasyonda i=C·dv/dt bağıntısına göre şarj/deşarj olur ve AC devrede kapasitif reaktans oluşturur."
      }
    ],
    "quiz": {
      "question": "Miller devresindeki geri besleme kapasitesi giriş kapasitesini nasıl etkileyebilir?",
      "options": [
        "Her zaman sıfırlar",
        "Her zaman aynı bırakır",
        "Kazanca bağlı olarak görünür kapasiteyi değiştirebilir"
      ],
      "answer": 2,
      "why": "Miller eşdeğeri iki düğüm arasındaki kapasite ve gerilim ilişkisine bağlıdır."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "Miller devresindeki geri besleme kapasitesi giriş kapasitesini nasıl etkileyebilir?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "review": {
      "version": "v1.19.0-pedagogy10",
      "reviewed": true,
      "title": "Miller devresi",
      "componentIds": [
        "lm358p-dip8",
        "resistor",
        "capacitor"
      ],
      "noSubstitute": true,
      "batch": "MIXED-ENGINEERING-CONCEPT-03",
      "physicalAcceptance": false,
      "windowsVisualAcceptance": false
    },
    "explanation": "Miller eşdeğeri iki düğüm arasındaki kapasite ve gerilim ilişkisine bağlıdır. Bu bağlantısız kavram panosudur; gösterilen malzemeler temsili olabilir, enerji verilmez ve canlı simülasyon yapılmaz.",
    "summary": "Miller eşdeğeri iki düğüm arasındaki kapasite ve gerilim ilişkisine bağlıdır."
  },
  "12": {
    "title": "Boot strap devresi",
    "components": [
      {
        "id": "pg0",
        "typeId": "arduino-bd139",
        "x": 100,
        "y": 170,
        "rotation": 0,
        "ref": "X1",
        "label": "Transistör",
        "state": false,
        "address": "",
        "note": ""
      },
      {
        "id": "pg1",
        "typeId": "resistor",
        "x": 330,
        "y": 170,
        "rotation": 0,
        "ref": "X2",
        "label": "Direnç",
        "state": false,
        "address": "",
        "note": ""
      },
      {
        "id": "pg2",
        "typeId": "capacitor",
        "x": 560,
        "y": 170,
        "rotation": 0,
        "ref": "X3",
        "label": "Kondansatör",
        "state": false,
        "address": "",
        "note": ""
      }
    ],
    "materials": [
      {
        "componentId": "pg0",
        "typeId": "arduino-bd139",
        "label": "Transistör",
        "why": "Gerçek NPN BJT’dir; beyz-emetör gerilimi yeterli olduğunda kolektör-emetör akım yolunu sürer."
      },
      {
        "componentId": "pg1",
        "typeId": "resistor",
        "label": "Direnç",
        "why": "Akıma karşı direnç oluşturur; Ohm Kanunu ve dirençli devrelerin temel elemanıdır."
      },
      {
        "componentId": "pg2",
        "typeId": "capacitor",
        "label": "Kondansatör",
        "why": "Elektrik yükü depolar; simülasyonda i=C·dv/dt bağıntısına göre şarj/deşarj olur ve AC devrede kapasitif reaktans oluşturur."
      }
    ],
    "quiz": {
      "question": "Bootstrap tekniğinde girişe benzer hareket eden düğüm ne sağlayabilir?",
      "options": [
        "İlgili eleman üzerindeki AC gerilim farkını azaltabilir",
        "Daima yüksek güç üretir",
        "Her durumda akımı iki katına çıkarır"
      ],
      "answer": 0,
      "why": "Bootstrap uygun topolojide etkin empedansı artırabilir; gerçek bağlantı burada modellenmemiştir."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "Bootstrap tekniğinde girişe benzer hareket eden düğüm ne sağlayabilir?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "review": {
      "version": "v1.19.0-pedagogy10",
      "reviewed": true,
      "title": "Boot strap devresi",
      "componentIds": [
        "arduino-bd139",
        "resistor",
        "capacitor"
      ],
      "noSubstitute": true,
      "batch": "MIXED-ENGINEERING-CONCEPT-03",
      "physicalAcceptance": false,
      "windowsVisualAcceptance": false
    },
    "explanation": "Bootstrap uygun topolojide etkin empedansı artırabilir; gerçek bağlantı burada modellenmemiştir. Bu bağlantısız kavram panosudur; gösterilen malzemeler temsili olabilir, enerji verilmez ve canlı simülasyon yapılmaz.",
    "summary": "Bootstrap uygun topolojide etkin empedansı artırabilir; gerçek bağlantı burada modellenmemiştir."
  },
  "22": {
    "title": "FM verici",
    "components": [
      {
        "id": "pg0",
        "typeId": "tutorial-rf-transmitter",
        "x": 100,
        "y": 170,
        "rotation": 0,
        "ref": "X1",
        "label": "FM verici bloğu",
        "state": false,
        "address": "",
        "note": ""
      },
      {
        "id": "pg1",
        "typeId": "arduino-signal-generator",
        "x": 330,
        "y": 170,
        "rotation": 0,
        "ref": "X2",
        "label": "Modülasyon / sinyal kaynağı",
        "state": false,
        "address": "",
        "note": ""
      }
    ],
    "materials": [
      {
        "componentId": "pg0",
        "typeId": "tutorial-rf-transmitter",
        "label": "FM verici bloğu",
        "why": "Başlığın anlattığı gerçek eleman veya kavramı başka bir cihazla karıştırmadan doğrudan temsil eder."
      },
      {
        "componentId": "pg1",
        "typeId": "arduino-signal-generator",
        "label": "Modülasyon / sinyal kaynağı",
        "why": "Başlığın anlattığı gerçek eleman veya kavramı başka bir cihazla karıştırmadan doğrudan temsil eder."
      }
    ],
    "quiz": {
      "question": "FM taşıyıcı sapması ile taşıyıcı merkez frekansı aynı kavram mıdır?",
      "options": [
        "Evet, her zaman",
        "Hayır, sapma merkez frekanstan değişimi ifade eder",
        "Evet, sinyal düşükse"
      ],
      "answer": 1,
      "why": "Modülasyon bilgiye bağlı frekans değişimi oluşturur; kavram panosu yayın yapmaz."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "FM taşıyıcı sapması ile taşıyıcı merkez frekansı aynı kavram mıdır?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "review": {
      "version": "v1.19.0-pedagogy10",
      "reviewed": true,
      "title": "FM verici",
      "componentIds": [
        "tutorial-rf-transmitter",
        "arduino-signal-generator"
      ],
      "noSubstitute": true,
      "batch": "MIXED-ENGINEERING-CONCEPT-03",
      "physicalAcceptance": false,
      "windowsVisualAcceptance": false
    },
    "explanation": "Modülasyon bilgiye bağlı frekans değişimi oluşturur; kavram panosu yayın yapmaz. Bu bağlantısız kavram panosudur; gösterilen malzemeler temsili olabilir, enerji verilmez ve canlı simülasyon yapılmaz.",
    "summary": "Modülasyon bilgiye bağlı frekans değişimi oluşturur; kavram panosu yayın yapmaz."
  },
  "23": {
    "title": "FM alıcı",
    "components": [
      {
        "id": "pg0",
        "typeId": "tutorial-rf-receiver",
        "x": 100,
        "y": 170,
        "rotation": 0,
        "ref": "X1",
        "label": "FM alıcı bloğu",
        "state": false,
        "address": "",
        "note": ""
      }
    ],
    "materials": [
      {
        "componentId": "pg0",
        "typeId": "tutorial-rf-receiver",
        "label": "FM alıcı bloğu",
        "why": "Başlığın anlattığı gerçek eleman veya kavramı başka bir cihazla karıştırmadan doğrudan temsil eder."
      }
    ],
    "quiz": {
      "question": "FM alıcıda seçicilik hangi işlevi destekler?",
      "options": [
        "Her kanalı eşit toplamayı",
        "Kablo kesitini ölçmeyi",
        "İstenen kanalın diğerlerinden ayrılmasını"
      ],
      "answer": 2,
      "why": "Alıcı frekans seçiciliği ve demodülasyonu ayrı işlevlerdir."
    },
    "guide": [
      "Başlığı ve gösterilen temsili malzemeleri incele.",
      "FM alıcıda seçicilik hangi işlevi destekler?",
      "Yanıtını gerekçesiyle karşılaştır; gerçek devre veya ölçüm doğrulaması ayrı çalışmadır."
    ],
    "review": {
      "version": "v1.19.0-pedagogy10",
      "reviewed": true,
      "title": "FM alıcı",
      "componentIds": [
        "tutorial-rf-receiver"
      ],
      "noSubstitute": true,
      "batch": "MIXED-ENGINEERING-CONCEPT-03",
      "physicalAcceptance": false,
      "windowsVisualAcceptance": false
    },
    "explanation": "Alıcı frekans seçiciliği ve demodülasyonu ayrı işlevlerdir. Bu bağlantısız kavram panosudur; gösterilen malzemeler temsili olabilir, enerji verilmez ve canlı simülasyon yapılmaz.",
    "summary": "Alıcı frekans seçiciliği ve demodülasyonu ayrı işlevlerdir."
  }
};
 const prior=authored[suffix];
 if(prior&&['11','12','22','23'].includes(suffix)){
   // Restore the Miller conceptual card, retaining its zero-wire source identity.
   if(!l||l.kind!=='quiz'||l.topicId!=='oscillator-filter-apps'||
      l.project?.referenceOnly!==true||l.project.wires.length!==0||
      l.steps.length!==0||l.project.components.length!==prior.components.length)
     throw Error('ANA841 oscillator concept topology changed '+id);
   l.title=prior.title;
   l.project.components=JSON.parse(JSON.stringify(prior.components));
   l.materials=JSON.parse(JSON.stringify(prior.materials));
   l.quiz=JSON.parse(JSON.stringify(prior.quiz));
   l.beginnerSteps=[...prior.guide];
   l.pedagogyReview=JSON.parse(JSON.stringify(prior.review));
   l.explanation=prior.explanation;l.summary=prior.summary;
 }
 if(prior){
   const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   if(!l||l.topicId!=='oscillator-filter-apps'||l.title!==prior.title||l.kind!=='quiz'||
      l.project?.referenceOnly!==true||l.project?.components?.length!==count||
      l.project?.wires?.length!==0||l.steps?.length!==0||
      !same(l.pedagogyReview,prior.review)||!same(l.project.components,prior.components)||
      !same(l.materials,prior.materials)||!same(l.quiz,prior.quiz)||
      !same(l.beginnerSteps,prior.guide)||l.explanation!==prior.explanation||l.summary!==prior.summary)
      throw Error('Authored oscillator/filter concept changed '+id+'; differences='+JSON.stringify({title:l.title!==prior.title,review:!same(l.pedagogyReview,prior.review),components:!same(l.project.components,prior.components),materials:!same(l.materials,prior.materials),quiz:!same(l.quiz,prior.quiz),guide:!same(l.beginnerSteps,prior.guide),explanation:l.explanation!==prior.explanation,summary:l.summary!==prior.summary}));
   continue;
 }
 if(!l||l.topicId!=='oscillator-filter-apps'||l.project?.components?.length!==count||
  l.project?.wires?.length!==wires||l.steps?.length!==wires||
  l.pedagogyReview?.titleTopologyStatus!==status)throw Error('Locked oscillator/filter source not matched '+id);
 if(l.pedagogyReview?.independentPedagogicalAcceptance!==false||l.pedagogyReview?.physicalAcceptance!==false)throw Error('Protected acceptance changed '+id);
 if(!wires&&(l.kind!=='quiz'||l.project.referenceOnly!==true||l.pedagogyReview.titleTopologyIssue!=='NO_WIRED_CIRCUIT'))
  throw Error('Conceptual source no longer reference-only '+id);
 if(wires&&l.kind!=='wiring')throw Error('Expected virtual wired project '+id);
 if(suffix==='20'&&l.pedagogyReview.titleTopologyIssue!=='PASSIVE_BANDPASS_NATIVE_PENDING'||
    suffix==='21'&&l.pedagogyReview.titleTopologyIssue!=='TWIN_T_NOTCH_NATIVE_PENDING')
  throw Error('Locked passive filter native acceptance changed '+id);
 if(wires&&!l.project.wires.every(w=>l.project.components.some(c=>c.id===w.from?.c)&&l.project.components.some(c=>c.id===w.to?.c)))
  throw Error('Incomplete virtual wire endpoint '+id);
 const generic='“'+l.title+'” konusunda hangi temel teknik ilke doğrudur?';
 if(l.quiz?.question!==generic||l.quiz?.answer!==0||l.quiz.options?.length!==3)
  throw Error('Lesson quiz no longer generic; preserve '+id);
 const snapshot=JSON.stringify({components:l.project.components,wires:l.project.wires,steps:l.steps});
 l.quiz={question,options:[...options],answer:0,why};
 l.beginnerSteps=[...guide];
 if(displayTitle){
   const legacyTitle=suffix==='20'?'Bant geçiren aktif filtre':'Bant durduran aktif filtre';
   const isLegacy=l.title===legacyTitle;
   const isCorrected=l.title===displayTitle;
   if((!isLegacy&&!isCorrected)||l.project.name!=='Öğretici · '+l.title)
     throw Error('User-visible title differs '+id);
   // A previously reconciled passive RC title must not acquire a duplicate summary.
   if(isLegacy){
     l.title=displayTitle;
     l.project.name='Öğretici · '+displayTitle;
     l.summary='Bu dersin müfredat başlığında aktif filtre yazsa da kayıtlı devre '+(suffix==='20'?'pasif RC bant geçiren':'pasif twin-T bant durduran')+
      ' bir ağdır; op-amp/kazanç katı yoktur. '+l.summary;
   }
 }
 l.explanation=why+' '+l.explanation;
 l.pedagogyReview={...l.pedagogyReview,sourceTruthQuizVersion:'v1.19.20-oscillator-followup-aa',
   circuitPreserved:true,physicalAcceptance:false,independentPedagogicalAcceptance:false,windowsVisualAcceptance:false};
 if(snapshot!==JSON.stringify({components:l.project.components,wires:l.project.wires,steps:l.steps}))
  throw Error('Canonical wiring or steps altered '+id);
}
L._oscillatorFilterTruthBatchAA=true;
})(typeof window==='undefined'?globalThis:window);