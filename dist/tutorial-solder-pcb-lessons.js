(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;
 if(!L?.byId)throw Error('Lehimleme ve PCB dersleri yüklenmedi');
 const pcb=n=>'circuit-simulation-pcb-outline-'+n;
 const workshop=n=>'workshop-safety-mechanics-outline-'+n;
 const solderSafety='Bu görsel ders gerçek lehimleme yapmaz. Sıcak alet ve duman riski olan gerçek çalışmalar öğretmen gözetiminde, uygun havalandırma ve koruma ile yapılır. Enerjili karta işlem veya direnç ölçümü yapılmaz.';
 const pcbSafety='Bu görsel ders fiziksel kart üretmez. Kartın gerçek kontrolü besleme ayrılmış ve depolanmış enerji güvenle giderilmişken yetkili gözetiminde yapılır.';
 // Her kayıt mevcut malzeme örneğini ve quiz tipini korur. Gözlemler
 // varsayımsal örneklerdir; gösterilen karttan alınmış ölçümler değildir.
 const edits=[
 {id:pcb('015'),types:['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb'],
 goal:'Şema, PCB yerleşimi ve üretilen kart arasındaki ilişkiyi açıklayabilmek.',
 text:'Şema hangi uçların birbirine elektriksel olarak bağlı olduğunu gösterir. PCB yerleşimi bu bağlantıları bakır yollarla taşır. Yol kopuksa akım yolu kesilir; ayrı iki yol birleşirse istenmeyen bağlantı oluşabilir.',
 steps:['Tahmin et: Şemada S1 ile R1 aynı ağdaysa baskı devrede bu iki uç nasıl bağlanmalıdır?','Örnek kanıt: Eleman takılmamış, enerjisiz bir kartta aynı bakır ağın iki ucu arasında düşük direnç; iki ayrı, bağlantısız ağ arasında açık devre beklenir.','Neden-sonuç: Kopuk yol ve istenmeyen lehim köprüsünün akım yoluna etkisini çiz.','Kendini değerlendir: Görünüşü güzel bir kartın neden yine de ölçüm gerektirdiğini açıkla.'],
 obs:['Örnek ağ A: S1 çıkışı → R1 girişi. Örnek ağ B: 0 V. Bu iki ağ şemada birleşmiyorsa çıplak kartta da birleşmemelidir.'],
 q:'Şema ayrı iki ağ gösteriyor; çıplak kartta bu ağlar birbirine bağlı çıkıyor. Ne araştırılır?',opts:['Normal çalışma','İstenmeyen bakır veya lehim köprüsü','Akımın birimini'],answer:1,why:'Ayrı ağların iletkenle birleşmesi yanlış bağlantı, bazı durumlarda kısa devre oluşturur.',safety:pcbSafety},
 {id:workshop('136'),types:['tutorial-soldering','tutorial-soldering'],
 goal:'Lehim bağlantısının elektriksel ve mekanik amacını kavrayabilmek.',
 text:'Lehim bağlantısı eleman bacağı ile kartın bakır pedi arasında iletken bir birleşim oluşturur. Lehim istasyonu kontrollü ısı sağlar; lehim ve yardımcı araçlar bağlantının kurulması ve incelenmesine yardım eder.',
 steps:['Tahmin et: Eleman bacağı pedden ayrılmışsa seri devrede lamba yanar mı?','Örnek kanıt: Tek akım yolu olan bir devrede açık birleşim varsa akım sıfıra iner.','Neden-sonuç: Sağlam birleşim ile gevşek birleşimin neden farklı davranabileceğini çiz.','Kendini değerlendir: Isı, temiz bağlantı ve elektriksel sürekliliğin görevlerini ayır.'],
 obs:['Örnek seri devrede başka akım yolu yoksa kopmuş lehim akımı keser.'],q:'Tek akım yolundaki lehim bağlantısı koparsa ne beklenir?',opts:['Akım kesilir','Besleme gerilimi iki kat olur','Lehim kendiliğinden onarılır'],answer:0,why:'Seri yol açıldığında kapalı akım dolaşımı kalmaz.',safety:solderSafety},
 {id:workshop('137'),types:['tutorial-soldering','tutorial-soldering'],
 goal:'Lehim istasyonu, lehim, akı ve inceleme araçlarının görevlerini ayırt edebilmek.',
 text:'Havya kontrollü ısı verir. Lehim alaşımı bağlantıyı oluşturur. Akı (flux), yüzey oksitlerinin etkisini azaltarak lehimin yüzeye yayılmasına yardımcı olur. Büyüteç ve ölçü aleti farklı türde kontrol sağlar.',
 steps:['Tahmin et: Yalnız büyüteç kullanarak elektriksel süreklilik kesin görülebilir mi?','Örnek kanıt: Büyüteç görünür köprüyü gösterebilir; enerjisiz çıplak izde direnç ölçümü iletken yol hakkında kanıt verir.','Neden-sonuç: Kötü ıslanma ile güvenilmez bağlantı arasındaki ilişkiyi açıkla.','Kendini değerlendir: Havya, akı ve ölçü aletinin görevini birer kısa cümle ile eşleştir.'],
 obs:['Görsel kontrol ve elektriksel kontrol birbirini tamamlar.'],q:'Akının temel görevi hangisidir?',opts:['Gerilimi yükseltmek','Kartı beslemek','Lehimin yüzeye yayılmasına yardımcı olmak'],answer:2,why:'Akı oksit etkisini azaltmaya ve ıslanmaya yardım eder. Besleme elemanı değildir.',safety:solderSafety},
 {id:workshop('138'),types:['tutorial-soldering','tutorial-soldering'],
 goal:'Lehim bağlantısında doğru konum ve işlem sonrası kontrolün önemini açıklayabilmek.',
 text:'Elektrik bağlantısı kurulmadan önce elemanın yeri, uçları ve varsa polaritesi şemayla karşılaştırılır. Lehim birleşimi ped ile eleman bacağını bağlar. Soğumuş birleşimin görünümü ve elektriksel bağlantısı ayrı kontrol edilir.',
 steps:['Tahmin et: Polarize bir LED ters yönde yerleşirse bağlantı sağlam olsa da beklenen ışık oluşur mu?','Örnek kanıt: Düşük gerilimli LED devresinde LED’in anot ve katot yönünü şemayla karşılaştır.','Neden-sonuç: Sağlam lehim ile doğru eleman yönünün iki ayrı koşul olduğunu açıkla.','Kendini değerlendir: Besleme vermeden önce hangi yerleşim ve bağlantı kontrollerini ararsın?'],
 obs:['LED örneğinde doğru yön ve uygun seri akım sınırlaması gerekir.'],q:'Lehimler sağlam görünmesine rağmen polarize LED ters yerleştirilmişse ne yapılır?',opts:['Daha yüksek gerilim denenir','Enerji vermeden yön şemayla karşılaştırılır','Seri direnç kaldırılır'],answer:1,why:'Polarite hatası lehimin sağlamlığından bağımsızdır. Gerilimi artırmak veya korumayı kaldırmak uygun değildir.',safety:solderSafety},
 {id:workshop('139'),types:['tutorial-soldering','tutorial-soldering'],
 goal:'Kopuk lehim ile lehim köprüsünü elektriksel sonuçlarına göre ayırt edebilmek.',
 text:'Kopuk birleşim akım yolunu açabilir. İki ayrı pedi birleştiren lehim köprüsü istenmeyen iletken yol oluşturur. Yetersiz ıslanma veya çatlak güvenilmez temas oluşturabilir. Görünüş tek başına sağlamlık kanıtı değildir; kurşunsuz lehim mat görünebilir.',
 steps:['Tahmin et: Ayrı iki ped arasında beklenmeyen düşük direnç hangi kusuru düşündürür?','Örnek kanıt: Eleman takılmamış kartta A1–A2 aynı ağ için yaklaşık 0 Ω; A1–B1 farklı ağ için OL beklenir.','Neden-sonuç: Kopuk bağlantı neden akımı durdurabilir, köprü neden istenmeyen yol açabilir?','Kendini değerlendir: Her mat lehimi hatalı saymanın neden doğru olmadığını söyle.'],
 obs:['Örnek ölçümlerde prob ve iz direnci nedeniyle değer tam 0 Ω olmayabilir. Dolu kartta paralel yollar sonucu etkiler.'],q:'Çıplak kartın ayrı A ve B ağları arasında yaklaşık 0 Ω okunması neyi düşündürür?',opts:['Frekans değişimini','Normal izolasyonu','İstenmeyen iletken köprüyü'],answer:2,why:'Ayrı ağlar arasında düşük direnç beklenmez. Kartın net bağlantısı ve görünümü birlikte incelenir.',safety:solderSafety},
 {id:workshop('140'),types:['tutorial-soldering','tutorial-soldering'],
 goal:'Lehim sökme işleminin kart ve elemanlara verebileceği hasarı tanıyabilmek.',
 text:'Lehim sökme araçları birleşimdeki lehimi uzaklaştırmak için kullanılır. Aşırı ısı veya zorlayıcı mekanik kuvvet bakır pedi ve elemanı hasarlayabilir. Söküm sonrası kart üzerindeki bağlantı yolları ve komşu pedler tekrar değerlendirilir.',
 steps:['Tahmin et: Bir bakır ped karttan ayrılırsa bağlantı ne olabilir?','Örnek kanıt: Şemaya göre aynı ağda olan iki noktanın enerjisiz çıplak kartta artık açık devre göstermesi yol veya ped hasarını düşündürür.','Neden-sonuç: Gereksiz kuvvetin bakır katmana etkisini açıkla.','Kendini değerlendir: Söküm sonrası neden komşu pedler de incelenmelidir?'],
 obs:['Örnek açık devre ölçümü hasarın yerini tek başına kesin belirlemez; görsel kontrol de gerekir.'],q:'Söküm sonrası aynı ağın iki ucu açık devre çıkarsa ne araştırılır?',opts:['Ped veya iz kopması','Besleme frekansı','Lehim renginin adı'],answer:0,why:'Bağlantı önceden aynı ağdaysa açık devre sonucu kopukluk ihtimaline işaret eder.',safety:solderSafety},
 {id:pcb('016'),types:['tutorial-pcb-layout','tutorial-pcb'],
 goal:'PCB paterninin şemadaki bağlantıları, yerleşimi ve eleman ayak izlerini taşımasını anlayabilmek.',
 text:'Patern, bakır yolları ve pedleri gösteren kart desenidir. Eleman ayak izi, bacakların aralığı ve yönü ile eşleşmelidir. Yollar arasındaki boşluk ve bağlantılar tasarım kurallarıyla kontrol edilir.',
 steps:['Tahmin et: Şemada iki ayrı ağ yanlışlıkla aynı bakır yola bağlanırsa ne olur?','Örnek kanıt: Net listesinde R1/1 ile S1/2 aynı ağda; 0 V başka ağda. Çizimde bu eşleşmeleri izle.','Neden-sonuç: Yanlış ayak izi veya ayna yönünün montaja etkisini açıkla.','Kendini değerlendir: Şema kontrolü ve yerleşim kontrolünün neden ayrı olduğunu belirt.'],
 obs:['Örnek bağlantı bir net listesi düşünme alıştırmasıdır; ekrandaki kart için gerçek ölçüm kaydı değildir.'],q:'PCB paternindeki pedler neyle eşleşmelidir?',opts:['Ekranın büyütmesiyle','Elemanın ayak izi ve şema bağlantılarıyla','Sadece yazı tipiyle'],answer:1,why:'Fiziksel bacak aralığı ve doğru ağ eşleşmesi kartın monte edilmesini ve çalışmasını sağlar.',safety:pcbSafety},
 {id:pcb('017'),types:['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb'],
 goal:'Şemadan fiziksel karta geçişte bağlantı bütünlüğünü denetleyebilmek.',
 text:'Şema elektriksel bağlantı hedefini, patern bakır desenini, plakete aktarılan kart ise üretilmiş bağlantıları temsil eder. Üretim sırasında açık izler ve istenmeyen birleşmeler ortaya çıkabilir. Kart kontrol edilmeden devreye enerji verilmez.',
 steps:['Tahmin et: Bir bakır yolun ortası eksikse aynı ağın uçları nasıl ölçülür?','Örnek kanıt: Çıplak kart için aynı ağda düşük direnç, farklı bağlantısız ağlarda OL bekle.','Neden-sonuç: Şema doğru olsa bile kart üretim kusurunun neden akım yolunu bozabileceğini açıklayarak çiz.','Kendini değerlendir: Şema, patern ve kart arasında üç kontrol noktası say.'],
 obs:['Çıplak kart kontrolü beslemesiz ve eleman takılı olmayan örnek üzerinden düşünülür.'],q:'Şema doğru olduğu halde fiziksel kart neden çalışmayabilir?',opts:['Patern veya üretimde iz kopmuş olabilir','Şemalar elektriksel bağlantı içermez','Gerilim her zaman sıfırdır'],answer:0,why:'Gerçek karttaki iletken yollar şemadaki ağları eksiksiz taşımak zorundadır.',safety:pcbSafety},
 {id:workshop('141'),types:['tutorial-pcb-layout','tutorial-pcb'],
 goal:'Patern aktarımında ölçek, bakır yüz yönü ve hizalamanın önemini kavrayabilmek.',
 text:'Patern aktarımı kart deseninin bakır yüzeye doğru ölçek ve yönde taşınmasıdır. Yönteme ve bakış yönüne bağlı ayna ihtiyacı değişebilir. Uygulanacak yöntemin kendi doğrulama koşulları esas alınır.',
 steps:['Tahmin et: Bir asimetrik konektör deseni yanlış aynalanırsa bacak sırası ne olur?','Örnek kanıt: 1–2–3 olarak işaretli üç pedi aynı bakış yönündeki ayak izi ve kart çizimi ile karşılaştır.','Neden-sonuç: Ölçek veya yön hatasının neden bacakların yanlış pede gitmesine yol açtığını açıkla.','Kendini değerlendir: Ayna yönü ve ölçek için hangi iki kanıtı ararsın?'],
 obs:['Bir görünüşün ayna görüntüsü diğer bakış yönüne eşdeğer olabilir; karşılaştırma aynı referans yönünde yapılmalıdır.'],q:'Patern yönü nasıl doğrulanmalıdır?',opts:['Her zaman aynalanarak','Her zaman aynasız bırakılarak','Bakır yüz ve ayak izi aynı referans yönünde karşılaştırılarak'],answer:2,why:'Ayna gereksinimi yönteme ve bakış yönüne bağlı olduğundan sabit bir kural yeterli değildir.',safety:pcbSafety},
 {id:pcb('018'),types:['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb'],
 goal:'Bakır uzaklaştırma aşamasının amacını ve üretim kusurlarını kavramsal olarak açıklayabilmek.',
 text:'Baskı devre üretiminde istenmeyen bakır bölgelerin uzaklaştırılmasıyla gereken iletken izler kalır. Korunması gereken izlerin zarar görmesi açık devreye; kalması istenmeyen bakırın iki ağı birleştirmesi istenmeyen bağlantıya yol açabilir. Bu ders kimyasal hazırlama veya gerçek banyo uygulaması içermez.',
 steps:['Tahmin et: Korunması gereken ince yol koparsa elektriksel sonuç ne olabilir?','Örnek kanıt: Çıplak ve enerjisiz kart için şemada aynı ağın iki ucu arasında OL sonucu düşün; hangi kusura işaret ettiğini söyle.','Neden-sonuç: İstenmeyen iki ağ birleşmesi ile açık izin farkını açıklayan iki küçük çizim yap.','Kendini değerlendir: Kimyasal üretim sonucunun neden yalnız görünüşle kabul edilemeyeceğini açıkla.'],
 obs:['Bu teorik örnek kimyasal madde, oran, sıcaklık, süre veya uygulama tarifi vermez.'],q:'İstenmeyen bakır iki ayrı ağ arasında kalırsa ne olabilir?',opts:['Kapasite her zaman artar','İstenmeyen iletken bağlantı oluşabilir','Ağlar kesin olarak yalıtılır'],answer:1,why:'Kalan bakır iki ağ arasında elektriksel yol oluşturabilir.',safety:'Kimyasal işlem yalnız yetkin eğitmen tarafından uygun laboratuvar ve kurumun güvenlik prosedürleriyle ele alınır. Öğrenci bu derste kimyasal hazırlamaz veya kullanmaz.'},
 {id:pcb('019'),types:['tutorial-schematic-editor','tutorial-pcb-layout','tutorial-pcb'],
 goal:'Kartı enerji vermeden önce şema, polarite ve bağlantı açısından değerlendirebilmek.',
 text:'Örnek bir LED kartında besleme, seri akım sınırlayıcı ve LED yönü şemayla eşleşmelidir. Pozitif ve 0 V ağlarının yanlış birleşmesi, açık iz veya ters LED yerleşimi farklı arızalara yol açabilir. Görsel ders, kontrol mantığını öğretir; gerçek ölçüm göstermez.',
 steps:['Tahmin et: Seri direnç ile LED arasındaki iz açık ise devre akımı ne olur?','Örnek kanıt: Çıplak kart için aynı ağları ve birbirinden ayrılmış ağları net listesi ile karşılaştır. Elemanlı kartta paralel yollar dikkate alınır.','Neden-sonuç: LED yönü, seri direnç ve besleme polaritesinin rollerini ayrı açıkla.','Kendini değerlendir: Bir arızalı kart için enerjisiz inceleme sonucuna dayanarak hangi kontrolü önceliklendirirsin?'],
 obs:['Örnek: Tek seri LED yolunun açık olması akımı keser. Yanlış polarite ve kısa devre ayrı olasılıklardır.'],q:'Tek seri LED yolunda açık iz bulunursa beklenen akım nedir?',opts:['Her durumda maksimum akım','Besleme ile aynı sayısal değer','Yaklaşık 0 A'],answer:2,why:'Başka yol yoksa açık devre akım dolaşımını engeller.',safety:pcbSafety}
 ];
 // Tüm varsayımlar doğrulanmadan hiçbir ders değiştirilmez.
 const valid=edits.every(e=>{
  const l=L.byId[e.id];return l?.kind==='quiz'&&l.project?.wires?.length===0&&
   l.project.components.map(c=>c.typeId).join('|')===e.types.join('|');
 });
 if(!valid){L._solderPcbRepair=false;return;}
 const roles={
  'tutorial-schematic-editor':'Şema, uçlar ve elektriksel ağların referansıdır.',
  'tutorial-pcb-layout':'Bakır yolların, pedlerin ve ayak izlerinin yerleşimini temsil eder.',
  'tutorial-pcb':'Üretilmiş kartı ve bağlantı kontrolü kavramını temsil eder.'
 };
 for(const e of edits){
  const l=L.byId[e.id];
  l.summary=l.learningGoal=e.goal;
  l.explanation=e.text+' Bu ders bağlantısız görsel kavram çalışmasıdır; örnek sonuçlar ölçülmüş veri değildir.';
  l.safety=e.safety;l.beginnerSteps=e.steps.slice();
  l.quiz={question:e.q,options:e.opts.slice(),answer:e.answer,why:e.why};
  l.materials=l.materials.map((m,i)=>({...m,why:roles[m.typeId]||
   (i===0?'Lehim istasyonu kontrollü ısı kaynağını temsil eder.':'Lehimleme ve inceleme araçları bağlantı kurma ve kontrol görevlerini temsil eder.')}));
  l.practiceGuide={...l.practiceGuide,version:'practice-pcb-solder-v1',heading:'Tahmin, örnek kanıt ve öz değerlendirme',method:'reference-only',
   virtualOnly:true,canonicalGraphUnchanged:true,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:e.steps.slice(),observations:e.obs.slice()};
  l.pedagogyReview={...l.pedagogyReview,titleTopologyStatus:'REVIEW',physicalAcceptance:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,solderPcbReview:'V1'};
 }
 L._solderPcbRepair=true;
})(typeof window==='undefined'?globalThis:window);
