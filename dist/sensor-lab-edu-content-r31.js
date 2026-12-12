/* R31: controlled experiments, no model mutation. */
(function(r){const d={
  "sensor-lab-sen14": {
    "tab-conveyor": {
      "title": "Kesin yakalama sınırı: eşitlik yeterli mi?",
      "teach": "Modelde darbe başlangıcı dahil, bitişi hariçtir. Kesinti tepki gecikmesine eşitse sensör darbe üretmez. Geçerli darbenin süresi tarama periyoduna eşitse her fazda en az bir örnek düşer. Bu sonuç ideal noktasal ışın ve sabit gecikme varsayımına bağlıdır.",
      "visual": "Hedef, sensör ve PLC satırları farklı fiziksel olaylardır. Dolu örnek noktası anlık DI örneğidir; toplam örnek sayısı tüm pencereye aittir. Kırmızı imleç bir örnek üretmez.",
      "task": "Varsayılan 30 mm, 2 m/s ile 15 ms kesinti oluşur. Tarama süresini 20 ms’den 15 ms’ye indir. Faz aynı kalmalı; garanti göstergesini karşılaştır.",
      "question": "15 ms kesinti ve 15 ms taramada gecikme de 15 ms olursa garanti var mı?",
      "answer": "Hayır. Sensörün geçerli çıkış üretmesi için kesinti gecikmeden kesinlikle büyük olmalıdır.",
      "control": "scan",
      "value": 15,
      "expect": "change"
    },
    "tab-ultra": {
      "title": "Kör bölge sınırında geçersiz ölçüm",
      "teach": "15 cm bu eğitim modelinin örnek alt sınırıdır. 14 cm’de uçuş süresi hesaplanabilir ama okuma geçersizdir. 15 cm’de yankı varsa geçerli olur. Yok işareti 0 cm değildir.",
      "visual": "TX çizgisi ve hesaplanan uçuş süresi fiziksel gönderimi temsil eder; RX işareti sadece geçerli yankı için çizilir. Sarı blanking bandı üreticiye özgü ölü bölge garantisi değildir.",
      "task": "Hedefi 14 cm’ye getir, başlangıcı kaydet. Sonra 15 cm’ye getir ve geçerlilik ile okuma değerini karşılaştır.",
      "question": "Yankı kapalı iken 100 cm hedefte mesafe 0 mı olmalıdır?",
      "answer": "Hayır; süre kuramsal olarak hesaplanabilir, ölçüm yoktur.",
      "control": "distance",
      "value": 15,
      "expect": "change"
    }
  },
  "sensor-lab-sen14r2": {
    "inductive": {
      "title": "Aynı geometri, farklı malzeme yükü",
      "teach": "Sönüm uzunluğu aynı tutulurken hedefin kuplaj katsayısı kaybı değiştirir. Sıfır kuplajlı plastik için eşdeğer kayıp sıfırdır; genlik 1 ve normalize sinyal 0 olur. Bu sayılar gerçek ürün hassasiyet katsayısı değildir.",
      "visual": "Bobin ve ferrit iç parçaları temsili kesittir; hedefteki izlerin parlaklığı ölçülen amper değildir. Eşdeğer kayıp, genlik ve sinyal alanları sayısal kanıttır.",
      "task": "Mesafeyi sabit tut; çelikten plastiğe geç. Kayıp ve sinyalin sıfıra, genliğin 1’e gittiğini denetle.",
      "question": "Alan çizgileri sürüyorsa plastik de algılandı mı?",
      "answer": "Hayır. Görsel alanın varlığı hedef kuplajının sıfır olmasına engel değildir.",
      "control": "inductive-controls-material",
      "value": "plastic",
      "expect": "change"
    },
    "capacitive": {
      "title": "Negatif kontrol: doluluk yalnızca çizim",
      "teach": "Bu R2 modelinde kapasite yalnız mesafe ve εr ile hesaplanır. Doluluk kontrolü fiziksel denkleme girmez. R3 tank modelinde ise ıslak alan matematiksel girdidir. İki modeli aynı işlev gibi değerlendirme.",
      "visual": "Hedefte sıvı çizimi hareket eder; kapasite, hava referansı, ΔC ve normalize sinyal aynı kalabilir. Eşitlik bu deneyin beklenen kanıtıdır.",
      "task": "Mesafe ve εr sabitken doluluğu %70’ten %20’ye indir. Dört metrik aynı kalmalı.",
      "question": "Bir grafik veya resim değiştiğinde fiziksel model mutlaka değişmiş midir?",
      "answer": "Hayır; görsel parametre ile hesap parametresi ayrı olabilir.",
      "control": "capacitive-controls-fill",
      "value": 20,
      "expect": "equal"
    },
    "hysteresis": {
      "title": "Algılama eşiği yoksa bırakma noktası",
      "teach": "Plastik seçildiğinde endüktif model hiçbir mesafede ON eşiğine ulaşamaz. ON ve OFF noktaları yoktur. Yok işareti sıfır milimetre anlamına gelmez; geçerli bir eşik kesişimi bulunamamıştır.",
      "visual": "İki eşik çizgisi karşılaştırıcıya ait sabit eğitim değerleridir. Hedef hareketi devam eder fakat eşiği kesen sinyal yoksa çıkış pasif kalır.",
      "task": "Endüktif modda malzemeyi plastik yap; ON/OFF mesafelerinin yok işaretine dönüştüğünü gözle.",
      "question": "Eşik mesafesi yok ise sensör 0 mm’de kesin açar mı?",
      "answer": "Hayır. Bu modelde seçilen hedef için açılma koşulu hiçbir mesafede sağlanmaz.",
      "control": "hysteresis-controls-material",
      "value": "plastic",
      "expect": "change"
    },
    "analog": {
      "title": "Kalibrasyon doygunluğu ile kopukluğu ayır",
      "teach": "Zero ve span fiziksel seviye tepkisini değil akım eşlemesini etkiler. Kalibrasyonlu komut aralık dışına çıktığında 4–20 mA kırpılır; kablo kopuksa akım yoktur. 20 mA sınırına ulaşmak sensörün kesin gerçek %100 değerinde olduğunu kanıtlamaz.",
      "visual": "İç seviye eğrisi kopuklukta da sürer; akım eşdeğeri yok olur. Kırmızı imleç zaman, gri istek ve turkuaz fiziksel tepki ayrı büyüklüklerdir.",
      "task": "Aynı zaman noktasında bağlı ölçümün başlangıcını kaydet, sonra PLC analog giriş bağlantısını kaldır. Akım ve gerilim eşdeğeri yok olmalı, iç seviye aynı kalmalı.",
      "question": "Açık devrede fiziksel seviyeyi 0 kabul edebilir miyiz?",
      "answer": "Hayır. Ölçüm geçersizdir, fiziksel modelin iç seviyesi hesaplanmaya devam eder.",
      "control": "analog-connected",
      "value": false,
      "expect": "change"
    }
  },
  "sensor-lab-sen14r3": {
    "h": {
      "title": "İki eşik arasındaki mesafede hafıza",
      "teach": "R3 hareketi 0–3 s yaklaşma, 3–6 s uzaklaşmadır. Aynı uzaklıkta yaklaşma ve uzaklaşma çıkışları farklı olabilir; bu karşılaştırma iki zaman noktasına aittir, tek değişkenli eşzamanlı deney değildir.",
      "visual": "Sarı bölge iki kesişimin farkıdır; fiziksel elektromanyetik alanın sınırı değildir. DI göstergesi yön ve eşik geçmişine bağlıdır.",
      "task": "Endüktif çelikten plastiğe geç, aynı imleçte ON/OFF noktaları ve DI durumunu karşılaştır.",
      "question": "Histerezis genişliği yoksa 0 mm mi okunur?",
      "answer": "Hayır. ON noktası bulunamadıysa genişlik tanımsızdır.",
      "control": "p-material",
      "value": "plastic",
      "expect": "change"
    },
    "c": {
      "title": "Yalıtkan duvar: kuru ve ıslak referans",
      "teach": "Duvar ve hava aralığı seri dielektrik yolu oluşturur. Kuru ve ıslak alanlar paralel toplanır. Seviye aynıyken duvarın kalınlaşması kapasiteyi değiştirebilir; bunun gerçek saha montaj garantisi olmadığı unutulmamalıdır.",
      "visual": "Sarı çerçeve montaj yüksekliğinin çevresindeki %16 etkin yüzeyi temsil eder. Mavi sıvı yüksekliği ile etkin ıslak alan yüzdesi farklı büyüklüklerdir.",
      "task": "Aynı tank zamanı ve ürünle duvarı 3 mm’den 8 mm’ye getir. Doluluk ve etkin alan sabitken kapasite değişimini karşılaştır.",
      "question": "Duvar kalınlığı değişince tankın sıvı seviyesi değişir mi?",
      "answer": "Hayır; modelde elektriksel kapasite yolu değişir, fiziksel seviye hareketi aynı kalır.",
      "control": "p-wall",
      "value": 8,
      "expect": "change"
    },
    "a": {
      "title": "Filtreyi kapatmak sensörü hızlandırmaz",
      "teach": "PLC sayısal filtresi ile fiziksel sensörün zaman sabiti bağımsızdır. Filtre sıfır iken α=1, sayısal sonuç ham örneğe eşittir. Fiziksel sensörün τ değeri değişmediği için kendi dinamiği sürer. Boyanmış kuramsal bant istatistiksel güven aralığı değildir.",
      "visual": "Gri ideal sensör, amber ham sinyal, turkuaz filtreli sinyal. Akım eşdeğeri fiziksel filtrelenmiş akım kaynağı değildir. Açık devrede ölçüm eğrileri gizlenir.",
      "task": "Aynı zamanda filtre sabitini 0 yap. Ham ve filtreli akım eşdeğerinin eşitliğini, α=1 değerini denetle.",
      "question": "Filtreyi kaldırınca sensör elemanı adım değişimine anında tepki verir mi?",
      "answer": "Hayır. Yalnız sayısal filtre kaldırılır; sensörün fiziksel zaman sabiti kalır.",
      "control": "p-filter",
      "value": 0,
      "expect": "change"
    }
  }
};if(typeof module==="object"&&module.exports)module.exports=d;else r.SEN31Edu=d;})(globalThis);
