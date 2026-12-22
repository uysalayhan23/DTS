(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('Arduino dersleri yüklenmedi');
 // Concept-only references. Arduino UNO and LCD examples do not execute here.
 // References: https://docs.arduino.cc/hardware/uno-rev3/
 // https://docs.arduino.cc/learn/programming/sketches/
 // https://docs.arduino.cc/libraries/liquidcrystal/
 const records=[
  [17,'Mikrodenetleyicinin temel birimleri',
   'Mikrodenetleyici, programı yürüten işlemciyi, belleği ve çevre birimlerini aynı yongada birleştirir. Örneğin UNO R3 üzerindeki ATmega328P, girişleri okuyup programdaki karara göre çıkışları yönetebilir. Kartın kendisiyle üzerindeki mikrodenetleyiciyi ayırt et.',
   'Bir mikrodenetleyicinin temel bileşimi hangisidir?','İşlemci, bellek ve çevre birimleri','Yalnız güç transistörü','Yalnız ekran ve klavye',
   'İşlemci komutları yürütür, bellek program ve verileri tutar, çevre birimleri dış dünyayla iletişim kurar.',
   'Bir butona basıldığında işlemci ve giriş biriminin görevlerini ayrı ayrı anlat.'],
  [18,'Mikrodenetleyici ailesi seçimi',
   'Mikrodenetleyiciler pin sayısı, bellek, besleme ve çevre birimleri bakımından değişir. Küçük bir gösterge için yeterli olan bir model, çok sayıda sensör ve haberleşme hattı için yetersiz kalabilir. Model seçerken önce uygulamanın gereksinimlerini listele.',
   'İki mikrodenetleyici ailesini karşılaştırırken hangi bilgi işe yarar?','Gerekli pin, bellek ve haberleşme özellikleri','Yalnız kartın rengi','Yalnız ürün adındaki harf sayısı',
   'Çeşitler arasındaki donanım farkları uygulamanın ihtiyaç duyduğu giriş, bellek ve arayüzleri karşılamalıdır.',
   'İki sensör ve bir ekran gereken örnekte hangi arayüzleri ararsın?'],
  [19,'Donanım birimlerinin görevleri',
   'GPIO uçları sayısal giriş veya çıkış olarak kullanılabilir. ADC, uygun analog gerilimi sayısal bir değere dönüştürür. zamanlayıcılar zamanlama ve PWM gibi işlerde görev alır. Saat frekansı işlem adımlarının zamanlamasını etkiler, pinlerin güç sınırlarını kaldırmaz.',
   'Analog gerilimi sayısal değere çeviren birim hangisidir?','ADC','GPIO çıkış mandalı','Reset düğmesi',
   'ADC giriş gerilimini çözünürlüğüne ve referansına göre sayısallaştırır.',
   'GPIO ile ADC arasındaki farkı bir buton ve potansiyometre üzerinden açıkla.'],
  [20,'Programlama dili ve Arduino taslağı',
   'Mikrodenetleyici programı seçilen karta uygun araçlarla derlenir. Arduino taslaklarında C/C++ temelli bir dil kullanılır. setup() başlangıçta bir kez, loop() ise ardından tekrar tekrar çalışır.',
   'Arduino taslağında başlangıç ayarı için hangi işlev kullanılır?','setup()','loop()','Serial.print()',
   'setup() başlangıç ayarlarını yapar. loop() düzenli olarak tekrarlanır.',
   'Bir giriş pinini ayarlamak ile onu sürekli okumak hangi işlevlere uygundur?'],
  [21,'Girişten çıkışa karar',
   'Bir butonun durumu girişten okunabilir. Program bu bilgiyi değerlendirip LED gibi bir çıkışa komut verir. Girişin elektriksel seviyesi ve kullanılan bağlantı, karar koşulunun doğru yazılmasını etkiler.',
   'Butonla LED kontrolünde doğru düşünme sırası hangisidir?','Girişi oku, koşulu değerlendir, çıkışı ayarla','Çıkışı oku, beslemeyi kaldır, giriş yaz','Her zaman çıkışı aç',
   'Kontrol programı giriş bilgisini değerlendirerek çıkış komutunu belirler.',
   'Butonun serbest ve basılı durumları için iki ayrı çıkış tahmini yap.'],
  [22,'Donanım bağlantısının temeli',
   'Bir kartın besleme uçları ve sinyal uçları farklı görevler taşır. Tek uçlu sinyallerde uygun ortak referans ve gerilim sınırları önemlidir. Gerçek bağlantıdan önce kartın pin şemasını ve bağlı elemanın veri sayfasını karşılaştır.',
   'Tek uçlu bir sensör sinyalini karta bağlarken hangi kontrol gereklidir?','Besleme, ortak GND ve sinyal seviyesi uyumu','Sensör çıkışını doğrudan şebekeye bağlamak','GND ve gerilim sınırlarını yok saymak',
   'Sinyalin doğru okunması için referans ve izin verilen gerilim seviyeleri uyumlu olmalıdır.',
   'UNO üzerindeki GND ile sinyal girişinin görevini ayır.'],
  [23,'Mikroişlemci ve mikrodenetleyici',
   'Mikroişlemci temel olarak komutları yürütür ve çoğu tasarımda dış bellek veya çevre birimleriyle kullanılır. Mikrodenetleyici işlemciyi, belleği ve çevre birimlerini bir araya getirir. İki yaklaşımın seçimi uygulamanın gereksinimlerine bağlıdır.',
   'Mikrodenetleyiciyi ayırt eden yaygın özellik hangisidir?','İşlemci, bellek ve çevre birimlerinin aynı yongada bulunması','Hiç program çalıştırmaması','Her zaman harici ekran gerektirmesi',
   'Mikrodenetleyicide temel işlemci, bellek ve çevre birimleri bütünleşiktir.',
   'Bir kontrol kartı ile genel amaçlı işlemci sisteminin çevre birimlerini karşılaştır.'],
  [24,'Uygulamaya göre seçim',
   'Önce kaç giriş ve çıkış gerektiğini belirle. Ardından besleme gerilimini, bellek kapasitesini ve gerekli haberleşme arayüzlerini incele. Seçilen modelin veri sayfasıyla gereksinimleri karşıladığını doğrula.',
   'I²C ekran ve üç sensör için seçim yaparken ilk kontrol nedir?','Gerekli pinler, arayüzler ve gerilim uyumu','Yalnız kartın boyası','Sadece en yüksek saat frekansı',
   'Uygulama gereksinimleri pin, arayüz, bellek ve gerilim uyumuyla birlikte değerlendirilir.',
   'İki aday kart için gereksinim tablosu hazırlamayı düşün.'],
  [25,'Pinleri eşleştirme',
   'Bir sensörün besleme, GND ve sinyal uçlarını ayrı ayrı tanı. Sinyali işlevine uygun girişe bağlamak ve gerilim seviyesini doğrulamak gerekir. Bu kartta kablolu bir bağlantı çalıştırılmıyor, pin adlarını kaynak şemasıyla karşılaştır.',
   'Analog çıkışlı bir sensörün sinyali için hangi giriş uygundur?','Uyumlu bir analog giriş','Rastgele bir güç çıkışı','Yalnız reset ucu',
   'Analog sinyal uygun ADC girişinde okunabilir. gerilim aralığı da kontrol edilir.',
   'Besleme, GND ve sinyal uçlarını bir pin şemasında işaretlemeyi düşün.'],
  [26,'Arduino editörünün görevi',
   'Arduino IDE, taslak yazmak ve düzenlemek için bir ortam sunar. Verify komutu kodu derler, Upload uygun karta yükler. Seri Monitör, program seri veri gönderiyorsa bu veriyi izlemeye yardımcı olur.',
   'Arduino IDE içinde yalnız derleme hatalarını kontrol etmek için ne seçilir?','Verify','Serial Monitor','Yeni dosya aç',
   'Verify taslağı derler. karta yükleme ayrı bir işlemdir.',
   'Kod yazma, derleme ve karta yükleme aşamalarını sırala.'],
  [27,'Editör ve kart desteği kurulumu',
   'IDE uygulaması kod düzenleme ortamıdır. Kullanılacak karta ait kart paketi, derleme ve yükleme araçlarını sağlar. Kurulumdan sonra uygun kart desteğini ve kart seçimini kontrol etmek gerekir.',
   'IDE kuruluysa farklı bir kart için ayrıca ne gerekebilir?','O karta uygun kart paketinin kurulması','Tüm pinlerin kısa devre edilmesi','Seri monitörün sürekli açık olması',
   'Kart paketi hedef kartın derleme ve yükleme desteğini sağlar.',
   'IDE kurulumuyla kart paketinin kurulumu arasındaki farkı açıkla.'],
  [28,'Editör menülerini ayırt etme',
   'Verify, taslağın derlenmesini ister. Upload, seçilen hedef karta programı yüklemeyi başlatır. Seri Monitör ise seri iletişim çıktısını izlemek için kullanılır.',
   'Programın gönderdiği seri metni hangi araçla izlersin?','Seri Monitör','Verify','Yeni taslak',
   'Seri Monitör seri bağlantıdaki veriyi gösterir. program uygun hızda veri göndermelidir.',
   'Bir derleme hatası ile seri çıktı eksikliğinde hangi aracı kontrol edersin?'],
  [29,'Derleme ve yükleme sırası',
   'Önce hedef kartı seçip taslağı derleyerek sözdizimi ve derleme hatalarını kontrol et. Ardından doğru bağlantı noktası seçiliyken Upload ile karta yükle. Başarılı derleme tek başına kartın beklenen fiziksel davranışını doğrulamaz.',
   'Verify başarılı olduktan sonra programı karta aktarmak için ne gerekir?','Doğru kart ve bağlantı noktasıyla Upload','Yalnız editörü kapatmak','Sadece dosya adını değiştirmek',
   'Yükleme için hedef kart ve bağlantı noktası uygun olmalıdır.',
   'Derleme hatası ile yükleme hatasının hangi aşamada görüldüğünü ayır.'],
  [30,'LCD uygulamasında veri yolu',
   'Karakter LCD, metni satır ve sütun düzeninde gösterir. Paralel bağlantıda kontrol ve veri hatları kullanılır, I²C dönüştürücülü modülde ise kartla iletişim SDA ve SCL üzerinden yapılır. Besleme ve GND bağlantıları ayrıca gerekir.',
   'I²C dönüştürücülü LCD ile veri iletişiminde hangi hatlar kullanılır?','SDA ve SCL','Yalnız VCC','Yalnız GND',
   'I²C veri ve saat hatlarını kullanır, modülün uygun beslemeye de ihtiyacı vardır.',
   'Paralel LCD ile I²C modülünün bağlantı farkını karşılaştır.'],
  [31,'LCD boyutu ve arayüzü',
   '16×2 karakter LCD, iki satırda on altışar karakter gösterebilir. Ekranın karakter boyutu ile haberleşme arayüzü ayrı özelliklerdir. I²C dönüştürücü eklenmiş bir 16×2 modül de aynı karakter düzenini kullanır.',
   '16×2 gösterimi neyi anlatır?','Her satırda 16 karakter ve 2 satır','16 V besleme ve 2 A akım','16 veri hattı ve 2 saat',
   '16×2 ifadesi karakter sütunu ve satır sayısını belirtir.',
   'Aynı boyuttaki paralel ve I²C ekranların arayüzlerini karşılaştır.'],
  [32,'LCD komutlarının sırası',
   'HD44780 uyumlu karakter LCD için kullanılan kütüphaneye göre başlatma çağrısı değişebilir. LiquidCrystal örneğinde begin(16, 2) ekran boyutunu ayarlar, setCursor(sütun, satır) yazma konumunu seçer. print() seçilen konumdan metin yazar.',
   'Metni ikinci satırdan başlatmadan önce hangi işlev kullanılır?','setCursor(0, 1)','print(0, 1)','delay(0, 1)',
   'Sütun ve satır numaraları sıfırdan başlar, setCursor yazma konumunu seçer.',
   'Başlatma, konum seçme ve yazma işlemlerini sıraya koy.']
 ];
 const plans=[];
 for(const [n,goal,explanation,question,correct,a,b,why,prompt] of records){
  const id='microcontroller-apps-outline-'+String(n).padStart(3,'0'),l=L.byId[id];
  if(!l||l.kind!=='quiz'||l.project?.referenceOnly!==true||l.project.wires?.length||
     l.practiceGuide?.method!=='reference-only'||
     l.quiz?.options?.[l.quiz.answer]!=='Giriş/çıkış ve besleme pinleri gerilim sınırı ve ortak referansla incelenir.')
   continue; // Preserve a newer authored lesson if its baseline has changed.
  plans.push({l,n,goal,explanation,question,correct,a,b,why,prompt});
 }
 for(const {l,n,goal,explanation,question,correct,a,b,why,prompt} of plans){
  const answer=n%3,options=[a,b];options.splice(answer,0,correct);
  l.summary=explanation.split('. ')[0]+'.';l.learningGoal='Ders sonunda “'+goal+'” konusundaki görevleri ve koşulları bir örnekle açıklayabilmelisin.';
  l.explanation=explanation;l.quiz={question,options,answer,why};
  l.beginnerSteps=[prompt,'Açıklamadaki temel görevleri ayır ve örnekle ilişkilendir.',
   question+' Yanıtını seçmeden önce gerekçeni düşün.',
   'Yanıtını gerekçeyle karşılaştır ve hangi bilgiyi kullandığını açıkla.'];
  l.practiceGuide={...l.practiceGuide,heading:'Kavramı incele ve açıkla',
   steps:[prompt,'Açıklamadaki görevleri ve koşulları sırala.',question,
    'Yanıtını dersin gerekçesiyle karşılaştır. Bu kartta program veya bağlı devre çalıştırılmaz.'],
   observations:[explanation,why]};
  const keywords={
   17:['işlemci','bellek','çevre birimi'],18:['pin sayısı','bellek','arayüz'],
   19:['GPIO','ADC','zamanlayıcı'],20:['C/C++','setup','loop'],
   21:['digitalRead','koşul','digitalWrite'],22:['besleme','GND','sinyal seviyesi'],
   23:['mikroişlemci','mikrodenetleyici'],24:['gereksinim','gerilim uyumu','arayüz'],
   25:['pin şeması','ADC','GND'],26:['IDE','Verify','Upload'],
   27:['IDE','kart paketi'],28:['Verify','Upload','Seri Monitör'],
   29:['derleme','kart seçimi','bağlantı noktası'],30:['LCD','SDA','SCL'],
   31:['16×2','karakter LCD','I²C'],32:['begin','setCursor','print']
  };
  l.concepts=[goal,...keywords[n]];
  for(const m of l.materials||[]){
   if(m.typeId==='arduino-uno')m.why='UNO R3 bu başlıktaki kavramı incelemek için görsel bir kart örneğidir. Bu kartta program veya bağlantı çalıştırılmaz.';
   if(m.typeId==='arduino-lcd1602-i2c')m.why='16×2 karakter LCD ve I²C arayüzlü modül için görsel örnektir. Bağlı ekran çıktısı bu kartta çalıştırılmaz.';
  }
 }
 L._arduinoConceptRepairCount=plans.length;
 L._arduinoConceptRepair=true;
})(typeof window==='undefined'?globalThis:window);
