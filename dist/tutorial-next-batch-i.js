/* MQ-07 — Batch I: canonical control and instrument loop lessons. Original graphs are immutable. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;
if(!L||L._nextBatchI)return;
const specs={
 'control-combinations':[
  ['Kumanda kombinasyonu: mühürleme','Start/Stop yolunun yardımcı NO kontak üzerinden tutma işlevini incele.','Mühürleme hangi elemanla sağlanır?',['Rölenin yardımcı NO kontağı','Stop butonunu iptal ederek','Nötr ile fazı birleştirerek']],
  ['Röle üzerinden sinyal lambası','Bobin devresiyle yardımcı kontaktaki ayrı lamba devresini ayırt et.','Röle yardımcı kontağı neyi kontrol eder?',['Ayrı yük akım yolunu','Kaynak frekansını','Bütün kablo renklerini']],
  ['PNP sensör röle ve lamba','Sanal PNP algılama sinyaliyle röle bobini ve lamba arasındaki nedenselliği izle.','PNP çıkışı algılandığında nereye kumanda eder?',['Röle bobinine','Koruma toprağının kesilmesine','Besleme geriliminin iki katına']],
  ['Kontaktör üzerinden çalışma göstergesi','Start ve Stop komutlarıyla kontaktörün yardımcı NO durumunu yorumla.','Çalışma göstergesi neden yanar?',['Yardımcı NO kontak kapanıp devresini tamamlar','Kontaktörün etiketi değişir','Stop sürekli açık kalır']]
 ],
 'loop-420':[
  ['4–20 mA kapalı döngü','Transmitter, ampermetre ve sanal 24 V kaynağın tek kapalı döngüdeki görevini ayırt et.','Akım ölçeri devreye nasıl dahil ederiz?',['Seri akım yolunda','Rastgele açık uçta','Yalnız lambaya paralel']],
  ['4–20 mA üzerinde 250 Ω yük','Sanal dirençte akımın yük gerilimiyle ilişkisini gözlemle.','250 Ω üzerinde 20 mA için ideal gerilim kaçtır?',['5 V','20 V','0,05 V']],
  ['Loop dönüş yolunu tanı','LOOP+ ve LOOP− uçlarının seri akım çevriminde neden birlikte bulunması gerektiğini açıkla.','Dönüş hattı açılırsa devre için ne söylenebilir?',['Kapalı akım yolu kalmaz','Akım kesin iki katına çıkar','Kaynak başka hatta dönüşür']],
  ['4–20 mA ve 1–5 V ölçek','Sanal 250 Ω alıcı yükünde akım ve gerilim eşleşmesini yorumla.','250 Ω üzerinde 4 mA için ideal gerilim kaçtır?',['1 V','4 V','24 V']]
 ],
 'loop-powered':[
  ['İki telli loop besleme','İki telli transmitterin besleme ve sinyal akımını aynı iki uçtan taşıdığını öğren.','Loop-powered vericide kaç işlevsel loop iletkeni vardır?',['İki','Dört','Sıfır']],
  ['Loop-powered 250 Ω yük','Transmitterin seri döngüsünde 250 Ω yükün nasıl kullanıldığını gözlemle.','Yük neden akım döngüsünde seri olur?',['Aynı akımın akması için','Beslemeyi kısa devre etmek için','Topraklamayı çıkarmak için']],
  ['Loop kaynak ve alıcı yönü','Kaynağın pozitif ucundan başlayıp LOOP+ / LOOP− üzerinden dönüş yolunu takip et.','Transmitterin loop girişine hangi hat gelir?',['Beslemenin pozitif yolu','Koruma iletkeni','Boşta bırakılmış prob']],
  ['Loop gerilim düşümü','250 Ω yükte sanal loop akımıyla yük gerilimini karşılaştır.','20 mA ve 250 Ω için gerilim nedir?',['5 V','1 V','250 V']]
 ],
 'active-passive':[
  ['Pasif verici ve kaynak','Pasif loop elemanı için ayrı 24 V kaynağın rolünü anlat.','Pasif loop için akımı sağlayan nedir?',['Harici döngü beslemesi','Yalnız ölçü aleti ekranı','Koruma topraklaması']],
  ['Pasif döngü ve seri yük','Yük direnci ve ampermetrenin aynı akım yoluna etkisini açıkla.','Aynı seri loop üzerinden hangi nicelik ortak geçer?',['Akım','Her elemanın uç gerilimi','Her elemanın direnci']],
  ['Aktif dönüştürücü çıkışı','Aktif dönüştürücünün kendi beslemesiyle sinyal çıkışını ayır.','Aktif analog çıkışın rolü nedir?',['Döngü akımını sürmek','Zorunlu ikinci aktif kaynağı seri bağlamak','Ampermetreyi atlamak']],
  ['Aktif/pasif ölçüm karşılaştırması','Sanal WAZ5 beslemesini ve OUT+/OUT− alıcı döngüsünü ayrı izle.','Aktif çıkış ile alıcı arasında ne korunur?',['Tamamlanmış seri ölçüm yolu','Kaynakların kısa devresi','Serbest uçtan okuma']]
 ]
};
const copy=o=>JSON.parse(JSON.stringify(o));
for(const [topic,rows] of Object.entries(specs)){
 for(let i=0;i<rows.length;i++){
  const id=topic+'-'+(i+1),l=L.byId[id],r=rows[i];
  if(!l||l.topicId!==topic||!l.project||!l.project.wires?.length||!l.project.components?.length)throw Error('Missing canonical circuit '+id);
  const ids=new Set(l.project.components.map(c=>c.id)),wireKeys=new Set(l.project.wires.map(w=>JSON.stringify([w.from?.c,w.from?.p,w.to?.c,w.to?.p])));
  if(!Array.isArray(l.steps)||l.steps.length!==l.project.wires.length)throw Error('Original guided step mismatch '+id);
  for(const w of l.project.wires)if(!ids.has(w.from?.c)||!ids.has(w.to?.c))throw Error('Invalid canonical component '+id);
  for(const s of l.steps)if(!wireKeys.has(JSON.stringify([s.from?.c,s.from?.p,s.to?.c,s.to?.p])))throw Error('Invalid canonical guided step '+id);
  const [heading,goal,question,answers]=r;
  const task='Yalnız sanal simülasyonda gerçek kaynak devresini gözlemle: '+goal+' Gerçek terminal etiketlerini izleyerek devreyi yeniden kur; doğrulanmamış ölçüm değerini gerçekleşmiş gibi kabul etme.';
  l.designStandard='rich-reference-v1';l.learningGoal=goal;l.summary=goal;l.explanation=task;
  l.measurementUpgrade={heading,goal,task,question,options:copy(answers),simulationOnly:true,sourceCircuitPreserved:true};
  l.beginnerSteps=['Devredeki gerçek sanal elemanları ve terminalleri tanı.','Kaynak devresindeki mevcut bağlantıları izle.',goal,'Mevcut bağlantıları yeniden kur.', 'Simülasyonda gözlemini yap ve soruyu cevapla.'];
  l.quiz={question,options:copy(answers),answer:0,why:goal};
  l.pedagogyReview={...l.pedagogyReview,previousVersion:l.pedagogyReview?.version||null,version:'v1.19.20-next-batch-i',codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,sourceCircuitPreserved:true};
 }
}

/* Pedagojik açıklamalar: SC034–041; yalnız gerçek ders içeriği. */
const lessonDetails={
  "control-combinations-1": {
    "goal": "Başlat butonunu bıraktığında K1 rölesinin kendi yardımcı kontağı sayesinde neden çalışmaya devam ettiğini anla.",
    "task": "Sanal devrede önce S1 Başlat'a bas; K1 bobini çalıştığında K1'in 13–14 mühürleme kontağının Start yoluna paralel ikinci yol oluşturduğunu izle. S1'i bırakınca tutma yolunun görevini, S0 Durdur'a basınca bu yolun nasıl kesildiğini karşılaştır.",
    "question": "S1 bırakıldığında K1 bobininin enerjili kalmasını hangi bağlantı sağlar?",
    "options": [
      "Stop çıkışından K1/13–14 üzerinden bobine giden paralel yol",
      "S0 Durdur butonunun sürekli basılı kalması",
      "Bobin dönüşünü kaynağın pozitif ucuna bağlamak"
    ],
    "points": [
      "S0/21–22 normalde kapalı Stop yoludur.",
      "S1/13–14 ile K1/13–14 bobinin A1 ucuna paralel yollar açar.",
      "K1/A2, G1/M dönüş ucuna bağlıdır."
    ],
    "steps": [
      "G1, S0, S1, K1 yardımcı kontağı ve bobini tanı.",
      "Sanal Başlat'a basıp K1'in tutma yolunu izle.",
      "Başlat'ı bırak ve rölenin durumunu gözlemle.",
      "Durdur'a basıp tutmanın neden sona erdiğini anlat.",
      "Altı kabloyu gerçek terminal adımlarıyla yeniden kur."
    ]
  },
  "control-combinations-2": {
    "goal": "Röle bobininin kumanda yolu ile lambanın ayrı yük yolunun nasıl birlikte çalıştığını öğren.",
    "task": "Sanal S1 butonuna basınca K1 bobininin enerjilenmesini ve K1'in 13–14 NO kontağının H1 lambasının ayrı besleme yolunu kapatmasını izle. Buton bırakıldığında lamba yolunu tekrar gözlemle; burada mühürleme kontağı bulunmadığını ayırt et.",
    "question": "H1 lambasının ayrı besleme kolunu hangi röle uçları açıp kapatır?",
    "options": [
      "K1/13–14 yardımcı NO kontağı",
      "K1/A1–A2 bobin uçları doğrudan",
      "G1/M'nin yerine geçen buton"
    ],
    "points": [
      "S1/13–14, K1/A1 bobin girişini kumanda eder.",
      "K1/A2, G1/M'ye döner.",
      "Ayrı lamba kolunda G1/P→K1/13–14→H1/X1→H1/X2→G1/M bulunur."
    ],
    "steps": [
      "S1 butonu ile K1 bobininin yolunu tanı.",
      "Ayrı K1/13–14–H1 lamba yolunu göster.",
      "Sanal S1'e basarken bobin ve lambayı birlikte izle.",
      "S1'i bırakınca NO kontağının durumunu karşılaştır.",
      "Altı bağlantıyı devrenin kendi uçlarıyla yeniden kur."
    ]
  },
  "control-combinations-3": {
    "goal": "PNP endüktif sensörün çıkışının röle bobinine, röle kontağının ise ayrı lambaya kumanda ettiğini anla.",
    "task": "Sanal B1 sensörünün kahverengi BN besleme, mavi BU dönüş ve siyah BK PNP çıkış uçlarını ayırt et. Sanal algılama durumunu değiştirirken BK'den K1/A1'e giden sinyal yolunu, ardından K1/13–14 üzerinden H1 lambasının yük yolunu izle. Desteklenmeyen algılamayı gerçekleşmiş sayma.",
    "question": "PNP sensörün BK ucundan çıkan sanal kumanda hattı nereye gider?",
    "options": [
      "K1/A1 bobin girişine",
      "H1/X2 dönüş ucuna",
      "G1/M'nin yerine"
    ],
    "points": [
      "B1/BN G1/P'ye, B1/BU G1/M'ye bağlıdır.",
      "B1/BK yalnız K1/A1'e kumanda sinyali taşır.",
      "K1'in NO 13–14 kontağı H1 için ayrı G1/P besleme yolu oluşturur."
    ],
    "steps": [
      "B1 sensörünün BN, BU ve BK uçlarını tanı.",
      "Sanal algılama hedefini ve K1 bobin yolunu izle.",
      "K1 NO kontağından H1'e giden ayrı yolu göster.",
      "Simülasyonun desteklediği durumu gözlemle; desteklenmeyeni varsayma.",
      "Yedi gerçek terminal bağlantısını yeniden kur."
    ]
  },
  "control-combinations-4": {
    "goal": "Start/Stop mühürlemeli kontaktörün çalışmasını ve H1 çalışma göstergesinin neden yandığını açıkla.",
    "task": "Sanal S1 Başlat'a basınca K1 kontaktör bobininin, ardından mühürleme kontağının ve ayrı çalışma lambası kontağının durumunu izle. Başlat'ı bıraktığında tutma yolunu; S0 Durdur'a bastığında hem bobinin hem H1 lambasının durumunu karşılaştır.",
    "question": "H1 çalışma göstergesi kontaktör çalışırken hangi yol üzerinden beslenir?",
    "options": [
      "G1/P→K1'in ayrı NO 13–14 kontağı→H1→G1/M",
      "Yalnız Start butonuna paralel olmayan açık uçtan",
      "K1 bobininin A2 terminalinden doğrudan"
    ],
    "points": [
      "S0/21–22 ile S1/13–14, K1 bobininin kumanda yolundadır.",
      "K1 mühürleme kontağı Start'a paralel tutma yoludur.",
      "Diğer K1 NO kontağı, H1 çalışma lambasının ayrı kolundadır."
    ],
    "steps": [
      "S0 ve S1'in kontaktör bobinine uzanan yolunu bul.",
      "K1 mühürleme kontağını ayrı gösterge kontağından ayır.",
      "Sanal Başlat ve Durdur komutlarını sırayla dene.",
      "H1 göstergesinin bobinle aynı durumu izlemesini yorumla.",
      "Dokuz kabloyu değiştirmeden terminal adımlarıyla yeniden kur."
    ]
  },
  "loop-420-1": {
    "goal": "İki telli 4–20 mA vericinin hem besleme hem ölçüm akımını tek kapalı devrede taşıdığını öğren.",
    "task": "Sanal G1 24 V kaynağından B1 vericinin 2 ucuna, B1/1'den P1 ampermetrenin 1 ucuna ve P1/2'den G1/M'ye dönen üç kabloyu takip et. Ampermetrenin neden seri olduğunu açıkla; gerçek ölçüm değeri doğrulanmamışsa sayısal sonuç varsayma.",
    "question": "Bu üç bağlantılı akım döngüsünde P1 ampermetre nereye yerleştirilmiştir?",
    "options": [
      "B1/1 ile G1/M arasındaki seri dönüş yoluna",
      "G1/P ile G1/M arasına doğrudan paralel",
      "B1'in dışındaki açık bir uca"
    ],
    "points": [
      "G1/P, B1'in 2 ucuna gider.",
      "B1/1 çıkışı P1/1 ampermetre girişine gider.",
      "P1/2, G1/M'ye dönerek çevrimi tamamlar."
    ],
    "steps": [
      "G1 24 V kaynak, B1 verici ve P1 ampermetreyi tanı.",
      "Üç bağlantının tek bir kapalı akım yolu olduğunu izle.",
      "P1'in seri ölçüm yerini göster.",
      "Sanal simülasyon sonucunu, varsa doğrulanmış ölçüm olarak değerlendir.",
      "Üç terminal bağlantısını yeniden kur."
    ]
  },
  "loop-420-2": {
    "goal": "4–20 mA döngüsündeki 250 Ω yük üzerinde akıma bağlı gerilim oluştuğunu kavra.",
    "task": "Sanal akım yolunda B1 verici, P1 ampermetre ve R1 250 Ω yükün seri olduğunu izle. İdeal V=I×R ilişkisiyle 4 mA için 1 V, 20 mA için 5 V hesapla; simülatörün bu değerleri gerçekten ürettiğini kanıtsız söyleme.",
    "question": "İdeal 20 mA akım 250 Ω üzerinden geçerse gerilim kaç volt olur?",
    "options": [
      "5 V",
      "1 V",
      "24 V"
    ],
    "points": [
      "G1/P→B1/2 ile döngü başlar.",
      "B1/1→P1/1→P1/2→R1/1 tek seri yoldur.",
      "R1/2, G1/M'ye döner; 250 Ω için ideal 4–20 mA karşılığı 1–5 V'tur."
    ],
    "steps": [
      "B1, P1 ve R1'in ayrı görevlerini tanı.",
      "Dört bağlantılı kapalı çevrimi izle.",
      "4 mA×250 Ω ve 20 mA×250 Ω hesaplarını yap.",
      "Beklenen ideal değeri simülasyondan ayrı tut.",
      "Dört kabloyu değiştirmeden yeniden kur."
    ]
  },
  "loop-420-3": {
    "goal": "Akım döngüsünde kaynaktan vericiye, ölçere ve dönüş ucuna kadar kesintisiz bir yolun neden gerektiğini gör.",
    "task": "Sanal G1/P→B1/2→B1/1→P1/1→P1/2→G1/M yolunu izle. Dönüş kablosu olmazsa ideal kapalı çevrimin tamamlanamayacağını düşün; uygulama desteklemiyorsa kabloyu gerçekten söküp ölçüm sonucu uydurma.",
    "question": "P1/2 ile G1/M arasındaki bağlantının görevi nedir?",
    "options": [
      "Döngünün dönüş yolunu tamamlamak",
      "Vericinin ikinci güç kaynağını oluşturmak",
      "Ölçüm cihazını paralel yüke çevirmek"
    ],
    "points": [
      "B1'in iki ucu seri loop yolundadır.",
      "P1/1 ve P1/2 akımı seri yol üzerinde ölçer.",
      "P1/2→G1/M dönüş kablosu olmadan kapalı akım çevrimi kurulmaz."
    ],
    "steps": [
      "G1/P'den B1/2'ye giden hattı bul.",
      "B1/1'den P1/1'e uzanan akım yolunu izle.",
      "P1/2→G1/M dönüş hattının görevini anlat.",
      "Sanal devrenin desteklenen durumunu gözlemle.",
      "Üç kabloyu orijinal terminal dizilişinde yeniden kur."
    ]
  },
  "loop-420-4": {
    "goal": "4–20 mA döngüsündeki 250 Ω yükün ideal 1–5 V karşılığını yorumla.",
    "task": "Sanal B1 verici, P1 ampermetre ve R1 250 Ω direnç seri bağlıdır. İdeal olarak 4 mA×250 Ω=1 V ve 20 mA×250 Ω=5 V olduğunu karşılaştır; bu değerlerin gerçek native ölçümle doğrulanması ayrı iştir.",
    "question": "250 Ω ideal alıcı yükünde 4 mA akım kaç volta karşılık gelir?",
    "options": [
      "1 V",
      "5 V",
      "24 V"
    ],
    "points": [
      "G1/P→B1/2 verici beslemesidir.",
      "B1/1→P1/1→P1/2→R1/1 ölçüm ve yük yoludur.",
      "R1/2→G1/M dönüşüdür; gerilim ideal olarak akımla orantılıdır."
    ],
    "steps": [
      "G1/B1/P1/R1 elemanlarını bul.",
      "Dört kabloyla kurulan tek seri yolu izle.",
      "4 mA için 1 V, 20 mA için 5 V ilişkisini hesapla.",
      "İdeal hesap ile doğrulanmış simülasyon sonucunu ayır.",
      "Dört bağlantıyı tekrar kurup soruyu yanıtla."
    ]
  }
};
for(const [id,detail] of Object.entries(lessonDetails)){
  const l=L.byId[id];
  if(!l||!l.project||l.steps.length!==l.project.wires.length)throw Error('Missing canonical teaching lesson '+id);
  l.learningGoal=detail.goal;
  l.summary=detail.goal;
  l.explanation=detail.task+' Bu ders yalnız sanal eğitim ortamında uygulanır.';
  l.measurementUpgrade={...l.measurementUpgrade,goal:detail.goal,task:detail.task,question:detail.question,options:copy(detail.options),observationPoints:copy(detail.points)};
  l.beginnerSteps=copy(detail.steps);
  l.quiz={question:detail.question,options:copy(detail.options),answer:0,why:detail.goal};
}
/* SC042–049: distinct loop-powered and active/passive teaching content. */
const laterLessonDetails={
  "loop-powered-1": {
    "goal": "İki telli B1 vericinin aynı seri yol üzerinden hem sanal 24 V besleme aldığını hem 4–20 mA ölçüm akımı oluşturduğunu anla.",
    "task": "G1/P kaynağından B1/2 ucuna, B1/1'den P1 ampermetreye ve oradan G1/M'ye uzanan üç bağlantıyı izle. Besleme ile sinyal için ayrı bir ikinci kablo çifti varmış gibi düşünme.",
    "question": "B1 iki telli vericinin bu dersindeki toplam döngü uçları hangileridir?",
    "options": [
      "B1/1 ve B1/2",
      "B1/7 ve B1/8",
      "B1/A1 ve B1/A2"
    ],
    "points": [
      "G1/P, B1/2 terminaline bağlanır.",
      "B1/1, P1/1 ampermetre girişine gider.",
      "P1/2, G1/M dönüş yolunu kapatır."
    ],
    "steps": [
      "G1, B1 ve P1'i tanı.",
      "B1'in yalnız 1 ve 2 döngü uçlarını bul.",
      "Kaynak, verici ve ölçeri sırasıyla izle.",
      "Sanal gözlemdeki ölçümle ideal 4–20 mA bilgisini ayır.",
      "Üç bağlantıyı olduğu gibi yeniden kur."
    ]
  },
  "loop-powered-2": {
    "goal": "İki telli verici döngüsünde R1 250 Ω alıcı yükünün P1 ile aynı seri akım yolunda olduğunu gör.",
    "task": "B1 vericiden çıkan yolun önce P1 ampermetreye, sonra R1 direncine ve G1/M dönüşüne ulaştığını takip et. R1'in yük görevi ile P1'in ölçüm görevini ayırt et; gerçek çıktı değerini doğrulanmadan varsayma.",
    "question": "Bu devrede P1/2 terminalinden çıkan kablo hangi uca gider?",
    "options": [
      "R1/1",
      "B1/2",
      "G1/P"
    ],
    "points": [
      "G1/P → B1/2, vericinin besleme girişidir.",
      "B1/1 → P1/1 ve P1/2 → R1/1 aynı seri yoldur.",
      "R1/2 → G1/M dönüş bağlantısıdır."
    ],
    "steps": [
      "B1, P1 ve R1'in görevlerini belirle.",
      "P1/2'den R1/1'e giden hattı bul.",
      "R1/2'nin kaynak dönüşünü tamamladığını göster.",
      "İdeal 4 mA × 250 Ω hesabıyla 1 V'u ilişkilendir.",
      "Dört kanonik kabloyu yeniden kur."
    ]
  },
  "loop-powered-3": {
    "goal": "İki telli akım döngüsünde doğru besleme yönünü terminal bağlantılarından okuyabil.",
    "task": "G1/P'den B1/2'ye uzanan besleme hattını, B1/1'den P1/1'e giden ölçüm hattını ve P1/2→G1/M dönüşünü izle. Elektriksel terminal kimliğini, cihaz üzerindeki LOOP+ / LOOP− kavramıyla karıştırmadan gerçek numaralı uçları kullan.",
    "question": "Sanal G1/P pozitif kaynağı bu devrede hangi B1 ucuna bağlanır?",
    "options": [
      "B1/2",
      "P1/2",
      "G1/M"
    ],
    "points": [
      "G1/P, vericinin B1/2 terminaline gider.",
      "B1/1, P1/1'e bağlıdır.",
      "P1/2, G1/M'ye dönerek seri yolu tamamlar."
    ],
    "steps": [
      "G1/P ve G1/M'yi ayırt et.",
      "Pozitif hattan B1/2'ye bağlantıyı takip et.",
      "B1/1–P1/1 ölçüm yolunu izle.",
      "P1/2–G1/M dönüşünü göster.",
      "Üç kabloyu terminallerine göre yeniden kur."
    ]
  },
  "loop-powered-4": {
    "goal": "250 Ω dirençli iki telli verici döngüsünde akım ile ideal yük gerilimi arasındaki ilişkiyi kur.",
    "task": "B1, P1 ve R1'in seri yolunu izle. R1=250 Ω olduğu için ideal 4 mA akımın 1 V, 20 mA akımın 5 V oluşturduğunu hesapla. Simülatörün tam ölçümünü ayrıca doğrulamak gerekir.",
    "question": "20 mA akım R1=250 Ω üzerinden geçerse ideal gerilim kaç olur?",
    "options": [
      "5 V",
      "1 V",
      "20 V"
    ],
    "points": [
      "G1/P → B1/2, B1/1 → P1/1 verici ve ölçü yoludur.",
      "P1/2 → R1/1 ve R1/2 → G1/M yük dönüşüdür.",
      "250 Ω için ideal 4–20 mA aralığı 1–5 V'a karşılık gelir."
    ],
    "steps": [
      "G1, B1, P1 ve R1'i tanı.",
      "Dört seri bağlantıyı takip et.",
      "4 mA için 1 V değerini hesapla.",
      "20 mA için 5 V değerini hesapla.",
      "İdeal sonucu gerçek simülasyon kabulünden ayrı tut."
    ]
  },
  "active-passive-1": {
    "goal": "Harici G1 24 V kaynağıyla beslenen pasif iki telli verici döngüsünü tanı.",
    "task": "Sanal B1 vericiye G1/P hattının nereden ulaştığını ve B1/1 çıkışının P1 ampermetreden G1/M'ye nasıl döndüğünü izle. Pasif döngü elemanının kendi başına ikinci bir bağımsız 24 V kaynağı gibi çalıştığını söyleme.",
    "question": "Bu devrede B1 vericiyi besleyen harici kaynak hangisidir?",
    "options": [
      "G1 24 VDC kaynağı",
      "P1 ampermetre ekranı",
      "İkinci bir seri aktif verici"
    ],
    "points": [
      "G1/P → B1/2 verici besleme koludur.",
      "B1/1 → P1/1 seri ölçüm yoludur.",
      "P1/2 → G1/M harici kaynağın dönüşüdür."
    ],
    "steps": [
      "G1 harici kaynak ve B1 vericiyi ayırt et.",
      "G1/P'den B1/2'ye gelen yolu izle.",
      "P1 ampermetrenin seri konumunu göster.",
      "P1/2–G1/M dönüşünü takip et.",
      "Üç kabloyu değişmeden yeniden kur."
    ]
  },
  "active-passive-2": {
    "goal": "Pasif döngüde P1 ampermetre ile R1 250 Ω alıcı yükün aynı seri akımı taşıdığını anla.",
    "task": "G1/B1/P1/R1 tek seri yolunu göster. P1 ölçer, R1 ise 250 Ω yük görevi görür. Akım ortak olsa da her elemanın üzerindeki gerilimin aynı olmak zorunda olmadığını ayırt et.",
    "question": "Bu seri devrede P1 ve R1 üzerinden geçen ortak büyüklük hangisidir?",
    "options": [
      "Aynı döngü akımı",
      "Her elemanın direnç değeri",
      "Her elemanın uç gerilimi"
    ],
    "points": [
      "B1/1 → P1/1 ile akım ölçme kolu başlar.",
      "P1/2 → R1/1 yük direncine gider.",
      "R1/2 → G1/M seri dönüş yoludur."
    ],
    "steps": [
      "B1 verici, P1 ölçer ve R1 yükü tanı.",
      "P1/2 ile R1/1 arasındaki bağlantıyı takip et.",
      "Seri akımın tüm elemanlardan geçtiğini açıkla.",
      "250 Ω üzerindeki ideal gerilim hesabını yap.",
      "Dört bağlantıyı yeniden kur."
    ]
  },
  "active-passive-3": {
    "goal": "Aktif WAZ5 U1 dönüştürücünün beslemesiyle 4–20 mA çıkış döngüsünü birbirinden ayır.",
    "task": "Sanal G1/P–U1/10 ve U1/11–G1/M hatlarını yalnız cihaz beslemesi olarak izle. Ölçüm için U1/7 çıkışı P1/1'e, P1/2 ise U1/8 dönüşüne bağlıdır. Aynı çıkış döngüsüne ikinci bir aktif akım kaynağı eklenmiş gibi anlatma.",
    "question": "Bu WAZ5 devresinde P1 ampermetre hangi uçların oluşturduğu çıkış döngüsündedir?",
    "options": [
      "U1/7 ve U1/8",
      "U1/10 ve U1/11",
      "G1/P ve G1/M doğrudan"
    ],
    "points": [
      "U1/10 ve U1/11, harici 24 VDC beslemesidir.",
      "U1/7 → P1/1 aktif 4–20 mA çıkış yoludur.",
      "P1/2 → U1/8 çıkış döngüsünün dönüşüdür."
    ],
    "steps": [
      "G1 ile U1/10–11 besleme kablolarını bul.",
      "U1/7 ve U1/8 çıkış uçlarını ayırt et.",
      "P1 ampermetrenin yalnız çıkış döngüsünde yer aldığını göster.",
      "Besleme ve ölçüm yollarını sanal ortamda ayrı izle.",
      "Dört kabloyu terminallere göre yeniden kur."
    ]
  },
  "active-passive-4": {
    "goal": "Aktif dönüştürücü çıkışının pasif alıcıyla tek kapalı ölçüm döngüsü kurması gerektiğini öğren.",
    "task": "G1/P–U1/10 ve U1/11–G1/M, WAZ5 beslemesini oluşturur. U1/7–P1/1 ve P1/2–U1/8 ise ayrı kapalı ölçüm çıkışıdır. İki aktif çıkışı birbiriyle bağlamayı öğretme; sanal örnekte tek aktif verici ve pasif ölçer vardır.",
    "question": "Sanal WAZ5 devresindeki akım çıkışının kapalı dönüş hattı hangisidir?",
    "options": [
      "P1/2 → U1/8",
      "P1/2 → G1/P",
      "U1/10 → P1/1"
    ],
    "points": [
      "U1/10–11, G1 24 VDC besleme çiftidir.",
      "U1/7 ve U1/8 dönüştürücünün ölçüm çıkış çiftidir.",
      "P1/1–P1/2 ampermetre uçları bu çıkışa seri bağlanır."
    ],
    "steps": [
      "G1 ve U1'in besleme terminallerini belirle.",
      "WAZ5 çıkış uçları U1/7–8'i bul.",
      "P1'in giriş ve dönüş yolunu takip et.",
      "İkinci aktif akım kaynağı olmadığını açıkla.",
      "Dört gerçek bağlantıyı aynı şekilde yeniden kur."
    ]
  }
};
for(const [id,detail] of Object.entries(laterLessonDetails)){
  const l=L.byId[id];
  if(!l||!l.project||l.project.wires.length!==l.steps.length)throw Error('Missing physical loop lesson '+id);
  l.learningGoal=detail.goal;l.summary=detail.goal;
  l.explanation=detail.task+' Bu ders yalnız sanal eğitim ortamında uygulanır.';
  l.measurementUpgrade={...l.measurementUpgrade,goal:detail.goal,task:detail.task,question:detail.question,options:copy(detail.options),observationPoints:copy(detail.points)};
  l.beginnerSteps=copy(detail.steps);
  l.quiz={question:detail.question,options:copy(detail.options),answer:0,why:detail.goal};
}
/* SEN: complete the actual post-normalization HMT-R lessons, retaining
   existing UNI-T probes, supply and burden. ORDEL KK_134_2_TR p.2:
   PT100 on 4/5 with 5–6 bridge; terminal 3 unused. */
for(const id of ['loop-420-1','loop-420-2','loop-420-3','loop-420-4','loop-powered-1','loop-powered-2','loop-powered-3','loop-powered-4','active-passive-1','active-passive-2']){
 const l=L.byId[id],p=l?.project;
 const get=k=>p?.components.find(c=>c.id===k);
 const tx=get('tx'),m=get('m'),g=get('g1'),red=get('m-red'),black=get('m-black'),r=get('r');
 if(!p||tx?.typeId!=='converter-temperature'||m?.typeId!=='unit-ut33d-plus'||g?.typeId!=='arduino-bench-supply'||m.meterPosition!==10||red?.probeTarget?.c!=='tx'||red.probeTarget.p!=='1'||black?.probeTarget?.c!==(r?'r':'g1')||black.probeTarget.p!==(r?'1':'M'))throw Error('Unexpected HMT-R lesson graph '+id);
 const ptExisting=get('pt');
 const expected=[['g1','P','tx','2'],...(r?[['r','2','g1','M']]:[]),['m','V','m-red','PLUG'],['m','COM','m-black','PLUG'],['pt','A','tx','4'],['pt','B1','tx','5'],['tx','5','tx','6']];
 const edgeShape=JSON.stringify(p.wires.map(w=>[w.from.c,w.from.p,w.to.c,w.to.p]));
 const prewired=ptExisting?.typeId==='sensor-pt100-2wire'&&p.components.filter(c=>c.typeId.startsWith('sensor-pt100')).length===1&&tx.instrumentSettings?.input==='PT100'&&tx.instrumentSettings.low===0&&tx.instrumentSettings.high===100&&edgeShape===JSON.stringify(expected)&&l.materials?.filter(x=>x.componentId==='pt'&&x.typeId===ptExisting.typeId).length===1;
 if(!prewired&&(ptExisting||p.components.some(c=>c.typeId.startsWith('sensor-pt100'))))throw Error('Unexpected existing PT100 graph '+id);
 const pt=ptExisting||{id:'pt',typeId:'sensor-pt100-2wire',x:390,y:530,rotation:0,ref:'B2',label:'PT100 · 2 telli',state:false,address:'',note:'',temperature:25,tutorialPurpose:'Sıcaklığa bağlı direnç değişimini HMT-R girişine iletir.'};
 if(!prewired)p.components.push(pt);
 tx.instrumentSettings={...tx.instrumentSettings,input:'PT100',low:0,high:100};
 const links=[
 ['pt','A','tx','4','B2/A → B1/4','PT100 direncinin bir ucunu transmitterin ölçüm girişine bağlıyoruz.','#43a047'],
 ['pt','B1','tx','5','B2/B1 → B1/5','Direncin diğer ucu ölçüm devresini tamamlıyor.','#43a047'],
 ['tx','5','tx','6','B1/5 → B1/6','Üretici şemasında iki telli PT100 için bu köprü kullanılıyor.','#7c3aed']];
 if(!prewired)for(let i=0;i<links.length;i++){const [a,ap,b,bp,hint,why,color]=links[i];p.wires.push({id:'sen-hmt-rtd-'+(i+1),from:{c:a,p:ap},to:{c:b,p:bp},color,role:'SIGNAL',size:'1.5',points:[],tutorialHint:hint,tutorialWhy:why})}
 l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
 if(!prewired)l.materials=(l.materials||[]).concat({componentId:pt.id,typeId:pt.typeId,label:pt.label,why:pt.tutorialPurpose});
 const goal='PT100 sıcaklığının 4–20 mA akımına nasıl dönüştüğünü ve iki telli transmitterin aynı akım döngüsünden nasıl beslendiğini anlayalım.';
 const task='PT100 (B2) sıcaklıkla direnci değişen sensörümüz. Bir ucunu B1/4, diğerini B1/5 girişine bağlıyoruz. 5–6 arasındaki köprü iki telli bağlantıyı tamamlıyor; 3 boş kalıyor. G1 pozitif ucu B1/2’ye, B1/1 ise multimetrenin kırmızı probuna bağlı. Siyah prob '+(r?'250 Ω yük üzerinden':'doğrudan')+' G1/0 V hattına dönüyor. Multimetreyi seri DC mA ölçümünde kullanıyoruz. Eğitim aralığı 0–100 °C: 0, 50, 100 °C için beklenen akım sırasıyla 4, 12, 20 mA. '+(r?'250 Ω yükte bu akım 1–5 V oluşturur. ':'')+'Sensör ucu ya da 5–6 köprüsü açılırsa geçerli sıcaklık ölçümü beklemiyoruz. Bu bir sanal eğitim devresidir.';
 l.learningGoal=goal;l.summary=goal;l.explanation=task;
 l.beginnerSteps=['Önce G1, B1, B2 ve P1’in görevlerine birlikte bakalım.','B2/A ile B1/4, B2/B1 ile B1/5 arasındaki kabloları takip edelim. 5–6 köprüsünü de unutmayalım.','G1’den B1/2’ye gelen beslemeyi ve P1 üzerinden tamamlanan seri dönüş yolunu izleyelim.','Simülasyonda PT100 sıcaklığı değiştiğinde beklenen akım değerlerini karşılaştıralım.','Devreyi yeniden kurarken gösterilen bağlantı adımlarını tamamlayalım; multimetre prob temaslarını da kontrol edelim.'];
 l.measurementUpgrade={...l.measurementUpgrade,goal,task,sourceCircuitPreserved:false,observationPoints:['PT100: 4–5 giriş, 5–6 köprü, 3 boş.','LOOP+: 2, LOOP−: 1; UNI-T seri DC mA ölçümünde.','0–100 °C eğitim aralığında 4–20 mA beklenir.']};
 l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),sourceCircuitPreserved:false,simulationAcceptance:false,visualAcceptance:false,senHmtRtdRepair:'KK_134_2_TR-p2'};
}
/* Öğretici onarımı: WAZ5 girişini gerçekten bağla. Modelin wire modu
   2–3 terminallerindeki DC gerilimi ölçer; 10/11 besleme ve 7/8 çıkış korunur. */
for(const id of ['active-passive-3','active-passive-4']){
 const l=L.byId[id],p=l?.project,part=k=>p?.components.find(c=>c.id===k);
 const tx=part('tx'),g=part('g1'),m=part('m'),red=part('m-red'),black=part('m-black');
 if(!p||tx?.typeId!=='converter-pressure'||g?.typeId!=='arduino-bench-supply'||m?.typeId!=='unit-ut33d-plus'||m.meterPosition!==10||red?.probeTarget?.c!=='tx'||red.probeTarget.p!=='7'||black?.probeTarget?.c!=='tx'||black.probeTarget.p!=='8'||part('g2'))throw Error('Unexpected WAZ5 lesson graph '+id);
 const advanced=id==='active-passive-4',g2={...copy(g),id:'g2',ref:'G2',label:'Ayarlanabilir 0–10 V giriş kaynağı',x:90,y:420,dcVoltage:advanced?10:5,currentLimit:.05,tutorialPurpose:'WAZ5 2–3 girişinde ölçülecek bağımsız sanal gerilimi üretir; 24 V besleme kaynağı değildir.'};
 p.components.push(g2);tx.instrumentSettings={...tx.instrumentSettings,source:'wire'};
 const links=[['P','2','#43a047','G2/+ → U1/2 (IN+)','Dönüştürücünün ölçeceği pozitif gerilim girişine bağlanır.'],['M','3','#7c3aed','G2/− → U1/3 (IN−)','Giriş geriliminin referans dönüşünü tamamlar.']];
 for(let i=0;i<links.length;i++){const [a,b,color,hint,why]=links[i];p.wires.push({id:'lesson-waz-input-'+(i+1),from:{c:'g2',p:a},to:{c:'tx',p:b},color,role:'SIGNAL',size:'1.5',points:[],tutorialHint:hint,tutorialWhy:why})}
 l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
 l.materials=(l.materials||[]).concat({componentId:g2.id,typeId:g2.typeId,label:g2.label,why:g2.tutorialPurpose});
 const goal=advanced?'Geçerli 0 V ölçümünü açık girişten ayırmayı ve aktif çıkışa ikinci akım kaynağı bağlamamayı öğrenelim.':'WAZ5’in beslemesini, ölçtüğü 0–10 V girişini ve ürettiği 4–20 mA çıkışını birbirinden ayıralım.';
 const task='Bu devrede iki ayrı DC kaynak var. G1, U1/10 ve U1/11 üzerinden WAZ5’in 24 V beslemesini sağlıyor. G2 ise ölçmek istediğimiz gerilimi temsil ediyor; artı ucu U1/2, eksi ucu U1/3 terminalinde. WAZ5 girişini elle atanmış bir değerden değil, bu iki terminal arasındaki gerçek sanal gerilimden okuyor. P1’in kırmızı probu U1/7, siyah probu U1/8 üzerinde; kırmızı kablo V, siyah kablo COM girişinde ve cihaz DC mA kademesinde. G2’yi 0, 5 ve 10 V yapınca sırasıyla 4, 12 ve 20 mA bekliyoruz. '+(advanced?'0 V bağlı ve geçerli bir ölçümdür. G2’nin bir giriş kablosunu çıkarırsak artık geçerli ölçüm yoktur; simülasyonda hata ve sıfır akım beklenir. 10 V üzeri de geçersizdir. Aktif akım çıkışına ikinci aktif akım kaynağı bağlamıyoruz.':'Besleme gerilimiyle ölçülen gerilimi karıştırmayalım; G2 üzerinden sinyali değiştirirken G1 24 V kalır.')+' Bu bir sanal eğitim örneğidir.';
 const question=advanced?'G2 bağlıyken 0 V ölçülmesi ile G2 giriş kablosunun kopması aynı şey midir?':'G2 5 V iken WAZ5’in geçerli çıkışı kaç mA olur?';
 const options=advanced?['Hayır; bağlı 0 V için 4 mA, açık giriş için hata beklenir.','Evet; her iki durumda 4 mA geçerlidir.','Her iki durumda 20 mA oluşur.']:['12 mA','0 mA','24 mA'];
 const points=['G1: 24 V → U1/10–11; G2: 0–10 V → U1/2–3.','U1/7–8 → UNI-T kırmızı/siyah prob temasları; V ve COM jakları.','0/5/10 V → 4/12/20 mA; açık veya aralık dışı giriş geçersiz.'];
 l.learningGoal=goal;l.summary=goal;l.explanation=task;
 l.beginnerSteps=['Önce G1 ile G2’nin farklı görevlerini birlikte keşfedelim.','G2’nin iki kablosunu U1/2 ve U1/3 girişlerine kadar takip edelim.','UNI-T’nin prob uçlarını ve DC mA kademesini kontrol edelim.','G2’yi 0, 5 ve 10 V yapıp akım değerlerini karşılaştıralım.',advanced?'Sanal giriş kablosunu açıp hatayı gözlemleyelim; yeniden bağlayınca ölçümün geri döndüğünü görelim.':'Altı kabloyu adım adım yeniden kuralım; prob temaslarını da unutmayalım.'];
 l.quiz={question,options,answer:0,why:goal};
 l.measurementUpgrade={...l.measurementUpgrade,goal,task,question,options:copy(options),observationPoints:points,sourceCircuitPreserved:false};
 l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),sourceCircuitPreserved:false,visualAcceptance:false,simulationAcceptance:false,wazInputRepair:'connected-2-3'};
}
L._nextBatchI=true;
})(typeof window==='undefined'?globalThis:window);

/* Two-wire loop lessons: the transmitter is powered by its series loop.
 * Probe tips participate in the circuit only for these authored examples.
 * Keep physical/visual acceptance open until independently checked. */
(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L||L._twoWireLoopRepair)return;
 const ids=[...['loop-420','loop-powered'].flatMap(t=>[1,2,3,4].map(n=>t+'-'+n)),'active-passive-1','active-passive-2'];
 const copy=x=>JSON.parse(JSON.stringify(x));
 const plans=ids.map(id=>{
  const l=L.byId[id],p=l?.project,part=k=>p?.components.find(c=>c.id===k);
  const tx=part('tx'),g=part('g1'),m=part('m'),red=part('m-red'),black=part('m-black'),pt=part('pt'),r=part('r');
  const loaded=id.endsWith('-2')||id.endsWith('-4');
  if(!p||tx?.typeId!=='converter-temperature'||g?.typeId!=='arduino-bench-supply'||
     m?.typeId!=='unit-ut33d-plus'||red?.typeId!=='test-probe-red'||black?.typeId!=='test-probe-black'||
     pt?.typeId!=='sensor-pt100-2wire'||(loaded&&r?.typeId!=='resistor')||
     red.probeTarget?.c!=='tx'||red.probeTarget?.p!=='1'||
     black.probeTarget?.c!==(loaded?'r':'g1')||black.probeTarget?.p!==(loaded?'1':'M')||
     m.meterPosition!==10||part('v-loop')||
     !p.wires.some(w=>w.from?.c==='g1'&&w.from.p==='P'&&w.to?.c==='tx'&&w.to.p==='2')||
     (loaded&&!p.wires.some(w=>w.from?.c==='r'&&w.from.p==='2'&&w.to?.c==='g1'&&w.to.p==='M')))
   throw Error('İki telli loop kaynak grafiği değişmiş: '+id);
  return {id,l,p,tx,g,m,red,black,loaded};
 });
 for(const {id,l,p,red,black,loaded} of plans){
  red.hmtLoopProbe=true;black.hmtLoopProbe=true;
  const voltage=id.endsWith('-4');
  if(voltage){
   const C=(id,typeId,x,y,extra)=>({id,typeId,x,y,rotation:0,state:false,...extra});
   p.components.push(
    C('v-loop','unit-ut33d-plus',1130,380,{ref:'V1',label:'UNI-T · yük gerilimi',meterPosition:3}),
    C('v-loop-red','test-probe-red',1100,590,{ref:'PRV1',label:'Gerilim kırmızı prob',hmtLoopProbe:true,probeTarget:{c:'r',p:'1'}}),
    C('v-loop-black','test-probe-black',1320,590,{ref:'PBV1',label:'Gerilim siyah prob',hmtLoopProbe:true,probeTarget:{c:'r',p:'2'}})
   );
   for(const [i,probe,jack] of [[1,'v-loop-red','V'],[2,'v-loop-black','COM']]){
    p.wires.push({id:'loop-voltage-'+i,from:{c:'v-loop',p:jack},to:{c:probe,p:'PLUG'},
     role:'MEASURE',color:i===1?'#e53935':'#111827',size:'1.5',points:[],
     tutorialHint:'V1 '+jack+' → '+(i===1?'kırmızı':'siyah')+' prob',
     tutorialWhy:'Gerilim ölçer R1 uçlarına paralel temas eder; ampermetre seri kalır.'});
   }
   l.materials=(l.materials||[]).concat({componentId:'v-loop',typeId:'unit-ut33d-plus',label:'V1',why:'R1 üzerindeki gerilimi paralel ölçer.'});
  }
  l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint||'Bağlantıyı tamamla.',
   why:w.tutorialWhy||'Seri döngü yolunu izle.',color:w.color,role:w.role,size:w.size}));
  const task='G1/P → B1/2; B1/1 → P1 kırmızı probu; P1 COM siyah probu → '+
   (loaded?'R1/1, R1/2 → G1/M.':'G1/M.')+
   ' P1 DC mA kademesindedir. PT100, B1/4–5 girişindedir; 5–6 köprüsü iki telli giriş içindir. '+
   '0, 25, 50 ve 100 °C için ideal akımlar 4, 8, 12 ve 20 mA olur. Açık dönüşte akım akmaz.'+
   (voltage?' V1 probları R1/1–2 üzerinde paraleldir. 250 Ω yükte ideal gerilim 1–5 V olur.':'');
  l.explanation=task;
  l.beginnerSteps=['G1 beslemesini, B1 vericiyi ve seri P1 ölçerini bul.',
   'PT100 bağlantısını ve B1/5–6 köprüsünü izle.',
   'Kırmızı probu B1/1, siyah probu '+(loaded?'R1/1':'G1/M')+' ucuna yerleştir.',
   'Sıcaklığı değiştir ve P1 akımını karşılaştır.'+
    (voltage?' V1 ile R1 üzerindeki gerilimi paralel ölç.':''),
   'Dönüşü açınca akımın kesildiğini, bağlantı kapanınca yeniden oluştuğunu gözlemle.'];
  l.measurementUpgrade={...l.measurementUpgrade,task,observationPoints:[
   'G1/P → B1/2; B1/1 → P1 → '+(loaded?'R1 → ':'')+'G1/M.',
   'PT100 0/25/50/100 °C → ideal 4/8/12/20 mA.',
   ...(loaded?['250 Ω üzerinde 4–20 mA için ideal 1–5 V.']:[])]};
  l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),
   twoWireLoopRepair:'SERIES_PROBE_RETURN_V1',simulationAcceptance:false,visualAcceptance:false};
 }
 L._twoWireLoopRepair=true;
})(typeof window==='undefined'?globalThis:window);


/* WAZ5 active output: validate the external current path and its rated burden. */
(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L||L._wazSeriesRepair)return;
 const plans=[3,4].map(n=>{
  const l=L.byId['active-passive-'+n],p=l?.project,part=id=>p?.components.find(c=>c.id===id);
  const tx=part('tx'),red=part('m-red'),black=part('m-black');
  if(tx?.typeId!=='converter-pressure'||part('m')?.typeId!=='unit-ut33d-plus'||
     red?.probeTarget?.p!=='7'||black?.probeTarget?.p!=='8'||part('g2')?.typeId!=='arduino-bench-supply')
   throw Error('WAZ5 ders bağlantısı değişmiş: '+n);
  return {l,p,tx,red,black};
 });
 for(const {l,p,tx,red,black} of plans){
  tx.wazSeriesModel=true;red.seriesMeasurementProbe=true;black.seriesMeasurementProbe=true;
  const note='P1 akım ölçerken U1/7 ile U1/8 arasındaki dış döngüyü tamamlar. '+
   'WAZ5 için toplam yük en çok 600 Ω olmalıdır. Döngü açılırsa veya yük sınırı aşılırsa geçerli akım ölçümü beklemeyelim. '+
   'Probları ters bağlarsak ampermetre negatif değer gösterir.';
  l.explanation+=' '+note;
  l.measurementUpgrade={...l.measurementUpgrade,task:l.explanation,
   observationPoints:[...(l.measurementUpgrade?.observationPoints||[]),
    'Seri döngü açıkken ve toplam yük 600 Ω üzerindeyken ölçüm geçersizdir.']};
  l.beginnerSteps=[...(l.beginnerSteps||[]),note];
  l.pedagogyReview={...l.pedagogyReview,wazSeriesRepair:'WAZ5_600_OHM_V1',simulationAcceptance:false,visualAcceptance:false};
 }
 L._wazSeriesRepair=true;
})(typeof window==='undefined'?globalThis:window);
