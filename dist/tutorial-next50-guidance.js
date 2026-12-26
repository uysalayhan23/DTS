/* SC122–171: non-destructive individual lesson guidance; no topology edits. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._next50Guidance)return;
const ids=["installation-systems-src-11","installation-systems-src-12","electronic-switching-src-01","electronic-switching-src-02","electronic-switching-src-03","electronic-switching-src-04","electronic-switching-src-05","electronic-switching-src-06","electronic-switching-src-07","electronic-switching-src-08","electronic-switching-src-09","electronic-switching-src-10","electronic-switching-src-11","electronic-switching-src-12","electronic-switching-src-13","electronic-switching-src-14","electronic-switching-src-15","electronic-switching-src-16","electronic-switching-src-17","electronic-switching-src-18","electronic-switching-src-19","sensor-analog-apps-src-01","sensor-analog-apps-src-02","sensor-analog-apps-src-03","sensor-analog-apps-src-04","sensor-analog-apps-src-05","sensor-analog-apps-src-06","sensor-analog-apps-src-07","sensor-analog-apps-src-08","sensor-analog-apps-src-09","sensor-analog-apps-src-10","sensor-analog-apps-src-11","sensor-analog-apps-src-12","sensor-analog-apps-src-13","sensor-analog-apps-src-14","sensor-analog-apps-src-15","sensor-analog-apps-src-16","sensor-analog-apps-src-17","sensor-analog-apps-src-18","sensor-analog-apps-src-19","sensor-analog-apps-src-20","sensor-analog-apps-src-21","sensor-analog-apps-src-22","opamp-apps-src-01","opamp-apps-src-02","opamp-apps-src-03","opamp-apps-src-04","opamp-apps-src-05","opamp-apps-src-06","opamp-apps-src-07"];
const titles=["Anten tesisatı temel bağlantısı","Akıllı ev aydınlatma ve güneşlik kontrolü","Röle uçlarının bulunması","Röle ile mühürleme","Röle ile motor yönü değiştirme","Transistörün anahtar olarak kullanımı","Transistörün potansiyometre ile anahtarlanması","Zaman gecikmeli çalışan transistör devresi","Zaman gecikmeli duran transistör devresi","Transistörlü Schmitt Trigger","FET’li zaman gecikmeli duran devre","MOSFET sağlamlık kontrolü","MOSFET ile DC motor hız kontrolü","IGBT ile dimmer","Tristörün DC’de tetiklenmesi","Tristörün durdurulması","Tristörün AC’de çalışması","Triyakın DC’de çalışması","Triyaklı dimmer","Optokuplör sağlamlık kontrolü","Opto-triyak ile flaşör","NTC ile sıcaklıkta çalışan devre","PTC ile sıcaklıkta çalışan devre","Termokupl uygulaması","PT100 uygulaması","LM35 sıcaklık uygulaması","Reed röle uygulaması","Hall sensörü uygulaması","Piezo sensörlü devre","Ağırlık sensörü / load cell","LDR ile karanlıkta çalışan devre","LDR kontrollü dimmer","IR alıcı-verici","Sensör kumanda test devresi","IR alıcıyla yük kontrolü","Güneş pili uygulaması","Alkışla çalışan devre","Sensörlerde enerji dönüşümü","Otomobillerde kullanılan sensörler","Sıcaklık ölçümünde sensör seçimi","Hall etkili sensör yapımı","Güneş pilli bahçe aydınlatma ve şarj sensörü","Optik sensör yapımı","Eviren yükselteç AC giriş","Eviren yükselteç DC giriş","Evirmeyen yükselteç AC giriş","Evirmeyen yükselteç DC giriş","Gerilim izleyici","İşlemsel yükselteçli karşılaştırıcı","LDR’li karşılaştırıcı"];
// Production V/W overlays precede this source-exact final guide. Accept only
// their exact authored quiz + steps, or the older original pair used by QA.
// All electrical, material and acceptance predicates below still apply.
const earlierTeaching={"electronic-switching-src-12":{"quiz":{"question":"Bu dersin sanal ışık kısması neyi değiştiriyor?","options":["12 V DC yükün PWM ile açık kaldığı zaman payını","230 V AC faz açısını doğrudan","IGBT yerine röle bobininin direncini"],"answer":0,"why":"Bu modelde PWM1, IGBT gate sürmesini örnekler. Parlaklık oranı sanaldır; AC faz dimmeri değildir."},"steps":["Sanal G1, PWM1, Q1 (G/C/E) ve H1 yükünü bul.","Duty %0 ve %100 durumlarını, ardından %50 değerini karşılaştır.","Yalnız uygulamanın gösterdiği normalize parlaklığı yorumla; gerçek ürün performansı sayma."]},"electronic-switching-src-13":{"quiz":{"question":"SCR gate butonunu bıraktıktan sonra yük neden çalışmaya devam edebilir?","options":["Anot akımı tutma eşiğinin üzerinde kalabildiği için","Gate ve anot her zaman aynı terminal olduğu için","Röle kontağı kendiliğinden kapandığı için"],"answer":0,"why":"SCR için gate tetiklemesi ile anot–katot üzerinden devam eden ana akım farklı işlevlerdir."},"steps":["S1 gate butonunu, Q1/G ve Q1/A–K yolunu ayırt et.","Sanal S1 basılı ve serbest hallerinde SCR/lamba durumunu izle.","Gözlemi sanal tutma davranışı olarak yorumla, gerçek üretici eşiği kabul etme."]},"electronic-switching-src-14":{"quiz":{"question":"SCR tetiklendikten sonra sanal SP STOP ne yapar?","options":["Yükün anot akım yolunu keserek SCR tutmasını sonlandırır","Yalnız gate butonunun etiketini değiştirir","SCR’yi enerji vermeden yeniden tetikler"],"answer":0,"why":"SP ana akım yolunu açar; tekrar kapanması tek başına SCR’ye yeni gate tetiklemesi vermez."},"steps":["SG gate ile SP STOP’un farklı görevlerini ayırt et.","Sanal SG bas/bırak → SP durdur → SP bırak sırasını karşılaştır.","Yeniden iletim için ayrıca gate komutu gerekip gerekmediğini gözlemle."]},"electronic-switching-src-15":{"quiz":{"question":"Bu sanal AC SCR deneyinde hangi yarım periyot iletim gösterebilir?","options":["Tetiklemeden sonraki uygun pozitif yarım periyot","Her zaman negatif yarım periyot","Gate verilmeden her iki yarım periyot"],"answer":0,"why":"Model tek yönlü SCR ve sıfır geçişini gösterir; sanal AC1 yalnız yalıtılmış 12 V RMS kaynaktır."},"steps":["Sanal AC1, tetikleyici TRG1 ve Q1 SCR uçlarını tanı.","Pozitif/negatif yarım periyot ve sıfır geçişini karşılaştır.","RMS sonucunu yalnız mevcut sanal dalga modeli için kullan."]},"electronic-switching-src-16":{"quiz":{"question":"DC triyak gate butonu bırakıldığında neden iletim sürebilir?","options":["Ana akım tutma eşiğinin üzerinde kaldığı ve doğal sıfır geçişi olmadığı için","Triyakın güç uçları röle bobinine dönüştüğü için","DC kaynak her yarım periyotta sıfırdan geçtiği için"],"answer":0,"why":"Bu 12 V sanal DC örneğinde SG tetikler; SP ana akımı kesince triyak söner ve tekrar gate gerekir."},"steps":["Q1/MT1–MT2 güç yolunu ve Q1/G gate yolunu ayır.","SG bas/bırak, SP durdur ve yeniden tetikleme durumlarını gözlemle.","Üretici tutma akımı veya gerçek cihaz sağlamlık sonucu çıkarma."]},"electronic-switching-src-17":{"quiz":{"question":"Sanal triyaklı AC dimmer SCR deneyinden hangi yönüyle ayrılır?","options":["Uygun tetiklemeyle iki AC yarım periyodunda da iletim gösterebilir","Yalnız tek pozitif yarım periyotta çalışır","Gate yerine fiziksel PE iletkenini kullanır"],"answer":0,"why":"BTA16 sanal modeli pozitif ve negatif yarım periyotları içerir; üretici dört çeyrek kalibrasyonu değildir."},"steps":["Sanal AC1, TRG1, Q1/MT1–MT2–G ve H1’i bul.","Tetikleme açısını değiştirip her iki yarım periyodu gözlemle.","Değişen RMS değerini sanal modelin sonucu olarak yorumla."]},"electronic-switching-src-18":{"quiz":{"question":"Sanal TLP521-1 dersinde giriş ve çıkış neden ayrı kaynaklara bağlı?","options":["LED giriş devresiyle fototransistör çıkış devresi ayrı alanlar olduğu için","İki kaynağın nötrleri mutlaka kısa devre edilmek zorunda olduğu için","Röle bobinini iki parçaya bölmek için"],"answer":0,"why":"G1 giriş LED’ini, G2 çıkış kolektör direncini besler. Yazılımsal ayrım gerçek izolasyon testinin yerine geçmez."},"steps":["U1’in 1/2 LED ve 4/3 fototransistör uçlarını tanı.","Sanal SG bas/bırak durumlarında kolektör gerilimi değişimini izle.","Bu gözlemi fiziksel izolasyon veya cihaz sağlamlık belgesi sayma."]},"electronic-switching-src-19":{"quiz":{"question":"Bu sanal flaşör devresinde MOC3021’in görevi nedir?","options":["5 V kontrol sinyalini optik anahtarlamayla ayrı 12 V AC tetikleme tarafına aktarmak","AC yükün güç kaynağını tek başına oluşturmak","Flaşörün yerine mekanik röle takmak"],"answer":0,"why":"MOC3021 sanal opto-triyak kontrolüdür; BTA16 ayrı AC yük yolunu anahtarlar. Gerçek yalıtım performansı test edilmemiştir."},"steps":["T1/RIN/U1 kontrol yoluyla AC1/H1/Q1 yük yolunu ayrı ayrı bul.","Duty %0 ve %50 durumlarını; artı/eksi yarım periyotları karşılaştır.","Sanal flaşör sonucunu gerçek izolasyon ya da ürün uygunluğu sayma."]},"sensor-analog-apps-src-01":{"quiz":{"question":"B1 NTC ısınırken hangi sanal değişimi gözlemlemeyi beklersin?","options":["NTC direnci düşer, LM358P eşik geçildiğinde H1 yanabilir.","NTC otomatik olarak PNP üç telli sensöre dönüşür.","Sensör direnci ile referans gerilimi her koşulda aynı kalır."],"answer":0,"why":"Bu dersin yazılımsal modeli NTC ve R1 bölücüsünü 12 V referansla karşılaştırır. 15 °C ile 35 °C sanal durumlarını karşılaştır; değerler gerçek cihaz garantisi değildir."},"steps":["Önce B1 NTC ile R1 direncinin giriş bölücüsünü, R2/R3 ile oluşturulan referansı ayırt et.","Sanal sıcaklık 15 °C iken H1 gözlemini not et; ardından 35 °C için karşılaştır.","U1 çıkışı ile Q1 yük yolunun ayrı işlevlerini açıkla.","Gerçek LM358P/IRF540N sıcaklık ve akım sınırlarının bu deneyle doğrulanmadığını unutma."]}};
const sameTeaching=(l,steps,quiz)=>JSON.stringify(l.beginnerSteps)===JSON.stringify(steps)&&
 l.quiz&&Object.keys(l.quiz).length===4&&l.quiz.question===quiz.question&&l.quiz.answer===0&&
 l.quiz.why===quiz.why&&JSON.stringify(l.quiz.options)===JSON.stringify(quiz.options);
function matchesEarlierTeaching(id,l,steps,quiz){
 const prev=earlierTeaching[id],r=l.pedagogyReview||{};
 const v=id.startsWith('electronic-switching-src-'),flag=v?r.sourceSpecificQuizVersion:r.specificQuizVersion;
 if(flag===undefined)return sameTeaching(l,steps,quiz);
 return !!(prev&&flag===(v?'v1.19.20-semiconductor-batch-v':'v1.19.20-sensor-source-batch-w')&&
  (v?L._switchingSemiconductorsBatchV===true:L._sensorSourceBatchW===true)&&r.sourceCircuitPreserved===true&&sameTeaching(l,prev.steps,prev.quiz));
}
// SC141: exact previously authored independent-net teaching (TLP521-7-NET-V1).
const sc141Authored={"id":"electronic-switching-src-18","title":"Optokuplör sağlamlık kontrolü","kind":"wiring","project":{"version":7,"workspaceMode":"control","projectId":"tutorial-session-source-electronic-switching-src-18","name":"Öğretici · Optokuplör sağlamlık kontrolü","symbolNorm":"IEC","preferredAppearance":"material","components":[{"id":"g1","typeId":"arduino-bench-supply","x":70,"y":180,"rotation":0,"ref":"G1","label":"Sanal 5 V LED giriş beslemesi","state":false,"address":"","note":"","dcVoltage":5},{"id":"sg","typeId":"push-no","x":300,"y":150,"rotation":0,"ref":"SG","label":"Sanal LED tetikleme butonu","state":false,"address":"","note":""},{"id":"rin","typeId":"resistor","x":530,"y":160,"rotation":0,"ref":"RIN","label":"1 kΩ sanal LED giriş direnci","state":false,"address":"","note":"","resistance":1000},{"id":"u1","typeId":"arduino-tlp521-1","x":840,"y":310,"rotation":0,"ref":"U1","label":"TLP521-1 PDIP-4 · 1=A 2=K 3=E 4=C","state":false,"address":"","note":"","mq07OptoVirtual":true,"mq07VirtualCtr":0.5,"mq07VirtualLedDropV":1.2,"mq07VirtualVceSatV":0.2},{"id":"g2","typeId":"arduino-bench-supply","x":1030,"y":120,"rotation":0,"ref":"G2","label":"Bağımsız 5 V sanal çıkış beslemesi","state":false,"address":"","note":"","dcVoltage":5},{"id":"rout","typeId":"resistor","x":1320,"y":200,"rotation":0,"ref":"ROUT","label":"4,7 kΩ sanal fototransistör yükü","state":false,"address":"","note":"","resistance":4700}],"wires":[{"id":"pgw44946","from":{"c":"g1","p":"P"},"to":{"c":"sg","p":"13"},"color":"#8b5a2b","role":"DC+","size":"1.5","points":[],"tutorialHint":"G1/P → SG/13","tutorialWhy":"Bağımsız 5 V G1 LED beslemesi NO SG/13 girişine gider; G2 çıkış beslemesine bağlanmaz."},{"id":"pgw44947","from":{"c":"sg","p":"14"},"to":{"c":"rin","p":"1"},"color":"#8b5cf6","role":"SIGNAL","size":"1.5","points":[],"tutorialHint":"SG/14 → RIN/1","tutorialWhy":"SG kapanınca RIN/1 tarafına yalnız giriş LED kumanda akımı gider."},{"id":"pgw44948","from":{"c":"rin","p":"2"},"to":{"c":"u1","p":"1"},"color":"#8b5cf6","role":"SIGNAL","size":"1.5","points":[],"tutorialHint":"RIN/2 → U1/1","tutorialWhy":"RIN 1 kΩ giriş LED akımını sınırlar ve U1/1 anotuna ulaştırır."},{"id":"pgw44949","from":{"c":"u1","p":"2"},"to":{"c":"g1","p":"M"},"color":"#111827","role":"0V","size":"1.5","points":[],"tutorialHint":"U1/2 → G1/M","tutorialWhy":"U1/2 LED katot yalnız G1/M giriş dönüşüne bağlanır; G2/M ile ortaklanmaz."},{"id":"pgw44950","from":{"c":"g2","p":"P"},"to":{"c":"rout","p":"1"},"color":"#8b5a2b","role":"DC+","size":"1.5","points":[],"tutorialHint":"G2/P → ROUT/1","tutorialWhy":"Bağımsız 5 V G2 beslemesi yalnız çıkış pull-up ROUT/1 ucunu besler."},{"id":"pgw44951","from":{"c":"rout","p":"2"},"to":{"c":"u1","p":"4"},"color":"#8b5cf6","role":"SIGNAL","size":"1.5","points":[],"tutorialHint":"ROUT/2 → U1/4","tutorialWhy":"ROUT/2 fototransistör U1/4 collector ucundaki sanal çıkış gerilimini belirler."},{"id":"pgw44952","from":{"c":"u1","p":"3"},"to":{"c":"g2","p":"M"},"color":"#111827","role":"0V","size":"1.5","points":[],"tutorialHint":"U1/3 → G2/M","tutorialWhy":"U1/3 emitter yalnız G2/M çıkış dönüşüne gider; G1/M elektriksel olarak ayrı kalır."}],"junctions":[],"colorRoles":{"#e53935":"L1","#f97316":"L2","#f4c430":"L3","#1e88e5":"N","#16a34a":"PE","#8b5a2b":"DC+","#111827":"0V","#43a047":"SIGNAL","#808080":"CONTROL","#8b5cf6":"SIGNAL"},"tutorialLesson":{"id":"electronic-switching-src-18","topicId":"electronic-switching","phase":"demo","step":0,"level":18}},"steps":[{"from":{"c":"g1","p":"P"},"to":{"c":"sg","p":"13"},"hint":"G1/P → SG/13","why":"Bağımsız 5 V G1 LED beslemesi NO SG/13 girişine gider; G2 çıkış beslemesine bağlanmaz.","color":"#8b5a2b","role":"DC+","size":"1.5"},{"from":{"c":"sg","p":"14"},"to":{"c":"rin","p":"1"},"hint":"SG/14 → RIN/1","why":"SG kapanınca RIN/1 tarafına yalnız giriş LED kumanda akımı gider.","color":"#8b5cf6","role":"SIGNAL","size":"1.5"},{"from":{"c":"rin","p":"2"},"to":{"c":"u1","p":"1"},"hint":"RIN/2 → U1/1","why":"RIN 1 kΩ giriş LED akımını sınırlar ve U1/1 anotuna ulaştırır.","color":"#8b5cf6","role":"SIGNAL","size":"1.5"},{"from":{"c":"u1","p":"2"},"to":{"c":"g1","p":"M"},"hint":"U1/2 → G1/M","why":"U1/2 LED katot yalnız G1/M giriş dönüşüne bağlanır; G2/M ile ortaklanmaz.","color":"#111827","role":"0V","size":"1.5"},{"from":{"c":"g2","p":"P"},"to":{"c":"rout","p":"1"},"hint":"G2/P → ROUT/1","why":"Bağımsız 5 V G2 beslemesi yalnız çıkış pull-up ROUT/1 ucunu besler.","color":"#8b5a2b","role":"DC+","size":"1.5"},{"from":{"c":"rout","p":"2"},"to":{"c":"u1","p":"4"},"hint":"ROUT/2 → U1/4","why":"ROUT/2 fototransistör U1/4 collector ucundaki sanal çıkış gerilimini belirler.","color":"#8b5cf6","role":"SIGNAL","size":"1.5"},{"from":{"c":"u1","p":"3"},"to":{"c":"g2","p":"M"},"hint":"U1/3 → G2/M","why":"U1/3 emitter yalnız G2/M çıkış dönüşüne gider; G1/M elektriksel olarak ayrı kalır.","color":"#111827","role":"0V","size":"1.5"}],"materials":[{"componentId":"g1","typeId":"arduino-bench-supply","label":"Sanal 5 V LED giriş beslemesi","why":"Devrenin çalışması için gerekli elektrik enerjisini sağlar."},{"componentId":"sg","typeId":"push-no","label":"Sanal LED tetikleme butonu","why":"Kullanıcının devreye komut vermesini sağlar; kontak durumu elektrik yolunu açar veya kapatır."},{"componentId":"rin","typeId":"resistor","label":"1 kΩ sanal LED giriş direnci","why":"Akıma karşı direnç oluşturur; Ohm Kanunu ve dirençli devrelerin temel elemanıdır."},{"componentId":"u1","typeId":"arduino-tlp521-1","label":"TLP521-1 PDIP-4 · 1=A 2=K 3=E 4=C","why":"Başlığın anlattığı gerçek eleman veya kavramı başka bir cihazla karıştırmadan doğrudan temsil eder."},{"componentId":"g2","typeId":"arduino-bench-supply","label":"Bağımsız 5 V sanal çıkış beslemesi","why":"Devrenin çalışması için gerekli elektrik enerjisini sağlar."},{"componentId":"rout","typeId":"resistor","label":"4,7 kΩ sanal fototransistör yükü","why":"Akıma karşı direnç oluşturur; Ohm Kanunu ve dirençli devrelerin temel elemanıdır."}],"quiz":{"question":"LED yanıyor fakat U1/3–G2/M kablosu kopuk. Kolektör ölçümü hakkında ne söyleyebiliriz?","options":["Çıkış yolu açık olduğu için ölçüm geçersiz; LED akımı tek başına çıkışı doğrulamaz.","Kolektör kesin 0,2 V olur.","G1 ve G2 dönüşlerini köprülemek gerekir."],"answer":0,"why":"SG düğmesi doğrudan fototransistör beyzini sürmez; giriş LED akımını açar. G1 ve G2 iki bağımsız 5 V sanal kaynaktır. 1=A, 2=K, 3=E, 4=C. İdeal 1,2 V LED düşümü ve 1 kΩ RIN ile SG basılıyken 3,8 mA giriş akımı beklenir. Temsili %50 CTR ve 4,7 kΩ ROUT ile kolektör yaklaşık 0,2 V olabilir; SG bırakılınca yaklaşık 5 V olur. Giriş kablosu koparsa LED söner; çıkış kablosu koparsa kolektör ölçümü geçersizdir. Ortak GND veya başka tel köprüsü izolasyon deneyini geçersiz kılar. Bu iç fototransistör örneğidir, ayrık ortam ışığı sensörü ya da gerçek izolasyon dayanımı/CTR kalibrasyonu değildir."},"beginnerSteps":["G1 ve G2 besleme yollarını ayrı ayrı takip et; 1/2 LED, 3/4 fototransistör uçlarını bul.","SG serbestken LED sönük ve kolektör yaklaşık 5 V beklenir.","SG basılıyken LED akımı yaklaşık 3,8 mA, kolektör yaklaşık 0,2 V beklenir. Bunlar ideal model değeridir.","SG basılıyken RIN/2–U1/1 hattını ayır: LED akımı kaybolur, sağlam çıkış kolu yaklaşık 5 V olabilir.","Giriş hattını geri bağla; U1/3–G2/M hattını ayır: LED çalışsa da kolektör ölçümü geçersizdir.","İki kaynak dönüşünü köprülemeye çalışma; böyle bir bağlantı deneyin izolasyon amacını bozar.","Bağlantıları geri kurup SG bırakıldığında kolektörün yükselmesini gözle. Fiziksel sağlamlık veya üretici kabulü çıkarma."],"summary":"TLP521-1 optokuplörde sanal giriş LED akımını ve ayrı beslemeli fototransistör kolektör gerilimini karşılaştır. LED tetikleme OFF/ON/OFF olduğunda ışıkla iletim değişmeli; iki tarafta ortak kablo veya ortak GND olmamalı.","explanation":"SG düğmesi doğrudan fototransistör beyzini sürmez; giriş LED akımını açar. G1 ve G2 iki bağımsız 5 V sanal kaynaktır. 1=A, 2=K, 3=E, 4=C. İdeal 1,2 V LED düşümü ve 1 kΩ RIN ile SG basılıyken 3,8 mA giriş akımı beklenir. Temsili %50 CTR ve 4,7 kΩ ROUT ile kolektör yaklaşık 0,2 V olabilir; SG bırakılınca yaklaşık 5 V olur. Giriş kablosu koparsa LED söner; çıkış kablosu koparsa kolektör ölçümü geçersizdir. Ortak GND veya başka tel köprüsü izolasyon deneyini geçersiz kılar. Bu iç fototransistör örneğidir, ayrık ortam ışığı sensörü ya da gerçek izolasyon dayanımı/CTR kalibrasyonu değildir.","learningGoal":"Işıkla sinyal aktarımı, LED akımı, kolektör gerilimi ve iki bağımsız besleme yolunu ayırt etmek.","safety":"Yalnız yazılım içi iki ayrı düşük gerilimli sanal kaynak; gerçek izolasyon dayanım veya sağlamlık testi değildir.","practiceGuide":{"version":"practice-n1","heading":"Sanal devrede bağlantı ve gözlem rehberi","virtualOnly":true,"canonicalGraphUnchanged":true,"physicalTestAccepted":false,"pedagogicalAcceptance":false,"fullyRich":false,"method":"virtual-circuit-check","steps":["Sanal dersin hedefi: Optokuplör sağlamlık kontrolü. Önce kaynak tanımını ve gösterilen malzemeleri incele.","Sanal 5 V LED giriş beslemesi elemanının bu dersteki rolünü oku: Devrenin çalışması için gerekli elektrik enerjisini sağlar.","Sanal LED tetikleme butonu elemanının görevini incele: Kullanıcının devreye komut vermesini sağlar; kontak durumu elektrik yolunu açar veya kapatır.","Sanal bağlantı incelemesi: Sanal 5 V LED giriş beslemesi / P → Sanal LED tetikleme butonu / 13. Bağımsız 5 V G1 LED beslemesi NO SG/13 girişine gider; G2 çıkış beslemesine bağlanmaz.","Sanal bağlantı incelemesi: Sanal LED tetikleme butonu / 14 → 1 kΩ sanal LED giriş direnci / 1. SG kapanınca RIN/1 tarafına yalnız giriş LED kumanda akımı gider.","Sanal bağlantı incelemesi: 1 kΩ sanal LED giriş direnci / 2 → TLP521-1 PDIP-4 · 1=A 2=K 3=E 4=C / 1. RIN 1 kΩ giriş LED akımını sınırlar ve U1/1 anotuna ulaştırır.","Sanal bağlantı incelemesi: TLP521-1 PDIP-4 · 1=A 2=K 3=E 4=C / 2 → Sanal 5 V LED giriş beslemesi / M. U1/2 LED katot yalnız G1/M giriş dönüşüne bağlanır; G2/M ile ortaklanmaz.","Gerçek cihazla çalışmadan, yalnız uygulama simülasyonunda başlangıç ve kumanda durumlarını karşılaştır; gerilim/akım sonucunu ölçmeden varsayma."],"observations":["Sanal 5 V LED giriş beslemesi / P → Sanal LED tetikleme butonu / 13 bağlantısının şemadaki yerini ve iki ucun görevini göster.","Sanal LED tetikleme butonu / 14 → 1 kΩ sanal LED giriş direnci / 1 bağlantısının şemadaki yerini ve iki ucun görevini göster.","1 kΩ sanal LED giriş direnci / 2 → TLP521-1 PDIP-4 · 1=A 2=K 3=E 4=C / 1 bağlantısının şemadaki yerini ve iki ucun görevini göster.","TLP521-1 PDIP-4 · 1=A 2=K 3=E 4=C / 2 → Sanal 5 V LED giriş beslemesi / M bağlantısının şemadaki yerini ve iki ucun görevini göster.","Sanal simülasyonda varsa anahtar/sensör durumunu değiştirince hangi bileşenin durumu değişiyor, gözlemle; ölçülmeyen fiziksel değerleri doğru kabul etme."]},"pedagogyReview":{"version":"v1.19.0-pedagogy10","reviewed":true,"title":"Optokuplör sağlamlık kontrolü","componentIds":["arduino-bench-supply","push-no","resistor","arduino-tlp521-1","arduino-bench-supply","resistor"],"noSubstitute":true,"mq07Batch":"001_200","titleTopologyIssue":null,"titleTopologyStatus":"REVIEW_TLP521_OPTICALLY_ISOLATED_SIM","catalogProductId":"arduino-tlp521-1","virtualOpto":{"separateSourceDomains":true,"virtualCtr":0.5,"manufacturerCtrCalibrated":false,"physicalIsolationTested":false},"physicalAcceptance":false,"manufacturerCalibrationVerified":false,"independentPedagogicalAcceptance":false,"windowsVisualAcceptance":false,"optoIndependentNetGuide":"TLP521-7-NET-V1"},"sourceDocs":["Analog-Dijital Elektronik Atölyesi 10","Elektronik Atölyesi 10"],"sourceTopics":["Optokuplör sağlamlık kontrolü"],"meb":{"area":"Elektrik-Elektronik Teknolojisi","branch":"unknown","module":"Optokuplör sağlamlık kontrolü","moduleStatus":"source-outline","outcome":{"code":null,"text":null,"status":"unverified","note":"Bu dersin uygulama öğrenme hedefi resmi MEB kazanım kodu/metni olarak doğrulanmamıştır."},"appLearningGoal":"Işıkla sinyal aktarımı, LED akımı, kolektör gerilimi ve iki bağımsız besleme yolunu ayırt etmek.","source":{"status":"verified","documents":[{"status":"verified","institution":"T.C. Millî Eğitim Bakanlığı","directorate":"Meslekî ve Teknik Eğitim Genel Müdürlüğü","schoolType":"Mesleki ve Teknik Anadolu Lisesi","course":"Analog-Dijital Elektronik Atölyesi 10","area":"Elektrik-Elektronik Teknolojisi","branch":"unknown","grade":10,"courseType":"Dal Dersi","catalogUrl":"https://meslek.meb.gov.tr/dmgoster.aspx?alan_id=10&kurum_id=1&sinif_kodu=10","materialUrl":"https://meslek.meb.gov.tr/upload/dersmateryali/pdf/EET2024ADE1009.pdf","catalogVersion":"2026-09-14","retrievedAt":"2026-10-04"},{"status":"verified","institution":"T.C. Millî Eğitim Bakanlığı","directorate":"Meslekî ve Teknik Eğitim Genel Müdürlüğü","schoolType":"Mesleki ve Teknik Anadolu Lisesi","course":"Elektronik Atölyesi 10","area":"Elektrik-Elektronik Teknolojisi","branch":"unknown","grade":10,"courseType":"Dal Dersi","catalogUrl":"https://meslek.meb.gov.tr/dmgoster.aspx?alan_id=10&kurum_id=1&sinif_kodu=10","materialUrl":"https://meslek.meb.gov.tr/upload/dersmateryali/pdf/EET2024EA1007.pdf","catalogVersion":"2026-09-14","retrievedAt":"2026-10-04"}],"sourceDocs":["Analog-Dijital Elektronik Atölyesi 10","Elektronik Atölyesi 10"]},"version":"2026-09-14","grade":10,"prerequisites":["electronic-switching-src-17"],"prerequisiteStatus":"app-sequence","status":"verified"}};
function sc141Exact(l){return JSON.stringify(Object.fromEntries(["id","title","kind","project","steps","materials","quiz","beginnerSteps","summary","explanation","learningGoal","safety","practiceGuide","pedagogyReview","sourceDocs","sourceTopics","meb"].map(k=>[k,l[k]])))===JSON.stringify(sc141Authored);}
// Reject damaged authored SC141 before any Next50 row mutation.
const sc141Prior=L.byId['electronic-switching-src-18'];
if(sc141Prior?.pedagogyReview?.optoIndependentNetGuide==='TLP521-7-NET-V1'&&!sc141Exact(sc141Prior))throw Error('SC141 authored independent-net source changed; review required');
for(let i=0;i<50;i++){
 const id=ids[i],l=L.byId[id];if(!l||l.title!==titles[i])throw Error('SC'+(122+i)+' lesson identity mismatch '+id);
 const category=i<2?'Tesisat':i<21?'Elektronik anahtarlama':i<43?'Sensör':'İşlemsel yükselteç';
 const review=l.pedagogyReview||{};
 const unresolvedTopology=typeof review.titleTopologyIssue==='string'&&review.titleTopologyIssue.length>0;
 const unverifiedHysteresis=review.nativeHysteresisAcceptance===false&&/Schmitt/i.test(l.title);
 const nativePending=unresolvedTopology||unverifiedHysteresis;
 const visualAccepted=review.visualAcceptance===true;
 const nativeAccepted=review.simulationAcceptance===true&&!nativePending;
 // The guidance accompanies accepted content; do not replace protected project, quiz, lessons or existing PASS status.
 l.learningSupport={...l.learningSupport,
  version:'20261023-next50-guidance1',
  theme:category,
  focus:l.title,
  questions:['Bu düzenek hangi işlevi yerine getirir?','Katalog terminali, besleme ve ölçüm referansı uygun mu?','Normal ve hatalı bağlantı durumunda hangi sonuç beklenir?'],
  reflection:'Örnekte '+l.title.toLocaleLowerCase('tr-TR')+' konusunu ele alıyoruz. Önce elemanın görevini anlat, sonra doğru referansı ve beklenen sonucu kontrol et.',
  visualAcceptanceRequired:!visualAccepted,
  nativeAcceptanceRequired:!nativeAccepted,
  sourceCircuitPreserved:true,
  nonWorkingDiagramWarning:!!l.project?.referenceOnly||l.kind==='quiz'||nativePending,
  nativeReviewReason:nativePending?(review.titleTopologyIssue||'NATIVE_HYSTERESIS_UNVERIFIED'):null
 };
 // SC122: only the fully authored lesson may be changed; keep bare outline
 // fixtures and the other 49 lessons' protection/quiz contracts untouched.
 if(i===0&&review.noSubstitute===true){
  const parts=[['d1','satellite-dish','ANT1'],['a1','antenna-distributor','AD1'],
   ['tv','tv-socket','TV1']];
  const endpoints=['d1/OUT>a1/IN','a1/OUT>tv/IN'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p?.junctions?.length!==0||l.steps?.length!==endpoints.length||
     l.beginnerSteps?.length!==5||l.materials?.length!==parts.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j]||w.role!=='SIGNAL')||
     l.steps.some((w,j)=>pair(w)!==endpoints[j]||w.role!=='SIGNAL')||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     !l.beginnerSteps[1]?.includes('ANT1/OUT → AD1/IN')||
     !l.beginnerSteps[2]?.includes('AD1/OUT → TV1/IN')||
     !l.beginnerSteps[3]?.includes('RF kaynak/uygun test cihazı yoksa')||
     !l.explanation?.includes('merkez iletken sinyali taşır')||
     !l.explanation?.includes('Kayıtlı şemadan izlenecek bağlantılar:')||
     l.quiz?.question!=='“Anten tesisatı temel bağlantısı” konusunda hangi temel teknik ilke doğrudur?'||
     l.safety!==''||review.titleTopologyStatus!=='SOURCE_ALIGNED'||
     review.physicalAcceptance!==false||review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false)
   throw Error('SC122 canonical antenna signal route changed; review required');
  l.quiz={question:'ANT1’den TV1’e anten sinyali hangi terminal sırasını izler?',
   options:['ANT1/OUT → AD1/IN → AD1/OUT → TV1/IN',
    'ANT1/IN → AD1/OUT → TV1/OUT','ANT1/OUT → TV1/IN, dağıtıcı gereksizdir'],
   answer:0,why:'Sanal ANT1/OUT çıkışı AD1/IN girişine, AD1/OUT çıkışı TV1/IN terminaline gider. Bu iki SIGNAL çizgisi RF ölçümü, koaksiyel kalkan sürekliliği veya gerçek yayın alımı kanıtı değildir.'};
  l.safety='Bu sanal RF anten şeması yalnız ANT1–AD1–TV1 sinyal güzergâhını gösterir. Koaksiyel merkez iletken ve kalkan/ekran ayrı terminal/hatlarla modellenmez; RF sinyal seviyesi, kalkan sürekliliği, LNB beslemesi ve gerçek TV alımı ölçülmez veya fiziksel güvenlik kabulü yapılmaz.';
  l.pedagogyReview={...review,version:'20261130-sc122-antenna-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   physicalAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:true};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:true,
   nativeAcceptanceRequired:true,nativeReviewReason:'RF_SOURCE_AND_SHIELD_MODEL_UNVERIFIED'};
 }
 // SC123: preserve the authored KNX/lighting wiring without promising an
 // unmodeled shutter motor, KNX telegrams or a powered mains circuit.
 if(i===1&&review.noSubstitute===true){
  const parts=[['ps','knx-power','PS1'],['lg','knx-logic','A1'],
   ['ac','knx-actuator','A2'],['h1','ceiling-light','H1']];
  const routes=[['ps/BUS+>lg/BUS+','SIGNAL'],['ps/BUS−>lg/BUS−','SIGNAL'],
   ['lg/1>ac/BUS+','SIGNAL'],['lg/2>ac/BUS−','SIGNAL'],
   ['ac/1>h1/X1','L1'],['ac/2>h1/X2','N']];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.components?.length!==parts.length||p?.wires?.length!==routes.length||
     p?.junctions?.length!==0||l.steps?.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==7||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     !l.beginnerSteps[0]?.includes('KNX kontrolü ile aydınlatma/güneşlik yükünü ayırmak')||
     !l.beginnerSteps[1]?.includes('PS1/BUS+ → A1/BUS+')||
     !l.beginnerSteps[2]?.includes('PS1/BUS− → A1/BUS−')||
     !l.beginnerSteps[3]?.includes('A1/1 → A2/BUS+')||
     !l.beginnerSteps[4]?.includes('A1/2 → A2/BUS−')||
     !l.beginnerSteps[5]?.includes('haberleşme telegramı doğrulanmıyorsa')||
     !l.beginnerSteps[6]?.includes('gerçek solver çıktısı olmadan')||
     !l.explanation?.includes('Kontrol haberleşme yolu ve yük besleme bağlantıları aynı elektriksel hat değildir')||
     !l.explanation?.includes('A2/1 → H1/X1; A2/2 → H1/X2')||
     !l.learningGoal?.includes('KNX kontrolü ile aydınlatma/güneşlik yükünü ayırmak')||
     l.quiz?.question!=='“Akıllı ev aydınlatma ve güneşlik kontrolü” konusunda hangi temel teknik ilke doğrudur?'||
     l.safety!=='230 VAC tesisat bağlantıları yalnız yetkili ve güvenli çalışma koşullarında yapılmalıdır.'||
     review.titleTopologyStatus!=='SOURCE_ALIGNED'||review.titleTopologyIssue!==null||
     review.physicalAcceptance!==false||review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false)
   throw Error('SC123 canonical KNX and lighting route changed; review required');
  l.beginnerSteps[0]='Özgün KNX şemasında PS1–A1–A2 haberleşme yollarını ve yalnız H1 aydınlatma yükünü ayır. Başlıkta güneşlik yazsa da bu şemada güneşlik motoru veya yön kontrolü modellenmez.';
  l.learningGoal='KNX BUS hattı ile H1 aydınlatma yükünün bağlantı rollerini ayırmak; güneşlik motorunun, gerçek KNX telegramının ve şebeke beslemesinin bu kaynakta modellenmediğini bilmek.';
  l.quiz={question:'KNX PS1–A1–A2 bus hattı ile H1 aydınlatma yükü bağlantısı nasıl ayrılır?',
   options:['PS1/BUS+ ve BUS− A1 üzerinden A2 bus hattına gider; A2/1–2 yalnız H1/X1–X2 yük uçlarına bağlanır.',
    'KNX BUS+ hattı doğrudan H1/X1 şebeke fazıdır.',
    'Şemadaki A2 güneşlik motorunun ileri/geri yönünü ve sınır anahtarlarını doğrular.'],
   answer:0,why:'PS1 BUS+ / BUS− sinyal hatları A1 üzerinden A2 girişlerine yönelir; A2/1 → H1/X1 ve A2/2 → H1/X2 yük uçlarıdır. KNX telegramı, gerçek şebeke akımı veya güneşlik hareketi bu çizimle kanıtlanmaz.'};
  l.safety='230 VAC tesisat bağlantıları yalnız yetkili ve güvenli çalışma koşullarında yapılmalıdır. Bu KNX eğitim çiziminde şebeke L/N beslemesi tamamlanmamıştır, KNX telegram/protokolü ve BUS gerilimi ölçülmez veya doğrulanmaz. Başlıkta güneşlik kontrolü geçse de güneşlik motoru, limit anahtarı ve yön kilidi modellenmez; H1 aydınlatmasının gerçek enerjilenmesi ya da fiziksel güvenliği kabul edilmiş değildir.';
  l.pedagogyReview={...review,version:'20261130-sc123-knx-preserved1',
   titleTopologyStatus:'PARTIALLY_MODELED',titleTopologyIssue:'KNX_BLIND_MOTOR_MAINS_AND_TELEGRAM_UNVERIFIED',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:true};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:true,
   nativeAcceptanceRequired:true,nativeReviewReason:'KNX_BLIND_MOTOR_MAINS_AND_TELEGRAM_UNVERIFIED'};
 }
 // SC126: preserve the real authored virtual motor lesson; generic outline
 // fixtures remain unmodified. Fail closed if a caller strips noSubstitute
 // or changes the lesson kind while its authored MQ07 marker remains.
 if(i===4&&(l.kind==='wiring'||review.noSubstitute===true||review.mq07Batch==='001_200')){
  const parts=[['g1','arduino-bench-supply','G1'],['sw','push-no','S1'],
   ['k1','coil-relay','K1'],['ka','contact-both','K1'],
   ['kb','contact-both','K1'],['m1','motor-dc','M1']];
  const routes=[['g1/P>sw/13','+24V'],['sw/14>k1/A1','CONTROL'],
   ['k1/A2>g1/M','0V'],['g1/P>ka/21','+24V'],
   ['g1/P>kb/13','+24V'],['g1/M>ka/13','0V'],
   ['g1/M>kb/21','0V'],['ka/11>m1/+','CONTROL'],
   ['kb/11>m1/−','CONTROL']];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,r=review.relayReversalVirtual;
  const teaching=[
   'Yalnız sanal 24 V G1 ve M1 motor modelini bul',
   'K1 bobini ile K1A ve K1B kontaklarının aynı K1 referansını',
   'S1 bırakılmışken K1A/11–21 ve K1B/11–21',
   'M1/+ = +24 V ve M1/− = 0 V',
   'iki ortak kontağın 11–13 tarafına',
   'S1’i bırakıp ileri dönüşün geri geldiğini'];
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.components?.length!==parts.length||p?.wires?.length!==routes.length||
     p?.junctions?.length!==0||l.steps?.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==teaching.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.components[0].dcVoltage!==24||p.components[1].state!==false||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     l.beginnerSteps.some((s,j)=>!s.includes(teaching[j]))||
     !l.beginnerSteps[5].includes('Fiziksel yük altında ani yön terslemenin')||
     !l.summary?.includes('S1 bırakılmışken M1 kutbu')||
     !l.explanation?.includes('K1A/11-21 ve K1B/11-21')||
     !l.explanation?.includes('K1A/11-13 ve K1B/11-13')||
     !l.learningGoal?.includes('+1→−1→+1')||
     l.quiz?.question!=='“Röle ile motor yönü değiştirme” konusunda hangi temel teknik ilke doğrudur?'||
     l.safety!=='Yalnız sanal 24 VDC motor yönü eğitim modeli. Gerçek motorda aniden yön değiştirme, kilitleme, kontaktör seçimi ve fiziksel güvenlik bu dersin simülasyonunda doğrulanmamıştır.'||
     review.noSubstitute!==true||
     review.titleTopologyStatus!=='VIRTUAL_DUAL_CHANGEOVER_MOTOR_REVERSAL_ALIGNED'||
     review.titleTopologyIssue!==null||review.physicalAcceptance!==false||
     review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false||
     review.manufacturerCalibrationVerified!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true||
     r?.coilRef!=='K1'||r?.motorId!=='m1'||
     r?.contactIds?.length!==2||r.contactIds[0]!=='ka'||r.contactIds[1]!=='kb'||
     r.sourceV!==24||r.forwardSpin!==1||r.reverseSpin!==-1||
     r.physicalInterlockVerified!==false||r.mechanicalTransientVerified!==false)
   throw Error('SC126 canonical dual-changeover motor reversal changed; review required');
  l.quiz={question:'S1 bırakılmış → basılı → yeniden bırakılmışken K1 kontakları ve M1 motor yönü nasıl değişir?',
   options:['K1A/K1B önce NC 11–21, sonra NO 11–13, sonra NC 11–21; M1 ileri → geri → ileri döner.',
    'S1 bırakılınca M1 durur; basılınca her iki kontak da açık kalır.',
    'K1A 11–13 ve K1B 11–21 eşzamanlı seçim yapar; motor yönü değişmez.'],
   answer:0,why:'S1 OFF iken K1 enerjisizdir; K1A/K1B 11–21 NC uçları M1 üzerine +24 V / 0 V uygular ve ileri (+1) döner. S1 ON iken bobin iki 11–13 NO kontağını seçer, polarite terslenir ve M1 geri (−1) döner. S1 bırakıldığında yeniden ileri (+1) döner; S1 bir STOP/durma düğmesi değildir. Bu yalnız sanal motordur; fiziksel mekanik geçiş ve güvenlik doğrulanmamıştır.'};
  l.safety+=' S1 bırakıldığında M1 ileri dönmeye devam eder; S1 bir STOP/durma veya acil durdurma kumandası değildir. Gerçek rölenin mekanik geçişi, yük altında yön değiştirme ve motor güvenliği doğrulanmamıştır.';
  l.pedagogyReview={...review,version:'20261130-sc126-motor-reversal-preserved1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,
   physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false};
  l.learningSupport={...l.learningSupport,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'VIRTUAL_MOTOR_REVERSAL_ONLY_PHYSICAL_INTERLOCK_UNVERIFIED'};
 }
 // SC127: preserve the eight actual 24 V BD139 switch and UT33D+ probe routes.
 // The generic 50-lesson outline stays untouched; authored MQ07 sources fail closed.
 if(i===5&&(review.noSubstitute===true||review.mq07Batch==='001_200'||
     l.project?.components?.some(c=>c.id==='v1'))){
  const parts=[['g1','arduino-bench-supply','G1'],['s1','push-no','S1'],
   ['rb','resistor','RB'],['q1','bd139-npn','Q1'],
   ['rl','resistor','RL'],['v1','unit-ut33d-plus','V1'],
   ['v1-red','test-probe-red','PRV1'],['v1-black','test-probe-black','PBV1']];
  const routes=[['g1/P>rl/1','+24V'],['rl/2>q1/C','SIGNAL'],
   ['q1/E>g1/M','0V'],['g1/P>s1/13','+24V'],
   ['s1/14>rb/1','SIGNAL'],['rb/2>q1/B','SIGNAL'],
   ['v1/V>v1-red/PLUG','MEASURE'],['v1/COM>v1-black/PLUG','MEASURE']];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,items=p?.components;
  const teaching=[
   'Önce devrenin amacı: BJT transistörün küçük kumanda sinyaliyle',
   'Sanal şemadaki G1/P → RL/1',
   'Sanal şemadaki RL/2 → Q1/C',
   'Sanal şemadaki Q1/E → G1/M',
   'Sanal şemadaki G1/P → S1/13',
   'Giriş ve çıkış kaynaklarını ayır; baz akımının',
   'Simülasyonda farklı kontrol durumlarını karşılaştır; gerçek solver'];
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     items?.length!==parts.length||p?.wires?.length!==routes.length||
     p?.junctions?.length!==0||l.steps?.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==teaching.length||
     items.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     items[0].dcVoltage!==24||items[0].currentLimit!==1||items[1].state!==false||
     items[2].resistance!==4700||items[4].resistance!==1000||
     items[5].meterPosition!==4||
     items[6].probeTarget?.c!=='q1'||items[6].probeTarget?.p!=='C'||
     items[7].probeTarget?.c!=='g1'||items[7].probeTarget?.p!=='M'||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     l.beginnerSteps.some((s,j)=>!s.includes(teaching[j]))||
     !l.summary?.includes('8 gerçek kayıtlı eleman ve 8 terminal')||
     !l.explanation?.includes('RB/2 → Q1/B')||
     !l.learningGoal?.includes('gerçek sanal simülasyon gözlemi')||
     l.quiz?.question!=='“Transistörün anahtar olarak kullanımı” konusunda hangi temel teknik ilke doğrudur?'||
     l.safety!==''||review.noSubstitute!==true||
     review.titleTopologyStatus!=='SOURCE_ALIGNED'||review.titleTopologyIssue!==null||
     review.physicalAcceptance!==false||review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true||
     review.manufacturerCalibrationVerified===true)
   throw Error('SC127 canonical BD139 source, probes or acceptance changed; review required');
  // Preserve the original five terminal introductions and add the missing
  // base-drive, probe-contact and measured OFF/ON/OFF teaching sequence.
  l.beginnerSteps=[...l.beginnerSteps.slice(0,5),
   'Bu devrede tek G1 24 V sanal besleme vardır. S1/14 → RB/1 → RB/2 → Q1/B beyz kumandası, RL/2 → Q1/C → Q1/E yük akımından farklı yoldur.',
   'S1 butonuna basıldığında (NO 13–14 kapandığında) RB 4,7 kΩ beyz akımını sınırlar; Q1/B ile Q1/E arasındaki sanal eşik modeli Q1/C–Q1/E yük yolunu anahtarlar. Gerçek BD139 akım kazancı veya doyum hesabı yapılmaz.',
   'V1 UNI-T DCV ölçümünde kırmızı prob kablosunu V1/V → PRV1/PLUG, siyah probu V1/COM → PBV1/PLUG yolundan takip et.',
   'Kırmızı PRV1 probunun Q1/C, siyah PBV1 probunun G1/M noktasına gerçekten temas ettiğini kontrol et; temas yoksa OL, ölçülmüş sıfır değildir.',
   'S1 bırakılmış → basılı → bırakılmışken sanal Q1 kesim → iletim → kesim olur; V1 kolektör gerilimi yaklaşık 24 V → 0 V → 24 V gösterir. Gerçek yükte termal veya güvenlik kabulü çıkarma.'];
  l.quiz={question:'S1 bırakılıp basıldığında BD139 Q1 kolektörü (Q1/C) ve V1 DC voltmetresi nasıl değişir?',
   options:['S1 OFF: Q1 kesimde, V1 Q1/C–G1/M yaklaşık 24 V; S1 ON: Q1 iletimde, V1 yaklaşık 0 V gösterir.',
    'S1 OFF iken beyz B yük akımını doğrudan besler ve Q1/C her zaman 0 V kalır.',
    'S1 ON iken UNI-T probu kopsa da ekrandaki 0 V gerçek ölçüm olarak kabul edilir.'],
   answer:0,why:'Tek sanal G1 24 V kaynağında S1 OFF iken Q1/B beyz sürmesi yoktur, RL üzerinden Q1/C kolektörü yaklaşık 24 V görülür. S1 ON iken S1/14→RB→Q1/B yolu NPN Q1/C–Q1/E yük yolunu anahtarlar; V1 kırmızı Q1/C, siyah G1/M probu yaklaşık 0 V okur. Bu ideal Native modelidir; gerçek BD139 doyumu, güç ve prob güvenliği kanıtı değildir.'};
  l.safety='Yalnız sanal 24 VDC / 1 A kaynak, 4,7 kΩ RB, 1 kΩ RL ve ideal BD139 NPN anahtarlama eğitim modelidir. S1 OFF/ON ölçümleri yalnız gerçek sanal UNI-T prob temasıyla yorumlanır; boşta prob 0 V değil OL göstermelidir. Gerçek BD139 beyz akımı/kazancı, doyum gerilimi, ısınma, RL direnç güç dayanımı, üretici ve fiziksel elektriksel güvenlik doğrulanmamıştır.';
  l.pedagogyReview={...review,version:'20261130-sc127-bd139-switch-preserved1',
   codeImplemented:true,simulationAcceptance:false,visualAcceptance:false,
   physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false};
  l.learningSupport={...l.learningSupport,nativeAcceptanceRequired:true,
   nativeReviewReason:'IDEAL_BD139_SWITCH_AND_REAL_PROBE_CONTACTS_ONLY_PHYSICAL_UNVERIFIED'};
 }
 // SC128: guard only the real authored 12 V potentiometer/BD139 source.
 // The older 5 V Arduino outline uses this lesson id too, but is a separate
 // concept fixture and must not inherit the six-part source's acceptance.
 if(i===6&&(review.noSubstitute===true||review.mq07Batch==='001_200'||
    review.mq07BjtScope==='SC027_REAL_BD139_POT_AND_LOAD'||
    review.titleTopologyStatus==='SOURCE_TOPOLOGY_REPAIRED_NATIVE_REVIEW'||
    l.project?.components?.some(c=>c.id==='rv'||c.id==='v1'||
      c.typeId==='potentiometer'||c.typeId==='bd139-npn'))){
  const parts=[['g1','arduino-bench-supply','G1'],['rv','potentiometer','RV1'],
   ['rb','resistor','RB'],['q1','bd139-npn','Q1'],
   ['h1','standard-light','H1'],['v1','meter-voltmeter','V1']];
  const routes=[['g1/P>rv/1','DC+','#8b5a2b'],
   ['rv/3>g1/M','0V','#111827'],
   ['rv/2>rb/1','SIGNAL','#43a047'],
   ['rb/2>q1/B','SIGNAL','#43a047'],
   ['q1/E>g1/M','0V','#111827'],
   ['g1/P>h1/X1','DC+','#8b5a2b'],
   ['h1/X2>q1/C','SIGNAL','#43a047'],
   ['v1/1>q1/C','SIGNAL','#43a047'],
   ['v1/2>g1/M','0V','#111827']];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,items=p?.components;
  const teaching=[
   'G1/P ve G1/M uçlarını ve RV1/1/2/3',
   'RV1/2 sürgü → RB 4,7 kΩ → Q1/B',
   'H1/X1 → H1/X2 → Q1/C → Q1/E',
   'V1/1 Q1/C ve V1/2 G1/M',
   'Native.solve ideal sanal devrede pot ayarı'];
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     items?.length!==parts.length||p?.wires?.length!==routes.length||
     p?.junctions?.length!==0||l.steps?.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==teaching.length||
     items.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     items[0].dcVoltage!==12||items[0].currentLimit!==0.5||
     items[1].potMax!==10000||items[1].potentiometer!==50||
     items[2].resistance!==4700||items[4].resistance!==120||
     p.colorRoles?.['#8b5a2b']!=='DC+'||
     p.colorRoles?.['#111827']!=='0V'||p.colorRoles?.['#43a047']!=='SIGNAL'||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1]||w.color!==routes[j][2])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1]||w.color!==routes[j][2])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     l.beginnerSteps.some((s,j)=>!s.includes(teaching[j]))||
     !l.summary?.includes('RV1 10 kΩ sürgüsünden 4,7 kΩ RB')||
     !l.explanation?.includes('G1/P→RV1/1; RV1/3→G1/M')||
     !l.explanation?.includes('gerçek BD139 beyz akımı/kazancı')||
     !l.learningGoal?.includes('BD139 B/C/E bağlantısını')||
     l.quiz?.question!=='BD139 NPN ile pot kontrollü sanal lambada hangi yol doğru kurulmuştur?'||
     l.quiz?.answer!==0||l.quiz?.options?.length!==3||
     !l.quiz?.options?.[0]?.includes('RV1 sürgüsü RB üzerinden B ye')||
     !l.quiz?.why?.includes('G1/P → H1 → Q1/C–E')||
     l.safety!=='Yalnız sanal düşük gerilimli BD139 anahtarlama eğitimi; gerçek cihaz, güç, fiziksel breadboard ya da şebeke bağlantı talimatı değildir.'||
     review.noSubstitute!==true||review.mq07Batch!=='001_200'||
     review.titleTopologyStatus!=='SOURCE_TOPOLOGY_REPAIRED_NATIVE_REVIEW'||
     review.titleTopologyIssue!=='BD139_POT_IDEAL_MODEL_PHYSICAL_PENDING'||
     review.nativeSwitchAcceptance!==false||review.physicalAcceptance!==false||
     review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true||
     review.manufacturerCalibrationVerified===true)
   throw Error('SC128 canonical BD139 potentiometer source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'RV1/1 ucu sanal +12 V, RV1/3 ucu 0 V ve RV1/2 ayar sürgüsüdür. RV1 %0 konumunda sürgü +12 V tarafındadır; %100 konumuna gittikçe 0 V tarafına yaklaşır.',
   'RV1 %0 → %50 → %100 deneyi yap: ideal Native modelinde Q1/B sürmesi önce iki konumda ON, son konumda OFF olur. H1 yaklaşık 0,1 A ile yanar → yanar → söner; gerçek BD139 için bu bir eşik kalibrasyonu değildir.',
   'V1/1 → Q1/C ve V1/2 → G1/M bağlıyken RV1 %0/%50 için kolektör yaklaşık 0 V, %100 için yaklaşık 12 V gösterir. Yük besleme veya kolektör yolu açıkken kaynaksız düğümde 0 V ölçülmüş sayılmaz.',
   'RB/2 → Q1/B veya Q1/E → G1/M kablosunu ayırınca H1 sönmesini gözle; V1 ölçüm ucu ayrılırsa değer hesaplanmaz. Q1/C–E kısa devre kalırsa pot transistörü kapatsa da yükün enerjilenebileceğini unut.'];
  l.quiz={question:'RV1 %0 → %100 ayarında BD139 Q1, H1 ve V1 kolektör ölçümü nasıl değişir?',
   options:['RV1/2 sürgüsü +12 V tarafındayken Q1/H1 ON ve V1 yaklaşık 0 V; 0 V tarafındayken Q1/H1 OFF ve V1 yaklaşık 12 V olur.',
    'RV1 %100 konumunda H1 mutlaka ON kalır, V1 her durumda 0 V ölçer.',
    'V1/1 açıkta kaldığında 0 V geçerli ölçümdür; gerçek BD139 beyz kazancı da doğrulanmıştır.'],
   answer:0,why:'Sanal G1 12 V, RV1/1–2–3 ve RB 4,7 kΩ üzerinden Q1/B sürülür. RV1 %0 konumunda ideal Q1 iletimde, Q1/C ≈0 V; RV1 %100 konumunda ideal Q1 kesimde, Q1/C ≈12 V görülür. Bu yalnız Native.solve ölçümüdür; yüzer kolektör, gerçek beyz akımı, doyum, ısınma ve fiziksel güvenlik onaylanmadı.'};
  l.safety='Yalnız sanal 12 VDC / 0,5 A kaynak, 10 kΩ potansiyometre, 4,7 kΩ RB, 120 Ω yük ve ideal BD139 anahtarlama eğitimidir. Kolektörün besleme hattı kopuksa voltmetrenin yapay 0 V sonucu gerçek ölçüm değildir. Gerçek BD139 beyz akımı/kazancı, doygunluk, kesin eşik, güç/ısı dayanımı, üretici, fiziksel ve Windows/Edge kabulü doğrulanmamıştır.';
  l.pedagogyReview={...review,version:'20261130-sc128-bd139-pot-preserved1',
   titleTopologyStatus:'SOURCE_ALIGNED',titleTopologyIssue:null,
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,physicalAcceptance:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,
   manufacturerCalibrationVerified:false,nativeSwitchAcceptance:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'IDEAL_POT_BD139_SWITCH_ONLY_REAL_GAIN_THERMAL_AND_HARDWARE_UNVERIFIED'};
 }
 // SC129: authored 24 V RC/BD139 ON-delay source, not the legacy NE555 outline.
 // Validate every component and physical pin route before adding timed guidance.
 if(i===7&&(review.noSubstitute===true||review.mq07Batch==='001_200'||
    review.mq07RcTiming||l.project?.components?.some(c=>
      c.id==='c1'||c.id==='rp'||c.id==='q1'||c.typeId==='bd139-npn'))){
  const parts=[['g1','arduino-bench-supply','G1'],['s1','push-no','S1'],
   ['rb','resistor','RB'],['c1','capacitor','C1'],
   ['rp','resistor','RP'],['q1','bd139-npn','Q1'],
   ['rl','resistor','RL'],['v1','unit-ut33d-plus','V1'],
   ['v1-red','test-probe-red','PRV1'],['v1-black','test-probe-black','PBV1']];
  const routes=[['g1/P>s1/13','+24V','#8b5a2b'],
   ['s1/14>rb/1','CONTROL','#8b5a2b'],
   ['rb/2>c1/1','SIGNAL','#43a047'],
   ['rb/2>q1/B','SIGNAL','#43a047'],
   ['rp/1>c1/1','CONTROL','#8b5a2b'],
   ['rp/2>g1/M','0V','#111827'],
   ['c1/2>g1/M','0V','#111827'],
   ['q1/E>g1/M','0V','#111827'],
   ['g1/P>rl/1','+24V','#8b5a2b'],
   ['rl/2>q1/C','CONTROL','#8b5a2b'],
   ['v1/V>v1-red/PLUG','MEASURE','#e53935'],
   ['v1/COM>v1-black/PLUG','MEASURE','#111827']];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,items=p?.components,rc=review.mq07RcTiming;
  const teaching=[
   'Sanal G1/P → S1/13–14 → RB/1-2',
   'Q1/B, Q1/E ve Q1/C',
   'RP direncinin C1 ile paralel',
   'V1 kırmızı/siyah problarını C1/1 ve C1/2',
   '“Sıfırla” düğmesiyle',
   'S1’e sanal bas–tut komutunu',
   'S1’i bırak; C1 deşarjının',
   'yalnız sanal solver davranışı'];
  const quiz='“Zaman gecikmeli çalışan transistör devresi” konusunda hangi temel teknik ilke doğrudur?';
  const safety='Yalnız simüle edilen düşük gerilimli RC/BJT eğitim devresi. 24 V ve RC sayıları model varsayımıdır; gerçek donanım/üretici kabulü değildir.';
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.projectId!=='tutorial-session-source-electronic-switching-src-06'||
     p?.workspaceMode!=='control'||l.workspaceMode!=='control'||
     items?.length!==parts.length||p?.wires?.length!==routes.length||
     p?.junctions?.length!==0||l.steps?.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==teaching.length||
     items.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     items[0].dcVoltage!==24||items[1].state!==false||
     items[2].resistance!==47000||items[3].capacitance!==.001||
     items[4].resistance!==10000||items[6].resistance!==1000||
     items[7].meterPosition!==3||
     items[8].probeTarget?.c!=='c1'||items[8].probeTarget?.p!=='1'||
     items[9].probeTarget?.c!=='c1'||items[9].probeTarget?.p!=='2'||
     p.colorRoles?.['#8b5a2b']!=='+24V'||
     p.colorRoles?.['#43a047']!=='SIGNAL'||
     p.colorRoles?.['#111827']!=='0V'||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1]||w.color!==routes[j][2])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1]||w.color!==routes[j][2])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     l.beginnerSteps.some((s,j)=>!s.includes(teaching[j]))||
     !l.summary?.includes('Gecikmeli açmada sıfırlanıp boşaltılmış C1')||
     !l.explanation?.includes('sanal kırmızı/siyah ölçüm probları')||
     !l.explanation?.includes('yalnız RB×C1 hesabını doğrudan anahtarlama süresi ilan etme')||
     !l.learningGoal?.includes('gecikmeli AÇMA')||
     l.quiz?.question!==quiz||l.quiz?.answer!==0||
     l.quiz?.options?.length!==3||
     !l.quiz?.options?.[1]?.includes('Röle bobini')||
     l.safety!==safety||
     review.noSubstitute!==true||review.mq07Batch!=='001_200'||
     review.titleTopologyStatus!=='VIRTUAL_RC_SOURCE_ALIGNED'||
     review.titleTopologyIssue!==null||
     review.physicalAcceptance!==false||
     review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true||
     review.manufacturerCalibrationVerified===true||
     rc?.mode!=='on'||rc.chargeOhm!==47000||rc.bleedOhm!==10000||
     rc.capacitanceF!==.001||rc.nativeSolverRequired!==true||
     rc.stepMs!==250||rc.manufacturerTimeAcceptance!==false)
   throw Error('SC129 canonical RC/BD139 timed source, probe or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'Sıfırlanmış sanal RC devresinde S1/13–14 butonuna t=250 ms anında basılı tut: RB 47 kΩ üzerinden C1 1000 µF şarj olur; RP 10 kΩ paralel deşarj yoludur. C1 son geriliminin 24 V olacağını varsayma.',
   '250 ms örneklemede C1 t=1250 ms anında yaklaşık 0,584 V iken Q1/B eşiğinin altında ve Q1 OFF; t=1500 ms anında yaklaşık 0,691 V ile Q1 ON olur. V1 sanal DCV 20 V kırmızı/siyah probu C1/1–C1/2 değerini izler. Bunlar sanal model sonuçlarıdır.',
   'S1 t=2250 ms anında bırakılınca C1, RP üzerinden boşalırken Q1 hemen kapanmaz; yaklaşık t=5750 ms anında Q1 OFF olur. Tersine S1 yalnız 250–500 ms basılı tutulursa C1 yaklaşık 0,244 V seviyesinde kalıp Q1/B eşiğini geçemeyebilir.',
   'RB/2 → Q1/B yolunu ayırınca C1 şarj olsa bile Q1 kapalı kalır; RP/2 → G1/M deşarjı koparsa Q1 bırakmadan sonra uzun süre açık kalabilir. V1 kırmızı/siyah ölçüm ucu açıkta kaldığında sahte 0 V değil OL uyarısı gerekir; gerçek BD139 fiziksel zaman garantisi veya güvenlik PASS değildir.'];
  l.quiz={question:'Sanal S1 ile C1 şarjında BD139 Q1 neden gecikmeli açılır; kısa basış ne yapar?',
   options:['RB 47 kΩ üzerinden C1 1000 µF gerilimi yükselir; Q1/B eşiği geçilene dek Q1 OFF kalır, kısa S1 basışı eşik altı kalabilir.',
    'S1 kısa basılınca C1 mutlaka 24 V olur ve Q1 hemen açılır.',
    'RP 10 kΩ yalnız kolektör yüküdür; S1 bırakılınca C1 deşarjı ve Q1 gecikmesi oluşmaz.'],
   answer:0,why:'250 ms adımlı sanal modelde C1 yaklaşık t=1250 ms 0,584 V olduğunda Q1 OFF, t=1500 ms 0,691 V olduğunda Q1 ON görülür. S1 kısa tutulursa eşik geçilmeyebilir; S1 bırakılınca RP 10 kΩ üzerinden C1 deşarj olur ve Q1 gecikerek OFF olur. Değerler gerçek donanım eşiği veya güvenlik kabulü değildir.'};
  l.safety='Yalnız sanal 24 V RC/BD139 eğitim devresi. C1 şarjı RB 47 kΩ, RP 10 kΩ ve 1000 µF ile örneklenir; bas–tut süresi ve başlangıç C1 gerilimi sonucu değiştirir. Probların V1 ile sanal uçlara fiziksel temas ettiği iddia edilmez. Native yaklaşık 1500 ms ON ve 5750 ms OFF gözlemleri üretici kalibrasyonu, gerçek BD139 garantisi, Windows/Edge veya fiziksel devre güvenliği PASS değildir.';
  l.pedagogyReview={...review,version:'20261130-sc129-rc-bd139-timing-preserved1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,physicalAcceptance:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,
   manufacturerCalibrationVerified:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'RC_DISCRETE_VIRTUAL_TIME_ONLY_PHYSICAL_BD139_AND_BROWSER_UNVERIFIED'};
 }
 // SC130: authored 24 V RC/BD139 OFF-delay source, distinct from the legacy
 // five-part NE555 concept outline. Fail closed on every real terminal route.
 if(i===8&&(review.noSubstitute===true||review.mq07Batch==='001_200'||
    review.mq07RcTiming||l.project?.components?.some(c=>
      c.id==='c1'||c.id==='rp'||c.id==='q1'||c.typeId==='bd139-npn'))){
  const parts=[['g1','arduino-bench-supply','G1'],['s1','push-no','S1'],
   ['rb','resistor','RB'],['c1','capacitor','C1'],['rp','resistor','RP'],
   ['q1','bd139-npn','Q1'],['rl','resistor','RL'],
   ['v1','unit-ut33d-plus','V1'],
   ['v1-red','test-probe-red','PRV1'],['v1-black','test-probe-black','PBV1']];
  const routes=[['g1/P>s1/13','+24V','#8b5a2b'],
   ['s1/14>rb/1','CONTROL','#8b5a2b'],
   ['rb/2>c1/1','SIGNAL','#43a047'],
   ['rb/2>q1/B','SIGNAL','#43a047'],
   ['rp/1>c1/1','CONTROL','#8b5a2b'],
   ['rp/2>g1/M','0V','#111827'],
   ['c1/2>g1/M','0V','#111827'],
   ['q1/E>g1/M','0V','#111827'],
   ['g1/P>rl/1','+24V','#8b5a2b'],
   ['rl/2>q1/C','CONTROL','#8b5a2b'],
   ['v1/V>v1-red/PLUG','MEASURE','#e53935'],
   ['v1/COM>v1-black/PLUG','MEASURE','#111827']];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,items=p?.components,rc=review.mq07RcTiming;
  const teaching=[
   'Sanal G1/P → S1/13–14 → RB/1-2',
   'Q1/B, Q1/E ve Q1/C',
   'RP direncinin C1 ile paralel',
   'V1 kırmızı/siyah problarını C1/1 ve C1/2',
   '“Sıfırla” düğmesiyle',
   'S1’e sanal bas–tut komutunu',
   'S1’i bırak; C1 deşarjının',
   'yalnız sanal solver davranışı'];
  const quiz='“Zaman gecikmeli duran transistör devresi” konusunda hangi temel teknik ilke doğrudur?';
  const safety='Yalnız simüle edilen düşük gerilimli RC/BJT eğitim devresi. 24 V ve RC sayıları model varsayımıdır; gerçek donanım/üretici kabulü değildir.';
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.projectId!=='tutorial-session-source-electronic-switching-src-07'||
     p?.workspaceMode!=='control'||l.workspaceMode!=='control'||
     items?.length!==parts.length||p?.wires?.length!==routes.length||
     p?.junctions?.length!==0||l.steps?.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==teaching.length||
     items.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     items[0].dcVoltage!==24||items[1].state!==false||
     items[2].resistance!==1000||items[3].capacitance!==.0001||
     items[4].resistance!==2000||items[6].resistance!==1000||
     items[7].meterPosition!==3||
     items[8].probeTarget?.c!=='c1'||items[8].probeTarget?.p!=='1'||
     items[9].probeTarget?.c!=='c1'||items[9].probeTarget?.p!=='2'||
     p.colorRoles?.['#8b5a2b']!=='+24V'||
     p.colorRoles?.['#43a047']!=='SIGNAL'||
     p.colorRoles?.['#111827']!=='0V'||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1]||w.color!==routes[j][2])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1]||w.color!==routes[j][2])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     l.beginnerSteps.some((s,j)=>!s.includes(teaching[j]))||
     !l.summary?.includes('Gecikmeli kapamada C1')||
     !l.explanation?.includes('sanal kırmızı/siyah ölçüm probları')||
     !l.explanation?.includes('yalnız RB×C1 hesabını doğrudan anahtarlama süresi ilan etme')||
     !l.learningGoal?.includes('gecikmeli KAPAMA')||
     l.quiz?.question!==quiz||l.quiz?.answer!==0||
     l.quiz?.options?.length!==3||
     !l.quiz?.options?.[1]?.includes('Röle bobini')||
     l.safety!==safety||
     review.noSubstitute!==true||review.mq07Batch!=='001_200'||
     review.titleTopologyStatus!=='VIRTUAL_RC_SOURCE_ALIGNED'||
     review.titleTopologyIssue!==null||
     review.physicalAcceptance!==false||
     review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true||
     review.manufacturerCalibrationVerified===true||
     rc?.mode!=='off'||rc.chargeOhm!==1000||rc.bleedOhm!==2000||
     rc.capacitanceF!==.0001||rc.nativeSolverRequired!==true||
     rc.stepMs!==250||rc.manufacturerTimeAcceptance!==false)
   throw Error('SC130 canonical RC/BD139 timed source, probe or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'Sıfırlanmış sanal devrede S1/13–14 butonuna t=250 ms anında bas: RB 1 kΩ üzerinden C1 100 µF şarj olur ve Q1/B sanal eşik üstüne hızla çıkar. RP 2 kΩ paralel yolu nedeniyle C1 sürekli basılıyken 24 V değil yaklaşık 16 V seviyesine yaklaşır.',
   'S1 t=2250 ms anında bırakıldığında C1 yaklaşık 7,110 V, Q1 hâlâ ON ve V1 DCV 20 V sanal probunda ölçüm görülebilir; t=3000 ms C1 yaklaşık 0,624 V ile Q1 ON, t=3250 ms 0,277 V ile Q1 OFF olur. Bu gözlem yalnız 250 ms native sanal çözücünündür.',
   'S1 yalnız 250–500 ms aralığında basılı tutulsa dahi Q1 hızla ON olabilir ve bırakıldıktan sonra kısa süre tutulu kalır. RB/2 → Q1/B bağlantısını koparırsan C1 dolsa bile Q1 OFF kalır; RP/2 → G1/M dönüşünü koparırsan C1 boşalamaz, yeni START olmadan yük enerjisinin sürmesi mümkündür.',
   'V1 kırmızı/siyah prob ucu açıkta veya yanlış hedefteyse OL uyarısı gerekir; sahte 0 V ölçümünü kabul etme. RL/2 → Q1/C kopukken Q1 ideal baz bayrağı ON olabilir ama kolektör yük akımı sıfırdır. Gerçek BD139 üretici kapanma süresi, sıcaklık, kaçak, fiziksel güvenlik veya Windows/Edge kabulü bu deneyle doğrulanmaz.'];
  l.quiz={question:'S1 bırakıldığında C1/RP deşarjı nedeniyle BD139 Q1 neden gecikmeli OFF olur?',
   options:['C1 100 µF, S1 basılıyken RB 1 kΩ üzerinden şarj olur; bırakılınca RP 2 kΩ üzerinden boşalır ve Q1/B sanal eşiğin altına inince Q1 OFF olur.',
    'S1 bırakıldığı anda Q1 her zaman OFF olur ve kondansatör gerilimi ölçülmez.',
    'C1 mutlaka 24 V olur; RB×C1 gerçek BD139 kapanma süresinin üretici garantisidir.'],
   answer:0,why:'Sanal 250 ms örneklemede S1 bırakıldığı t=2250 ms C1 yaklaşık 7,110 V ve Q1 ON, t=3000 ms C1 0,624 V ve Q1 ON, t=3250 ms C1 0,277 V ve Q1 OFF görülür. RP 2 kΩ C1 deşarj yoludur; basılı son gerilim 1 kΩ/2 kΩ bölücüyle yaklaşık 16 V olur. Bu ideal sanal eşik ve süreler fiziksel BD139 garantisi değildir.'};
  l.safety='Yalnız sanal 24 V RC/BD139 eğitim devresi: RB 1 kΩ, C1 100 µF ve RP 2 kΩ ile sanal OFF-delay gözlemlenir. V1 sanal problarının gerçek fiziksel temas veya ölçüm kabulü olduğu iddia edilmez. 3000 ms ON ve 3250 ms OFF izleri sanal 250 ms örneklemedir; gerçek BD139 toleransı, üretici kalibrasyonu, Windows/Edge, ısınma ve fiziksel güvenlik PASS değildir.';
  l.pedagogyReview={...review,version:'20261130-sc130-rc-bd139-off-delay1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,physicalAcceptance:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,
   manufacturerCalibrationVerified:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'RC_OFF_DELAY_DISCRETE_VIRTUAL_ONLY_REAL_BD139_AND_BROWSER_UNVERIFIED'};
 }
 // SC131: native DC sweep produced oscillatory/unstable states. Expose the
 // actual open evidence on the lesson, without changing canonical topology.
 if(id==='electronic-switching-src-08'&&
    (review.mq07BjtScope==='SC030_BD139_COUPLED_EMITTER'||
     l.project?.projectId==='tutorial-session-source-'+id||
     l.project?.components?.some(c=>c.id==='q1'&&c.typeId==='bd139-npn'))){
   // The earlier same-ID conceptual outline is not this authored source.
   // Validate at the last loaded overlay so corrupted wiring, measurements or
   // forged acceptance cannot be laundered through the teaching guidance.
   const p=l.project,parts=[
     ['g1','arduino-bench-supply','G1'],['rv1','potentiometer','RV1'],
     ['rin','resistor','RIN'],['rpd','resistor','RPD'],
     ['q1','bd139-npn','Q1'],['q2','bd139-npn','Q2'],
     ['rc1','resistor','RC1'],['rc2','resistor','RC2'],
     ['re','resistor','RE'],['rfb','resistor','RFB'],
     ['rb2','resistor','RB2'],['v1','meter-voltmeter','V1']
   ],routes=[
     ['g1/P>rv1/1','DC+','#8b5a2b'],['rv1/3>g1/M','0V','#111827'],
     ['rv1/2>rin/1','SIGNAL','#43a047'],['rin/2>q1/B','SIGNAL','#43a047'],
     ['rin/2>rpd/1','SIGNAL','#43a047'],['rpd/2>g1/M','0V','#111827'],
     ['g1/P>rc1/1','DC+','#8b5a2b'],['rc1/2>q1/C','SIGNAL','#43a047'],
     ['rc1/2>rfb/1','SIGNAL','#43a047'],['rfb/2>q2/B','SIGNAL','#43a047'],
     ['rfb/2>rb2/1','SIGNAL','#43a047'],['rb2/2>g1/M','0V','#111827'],
     ['g1/P>rc2/1','DC+','#8b5a2b'],['rc2/2>q2/C','SIGNAL','#43a047'],
     ['q1/E>re/1','SIGNAL','#43a047'],['q2/E>re/1','SIGNAL','#43a047'],
     ['re/2>g1/M','0V','#111827'],['rc2/2>v1/1','SIGNAL','#43a047'],
     ['v1/2>g1/M','0V','#111827']
   ],values=[['g1','dcVoltage',12],['rv1','potMax',10000],
     ['rin','resistance',10000],['rpd','resistance',100000],
     ['rc1','resistance',2200],['rc2','resistance',2200],
     ['re','resistance',680],['rfb','resistance',10000],
     ['rb2','resistance',22000]],pair=w=>
       w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
     checkRoute=(w,j)=>pair(w)===routes[j][0]&&
       w.role===routes[j][1]&&w.color===routes[j][2],
     scope='İki gerçek ST BD139 NPN Q1/Q2 B-C-E uçları, ayrı 2,2 kΩ kolektör dirençleri, ortak 680 Ω emiter direnci, Q1/C→10 kΩ→Q2/B kuplajı ve RV1 giriş ayarı kaynakta terminal bağlantılıdır.',
     boundary='Mevcut native BJT modeli yaklaşık eşik/iletim ve sanal C-E anahtarlaması kullanır; histerezisin iki farklı geçiş eşiği, solver kararlılığı, transistör yük çizgisi, sayısal DC voltaj, üretici gerçek modeli ve Windows görüntüsü henüz test edilmedi. Bu kaynak grafiği elektriksel Schmitt PASS veya çalışan donanım kabulü değildir.',
     originalSteps=[
       'G1 sanal 12 V besleme ve RV1/1–2–3 giriş ayarını tanı.',
       'RV1/2 → RIN → Q1/B ve RPD→0 V bağlantılarını incele.',
       'Q1/C → RC1 ve RFB → Q2/B → RB2/0 V kontrol kuplajını izle.',
       'Q1/E ve Q2/E aynı RE üst düğümüne, RE alt ucu 0 V a bağlı mı kontrol et.',
       'Q2/C → RC2 ve V1/1, V1/2 → 0 V çıkış uçlarını izle.',
       boundary
     ],
     unaccepted=value=>value===undefined||value===false,
     valid=!!(l.title==='Transistörlü Schmitt Trigger'&&
       l.kind==='wiring'&&p?.referenceOnly!==true&&
       p.projectId==='tutorial-session-source-'+id&&
       p.tutorialLesson?.id===id&&p.workspaceMode==='control'&&
       l.workspaceMode==='control'&&
       p.components?.length===parts.length&&p.wires?.length===routes.length&&
       p.junctions?.length===0&&l.steps?.length===routes.length&&
       l.materials?.length===parts.length&&l.beginnerSteps?.length===6&&
       p.colorRoles?.['#8b5a2b']==='DC+'&&
       p.colorRoles?.['#111827']==='0V'&&
       p.colorRoles?.['#43a047']==='SIGNAL'&&
       p.components.every((c,j)=>c.id===parts[j][0]&&
         c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
       p.components[0].sourceEnabled!==false&&
       values.every(([name,key,value])=>
         p.components.find(c=>c.id===name)?.[key]===value)&&
       Number.isFinite(Number(p.components[1].potentiometer))&&
       Number(p.components[1].potentiometer)>=0&&
       Number(p.components[1].potentiometer)<=100&&
       p.wires.every(checkRoute)&&l.steps.every(checkRoute)&&
       l.materials.every((m,j)=>m.componentId===parts[j][0]&&
         m.typeId===parts[j][1])&&
       review.mq07BjtScope==='SC030_BD139_COUPLED_EMITTER'&&
       review.titleTopologyStatus==='SOURCE_TOPOLOGY_REPAIRED_NATIVE_PENDING'&&
       review.titleTopologyIssue==='BJT_SCHMITT_HYSTERESIS_NATIVE_PENDING'&&
       review.nativeHysteresisAcceptance===false&&
       review.physicalAcceptance===false&&
       review.windowsVisualAcceptance===false&&
       review.independentPedagogicalAcceptance===false&&
       unaccepted(review.simulationAcceptance)&&
       unaccepted(review.visualAcceptance)&&
       unaccepted(review.nativeDynamicAcceptance)&&
       unaccepted(review.manufacturerCalibrationVerified)&&
       unaccepted(review.manufacturerThresholdsAccepted)&&
       review.noSubstitute===true&&
       l.safety==='Yalnız düşük gerilimli yazılım modeli. Fiziksel transistor montajı veya şebeke deneyi değildir.'&&
       l.learningGoal==='Gerçek BD139 B/C/E, RV1/2 giriş, Q1/C→RFB→Q2/B, ortak Q1/E+Q2/E→RE ve Q2/C→V1 terminallerini şemadan ayırt etmek.'&&
       l.summary==='Transistörlü Schmitt Trigger: '+scope+' Dinamik çift-eşik davranışı bekliyor.'&&
       l.explanation==='AMAÇ: İki NPN arasındaki ortak emiter ve kolektör-baz kuplajının duruma bağlı etkileşimini göstermek. '+scope+' G1 yalnız 12 V sanal kaynak, V1 Q2 kolektörünü izleyen voltmetredir. '+boundary&&
       l.beginnerSteps.every((step,j)=>step===originalSteps[j])&&
       l.quiz?.question==='İki BD139 lu Schmitt kaynak devresinde Q1/C ile Q2/B arasında hangi eleman vardır?'&&
       l.quiz?.answer===0&&l.quiz?.options?.length===3&&
       l.quiz?.why==='Q1/C değişimi RFB üzerinden Q2/B girişine gelir; ortak emiter direnci de iki durumu etkileyebilir. Gerçek iki eşik ölçümü bekliyor.');
   if(!valid)throw Error('SC131 canonical two-BD139 source or acceptance changed; review required');
   const caution='Native RV1 giriş taramasında bazı yükselen ve düşen adımlarda çözücü kararsız kaldı. İki farklı güvenilir geçiş eşiği ve gerçek histerezis henüz doğrulanmadı; bu devre REVIEW durumundadır.';
   if(!l.explanation.includes(caution))l.explanation+=' '+caution;
   l.beginnerSteps=[...l.beginnerSteps,
     'RV1 girişini düşük ayardan yüksek ayara doğru yavaşça artır ve V1 sanal kolektör gerilimini not al. Çözücü bir adımda kararsızsa o noktayı ölçülmüş geçiş eşiği kabul etme.',
     'RV1 ayarını bu kez yüksekten düşüğe azalt; aynı giriş seviyesine iki yönden geldiğinde farklı kararlı Q2/V1 durumu olup olmadığını karşılaştır. Histerezis bunun kanıtlanmasını gerektirir; bu kaynakta henüz PASS değildir.',
     'Q1/C → RFB/1 veya RFB/2 → Q2/B geri besleme yolunu koparıp deneyi tekrar düşün: geri beslemesiz devreyi Schmitt histerezisi diye kabul etme. Bu model üretici BD139/SPICE eğrisi, fiziksel anahtarlama eşiği veya Windows/Edge doğrulaması değildir.'];
   l.practiceGuide={...l.practiceGuide,
     steps:['Sanal G1 12 V kaynağını, RV1/1–2–3 girişini, Q1/Q2 B-C-E uçlarını tanı.',
       'RIN 10 kΩ, RPD 100 kΩ ve Q1 baz bağlantısını kontrol et.',
       'RC1 ve RC2 2,2 kΩ üst beslemelerini ve ortak RE 680 Ω emiter dönüşünü izle.',
       'Q1/C → RFB 10 kΩ → Q2/B kuplajını ve RB2 22 kΩ bias dönüşünü doğrula.',
       'V1/1 Q2/C ve V1/2 G1/M uçlarıyla sanal kolektör gerilimini oku.',
       'RV1 girişini düşükten yükseğe artır; her kararsız adımı REVIEW olarak not et.',
       'RV1 girişini yüksekten düşüğe azalt ve aynı giriş düzeyinde önceki duruma bağlı iki kararlı sonucu ara.',
       'RFB veya RE bağlantısını kesince doğrulanmamış histerezis kabulünü reddet; fiziksel eşik güvenliği sonucu çıkarma.'],
     observations:['Kaynak ve voltmetre yalnız sanal 12 V grafiğine bağlıdır.',
       'İki ayrı kararlı eşik native olarak gösterilene kadar histerezis REVIEW kalır.']};
   l.quiz={question:'Schmitt Trigger devresinde RV1 yükselirken ve düşerken farklı anahtarlama eşikleri neden aranır?',
     options:['Pozitif geri besleme önceki çıkış durumuna bağımlı iki geçiş seviyesi oluşturabilir; ikisini ayrı kararlı native ölçümle doğrulamak gerekir.',
       'RFB direnci varsa her devrede ölçüm yapmadan iki eşik garanti edilir.',
       'Yalnız RV1 değerini artırmak histerezisi ve BD139 üretici güvenliğini kanıtlar.'],answer:0,
     why:'Ortak emiter ve Q1/C → RFB → Q2/B geri beslemesi iki ayrı geçişi mümkün kılabilir. Giriş yönünü değiştirip aynı girişte geçmişe bağlı kararlı durum gözlenmeden native histerezis doğrulanmış değildir.'};
   l.learningSupport.schmittNativeReviewCaution=caution;
 }
 // SC132: retain the real ten-part 12 V FET/RC source. The older two-symbol
 // JFET outline with this lesson ID is not a substitute for these 12 wires.
 if(i===10&&((l.kind==='wiring'&&l.title===titles[i]&&
    l.project?.components?.some(c=>c.id==='g1'||c.id==='sw'))||
    review.titleTopologyStatus==='VIRTUAL_FET_RC_DELAY_STOP_SOURCE_ALIGNED'||
    l.project?.projectId==='tutorial-session-source-'+id||
    l.project?.components?.some(c=>c.id==='q1'&&c.mq07FetRcDelay===true))){
  const p=l.project,parts=[
    ['g1','arduino-bench-supply','G1'],['sw','push-no','S1'],
    ['rc','resistor','RŞ'],['c1','capacitor','C1'],['rd','resistor','RD'],
    ['q1','mosfet-n','Q1'],['h1','standard-light','H1'],
    ['v1','unit-ut33d-plus','V1'],['v1-red','test-probe-red','PRV1'],
    ['v1-black','test-probe-black','PBV1']
   ],routes=[
    ['g1/P>sw/13','DC+','#8b5a2b'],['sw/14>rc/1','CONTROL','#8b5a2b'],
    ['rc/2>c1/1','SIGNAL','#43a047'],['rc/2>q1/G','SIGNAL','#43a047'],
    ['c1/2>g1/M','0V','#111827'],['rd/1>c1/1','CONTROL','#8b5a2b'],
    ['rd/2>g1/M','0V','#111827'],['q1/S>g1/M','0V','#111827'],
    ['g1/P>h1/X1','DC+','#8b5a2b'],['h1/X2>q1/D','CONTROL','#8b5a2b'],
    ['v1/V>v1-red/PLUG','MEASURE','#e53935'],
    ['v1/COM>v1-black/PLUG','MEASURE','#111827']
   ],values=[['g1','dcVoltage',12],['rc','resistance',1000],
    ['c1','capacitance',.0001],['rd','resistance',20000],
    ['h1','resistance',120],['v1','meterPosition',3]],
   originalSteps=[
    'Sanal G1 12 VDC ve S1/13-14 butonuyla şarj kontrol kolunu bul.',
    'RŞ 1 kΩ sonrası C1/1 ile Q1/G’nin aynı kontrol düğümünde olduğunu göster.',
    'C1/2 ve Q1/S terminallerinin 0 V hattına döndüğünü, RD 20 kΩ direncinin kapasitörü boşalttığını açıkla.',
    'H1/X1-X2 → Q1/D-S yük yolunun kontrol sinyali hattından ayrı olduğunu doğrula.',
    'UT33D+ DCV 20 V kırmızı ve siyah sanal ölçüm problarının C1/1 ve C1/2 üzerinde olduğunu kontrol et.',
    'Sıfırla; S1 bas / 1 saniye tut; H1 ON ve C1 yükselişini gözlemle.',
    'S1 bırak / zamanla ilerlet; H1’in yaklaşık 2 saniye daha yanıp ardından OFF olduğunu göster.',
    'Bunu yalnız sanal N-kanal FET eşdeğeri say; gerçek JFET ve üretici kalibrasyonunu kabul edilmiş sayma.'
   ],oldQuiz={question:'“FET’li zaman gecikmeli duran devre” konusunda hangi temel teknik ilke doğrudur?',
    options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
     'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
    why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'},
   safety='Yalnız 12 V sanal MOSFET/RC zamanlama eğitimi; üretici fiziksel JFET modeli, gerçek motor güvenliği, gerçek kablolu donanım ve termal kabul değildir.',
   pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
   matchRoute=(w,j)=>pair(w)===routes[j][0]&&w.role===routes[j][1]&&w.color===routes[j][2],
   unaccepted=x=>x===undefined||x===false,
   rc=review.fetRcDelayVirtual,
   valid=!!(l.kind==='wiring'&&l.title==='FET’li zaman gecikmeli duran devre'&&
     l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
     p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
     p.referenceOnly!==true&&p.components?.length===10&&p.wires?.length===12&&
     p.junctions?.length===0&&l.steps?.length===12&&l.materials?.length===10&&
     l.beginnerSteps?.length===8&&p.colorRoles?.['#8b5a2b']==='DC+'&&
     p.colorRoles?.['#111827']==='0V'&&p.colorRoles?.['#43a047']==='SIGNAL'&&
     p.components.every((c,j)=>c.id===parts[j][0]&&
       c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
     values.every(([name,key,value])=>p.components.find(c=>c.id===name)?.[key]===value)&&
     p.components[0].sourceEnabled!==false&&p.components[1].state===false&&
     p.components[5].mq07FetRcDelay===true&&
     unaccepted(p.components[5].physicalAcceptance)&&
     p.components[8].probeTarget?.c==='c1'&&p.components[8].probeTarget?.p==='1'&&
     p.components[9].probeTarget?.c==='c1'&&p.components[9].probeTarget?.p==='2'&&
     p.wires.every(matchRoute)&&l.steps.every(matchRoute)&&
     l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1])&&
     l.beginnerSteps.every((step,j)=>step===originalSteps[j])&&
     l.quiz?.question===oldQuiz.question&&l.quiz?.answer===0&&
     l.quiz?.why===oldQuiz.why&&l.quiz.options?.length===3&&
     l.quiz.options.every((s,j)=>s===oldQuiz.options[j])&&
     l.safety===safety&&l.learningGoal?.includes('Q1 ON→gecikmeli OFF')&&
     l.summary?.includes('S1 bırakılınca C1 RD üzerinden boşalır')&&
     l.explanation?.includes('R×C=20 kΩ×100 µF=2 s')&&
     review.noSubstitute===true&&review.mq07Batch==='001_200'&&
     review.titleTopologyStatus==='VIRTUAL_FET_RC_DELAY_STOP_SOURCE_ALIGNED'&&
     review.titleTopologyIssue===null&&review.previousReason==='NO_WIRED_CIRCUIT'&&
     review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
     review.independentPedagogicalAcceptance===false&&
     review.manufacturerCalibrationVerified===false&&
     unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
     unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.manufacturerThresholdsAccepted)&&
     rc?.gateMode==='NUMERIC_GS_RC_SAMPLED'&&rc.chargeOhm===1000&&
     rc.bleedOhm===20000&&rc.capacitanceF===.0001&&rc.sourceV===12&&
     rc.thresholdV===4&&rc.sampleMs===250&&rc.physicalJfetVerified===false);
  if(!valid)throw Error('SC132 canonical MOSFET RC timed source, probe or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'Sanal t=250 ms anında S1/13-14 butonuna bas ve C1/1–2 gerilimini V1 sanal problarıyla gözle: Q1/G ideal 4 V eşik üstünde ve H1 ON olur. Aynı now tekrarında C1 yapay şarj edilmemelidir.',
   'S1 yalnız 250 ms basılıysa gate kısa şarj olur ve erken kapanabilir; 1000 ms basışta daha yüksek C1 sonrası, t=1250 ms bırakıldığında H1 ON kalıp t=3250 ms OFF olabilir. RD 20 kΩ × C1 100 µF = 2 s yalnız zaman sabitidir, kesin OFF garantisi değildir.',
   'RD/2 → G1/M dönüşünü koparırsan C1 boşalamayıp sanal H1 ON kalabilir; Q1/G veya H1/X2 → Q1/D kablosunu koparırsan yük OFF olur. Bu kopma deneyleri fiziksel güvenlik işlevi değildir.',
   'V1 kırmızı ya da siyah sanal prob temassız/yanlış hedefteyse OL ve temas uyarısı gerekir; sahte 0,00 V ölçümünü reddet. Bu eşik gerilimleri üretici JFET/IRF540N modeline, sıcaklık toleransına veya Windows/Edge kabulüne aktarılmaz.'];
  l.practiceGuide={...l.practiceGuide,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step)+' ('+step.role+'). '+step.why),
    'S1 250 ms ve 1000 ms basışları karşılaştır; aynı gerçek zaman damgasında C1 gerilimini iki kez ileri taşıma.',
    'Bırakma sonrası RD 20 kΩ boşalmasını 250 ms aralıklarla gözle; RC zaman sabiti ile Q1 OFF eşiğini karıştırma.',
    'Gate, RD dönüşü ve H1 drain kablolarını tek tek kopar; çalışan yükü fiziksel güvenlik kabulü sayma.',
    'V1 prob temasını kaldır ve OL/uyarıyı doğrula; kaydedip yeniden açılmış sanal devreyi yeniden başlat.'],
   observations:['12 V kaynak ve 4 V ideal MOSFET eşiği yalnız sanal öğretim modelidir.',
    'Kısa/uzun basış ve RD kesintisinde Q1/H1 durumlarını ölç; fiziksel garanti veya Windows PASS verme.']};
  l.quiz={question:'S1 bırakıldıktan sonra FET Q1 ve H1 neden hemen OFF olmayabilir?',
   options:['C1 100 µF üzerindeki gate gerilimi RD 20 kΩ üzerinden boşalırken ideal 4 V eşiğinin bir süre üstünde kalabilir; 2 s RC sabiti kesin OFF süresi değildir.',
    'Röle bobini Q1 drain ucuna bağlanmıştır; NO ve NC aynı anda kapanır.',
    'C1 her zaman tam 2 saniyede 0 V olur ve fiziksel JFET üretici güvenliği garantilenir.'],
   answer:0,why:'S1 açıkken C1, RD 20 kΩ üzerinden deşarj olur. Q1/G sanal eşik altına inince H1 OFF olur; kısa ve uzun S1 basışları farklı başlangıç gerilimi oluşturur.'};
  l.pedagogyReview={...review,version:'20261130-sc132-fet-rc-off-delay1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerThresholdsAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC132_DISCRETE_VIRTUAL_RC_AND_FET_NOT_MANUFACTURER_OR_WINDOWS_ACCEPTANCE'};
 }
 // SC133: strict authored 12-part functional IRF540N source, not the older
 // same-ID unwired conceptual MOSFET outline. Neither virtual 4 V switching
 // nor a passing gate/load observation certifies a real transistor's health.
 if(i===11&&((l.kind==='wiring'&&l.project?.components?.length>=9)||
    l.project?.components?.some(c=>c.id==='g1'||c.id==='sw')||
    review.titleTopologyStatus==='VIRTUAL_IRF540N_GDS_FUNCTIONAL_SCREEN_ALIGNED'||
    l.project?.projectId==='tutorial-session-source-'+id)){
  const p=l.project,parts=[
   ['g1','arduino-bench-supply','G1'],['sw','push-no','S1'],
   ['rg','resistor','RG'],['rp','resistor','RP'],
   ['q1','irf540n-mosfet','Q1'],['h1','standard-light','H1'],
   ['vg','unit-ut33d-plus','VG'],['vl','unit-ut33d-plus','VL'],
   ['vg-red','test-probe-red','PRG'],['vg-black','test-probe-black','PBG'],
   ['vl-red','test-probe-red','PRL'],['vl-black','test-probe-black','PBL']
  ],routes=[
   ['g1/P>sw/13','DC+','#8b5a2b'],['sw/14>rg/1','CONTROL','#808080'],
   ['rg/2>q1/G','SIGNAL','#43a047'],['rp/1>q1/G','SIGNAL','#43a047'],
   ['rp/2>g1/M','0V','#111827'],['q1/S>g1/M','0V','#111827'],
   ['g1/P>h1/X1','DC+','#8b5a2b'],['h1/X2>q1/D','CONTROL','#808080'],
   ['vg/V>vg-red/PLUG','MEASURE','#e53935'],
   ['vg/COM>vg-black/PLUG','MEASURE','#111827'],
   ['vl/V>vl-red/PLUG','MEASURE','#e53935'],
   ['vl/COM>vl-black/PLUG','MEASURE','#111827']
  ],values=[['g1','dcVoltage',12],['rg','resistance',1000],
   ['rp','resistance',100000],['h1','resistance',120],
   ['vg','meterPosition',3],['vl','meterPosition',3]],
  originalSteps=[
   'Sanal 12 V kaynak, IRF540N G/D/S, RG 1 kΩ, RP 100 kΩ ve H1 test lambasını tanı.',
   'S1/13–14 üzerinden RG/1-2 ve Q1/G kontrol yolunu; Q1/S 0 V referansını incele.',
   'H1/X1–X2 ve Q1/D–S yük yolunun gate hattından ayrı olduğunu doğrula.',
   'VG kırmızı VΩmA ve siyah COM sanal problarının Q1/G ve Q1/S uçlarında olduğunu kontrol et.',
   'VL kırmızı/siyah UT33D+ problarını H1/X1-X2 terminal uçlarında doğrula.',
   'Sanal S1 OFF iken iki multimetre yaklaşık 0 V ve H1 OFF okumalı.',
   'Sanal S1 ON yap: VG≈11,88 V, VL≈12 V ve H1 ON sonucunu özgün solver ölçümünden oku.',
   'Sanal S1 OFF yap: gate pull-down VL≈0 V ve H1 OFF durumuna dönmeli.',
   'Gate kopuk veya drain-source baypas simülasyonu olasılıklarını ayırt et; gerçek MOSFET sağlam ilan etme.'
  ],oldQuiz={
   question:'“MOSFET sağlamlık kontrolü” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'
  },safety='Yalnız düşük gerilimli sanal MOSFET işlev taraması; bu sonuç fiziksel devrenin güvenli olduğunu veya gerçek IRF540N ürününün sağlam olduğunu kanıtlamaz.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matchRoute=(w,j)=>pair(w)===routes[j][0]&&w.role===routes[j][1]&&w.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  meta=review.mosfetHealthVirtual,
  valid=!!(l.kind==='wiring'&&l.title==='MOSFET sağlamlık kontrolü'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===12&&p.wires?.length===12&&
   p.junctions?.length===0&&l.steps?.length===12&&l.materials?.length===12&&
   l.beginnerSteps?.length===9&&p.colorRoles?.['#8b5a2b']==='DC+'&&
   p.colorRoles?.['#808080']==='CONTROL'&&p.colorRoles?.['#111827']==='0V'&&
   p.colorRoles?.['#43a047']==='SIGNAL'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&
     c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   values.every(([name,key,value])=>p.components.find(c=>c.id===name)?.[key]===value)&&
   p.components[0].sourceEnabled!==false&&p.components[1].state===false&&
   p.components[4].mq07MosfetHealth===true&&
   p.components[4].physicalAcceptance===false&&
   p.components[8].probeTarget?.c==='q1'&&p.components[8].probeTarget?.p==='G'&&
   p.components[9].probeTarget?.c==='q1'&&p.components[9].probeTarget?.p==='S'&&
   p.components[10].probeTarget?.c==='h1'&&p.components[10].probeTarget?.p==='X1'&&
   p.components[11].probeTarget?.c==='h1'&&p.components[11].probeTarget?.p==='X2'&&
   p.wires.every(matchRoute)&&l.steps.every((step,j)=>matchRoute(step,j)&&
     step.hint===p.wires[j].tutorialHint&&step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
     typeof m.why==='string'&&m.why.length>15)&&
   l.beginnerSteps.every((step,j)=>step===originalSteps[j])&&
   l.quiz?.question===oldQuiz.question&&l.quiz?.answer===0&&
   l.quiz?.why===oldQuiz.why&&l.quiz.options?.length===3&&
   l.quiz.options.every((option,j)=>option===oldQuiz.options[j])&&
   l.safety===safety&&l.learningGoal?.includes('IRF540N G, D, S')&&
   l.summary?.includes('VG≈0 V, VL≈0 V')&&
   l.explanation?.includes('kırmızı sanal prob Q1/G')&&
   l.explanation?.includes('ideal 4 V gate eşiği')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='VIRTUAL_IRF540N_GDS_FUNCTIONAL_SCREEN_ALIGNED'&&
   review.titleTopologyIssue===null&&review.previousReason==='NO_WIRED_CIRCUIT'&&
   review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   review.independentPedagogicalAcceptance===false&&
   review.manufacturerCalibrationVerified===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.manufacturerHealthAccepted)&&
   unaccepted(review.manufacturerThresholdsAccepted)&&
   meta?.supplyV===12&&meta.device==='irf540n-mosfet'&&
   meta.pins?.join(',')==='G,D,S'&&meta.meterGate==='vg'&&meta.meterLoad==='vl'&&
   meta.operationalThresholdV===4&&meta.realManufacturerDiagnosis===false&&
   meta.bodyDiodeAndRdsMeasured===false);
  if(!valid)throw Error('SC133 canonical IRF540N 12-wire functional source, probes or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'S1 OFF→ON→OFF sırayla çalıştır: VG G–S ≈0→11,88→0 V ve VL H1 ≈0→12→0 V olmalı. Bu ölçüm iki ayrı UT33D+ sanal prob çiftiyle yapılır.',
   'RG/2 → Q1/G gate kablosunu aç; S1 ON komutu verilse bile VG ve VL ≈0 V, H1 OFF olur. Bu kablo hatası gerçek IRF540N bozukluğu kanıtı değildir.',
   'RP/2 → G1/M pull-down dönüşünü kes; ideal simülatörde OFF görülse de yüzer gate/kaçak/kapasitans modellenmediği için fiziksel güvenli OFF kanıtı değildir. S1 OFF iken Q1/D–S baypası H1 ON yaparsa arıza sinyalidir.',
   'VG veya VL sanal prob uçlarını ayır; OL ve temas uyarısı bekle, aynı gerçek uçtaki iki prob ise 0 V okur. Farklı Kaydet/yeniden aç/STOP ile sanal deneyi sıfırla; fiziksel sağlamlık PASS verme.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'S1 OFF→ON→OFF sırasında VG ve VL gerilimlerini ayrı ölç; hem gate hem yük yolu beklenen durumda olmalıdır.',
    'RG gate hattı, RP dönüşü ve D–S bypass kopma/kısa devre deneylerini ayrı yap; gerçek üretici güvenliği ilan etme.',
    'VG/VL sanal prob temassızlığında OL/uyarıyı doğrula; kaydet/yeniden aç ve STOP sonrası yalnız yeni sanal sonucu kabul et.'],
   observations:['VG≈0/11,88/0 V; VL≈0/12/0 V; H1 OFF/ON/OFF yalnız sanal eğitim gözlemidir.',
    'RG kopukluğu ile fiziksel MOSFET arızası aynı şey değildir; RP yüzer gate gerçeğini ideal model ölçmez.']};
  l.quiz={question:'S1 ON iken VG ve VL yaklaşık 0 V kalıyorsa IRF540N hakkında hangi sonuç doğrudur?',
   options:['Önce RG/2→Q1/G gate iletimini ve VG/VL sanal prob temasını denetle; kopuk kablo gerçek IRF540N bozukluğu veya sağlamlığı kanıtlamaz.',
    'RP kopuğunda ideal gate her zaman gerçek fiziksel güvenlikle OFF kalır.',
    'D–S bypass H1 ON yaparsa gerçek IRF540N üretici body-diode testi PASS olur.'],
   answer:0,why:'RG gate yolu koparsa S1 ON komutu Q1/G’ye ulaşmaz; VG ve VL ≈0 V olur. RP pull-down yüzer gate fiziksel davranışı modellenmediği için sağlamlık teşhisi yapılamaz.'};
  l.pedagogyReview={...review,version:'20261130-sc133-irf540n-virtual-functional1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerHealthAccepted:false,manufacturerThresholdsAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC133_VIRTUAL_IRF540N_FUNCTION_NOT_PHYSICAL_HEALTH_OR_WINDOWS_ACCEPTANCE'};
 }
 // SC134: the authored 9-device PWM motor laboratory is distinct from the
 // older same-ID Arduino/BJT conceptual outline (6 devices, 9 routes).
 // A stable Native result is not sufficient proof of correct wiring or RPM.
 if(i===12&&((l.kind==='wiring'&&l.project?.components?.length>=8)||
    l.project?.components?.some(c=>c.id==='pwm1'||c.id==='g1')||
    review.titleTopologyStatus==='VIRTUAL_PWM_MOSFET_MOTOR_NATIVE_SWITCHING'||
    l.project?.projectId==='tutorial-session-source-'+id)){
  const p=l.project,parts=[
   ['g1','arduino-bench-supply','G1'],['pwm1','virtual-pwm-generator-v1','PWM1'],
   ['rg','resistor','RG'],['rp','resistor','RP'],['q1','irf540n-mosfet','Q1'],
   ['m1','motor-dc','M1'],['vg','unit-ut33d-plus','VG'],
   ['vgr','test-probe-red','PR'],['vgb','test-probe-black','PB']
  ],routes=[
   ['g1/P>pwm1/V+','DC+','#b57b40'],['pwm1/GND>g1/M','0V','#111827'],
   ['pwm1/OUT>rg/1','SIGNAL','#8b5cf6'],['rg/2>q1/G','SIGNAL','#8b5cf6'],
   ['rp/1>q1/G','SIGNAL','#8b5cf6'],['rp/2>g1/M','0V','#111827'],
   ['q1/S>g1/M','0V','#111827'],['g1/P>m1/+','DC+','#b57b40'],
   ['m1/−>q1/D','CONTROL','#808080'],
   ['vg/V>vgr/PLUG','MEASURE','#e53935'],
   ['vg/COM>vgb/PLUG','MEASURE','#111827']
  ],values=[['g1','dcVoltage',12],['pwm1','frequencyHz',1000],
   ['pwm1','dutyPercent',50],['rg','resistance',1000],
   ['rp','resistance',100000],['vg','meterPosition',3]],
  initialSteps=[
   'Önce devrenin amacı: MOSFET ile DC motor hızının neden PWM ile değiştiğini öğrenmek.',
   'Ekranda kablolu bir laboratuvar ağı olmadığını tespit et; referans materyalini canlı devre sanma.',
   'Duty cycle arttığında beklenen eğilimi açıkla; motor/PWM simülasyonu yoksa sonucu sayısallaştırma.',
   'Bu dersin kablolu simülasyon ve gerçek ölçüm sonucu henüz kabul edilmemiştir.'
  ],oldQuiz={
   question:'“MOSFET ile DC motor hız kontrolü” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'
  },safety='Yalnız sanal düşük gerilimli anahtarlama ve öğretici veri; gerçek bir motor sürücüsü veya fiziksel kablolama talimatı değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  cfg=review.mq05PwmVirtual,
  valid=!!(l.kind==='wiring'&&l.title==='MOSFET ile DC motor hız kontrolü'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===9&&p.wires?.length===11&&
   p.junctions?.length===0&&l.steps?.length===11&&l.materials?.length===9&&
   l.beginnerSteps?.length===4&&p.colorRoles?.['#b57b40']==='DC+'&&
   p.colorRoles?.['#8b5cf6']==='SIGNAL'&&p.colorRoles?.['#111827']==='0V'&&
   p.colorRoles?.['#808080']==='CONTROL'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   values.every(([name,key,value])=>p.components.find(c=>c.id===name)?.[key]===value)&&
   p.components[0].sourceEnabled!==false&&p.components[4].mq07MosfetHealth===true&&
   p.components[4].physicalAcceptance!==true&&
   p.components[7].probeTarget?.c==='q1'&&p.components[7].probeTarget?.p==='G'&&
   p.components[8].probeTarget?.c==='q1'&&p.components[8].probeTarget?.p==='S'&&
   p.wires.every(matches)&&l.steps.every((step,j)=>matches(step,j)&&
     step.hint===p.wires[j].tutorialHint&&step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
     typeof m.why==='string'&&m.why.length>15)&&
   l.beginnerSteps.every((s,j)=>s===initialSteps[j])&&
   l.quiz?.question===oldQuiz.question&&l.quiz?.answer===0&&
   l.quiz?.why===oldQuiz.why&&l.quiz.options?.length===3&&
   l.quiz.options.every((s,j)=>s===oldQuiz.options[j])&&
   l.safety===safety&&l.summary?.includes('%0 / %50 / %100')&&
   l.explanation?.includes('T=1/1000 Hz=1 ms')&&
   l.explanation?.includes('motor uçlarında ölçülmüş DC gerilim ya da hız değildir')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='VIRTUAL_PWM_MOSFET_MOTOR_NATIVE_SWITCHING'&&
   review.titleTopologyIssue===null&&review.previousReason==='NO_WIRED_CIRCUIT'&&
   review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   review.independentPedagogicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.motorSpeedAccepted)&&
   cfg?.supplyV===12&&cfg.frequencyHz===1000&&cfg.validDuty?.join(',')==='0,50,100'&&
   cfg.realRpmModel===false&&cfg.motorSpeedVerified===false&&cfg.physicalAcceptance===false);
  if(!valid)throw Error('SC134 canonical 9-device 11-wire PWM motor source, probes or acceptance changed; review required');
  l.beginnerSteps=[
   'G1 sanal 12 V, PWM1 1000 Hz, RG 1 kΩ, RP 100 kΩ, Q1 IRF540N G/D/S, M1 ve VG iki sanal probu ile tanış.',
   'G1/P → PWM1/V+ ve PWM1/GND → G1/M: PWM1 beslemesi ve 0 V ortak referansını denetle.',
   'PWM1/OUT → RG/1 → RG/2 → Q1/G kontrol yolunu ve Q1/S → G1/M dönüşünü çiz; sinyal ve motor akımı ayrı yollardır.',
   'RP/1 → Q1/G ve RP/2 → G1/M gate pull-down bağlantısını doğrula; açık RP gerçek güvenli OFF kanıtlamaz.',
   'G1/P → M1/+ ve M1/− → Q1/D anahtarlanan yük yolunu incele; Q1/D motorun 12 V doğrudan beslemesi değildir.',
   'VG/V → vgr/PLUG (Q1/G) ve VG/COM → vgb/PLUG (Q1/S) ölçüm yolunu kontrol et.',
   'PWM1 1000 Hz için periyot T=1 ms; %50 duty komutunda teorik 0,5 ms ON ve 0,5 ms OFF fazı vardır.',
   'PWM1 %0 duty seç; 0 / 0,25 / 0,75 ms örneklerinde Q1 ve M1 OFF, VG G–S yaklaşık 0 V bekle.',
   'PWM1 %50 duty seç; 0 ms ve 0,25 ms ON, 0,75 ms OFF fazlarını ayrı gözle; hız ve DC motor gerilimi ölçülmüş değildir.',
   'PWM1 %100 duty seç; üç fazda Q1/M1 ON ve VG yüksek (~11,88 V) olur; sonra %0 ile OFF durumuna dön.',
   'RG→Q1/G ve M1→Q1/D kopukluğunda motor OFF; RP dönüşü yüzerken fiziksel OFF güvenilir değildir. D–S bypass risktir.',
   'VG kırmızı/siyah sanal prob temassızsa OL ve uyarı bekle; aynı gerçek düğümde iki temas gerçek 0 V olabilir.',
   'Farklı Kaydet (Save As)/parse ve STOP ile başlangıcı yenile; %50 duty, %50 RPM veya ölçülmüş 6 V motor gerilimi değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
     ' ('+step.role+'). '+step.why),
    '%0 / %50 / %100 duty ile 0 / 0,25 / 0,75 ms fazlarını ve VG G–S anlık değerini karşılaştır.',
    'RG gate, RP pull-down ve M1 güç hattı kopukluklarını ayrı sınayarak güvenli OFF hakkında fiziksel hüküm verme.',
    'VG sanal probun OL/0 V farkını, Farklı Kaydet/parse ve STOP sonrası sıfırlanmış durumu doğrula.'],
   observations:['%0 duty tüm fazlarda Q1/M1 OFF; %50 duty 0 ve 0,25 ms ON, 0,75 ms OFF; %100 sürekli ON komutudur.',
    'VG sanal G–S yüksek faz ≈11,88 V, düşük faz 0 V; açık prob OL/uyarı gösterir.',
    'M1 hız eğilimi gerçek RPM değildir; 12 V × %50=6 V yalnız ideal komut ortalaması, ölçülmüş motor gerilimi değildir.',
    'Kopuk RG/M1 ve D–S bypass koşulları simülasyon olgularıdır; termal, geri EMK veya fiziksel kabul yoktur.']};
  l.quiz={question:'1000 Hz PWM1, %50 duty ile IRF540N üzerinden sürülen M1 için hangi yorum doğrudur?',
   options:['1 ms periyotta ideal komut 0,5 ms ON/0,5 ms OFF olur; VG G–S ve güç yolu ayrı izlenir, %50 RPM kanıtlanmaz.',
    '12 V × %50, motor terminallerinde ölçülmüş tam 6 V DC ve kesin %50 RPM demektir.',
    'RP gate pull-down kopunca gerçek MOSFET her koşulda güvenli OFF olur.'],
   answer:0,why:'PWM duty yalnız gate kontrolünün 1 ms içindeki ON süresini anlatır; M1 motorun fiziksel hızı, termal davranışı ve yük gerilimi ölçülmedi.'};
  l.pedagogyReview={...review,version:'20261130-sc134-pwm-motor-source1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   motorSpeedAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC134_PWM_MOTOR_VIRTUAL_DUTY_NOT_RPM_OR_PHYSICAL_WINDOWS_ACCEPTANCE'};
 }
 // SC135 authored DC PWM / FGA25N120ANTD IGBT is six wired parts.
 // Do NOT catch its same-ID older three-part AC-wall-switch quiz outline:
 // that outline also contains a component named g1, but has no pwm1.
 if(i===13&&((l.kind==='wiring'&&l.project?.components?.length>=6)||
    l.project?.components?.some(c=>c.id==='pwm1')||
    l.project?.projectId==='tutorial-session-source-'+id||
    review.titleTopologyStatus==='REVIEW_DC_PWM_IGBT_DIMMER_NOT_AC_PHASE')){
  const p=l.project,parts=[
   ['g1','arduino-bench-supply','G1'],['pwm1','virtual-pwm-generator-v1','PWM1'],
   ['rg','resistor','RG'],['rp','resistor','RP'],
   ['q1','fga25n120antd-igbt','Q1'],['h1','standard-light','H1']
  ],routes=[
   ['g1/P>pwm1/V+','DC+','#8b5a2b'],['pwm1/GND>g1/M','0V','#111827'],
   ['pwm1/OUT>rg/1','SIGNAL','#8b5cf6'],['rg/2>q1/G','SIGNAL','#8b5cf6'],
   ['rp/1>q1/G','SIGNAL','#8b5cf6'],['rp/2>g1/M','0V','#111827'],
   ['q1/E>g1/M','0V','#111827'],['g1/P>h1/X1','DC+','#8b5a2b'],
   ['h1/X2>q1/C','CONTROL','#808080']
  ],values=[['g1','dcVoltage',12],['pwm1','frequencyHz',1000],
   ['pwm1','dutyPercent',50],['rg','resistance',1000],
   ['rp','resistance',100000],['h1','resistance',120]],
  originalSteps=[
   'Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'
  ],oldQuiz={
   question:'“IGBT ile dimmer” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'
  },safety='Yalnız 12 V DC sanal PWM/IGBT yük deneyi. AC şebeke faz dimmeri ve gerçek sürücü tasarımı değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  cfg=review.igbtVirtual,
  valid=!!(l.kind==='wiring'&&l.title==='IGBT ile dimmer'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===6&&p.wires?.length===9&&
   p.junctions?.length===0&&l.steps?.length===9&&l.materials?.length===6&&
   p.colorRoles?.['#8b5a2b']==='DC+'&&
   p.colorRoles?.['#8b5cf6']==='SIGNAL'&&p.colorRoles?.['#111827']==='0V'&&
   p.colorRoles?.['#808080']==='CONTROL'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   values.every(([name,key,v])=>p.components.find(c=>c.id===name)?.[key]===v)&&
   p.components[0].sourceEnabled!==false&&p.components[4].mq07DcPwmDimmer===true&&
   unaccepted(p.components[4].physicalAcceptance)&&p.components[5].mq07DcPwmLamp===true&&
   p.wires.every(matches)&&l.steps.every((step,j)=>matches(step,j)&&
    step.hint===p.wires[j].tutorialHint&&step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&l.summary?.includes('AC faz dimmeri değildir')&&
   l.explanation?.includes('FGA25N120ANTD IGBT')&&
   l.explanation?.includes('ölçülmüş lümen')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='REVIEW_DC_PWM_IGBT_DIMMER_NOT_AC_PHASE'&&
   review.titleTopologyIssue===null&&review.previousReason==='NO_WIRED_CIRCUIT'&&
   review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   review.independentPedagogicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.realPhotometryAccepted)&&
   review.catalogProductId==='fga25n120antd-igbt'&&
   review.actualManufacturerModelRecorded===true&&
   cfg?.realAcDimmer===false&&cfg.manufacturerCalibrated===false&&
   cfg.normalizedBrightnessOnly===true);
  if(!valid)throw Error('SC135 canonical 6-part 9-wire IGBT DC PWM dimmer source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'G1 12 V sanal DC kaynağı, PWM1 1000 Hz, RG 1 kΩ, RP 100 kΩ, FGA25N120ANTD Q1 G/C/E ve H1 yükünü ayrı tanı.',
   'G1/P → PWM1/V+ beslemesini ve PWM1/GND → G1/M ortak 0 V referansını doğrula; PWM1 OUT enerji kaynağı değildir.',
   'PWM1/OUT → RG/1 → RG/2 → Q1/G gate kontrol yolunu incele; RG gate akımı geçiş yolundadır.',
   'RP/1 → Q1/G, RP/2 → G1/M gate-emitter referansını ve Q1/E → G1/M dönüşünü ayırt et.',
   'G1/P → H1/X1 ve H1/X2 → Q1/C ayrı yük güç koludur; collector hattı gate SIGNAL değildir.',
   'PWM1 1000 Hz için 1 ms periyot vardır; %0/%25/%50/%75/%100 duty, sadece sanal ON süresi oranıdır.',
   '%50 duty ile 0 ms ve 0,25 ms Q1/H1 ON, 0,75 ms OFF fazını ayrı çöz; %75 için tam 0,75 ms sınırda OFF olabilir.',
   'RG gate, PWM1 OUT, Q1/C veya Q1/E koparsa H1 enerjilenmez; RP dönüşü açıkken güvenli fiziksel OFF garantisi verme.',
   'Q1/C–E bypass yapıldığında duty %0 olsa bile H1 ON olabilir: normalize %0 parlaklık güvenli bağlantı kabulü değildir.',
   'Farklı Kaydet/parse ve STOP ile yeniden başlat; normalize ON-zamanı gerçek lümen, FGA25N120ANTD termik veya AC faz dimmeri değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    '%0/%25/%50/%75/%100 PWM duty için 0 / 0,25 / 0,75 ms Native IGBT ve H1 fazlarını karşılaştır.',
    'RG, RP, PWM OUT, Q1/C, Q1/E kopuklukları ve C–E bypass kısa yolunu ayrı deneyerek güvenli kabul yapma.',
    'Farklı Kaydet/parse ve STOP sonrası sanal durumu sıfırla; gerçek lümen ve AC faz kabulü ilan etme.'],
   observations:['1 kHz PWM için 1 ms periyot; %0/%25/%50/%75/%100 eğitsel normalize H1 ON-zamanıdır.',
    'Sanal G–E yüksek faz ≈11,88 V, düşük faz 0 V; projede gerçek voltmetre veya fotometre bulunmaz.',
    'IGBT C/E yük yolu gate sinyal kolu değildir; yüzer RP fiziksel güvenli OFF kanıtlamaz.',
    'C–E bypass H1 enerjisini duty %0 komutundan bağımsız tutabilir; gerçek AC/termal güvenlik ölçülmedi.']};
  l.quiz={question:'1000 Hz DC PWM ile FGA25N120ANTD IGBT G/C/E ve H1 yükü için hangi ifade doğrudur?',
   options:['%50 duty 1 ms periyotta 0,5 ms ideal ON komutudur; gate ve collector/emitter yük yolu ayrıdır, gerçek lümen ölçülmez.',
    '%50 duty gerçek AC şebeke faz açısını ve ölçülmüş %50 lümeni garanti eder.',
    'RP kopuk veya C–E bypass varken %0 duty gerçek elektriksel güvenli OFF demektir.'],
   answer:0,why:'PWM duty, IGBT gate kontrolünün 1 ms periyotta ON süresi oranıdır; collector-emitter üzerinden H1 güç yolu ayrı incelenir. Normalize parlaklık gerçek lümen veya AC faz ölçümü değildir.'};
  l.pedagogyReview={...review,version:'20261130-sc135-igbt-dc-pwm1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   realPhotometryAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC135_LOW_VOLTAGE_DC_PWM_NOT_AC_PHASE_PHOTOMETRY_OR_PHYSICAL_IGBT_ACCEPTANCE'};
 }
 // SC136 real 12 V DC TYN612RG SCR is a five-part, six-wire authored lesson.
 // Its same-ID legacy three-part supply/wall-switch/light quiz is not a circuit.
 if(i===14&&((l.kind==='wiring'&&l.project?.components?.length>=5)||
    l.project?.components?.some(c=>c.id==='q1'&&c.mq07ScrHoldLesson===true)||
    l.project?.projectId==='tutorial-session-source-'+id||
    review.catalogProductId==='tyn612rg-scr'||
    review.titleTopologyStatus==='VIRTUAL_DC_SCR_GATE_SOURCE_ALIGNED')){
  const p=l.project,parts=[['g1','arduino-bench-supply','G1'],
   ['sw','push-no','S1'],['rg','resistor','RG'],
   ['q1','tyn612rg-scr','Q1'],['h1','standard-light','H1']],
  routes=[['g1/P>sw/13','DC+','#8b5a2b'],
   ['sw/14>rg/1','SIGNAL','#8b5cf6'],
   ['rg/2>q1/G','SIGNAL','#8b5cf6'],
   ['g1/P>h1/X1','DC+','#8b5a2b'],
   ['h1/X2>q1/A','CONTROL','#808080'],
   ['q1/K>g1/M','0V','#111827']],
  originalSteps=[
   'Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'
  ],oldQuiz={
   question:'“Tristörün DC’de tetiklenmesi” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'
  },safety='Yalnız sanal 12 V SCR tutma akımı ve gate tetikleme modeli; gerçek ürün ölçümleri ve ısıl/fiziksel kabul yoktur.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  cfg=review.scrVirtual,
  valid=!!(l.title==='Tristörün DC’de tetiklenmesi'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===5&&p.wires?.length===6&&
   p.junctions?.length===0&&l.steps?.length===6&&l.materials?.length===5&&
   p.colorRoles?.['#8b5a2b']==='DC+'&&
   p.colorRoles?.['#8b5cf6']==='SIGNAL'&&p.colorRoles?.['#111827']==='0V'&&
   p.colorRoles?.['#808080']==='CONTROL'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].dcVoltage===12&&p.components[0].sourceEnabled!==false&&
   p.components[1].state===false&&p.components[2].resistance===1000&&
   p.components[3].mq07ScrHoldLesson===true&&unaccepted(p.components[3].physicalAcceptance)&&
   p.components[4].resistance===120&&p.wires.every(matches)&&
   l.steps.every((step,j)=>matches(step,j)&&step.hint===p.wires[j].tutorialHint&&
    step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&l.summary?.includes('DC SCR tetikleme/tutma')&&
   l.explanation?.includes('TYN612RG')&&l.explanation?.includes('12 V/120 Ω')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='VIRTUAL_DC_SCR_GATE_SOURCE_ALIGNED'&&
   review.titleTopologyIssue===null&&review.previousReason==='NO_WIRED_CIRCUIT'&&
   review.catalogProductId==='tyn612rg-scr'&&
   review.manufacturerPinMap==='front view 1=K,2=A,3=G'&&
   review.manufacturerGeometryAccepted===false&&review.dynamicLatchingAccepted===false&&
   review.physicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   review.windowsVisualAcceptance===false&&review.independentPedagogicalAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   cfg?.nativeHoldingCurrentThreshold===true&&cfg.manufacturerCalibrated===false&&
   l.practiceGuide?.physicalTestAccepted===false&&
   l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC136 canonical 5-part 6-wire SCR DC trigger source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'G1 sanal 12 V, S1 NO 13/14, RG 1 kΩ, TYN612RG Q1 G/A/K ve H1 120 Ω yükünü adlarıyla tanı.',
   'G1/P → S1/13 pozitif 12 V girişini; S1/14 → RG/1 → RG/2 → Q1/G gate SIGNAL yolunu kur.',
   'G1/P → H1/X1 pozitif yük beslemesini ve H1/X2 → Q1/A anot yük dönüşünü izle.',
   'Q1/K → G1/M katot 0 V dönüşünü tamamla; Q1/G tetiklemesi A–K güç akımının kendisi değildir.',
   'İlk S1 OFF iken H1 OFF gözle; kısa S1 basışında gate gerilimi ve H1 ON değerini Native çöz.',
   'S1 bırak: gate 0 V olur, ancak A–K akımı sanal tutma eşiğinin üstündeyse H1 ON kalır.',
   'Önce RG/2 → Q1/G koparsa H1 OFF; tutma başladıktan sonra gate kopsa bile H1 ON kalabilir.',
   'H1/X2 → Q1/A veya Q1/K → G1/M akım yolu kesilince tutma düşer; yeniden bağla, yeni S1 tetiklemesi olmadan H1 OFF kalır.',
   'S1 gate butonu STOP değildir; yeniden kısa basışla tetikle, doğru güç yolu ve STOP/clear sıfırlamasını ayır.',
   'Sanal I≈12/120=0,1 A ideal yük örneğidir; TYN612RG üretici tutma eşiği, termik veya fiziksel güvenlik ölçümü değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'S1 OFF → kısa basış → S1 bırakma: ilk OFF, gate darbesi sırasında ON ve sanal A–K tutma ile ON gözle.',
    'Önce gate RG kopukluğu; sonra tutma sonrası gate kopması. Gate OFF, anot STOP değildir.',
    'H1/X2→Q1/A veya Q1/K→G1/M kopar: H1 OFF; yeniden bağla ve yeni gate darbesi gerektiğini doğrula.',
    'Farklı Kaydet/parse ve STOP/clear dene; sanal latch gerçek SCR ürün, fiziksel veya Windows kabulü değildir.'],
   observations:['S1 kapalıyken H1 OFF; kısa S1 gate darbesinde H1 ON, bırakıldığında sanal tutma varsa H1 ON.',
    'Sanal gate gerilimi basışta ideal ≈12 V, bırakınca 0 V; gerçek TYN612RG G–K ölçümü değildir.',
    'Anot/katot yük dönüşü kopunca tutma sıfırlanır; yeniden bağlanma tek başına tetikleme değildir.',
    'Sanal 30 mA model tutma eşiği veya teorik 0,1 A gerçek üretici kalibrasyonu, emniyet ve ısı testi değildir.']};
  l.quiz={question:'TYN612RG SCR DC devresinde S1 kısa gate basışı ve bırakılması sonrası H1 neden yanık kalabilir?',
   options:['Sanal A–K yük akımı tutma eşiğini karşılıyorsa S1 bırakılıp gate 0 V olsa da SCR tutulabilir; anot/katot akımı kesilince yeni gate gerekir.',
    'S1 bırakıldığında gate açık olduğundan SCR güç yolunu mutlaka keser.',
    '12 V/120 Ω hesabı her gerçek TYN612RG için kesin üretici tutma eşiği ve termik güvenlik garantisidir.'],
   answer:0,why:'S1 yalnız gate tetikleme komutudur. SCR sanal anot–katot akımı yeterliyken tutunabilir; yük akımı kesilince tutma biter ve yeniden gate darbesi gerekir. 0,1 A teorik değerdir.'};
  l.pedagogyReview={...review,version:'20261130-sc136-scr-dc-latch1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   dynamicLatchingAccepted:false,manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC136_SCR_VIRTUAL_LATCH_NOT_MANUFACTURER_THERMAL_OR_WINDOWS_ACCEPTANCE'};
 }
 // SC137 is a separate six-part DC SCR STOP source: SG NO gate plus SP NC
 // 21/22 anode interrupt. The old three-part same-ID concept stays untouched.
 if(i===15&&((l.kind==='wiring'&&l.project?.components?.length>=6)||
    l.project?.projectId==='tutorial-session-source-'+id||
    l.project?.components?.some(c=>c.id==='sp'&&c.typeId==='push-nc')||
    review.catalogProductId==='tyn612rg-scr'||
    review.titleTopologyStatus==='DC_SCR_LATCH_ANODE_STOP_RETRIGGER_REQUIRED')){
  const p=l.project,parts=[['g1','arduino-bench-supply','G1'],
   ['sg','push-no','SG'],['rg','resistor','RG'],['sp','push-nc','SP'],
   ['q1','tyn612rg-scr','Q1'],['h1','standard-light','H1']],
  routes=[['g1/P>sg/13','DC+','#8b5a2b'],
   ['sg/14>rg/1','SIGNAL','#8b5cf6'],
   ['rg/2>q1/G','SIGNAL','#8b5cf6'],
   ['g1/P>sp/21','DC+','#8b5a2b'],
   ['sp/22>h1/X1','CONTROL','#808080'],
   ['h1/X2>q1/A','CONTROL','#808080'],
   ['q1/K>g1/M','0V','#111827']],
  originalSteps=[
   'Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'
  ],oldQuiz={
   question:'“Tristörün durdurulması” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'
  },safety='Yalnız düşük gerilimli sanal SCR tetikleme/tutma deneyi. Gerçek üretici akım, sıcaklık ve fiziksel devre kabulü değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  cfg=review.scrStopVirtual,
  valid=!!(l.title==='Tristörün durdurulması'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===6&&p.wires?.length===7&&
   p.junctions?.length===0&&l.steps?.length===7&&l.materials?.length===6&&
   p.colorRoles?.['#8b5a2b']==='DC+'&&
   p.colorRoles?.['#8b5cf6']==='SIGNAL'&&p.colorRoles?.['#111827']==='0V'&&
   p.colorRoles?.['#808080']==='CONTROL'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].dcVoltage===12&&p.components[0].sourceEnabled!==false&&
   p.components[1].state===false&&p.components[2].resistance===1000&&
   p.components[3].state===false&&p.components[4].mq07ScrHoldLesson===true&&
   unaccepted(p.components[4].physicalAcceptance)&&p.components[5].resistance===120&&
   p.wires.every(matches)&&l.steps.every((step,j)=>matches(step,j)&&
    step.hint===p.wires[j].tutorialHint&&step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&l.summary?.includes('SCR DC durdurma')&&
   l.explanation?.includes('TYN612RG')&&l.explanation?.includes('SP/21–22')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='DC_SCR_LATCH_ANODE_STOP_RETRIGGER_REQUIRED'&&
   review.titleTopologyIssue===null&&review.previousReason==='NO_WIRED_CIRCUIT'&&
   review.catalogProductId==='tyn612rg-scr'&&
   review.manufacturerPinMap==='front view 1=K,2=A,3=G'&&
   review.manufacturerGeometryAccepted===false&&review.dynamicLatchingAccepted===false&&
   review.physicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   review.windowsVisualAcceptance===false&&review.independentPedagogicalAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   cfg?.nativeHoldingCurrentThreshold===true&&cfg.anodeInterruption===true&&
   cfg.retriggerAfterStop===true&&l.practiceGuide?.physicalTestAccepted===false&&
   l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC137 canonical 6-part 7-wire SCR NC STOP source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'G1 sanal 12 V, SG NO 13/14, RG 1 kΩ, SP NC 21/22, Q1 SCR G/A/K ve H1 120 Ω öğelerini bul.',
   'G1/P → SG/13 → SG/14 → RG/1 → RG/2 → Q1/G gate SIGNAL yolunu kontrol et.',
   'G1/P → SP/21 → SP/22 → H1/X1 güç beslemesini; H1/X2 → Q1/A anot hattını izle.',
   'Q1/K → G1/M 0 V katot dönüşü olmadan SCR yük akımı tamamlanmaz.',
   'SG OFF ve SP NC kapalı başlangıçta H1 OFF olmalı; SG kısa basınca Q1/G tetikleme ve H1 ON gözle.',
   'SG bırak; sanal tutma eşiği karşılanıyorsa gate düşse de H1 ON kalır: gate bırakmak STOP değildir.',
   'SP STOP basarak NC 21/22 anot akımını aç; Q1/A tutması ve H1 kapanır.',
   'SG bırakılmışken SP STOP bırak: H1 yeniden kendiliğinden yanmaz; yeni SG basışı gereklidir.',
   'SG hâlâ basılıyken SP STOP bırakılırsa yeniden tetikleme olabilir; fiziksel emniyet garantisi yoktur.',
   'RG/Q1/G, SP/21/22, H1/Q1/A ve Q1/K hatlarını kopar; aynı-now ve farklı kaydet/yeniden açmayı dene.',
   'SG 13/14, SP 21/22 veya Q1/A–K bypass sanal arıza enjeksiyonlarının STOP güvenliğini bozduğunu gözle.',
   'Sanal 12/120=0,1 A ve 30 mA model eşiği gerçek TYN612RG tutma, ısıl veya fiziksel emniyet onayı değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'SG kısa bas/bırak, SP NC 21/22 STOP bas/bırak; SG OFF ise STOP sonrası yeniden START gerekir.',
    'STOP sırasında SG basılı tutulursa SP bırakma yeni gate tetiklemesi olabilir; bu durum OPEN/REVIEW.',
    'Gate, anot, katot ve H1 yük bağlantılarını ayrı ayrı kopar; SG/SP bypass ile kabulü bozan arızaları incele.',
    'Native STOP/clear, aynı-now, Farklı Kaydet/parse kontrol et; Windows ve gerçek TYN612RG kabulü değildir.'],
   observations:['SG kısa darbe ile ON ve SG bırakıldıktan sonra sanal tutma nedeniyle H1 ON.',
    'SP NC anot STOP basılınca H1 OFF; SG OFF ile SP release sonrası START olmadan OFF.',
    'SP release sırasında SG ON kalırsa yeniden tetikleme görülebilir.',
    '0,1 A ideal yük ve 30 mA sanal latch eşiği üretici veya fiziksel güvenlik kalibrasyonu değildir.']};
  l.quiz={question:'SCR tristörün durdurulması devresinde SG bırakılması ile SP NC 21/22 STOP arasındaki fark nedir?',
   options:['SG gate komutunu kaldırır fakat sanal SCR tutulabilir; SP anot akımını keserek tutmayı düşürür. SP bırakılırken SG basılıysa yeniden tetiklenebilir.',
    'SG bırakılması her zaman anot akımını hemen durdurur; SP NC yalnız gösterge görevi görür.',
    'SP STOP gerçek TYN612RG fiziksel emniyetini ve Windows/Edge kabulünü kesin olarak kanıtlar.'],
   answer:0,why:'SG gate tetikler; SP NC 21/22 anot akımını keserek sanal tutma durumunu temizler. SG basılı kalırsa SP bırakmada yeniden tetikleme riski vardır.'};
  l.pedagogyReview={...review,version:'20261130-sc137-scr-nc-stop1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   dynamicLatchingAccepted:false,manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC137_SCR_NC_ANODE_STOP_VIRTUAL_RETRIGGER_NOT_PHYSICAL_SAFETY_OR_WINDOWS_ACCEPTANCE'};
 }
 // SC138 real authored isolated AC SCR: preserve the same-ID old 3/3 quiz.
 // Its existing five real parts and seven terminal roles/colors are correct.
 if(i===16&&((l.kind==='wiring'&&l.project?.components?.length>=5)||
    l.project?.projectId==='tutorial-session-source-'+id||
    l.project?.components?.some(c=>c.id==='trg1')||
    review.catalogProductId==='tyn612rg-scr'||
    review.titleTopologyStatus==='REVIEW_ISOLATED_AC_SCR_WAVE')){
  const p=l.project,parts=[['ac1','virtual-isolated-ac-12v','AC1'],
   ['trg1','virtual-ac-scr-trigger-v1','TRG1'],['rg','resistor','RG'],
   ['q1','tyn612rg-scr','Q1'],['h1','standard-light','H1']],
  routes=[['ac1/AC>h1/X1','L1','#e53935'],
   ['h1/X2>q1/A','LOAD','#8b5cf6'],['q1/K>ac1/RET','N','#1e88e5'],
   ['ac1/AC>trg1/AC','L1','#e53935'],['ac1/RET>trg1/RET','N','#1e88e5'],
   ['trg1/OUT>rg/1','SIGNAL','#8b5cf6'],['rg/2>q1/G','SIGNAL','#8b5cf6']],
  reasons=[
   'AC1/AC sanal 12 V RMS fazını H1/X1 yük girişine taşır; gerçek şebeke bağlantısı değildir.',
   'H1/X2 yük dönüşü Q1/A anotuna gider; SCR iletiminde pozitif yarım periyot yük akımı oluşur.',
   'Q1/K katodu AC1/RET dönüşüne bağlanır; sıfır geçişinde sanal tutma akımı düşebilir.',
   'AC1/AC faz referansı TRG1/AC tetikleyicisini kaynakla eşzamanlar.',
   'AC1/RET dönüş referansı TRG1/RET faz algılamasını tamamlar.',
   'TRG1/OUT sanal 5 V gate darbesini RG/1 girişine iletir; yük güç akımı değildir.',
   'RG/2 akım sınırlama yolunu Q1/G gate girişine bağlar; anot-katot güç hattından ayrıdır.'
  ],originalSteps=[
   'Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'
  ],oldQuiz={
   question:'“Tristörün AC’de çalışması” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'
  },safety='Yalnız yazılımsal 12 V AC deneyidir. Şebeke ve fiziksel devre bağlantı talimatı değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  ac=review.acSc15Virtual,
  valid=!!(l.title==='Tristörün AC’de çalışması'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===5&&p.wires?.length===7&&
   p.junctions?.length===0&&l.steps?.length===7&&l.materials?.length===5&&
   p.colorRoles?.['#e53935']==='L1'&&
   p.colorRoles?.['#1e88e5']==='N'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].rmsVoltage===12&&p.components[0].frequencyHz===50&&
   p.components[0].sourceEnabled===true&&p.components[1].triggerAngleDeg===90&&
   p.components[1].pulseWidthDeg===25&&p.components[1].triggerEnabled===true&&
   p.components[2].resistance===1000&&p.components[4].resistance===120&&
   p.wires.every((w,j)=>matches(w,j)&&w.tutorialWhy===reasons[j])&&
   l.steps.every((step,j)=>matches(step,j)&&step.hint===p.wires[j].tutorialHint&&
    step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&l.summary?.includes('Yalıtılmış 12 V RMS/50 Hz')&&
   l.explanation?.includes('TYN612RG')&&l.explanation?.includes('0°–170°')&&
   l.learningGoal?.includes('sıfır geçişinde')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='REVIEW_ISOLATED_AC_SCR_WAVE'&&
   review.titleTopologyIssue===null&&
   review.physicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   review.independentPedagogicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   unaccepted(review.manufacturerGeometryAccepted)&&
   ac?.waveform===true&&ac.zeroCrossing===true&&ac.isolatedLowVoltage===true&&
   ac.manufacturerCalibrated===false&&l.practiceGuide?.virtualOnly===true&&
   l.practiceGuide?.canonicalGraphUnchanged===true&&l.practiceGuide?.fullyRich===false&&
   l.practiceGuide?.steps?.length===8&&l.practiceGuide?.physicalTestAccepted===false&&
   l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC138 canonical 5-part 7-wire isolated AC SCR source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'AC1 izole sanal 12 V RMS/50 Hz, TRG1 90°/25°, RG 1 kΩ, Q1 SCR G/A/K ve H1 120 Ω tanı.',
   'AC1/AC → H1/X1 faz L1 yolunu ve H1/X2 → Q1/A yük-anot hattını izle.',
   'Q1/K → AC1/RET güç dönüşü ile AC1/RET → TRG1/RET faz referansını ayır.',
   'AC1/AC → TRG1/AC referansı ve TRG1/OUT → RG/1 → RG/2 → Q1/G gate SIGNAL yolunu kur.',
   'TRG1 90° iken pozitif yarım periyot başında H1 OFF, 90° gate darbesinde ON, 120° gate 0 V iken SCR tutmasını gözle.',
   '180° sıfır geçişinde SCR tutma akımı düşer; H1 OFF ve yeni pozitif yarım periyotta yeni gate gerekir.',
   'Negatif yarım periyotta SCR anot ters yönünde yükü iletmez; bu basitleştirilmiş tek yönlü modeldir.',
   'TRG1 tetik açısını 45°, 90° ve 135° yap; hesaplanan sanal yük RMS sıralamasını karşılaştır.',
   '0° ve 170° uçlarını incele; sanal 30 mA eşik yüzünden 170° için hesaplanan yük RMS 0 olabilir.',
   'Gate/kaynak dönüşü, RG, Q1/A, Q1/K veya H1 bağlantısını kopar; şönt kabloyla sahte RMS kabul edilmez.',
   'Sanal STOP/clear, aynı-now ve Farklı Kaydet/parse çalıştır; eski kavramsal outline gerçek kablolu devre değildir.',
   'AC1 yazılımsal izoledir: 5 V gate, 1 V düşüm ve RMS değerleri gerçek TYN612RG, şebeke veya termal güvenlik ölçümü değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'TRG1 45°/90°/135° ve pozitif/negatif yarım periyotta hesaplanan RMS ile anlık H1 durumunu karşılaştır.',
    '180° sıfır geçişinde SCR tutması biter; gate ve güç şöntlerine yanlış VERIFIED verilmemelidir.',
    'Yedi bağlantıyı ayrı kopar; faz, dönüş, anot ve gate yollarını yeniden bağlayıp doğrula.',
    'STOP/clear, aynı-now, Farklı Kaydet/parse yalnız sanal kabul; şebeke, üretici ve Windows/Edge NOT_RUN.'],
   observations:['90° gate darbesinde yük anlık ON; 120° gate 0 V olsa da pozitif yarım dalga tutması sürebilir.',
    '180° sıfır geçişinde ve negatif yarım dalgada SCR kesimdedir.',
    '45° sanal hesaplanan RMS, 90° değerinden; 90° ise 135° değerinden yüksektir.',
    'Sanal 12 V RMS izole kaynak ve 30 mA ideal eşik gerçek TYN612RG fiziksel güvenlik veya şebeke uygulaması değildir.']};
  l.quiz={question:'İzole sanal AC devrede TYN612RG SCR için TRG1 tetik açısı ve sıfır geçişi yük RMS gerilimini nasıl etkiler?',
   options:['Pozitif yarım periyotta daha geç gate tetiklemesi iletim süresini ve hesaplanan RMS değerini azaltır; sıfır geçişinde SCR tutması biter, negatif yarım periyotta iletmez.',
    'SCR negatif yarım dalgada da kendiliğinden aynı yönde iletir; 45° ve 135° RMS sonuçları zorunlu eşittir.',
    'Sanal 12 V RMS/50 Hz deneyindeki dalga şekli gerçek 230 V şebeke, üretici TYN612RG ve termal güvenlik kabulüdür.'],
   answer:0,why:'TRG1 gate darbesi AC pozitif yarım periyotta SCR yi tetikler; sanal tutma akımı sıfır geçişinde düşer. 45°/90°/135° gecikmesi arttıkça hesaplanan RMS azalır; negatif yarım dalgada SCR kapanır.'};
  l.pedagogyReview={...review,version:'20261130-sc138-isolated-ac-scr1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC138_VIRTUAL_ISOLATED_AC_SCR_PHASE_NOT_MAINS_TYN612RG_THERMAL_OR_WINDOWS_ACCEPTANCE'};
 }
 // SC139 authored 12 V DC TRIAC: only a virtual DC gate/hold/NC STOP lesson.
 // Never promote this source to an AC bidirectional BTA16 or physical acceptance.
 // Keep the same-ID old 3/3 conceptual quiz and SC140 AC TRIAC separate.
 if(i===17&&(l.kind==='wiring'||l.project?.components?.length>=6||
    l.project?.projectId==='tutorial-session-source-'+id||
    review.catalogProductId==='bta16-600b-triac'||
    review.titleTopologyStatus==='REVIEW_LOW_VOLTAGE_DC_TRIAC_HOLDING')){
  const p=l.project,parts=[['g1','arduino-bench-supply','G1'],
   ['sg','push-no','SG'],['rg','resistor','RG'],['sp','push-nc','SP'],
   ['q1','bta16-600b-triac','Q1'],['h1','standard-light','H1']],
  routes=[['g1/P>sg/13','DC+','#8b5a2b'],
   ['sg/14>rg/1','SIGNAL','#8b5cf6'],['rg/2>q1/G','SIGNAL','#8b5cf6'],
   ['g1/P>sp/21','DC+','#8b5a2b'],['sp/22>h1/X1','CONTROL','#808080'],
   ['h1/X2>q1/MT2','LOAD','#8b5cf6'],['q1/MT1>g1/M','0V','#111827']],
  reasons=['Gate tetiklemesinin sanal pozitif kaynağı.',
   'Tetikleme butonu üzerinden 1 kΩ sınırlama.',
   'BTA16 G tetikleme terminali.',
   'MT2 yük akımını kesen STOP kolunun beslemesi.',
   'Normalde kapalı STOP ve lamba seri güç yoludur.',
   'BTA16 gerçek isimli MT2 güç ucu.',
   'MT1 ve gate için ortak DC eksi referansı.'],
  originalSteps=['Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'],
  oldQuiz={question:'“Triyakın DC’de çalışması” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'},
  safety='Yalnız düşük gerilimli sanal DC triyak deneyi. Gerçek şebeke, triyak sürme bağlantısı veya donanım kullanım kılavuzu değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  dc=review.virtualDcBehavior,
  valid=!!(l.title==='Triyakın DC’de çalışması'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===6&&p.wires?.length===7&&
   p.junctions?.length===0&&l.steps?.length===7&&l.materials?.length===6&&
   
   p.colorRoles?.['#8b5a2b']==='DC+'&&p.colorRoles?.['#8b5cf6']==='SIGNAL'&&
   p.colorRoles?.['#808080']==='CONTROL'&&p.colorRoles?.['#111827']==='0V'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].dcVoltage===12&&p.components[0].sourceEnabled!==false&&
   p.components[1].state===false&&p.components[2].resistance===1000&&
   p.components[3].state===false&&p.components[4].mq07DcTriacLesson===true&&
   p.components[4].mq07VirtualHoldingCurrentA===.03&&p.components[5].resistance===120&&
   p.wires.every((w,j)=>matches(w,j)&&w.tutorialWhy===reasons[j])&&
   l.steps.every((step,j)=>matches(step,j)&&step.hint===p.wires[j].tutorialHint&&
    step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&l.summary?.includes('12 V sanal DC')&&
   l.explanation?.includes('BTA16')&&l.explanation?.includes('SP STOP')&&
   l.learningGoal?.includes('AC çift yönlü')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='REVIEW_LOW_VOLTAGE_DC_TRIAC_HOLDING'&&
   review.titleTopologyIssue===null&&review.catalogProductId==='bta16-600b-triac'&&
   review.originalVirtualTypeId==='mq07-triac-virtual'&&
   review.physicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   review.independentPedagogicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   unaccepted(review.manufacturerGeometryAccepted)&&
   dc?.gateMt1Nodal===true&&dc.holdingCurrentA===.03&&
   dc.stopOpensMainCurrent===true&&dc.manufacturerCalibrated===false&&
   dc.acBidirectionalVerified===false&&l.practiceGuide?.virtualOnly===true&&
   l.practiceGuide?.canonicalGraphUnchanged===true&&l.practiceGuide?.fullyRich===false&&
   l.practiceGuide?.steps?.length===8&&l.practiceGuide?.physicalTestAccepted===false&&
   l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC139 canonical six-part seven-wire DC TRIAC source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   '12 V sanal G1, SG NO13/14, RG 1 kΩ, SP NC21/22, Q1 BTA16 MT1/MT2/G ve H1 120 Ω öğelerini ayır.',
   'G1/P → SG/13 ve SG/14 → RG/1 → RG/2 → Q1/G gate SIGNAL yolunu izle.',
   'G1/P → SP/21 ve SP/22 → H1/X1 → H1/X2 → Q1/MT2 güç yolunu ayrı incele.',
   'Q1/MT1 → G1/M dönüşünü ve MT1 gate referansı ile MT2 yük terminali farkını göster.',
   'İlk durumda SG bırakılmış, SP NC kapalı ve H1 OFF; SG kısa basınca H1 ON olur.',
   'SG bırakıldığında ideal 12 V / 120 Ω = 0,1 A yük akımı 30 mA sanal tutma eşiğini geçtiği için H1 ON kalır.',
   'SP NC21/22 STOP basıldığında güç yolu açılır, akım sıfırlanır, latch düşer ve H1 OFF olur.',
   'SG OFF iken SP STOP bırakılırsa yeni START gelmeden H1 yeniden yanmaz.',
   'SG basılı tutulurken SP STOP bırakılırsa Q1 gate yeniden tetiklenebilir; SP fiziksel E-STOP değildir.',
   'Yedi terminal kablosunu, gate direncini ve güç dönüşünü koparıp kontrol et; şöntler VERIFIED sayılamaz.',
   'Sanal STOP/clear ile aynı now ve Farklı Kaydet/parse sonrası geçici latch durumunu yeniden denetle.',
   'Bu sanal DC BTA16 örneği AC çift yönlü faz, üretici ısıl/tutma kalibrasyonu, Windows/Edge veya fiziksel kabul değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'SG OFF → bas → bırak: H1 OFF → ON → ON, sanal 0,1 A / 30 mA tutma sınırını oku.',
    'SP NC21/22 STOP açınca yük OFF; SG OFF iken bırakınca yeni gate olmadan OFF.',
    'SG basılı tutularak SP bırakılırsa yeniden tetikleme olabileceğini ayrı izle.',
    'Gate, RG, MT1, MT2, H1 ve dönüş kopuklarını ve SG/SP bypass kablolarını negatif dene.',
    'STOP/clear, aynı-now ve Farklı Kaydet/parse uygula; fiziksel BTA16/AC/Windows NOT_RUN.'],
   observations:['SG darbesi 0,1 A sanal akımda triyak DC latch oluşturur; SG bırakılması STOP değildir.',
    'SP NC21/22 güç kesme ile latch düşer; SG bırakılmışsa SP release tek başına START değildir.',
    'SG held + SP release yeniden tetikleme riskidir, fiziksel güvenlik kilidi değildir.',
    'Sanal 30 mA eşik gerçek BTA16 üretici/termik/AC çift yönlü kalibrasyon değildir.']};
  l.quiz={question:'Sanal 12 V DC BTA16 triyak devresinde SG gate bırakılması ile SP NC21/22 STOP arasındaki fark nedir?',
   options:['SG bırakılınca 30 mA üstünde sanal DC tutma sürebilir; SP yük akımını keser. SP bırakılırken SG basılıysa yeniden gate tetiklenebilir; bu AC çift yönlü/gerçek güvenlik kanıtı değildir.',
    'SG bırakılınca MT2 ana akımı her zaman hemen düşer; NC STOP yalnız röle bobinine bağlıdır.',
    'Sanal 12 V DC latch gerçek BTA16 AC çift yönlülüğünü, ısıl değerini ve fiziksel emniyetini kanıtlar.'],
   answer:0,why:'SG gate komutudur; SP NC21/22 ana akımı keser, sanal tutma latch durumunu temizler. DC modelden AC çift yönlü veya gerçek BTA16 güvenliği çıkarılamaz.'};
  l.pedagogyReview={...review,version:'20261130-sc139-dc-triac-nc-stop1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC139_VIRTUAL_DC_TRIAC_HOLD_STOP_NOT_AC_BTA16_THERMAL_WINDOWS_OR_PHYSICAL_ACCEPTANCE'};
 }
 // SC140: isolated 12 V RMS/50 Hz, two-half-cycle AC TRIAC dimmer.
 // Keep the same-ID old conceptual quiz and SC139 DC TRIAC distinctly scoped.
 if(i===18&&(l.kind==='wiring'||l.project?.components?.length>=5||
    l.project?.projectId==='tutorial-session-source-'+id||
    review.catalogProductId==='bta16-600b-triac'||
    review.titleTopologyStatus==='REVIEW_ISOLATED_AC_TRIAC_DUAL_HALF')){
  const p=l.project,parts=[['ac1','virtual-isolated-ac-12v','AC1'],
   ['trg1','virtual-ac-triac-trigger-v1','TRG1'],['rg','resistor','RG'],
   ['q1','bta16-600b-triac','Q1'],['h1','standard-light','H1']],
  routes=[['ac1/AC>h1/X1','L1','#e53935'],
   ['h1/X2>q1/MT2','LOAD','#8b5cf6'],['q1/MT1>ac1/RET','N','#1e88e5'],
   ['ac1/AC>trg1/AC','L1','#e53935'],['ac1/RET>trg1/RET','N','#1e88e5'],
   ['trg1/OUT>rg/1','SIGNAL','#8b5cf6'],['rg/2>q1/G','SIGNAL','#8b5cf6']],
  reasons=['Sanal yükün izole AC girişi.','AC yükün güç yolu.',
   'AC referansı, DC GND olarak gösterilmez.',
   'İki yarım periyodun kaynak faz referansı.','Yalıtılmış kaynak referansı.',
   'Her yarım periyoda ayrı sanal gate darbesi.','BTA16 G terminaline sanal kumanda.'],
  originalSteps=['Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'],
  oldQuiz={question:'“Triyaklı dimmer” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'},
  safety='Yalnız yazılımsal yalıtılmış düşük gerilimli sanal AC deneyidir; şebeke bağlantısı veya gerçek triyak sürücü kılavuzu değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  ac=review.acTriacVirtual,
  valid=!!(l.title==='Triyaklı dimmer'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===5&&p.wires?.length===7&&
   p.junctions?.length===0&&l.steps?.length===7&&l.materials?.length===5&&
   p.colorRoles?.['#e53935']==='L1'&&
   p.colorRoles?.['#1e88e5']==='N'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].rmsVoltage===12&&p.components[0].frequencyHz===50&&
   p.components[0].sourceEnabled===true&&p.components[1].triggerAngleDeg===90&&
   p.components[1].pulseWidthDeg===25&&p.components[1].triggerEnabled===true&&
   p.components[2].resistance===1000&&p.components[3].mq07VirtualHoldingCurrentA===.03&&
   p.components[4].resistance===120&&p.components[4].mq07Sc17AcLoad===true&&
   p.wires.every((w,j)=>matches(w,j)&&w.tutorialWhy===reasons[j])&&
   l.steps.every((step,j)=>matches(step,j)&&step.hint===p.wires[j].tutorialHint&&
    step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    m.label===p.components[j].label&&typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&l.summary?.includes('yalıtılmış sanal 12 V AC')&&
   l.explanation?.includes('BTA16')&&l.explanation?.includes('360°')&&
   l.learningGoal?.includes('RMS faz açısı')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyStatus==='REVIEW_ISOLATED_AC_TRIAC_DUAL_HALF'&&
   review.titleTopologyIssue===null&&review.catalogProductId==='bta16-600b-triac'&&
   review.physicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   review.independentPedagogicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   unaccepted(review.manufacturerGeometryAccepted)&&
   ac?.bidirectionalWaveform===true&&ac.zeroCrossing===true&&
   ac.simulatedHoldingCurrentA===.03&&ac.calibratedManufacturerQuadrants===false&&
   l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.canonicalGraphUnchanged===true&&
   l.practiceGuide?.fullyRich===false&&l.practiceGuide?.steps?.length===8&&
   l.practiceGuide?.physicalTestAccepted===false&&l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC140 canonical five-part seven-wire isolated AC TRIAC source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'AC1 izole sanal 12 V RMS/50 Hz, TRG1 90°/25°, RG 1 kΩ, Q1 BTA16 MT1/MT2/G ve H1 120 Ω tanı.',
   'AC1/AC → H1/X1 L1 beslemesini ve H1/X2 → Q1/MT2 LOAD güç yolunu ayrı oku.',
   'Q1/MT1 → AC1/RET N dönüşünü DC eksi/toprak ile karıştırma.',
   'AC1/AC → TRG1/AC ve AC1/RET → TRG1/RET iki yarım periyodun faz referansıdır.',
   'TRG1/OUT → RG/1 → RG/2 → Q1/G sanal çift yönlü gate SIGNAL yolunu tamamla.',
   '90° pozitif yarım periyotta gate +5 V olur ve H1 ON; 120° gate 0 V iken sanal tutma akımıyla ON kalır.',
   '180° sıfır geçişinde sanal triyak tutma akımı kesilir ve H1 OFF olur.',
   '270° negatif yarım periyotta gate −5 V ve H1 yük gerilimi negatif; bu SC138 SCR tek yönünden farklıdır.',
   '360° sıfır geçişinde H1 OFF; sonraki yarım periyotta yeni gate darbesi gerekir.',
   'TRG1 45°, 90° ve 135° açılarında hesaplanan 360° yük RMS sırasını karşılaştır; 0°/170° sınırlarını dene.',
   'Yedi terminal bağlantısını ayrı kopar, AC/RET/gate/yük şöntleri ekleyip sahte VERIFIED kabulünün reddini incele.',
   'STOP/clear, aynı-now ve Farklı Kaydet/parse ile geçici dalga izlerini denetle; 30 mA, 5 V gate ve 1 V düşüm yalnız sanal modeldir.',
   'Bu 12 V RMS izolasyon yazılımıdır: gerçek 230 V şebeke, ST BTA16 üretici quadrant, termal/SOA veya fiziksel güvenlik kabulü değildir.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'TRG1 90°/25° ile 90° gate+5V H1 ON, 120° gate0 H1 ON, 180° sıfır geçiş OFF durumlarını karşılaştır.',
    '270° negatif gate−5V ve negatif yük ON, 360° sıfır geçiş OFF; AC çift yarım dalga farkını göster.',
    'TRG1 0°/45°/90°/135°/170° ve sanal 360° yük RMS eğilimini incele; fotometri ölçümü değildir.',
    'AC1 faz/RET, TRG1 referansı/OUT, RG, Q1/G/MT1/MT2 ve H1 bağlantılarını kopar; şöntü negatif dene.',
    'STOP/clear, aynı-now ve Farklı Kaydet/parse uygula; BTA16 üretici/şebeke/Windows bağımsız NOT_RUN.'],
   observations:['90° pozitif gate +5 V ve 270° negatif gate −5 V, yükün sanal AC polaritesiyle ayrı ateşlenir.',
    '180° ve 360° sıfır geçişlerinde H1 OFF; her yarım periyot yeni sanal gate darbesine ihtiyaç duyar.',
    '45° hesaplanan 360° RMS değeri 90° değerinden, 90° ise 135° değerinden yüksektir.',
    'Sanal 30 mA eşik ve RMS gerçek ST BTA16 quadrant/termik, şebeke veya bağımsız Windows kabulü değildir.']};
  l.quiz={question:'İzole sanal AC BTA16 triyaklı dimmerde TRG1 faz açısı ve iki yarım periyot yük RMS değerini nasıl etkiler?',
   options:['90° ve 270° gate darbeleri pozitif/negatif yarım periyotlarda ayrı iletim başlatır; sıfır geçişi tutmayı bitirir, tetik açısı geciktikçe hesaplanan 360° RMS azalır.',
    'Triyak yalnız pozitif yarım periyotta iletir; negatif yarım periyotta SCR gibi daima OFF kalır.',
    'Sanal RMS ve gate dalgası gerçek 230 V şebeke, üretici BTA16 quadrant, fotometri ve termal güvenlik kabulüdür.'],
   answer:0,why:'TRG1 gate her yarım periyotta farklı polaritede tetikler; sıfır geçişinde sanal tutma düşer. 45°/90°/135° faz gecikmesi arttıkça 360° örneklenmiş RMS azalır.'};
  l.pedagogyReview={...review,version:'20261130-sc140-isolated-ac-triac-dualhalf1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC140_VIRTUAL_AC_TRIAC_TWO_HALVES_RMS_NOT_BTA16_QUADRANT_MAINS_THERMAL_WINDOWS_ACCEPTANCE'};
 }
 // SC141: separate 5 V LED and photo-transistor supply domains. Only the
 // real authored TLP521-1 six-part/seven-terminal lesson receives this guard.
 if(i===19&&(l.kind==='wiring'||l.project?.components?.length>=6||
    l.project?.projectId==='tutorial-session-source-'+id||
    review.catalogProductId==='arduino-tlp521-1'||
    review.titleTopologyStatus==='REVIEW_TLP521_OPTICALLY_ISOLATED_SIM')){
  const authored=review.optoIndependentNetGuide==='TLP521-7-NET-V1';
  if(authored&&!sc141Exact(l))throw Error('SC141 authored independent-net source changed; review required');
  const p=l.project,parts=[['g1','arduino-bench-supply','G1'],
   ['sg','push-no','SG'],['rin','resistor','RIN'],
   ['u1','arduino-tlp521-1','U1'],['g2','arduino-bench-supply','G2'],
   ['rout','resistor','ROUT']],
  routes=[['g1/P>sg/13','DC+','#8b5a2b'],
   ['sg/14>rin/1','SIGNAL','#8b5cf6'],['rin/2>u1/1','SIGNAL','#8b5cf6'],
   ['u1/2>g1/M','0V','#111827'],['g2/P>rout/1','DC+','#8b5a2b'],
   ['rout/2>u1/4','SIGNAL','#8b5cf6'],['u1/3>g2/M','0V','#111827']],
  reasons=[
   'Bağımsız 5 V G1 LED beslemesi NO SG/13 girişine gider; G2 çıkış beslemesine bağlanmaz.',
   'SG kapanınca RIN/1 tarafına yalnız giriş LED kumanda akımı gider.',
   'RIN 1 kΩ giriş LED akımını sınırlar ve U1/1 anotuna ulaştırır.',
   'U1/2 LED katot yalnız G1/M giriş dönüşüne bağlanır; G2/M ile ortaklanmaz.',
   'Bağımsız 5 V G2 beslemesi yalnız çıkış pull-up ROUT/1 ucunu besler.',
   'ROUT/2 fototransistör U1/4 collector ucundaki sanal çıkış gerilimini belirler.',
   'U1/3 emitter yalnız G2/M çıkış dönüşüne gider; G1/M elektriksel olarak ayrı kalır.'],
  originalSteps=['Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'],
  oldQuiz={question:'“Optokuplör sağlamlık kontrolü” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'},
  safety='Yalnız yazılım içi iki ayrı düşük gerilimli sanal kaynak; gerçek izolasyon dayanım veya sağlamlık testi değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  opto=review.virtualOpto,
  valid=!!(l.title==='Optokuplör sağlamlık kontrolü'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===6&&p.wires?.length===7&&
   p.junctions?.length===0&&l.steps?.length===7&&l.materials?.length===6&&
   p.colorRoles?.['#8b5a2b']==='DC+'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].dcVoltage===5&&p.components[1].state===false&&
   p.components[2].resistance===1000&&p.components[3].mq07OptoVirtual===true&&
   p.components[3].mq07VirtualCtr===.5&&p.components[3].mq07VirtualLedDropV===1.2&&
   p.components[3].mq07VirtualVceSatV===.2&&p.components[4].dcVoltage===5&&
   p.components[5].resistance===4700&&
   p.wires.every((w,j)=>matches(w,j)&&w.tutorialWhy===reasons[j])&&
   l.steps.every((step,j)=>matches(step,j)&&step.hint===p.wires[j].tutorialHint&&
    step.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    m.label===p.components[j].label&&typeof m.why==='string'&&m.why.length>15)&&
   (authored||matchesEarlierTeaching(id,l,originalSteps,oldQuiz))&&
   l.safety===safety&&l.summary?.includes('OFF/ON/OFF')&&
   (authored||(l.explanation?.includes('G1/M ile G2/M')&&l.learningGoal?.includes('TLP521-1')))&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyIssue===null&&review.titleTopologyStatus==='REVIEW_TLP521_OPTICALLY_ISOLATED_SIM'&&
   review.catalogProductId==='arduino-tlp521-1'&&
   review.physicalAcceptance===false&&review.manufacturerCalibrationVerified===false&&
   review.independentPedagogicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   unaccepted(review.manufacturerGeometryAccepted)&&
   opto?.separateSourceDomains===true&&opto.virtualCtr===.5&&
   opto.manufacturerCtrCalibrated===false&&opto.physicalIsolationTested===false&&
   l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.canonicalGraphUnchanged===true&&
   l.practiceGuide?.fullyRich===false&&l.practiceGuide?.steps?.length===8&&
   l.practiceGuide?.physicalTestAccepted===false&&l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC141 canonical six-part seven-wire isolated TLP521 source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'TLP521-1 pin 1=A LED anot, 2=K LED katot, 3=E emitter, 4=C collector: ışıkla aktarım kabloyla iletim değildir.',
   'G1 ve G2 ayrı sanal 5 V kaynaklarıdır; iki pozitif DC+ rengi aynı olsa da elektriksel net ve GND ortak değildir.',
   'G1/P → SG/13 NO girişini kur; SG/14 kapanınca RIN/1 üzerinden LED akımı geçmeye başlar.',
   'RIN 1 kΩ → U1/1 anot LED akımını sınırlar; RIN direncini bypass etmek güvenli bağlantı değildir.',
   'U1/2 katodu G1/M dönüşüne bağla, G2/M ile birleştirme; giriş devresinin dönüşü burada biter.',
   'G2/P → ROUT/1 bağımsız 5 V çıkış pull-up yoludur; ROUT 4,7 kΩ kolektör akımını sınırlar.',
   'ROUT/2 → U1/4 collector bağlıdır; U1/3 emitter → G2/M çıkış dönüşüdür.',
   'SG OFF iken giriş LED 0 mA ve fototransistör OFF; sanal collector yaklaşık 5 V görünür.',
   'SG ON iken ideal 5 V−1,2 V ve RIN 1 kΩ hesabıyla LED akımı yaklaşık 3,8 mA olur.',
   'Sanal CTR 0,5 ile ROUT 4,7 kΩ yük yeterliyse collector yaklaşık 0,2 V doygunluğa iner; bu üretici garantisi değildir.',
   'SG bırakılınca LED OFF ve collector yeniden yaklaşık 5 V olur; kısa ve uzun basışı karşılaştır.',
   'CTR 0,1 için collector yaklaşık 3,214 V olabilir: transistorOn ile 0,2 V doygunluk aynı kavram değildir.',
   'Yedi bağlantıyı ayrı ayrı kopar; SG, RIN ve ROUT bypass ile G1/G2 arası şöntte sahte yalıtım VERIFIED olamaz.',
   'STOP/clear, aynı-now ve Farklı Kaydet/parse ile sanal akım izlerini denetle; yeni kaydı kaydet ve yeniden aç.',
   'Fiziksel TLP521 CTR, izolasyon dayanımı, creepage/clearance, Windows/Edge ve bağımsız pedagojik kabul NOT_RUN/REVIEW kalır.'
  ];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'SG OFF → ON → OFF: sanal LED akımı 0 → yaklaşık 3,8 mA → 0 ve collector yaklaşık 5 V → 0,2 V → 5 V.',
    'İdeal CTR 0,1/0,5 etkisini ve ROUT 4,7 kΩ akım sınırını ayrı incele; bazı CTR değerlerinde 0,2 V doyum oluşmaz.',
    'Yedi teli ayrı kopar, SG/RIN/ROUT bypass ve G1/G2 alanları arası şöntte izolasyon kabulünü reddet.',
    'STOP/clear, aynı-now ve Farklı Kaydet/parse uygula; fiziksel izolasyon/Windows/üretici kabulü NOT_RUN.'],
   observations:['G1 giriş LED 1=A/2=K, G2 çıkış fototransistör 3=E/4=C elektriksel bakımdan ayrı tutulur.',
    'SG OFF collector 5 V, ON sanal 0,2 V ancak CTR/yük yeterliyse; transistorOn gerçek sağlamlık kanıtı değildir.',
    'G1/M ile G2/M ortaklanması ve SG/RIN/ROUT bypass dersin sanal yalıtım kabulünü bozar.']};
  if(!authored)l.quiz={question:'TLP521-1 optokuplörde G1 ve G2 ayrıyken SG ON/OFF ve sanal CTR çıkışı nasıl etkiler?',
   options:['G1 LED 1=A/2=K ışıkla G2 tarafındaki 3=E/4=C fototransistörü etkiler; SG ON 3,8 mA sanal LED akımı ve yeterli CTR ile collector yaklaşık 0,2 V, OFF iken 5 V olabilir. İki dönüş birleştirilmez.',
    'İki 5 V kaynağın eksi uçları mutlaka ortaklanmalıdır; optokuplörün yalıtımı doğrudan bakır kablo gerektirir.',
    'Sanal CTR 0,5 ve 0,2 V ölçümü gerçek TLP521 sağlamlığını, üretici yalıtım gerilimini ve Windows/Edge kabulünü kanıtlar.'],
   answer:0,why:'G1 tarafındaki SG/RIN/LED ışık üretir, G2/ROUT collector yalnız sanal CTR ile sürülür. İki alan kabloyla birleşmez; düşük CTR durumunda collector 0,2 V doygunluğa ulaşmayabilir.'};
  l.pedagogyReview={...review,version:'20261130-sc141-two-5v-isolated-tlp5211',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC141_VIRTUAL_TLP521_TWO_ISOLATED_5V_DOMAINS_NOT_MANUFACTURER_CTR_BREAKDOWN_WINDOWS_OR_PHYSICAL_ACCEPTANCE'};
 }
 // SC142: only the ten-part/fourteen-wire authored MOC3021 + BTA16 lesson.
 // Its older same-ID five-part source outline must remain independent.
 if(i===20&&(l.project?.components?.length>=10||
    l.project?.projectId==='tutorial-session-source-'+id||
    review.titleTopologyStatus==='REVIEW_ISOLATED_OPTO_TRIAC_AC_FLASHER')){
  const p=l.project,parts=[['g1','arduino-bench-supply','G1'],
   ['t1','virtual-opto-flasher-timer-v1','T1'],['rin','resistor','RIN'],
   ['u1','moc3021-opto-triac','U1'],['ac1','virtual-isolated-ac-12v','AC1'],
   ['h1','standard-light','H1'],['q1','bta16-600b-triac','Q1'],
   ['rdrive','resistor','RDR'],['rg','resistor','RG'],['rref','resistor','RREF']],
  routes=[['g1/P>t1/V+','DC+','#8b5a2b'],
   ['t1/GND>g1/M','0V','#111827'],['t1/OUT>rin/1','SIGNAL','#8b5cf6'],
   ['rin/2>u1/1','SIGNAL','#8b5cf6'],['u1/2>g1/M','0V','#111827'],
   ['ac1/AC>h1/X1','L1','#e53935'],['h1/X2>q1/MT2','LOAD','#8b5cf6'],
   ['q1/MT1>ac1/RET','N','#1e88e5'],
   ['q1/MT2>rdrive/1','SIGNAL','#8b5cf6'],
   ['rdrive/2>u1/6','SIGNAL','#8b5cf6'],['u1/4>rg/1','SIGNAL','#8b5cf6'],
   ['rg/2>q1/G','SIGNAL','#8b5cf6'],
   ['q1/G>rref/1','SIGNAL','#8b5cf6'],['rref/2>q1/MT1','N','#1e88e5']],
  reasons=[
   '5 V G1 sanal DC pozitif flaşör beslemesi; izole AC yük tarafına geçmez.',
   'DC kontrol referansı.','Zamanlayıcı LED çıkışı.','MOC3021 LED anot pin 1.',
   'MOC3021 LED katot pin 2.','Bağımsız yalıtılmış AC yük beslemesi.',
   'ST BTA16 MT2 güç terminali.','Yalıtılmış AC dönüşü; DC GND ile birleşmez.',
   'MT2 yük netinden RDR girişine alınan AC optik tetikleme enerji kolu; ayrı DC alanına bağlanmaz.',
   'MOC3021 AC T2 pin 6.','MOC3021 AC T1 pin 4.',
   'BTA16 gate MT1 referanslı sanal tetikleme.','Gate referans/kaçak yolu.',
   'AC tarafı gate referansı.'],
  originalSteps=[
   'Önce ekrandaki elemanların adlarını okuyun; bilmediğiniz bir elemanı başka bir cihazla karıştırmayın.',
   'Besleme, kumanda, yük/algılama ve dönüş yolunu ayrı ayrı bulun.',
   'Bağlantıları terminal isimlerine bakarak sırayla kurun; her bağlantının nedenini okuyun.',
   'Sonunda “enerji nereden gelir, hangi eleman karar verir, sonuç hangi elemanda görülür?” sorularını kendi cümlenizle cevaplayın.'],
  oldQuiz={question:'“Opto-triyak ile flaşör” konusunda hangi temel teknik ilke doğrudur?',
   options:['Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir.',
    'Röle bobini doğrudan yük çıkışıdır.','NO ve NC aynı başlangıç durumundadır.'],
   why:'İlgili temel ilke: Anahtarlama bileşeninin kumanda ve yük uçları ayrı işlevlerle incelenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'},
  safety='Yalnız iki ayrı yazılım içi düşük gerilimli sanal devredir. AC şebeke veya gerçek fiziksel opto-triyak sürme yönergesi değildir.',
  pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
  matches=(w,j)=>pair(w)===routes[j][0]&&w?.role===routes[j][1]&&w?.color===routes[j][2],
  unaccepted=x=>x===undefined||x===false,
  opto=review.virtualOptoTriac,
  valid=!!(l.title==='Opto-triyak ile flaşör'&&l.kind==='wiring'&&
   l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
   p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
   p.referenceOnly!==true&&p.components?.length===10&&p.wires?.length===14&&
   p.junctions?.length===0&&l.steps?.length===14&&l.materials?.length===10&&
   p.colorRoles?.['#8b5a2b']==='DC+'&&
   p.colorRoles?.['#8b5cf6']==='SIGNAL'&&
   p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
   p.components[0].dcVoltage===5&&p.components[1].frequencyHz===2&&
   p.components[1].dutyPercent===50&&p.components[1].timerEnabled!==false&&
   p.components[2].resistance===330&&p.components[3].virtualLedDropV===1.2&&
   p.components[3].virtualLedThresholdA===.006&&
   p.components[4].rmsVoltage===12&&p.components[4].frequencyHz===50&&
   p.components[4].sourceEnabled===true&&p.components[5].resistance===120&&
   p.components[5].mq07Sc19Load===true&&
   p.components[6].mq07VirtualHoldingCurrentA===.03&&
   p.components[7].resistance===330&&p.components[8].resistance===180&&
   p.components[9].resistance===10000&&
   p.wires.every((w,j)=>matches(w,j)&&w.tutorialWhy===reasons[j])&&
   l.steps.every((s,j)=>matches(s,j)&&s.hint===p.wires[j].tutorialHint&&
    s.why===p.wires[j].tutorialWhy)&&
   l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
    m.label===p.components[j].label&&typeof m.why==='string'&&m.why.length>15)&&
   matchesEarlierTeaching(id,l,originalSteps,oldQuiz)&&
   l.safety===safety&&
   l.summary?.includes('yalıtılmış 12 V AC')&&
   l.explanation?.includes('G1/M ile AC1/RET')&&
   l.learningGoal?.includes('MOC3021')&&
   review.noSubstitute===true&&review.mq07Batch==='001_200'&&
   review.titleTopologyIssue===null&&
   review.titleTopologyStatus==='REVIEW_ISOLATED_OPTO_TRIAC_AC_FLASHER'&&
   review.catalogProductIds?.length===2&&
   review.catalogProductIds[0]==='moc3021-opto-triac'&&
   review.catalogProductIds[1]==='bta16-600b-triac'&&
   review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
   review.manufacturerCalibrationVerified===false&&
   review.independentPedagogicalAcceptance===false&&
   unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
   unaccepted(review.nativeDynamicAcceptance)&&unaccepted(review.physicalSafetyAccepted)&&
   unaccepted(review.manufacturerGeometryAccepted)&&
   opto?.softwareIsolationOnly===true&&
   opto.manufacturerIsolationTested===false&&
   opto.opticalThresholdCalibrated===false&&
   opto.zeroCrossModel===true&&opto.acBidirectionalVirtual===true&&
   l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.canonicalGraphUnchanged===true&&
   l.practiceGuide?.fullyRich===false&&l.practiceGuide?.steps?.length===8&&
   l.practiceGuide?.physicalTestAccepted===false&&
   l.practiceGuide?.pedagogicalAcceptance===false);
  if(!valid)throw Error('SC142 canonical ten-part fourteen-wire isolated MOC3021/BTA16 source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'G1 sanal 5 V DC ile T1 2 Hz yüzde 50 flaşör beslenir; giriş DC alanı AC1 dönüşüne bağlanmaz.',
   'T1/V+ ve T1/GND beslemesini bağla; T1/OUT yalnız RIN 330 Ω LED girişine gider.',
   'MOC3021 LED pin 1=A anot, pin 2=K katottur; RIN/2 → U1/1 ve U1/2 → G1/M dönüşü izle.',
   'T1 ON iken (5−1,2)/330 hesabıyla sanal LED akımı yaklaşık 11,5 mA; 6 mA sanal optik eşik aşılır.',
   'T1 %50 duty ve 2 Hz: 0/125 ms LED ON, 250/375 ms OFF, 500 ms yeniden ON; kısa/uzun basışla karıştırma.',
   'AC1 ayrı yalıtılmış 12 V RMS 50 Hz sanal kaynaktır; H1 120 Ω yük ile BTA16 Q1 MT2/MT1 güç yolunu kur.',
   'AC1/AC → H1/X1 ve H1/X2 → Q1/MT2 LOAD, Q1/MT1 → AC1/RET dönüşünü tamamla.',
   'Q1/MT2 → RDR 330 Ω → MOC3021 pin 6=T2 sanal AC tetik enerjisi koludur; DC LED hattına bakırla bağlanmaz.',
   'MOC3021 pin 4=T1 → RG 180 Ω → BTA16 Q1/G optik tetik yönüdür.',
   'BTA16 Q1/G → RREF 10 kΩ → Q1/MT1 gate referansı; bu gerçek üretici gate tasarımı değildir.',
   '50 Hz pozitif AC yarım periyotta 90° civarı H1 pozitif; negatif 270° civarı H1 negatif gerilim taşır.',
   '180° ve 360° sıfır geçişlerinde BTA16 sanal latch söner; LED OFF ise sonraki yarım periyotta yeni tetik yok.',
   'Duty 0/50/100 ve 0/125/250/375/500 ms sanal fazları karşılaştır; 20 ms pencereli RMS, gerçek voltmetre ölçümü değildir.',
   'On dört bağlantıyı ayrı kopar; RIN/RDR/RG/RREF bypass, gate/MT şöntü, DC G1/M ile AC1/RET kısa devresini reddet.',
   'STOP/clear, same-now ve Farklı Kaydet/parse ile sanal dalga izlerini temizle, yeni kaydı yeniden aç.',
   'Fiziksel MOC3021 izolasyon, ST BTA16 IGT/termal/SOA, 230 V şebeke, Windows/Edge ve bağımsız pedagojik kabul NOT_RUN/REVIEW.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    'T1 2 Hz %50: 0/125 ms LED ON, 250/375 ms OFF, 500 ms tekrar ON; LED akımını 11,5 mA ve 6 mA eşikle karşılaştır.',
    'AC1 50 Hz 90° pozitif, 270° negatif yükü ve 180°/360° sıfır geçişlerinde latch resetini izle.',
    'RDR 330 Ω / RG 180 Ω / RREF 10 kΩ sanal gate kolunu RIN LED yolundan ayır.',
    'On dört uç bağlantısını ayrı kopar, DC–AC şönt ve RIN/RDR/RG/RREF bypass ile fail-closed testi uygula.',
    'STOP/clear, same-now ve Farklı Kaydet/parse uygula; MOC3021/BTA16 gerçek güvenlik, Windows ve üretici NOT_RUN.'],
   observations:['G1 DC LED giriş (1=A,2=K) ve AC1 ayrı opto-triyak çıkış (4=T1,6=T2) kabloyla bağlanmaz.',
    'T1 %50 2 Hz ile yaklaşık 11,5 mA LED ON penceresinde iki AC yarım periyotta BTA16 tetiklenebilir.',
    '180°/360° sıfır geçişlerinde sanal latch reset; RMS önceki 20 ms hesap penceresini gösterebilir.',
    'Sanal AC izolasyon ve 30 mA eşik fiziksel MOC3021/ST BTA16/230 V güvenlik kabulü değildir.']};
  l.quiz={question:'MOC3021 opto-triyak ile 2 Hz flaşör, BTA16 ve izole sanal AC yükün iki yarım periyottaki davranışı nasıldır?',
   options:['T1 LED 1=A/2=K girişinde %50 duty ile 11,5 mA sanal akım oluşabilir; optik AC 4=T1/6=T2 alanı ayrıdır. BTA16 her iki yarım periyotta tetiklenir, sıfır geçişinde tutma söner.',
    'LED katot G1/M ile AC1/RET doğrudan birleştirilmelidir; ancak böyle optik yalıtım elde edilir.',
    'Bu 12 V RMS sanal deney, gerçek MOC3021 izolasyonu, ST BTA16 termal güvenliği ve 230 V şebeke kullanımını PASS onaylar.'],
   answer:0,why:'MOC3021 LED ile AC opto çıkışı ayrı elektriksel alanlardadır; 2 Hz/%50 LED sürüşü 50 Hz pozitif-negatif yarım periyotlara optik tetik verir, her sıfır geçişinde BTA16 sanal tutma akımı söner.'};
  l.pedagogyReview={...review,version:'20261130-sc142-isolated-moc3021-bta16-flasher1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC142_VIRTUAL_MOC3021_AC_OPTO_TRIAC_HALF_CYCLE_NOT_PHYSICAL_ISOLATION_IGT_MAINS_WINDOWS_ACCEPTANCE'};
 }
 // SC143: only the authored thirteen-part, nineteen-wire NTC comparator
 // receives source-exact guidance. Same-ID conceptual and donor lessons remain
 // separate; malformed authored copies must fail closed, not skip validation.
 if(i===21&&(l.project?.components?.length>=10||
   l.project?.projectId==='tutorial-session-source-sensor-analog-apps-src-01'||
   review.titleTopologyStatus==='NTC_THERMAL_LOADED_SWITCH_SOURCE_ALIGNED')){
  const p=l.project,parts=[
   ['g1','arduino-bench-supply','G1'],['s1','sensor-ntc','B1'],
   ['r1','resistor','R1'],['u1','lm358p-dip8','U1'],
   ['r2','resistor','R2'],['r3','resistor','R3'],
   ['v1','unit-ut33d-plus','V1'],['v1-red','test-probe-red','PRV1'],
   ['v1-black','test-probe-black','PBV1'],['rg','resistor','RG'],
   ['rp','resistor','RP'],['q1','irf540n-mosfet','Q1'],
   ['h1','standard-light','H1']],
   endpoints=['g1/P>s1/1','s1/2>r1/1','r1/2>g1/M','s1/2>u1/3',
    'g1/P>r2/1','r2/2>r3/1','r3/2>g1/M','r2/2>u1/2',
    'g1/P>u1/8','g1/M>u1/4','v1/V>v1-red/PLUG',
    'v1/COM>v1-black/PLUG','u1/1>rg/1','rg/2>rp/1',
    'rg/2>q1/G','rp/2>g1/M','g1/P>h1/X1',
    'h1/X2>q1/D','q1/S>g1/M'],
   roles=['+24V','SIGNAL','0V','SIGNAL','+24V','SIGNAL','0V',
    'SIGNAL','+24V','0V','MEASURE','MEASURE','SIGNAL','SIGNAL',
    'SIGNAL','0V','+24V','LOAD','0V'],
   colors=['#8b5a2b','#43a047','#111827','#43a047','#8b5a2b',
    '#43a047','#111827','#43a047','#8b5a2b','#111827',
    '#e53935','#111827','#43a047','#43a047','#43a047',
    '#111827','#8b5a2b','#8b5cf6','#111827'],
   originals=[
    'B1 NTC ve R1 10 kΩ algılama bölücüsünü incele.',
    'R2/R3 10 kΩ ile U1 pin 2 referansında 12 V oluştuğunu doğrula.',
    'B1/2 → U1 pin 3 ve U1 pin 8/4 besleme bağlantılarını ayırt et.',
    'U1 pin 1 → RG/RP gate bölücüsü → IRF540N Q1/G yolunu takip et.',
    'G1/P → H1 → Q1/D-S → 0 V güç yolunu op-amp çıkışından ayrı göster.',
    'B1 sıcaklığını sanal 15 °C ayarla ve H1 OFF durumunu gözlemle.',
    'Sıcaklığı 35 °C yap; H1 ON ve yaklaşık 100 mA sayısal akımını gözlemle.',
    '15 °C ye geri dönerek H1 OFF durumunu karşılaştır; gerçek donanım kabulü çıkarma.'],
   oldQuiz={question:'“NTC ile sıcaklıkta çalışan devre” konusunda hangi temel teknik ilke doğrudur?',
    options:['Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır.',
     'PNP ve NPN her zaman aynı bağlanır.','Sensör uçları gövde renginden belirlenir.'],
    why:'İlgili temel ilke: Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'},
   safety='Yalnız 24 V düşük gerilimli sanal NTC devresi; gerçek ürün, ısıl, şebeke ve üretici donanım kabulü yapılmadı.',
   pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
   goodWire=(w,j)=>pair(w)===endpoints[j]&&w.role===roles[j]&&
    w.color===colors[j]&&typeof w.tutorialWhy==='string'&&w.tutorialWhy.length>10,
   unaccepted=x=>x===undefined||x===false,
   thermal=review.ntcThermalSwitch,
   valid=!!(l.title==='NTC ile sıcaklıkta çalışan devre'&&l.kind==='wiring'&&
    l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
    p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
    p.referenceOnly!==true&&p.components?.length===13&&p.wires?.length===19&&
    p.junctions?.length===0&&l.steps?.length===19&&l.materials?.length===13&&
    p.colorRoles?.['#8b5cf6']==='LOAD'&&
    p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
    p.components[0].dcVoltage===24&&
    [2,4,5,9,10].every(j=>p.components[j].resistance===10000)&&
    p.components[6].meterPosition===4&&p.components[11].mq07NtcThermalSwitch===true&&
    p.components[12].resistance===240&&
    p.wires.every(goodWire)&&
    l.steps.every((s,j)=>pair(s)===endpoints[j]&&s.role===roles[j]&&
     s.color===colors[j]&&s.hint===p.wires[j].tutorialHint&&s.why===p.wires[j].tutorialWhy)&&
    l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
     m.label===p.components[j].label&&typeof m.why==='string'&&m.why.length>12)&&
    matchesEarlierTeaching(id,l,originals,oldQuiz)&&
   l.safety===safety&&
    review.noSubstitute===true&&review.mq07Batch==='001_200'&&
    review.componentIds?.length===9&&
    review.componentIds.every((v,j)=>v===[
     'arduino-bench-supply','sensor-ntc','resistor','lm358p-opamp-a',
     'resistor','resistor','unit-ut33d-plus','test-probe-red','test-probe-black'][j])&&
    review.titleTopologyIssue===null&&
    review.titleTopologyStatus==='NTC_THERMAL_LOADED_SWITCH_SOURCE_ALIGNED'&&
    thermal?.supplyV===24&&thermal.referenceV===12&&
    thermal.ntcR25Ohm===10000&&thermal.ntcBetaK===3950&&
    thermal.gateDividerOhm?.[0]===10000&&thermal.gateDividerOhm?.[1]===10000&&
    thermal.loadOhm===240&&thermal.manufacturerCalibrated===false&&
    review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
    review.independentPedagogicalAcceptance===false&&
    review.manufacturerCalibrationVerified===false&&
    unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
    unaccepted(review.nativeDynamicAcceptance)&&
    unaccepted(review.manufacturerGeometryAccepted)&&
    unaccepted(review.physicalSafetyAccepted)&&
    l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.fullyRich===false&&
    l.practiceGuide?.physicalTestAccepted===false&&
    l.practiceGuide?.pedagogicalAcceptance===false&&
    l.practiceGuide?.steps?.length===8);
  if(!valid)throw Error('SC143 canonical NTC LM358P IRF540N thirteen-part nineteen-wire source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'NTC B1 10 kΩ/25 °C ve sanal Beta 3950 ile 15 °C yaklaşık 15,84 kΩ, 35 °C yaklaşık 6,51 kΩ olur.',
   'G1 24 V → B1/1 üst kol, B1/2 → R1 10 kΩ alt kol ile LM358P U1/3 IN+ gerilimini izle.',
   '15 °C IN+ yaklaşık 9,29 V, 25 °C yaklaşık 12 V, 35 °C IN+ yaklaşık 14,54 V değişimini karşılaştır.',
   'R2/R3 10 kΩ referans bölücüsü U1 pin 2 IN− ucunda yaklaşık 12 V tutar; koparsa kesin OUT varsayma.',
   'LM358P U1 pin 8=V+ ve pin 4=0 V; pin 1=OUT soğukta LOW, sıcakta HIGH sanal karşılaştırıcıdır.',
   'U1/1 → RG 10 kΩ → Q1/G; RP 10 kΩ gate düğümünden 0 V dönüşüne bağlanır.',
   'Sıcak sanal OUT yaklaşık 22 V iken IRF540N Q1/G yaklaşık 11 V olur; bu gerçek üretici swing garantisi değildir.',
   'G1/P → H1 240 Ω → Q1/D-S → G1/M güç yolunu LM358 çıkışından ayrı göster; ON yaklaşık 100 mA.',
   'Sıcaklığı 15→25→35→15 °C değiştir; H1 OFF→OFF→ON→OFF ve eşik çevresinde fiziksel histerezis yok.',
   'UNI-T V1 UT33D+ DCV ve kırmızı/siyah sanal problarla U1 OUT ve gerçek 0 V ölç; temassız uç OL olmalıdır.',
   'Tüm 19 terminal kablosunu tek tek ayır; iki ölçüm probu PLUG kopması devre yükünü tek başına kapatmaz.',
   'NTC alt dönüşü veya 12 V karşılaştırıcı referansı koparsa yüzer giriş sonucu kesin fiziksel LOW/ON ilan etme.',
   'S1/R1/R2/R3/RG/RP şöntleri, MOSFET gate ve D-S bypass bağlantıları kanonik öğretim devresi değildir.',
   'Native STOP/clear, aynı now ve Farklı Kaydet/parse ile başlangıç durumunu yeniden aç; özgün şablonu değiştirme.',
   'Gerçek NTC Beta toleransı, LM358P çıkış kapasitesi, IRF540N termal güvenlik, Windows/Edge ve bağımsız kabul NOT_RUN/REVIEW.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((s,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(s).replace('>',' → ')+
    ' ('+s.role+'). '+s.why),
    '15/25/35/15 °C NTC ve 12 V LM358 referansını karşılaştır; H1 OFF/OFF/ON/OFF gözle.',
    'RG/RP gate bölücüsünü ve 240 Ω yük güç yolunu ayrı kur; 0,1 A yalnız sanal hesap.',
    'Serbest UNI-T probları ayrıldığında OL; iki uç gerçekten G1/M üzerindeyken 0 V ölç.',
    'Algılama/referans ve gate pull-down açığı veya bypass için sanal sonucu fiziksel garanti sayma.',
    'STOP/clear, same-now ve Farklı Kaydet/parse; gerçek üretici/Windows/Edge kabulü NOT_RUN.'],
   observations:['NTC soğuk→sıcak direnci azalır, LM358 IN+ 12 V eşikten yükselir.',
    'Q1 gate yaklaşık 11 V, H1 sanal akımı 100 mA; fiziksel IRF540N kalibrasyonu değildir.',
    'Temassız probe OL, gerçek aynı-düğüm 0 V; kopuk karşılaştırıcı referansında güvenlik PASS yok.']};
  l.quiz={question:'NTC sıcaklığı 15 °C’den 35 °C’ye yükselince LM358P karşılaştırıcı ve IRF540N H1 yükü nasıl değişir?',
   options:['NTC direnci düşer; IN+ yaklaşık 9,29 V→14,54 V ile 12 V IN− referansını aşar, U1 OUT yükselir ve Q1/H1 sanal olarak ON olur.',
    'NTC direnci artar ve LM358P referansı otomatik 24 V olur; H1 sürekli OFF kalır.',
    'Bu sanal deney gerçek LM358P çıkış kapasitesi ve IRF540N termal güvenliğini PASS onaylar.'],
   answer:0,why:'NTC/R1 bölücüsü 24 V içinde IN+ gerilimini sıcaklıkla yükseltir; sabit R2/R3 12 V IN− eşiğini aşınca LM358P OUT ve RG/RP gate bölücüsü IRF540N yükünü sanal ON yapar.'};
  l.pedagogyReview={...review,version:'20261130-sc143-ntc-lm358-mosfet1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,nativeReviewReason:'SC143_VIRTUAL_NTC_LM358_MOSFET_FLOATING_INPUT_NO_PHYSICAL_WINDOWS_ACCEPTANCE'};
 }
 // SC144: source-exact PTC inverse-input comparator. The same-ID conceptual
 // outline and the 100k RF donor are separate lessons, not substitute graphs.
 if(i===22&&(l.project?.components?.length>=10||
   l.project?.projectId==='tutorial-session-source-sensor-analog-apps-src-02'||
   review.titleTopologyStatus==='PTC_THERMAL_LOADED_SWITCH_SOURCE_ALIGNED')){
  const p=l.project,parts=[
   ['g1','arduino-bench-supply','G1'],['s1','sensor-ptc','B1'],
   ['r1','resistor','R1'],['u1','lm358p-dip8','U1'],
   ['r2','resistor','R2'],['r3','resistor','R3'],
   ['v1','unit-ut33d-plus','V1'],['v1-red','test-probe-red','PRV1'],
   ['v1-black','test-probe-black','PBV1'],['rg','resistor','RG'],
   ['rp','resistor','RP'],['q1','irf540n-mosfet','Q1'],
   ['h1','standard-light','H1']],
   endpoints=['g1/P>s1/1','s1/2>r1/1','r1/2>g1/M','s1/2>u1/2',
    'g1/P>r2/1','r2/2>r3/1','r3/2>g1/M','r2/2>u1/3',
    'g1/P>u1/8','g1/M>u1/4','v1/V>v1-red/PLUG',
    'v1/COM>v1-black/PLUG','u1/1>rg/1','rg/2>rp/1',
    'rg/2>q1/G','rp/2>g1/M','g1/P>h1/X1',
    'h1/X2>q1/D','q1/S>g1/M'],
   roles=['+24V','SIGNAL','0V','SIGNAL','+24V','SIGNAL','0V',
    'SIGNAL','+24V','0V','MEASURE','MEASURE','SIGNAL','SIGNAL',
    'SIGNAL','0V','+24V','LOAD','0V'],
   colors=['#8b5a2b','#43a047','#111827','#43a047','#8b5a2b',
    '#43a047','#111827','#43a047','#8b5a2b','#111827',
    '#e53935','#111827','#43a047','#43a047','#43a047',
    '#111827','#8b5a2b','#8b5cf6','#111827'],
   originals=[
    '24 V besleme, B1 PTC ve 2 kΩ R1 alt bölücüsünü bul.',
    'R2/R3 10 kΩ üzerinden 12 V referansı LM358P pin 3 IN+ üzerinde göster.',
    'B1/2 → U1 pin 2 IN− ve U1 pin 8/4 besleme uçlarını doğrula.',
    'U1 pin 1 çıkışı, RG/RP 10 kΩ ve IRF540N Q1/G kontrol yolunu incele.',
    'G1/P → H1 → Q1/D-S → 0 V ana yük akım yolunu izle.',
    'PTC sıcaklığını 35 °C yap, karşılaştırıcı düşük ve H1 OFF durumunu kontrol et.',
    '65 °C yap, PTC direnci yükseldiğinde H1 ON yaklaşık 100 mA sonucunu gözlemle.',
    '35 °C ye dön, H1 OFF olduğunu gözlemle. Gerçek cihaz testi yaptığını iddia etme.'
   ],
   oldQuiz={question:'Sanal PTC ısı kontrollü devrede 65 °C olduğunda H1 neden açılır?',
    options:['PTC direnci artar, IN− düşer ve LM358P çıkışı Q1 gate ucunu sürer.',
     'PTC direnci azalır ve doğrudan H1 üzerinden akım geçirir.',
     'R2 ve R3 dirençleri fiziksel sıcaklık sensörüne dönüşür.'],
    why:'PTC artan sıcaklıkla artan dirençtir; bu bağlantıda 12 V referansına göre IN− düşmesi MOSFET kontrolünü açar.'},
   safety='Yalnız 24 V sanal PTC devresi; gerçek ürün, ısıl limit, eşik toleransı ve üretici donanım kabulü yapılmadı.',
   pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
   goodWire=(w,j)=>pair(w)===endpoints[j]&&w.role===roles[j]&&
    w.color===colors[j]&&typeof w.tutorialWhy==='string'&&w.tutorialWhy.length>10,
   unaccepted=x=>x===undefined||x===false,
   thermal=review.ptcThermalSwitch,
   valid=!!(l.title==='PTC ile sıcaklıkta çalışan devre'&&l.kind==='wiring'&&
    l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
    p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
    p.referenceOnly!==true&&p.components?.length===13&&p.wires?.length===19&&
    p.junctions?.length===0&&l.steps?.length===19&&l.materials?.length===13&&
    l.beginnerSteps?.length===8&&p.colorRoles?.['#8b5cf6']==='LOAD'&&
    p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
    p.components[0].dcVoltage===24&&
    !Object.hasOwn(p.components[1],'r25')&&!Object.hasOwn(p.components[1],'betaPerC')&&
    p.components[2].resistance===2000&&
    [4,5,9,10].every(j=>p.components[j].resistance===10000)&&
    p.components[6].meterPosition===4&&p.components[11].mq07PtcThermalSwitch===true&&
    p.components[12].resistance===240&&p.wires.every(goodWire)&&
    l.steps.every((s,j)=>pair(s)===endpoints[j]&&s.role===roles[j]&&
     s.color===colors[j]&&s.hint===p.wires[j].tutorialHint&&s.why===p.wires[j].tutorialWhy)&&
    l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&
     m.label===p.components[j].label&&typeof m.why==='string'&&m.why.length>12)&&
    l.beginnerSteps.every((s,j)=>s===originals[j])&&
    l.quiz?.question===oldQuiz.question&&l.quiz.answer===0&&
    l.quiz.options?.length===3&&l.quiz.options.every((s,j)=>s===oldQuiz.options[j])&&
    l.quiz.why===oldQuiz.why&&l.safety===safety&&
    review.noSubstitute===true&&review.mq07Batch==='001_200'&&
    review.componentIds?.length===9&&review.componentIds.every((v,j)=>v===[
     'arduino-bench-supply','sensor-ptc','resistor','lm358p-opamp-a',
     'resistor','resistor','unit-ut33d-plus','test-probe-red','test-probe-black'][j])&&
    review.titleTopologyIssue===null&&
    review.titleTopologyStatus==='PTC_THERMAL_LOADED_SWITCH_SOURCE_ALIGNED'&&
    thermal?.supplyV===24&&thermal.referenceV===12&&thermal.ptcR25Ohm===1000&&
    thermal.betaPerC===.025&&thermal.r1Ohm===2000&&
    thermal.nominalThresholdC===52.73&&thermal.gateDividerOhm?.[0]===10000&&
    thermal.gateDividerOhm?.[1]===10000&&thermal.loadOhm===240&&
    thermal.manufacturerCalibrated===false&&thermal.fullNodeSuiteExecuted===false&&
    review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
    review.independentPedagogicalAcceptance===false&&
    review.manufacturerCalibrationVerified===false&&
    unaccepted(review.simulationAcceptance)&&unaccepted(review.visualAcceptance)&&
    unaccepted(review.nativeDynamicAcceptance)&&
    unaccepted(review.manufacturerGeometryAccepted)&&
    unaccepted(review.physicalSafetyAccepted)&&
    l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.fullyRich===false&&
    l.practiceGuide?.physicalTestAccepted===false&&
    l.practiceGuide?.pedagogicalAcceptance===false&&
    l.practiceGuide?.steps?.length===8);
  if(!valid)throw Error('SC144 canonical PTC LM358P IRF540N thirteen-part nineteen-wire source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'PTC B1 sanal R25 1 kΩ ve 0,025/°C üstel katsayı: 35 °C yaklaşık 1,284 kΩ, 65 °C yaklaşık 2,718 kΩ.',
   'PTC sıcaklıkla direnci artar; G1 24 V / B1 üst kol ve 2 kΩ R1 alt kol ile U1/2 IN− gerilimi düşer.',
   '35 °C sensör IN− yaklaşık 14,62 V, 65 °C IN− yaklaşık 10,17 V; yönü NTC U1/3 IN+ dersinden farklıdır.',
   'R2 ve R3 10 kΩ referans bölücüsü LM358P U1 pin 3 IN+ üzerinde 12 V tutar.',
   'LM358P U1 1=OUT, 2=IN− sensör, 3=IN+ referans, 4=0 V, 8=V+ pinlerini ayırt et.',
   'Sanal eşik yaklaşık 52,73 °C: IN− 12 V altına inince U1/1 OUT yükselir; histerezis eklenmemiştir.',
   'U1/1 OUT → RG 10 kΩ → IRF540N Q1/G ve RP 10 kΩ → G1/M gate dönüşünü göster.',
   'MOSFET gate sıcak durumda yaklaşık 11 V; gerçek LM358P çıkış salınımı veya IRF540N termal garantisi değildir.',
   'G1/P → H1 240 Ω → Q1/D-S → 0 V yük yolu ayrı, sanal ON yaklaşık 100 mA olur.',
   '35→65→35 °C deneyinde H1 OFF→ON→OFF; soğutunca başlangıç durumuna döner.',
   'UT33D+ DCV kırmızı ve siyah sanal problarıyla OUT düğümünü ölç: temassız prob OL, gerçek aynı düğüm 0 V.',
   '19 terminal kablosunu tek tek kopar; ölçü aleti PLUG kablosu yük anahtarlamasını kesmek zorunda değildir.',
   'PTC sensör, R1/R2/R3 ve gate pull-down kopuklarında belirsiz yüzer girişin güvenli OFF olduğunu varsayma.',
   'PTC/ref/gate/drain şöntleri ve MOSFET D-S bypass kabul edilmiş öğretim topolojisi değildir.',
   'STOP/clear ve aynı now deneyini ardından Farklı Kaydet/parse ile tekrar aç; kaynak şablonunu koru.',
   'PTC toleransı, Schmitt histerezisi, LM358P çıkış kapasitesi, IRF540N termal, Windows/Edge, üretici ve bağımsız kabul NOT_RUN/REVIEW.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((step,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(step).replace('>',' → ')+
    ' ('+step.role+'). '+step.why),
    '35/65/35 °C PTC ve 12 V IN+ LM358 referansını karşılaştır; H1 OFF/ON/OFF gözle.',
    'R1 2 kΩ, RG/RP 10 kΩ gate ve H1 240 Ω yük yolunu ayrı kur.',
    'Temassız UNI-T probları OL, gerçek aynı düğüm 0 V; yanlış pin2/3 karşılaştırmayı ters çevirir.',
    '19 ayrı kopuk ve 21 şönt deneyi yap; yüzer girişleri fiziksel fail-safe sayma.',
    'STOP/clear, same-now, Farklı Kaydet/parse; gerçek üretici/Windows kabulü NOT_RUN.'],
   observations:['PTC sıcaklıkla artar, IN− 14,62 V→10,17 V düşer ve 12 V IN+ referansının altına iner.',
    'LM358 U1/1 OUT / RG/RP / Q1 gate yaklaşık 11 V; H1 sanal akımı 100 mA.',
    'Açık prob OL, gerçek aynı düğüm 0 V; 52,73 °C eşiği fiziksel emniyet sertifikası değildir.']};
  l.quiz={question:'PTC 35 °C’den 65 °C’ye ısıtılırken LM358P IN−/pin 2 ve IRF540N H1 sanal yükü nasıl değişir?',
   options:['PTC direnci 1,284 kΩ→2,718 kΩ artar; IN− 14,62→10,17 V ile sabit 12 V IN+ altına düşer ve H1 OFF→ON (~100 mA) olur.',
    'PTC sıcaklıkla düşer, IN+ pin 3 sensöre bağlıdır ve H1 her zaman OFF kalır.',
    'Bu sanal deney fiziksel LM358P/IRF540N termal ve Schmitt histerezis güvenliğini PASS onaylar.'],
   answer:0,why:'PTC/R1 2 kΩ bölücüsü ısınınca IN−/2 gerilimini düşürür; R2/R3 referansı IN+/3 12 V kalır. U1 OUT RG/RP gate bölücüsü ile Q1/H1 sanal yükünü çalıştırır.'};
  l.pedagogyReview={...review,version:'20261201-sc144-ptc-lm358-mosfet1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalSafetyAccepted:false,physicalAcceptance:false,windowsVisualAcceptance:false,
   independentPedagogicalAcceptance:false,manufacturerCalibrationVerified:false,
   manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC144_VIRTUAL_PTC_LM358_MOSFET_FLOATING_INPUT_NO_PHYSICAL_WINDOWS_ACCEPTANCE'};
 }
 // SC145: the K thermocouple is an authored six-terminal mV measurement,
 // not a relay controller or a calibrated 230 VAC wiring instruction.
 // Its same-ID conceptual outline and outline-029 donor stay separate.
 if(i===23&&(l.project?.components?.length>=6||
   l.project?.projectId==='tutorial-session-source-sensor-analog-apps-src-03'||
   review.titleTopologyStatus==='TC_K_CJC_MV_METER_SOURCE_ALIGNED')){
  const p=l.project,parts=[['tc','thermocouple','TC1'],
    ['ctl','temperature-controller','TIC1'],['g1','supply-1p','G1'],
    ['v1','unit-ut33d-plus','V1'],['v1-red','test-probe-red','PRV1'],
    ['v1-black','test-probe-black','PBV1']],
   routes=['tc/+>ctl/9','tc/−>ctl/10','g1/L>ctl/11','g1/N>ctl/12',
    'v1/V>v1-red/PLUG','v1/COM>v1-black/PLUG'],
   roles=['SIGNAL','SIGNAL','L1','N','MEASURE','MEASURE'],
   colors=['#43a047','#43a047','#e53935','#1e88e5','#e53935','#111827'],
   originals=[
    'Sanal TC+/TC− uçlarını ve ET4420 K sensör girişini tanımla.',
    'ET4420 yalnız gösterge modundadır; kontrol rölesi/yük kullanımı kapsam dışıdır.',
    'UT33D+ sanal DCV 200 mV ayarını, kırmızı VΩmA ve siyah COM kablolarını bul.',
    'Prob uçlarını sanal TC+ ve TC− hedeflerinde doğrula; mV ile °C birimlerini ayır.',
    'Sanal sıcaklığı 25 °C seç: referans 25 °C iken V1≈0 mV.',
    '100 °C seç: V1≈3,1 mV ve ET4420 PV≈100 °C.',
    '200 °C seç: V1≈7,1 mV ve ET4420 PV≈200 °C.',
    'Sanal probları tersle, sonra TC sensör bağlantısını aç/tersle; işaret ve hata durumunu karşılaştır.'
   ],
   originalQuiz={question:'Sanal K termokupl 100 °C ve soğuk birleşim 25 °C iken ne beklenir?',
    options:['UT33D+ yaklaşık +3,1 mV ölçer, ET4420 yaklaşık 100 °C gösterir.',
     'Termokupl direnci her zaman 10 kΩ olur.','Termokupl 100 VDC üretir.'],
    why:'Termokupl mV üretir; kontrolörün °C sıcaklık gösterimi mV ile aynı birim değildir.'},
   safety='Yalnız sanal yazılım termokupl ve kontrolör deneyi; gerçek elektrik, şebeke, üretici, ısıl veya donanım güvenlik kabulü yapılmaz.',
   pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
   accepted=x=>x===undefined||x===false,
   experiment=review.mq07ThermocoupleExperiment,
   valid=!!(l.title==='Termokupl uygulaması'&&l.kind==='wiring'&&
    l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
    p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
    p.referenceOnly!==true&&p.components?.length===6&&p.wires?.length===6&&
    p.junctions?.length===0&&l.steps?.length===6&&l.materials?.length===6&&
    l.beginnerSteps?.length===8&&
    p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
    p.components[0].thermocoupleType==='K'&&p.components[0].temperature===100&&
    p.components[0].coldJunction===25&&
    p.components[1].instrumentSettings?.input==='K'&&
    p.components[1].instrumentSettings?.supply==='UV'&&
    p.components[1].instrumentSettings?.displayOnly==='on'&&
    p.components[1].instrumentSettings?.set===150&&
    p.components[1].instrumentSettings?.filter===1&&
    p.components[3].meterPosition===1&&
    p.components[4].mq07ThermocoupleMeterProbe===true&&
    p.components[5].mq07ThermocoupleMeterProbe===true&&
    p.components[4].probeTarget?.c==='tc'&&p.components[4].probeTarget?.p==='+'&&
    p.components[5].probeTarget?.c==='tc'&&p.components[5].probeTarget?.p==='−'&&
    p.wires.every((w,j)=>pair(w)===routes[j]&&w.role===roles[j]&&
     w.color===colors[j]&&typeof w.tutorialWhy==='string'&&w.tutorialWhy.length>12)&&
    l.steps.every((s,j)=>pair(s)===routes[j]&&s.role===roles[j]&&
     s.color===colors[j]&&s.hint===p.wires[j].tutorialHint&&
     s.why===p.wires[j].tutorialWhy)&&
    l.materials.every((m,j)=>m.componentId===parts[j][0]&&
     m.typeId===parts[j][1]&&m.label===p.components[j].label&&
     typeof m.why==='string'&&m.why.length>12)&&
    l.beginnerSteps.every((s,j)=>s===originals[j])&&
    l.quiz?.question===originalQuiz.question&&l.quiz?.answer===0&&
    l.quiz.options?.length===3&&
    l.quiz.options.every((s,j)=>s===originalQuiz.options[j])&&
    l.quiz.why===originalQuiz.why&&l.safety===safety&&
    review.noSubstitute===true&&review.mq07Batch==='001_200'&&
    review.titleTopologyIssue===null&&
    review.titleTopologyStatus==='TC_K_CJC_MV_METER_SOURCE_ALIGNED'&&
    review.componentIds?.length===3&&review.componentIds.every((v,j)=>
     v===['thermocouple','temperature-controller','supply-1p'][j])&&
    experiment?.type==='K'&&experiment.coldJunctionC===25&&
    experiment.meterRangeV===.2&&experiment.onlyTargetProbeOptIn===true&&
    experiment.sourceV8Verified===true&&experiment.fullNodeSuiteExecuted===false&&
    experiment.manufacturerCalibrated===false&&
    review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
    review.independentPedagogicalAcceptance===false&&
    review.manufacturerCalibrationVerified===false&&
    ['simulationAcceptance','visualAcceptance','nativeDynamicAcceptance',
     'manufacturerGeometryAccepted','physicalSafetyAccepted'].every(k=>accepted(review[k]))&&
    l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.fullyRich===false&&
    l.practiceGuide.physicalTestAccepted===false&&
    l.practiceGuide.pedagogicalAcceptance===false&&
    l.practiceGuide.steps?.length===8);
  if(!valid)throw Error('SC145 canonical K termokupl six-part six-wire source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'TC1 K tipi termokupl iki ayrı milivolt ucu üretir: TC+/9 ile TC−/10; 230 V besleme bu sinyal terminallerine bağlanmaz.',
   'TIC1 ENDA ET4420 için G1/L → 11 ve G1/N → 12 görsel sanal beslemeyi; 9/10 ise pasif TC sensörünü gösterir.',
   'Soğuk birleşim 25 °C iken sıcak uç 25 °C: yaklaşık 0,000 mV. Bu geçerli sıfır ile temassız prob OL farklıdır.',
   'Sıcak uç 100 °C, coldJunction 25 °C: yaklaşık +3,096 mV; ET4420 PV 100 °C. mV ile °C aynı birim değildir.',
   'Sıcak uç 200 °C, soğuk birleşim 25 °C: yaklaşık +7,138 mV; ET4420 PV 200 °C.',
   'Soğuk birleşim sıcaklığı değişirse iki birleşim farkını yeniden karşılaştır; gerçek CJC veya NIST kalibrasyon sertifikası üretme.',
   'UNI-T UT33D+ V1/V → kırmızı PLUG, V1/COM → siyah PLUG iki ayrı MEASURE kablosudur.',
   'Kırmızı prob TC+ ve siyah TC− ucunda +mV; hedefleri tersleyince −mV, iki gerçek uç aynı noktadaysa 0 mV görünür.',
   'Kırmızı veya siyah prob hedeften ayrılırsa OL; açık TC 9/10 bağlantısı kontrolörde sıcaklık yerine sensör hatasıdır.',
   'G1 L veya N beslemesi ayrılırsa ET4420 besleme hatası verir; pasif termokuplun sanal mV potansiyeli bundan ayrı kalır.',
   'TC+/TC− kısa devre veya TC–230 V köprüsü mV ölçüm deneyi değildir; editör bunları reddeder.',
   'ET4420 yalnız displayOnly: röle, SSR, yük sürme veya sıcaklık emniyet kontrolü bu sanal deneyde yoktur.',
   'Altı terminal kablosunu sırayla koparıp ölçüm ve ekran hata ayrımını gözle; sonra aynı now ve STOP/clear dene.',
   'Hazır kaynağı değiştirme; Farklı Kaydet ile kişisel kopyada terminal, prob ve 25→100→200→25 °C çevrimini tekrarla.',
   '230 V gerçek şebeke, üretici ET4420/TC kalibrasyonu, fiziksel CJC ve izolasyon, Windows/Edge ve bağımsız kabul NOT_RUN/REVIEW.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((s,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(s).replace('>',' → ')+
    ' ('+s.role+'). '+s.why),
    'K tipi sıcak 25/100/200°C, soğuk 25°C: UNI-T yaklaşık 0/3,096/7,138 mV, ET4420 °C PV.',
    'TC 9/10 ve AC 11/12 farklı alan; tüm yanlış şöntleri ve ters probu ayrı dene.',
    'Temassız prob OL; gerçek sıcak=soğuk veya iki geçerli aynı düğümde 0 mV.',
    'Altı kabloyu tek tek kopar; sensör/şebeke/gösterge/ölçüm sonuçlarını ayır.',
    'STOP/clear, same-now ve Farklı Kaydet/parse; fiziksel ve Windows kabulü NOT_RUN.'],
   observations:['TC+/9 ve TC−/10 milivolt, 11/12 AC görüntüsel güç alanıdır.',
    '25→100→200°C ET4420 PV 25→100→200°C; voltmetre 0→3,096→7,138 mV.',
    'Kopuk prob OL, açık TC/kontrolör beslemesi hata; fiziksel güvenlik garantisi yok.']};
  l.quiz={question:'K tipi termokupl 100 °C ve soğuk birleşim 25 °C iken UNI-T/ET4420 ve kopuk prob nasıl ayrılır?',
   options:['Sanal TC+− yaklaşık +3,096 mV; ET4420 PV yaklaşık 100 °C, kopuk prob OL; displayOnly röle/SSR sürmez.',
    'ET4420 yaklaşık 3,096 °C gösterir, termokupl 100 V üretir ve kopuk prob gerçek 0 mV ölçer.',
    'TC 9/10 girişini 230 V 11/12 ile birleştirmek gerçek üretici ve CJC emniyet PASS anlamına gelir.'],
   answer:0,why:'K termokupl sıcak/soğuk birleşim farkı mV üretir; ET4420 yalnız °C PV gösterir, ayrık prob OL verir ve displayOnly yük kontrolü değildir.'};
  l.pedagogyReview={...review,version:'20261201-sc145-thermocouple-mv1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalAcceptance:false,physicalSafetyAccepted:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,
   manufacturerCalibrationVerified:false,manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC145_VIRTUAL_K_TC_CJC_DISPLAY_NO_PHYSICAL_WINDOWS_ACCEPTANCE'};
 }
 // SC146: the authored three-lead PT100 is a resistance-temperature display,
 // not a thermocouple mV source or a validated mains-connected safety device.
 // Its same-ID conceptual outline and outline-025 donor remain independent.
 if(i===24&&(l.project?.projectId==='tutorial-session-source-sensor-analog-apps-src-04'||
    review.titleTopologyStatus==='PT100_THREE_WIRE_VIRTUAL_TERMINAL_ALIGNED'||
    l.project?.components?.some(c=>c.id==='pt'&&c.typeId==='sensor-pt100')||
    l.kind==='wiring'&&l.project?.tutorialLesson?.id===id)){
  const p=l.project,parts=[
    ['pt','sensor-pt100','B1','PT100 · 3 telli',
     'Fiziksel büyüklüğü veya konumu algılayıp elektriksel bilgiye dönüştüren algılama elemanıdır.'],
    ['ctl','temperature-controller','TIC1','ENDA ET4420',
     'Bu eleman ders başlığındaki gerçek işlevi doğrudan göstermek için seçildi.'],
    ['g1','supply-1p','G1','230 VAC besleme',
     'Devrenin çalışması için gerekli elektrik enerjisini sağlar.']],
   routes=['pt/A>ctl/10','pt/B1>ctl/8','pt/B2>ctl/9','g1/L>ctl/11','g1/N>ctl/12'],
   roles=['SIGNAL','SIGNAL','SIGNAL','L1','N'],
   colors=['#43a047','#43a047','#43a047','#e53935','#1e88e5'],
   originals=[
    'Sanal PT100 üzerinde A tek uç ve B1/B2 ortak taraf uçlarını ayırt et.',
    'Üç ayrı sanal sensör sinyal yolunun ET4420 farklı girişlerine ulaştığını gör.',
    'ET4420 sanal PT100 seçimini ve yalnız gösterge modunu doğrula.',
    '0 °C sıcaklıkta ideal 100 Ω ve PV≈0 °C sonucunu denetle.',
    '25 °C sıcaklıkta ideal 109,73 Ω ve PV≈25 °C sonucunu denetle.',
    '100 °C sıcaklıkta ideal 138,51 Ω ve PV≈100 °C sonucunu denetle.',
    'Sanal B1/B2 eşdeğer uçlarını yer değiştir: sonuç korunmalıdır.',
    'Yalnız yazılımda herhangi bir RTD telini kopart veya yanlış girişle eşleştir: kontrolör hata göstermelidir; fiziksel kablo telafisi onaylı değildir.'
   ],
   originalQuiz={
    question:'3 telli sanal PT100 ölçümünde hangi ifade doğrudur?',
    options:['0 °C için yaklaşık 100 Ω olur; üç ayrı tel doğruysa ideal sıcaklık PV okunur.',
     'PT100 ısı artınca sıfır direnç olur.',
     'PT100 termokupl gibi aynı sensör mV gerilimini üretir.'],
    why:'PT100 bir direnç sıcaklık sensörüdür. Yazılım ayrı üç kabloyu denetler ama gerçek kablo telafisi yapmaz.'},
   safety='Yalnız sanal PT100 ölçüm ve sıcaklık görüntüleme deneyidir; gerçek enerjili şebeke/donanım bağlantısı ve üretici fiziksel kabulü yoktur.',
   pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
   accepted=x=>x===undefined||x===false,
   model=review.mq07Pt100ThreeWire,
   valid=!!(l.title==='PT100 uygulaması'&&l.kind==='wiring'&&
    l.workspaceMode==='control'&&p?.workspaceMode==='control'&&
    p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&
    p.referenceOnly!==true&&p.components?.length===3&&p.wires?.length===5&&
    p.junctions?.length===0&&l.steps?.length===5&&l.materials?.length===3&&
    l.beginnerSteps?.length===8&&
    p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&
      c.ref===parts[j][2]&&c.label===parts[j][3])&&
    p.components[0].temperature===25&&
    p.components[1].mq07Pt100ThreeWireInput===true&&
    p.components[1].instrumentSettings?.input==='PT100'&&
    p.components[1].instrumentSettings?.supply==='UV'&&
    p.components[1].instrumentSettings?.displayOnly==='on'&&
    p.components[1].instrumentSettings?.set===150&&
    p.components[1].instrumentSettings?.filter===1&&
    p.wires.every((w,j)=>pair(w)===routes[j]&&w.role===roles[j]&&
     w.color===colors[j]&&typeof w.tutorialWhy==='string'&&w.tutorialWhy.length>12)&&
    l.steps.every((s,j)=>pair(s)===routes[j]&&s.role===roles[j]&&
     s.color===colors[j]&&s.hint===p.wires[j].tutorialHint&&
     s.why===p.wires[j].tutorialWhy)&&
    l.materials.every((m,j)=>m.componentId===parts[j][0]&&
     m.typeId===parts[j][1]&&m.label===p.components[j].label&&
     m.why===parts[j][4])&&
    l.beginnerSteps.every((s,j)=>s===originals[j])&&
    l.quiz?.question===originalQuiz.question&&l.quiz?.answer===0&&
    l.quiz.options?.length===3&&l.quiz.options.every((s,j)=>s===originalQuiz.options[j])&&
    l.quiz.why===originalQuiz.why&&l.safety===safety&&
    review.noSubstitute===true&&review.mq07Batch==='001_200'&&
    review.titleTopologyIssue===null&&
    review.titleTopologyStatus==='PT100_THREE_WIRE_VIRTUAL_TERMINAL_ALIGNED'&&
    review.componentIds?.length===3&&review.componentIds.every((v,j)=>v===parts[j][1])&&
    model?.nominalOhmAt0C===100&&model.leadCount===3&&
    model.explicitWirePresenceChecked===true&&model.physicalLeadCompensationVerified===false&&
    model.isolatedNativeSourceVerified===true&&model.fullNodeSuiteExecuted===false&&
    review.physicalAcceptance===false&&review.windowsVisualAcceptance===false&&
    review.independentPedagogicalAcceptance===false&&
    review.manufacturerCalibrationVerified===false&&
    ['simulationAcceptance','visualAcceptance','nativeDynamicAcceptance',
     'manufacturerGeometryAccepted','physicalSafetyAccepted'].every(k=>accepted(review[k]))&&
    l.practiceGuide?.virtualOnly===true&&l.practiceGuide?.fullyRich===false&&
    l.practiceGuide.physicalTestAccepted===false&&
    l.practiceGuide.pedagogicalAcceptance===false&&l.practiceGuide.steps?.length===8);
  if(!valid)throw Error('SC146 canonical PT100 three-part five-wire source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,
   'PT100 B1 sensöründe A tek uçtur, B1/B2 aynı RTD tarafını temsil eder; üç ayrı tel TIC1 10/8/9 girişine gider.',
   'Sanal G1/L → TIC1/11 ve G1/N → TIC1/12 güç yolları, PT100 üç SIGNAL ucundan ayrıdır.',
   '0 °C ideal RTD=100 Ω ve PV≈0 °C; sensör direncini termokupl mV gerilimiyle karıştırma.',
   '25 °C ideal RTD≈109,734656 Ω ve PV≈25 °C; üç telli gerçek kurşun direnç telafisi modellenmez.',
   '100 °C ideal RTD≈138,5055 Ω ve PV≈100 °C; gerçek kalibrasyon veya üretici toleransı onaylı değildir.',
   'B1/B2 sensör uçlarını ET4420 8/9 arasında meşru biçimde değiştir; sonuç yine aynı olmalıdır.',
   'PT100 A, B1, B2, L ve N kablolarını tek tek çıkar; kontrolör giriş veya besleme hatasını ayrı gösterir.',
   'PT100 A/B1/B2 kablolarını birbirine ya da 230 V L/N ağına köprülemek üç ayrı ölçüm hattı deneyi değildir.',
   'ET4420 yalnız displayOnly modunda PV gösterir; röle, SSR, yük veya sıcaklık emniyet döngüsü çalıştırmaz.',
   'Aynı now içinde 0→25→100→25 °C değişimini, STOP/clear ve Farklı Kaydet ile kişisel kopyayı karşılaştır.',
   'Sanal G1 görüntüsel 230 VAC beslemedir; gerçek şebeke bağlama, hat kompanzasyonu, Windows/Edge ve fiziksel/bağımsız kabul NOT_RUN/REVIEW.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,
   steps:[...l.steps.map((s,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(s).replace('>',' → ')+
     ' ('+s.role+'). '+s.why),
    '0/25/100 °C sanal PT100 dirençleri 100/109,735/138,5055 Ω; ET4420 yalnız °C PV gösterir.',
    'B1 ve B2 sensör tarafında eşdeğerdir; 8/9 girişinde değiştirilebilir ama tel köprüsü ayrı değildir.',
    'Üç RTD sinyal ucu 230 VAC L/N beslemesinden kesin ayrıdır; köprüyü editörde deneme.',
    'Beş kablonun her birini ayrı koparıp sensör/besleme hatası, same-now ve STOP/clear durumlarını incele.',
    'Farklı Kaydet ve parse yalnız düzenlenebilir kopyada; fiziksel telafiyi/Windows testini PASS sayma.'],
   observations:['A→10, B1→8, B2→9 üç SIGNAL; L→11 faz ve N→12 nötr güç terminalidir.',
    'İdeal 0→25→100 °C 100→109,735→138,5055 Ω ve PV 0→25→100 °C.',
    'Kopuk/şönt RTD girişi hata; displayOnly gerçek SSR/röle veya üretici güvenlik sertifikası değildir.']};
  l.quiz={question:'Sanal 3 telli PT100 için 0/25/100 °C dirençleri ve TIC1 girişleri hangisidir?',
   options:['100/109,735/138,5055 Ω; A→10, B1→8, B2→9, TIC1 yalnız PV gösterir.',
    '0/3,096/7,138 mV; PT100 bir K termokupldur ve 9/10 tek başına yeterlidir.',
    'PT100 A/B1/B2 uçlarını L/N 230 V terminallerine kısa bağlamak üretici emniyet kabulüdür.'],
   answer:0,why:'PT100 direnç temellidir: 0/25/100 °C için ideal 100/109,735/138,5055 Ω. B1/B2 eşdeğer RTD tarafı olsa da üç tel ayrı kalır; ET4420 displayOnly, fiziksel hat telafisi veya üretici kabulü değildir.'};
  l.pedagogyReview={...review,version:'20261201-sc146-pt100-three-wire1',
   componentIds:parts.map(x=>x[1]),codeImplemented:true,
   simulationAcceptance:false,visualAcceptance:false,nativeDynamicAcceptance:false,
   physicalAcceptance:false,physicalSafetyAccepted:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,
   manufacturerCalibrationVerified:false,manufacturerGeometryAccepted:false};
  l.learningSupport={...l.learningSupport,nonWorkingDiagramWarning:false,
   nativeAcceptanceRequired:true,
   nativeReviewReason:'SC146_VIRTUAL_PT100_3WIRE_NO_LEAD_COMPENSATION_PHYSICAL_WINDOWS_ACCEPTANCE'};
 }
 // SC147: only the authored LM35 source, never the old conceptual outline.
 if(i===25&&(l.project?.projectId==='tutorial-session-source-'+id||
    review.titleTopologyStatus==='LM35_5V_ANALOG_ADC_SOURCE_ALIGNED'||
    l.project?.components?.some(c=>c.id==='s1'&&c.mq07Lm35Model===true)||
    l.kind==='wiring'&&l.project?.tutorialLesson?.id===id)){
  const p=l.project,parts=[['ps','arduino-bench-supply','G1'],['s1','arduino-lm35','B1'],['u1','arduino-uno','ARD1']],
   routes=['ps/P>s1/VCC','ps/M>s1/GND','ps/P>u1/5V','ps/M>u1/GND','s1/AO>u1/A0'],
   roles=['DC+','0V','DC+','0V','SIGNAL'],colors=['#8b5a2b','#111827','#8b5a2b','#111827','#43a047'],
   pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p,
   model=review.mq07Lm35Arduino,sketch='int adc=0;float voltage=0;float tempC=0;void setup(){}void loop(){adc=analogRead(A0);voltage=adc*5.0/1023.0;tempC=voltage*100.0;delay(1);}',
   flags=['physicalAcceptance','simulationAcceptance','visualAcceptance','windowsVisualAcceptance','independentPedagogicalAcceptance','manufacturerCalibrationVerified','physicalSafetyAccepted','nativeDynamicAcceptance','manufacturerGeometryAccepted'],
   canonicalTeaching=["Yalnız sanal 5 V LM35 sıcaklık ölçümü: sensör 10 mV/°C analog gerilim üretir ve Arduino UNO A0 üzerinde 10-bit analogRead ile sıcaklık hesaplanır.","Sadece sanal Arduino laboratuvarı: G1 5 VDC masa kaynağı P/+ ucu LM35 VCC ve UNO 5V ucuna, G1 M/0 V ucu LM35 GND ve UNO GND ucuna bağlanır. Sensör AO/OUT terminali UNO A0 analog girişine ayrı bir kabloyla bağlıdır. Yalnız bu dersteki MQ07 LM35 sayısal modelinde çıkış gerilimi Vout=temperature(°C)×0,010 V olarak hesaplanır; eğitim aralığı 0–125 °C, ADC referansı 5,00 V, beklenen ADC kodu round(Vout/5×1023). 0 °C→0 V→0, 25 °C→0,25 V→51, 50 °C→0,50 V→102, 100 °C→1,00 V→205, 125 °C→1,25 V→256. UNO sketch analogRead(A0) değerini adc değişkeninde tutar; voltage=adc×5/1023, tempC=voltage×100 ile yaklaşık sıcaklığı hesaplar. Arduino kodu A0 ADC kuantalaması nedeniyle hesaplanan sıcaklık ideal sensör ayarından biraz farklı olabilir. G1 sanal 5 V besleme, VCC ya da GND bağlantısı hatalıysa LM35 analog sıcaklık modeli enerjisiz sayılır ve ADC 0 okur; AO–A0 kablosu koparsa A0 kaynaktan veri alamaz. Sensor arayüzündeki arduinoValue değeri bu ders için °C sıcaklıktır, ham ADC kodu DEĞİLDİR. Başka Arduino temperature sensörleri veya normal analog modül ADC davranışları değiştirilmez. Sensörün gerçek akım sınırlaması, ADC gürültüsü, besleme toleransı, üretici sıcaklık doğruluğu, uç termal kayıpları ve donanım kalibrasyonu modellenmemiştir. Bu yalnız bilgisayar simülasyonudur; fiziksel elektrik devresi kurulum yönergesi değildir.","Sanal LM35 sıcaklığının 10 mV/°C gerilimine ve UNO 10 bit A0 ADC sayısına dönüşmesini, ortak 5 V referansın zorunluluğunu ve açık AO/VCC/GND kablosundaki sıfır ölçümünü ayırmak.",["Sanal 5 VDC G1 kaynağının +/0 V hatlarını LM35 VCC/GND ve UNO 5V/GND ile karşılaştır.","LM35 AO/OUT kablosunun gerçek UNO A0 girişine bağlı olduğunu göster.","Arduino sketch içinde analogRead(A0), adc, voltage ve tempC değişkenlerini incele.","LM35 arduinoValue ayarını 0 °C seç ve 0 V / ADC 0 okunduğunu gözle.","25 °C seç, 0,25 V ve ADC yaklaşık 51 değerini karşılaştır.","50 °C seç, 0,50 V ve ADC yaklaşık 102 değerini karşılaştır.","100 °C seç, 1,00 V ve ADC yaklaşık 205 değerini karşılaştır.","Yalnız yazılım içinde AO, VCC ya da GND kablosunu ayır; ADC’nin ölçümü neden kaybettiğini ve bunun gerçek ürün kalibrasyonu olmadığını açıkla."],"Sanal LM35 25 °C ve UNO 5 V ADC referansındayken doğru A0 okuması nedir?",["Yaklaşık 0,25 V ve ADC kodu 51.","Yaklaşık 25 V ve ADC kodu 1023.","Sıcaklık direnç gibi 25 Ω olur."],0,"LM35 sanal modeli 10 mV/°C, UNO A0 5 V / 1023 kod ölçeklemesi kullanır.","Yalnız yazılım sanal 5 V Arduino/LM35 deneyi. Gerçek donanım, üretici kalibrasyonu veya fiziksel güvenlik kabulü yapılmadı.",[["ps","arduino-bench-supply","5 VDC kaynak","Devrenin çalışması için gerekli elektrik enerjisini sağlar."],["s1","arduino-lm35","LM35","Başlığın anlattığı gerçek eleman veya kavramı başka bir cihazla karıştırmadan doğrudan temsil eder."],["u1","arduino-uno","Arduino UNO R3","Başlığın anlattığı gerçek eleman veya kavramı başka bir cihazla karıştırmadan doğrudan temsil eder."]],[["+5 V → LM35 VCC","LM35 sensör beslemesidir.","1.5"],["0 V → LM35 GND","Sensör referansıdır.","1.5"],["+5 V → UNO 5V","UNO ve sensör aynı 5 V kaynağı paylaşır.","1.5"],["0 V → UNO GND","Ortak analog referanstır.","1.5"],["LM35 OUT → A0","10 mV/°C analog sıcaklık sinyali A0 girişinde okunur.","1.5"]],["5 VDC kaynak","LM35","Arduino UNO R3"]],
   teachingMatches=JSON.stringify([l.summary,l.explanation,l.learningGoal,l.beginnerSteps,l.quiz?.question,l.quiz?.options,l.quiz?.answer,l.quiz?.why,l.safety,l.materials?.map(m=>[m.componentId,m.typeId,m.label,m.why]),p?.wires?.map(w=>[w.tutorialHint,w.tutorialWhy,w.size]),p?.components?.map(c=>c.label)])===JSON.stringify(canonicalTeaching),
   valid=teachingMatches&&l.kind==='wiring'&&l.workspaceMode==='arduino'&&p?.workspaceMode==='arduino'&&p.projectId==='tutorial-session-source-'+id&&p.tutorialLesson?.id===id&&p.referenceOnly!==true&&p.components?.length===3&&p.wires?.length===5&&p.junctions?.length===0&&l.steps?.length===5&&l.materials?.length===3&&l.beginnerSteps?.length===8&&
    p.components.every((c,j)=>c.id===parts[j][0]&&c.typeId===parts[j][1]&&c.ref===parts[j][2])&&
    p.components[0].dcVoltage===5&&p.components[1].mq07Lm35Model===true&&p.components[1].arduinoValue===25&&p.components[2].arduinoSketch===sketch&&
    p.colorRoles?.['#8b5a2b']==='DC+'&&p.wires.every((w,j)=>pair(w)===routes[j]&&w.role===roles[j]&&w.color===colors[j]&&!w.mechanical&&!w.probeLead)&&
    l.steps.every((w,j)=>pair(w)===routes[j]&&w.role===roles[j]&&w.color===colors[j]&&w.hint===p.wires[j].tutorialHint&&w.why===p.wires[j].tutorialWhy)&&
    l.materials.every((m,j)=>m.componentId===parts[j][0]&&m.typeId===parts[j][1]&&m.label===p.components[j].label)&&
    review.noSubstitute===true&&review.mq07Batch==='001_200'&&review.titleTopologyStatus==='LM35_5V_ANALOG_ADC_SOURCE_ALIGNED'&&review.titleTopologyIssue===null&&review.componentIds?.length===3&&review.componentIds.every((v,j)=>v===parts[j][1])&&
    model?.supplyV===5&&model.referenceV===5&&model.millivoltPerC===10&&model.adcBits===10&&model.temperatureMinC===0&&model.temperatureMaxC===125&&model.physicalCalibrated===false&&model.fullNodeSuiteExecuted===false&&model.voltageAndGndWiresChecked===true&&model.sourceV8ScenariosPassed===10&&
    flags.every(k=>review[k]===undefined||review[k]===false)&&l.practiceGuide?.virtualOnly===true&&l.practiceGuide.fullyRich===false&&l.practiceGuide.physicalTestAccepted===false&&l.practiceGuide.pedagogicalAcceptance===false&&l.topicReview?.simulationAcceptance===false&&l.topicReview?.visualAcceptance===false&&l.quiz?.answer===0;
  if(!valid)throw Error('SC147 canonical LM35 three-part five-wire source or acceptance changed; review required');
  l.beginnerSteps=[...l.beginnerSteps,'125 °C sanal üst sınırda 1,25 V ve ADC 256 gözle.','AO/A0 ile 5 V veya 0 V hatlarını birleştirme; sanal ölçüm geçersiz olur.','Beş ayrı hattı tek tek aç; ADC 0 ile geçerli 0 °C ölçümünü geçerlilik uyarısından ayır.','Bu ideal yazılım modeli gerçek sensör ve ADC kalibrasyonu, Windows/Edge veya fiziksel güvenlik kabulü değildir.'];
  l.practiceGuide={...l.practiceGuide,fullyRich:true,steps:[...l.steps.map((s,j)=>'Kaynak bağlantısı '+(j+1)+': '+pair(s).replace('>',' → ')+' ('+s.role+'). '+s.why),'0/25/50/100/125 °C: ADC 0/51/102/205/256.','AO/A0 şöntü veya beş kablodan biri açık ise ADC geçersiz; 0 °C ile aynı değildir.','Farklı Kaydet ile düzenlenebilir kopyada dene; fiziksel kabul yok.']};
  l.pedagogyReview={...review,version:'20261202-sc147-lm35-virtual1',...Object.fromEntries(flags.map(k=>[k,false]))};
  l.learningSupport={...l.learningSupport,nativeAcceptanceRequired:true,visualAcceptanceRequired:true,nativeReviewReason:'SC147_VIRTUAL_LM35_NO_PHYSICAL_WINDOWS_ACCEPTANCE'};
 }
}
L._next50Guidance=true;
})(typeof window==='undefined'?globalThis:window);

/* BATCH13: supplemental engineering guidance; original textbook page not independently verified. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._batch13Supplement)return;const records=[{"id":"electronic-component-basics-outline-001","title":"1.1. ARIZA ARAMA YÖNTEMLERİ","quiz":{"question":"Bir cihaz hiç çalışmıyor. İlk güvenli yaklaşım hangisidir?","options":["Belirtiyi kaydedip enerjisiz ön inceleme yapmak","Rastgele eleman değiştirmek","Koruma elemanını köprülemek"],"answer":0,"why":"Belirti ile kök neden farklıdır; sistematik eleme gereksiz değişimi önler."},"steps":["Arıza belirtisini ve normal beklenen davranışı ayrı yaz.","Olası nedenleri besleme, bağlantı ve işlev bloklarına ayır.","Enerjisiz kontrol bulgularını kaydet; canlı ölçüm gerektiren işleri yetkili kişiye bırak."],"previousQuiz":{"question":"“1.1. ARIZA ARAMA YÖNTEMLERİ” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Başlıktaki işlevi, ekrandaki cihaz sayısı ve kablo sayısı ile karşılaştır.","Kavram: Arıza arama yöntemleri, belirtiler ve güvenli ön değerlendirme ile uygun ölçümün ayrı aşamalar olduğunu gösterir.","Burada prob uçları yalnız multimetreye takılıdır; arızalı devre, ölçüm noktası ve sonuç yoktur.","Gösterilmeyen çalışma, ölçüm veya fiziksel emniyet için PASS verme."]},{"id":"electronic-component-basics-outline-002","title":"1.1.1. Arıza Tespiti","quiz":{"question":"Aynı arıza belirtisi iki farklı sebepten oluşabilir mi?","options":["Evet, ölçüm ve karşılaştırma ile ayrıştırılır","Hayır, belirti tek başına kesin tanıdır","Her durumda sigorta arızalıdır"],"answer":0,"why":"Ölçülen değer ancak beklenen değer ve çalışma koşuluyla birlikte anlamlıdır."},"steps":["Normal ve arızalı durum için karşılaştırma tablosu oluştur.","Ölçüm noktasını ve beklenen değeri belirle.","Bulguyla desteklenmeyen nedeni kesin arıza olarak işaretleme."],"previousQuiz":{"question":"“1.1.1. Arıza Tespiti” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Başlıktaki işlevi, ekrandaki cihaz sayısı ve kablo sayısı ile karşılaştır.","Kavram: Arıza tespiti gözlem ve karşılaştırılabilir veri gerektirir.","Yalnız ölçüm araçları ve iki prob fişi bulunur; gerçek arıza veya arıza tespit sonucu yoktur.","Gösterilmeyen çalışma, ölçüm veya fiziksel emniyet için PASS verme."]},{"id":"electronic-component-basics-outline-003","title":"1.1.1.1. Arızanın Ön Kontrolleri ve Çalışmaları","quiz":{"question":"Direnç ölçümünden önce hangi koşul sağlanır?","options":["Enerji kesilir ve depolanmış enerji güvenli şekilde giderilir","Devre maksimum gerilimde çalıştırılır","Multimetre akım konumunda bağlanır"],"answer":0,"why":"Ohm ölçümü cihazın kendi test akımını kullanır; harici gerilim ölçümü geçersiz ve tehlikeli yapabilir."},"steps":["Görsel ön kontrolde gevşek bağlantı ve hasar işaretlerini ayır.","Enerjisizliği uygun yöntemle doğrulat.","Ölçü aletinin fonksiyonunu ve prob girişlerini kontrol et."],"previousQuiz":{"question":"“1.1.1.1. Arızanın Ön Kontrolleri ve Çalışmaları” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Başlıktaki işlevi, ekrandaki cihaz sayısı ve kablo sayısı ile karşılaştır.","Kavram: Ön kontrol, işlev denemesinden farklı bir hazırlık ve uygunluk incelemesidir.","Kartta gerçek donanım ön kontrolü, kusur kaydı ve emniyet doğrulaması yapılmaz.","Gösterilmeyen çalışma, ölçüm veya fiziksel emniyet için PASS verme."]},{"id":"electronic-component-basics-outline-004","title":"1.1.1.2. Elektronik Malzeme Testleri","quiz":{"question":"Devre içindeki bir direncin ölçümü neden nominalden düşük çıkabilir?","options":["Paralel akım yolları ölçümü etkileyebilir","Direnç birimi volt olduğu için","Her düşük değer kısa devre kanıtıdır"],"answer":0,"why":"Devre içi ölçüm eşdeğer direnci gösterebilir; tek eleman sonucu olmayabilir."},"steps":["Elemanın türü ve nominal değerini belirle.","Enerjisiz devrede paralel yolları düşün.","Gerekirse yetkili gözetiminde izole eleman ölçümüyle karşılaştır."],"previousQuiz":{"question":"“1.1.1.2. Elektronik Malzeme Testleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Başlıktaki işlevi, ekrandaki cihaz sayısı ve kablo sayısı ile karşılaştır.","Kavram: Elektronik eleman testi elemanın türüne özgü beklenti ve karşılaştırmalı ölçüm gerektirir.","Test edilen bileşen, ölçülen uç, kademe veya ölçüm sonucu gösterilmez.","Gösterilmeyen çalışma, ölçüm veya fiziksel emniyet için PASS verme."]},{"id":"electronic-component-basics-outline-005","title":"1.1.2. Arıza Giderme Yöntemleri","quiz":{"question":"Bir eleman değiştirildikten sonra arıza giderildi demek için ne gerekir?","options":["Kök neden ve güvenli işlev doğrulaması","Sadece yeni elemanın görünmesi","Arıza kaydını silmek"],"answer":0,"why":"Değişim tek başına kalıcı çözüm kanıtı değildir; aynı arızanın tekrarlama nedeni araştırılır."},"steps":["İlk belirti ve yapılan düzeltmeyi eşleştir.","Koruma ve bağlantı koşullarını yeniden kontrol ettir.","Kontrollü işlev doğrulamasını ve kalan belirsizlikleri kaydet."],"previousQuiz":{"question":"“1.1.2. Arıza Giderme Yöntemleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Başlıktaki işlevi, ekrandaki cihaz sayısı ve kablo sayısı ile karşılaştır.","Kavram: Arıza giderme, nedenin belirlenmesi ve düzeltmenin güvenli olarak yeniden doğrulanmasını içerir.","Tamir edilmiş eleman, önce/sonra ölçümü veya düzeltme başarı kanıtı bu kartta yoktur.","Gösterilmeyen çalışma, ölçüm veya fiziksel emniyet için PASS verme."]},{"id":"electronic-component-basics-outline-088","title":"2.1.1. Dirençler","quiz":{"question":"6 V gerilim altında ideal 300 Ω dirençten ne kadar akım geçer?","options":["20 mA","2 A","1800 A"],"answer":0,"why":"I=V/R=6/300=0,02 A; güç 0,12 W olur."},"steps":["Gerilim ve direnci birimleriyle yaz.","Ohm yasasıyla akımı hesapla.","P=VI ile güç kaybını hesapla; gerçek eleman gücü ayrıca seçilir."],"previousQuiz":{"question":"“2.1.1. Dirençler” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-089","title":"2.1.2. Direnç Birimleri ve Dönüşümleri","quiz":{"question":"4,7 kΩ kaç ohmdur?","options":["4700 Ω","47 Ω","4700000 Ω"],"answer":0,"why":"k çarpanı 1000, M çarpanı 1000000 değerindedir."},"steps":["4,7 kΩ değerini ohma dönüştür.","0,0047 MΩ ile karşılaştır.","Ölçü aleti ekranındaki birimi sayıyla birlikte kaydet."],"previousQuiz":{"question":"“2.1.2. Direnç Birimleri ve Dönüşümleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-090","title":"2.1.3. Direnç Çeşitleri","quiz":{"question":"Sıcaklıkla değişen direnç hangi eleman ailesindedir?","options":["Termistör","Sabit ideal direnç","Sigorta"],"answer":0,"why":"NTC ve PTC dirençlerinin sıcaklığa bağlı davranışı farklıdır."},"steps":["Sabit direnç, potansiyometre ve termistörü işlevlerine göre ayır.","NTC ile PTC değişim yönünü karşılaştır.","Gerçek elemanda katalog eğrisi olmadan kesin değer öngörme."],"previousQuiz":{"question":"“2.1.3. Direnç Çeşitleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-092","title":"2.1.5. Direnç Renk Kodları","quiz":{"question":"Dört bantlı sarı-mor-kırmızı-altın direncin nominal değeri nedir?","options":["4,7 kΩ ±%5","470 Ω ±%10","47 kΩ ±%1"],"answer":0,"why":"İlk iki bant 4 ve 7, çarpan 100, tolerans ±%5: 4465–4935 Ω."},"steps":["Tolerans bandını tanı ve okuma yönünü belirle.","47×100 hesabını yap.","Tolerans aralığını hesaplayıp enerjisiz ölçümle karşılaştır."],"previousQuiz":{"question":"“2.1.5. Direnç Renk Kodları” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-093","title":"2.1.6. Direnç Bağlantıları","quiz":{"question":"100 Ω ve 200 Ω paralel bağlanırsa eşdeğer direnç kaçtır?","options":["Yaklaşık 66,7 Ω","300 Ω","150 Ω"],"answer":0,"why":"Paralelde 1/R=1/100+1/200; sonuç en küçük dirençten küçüktür."},"steps":["Seri bağlantı için 300 Ω hesapla.","Paralel bağlantı için 66,7 Ω hesapla.","Aynı gerilimde paralel toplam akımın neden arttığını açıkla."],"previousQuiz":{"question":"“2.1.6. Direnç Bağlantıları” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-096","title":"6.3.1.1. Termistörler","quiz":{"question":"NTC sıcaklığı arttığında direnci genellikle nasıl değişir?","options":["Azalır","Artar","Her zaman sabit kalır"],"answer":0,"why":"Negatif sıcaklık katsayısı, belirtilen çalışma aralığında direnç azalması anlamına gelir."},"steps":["NTC ve PTC eğilimlerini ayır.","İki sıcaklıktaki varsayımsal direnç değerini karşılaştır.","Gerçek sıcaklık hesabı için kalibrasyon veya katalog eğrisi gerektiğini belirt."],"previousQuiz":{"question":"“6.3.1.1. Termistörler” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: NTC termistör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-097","title":"11.2.2. Kondansatörler","quiz":{"question":"100 µF kondansatör 10 V altında ideal olarak ne kadar yük depolar?","options":["1 mC","1 C","100 C"],"answer":0,"why":"Q=CV=100×10⁻⁶×10=0,001 C; enerji 0,005 J olur."},"steps":["Kapasiteyi farada dönüştür.","Q=CV ve E=CV²/2 hesapla.","Enerji kesilse bile yük kalabileceğini, güvenli boşaltmanın ayrıca doğrulanacağını belirt."],"previousQuiz":{"question":"“11.2.2. Kondansatörler” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-099","title":"1.2.2.3. Direnç Değişimine Göre Çıkış Sinyalinin Oluşması","quiz":{"question":"5 V kaynağa bağlı eşit iki dirençli ideal bölücünün orta noktası kaç volttur?","options":["2,5 V","5 V","10 V"],"answer":0,"why":"Vout=Vin·Ralt/(Rüst+Ralt); sensörün konumu değişim yönünü belirler."},"steps":["Üst ve alt dirençleri ayır.","Eşit dirençlerle 2,5 V hesapla.","Alt direnç artarsa yüksüz çıkışın hangi yönde değişeceğini açıkla."],"previousQuiz":{"question":"“1.2.2.3. Direnç Değişimine Göre Çıkış Sinyalinin Oluşması” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-100","title":"1.3. DİRENÇ","quiz":{"question":"İdeal 1 kΩ dirençten 5 mA geçerse uç gerilimi kaçtır?","options":["5 V","0,005 V","5000 V"],"answer":0,"why":"V=IR=0,005×1000=5 V; güç 25 mW olur."},"steps":["Akımı ampere dönüştür.","Gerilim ve güç hesabını yap.","Nominal direnç ile güç dayanımının farklı özellikler olduğunu açıkla."],"previousQuiz":{"question":"“1.3. DİRENÇ” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-101","title":"1.3.1. Direnç Renk Kodları ve Direnç Değerinin Okunması","quiz":{"question":"Kahverengi-siyah-turuncu-altın dört bantlı direnç kaç ohmdur?","options":["10 kΩ ±%5","1 kΩ ±%5","100 kΩ ±%10"],"answer":0,"why":"10×1000=10000 Ω; tolerans aralığı 9500–10500 Ω."},"steps":["Bantları 1,0 ve 1000 olarak çöz.","Nominal değeri hesapla.","Ölçüm sonucunu tolerans aralığıyla karşılaştır."],"previousQuiz":{"question":"“1.3.1. Direnç Renk Kodları ve Direnç Değerinin Okunması” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-102","title":"1.3.2. Direnç Değerlerinin Ast ve Üst Katlarına Dönüştürülmesi","quiz":{"question":"0,22 MΩ kaç kΩ değerindedir?","options":["220 kΩ","22 kΩ","0,22 kΩ"],"answer":0,"why":"1 MΩ=1000 kΩ; 0,22×1000=220 kΩ."},"steps":["MΩ değerini kΩ cinsine çevir.","220 kΩ değerini 220000 Ω olarak yaz.","Birim değişirken fiziksel direncin değişmediğini açıkla."],"previousQuiz":{"question":"“1.3.2. Direnç Değerlerinin Ast ve Üst Katlarına Dönüştürülmesi” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-104","title":"1.5.3. Multimetre ile Direnç Ölçme","quiz":{"question":"Enerjisiz devrede izole edilmiş 1 kΩ ±%5 direnç 980 Ω ölçülüyor. Sonuç nedir?","options":["Nominal tolerans içindedir","Kesin kısa devredir","Kesin açık devredir"],"answer":0,"why":"950–1050 Ω nominal tolerans aralığıdır; cihaz belirsizliği ayrıca değerlendirilir."},"steps":["Ohm ölçüm fonksiyonunu ve doğru prob girişlerini belirle.","950–1050 Ω aralığını hesapla.","980 Ω ölçümünü aralıkla karşılaştır; enerjili devrede ohm ölçme."],"previousQuiz":{"question":"“1.5.3. Multimetre ile Direnç Ölçme” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: UNI-T UT33D+ multimetre, Beslemesiz ölçülecek direnç, Kırmızı prob, Siyah prob.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-105","title":"2.5.1. Kondansatör Birimlerinin Dönüştürülmesi","quiz":{"question":"0,1 µF kaç nF değerindedir?","options":["100 nF","1 nF","1000 nF"],"answer":0,"why":"1 µF=1000 nF; 0,1 µF=100 nF=100000 pF."},"steps":["µF, nF ve pF çarpanlarını yaz.","0,1 µF değerini nF ve pF cinsine çevir.","Kapasite birimi ile gerilim dayanımını birbirinden ayır."],"previousQuiz":{"question":"“2.5.1. Kondansatör Birimlerinin Dönüştürülmesi” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-107","title":"2.5.3. Doğru Akımda Kondansatör","quiz":{"question":"İdeal RC devresinde R=10 kΩ ve C=100 µF ise zaman sabiti nedir?","options":["1 s","100 s","0,01 s"],"answer":0,"why":"τ=RC=10000×0,0001=1 s; bir zaman sabitinde ideal şarj yaklaşık %63,2 olur."},"steps":["R ve C değerlerini SI birimlerine dönüştür.","Zaman sabitini hesapla.","İdeal şarj eğrisi ile gerçek kaçak ve tolerans etkilerini ayır."],"previousQuiz":{"question":"“2.5.3. Doğru Akımda Kondansatör” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-111","title":"3.1.3. Diyot Uçlarının Tespiti ve Sağlamlık Kontrolü","quiz":{"question":"Enerjisiz ve izole silikon diyotta diyot testinde bir yön iletim, diğer yön OL gösteriyor. Ne söylenebilir?","options":["Temel tek yönlü davranışla uyumludur","Her çalışma koşulunda kesin sağlamdır","Diyot kesin kısa devredir"],"answer":0,"why":"Diyot testi düşük test akımında temel davranışı gösterir; yüksek gerilim ve dinamik performansı kanıtlamaz."},"steps":["Anot ve katot işaretlerini belirle.","Sanal ileri ve ters yön gözlemlerini karşılaştır.","Sonucu yalnız temel diyot testi olarak kaydet."],"previousQuiz":{"question":"“3.1.3. Diyot Uçlarının Tespiti ve Sağlamlık Kontrolü” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Diyot · anot/katot, Dijital multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-114","title":"3.4. TERMİSTÖRLER (ISI ETKİLİ DİRENÇ)","quiz":{"question":"PTC ile NTC arasındaki temel fark nedir?","options":["Sıcaklık artışında direnç değişiminin yönü","Her ikisi aynı eğriyi izler","NTC yalnız alternatif akımda çalışır"],"answer":0,"why":"PTC pozitif, NTC negatif sıcaklık katsayısıyla tanımlanır; çalışma bölgesi önemlidir."},"steps":["İki elemanın sıcaklık-direnç eğilimini çiz.","Sıcaklık artışında değişim yönünü karşılaştır.","Gerçek katalog eğrisi olmadan sayısal kalibrasyon iddiasında bulunma."],"previousQuiz":{"question":"“3.4. TERMİSTÖRLER (ISI ETKİLİ DİRENÇ)” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]}];for(const r of records){const l=L.byId[r.id];if(!l||l.title!==r.title||l.kind!=='quiz'||!l.project?.referenceOnly||JSON.stringify(l.quiz)!==JSON.stringify(r.previousQuiz)||JSON.stringify(l.beginnerSteps??[])!==JSON.stringify(r.previousSteps))throw Error('BATCH13 source mismatch '+r.id);l.quiz=r.quiz;l.beginnerSteps=[...r.previousSteps,...r.steps];l.batch13Supplement={sourcePageVerified:false,physicalAcceptance:false,nativeAcceptance:false,kind:'supplemental-engineering',previousQuiz:r.previousQuiz};}L._batch13Supplement=true;})(typeof window==='undefined'?globalThis:window);

/* BATCH14 supplementary engineering concepts; original textbook page not independently verified. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._batch14Supplement)return;const records=[{"id":"installation-grounding-src-03","title":"Kolon-linye-sorti PE hattı","quiz":{"question":"PE ile nötr iletkeninin görevi aynı mıdır?","options":["Hayır; PE koruma, N normal dönüş yolu görevi görür.","Evet, her noktada birbirine bağlanabilir.","PE normal yük akımını taşımak için seçilir."],"answer":0,"why":"Koruma iletkeni ile işletme nötrü farklı işlevlerdir; sistem tipine göre bağlantı kuralları değişir."},"steps":["Kolon, linye ve sorti koruma referanslarını şemada ayırt et.","PE sürekliliği ile normal yük akımını kavramsal olarak ayır.","Bu malzeme kartından gerçek topraklama uygunluğu sonucu çıkarma."],"previousQuiz":{"question":"PE-K, PE-L ve PE-S üç ayrı nokta olarak neden gösterilir?","options":["Kolon, linye ve sorti koruma iletkeni aşamalarını karıştırmamak için","Üç faz besleme kaynağını birbirine kısa devre etmek için","PE hattının her zaman normal yük akımı taşıdığını göstermek için"],"answer":0,"why":"Ayrı isimler yalnız kavram referansıdır. Kablo ve süreklilik ölçümü olmadığı için gerçek PE hattı tamamlandı denemez."},"previousSteps":["BPE, PE-K, PE-L, PE-S ve ET malzemelerinin koruma görevlerini ayır.","Kolon, linye ve sorti arasında hiçbir gerçek bağlantı kurulmadığını doğrula.","PE hattını N, L veya normal besleme dönüşü olarak yorumlama.","Süreklilik ölçümü ve güvenlik doğrulaması yapılmadığı için PASS verme."]},{"id":"installation-systems-src-07","title":"Aydınlatma ve priz tesisatı","quiz":{"question":"Aydınlatma ve priz devrelerinin ayrı koruma cihazlarıyla gösterilmesinin yararı nedir?","options":["Devrelerin ayrı tanımlanmasını ve arıza etkilerinin sınırlandırılmasını öğretir.","Her iki devrenin koruma ayarı zorunlu olarak aynıdır.","Koruma iletkeni gereksiz hale gelir."],"answer":0,"why":"Gerçek koruma seçimi yük, kablo, tesisat koşulları ve geçerli kurallara bağlıdır."},"steps":["Q1 ve Q2 işlevlerini karşılaştır.","Priz ve aydınlatma yüklerini ayrı gruplandır.","Kartın gerçek koruma koordinasyonunu kanıtlamadığını kaydet."],"previousQuiz":{"question":"Bu kablosuz tesisat kartında Q1 ve Q2 neden ayrı gösteriliyor?","options":["Aydınlatma ve priz kollarının koruma/amaçlarının ayrı değerlendirilmesi için","İki farklı priz çalışıyormuş gibi göstermek için","PE sürekliliği otomatik doğrulansın diye"],"answer":0,"why":"Q1 ve Q2 yalnız bağımsız yük kollarını temsil eder; kartta gerçek bağlantı, koruma ölçümü veya PE doğrulaması yoktur."},"previousSteps":["G1 sanal kaynak, H1 armatür ve X1 priz referanslarını ayırt et.","Q1 aydınlatma ve Q2 priz kolu için ayrı katalog cihazlarını bul.","Sıfır bağlantı olduğunu, priz koruma iletkeninin ve koruma koordinasyonunun gösterilmediğini açıkla.","Gerçek enerji, test ve elektriksel güvenlik kabulü olmadan PASS yazma."]},{"id":"sensor-analog-apps-src-15","title":"Güneş pili uygulaması","quiz":{"question":"Güneş hücresinin açık devre gerilimi neden tek başına gücü göstermez?","options":["Açık devrede akım yaklaşık sıfırdır; güç için yükte V ve I gerekir.","Açık devrede akım en yüksek değerindedir.","Gerilim sayısı doğrudan watt değeridir."],"answer":0,"why":"P=VI; kısa devre ve açık devre uç koşulları maksimum güç noktasından farklıdır."},"steps":["Varsayımsal 3 V ve 100 mA yük için 0,3 W hesapla.","Açık devre ile yüklü durumun farkını açıkla.","Gerçek hücre eğrisinin ışınım ve sıcaklığa bağlı olduğunu belirt."],"previousQuiz":{"question":"Bir güneş hücresinde açık devre gerilimi ile yük bağlandığındaki gerilim aynı mıdır?","options":["Her zaman değil; ışınım ve yük çalışma noktasını etkiler.","Evet, yükten bağımsız daima sabittir.","Güneş hücresi PNP yakınlık sensörüdür."],"answer":0,"why":"Buradaki güneş pili ve prob görselleri kavramsal referanstır; pil uçlarıyla tamamlanmış, ölçülmüş bir yük devresi bulunmuyor."},"previousSteps":["Önce günlük örneği düşün: Güneşli bir günde küçük bir hücrenin enerji üretmesini düşün. Açık devre gerilimi ile yüke verilen gerçek güç aynı değildir; burası ölçülmüş kablolu deney değildir.","Güneş hücresini, yük direncini ve ölçüm aracını ayrı kavramlar olarak tanı.","Yalnız prob fişlerinin bağlı olmasını güneş hücresinin ölçüldüğü anlamına getirme.","Işık ve yük değişince ölçülen değerin değişebileceğini açıkla; burada sayı uydurma."],"earlySteps":["Güneş hücresini, yük direncini ve ölçüm aracını ayrı kavramlar olarak tanı.","Yalnız prob fişlerinin bağlı olmasını güneş hücresinin ölçüldüğü anlamına getirme.","Işık ve yük değişince ölçülen değerin değişebileceğini açıkla; burada sayı uydurma."]},{"id":"sensor-analog-apps-src-21","title":"Güneş pilli bahçe aydınlatma ve şarj sensörü","quiz":{"question":"Güneş enerjili bahçe lambasında şarj denetleyicisinin görevi nedir?","options":["Depolama elemanına uygun şarjı yönetmek.","Güneş ışığını doğrudan mekanik harekete çevirmek.","Pil ile lambanın bütün korumalarını gereksiz kılmak."],"answer":0,"why":"Güneş hücresi üretir, pil depolar, denetleyici şarjı yönetir; yük ayrı enerji tüketir."},"steps":["Üretim, depolama ve tüketim bloklarını sırala.","Gündüz ve gece enerji akışını karşılaştır.","Pil kimyasına uygun şarj korumasının ayrı doğrulanacağını belirt."],"previousQuiz":{"question":"Bahçe ışığında güneş hücresi, pil ve lamba hangi ayrı görevleri üstlenir?","options":["Üretim, depolama ve elektriksel yük görevlerini.","Üçü de şarj denetleyicisi olarak çalışır.","Güneş hücresi akü korumasını tek başına doğrular."],"answer":0,"why":"Bu kartta şarj denetleyicisi, gece/gündüz algılama ve güvenli pil yönetimi kablolanmamış veya simüle edilmemiştir."},"previousSteps":["Günlük örnek: Akşam bahçedeki lamba yansın istiyorsun. Panel gündüz enerji üretir, pil depolar, ışık algılayıcı ise lambanın ne zaman yanacağını belirler. Şimdilik bu bir kablosuz kavram kartıdır.","Güneş pili, depolama birimi ve aydınlatma yükünün görevlerini ayırt et.","Güvenli şarj yönetimi ve gün ışığı algılamasının bu kartta gösterilmediğini belirt.","Üç referans sembolünü çalışan şarj devresi olarak kabul etme."],"earlySteps":["Güneş pili, depolama birimi ve aydınlatma yükünün görevlerini ayırt et.","Güvenli şarj yönetimi ve gün ışığı algılamasının bu kartta gösterilmediğini belirt.","Üç referans sembolünü çalışan şarj devresi olarak kabul etme."]},{"id":"oscillator-filter-apps-src-27","title":"Eko","quiz":{"question":"Ses işaretinin gecikmiş kopyası orijinalle birleştirilirse hangi etki oluşabilir?","options":["Eko.","Yalnız DC gerilim üretimi.","Her koşulda tamamen sessizlik."],"answer":0,"why":"Eko için gecikme ve karıştırma gerekir; algılanması gecikme, düzey ve içerikle ilişkilidir."},"steps":["Doğrudan işaret ile gecikmiş kopyayı kavramsal olarak çiz.","100 ms gecikmenin 0,1 s olduğunu hesapla.","Kartın gerçek gecikme veya ses kalitesi ölçümü olmadığını belirt."],"previousQuiz":{"question":"Sadece sesi yükseltmek yerine eko oluşturmak için hangi işlev gerekir?","options":["Sesin gecikmiş kopyasını asıl işaretle birleştirmek","Sesi yalnız daha yüksek yapmak","Bağlantısız LM358P sembolüne bakmak"],"answer":0,"why":"Eko geciktirilmiş kopya gerektirir; bu kartta gecikme ya da kablolanmış ses yolu yoktur."},"previousSteps":["Bir arkadaşının kısa bir sözü söylediğini düşün. Biraz sonra daha hafif duyulan tekrar, eko fikrini anlatır.","Eko için giriş sesinin gecikmiş bir kopyası gerekir; LM358P sembolü tek başına bu gecikmeyi oluşturmaz.","Bu kartta gecikme hattı, bellek ve giriş-çıkış kablolarının bulunmadığını kontrol et.","Ses işlenmediği ve ölçüm yapılmadığı için çalışır eko veya elektriksel PASS sonucuna varma."]},{"id":"motor-direct-power-src-01","title":"Motor etiketi ve klemens kutusu","quiz":{"question":"Motor etiketi 230/400 V Δ/Y ise 400 V hat geriliminde nominal sargı bağlantısı hangisidir?","options":["Yıldız, etiketteki koşullar altında.","Her durumda üçgen.","Etiketten bağımsız rastgele bağlantı."],"answer":0,"why":"Yıldızda sargı gerilimi hat geriliminin √3'e bölümüdür; gerçek bağlantı üretici etiketi ve yetkili doğrulaması gerektirir."},"steps":["230/400 V Δ/Y örneğini etiket üzerinden yorumla.","400/√3 değerinin yaklaşık 231 V olduğunu hesapla.","Bu örnekten gerçek motoru bağlama yetkisi veya uygunluk sonucu çıkarma."],"previousQuiz":{"question":"Bir motorun gerçek etiketinden neler birlikte doğrulanmalıdır?","options":["Anma gücü, gerilimi, akımı, frekansı ve Y/Δ koşulları","Yalnız buton rengi","Sadece şalterin geometrisi"],"answer":0,"why":"Gerçek sayısal etiket üreticinin motorundan okunur; bu kartta bilinmeyen güç/akım değerleri uydurulmaz."},"previousSteps":["Günlük örnek: Bir motorun etiketini okuyorsun. Gerilim, akım ve yıldız/üçgen bilgilerini ayrı ayrı yorumlamak gerekir; gösterim bir çalıştırma devresi değildir.","Bu kartın kablosuz ürün referansı olduğunu ve motor START/STOP devresi kurulmadığını doğrula.","Katalogdaki ürün rollerini başlıkla karşılaştır: motor etiketi ve altı klemens referansı.","Gerçek altı motor klemensi gösterilir; bilinmeyen üretici etiket değerleri veya çalışan DOL işlevi uydurulmaz.","Gerçek üretici etiketi veya hız ölçümü olmadan elektriksel PASS verme."],"earlySteps":["Bu kartın kablosuz ürün referansı olduğunu ve motor START/STOP devresi kurulmadığını doğrula.","Katalogdaki ürün rollerini başlıkla karşılaştır: motor etiketi ve altı klemens referansı.","Gerçek altı motor klemensi gösterilir; bilinmeyen üretici etiket değerleri veya çalışan DOL işlevi uydurulmaz.","Gerçek üretici etiketi veya hız ölçümü olmadan elektriksel PASS verme."]},{"id":"motor-direct-power-src-11","title":"Sınır anahtarıyla yön/devir kontrolü","quiz":{"question":"50 Hz ve dört kutuplu bir motorun senkron alan hızı kaç d/d'dir?","options":["1500 d/d.","3000 d/d.","750 d/d."],"answer":0,"why":"ns=120f/p; asenkron rotor yük altında kayma nedeniyle farklı hızda döner."},"steps":["Frekans ve kutup sayısını belirle.","50 Hz için 1500, 25 Hz için 750 d/d hesapla.","Sürücü sınırlarının ve gerçek motor soğutmasının ayrıca değerlendirilmesi gerektiğini belirt."],"previousQuiz":{"question":"Üç fazlı motorun hızını gerçek anlamda ayarlamak için hangisi gerekir?","options":["Uyumlu sürücü, çıkış frekansı ve motor parametreleri","Yalnız kontaktör rengi","Sadece faz sırası değişimi"],"answer":0,"why":"Faz sırası yönü değiştirir; ölçülen devir veya gerçek VFD frekansı bu kartta simüle edilmez."},"previousSteps":["Günlük örnek: Bir yürüyen bandın uca geldiğinde durup geri dönmesini istiyorsun. Hız referansı ile sınır anahtarının yön emri farklı işlerdir; bu kartta henüz sınır anahtarı kablosu bulunmuyor.","Bu kartın kablosuz ürün referansı olduğunu ve motor START/STOP devresi kurulmadığını doğrula.","Katalogdaki ürün rollerini başlıkla karşılaştır: VFD hız kontrolü ürün referansı.","Gerçek VFD, motor ve hız potansiyometresi yalnız referanstır; kablolu sürücü ve ölçülen RPM simülasyonu değildir.","Gerçek üretici etiketi veya hız ölçümü olmadan elektriksel PASS verme."],"earlySteps":["Bu kartın kablosuz ürün referansı olduğunu ve motor START/STOP devresi kurulmadığını doğrula.","Katalogdaki ürün rollerini başlıkla karşılaştır: VFD hız kontrolü ürün referansı.","Gerçek VFD, motor ve hız potansiyometresi yalnız referanstır; kablolu sürücü ve ölçülen RPM simülasyonu değildir.","Gerçek üretici etiketi veya hız ölçümü olmadan elektriksel PASS verme."]},{"id":"motor-braking-src-03","title":"Dinamik frenleme · yıldız bağlı motor","quiz":{"question":"Dinamik frenleme sırasında motorun hareket enerjisi ne olur?","options":["Fren düzenine göre ısıya veya başka enerji biçimine dönüşür.","Her zaman şebekeye geri verilir.","Yok olur, enerji korunumu uygulanmaz."],"answer":0,"why":"Dinamik frenleme, rejeneratif frenleme ve mekanik fren aynı işlevi farklı yollarla sağlar."},"steps":["Hareket enerjisi ile durma süresini kavramsal olarak ilişkilendir.","Fren enerjisinin nereye gittiğini yöntem bazında ayır.","Karttan gerçek fren akımı veya duruş süresi çıkarma."],"previousQuiz":{"question":"Yıldız bağlantılı motorun frenlendiği nasıl kanıtlanır?","options":["Ayrı frenleme enerjisi ve motorun durma davranışı doğrulanarak","Sadece yıldız kontaktörü çekince","START lambası yandığında"],"answer":0,"why":"Yıldız bağlantısı tek başına dinamik frenleme değildir."},"previousSteps":["Frenleme, motor ve ölçüm/kumanda ürünlerinin gerçek katalog türlerini karşılaştır.","Bu kartın kablosuz kavramsal referans olduğunu, fren hareketinin simüle edilmediğini doğrula.","Motor yıldız konumundan üçgene başlatılır; fren beslemesi, fren kontaktörü veya enerji sönümleme yolu bulunmaz.","Fren momenti, kalkış/duruş güvenliği veya DC enjeksiyon sonucu olmadan PASS verme."]},{"id":"motor-braking-src-04","title":"Dinamik frenleme · üçgen bağlı motor","quiz":{"question":"Üçgen bağlantı tek başına motorun dinamik frenlenmesini kanıtlar mı?","options":["Hayır; ayrı fren işlevi ve güvenli durum geçişi gerekir.","Evet, her üçgen bağlantı frenlemedir.","Evet, motor etiketi gereksizdir."],"answer":0,"why":"Sargı bağlantısı ile frenleme yöntemi farklı kavramlardır."},"steps":["Normal tahrik ve frenleme durumlarını ayır.","Frenleme enerjisinin yönetimini kavramsal olarak açıkla.","Gerçek fren geçiş kilidi ve termik sınırları ayrıca doğrulanmalıdır."],"previousQuiz":{"question":"Üçgen yol verme devresi neden tek başına dinamik fren değildir?","options":["Ayrı kontrollü frenleme işlevi ve enerjiyi kesme koşulları olmadığı için","Üçgen motorlarda fren gerekmediği için","Nötr her zaman takılı olduğu için"],"answer":0,"why":"Motoru çalıştırmak ve fren momenti üretmek iki ayrı fiziksel işlemdir."},"previousSteps":["Frenleme, motor ve ölçüm/kumanda ürünlerinin gerçek katalog türlerini karşılaştır.","Bu kartın kablosuz kavramsal referans olduğunu, fren hareketinin simüle edilmediğini doğrula.","Kaydedilmiş devre normal yıldız–üçgen çalıştırmadır; üçgen konumunda ayrı DC enjeksiyon ya da frenleme yolu bulunmaz.","Fren momenti, kalkış/duruş güvenliği veya DC enjeksiyon sonucu olmadan PASS verme."]},{"id":"motor-braking-src-06","title":"Yıldız-üçgen yol verilen motorun dinamik frenlenmesi","quiz":{"question":"Yıldız-üçgen yol verme ile dinamik fren arasındaki geçişte temel risk hangisidir?","options":["Uyumsuz güç durumlarının eşzamanlı etkinleşmesi.","Motorun kutup sayısının kendiliğinden değişmesi.","Etiket yazısının silinmesi."],"answer":0,"why":"Durum geçişlerinin güvenliği bağımsız kilitleme ve uygun fren yöntemiyle doğrulanır."},"steps":["Yol verme, çalışma ve frenleme durumlarını ayrı göster.","Birbiriyle uyumsuz durumları kavramsal olarak tanımla.","Bu kartı gerçek bağlantı veya emniyet kabulü olarak kullanma."],"previousQuiz":{"question":"Yıldız–üçgen motoru frenlemeye geçirmek için hangisi ayrıca doğrulanmalıdır?","options":["Yol verme ile frenleme durumlarının ayrı kontrol edilmesi","Yalnız yıldız zaman rölesinin çalışması","STOP butonunun renginin değişmesi"],"answer":0,"why":"Kalkış zamanlayıcısı frenleme zamanlayıcısının yerini almaz."},"previousSteps":["Frenleme, motor ve ölçüm/kumanda ürünlerinin gerçek katalog türlerini karşılaştır.","Bu kartın kablosuz kavramsal referans olduğunu, fren hareketinin simüle edilmediğini doğrula.","Kayıtlı devre yalnız START, yıldız–üçgen geçişi ve STOP ile enerjiyi kesmeyi gösterir; dinamik frenlemeye geçiş yolu yoktur.","Fren momenti, kalkış/duruş güvenliği veya DC enjeksiyon sonucu olmadan PASS verme."]},{"id":"motor-braking-src-07","title":"Otomatik frenleme","quiz":{"question":"Otomatik durdurma komutu frenlemenin gerçekleştiğini tek başına kanıtlar mı?","options":["Hayır; hareket durumunun doğrulanması gerekir.","Evet, komut her zaman mekanik sonucu garantiler.","Evet, bütün sensörler gereksizdir."],"answer":0,"why":"Komut, uygulanan fren ve gerçekleşen duruş farklı durumlardır."},"steps":["Komut ile durum geri bildirimini ayır.","Varsayımsal duruş doğrulanmadı senaryosunu yorumla.","Gerçek güvenlik işlevinin risk değerlendirmesi gerektirdiğini belirt."],"previousQuiz":{"question":"Otomatik frenleme öğretiminde yalnız STOP komutu yeterli midir?","options":["Hayır, frenin durumu ve etkisi ayrıca doğrulanmalıdır","Evet, her STOP fren torku üretir","Evet, START bırakılınca rotor anında durur"],"answer":0,"why":"Elektrik beslemesini kesmek frenin etkinliğini tek başına kanıtlamaz."},"previousSteps":["Frenleme, motor ve ölçüm/kumanda ürünlerinin gerçek katalog türlerini karşılaştır.","Bu kartın kablosuz kavramsal referans olduğunu, fren hareketinin simüle edilmediğini doğrula.","Şemada otomatik fren kontaktörü ya da fren algılama durumu bulunmaz; otomatik olan yıldız–üçgen geçişidir.","Fren momenti, kalkış/duruş güvenliği veya DC enjeksiyon sonucu olmadan PASS verme."]},{"id":"motor-braking-src-08","title":"Zaman ayarlı frenleme","quiz":{"question":"Ayarlanan fren süresi ile gerçek duruş süresi aynı olmak zorunda mıdır?","options":["Hayır; atalet, yük ve fren momenti sonucu etkiler.","Evet, zaman rölesi gerçek hızı doğrudan ölçer.","Evet, motor yükü etkisizdir."],"answer":0,"why":"Zaman ayarı bir komut parametresidir; duruşun fiziksel ölçümü değildir."},"steps":["Ayarlanan süre ile ölçülen süreyi ayrı kaydet.","Atalet artışının aynı fren momentinde duruşa etkisini açıkla.","Gerçek frenleme sınırları ve sıcaklık etkilerinin ayrıca değerlendirilmesini belirt."],"previousQuiz":{"question":"Zaman rölesinin bulunması fren süresini doğrudan kanıtlar mı?","options":["Hayır, fren hareketi veya etkinliği ayrıca modellenmeli ya da ölçülmelidir","Evet, motor her zaman ayar süresinde durur","Evet, süre akımdan bağımsızdır"],"answer":0,"why":"Zaman koşulu, motorun gerçek yavaşlaması veya durma süresi değildir."},"previousSteps":["Frenleme, motor ve ölçüm/kumanda ürünlerinin gerçek katalog türlerini karşılaştır.","Bu kartın kablosuz kavramsal referans olduğunu, fren hareketinin simüle edilmediğini doğrula.","Mevcut zaman rölesi yalnız yıldızdan üçgene geçişi yönetir; frenleme zamanlayıcısı veya ölçülen durma süresi değildir.","Fren momenti, kalkış/duruş güvenliği veya DC enjeksiyon sonucu olmadan PASS verme."]},{"id":"motor-special-src-03","title":"Bir faz motorun yön değiştirmesi","quiz":{"question":"Tek faz yardımcı sargılı motorda yön değiştirme hangi kavrama bağlıdır?","options":["Ana ve yardımcı sargıların göreli manyetik yönüne.","Sadece besleme geriliminin sayısına.","Koruma iletkeninin yer değiştirmesine."],"answer":0,"why":"Motor tipine özgü sargı düzeni belirleyicidir; tüm tek faz motorlar aynı yöntemle ters çevrilemez."},"steps":["Ana ve yardımcı sargı kavramlarını ayır.","Göreli alan yönü ile dönme yönü ilişkisini açıkla.","Üretici bağlantı şeması olmadan gerçek bağlantı yapma."],"previousQuiz":{"question":"Tek fazlı yardımcı sargılı motor yön değiştirmede hangi bilgi gereklidir?","options":["Ana/yardımcı sargının göreli bağlantı yönü","Sadece besleme sigortasının rengi","Üç faz şebekede rastgele iki faz değişimi"],"answer":0,"why":"Yardımcı sargı ayrı katalog uçlarıyla sunulmuyorsa bu motorda gerçek ileri/geri işlevi simüle edilemez."},"previousSteps":["Ekrandaki ürün sınıfı ve motorun katalogdaki terminallerini incele.","Bu kartın fiziksel kablosuz ürün referansı olduğunu doğrula.","Doğru tek faz kaynak, motor ve yardımcı kondansatör katalog referansları gösterilir; yardımcı sargının yönünü değiştirecek ayrı uçlar olmadığı için hiçbir ileri/geri devresi kablolanmış sayılmaz.","Yardımcı sargı, senkron rotor veya fiziksel motor sonucu doğrulanmadığı sürece PASS verme."]},{"id":"motor-special-src-04","title":"Senkron motorun yapısı ve çalışma prensibi","quiz":{"question":"50 Hz altı kutuplu senkron motorun alan hızı kaç d/d'dir?","options":["1000 d/d.","1500 d/d.","3000 d/d."],"answer":0,"why":"ns=120×50/6=1000 d/d; senkron çalışmada rotor ortalama alan hızına eşittir."},"steps":["Kutup sayısını kutup çifti sayısından ayır.","Senkron hızı hesapla.","Asenkron motorun kayma kavramıyla karşılaştır."],"previousQuiz":{"question":"Senkron motoru üç fazlı asenkron motordan ayıran temel hız özelliği nedir?","options":["Rotorun döner manyetik alanla senkron hızda kilitlenmesi","Rotor hızının besleme frekansından bağımsız olması","Her durumda doğrudan sabit 1000 d/d dönmesi"],"answer":0,"why":"Senkron hareket için rotor alanı, kutup/frekans ve senkronizasyon koşulları gerekir; bu kartta sayısal rotor modeli yoktur."},"previousSteps":["Ekrandaki ürün sınıfı ve motorun katalogdaki terminallerini incele.","Bu kartın fiziksel kablosuz ürün referansı olduğunu doğrula.","Doğru senkron motor eğitim sembolü ve üç faz besleme referansı gösterilir; rotor uyartımı, senkron kilitlenme, yük açısı ve gerçek hız modellemesi yoktur.","Yardımcı sargı, senkron rotor veya fiziksel motor sonucu doğrulanmadığı sürece PASS verme."]},{"id":"motor-special-src-05","title":"Senkron motora yardımcı motorla yol verme","quiz":{"question":"Yardımcı motorla senkron motor başlatmada yardımcı tahrikin kavramsal amacı nedir?","options":["Rotoru uygun başlangıç hızına yaklaştırmak.","Senkron motorun kutup sayısını değiştirmek.","Her durumda uyarma ihtiyacını ortadan kaldırmak."],"answer":0,"why":"Yardımcı tahrik başlangıç hareketini sağlar; senkrona geçiş koşulları motor ve sistem tasarımına bağlıdır."},"steps":["Yardımcı tahrik ile ana motor işlevini ayır.","Başlangıç ve senkron çalışma durumlarını karşılaştır.","Kartın gerçek kuplaj veya senkronizasyonu doğrulamadığını belirt."],"previousQuiz":{"question":"Yardımcı motorla senkron motor başlatma kartında hangi işlev modellenmemiştir?","options":["Mekanik kuplaj ve senkrona bağlama geçişi","İki ayrı motor türünün adları","Senkron motorun konu başlığı"],"answer":0,"why":"İki motorun yalnız katalogda görünmesi, mekanik birlikte çalışmayı ya da senkrona geçişi kanıtlamaz."},"previousSteps":["Ekrandaki ürün sınıfı ve motorun katalogdaki terminallerini incele.","Bu kartın fiziksel kablosuz ürün referansı olduğunu doğrula.","Senkron motor ve ayrı yardımcı asenkron motor ürünleri birlikte gösterilir; aralarında mekanik kuplaj, güç bağlantısı, senkrona geçiş veya ayırma programı bulunmaz.","Yardımcı sargı, senkron rotor veya fiziksel motor sonucu doğrulanmadığı sürece PASS verme."]},{"id":"motor-special-src-06","title":"Senkron motoru asenkron motor gibi başlatma","quiz":{"question":"Damper sargısının senkron motor başlatmadaki olası işlevi nedir?","options":["Asenkron kalkış momenti oluşmasına katkı vermek.","Şebeke frekansını değiştirmek.","Her tip motorda kalıcı mıknatıs yerine geçmek."],"answer":0,"why":"Uygun tasarımlı damper sargısı indüksiyon davranışı gösterebilir; tüm senkron motorlar aynı başlatma düzenine sahip değildir."},"steps":["Asenkron kalkış ile senkron çalışma durumlarını ayır.","Damper sargısı işlevini kavramsal olarak açıkla.","Gerçek başlatma yöntemi için motor üretici bilgisi gerektiğini belirt."],"previousQuiz":{"question":"Senkron motorun asenkron gibi kalkışını yalnız bu ürün kartıyla neden doğrulayamayız?","options":["Damper sargı ve senkrona geçiş dinamiği modellenmediği için","Yalnız motor adı İngilizce olduğu için","Motorun hiç kutbu bulunmadığı için"],"answer":0,"why":"Asenkron ilk kalkıştan senkron kilitlenmeye geçiş bağımsız motor fiziği gerektirir."},"previousSteps":["Ekrandaki ürün sınıfı ve motorun katalogdaki terminallerini incele.","Bu kartın fiziksel kablosuz ürün referansı olduğunu doğrula.","Doğru senkron motor ürünü referans olarak gösterilir, fakat damper/uyartım sargıları ile senkrona çekilme ve anahtarlama işlevi simüle edilmez.","Yardımcı sargı, senkron rotor veya fiziksel motor sonucu doğrulanmadığı sürece PASS verme."]},{"id":"motor-special-src-07","title":"Senkron motora invertörle yol verme","quiz":{"question":"İnvertörle senkron motor sürüşünde frekans dışında hangi unsur önemlidir?","options":["Motorla uyumlu kontrol yöntemi ve akım sınırları.","Yalnız sürücü kutusunun rengi.","Her motorda aynı sabit ayar."],"answer":0,"why":"Senkron motor türü, rotor bilgisi, sürücü algoritması ve elektriksel sınırlar uyumu belirler."},"steps":["Frekans komutu ile gerçek rotor durumunu ayır.","Dört kutup ve 25 Hz için 750 d/d senkron alan hızını hesapla.","Kartın gerçek sürücü uyumluluğu kabulü olmadığını kaydet."],"previousQuiz":{"question":"Senkron motora invertörle yol vermede sadece sürücü ve motor kartlarının görünmesi neyi kanıtlar?","options":["Yalnız doğru eleman türlerinin seçildiğini","Sürücü frekans rampasının ölçüldüğünü","Senkron rotorun tam yükle çalıştığını"],"answer":0,"why":"Sürücü parametreleri, motor uygunluğu ve çıkış/yük ölçümleri yoktur."},"previousSteps":["Ekrandaki ürün sınıfı ve motorun katalogdaki terminallerini incele.","Bu kartın fiziksel kablosuz ürün referansı olduğunu doğrula.","Bu kartta VFD ile senkron motor yalnız malzeme referansıdır; çıkış uçları kablolanmamış, hız/frekans rampası simüle edilmemiştir.","Yardımcı sargı, senkron rotor veya fiziksel motor sonucu doğrulanmadığı sürece PASS verme."]},{"id":"motor-special-src-08","title":"Sabit mıknatıslı senkron motor","quiz":{"question":"Kalıcı mıknatıslı senkron motorda rotor alanının kaynağı nedir?","options":["Rotor üzerindeki kalıcı mıknatıslar.","Her zaman harici DC uyarma sargısı.","Yalnız mekanik sürtünme."],"answer":0,"why":"PMSM rotor alanı mıknatıslardan gelir; sürücü kontrolü stator akımlarıyla moment oluşturur."},"steps":["Rotor alanı ile stator alanını ayır.","Rotor konumu bilgisi ve kontrol yönteminin ilişkisini kavramsal olarak açıkla.","Gerçek mıknatıs sıcaklık sınırları ve sürücü uyumu ayrıca doğrulanmalıdır."],"previousQuiz":{"question":"Servo sürücü ve motor ürün kartlarından hangisi tek başına kesinleşmez?","options":["Kalıcı mıknatıslı rotor tipi ve geri besleme/komütasyon davranışı","Kartta bir sürücü ve motor bulunduğu","İki cihazın aynı ders başlığında gösterildiği"],"answer":0,"why":"Ürün sınıfı tek başına gerçek rotor tasarımını veya dinamik servo uyumluluğunu kanıtlamaz."},"previousSteps":["Ekrandaki ürün sınıfı ve motorun katalogdaki terminallerini incele.","Bu kartın fiziksel kablosuz ürün referansı olduğunu doğrula.","Servo sürücü ve servo motor gerçek ürün sınıfında gösterilir; model etiketi kalıcı mıknatıslı rotor tipini, sürücü komütasyonunu ve rotor pozisyon bilgisini doğrulamaz.","Yardımcı sargı, senkron rotor veya fiziksel motor sonucu doğrulanmadığı sürece PASS verme."]},{"id":"panel-power-systems-src-02","title":"DIN ray ve kablo kanalı yerleşimi","quiz":{"question":"DIN ray yerleşiminde yalnız elemanların ray üzerine sığması yeterli midir?","options":["Hayır; erişim, ısıl koşullar, kablolama ve açıklıklar değerlendirilir.","Evet, bütün cihazlar aynı boşluk ister.","Evet, kablo kanalları hiçbir alan kullanmaz."],"answer":0,"why":"Pano yerleşimi mekanik ve elektriksel gerekliliklerin birlikte değerlendirilmesini gerektirir."},"steps":["Cihaz, ray ve kanal işlevlerini ayır.","Bakım erişimi ile kablolama alanını ayrı değerlendir.","Kartın fiziksel pano ölçü ve uygunluk kabulü olmadığını belirt."],"previousQuiz":{"question":"“DIN ray ve kablo kanalı yerleşimi” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Karttaki gerçek elemanları ve kablo sayısını incele.","Kavram: DIN ray ve kablo kanalının ölçüsü gerçek pano yerleşimine bağlıdır.","Ray klemensi ve kanal malzeme referansıdır; mm yerleşim, kanal doluluğu ve montaj testi yoktur.","Gerçek pano, ölçüm veya işlev doğrulaması yoksa PASS verme."]},{"id":"panel-power-systems-src-09","title":"Asansör kumanda panosu bileşenleri","quiz":{"question":"Asansör panosunda normal hareket komutu ile güvenlik işlevi aynı mıdır?","options":["Hayır; güvenlik işlevleri bağımsız gerekliliklerle değerlendirilir.","Evet, tek bir hareket komutu tüm güvenliği sağlar.","Evet, kapı ve duruş durumları önemsizdir."],"answer":0,"why":"Asansör güvenliği özel sistem gerekliliklerine tabidir; genel pano kartı bunları doğrulamaz."},"steps":["Normal kumanda ve güvenlik işlevlerini kavramsal olarak ayır.","Bir hareket komutunun güvenlik izniyle aynı olmadığını açıkla.","Gerçek asansör üzerinde deney veya bağlantı yapmadan yalnız kavramı değerlendir."],"previousQuiz":{"question":"“Asansör kumanda panosu bileşenleri” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Karttaki gerçek elemanları ve kablo sayısını incele.","Kavram: Asansör panosunda özel kumanda ve emniyet işlevleri ayrıca kanıtlanmalıdır.","Kart genel koruma/kontaktör/klemenslerden ibarettir, gerçek asansör kontrolü yoktur.","Gerçek pano, ölçüm veya işlev doğrulaması yoksa PASS verme."]}];for(const r of records){const l=L.byId[r.id];if(!l||l.title!==r.title||l.kind!=='quiz'||!l.project?.referenceOnly||JSON.stringify(l.quiz)!==JSON.stringify(r.previousQuiz)||JSON.stringify(l.beginnerSteps??[])!==JSON.stringify(r.earlySteps??r.previousSteps))throw Error('BATCH14 source mismatch '+r.id);l.quiz=r.quiz;l.beginnerSteps=[...(r.earlySteps??r.previousSteps),...r.steps];l.batch14Supplement={sourcePageVerified:false,physicalAcceptance:false,nativeAcceptance:false,kind:'supplemental-engineering',previousQuiz:r.previousQuiz};}L._batch14Supplement=true;})(typeof window==='undefined'?globalThis:window);

/* BATCH15: supplemental engineering lessons; original textbook pages not independently verified. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._batch15Supplement)return;const records=[{"id":"electronic-component-basics-outline-079","title":"5.2.3. Transformatörlü Kuplaj","quiz":{"question":"İdeal transformatörlü kuplajda N2/N1=2 ve primer gerilimi 1 V RMS ise sekonderin yüksüz gerilimi kaçtır?","options":["2 V RMS","0,5 V RMS","2 V DC"],"answer":0,"why":"İdeal yüksüz modelde V2/V1=N2/N1; gerçek kuplaj frekans, yük ve kayıplara bağlıdır."},"steps":["Primer ve sekonder sargıları ayırt et.","Sarım oranından 2 V RMS sonucunu hesapla.","Sürekli DC ile AC kuplajını ayır; bu kartı gerçek ölçüm kabulü sayma."],"previousQuiz":{"question":"“5.2.3. Transformatörlü Kuplaj” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-098","title":"11.4. KONDANSATÖR KADEME ELEMANLARININ MONTAJI VE BAĞLANTILARI","quiz":{"question":"Kompanzasyon kondansatör kademesinin bağlantı uygunluğu yalnız kapasite değerinden anlaşılır mı?","options":["Evet, yalnız µF değeri yeterlidir.","Evet, boşalma ve depolanmış enerji önemsizdir.","Hayır; gerilim, anahtarlama, koruma ve harmonik koşulları da değerlendirilir."],"answer":2,"why":"Kompanzasyon kademesi bir güç sistemi elemanıdır; kondansatör seçimi ve güvenli anahtarlama sistem koşullarına bağlıdır."},"steps":["Kapasite ve anma gerilimini farklı özellikler olarak tanımla.","Anahtarlama, koruma ve depolanmış enerji kavramlarını ayrı değerlendir.","Referans kartından gerçek pano bağlantısı veya güvenli boşalma sonucu çıkarma."],"previousQuiz":{"question":"“11.4. KONDANSATÖR KADEME ELEMANLARININ MONTAJI VE BAĞLANTILARI” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-115","title":"3.4.1. Termistör Değerlerinin Bulunması","quiz":{"question":"NTC veri tablosunda 25 °C'de 10 kΩ ve 50 °C'de 3,6 kΩ gösteriliyorsa hangi yorum doğrudur?","options":["Her 10 kΩ NTC aynı eğriye sahiptir.","Bu örnek sıcaklık artarken direnç azalmasını gösterir.","Direnç sıcaklıkla doğrusal artar."],"answer":1,"why":"Bu iki değer varsayımsal bir NTC örneğidir; gerçek sıcaklık dönüşümü ilgili katalog eğrisine ve toleransa bağlıdır."},"steps":["İki sıcaklık için direnç değerlerini bir tabloya yaz.","Azalma oranını (10−3,6)/10=%64 hesapla.","Tek örneği bütün NTC türlerine genelleme."],"previousQuiz":{"question":"“3.4.1. Termistör Değerlerinin Bulunması” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: NTC termistör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-116","title":"3.4.2. Termistör Sağlamlık Kontrolü","quiz":{"question":"İzole NTC'nin oda sıcaklığındaki direnci uygun görünüyorsa kesin sağlam olduğu söylenebilir mi?","options":["Hayır; sıcaklığa bağlı davranış ve katalog toleransı da incelenir.","Evet; tek ölçüm tüm arıza türlerini dışlar.","NTC her sıcaklıkta sıfır ohm olmalıdır."],"answer":0,"why":"Oda sıcaklığı ölçümü temel kontrol sağlar; eğri sapması ve kesintili arızalar ayrıca değerlendirilir."},"steps":["Enerjisiz, izole eleman varsayımıyla katalog referansını belirle.","İki farklı güvenli sıcaklıkta örnek direnç değerinin nasıl yorumlanacağını açıkla.","Ölçüm akımının öz ısınma etkisini ve belirsizliği unutma."],"previousQuiz":{"question":"“3.4.2. Termistör Sağlamlık Kontrolü” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: UNI-T UT33D+ multimetre, Arıza arama / ölçüm akışı.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-118","title":"6.2. DİRENÇLERİN ÖZELLİKLERİ VE TÜRLERİ","quiz":{"question":"Aynı 1 kΩ nominal değere sahip iki direnç hangi bakımdan farklı olabilir?","options":["Hiçbir farkları olamaz.","Biri direnç diğeri her zaman gerilim kaynağıdır.","Güç, tolerans, sıcaklık katsayısı ve yapısal özellikleri bakımından."],"answer":2,"why":"Nominal direnç tek başına elemanın çalışma sınırlarını tanımlamaz."},"steps":["Nominal değer ile toleransı ayır.","Güç ve sıcaklık katsayısını katalog özellikleri olarak karşılaştır.","Aynı ohm değerinin otomatik olarak eşdeğer parça anlamına gelmediğini açıkla."],"previousQuiz":{"question":"“6.2. DİRENÇLERİN ÖZELLİKLERİ VE TÜRLERİ” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-119","title":"6.2.1. Sabit Dirençler","quiz":{"question":"1 kΩ ±%1 sabit direncin nominal tolerans aralığı nedir?","options":["999–1001 Ω","990–1010 Ω","900–1100 Ω"],"answer":1,"why":"1000 Ω değerinin %1'i 10 Ω'dur; sıcaklık ve ölçüm belirsizliği ayrıca dikkate alınır."},"steps":["Nominal değeri ohma dönüştür.","%1 sapmayı hesapla.","Alt ve üst sınırı yaz; varsayımsal 1007 Ω sonucunu yorumla."],"previousQuiz":{"question":"“6.2.1. Sabit Dirençler” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-120","title":"6.2.2. Ayarlı Dirençler","quiz":{"question":"İdeal 10 kΩ doğrusal potansiyometrenin sürgüsü orta konumdaysa iki uç bölümün direnci ne olur?","options":["Yaklaşık 5 kΩ ve 5 kΩ","10 kΩ ve 10 kΩ","Her ikisi 0 Ω"],"answer":0,"why":"İdeal doğrusal ve yüksüz potansiyometrede sürgü konumu direnç oranını belirler; gerçek tolerans ve yük etkisi vardır."},"steps":["İki dış uç ile sürgü işlevini ayır.","Orta konumdaki iki bölümün toplamını hesapla.","Reosta kullanımının iki uçlu, bölücü kullanımının üç uçlu olmasını karşılaştır."],"previousQuiz":{"question":"“6.2.2. Ayarlı Dirençler” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-121","title":"6.2.3. Ortam Etkili Dirençler","quiz":{"question":"LDR ile NTC hangi açıdan farklıdır?","options":["İkisi de yalnız mekanik basınca duyarlıdır.","İkisi de her koşulda sabit dirençtir.","LDR ışığa, NTC sıcaklığa duyarlıdır."],"answer":2,"why":"Ortam etkili dirençlerde direnç değişimi farklı fiziksel büyüklüklere bağlıdır; katalog eğrisi sensöre özgüdür."},"steps":["Işık ve sıcaklık girdilerini ayrı tanımla.","LDR ve NTC için tipik direnç değişim yönlerini karşılaştır.","Sayısal çevrim için kalibrasyon gerektiğini belirt."],"previousQuiz":{"question":"“6.2.3. Ortam Etkili Dirençler” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-122","title":"6.3. DİRENÇ RENK KODLARIYLA DİRENÇ HESABI","quiz":{"question":"Beş bantlı kahverengi-siyah-siyah-kırmızı-kahverengi direncin değeri nedir?","options":["100 kΩ ±%5","10 kΩ ±%1","1 kΩ ±%1"],"answer":1,"why":"İlk üç bant 100, çarpan kırmızı ×100, tolerans kahverengi ±%1: 10000 Ω."},"steps":["Üç anlamlı basamağı belirle.","Çarpanı uygula.","9900–10100 Ω nominal tolerans aralığını hesapla."],"previousQuiz":{"question":"“6.3. DİRENÇ RENK KODLARIYLA DİRENÇ HESABI” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-123","title":"6.3.1. Direnç Birim Dönüşümleri","quiz":{"question":"3,3 MΩ, kΩ ve Ω cinsinden nasıl yazılır?","options":["3300 kΩ ve 3 300 000 Ω","33 kΩ ve 3300 Ω","330 kΩ ve 330 000 Ω"],"answer":0,"why":"MΩ=10⁶ Ω, kΩ=10³ Ω; her birim dönüşümü aynı fiziksel değeri ifade eder."},"steps":["3,3 değerini 1000 ile çarparak kΩ'a dönüştür.","3,3 değerini 10⁶ ile çarparak Ω'a dönüştür.","Bir ölçüm ekranındaki birimi yanlış okumanın 1000 kat hataya yol açabileceğini açıkla."],"previousQuiz":{"question":"“6.3.1. Direnç Birim Dönüşümleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-124","title":"6.3.2. Direnç Renk Kodlarının Okunması","quiz":{"question":"Dört bantlı kırmızı-kırmızı-kahverengi-altın direnç kaç ohmdur?","options":["22 Ω ±%5","2,2 kΩ ±%10","220 Ω ±%5"],"answer":2,"why":"22×10=220 Ω; ±%5 sapma 11 Ω, nominal aralık 209–231 Ω."},"steps":["Renklerin sayısal karşılıklarını bul.","Çarpanı uygulayarak 220 Ω hesapla.","Tolerans aralığıyla varsayımsal 225 Ω sonucunu karşılaştır."],"previousQuiz":{"question":"“6.3.2. Direnç Renk Kodlarının Okunması” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Direnç, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-125","title":"6.6.1. Multimetre ve LCR Metreyle Direnç Ölçme İşlemleri","quiz":{"question":"Multimetrede DC direnç ile LCR metrede AC eşdeğer direnç neden farklı çıkabilir?","options":["LCR metre her zaman yanlış ölçer.","Ölçüm yöntemi, frekans ve eşdeğer model farklı olabilir.","Ohm birimi iki cihazda farklıdır."],"answer":1,"why":"LCR ölçümü seçilen test frekansı ve seri/paralel modele bağlıdır; ideal direnç dışında frekans etkisi görülebilir."},"steps":["Enerjisiz ve izole eleman ölçümü koşulunu belirt.","DC ohm ölçümü ile AC empedans modelini ayır.","Karşılaştırmada frekans, ölçüm aralığı ve belirsizlikleri kaydet."],"previousQuiz":{"question":"“6.6.1. Multimetre ve LCR Metreyle Direnç Ölçme İşlemleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: UNI-T UT33D+ multimetre, LCR metre, Beslemesiz ölçülecek direnç, Kırmızı prob, Siyah prob.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-127","title":"7.2.1. Kondansatör Çeşitleri","quiz":{"question":"Polarize elektrolitik kondansatör ile polaritesiz film kondansatör arasındaki önemli seçim farkı nedir?","options":["Polarite gereksinimi ve kullanım özellikleri farklıdır.","İki türün her zaman aynı gerilim sınırı vardır.","Film kondansatörler enerji depolamaz."],"answer":0,"why":"Kondansatör türleri dielektrik, polarite, tolerans, kaçak ve frekans davranışı bakımından farklıdır."},"steps":["Polarite işaretini ve anma gerilimini ayrı özellikler olarak tanı.","Kapasite dışında ESR ve toleransın önemini açıkla.","Gerçek uygulamada üretici sınırlarına uyulacağını ve depolanmış enerjinin güvenli yönetileceğini belirt."],"previousQuiz":{"question":"“7.2.1. Kondansatör Çeşitleri” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-128","title":"7.2.2. Kondansatör Değerlerinin Okunması","quiz":{"question":"Standart üç basamaklı pF kodunda 104 yazan kondansatörün nominal kapasitesi nedir?","options":["104 µF","10 pF","100 nF"],"answer":2,"why":"10×10⁴ pF=100000 pF=100 nF=0,1 µF; kod gerilim dayanımını tek başına belirtmez."},"steps":["10 anlamlı sayısını ve 4 çarpan basamağını ayır.","pF değerini nF ve µF'a dönüştür.","Kapasite kodunun gerilim ve tolerans bilgisiyle karıştırılmaması gerektiğini açıkla."],"previousQuiz":{"question":"“7.2.2. Kondansatör Değerlerinin Okunması” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]},{"id":"electronic-component-basics-outline-129","title":"7.2.3. Kondansatör Bağlantıları","quiz":{"question":"İdeal iki 100 nF kondansatör paralel ve seri bağlanırsa eşdeğer kapasiteler nedir?","options":["Her iki durumda 100 nF","Paralel 200 nF, seri 50 nF","Paralel 50 nF, seri 200 nF"],"answer":1,"why":"Paralelde C değerleri toplanır; seride tersleri toplanır. Gerçek gerilim paylaşımı ve sınırlar ayrı değerlendirilir."},"steps":["Paralel bağlantı için toplam kapasiteyi hesapla.","Seri bağlantı için 1/Ceş=1/C1+1/C2 hesabını yap.","İdeal kapasite hesabından gerçek gerilim dayanımı veya güvenli bağlantı sonucu çıkarma."],"previousQuiz":{"question":"“7.2.3. Kondansatör Bağlantıları” konusunda hangi temel teknik ilke doğrudur?","options":["Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır.","Aynı gövdeli her parça aynı pin işlevindedir.","Kondansatör ve direnç aynıdır."],"answer":0,"why":"İlgili temel ilke: Bileşenin uçları, görevi ve sınırları gerçek teknik tanımla karşılaştırılır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Kondansatör, Multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."]}];for(const r of records){const l=L.byId[r.id];if(!l||l.title!==r.title||l.kind!=='quiz'||!l.project?.referenceOnly||JSON.stringify(l.quiz)!==JSON.stringify(r.previousQuiz)||JSON.stringify(l.beginnerSteps??[])!==JSON.stringify(r.previousSteps))throw Error('BATCH15 source mismatch '+r.id);l.quiz=r.quiz;l.beginnerSteps=[...r.previousSteps,...r.steps];l.batch15Supplement={sourcePageVerified:false,physicalAcceptance:false,nativeAcceptance:false,kind:'supplemental-engineering',previousQuiz:r.previousQuiz};}L._batch15Supplement=true;})(typeof window==='undefined'?globalThis:window);

/* BATCH16 repair: preserve existing four wired lessons; qualify only four reference cards. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._batch16Supplement)return;const records=[{"id":"installation-systems-outline-014","title":"1.1.2. Zayıf Akım Tesisat Devre Sembolleri Çizimi","previousQuiz":{"question":"“1.1.2. Zayıf Akım Tesisat Devre Sembolleri Çizimi” konusunda hangi temel teknik ilke doğrudur?","options":["Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir.","PE her durumda nötr olarak kullanılabilir.","Yük dönüş hattı gerekli değildir."],"answer":0,"why":"İlgili temel ilke: Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Zayıf akım devre şemasında sembolün yanında terminal numarası bulunması ne sağlar?","options":["Elemanın hangi fiziksel bağlantı noktasının kastedildiğini belirtir.","Her kablonun akım kapasitesini otomatik artırır.","Tüm cihazların aynı beslemeyle çalıştığını kanıtlar."],"answer":0,"why":"Sembol işlevi, terminal numarası ise bağlantı kimliğini gösterir. Üretici belgesiyle karşılaştırma gerekir."},"steps":["Varsayımsal bir çağrı şemasındaki buton ve zil sembollerinin işlevlerini ayır.","Şemadaki referans adıyla fiziksel uç kimliğini karşılaştır.","Bilinmeyen terminali tahmin ederek bağlantı üretme."]},{"id":"installation-systems-outline-015","title":"1.1.3. Zayıf Akım Tesisat Devreleri Çizimi","previousQuiz":{"question":"“1.1.3. Zayıf Akım Tesisat Devreleri Çizimi” konusunda hangi temel teknik ilke doğrudur?","options":["Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir.","PE her durumda nötr olarak kullanılabilir.","Yük dönüş hattı gerekli değildir."],"answer":0,"why":"İlgili temel ilke: Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"İşlev şeması ile fiziksel montaj planı arasındaki fark nedir?","options":["İkisi de yalnız kablo rengini belirler.","Montaj planı elektriksel işlevi her zaman tam açıklar.","İşlev şeması bağlantı mantığını, montaj planı konum ve yerleşimi gösterir."],"answer":2,"why":"Aynı elektriksel bağlantı farklı fiziksel yerleşimlerle gerçekleştirilebilir."},"steps":["Varsayımsal çağrı devresinde besleme, komut ve yük bloklarını tanımla.","Blokların işlevsel sırasıyla duvar üzerindeki konumlarını ayrı düşün.","Bu karttan doğrulanmamış fiziksel terminal bağlantısı çıkarma."]},{"id":"installation-systems-outline-017","title":"1.2.1. Zayıf Akım Tesisat Devrelerinde Kullanılan Malzemeler ve Montaj Elemanları","previousQuiz":{"question":"“1.2.1. Zayıf Akım Tesisat Devrelerinde Kullanılan Malzemeler ve Montaj Elemanları” konusunda hangi temel teknik ilke doğrudur?","options":["Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir.","PE her durumda nötr olarak kullanılabilir.","Yük dönüş hattı gerekli değildir."],"answer":0,"why":"İlgili temel ilke: Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Bir zayıf akım sistemi için klemens ve kablo seçimini yalnız görünüşe göre yapmak yeterli midir?","options":["Hayır; iletken kesiti, çevre koşulları ve cihaz gereksinimleri de değerlendirilir.","Evet; aynı renk bütün kabloları eşdeğer yapar.","Evet; klemenslerin anma değerleri yoktur."],"answer":0,"why":"Malzeme seçimi elektriksel, mekanik ve çevresel özelliklere dayanır."},"steps":["Kablo, klemens ve muhafazanın görevlerini ayır.","Örnek bir iç ortam ile nemli ortamın malzeme gereksinimlerini karşılaştır.","Gerçek montaj için üretici şartları ve yetkili tasarım gerekir."]},{"id":"installation-systems-outline-018","title":"1.2.2. Zayıf Akım Tesisat Devrelerinin Kurulumu","previousQuiz":{"question":"“1.2.2. Zayıf Akım Tesisat Devrelerinin Kurulumu” konusunda hangi temel teknik ilke doğrudur?","options":["Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir.","PE her durumda nötr olarak kullanılabilir.","Yük dönüş hattı gerekli değildir."],"answer":0,"why":"İlgili temel ilke: Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Enerji verilmeden önce bağlantı planının kontrol edilmesinin amacı nedir?","options":["Sistemin her arızadan kesin olarak arındığını kanıtlamak.","Yanlış uç eşleşmesi ve istenmeyen bağlantıları önceden belirlemek.","Koruma düzenini kaldırmak."],"answer":1,"why":"Ön kontrol hataların bir bölümünü ortaya çıkarabilir; işlev ve güvenlik kabulünün yerini tutmaz."},"steps":["Varsayımsal bir bağlantı planında besleme ve yük yollarını ayrı tanımla.","Örnek bir eksik dönüş yolunun işlevi nasıl engelleyeceğini düşün.","Gerçek tesisat bağlantısı veya enerjilendirme yapmadan kavramsal sonucu açıkla."]}];const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const mismatches=records.filter(r=>{const l=L.byId[r.id];return !l||l.title!==r.title||l.kind!=='quiz'||!l.project?.referenceOnly||!same(l.quiz,r.previousQuiz)||!same(l.beginnerSteps,r.previousSteps);}).map(r=>r.id);if(mismatches.length){L._batch16SupplementStatus={status:'BLOCKED_SOURCE_MISMATCH',mismatches};return;}for(const r of records){const l=L.byId[r.id];l.quiz=r.quiz;l.beginnerSteps=[...r.previousSteps,...r.steps];l.batch16Supplement={sourcePageVerified:false,nativeAcceptance:false,physicalAcceptance:false,kind:'supplemental-engineering',previousQuiz:r.previousQuiz};}L._batch16Supplement=true;L._batch16SupplementStatus={status:'APPLIED',count:records.length};})(typeof window==='undefined'?globalThis:window);

/* BATCH17: guarded independent reference-only supplements, no circuit edits. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._batch17Supplement)return;const records=[{"id":"installation-systems-outline-016","title":"1.2. ZAYIF AKIM TESİSAT DEVRELERİ KURULUMU","previousQuiz":{"question":"“1.2. ZAYIF AKIM TESİSAT DEVRELERİ KURULUMU” konusunda hangi temel teknik ilke doğrudur?","options":["Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir.","PE her durumda nötr olarak kullanılabilir.","Yük dönüş hattı gerekli değildir."],"answer":0,"why":"İlgili temel ilke: Faz anahtarlama, nötr dönüşü ve PE koruması farklı görevler üstlenir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Bir çağrı sisteminde komut ile besleme neden ayrı işlevler olarak değerlendirilir?","options":["Komut cihazı çağrıyı başlatır, besleme gerekli enerjiyi sağlar.","Komut daima yükün güç kaynağıdır.","Besleme ve sinyal uçları her zaman eşdeğerdir."],"answer":0,"why":"Sinyal, güç ve dönüş yolları cihazın tasarımına göre ayrılır; bağlantı ancak gerçek şemayla doğrulanabilir."},"steps":["Varsayımsal çağrı sistemini kaynak, komut ve alıcı bloklarına ayır.","Bir komut kesintisiyle besleme kesintisinin belirtilerini karşılaştır.","Bu referans kartından gerçek montaj bağlantısı çıkarma."]},{"id":"panel-power-systems-outline-058","title":"12.7.1. Dağıtım Transformatörlerinin Çeşitleri","previousQuiz":{"question":"“12.7.1. Dağıtım Transformatörlerinin Çeşitleri” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Kuru tip ve sıvı yalıtımlı transformatör seçimi yalnız güce mi bağlıdır?","options":["Evet, yalnız kVA önemlidir.","Hayır; soğutma, çevre, yangın ve yerleşim koşulları da önemlidir.","İki tipin bakım gereksinimleri her zaman aynıdır."],"answer":1,"why":"Yalıtım ve soğutma yapısı, ortam ve işletme koşullarıyla birlikte değerlendirilir."},"steps":["İki tipin yalıtım ve soğutma ortamını ayır.","Varsayımsal iç ve dış ortam için seçim kriterlerini karşılaştır.","Üretici belgesi ve yetkili proje olmadan uygunluk sonucu verme."]},{"id":"panel-power-systems-outline-059","title":"12.7.2. Dağıtım Transformatörlerinin Yapısı ve Çalışması","previousQuiz":{"question":"“12.7.2. Dağıtım Transformatörlerinin Yapısı ve Çalışması” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"İdeal transformatörde primer akısı değişirken sekonderde gerilim nasıl oluşur?","options":["Sekonder sargı primerle mutlaka iletken olarak birleşir.","Nüve DC kaynağı üretir.","Değişen manyetik akı sekonderde elektromotor kuvvet indükler."],"answer":2,"why":"Elektromanyetik indüksiyon gerilim dönüşümünün temelidir; galvanik ayırma topolojiye bağlıdır."},"steps":["Primer, sekonder ve nüve işlevlerini ayır.","İdeal 100:20 sarım oranında 50 V AC giriş için 10 V AC çıkışı hesapla.","Sabit DC ile sürekli ideal transformatör etkisi beklenmediğini açıkla."]},{"id":"panel-power-systems-outline-060","title":"12.7.3. Dağıtım Transformatörlerinin Bağlantıları","previousQuiz":{"question":"“12.7.3. Dağıtım Transformatörlerinin Bağlantıları” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Üç fazlı transformatörün vektör grubundan hangi bilgi edinilir?","options":["Sargı bağlantı biçimleri ve faz kayması hakkında bilgi.","Kesin yağ sıcaklığı.","Kısa devre akımının her koşulda sıfır olduğu."],"answer":0,"why":"Vektör grubu yıldız/üçgen gibi bağlantı biçimleri ve bağıl faz ilişkisini gösterir."},"steps":["Yıldız ve üçgen kavramlarını şematik düzeyde ayır.","Aynı anma geriliminin paralel çalışmaya tek başına yeterli olmadığını açıkla.","Gerçek güç uçlarına müdahale etmeden etiket bilgisini yorumla."]},{"id":"panel-power-systems-outline-061","title":"12.7.4. Dağıtım Transformatörlerinin Etiket Değerleri","previousQuiz":{"question":"“12.7.4. Dağıtım Transformatörlerinin Etiket Değerleri” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"400 kVA etiketi doğrudan 400 kW yük gücü anlamına gelir mi?","options":["Evet, her güç faktöründe.","Hayır; kVA görünür güçtür, kW güç faktörüne bağlıdır.","kVA yalnız enerji tüketimini kWh cinsinden gösterir."],"answer":1,"why":"Dengeli varsayımsal yükte P=S×PF; 400 kVA ve 0,8 güç faktörü 320 kW eder."},"steps":["kVA ile kW birimlerini ayır.","400×0,8 hesabını yap.","Etiket gerilimi, frekans ve soğutma şartlarının ayrı bilgiler olduğunu belirt."]},{"id":"panel-power-systems-outline-062","title":"12.7.5. Dağıtım Transformatörlerinde Verim","previousQuiz":{"question":"“12.7.5. Dağıtım Transformatörlerinde Verim” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Giriş 105 kW, çıkış 100 kW ise verim yaklaşık nedir?","options":["%105","%5","%95,24"],"answer":2,"why":"η=100/105×100; kayıp 5 kW'dır. Bu örnek gerçek ölçüm değil, hesap alıştırmasıdır."},"steps":["Giriş ve çıkış aktif güçlerini ayır.","Kayıp ve verim hesabını yap.","Boşta ve yükte kayıpların farklı davranabileceğini açıkla."]},{"id":"panel-power-systems-outline-063","title":"12.7.6. Dağıtım Transformatörlerinin Sargı Dirençlerinin Ölçülmesi","previousQuiz":{"question":"“12.7.6. Dağıtım Transformatörlerinin Sargı Dirençlerinin Ölçülmesi” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Üç faz dağıtım transformatörü, Dijital multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Sargı dirençlerinin karşılaştırılmasında sıcaklık neden önemlidir?","options":["İletken direnci sıcaklıkla değiştiği için.","Sıcaklık direnci hiçbir zaman etkilemez.","Sargı direnci yalnız sarım rengine bağlıdır."],"answer":0,"why":"Bakır sargı direnci sıcaklıkla değişir; karşılaştırma uygun referans sıcaklığına göre değerlendirilir."},"steps":["Varsayımsal iki farklı sıcaklıkta alınmış direnç kaydını düşün.","Ölçüm belirsizliği ve sıcaklık etkisini ayır.","Gerçek transformatör ölçümünü yalnız yetkin ekip ve güvenli prosedürle ilişkilendir."]},{"id":"panel-power-systems-outline-064","title":"12.7.7. Dağıtım Transformatörlerinin Bakım İşlemleri","previousQuiz":{"question":"“12.7.7. Dağıtım Transformatörlerinin Bakım İşlemleri” konusunda hangi temel teknik ilke doğrudur?","options":["Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir.","PE normal yük akımının dönüşüdür.","Terminal yerleşimi kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Güç, kumanda ve PE bağlantıları ayrı güvenlik/yerleşim koşullarıyla değerlendirilir. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Bakım kayıtlarında eğilim takibi ne işe yarar?","options":["Her arızayı kesin önler.","Önceki ölçümlere göre değişimleri fark etmeye yardım eder.","Üretici bakım koşullarını gereksiz kılar."],"answer":1,"why":"Zaman içinde sıcaklık, yalıtım ve durum kayıtlarının karşılaştırılması inceleme gerektiren değişimleri gösterebilir."},"steps":["Örnek bakım kayıtlarında tarih ve işletme koşullarını ayır.","Tek ölçümle uzun dönem eğilimi arasındaki farkı açıkla.","Canlı yüksek gerilim donanımına müdahale olmadan kayıt değerlendirmesi yap."]},{"id":"sensor-analog-apps-outline-119","title":"2.1.1.2. Eğim Sensörü","previousQuiz":{"question":"“2.1.1.2. Eğim Sensörü” konusunda hangi temel teknik ilke doğrudur?","options":["Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır.","PNP ve NPN her zaman aynı bağlanır.","Sensör uçları gövde renginden belirlenir."],"answer":0,"why":"İlgili temel ilke: Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Endüktif sensör, Kapasitif sensör, Optik sensör.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Basit eğim anahtarı sürekli açı değeri verir mi?","options":["Her zaman 0,01° hassasiyetle verir.","Doğrudan ivme vektörünün tamamını ölçer.","Hayır; çoğu basit eğim anahtarı yalnız eşik durumunu gösterir."],"answer":2,"why":"Anahtar tipi eğim algılaması ile sayısal ivmeölçer tabanlı açı kestirimi aynı değildir."},"steps":["Eşik durumuyla sürekli açı bilgisini ayır.","Örnek iki konum için açık/kapalı durum tablosu oluştur.","Gerçek kartın sensör kimliği ve eşik açısı doğrulanmadığından sayısal değer atama."]},{"id":"sensor-analog-apps-outline-126","title":"2.1.3.2. MAX4466 Elektret Mikrofon (Ses) Sensörü","previousQuiz":{"question":"“2.1.3.2. MAX4466 Elektret Mikrofon (Ses) Sensörü” konusunda hangi temel teknik ilke doğrudur?","options":["Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır.","PNP ve NPN her zaman aynı bağlanır.","Sensör uçları gövde renginden belirlenir."],"answer":0,"why":"İlgili temel ilke: Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Endüktif sensör, Kapasitif sensör, Optik sensör.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"MAX4466 tabanlı mikrofon kartında çıkış neden mutlak ses seviyesi ölçümü sayılmaz?","options":["Kazanç, mikrofon hassasiyeti ve kalibrasyon bilgisi gerekir.","Her analog çıkış doğrudan dB SPL verir.","Ses dalgası DC gerilime eşittir."],"answer":0,"why":"Elektret mikrofon ve yükselteç ses dalga biçimini elektriksel sinyale dönüştürür; dB SPL için akustik kalibrasyon gerekir."},"steps":["Sanal dalga biçimindeki DC ofset ile AC değişimi ayır.","Kazanç değişirse sinyal genliğinin nasıl değişebileceğini düşün.","Kartın gerçek pin ve kazanç değerlerini doğrulanmış sayma."]},{"id":"sensor-analog-apps-outline-130","title":"2.2.1.1. ACS712 Akım Sensörü","previousQuiz":{"question":"“2.2.1.1. ACS712 Akım Sensörü” konusunda hangi temel teknik ilke doğrudur?","options":["Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır.","PNP ve NPN her zaman aynı bağlanır.","Sensör uçları gövde renginden belirlenir."],"answer":0,"why":"İlgili temel ilke: Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"ACS712 ile akım kestiriminde sıfır akım ofseti neden çıkarılır?","options":["Çünkü her ACS712 0 A'da tam 0 V verir.","Çıkışın sıfır akımdaki referansı akım sinyalinden ayrılmalıdır.","Ofset akımın fiziksel yönünü daima yok eder."],"answer":1,"why":"Genel doğrusal yaklaşım I=(Vout−V0)/S; hassasiyet S varyanta ve koşullara bağlıdır."},"steps":["Varsayımsal V0=2,50 V, S=0,10 V/A seç.","2,70 V örnek çıkış için 2 A hesapla.","Bu sayıları gerçek ACS712 varyantı verisi veya izolasyon kabulü olarak kullanma."]},{"id":"sensor-analog-apps-outline-132","title":"2.2.2.1. Kızılötesi (IR) Yakınlık (Mesafe Ölçüm) Sensörü","previousQuiz":{"question":"“2.2.2.1. Kızılötesi (IR) Yakınlık (Mesafe Ölçüm) Sensörü” konusunda hangi temel teknik ilke doğrudur?","options":["Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır.","PNP ve NPN her zaman aynı bağlanır.","Sensör uçları gövde renginden belirlenir."],"answer":0,"why":"İlgili temel ilke: Sensörün giriş/çıkış ve besleme uçları modelinin terminal tanımıyla doğrulanır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Endüktif sensör, Kapasitif sensör, Optik sensör.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"IR yansımalı yakınlık algılamasında aynı mesafedeki iki yüzey neden farklı sinyal verebilir?","options":["IR sinyali yüzeyden hiç etkilenmez.","Her algılayıcı kesin mutlak mesafe verir.","Yüzey yansıtıcılığı, açı ve ortam ışığı etkileyebilir."],"answer":2,"why":"Optik yansıma ve sensörün ölçüm yöntemi çıktıyı etkiler; gerçek mesafe eğrisi modele özgüdür."},"steps":["Yakınlık eşiği ile kalibre edilmiş mesafe ölçümünü ayır.","Varsayımsal açık ve koyu yüzey tepkilerini karşılaştır.","Gerçek ürünün türü doğrulanmadan mesafe aralığı iddia etme."]},{"id":"workshop-safety-mechanics-outline-037","title":"1.1.1. Akım","previousQuiz":{"question":"“1.1.1. Akım” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Bir iletkenden 4 saniyede 8 C yük geçerse ortalama akım kaç amperdir?","options":["2 A","32 A","0,5 A"],"answer":0,"why":"I=ΔQ/Δt=8/4=2 A."},"steps":["Coulomb ve saniye birimlerini belirle.","Yükü süreye böl.","Ortalama akımla anlık akımın değişebileceğini açıkla."]},{"id":"workshop-safety-mechanics-outline-038","title":"1.1.2. Gerilim","previousQuiz":{"question":"“1.1.2. Gerilim” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Voltmetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"İki noktanın potansiyelleri 12 V ve 7 V ise birinciden ikinciye fark nedir?","options":["19 V","5 V","−19 V"],"answer":1,"why":"Vab=Va−Vb; ölçüm yönü ters çevrilirse işaret değişir."},"steps":["Referans noktasını belirt.","12−7 hesabını yap.","Prob yönü ters çevrilirse −5 V beklenmesini açıkla."]},{"id":"workshop-safety-mechanics-outline-051","title":"2.6.5. Transformatör","previousQuiz":{"question":"“2.6.5. Transformatör” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Transformatör, Ölçüm multimetresi.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"İdeal 2:1 sarım oranlı transformatörde 12 V AC girişte sekonder gerilim nedir?","options":["24 V","12 V","6 V"],"answer":2,"why":"İdeal Vp/Vs=Np/Ns; gerçek yükte gerilim düşümü ve kayıplar olabilir."},"steps":["Sarım oranını primer/sekonder olarak yaz.","12/2 hesabını yap.","Bu hesabı gerçek bağlantı ya da izolasyon doğrulamasıyla karıştırma."]},{"id":"workshop-safety-mechanics-outline-052","title":"2.7. ALTERNATİF AKIMDA FAZ FARKI","previousQuiz":{"question":"“2.7. ALTERNATİF AKIMDA FAZ FARKI” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: 1 faz AC kaynak, Dirençli AC yük, AC gerilim ölçümü.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"50 Hz sinüzoidal iki sinyal arasındaki 5 ms kayma kaç derecedir?","options":["90°","180°","5°"],"answer":0,"why":"T=1/50=20 ms; 5/20×360=90°. Önde/geride bilgisi zaman sırasından bulunur."},"steps":["Periyodu milisaniye cinsinden hesapla.","Zaman kaymasını periyoda böl.","Hangi sinyalin önde olduğunu dalga grafiği üzerinden ayır."]},{"id":"workshop-safety-mechanics-outline-053","title":"2.7.1. Alternatif Akımın Vektörlerle Gösterilmesi","previousQuiz":{"question":"“2.7.1. Alternatif Akımın Vektörlerle Gösterilmesi” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: 1 faz AC kaynak, Dirençli AC yük, AC gerilim ölçümü.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Fazör gösteriminde 3 V yatay ve 4 V dik bileşenin bileşkesi nedir?","options":["7 V","5 V","1 V"],"answer":1,"why":"Dik bileşenlerde büyüklük √(3²+4²)=5 V; aynı frekanslı sinüzoidal büyüklükler varsayılır."},"steps":["Dik bileşenleri eksenlerde göster.","Pisagor hesabını yap.","Tepe ve RMS büyüklüklerini aynı hesapta karıştırma."]},{"id":"circuit-simulation-pcb-outline-003","title":"4.4.1. Sanal Ölçü Aletleri (Virtual Instruments)","previousQuiz":{"question":"“4.4.1. Sanal Ölçü Aletleri (Virtual Instruments)” konusunda hangi temel teknik ilke doğrudur?","options":["Şema, net listesi ve PCB izlerinin elektriksel bağlantıları tutarlı olmalıdır.","PCB izi şemadan tamamen bağımsızdır.","Yalnız görünüm kısa devre testidir."],"answer":0,"why":"İlgili temel ilke: Şema, net listesi ve PCB izlerinin elektriksel bağlantıları tutarlı olmalıdır. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Sanal ölçü aleti, Gerçek multimetre karşılığı.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Sanal osiloskopta 2 ms/div ve bir periyot 5 bölme ise frekans kaçtır?","options":["10 Hz","500 Hz","100 Hz"],"answer":2,"why":"T=2×5=10 ms; f=1/0,01=100 Hz."},"steps":["Zaman tabanı ile bölme sayısını belirle.","Periyodu saniyeye dönüştür.","Sanal gösterimin gerçek cihaz bant genişliğini doğrulamadığını belirt."]},{"id":"workshop-safety-mechanics-outline-114","title":"4.2.1. Elektriksel Büyüklükler","previousQuiz":{"question":"“4.2.1. Elektriksel Büyüklükler” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Akım · ampermetre, Gerilim · voltmetre, Direnç.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"12 V ve 0,5 A DC yükte güç nedir?","options":["6 W","24 W","0,042 W"],"answer":0,"why":"DC örnekte P=V×I=6 W."},"steps":["Gerilim, akım ve güç birimlerini ayır.","12×0,5 işlemini yap.","Bir saat sabit çalışmanın 6 Wh enerjiye karşılık geldiğini hesapla."]},{"id":"workshop-safety-mechanics-outline-115","title":"4.4.1. Akım Birim Dönüşümleri","previousQuiz":{"question":"“4.4.1. Akım Birim Dönüşümleri” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: DC kaynak, Ampermetre, Dirençli yük.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"0,025 A kaç mA ve µA eder?","options":["2,5 mA ve 250 µA","25 mA ve 25000 µA","250 mA ve 2500 µA"],"answer":1,"why":"1 A=1000 mA=1000000 µA; iki dönüşüm aynı akımı gösterir."},"steps":["Amperi 1000 ile çarp.","Amperi 1000000 ile çarp.","Ölçüm ekranındaki birimin yanlış okunmasının ölçek hatasına yol açtığını açıkla."]},{"id":"workshop-safety-mechanics-outline-124","title":"6.5.2. LCR Metrelerin Yapısı ve Çalışması","previousQuiz":{"question":"“6.5.2. LCR Metrelerin Yapısı ve Çalışması” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: UNI-T UT33D+ multimetre, LCR metre, Ölçüm örneği direnç, Kırmızı prob, Siyah prob.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"Bir LCR metre 1 kHz'de ölçtüğü kondansatör değerini neden başka frekansta farklı gösterebilir?","options":["Kapasite birimi frekansa göre değişir.","Her kondansatör ideal ve frekanstan bağımsızdır.","Gerçek elemanın kayıpları ve eşdeğer devre modeli frekansa bağlı olabilir."],"answer":2,"why":"LCR metre AC uyarım ve empedans üzerinden eşdeğer parametreler kestirir."},"steps":["Ölçüm frekansı ile seri/paralel eşdeğer modeli ayır.","İdeal 100 nF için 1 kHz'de reaktansın yaklaşık 1592 Ω olduğunu hesapla.","Enerjisiz ve güvenli boşaltılmış eleman koşulunu belirt; gerçek ölçüm yapılmadı."]},{"id":"workshop-safety-mechanics-outline-131","title":"7.4.2. Diyodların Okunması ve Sağlamlık Kontrolü","previousQuiz":{"question":"“7.4.2. Diyodların Okunması ve Sağlamlık Kontrolü” konusunda hangi temel teknik ilke doğrudur?","options":["Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz.","Koruma koşulları eğitimde gereksizdir.","Enerji durumu kontrol edilmez."],"answer":0,"why":"İlgili temel ilke: Riskler değerlendirilmeden enerjili veya hareketli gerçek donanımda deneme yapılmaz. Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez."},"previousSteps":["Ders başlığını ve gösterilen elemanları okuyun: Diyot, Dijital multimetre.","Her elemanın adını ve temel görevini kütüphane bilgisiyle eşleştirin.","Çalışma alanında bağlı devre bulunup bulunmadığını kontrol edin.","Elemanların başlıktaki kavramı nasıl temsil ettiğini belirleyin.","Dersin sonunda eleman görevlerini kendi cümlenizle açıklayın."],"quiz":{"question":"İzole bir silikon diyotun ileri yönde yaklaşık 0,65 V göstermesi tek başına kesin sağlamlık kanıtı mıdır?","options":["Hayır; ters yön ve çalışma koşullarındaki davranış da önemlidir.","Evet; bütün arızaları dışlar.","Hayır; her silikon diyot ileri yönde sonsuz direnç göstermelidir."],"answer":0,"why":"Diyot test modu sınırlı akımda ileri gerilim düşümünü gösterir; kaçak ve yük altında davranış ayrıca incelenir."},"steps":["Varsayımsal ileri ve ters yön okumalarını karşılaştır.","İleri yönde kısa devre benzeri okuma ile iki yönde açık devreyi ayır.","Enerjisiz izole parça dışında ölçüm sonucu varsayma."]}];const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const bad=records.filter(r=>{const l=L.byId[r.id];return !l||l.title!==r.title||l.kind!=='quiz'||!l.project?.referenceOnly||!same(l.quiz,r.previousQuiz)||!same(l.beginnerSteps,r.previousSteps);}).map(r=>r.id);if(bad.length){L._batch17SupplementStatus={status:'BLOCKED_SOURCE_MISMATCH',mismatches:bad};return;}for(const r of records){const l=L.byId[r.id];l.quiz=r.quiz;l.beginnerSteps=[...r.previousSteps,...r.steps];l.batch17Supplement={sourcePageVerified:false,nativeAcceptance:false,physicalAcceptance:false,kind:'supplemental-engineering',previousQuiz:r.previousQuiz};}L._batch17Supplement=true;L._batch17SupplementStatus={status:'APPLIED',count:records.length};})(typeof window==='undefined'?globalThis:window);
