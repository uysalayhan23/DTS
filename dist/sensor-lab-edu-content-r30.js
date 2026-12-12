/* R30 evidence-based teaching; no model mutation. */
(function(root){const data={
  "sensor-lab-sen14r18": {
    "controls": {
      "channel": "P1/P2/P3 seçimi yalnız odak kanalını değiştirir; diğer kanalları silmez.",
      "offset": "Ham sıcaklığa eklenen sabit sıfır hatası, °C.",
      "gainError": "Ham ölçümün eğimini değiştirir; yüzde hata sıcaklığa bağlıdır.",
      "trim": "İki standart noktadan çıkarılan eğim ve sıfır düzeltmesini açar.",
      "calError": "Standart uçların hata bileşeni düzeltmenin doğruluğunu sınırlar.",
      "drift": "20–45 s aralığında geçici transmitter ofseti uygular.",
      "period": "PLC örneği tutma süresini belirler; daha uzun periyot daha eski değer doğurabilir.",
      "phase": "Örnek anlarını kaydırır, fiziksel sıcaklığı değiştirmez.",
      "refTau": "Ayrı referans probunun ısıl gecikmesini değiştirir.",
      "refOffset": "Referans probunun sabit hatası; kalibrasyon hedefi kusursuz kabul edilmez.",
      "u": "Tekrar ölçüm standart belirsizlik bileşeni.",
      "calU": "Kalibrasyon uç noktalarının belirsizlik bileşeni.",
      "refU": "Referans probu belirsizlik bileşeni.",
      "threshold": "Artığın alarm eşiği; alarm fiziksel arıza kanıtı değildir.",
      "delay": "Eşik üstünde gerekli süre; anlık tepe tek başına yeterli olmayabilir.",
      "recovery": "Geri kabul için gerekli düşük artık süresi.",
      "telemetryFault": "Bayat veri ya da kopukluk; değer varlığı ile geçerlilik ayrılır.",
      "time": "Sanal deney zaman imleci, saniye; farklı anlar kontrollü karşılaştırma değildir."
    },
    "panels": [
      "calibration",
      "budget",
      "status",
      "log"
    ],
    "table": "channels",
    "lessons": {
      "trim": {
        "title": "İki nokta düzeltmesinde hata aktarımı",
        "teach": "20 ve 250 °C standartları ham ölçümün iki ucunu belirler. Aynı ham ölçüm için eğim ve ofset düzeltmesi farklı etkiler yapar. Standart hatalıysa yeni eğim de hatalı olabilir; iki nokta doğrusal olmayan hatayı kanıtlamaz.",
        "terminals": "TT fiziksel sıcaklığı 4–20 mA yoluna çevirir; AI/ADC bloğu kod ve hesaplanan sıcaklığı gösterir. REF ayrı probdur; kesikli yol fiziksel bağımsız referansı gösterir, bağımsız klemens devresi çözülmez.",
        "visual": "Turuncu ham artık, yeşil eşleşmiş artık; düşey eksen °C, yatay eksen saniye. Mor çizgi alarm, kırmızı çizgi dışlama, beyaz imleç deney anıdır.",
        "experiment": "Başlangıcı kaydet; iki nokta düzeltmesini aç; kalibrasyon eğimi, seçili kanal artığı ve kapsamı karşılaştır.",
        "question": "Kalibrasyon açıldığında referans probunun ısıl gecikmesi yok olur mu?",
        "answer": "Hayır. Eğim ve ofset düzeltilir; ayrı probun dinamik cevabı ve örnek zamanı ayrı hata kaynaklarıdır.",
        "action": [
          "trim",
          true
        ]
      },
      "phase": {
        "title": "Zaman kayması ve ham artık",
        "teach": "PLC örneği tutulurken referans fiziksel sıcaklığı izlemeyi sürdürür. Aynı anda ekranda görünen iki sayı farklı ölçüm zamanlarına ait olabilir. Eşleşmiş artık PLC örneğinin zamanı ile referansı hizalar; fiziksel referans gecikmesini kaldırmaz.",
        "terminals": "TT→AI ile REF→karar yolları farklıdır. AI kodunun yanında tₛ fiziksel örnek anıdır; ayrı REF kutusundaki eşleşen değer bu ana aittir.",
        "visual": "Kanal renkleri mint, amber, mor P1–P3 yolunu ayırır; trendde ham/eşleşmiş farkı ve alarm şeritlerini oku.",
        "experiment": "Önce imleci 15,5 s konumuna getir; başlangıcı kaydet ve örnek periyodunu 4 s yap; ham ve eşleşmiş artığı incele.",
        "question": "Bir ham artık tepesinin kaybolması sensörün fiziksel olarak onarıldığını mı kanıtlar?",
        "answer": "Hayır. Karşılaştırma zamanı değişmiştir; gerçek arıza tanısı için referans kalitesi ve süre koşulu da incelenmelidir.",
        "action": [
          "period",
          "4"
        ]
      },
      "alarm": {
        "title": "Alarm, veri kalitesi ve operatör kararı",
        "teach": "Artık eşik üstünde kalırsa süre sayacı dolar. Geçerli kanal alarmda kalabilir; dışlama ayrı operatör eylemidir. Kopuk/bayat sinyal geçerli karşılaştırma değildir ve kapsam etkilenebilir.",
        "terminals": "AI bloğunda kod ve zaman damgası, KARAR bloğunda durum vardır. Akımın görünmesi tek başına güncel PLC kanıtı değildir.",
        "visual": "Gri karar bağlantısı dışlanmış veya geçersiz yolu; amber alarmı temsil eder. Mor/kırmızı şeritler ayrı olaylardır.",
        "experiment": "Başlangıcı kaydet, kanal iletimini kopuk yap; ölçümün geçersizliği, kapsam ve karar kaydını incele.",
        "question": "Alarm yoksa kopuk sensörün ölçümü geçerli midir?",
        "answer": "Hayır. Karşılaştırma yapılamadığı için alarm üretilmemiş olabilir; geçersiz veri güvenilir sıfır değildir.",
        "action": [
          "telemetryFault",
          "open"
        ]
      }
    }
  },
  "sensor-lab-sen14r19": {
    "controls": {
      "channel": "Hedef P1/P2/P3 kanalını seçer.",
      "refTau": "Referansın fiziksel ısıl gecikmesi; ağ gecikmesi değildir.",
      "period": "PLC hedef örnek periyodu.",
      "phase": "PLC hedef örnek fazı.",
      "refPeriod": "Referans örnekleri arasındaki süre.",
      "latency": "Ölçüm anından paket varışına temel süre.",
      "extraDelay": "Seçili paketlere ek ağ gecikmesi.",
      "reorderEvery": "Her n. paketin ek gecikmesi sıralamayı bozabilir; sıfır kapalı.",
      "lossEvery": "Her n. paketi kayıp yapar; sıfır kapalı, bir tüm paketler kayıp.",
      "window": "Hedef örneğin iki yanındaki izinli ölçüm zamanı aralığı.",
      "wait": "PLC kararına kadar bekleme; daha uzun bekleme daha fazla kanıt ama daha geç karar.",
      "maxSlope": "İki referans arasındaki fiziksel eğim sınırı; aşılırsa enterpolasyon reddedilir.",
      "drift": "Transmitter geçici sıcaklık ofseti.",
      "time": "Sanal zaman; geçmiş kararların kaydı karar zamanında sabittir."
    },
    "panels": [
      "decision"
    ],
    "table": "packets",
    "lessons": {
      "causal": {
        "title": "Karar anında var olmayan paket",
        "teach": "Paket ölçüm anında üretilir, ağda yol alır. PLC hedef örnek anından sonra wait kadar bekler. Geçmiş bir ölçüm zamanı taşısa bile karar anından sonra ulaşan paket o karara kanıt olamaz.",
        "terminals": "TT ve ADC fiziksel sıcaklık yoludur; REF kutusu ayrı ağ göndericisidir. Veri oku kablo akımı değil, paket varışını temsil eder.",
        "visual": "Mint PLC hedef çizgisi; amber kesikli karar çizgisi; yeşil zemin hedef pencere. Yatay eksen saniye; sıcaklık trendi °C.",
        "experiment": "Temel ağ gecikmesini 4 s yap; sabit imleçte son karar ve seçilmiş paket kimliklerini karşılaştır.",
        "question": "Eski ölçüm damgalı ama geç ulaşan paket geçmiş kararı değiştirmeli mi?",
        "answer": "Hayır; nedensel karar yalnız karar anına kadar ulaşmış kanıttır.",
        "action": [
          "latency",
          "4"
        ]
      },
      "loss": {
        "title": "Kayıp paket ve ölçüm boşluğu",
        "teach": "Kayıp, sıcaklığın 0 °C olması değildir. PLC değeri var kalabilir ama referans çifti eksikse artık/karşılaştırma yoktur. Geçmiş örnek kabulü pencere ve model koşullarına bağlıdır.",
        "terminals": "Referansın analog probu ile alıcıya ulaşan sayısal paket ayrıdır; animasyon ulaşmayan paketi ölçüm sıfırı gibi çizmez.",
        "visual": "Amber paket kutuları ağdaki iletilerdir; tablo ölçüm ve varış zamanlarını ayırır. Trend boşluğu karşılaştırma yok demektir.",
        "experiment": "Her n. paket kayıp ayarını 1 yap; kayıp sayısı ve son eşleşme durumunu incele.",
        "question": "PLC sıcaklığı görünüyorsa referans paketi kaybı önemsiz midir?",
        "answer": "Hayır. PLC ölçümü ve karşılaştırma kanıtı farklıdır.",
        "action": [
          "lossEvery",
          "1"
        ]
      },
      "window": {
        "title": "Bekleme ve zaman penceresi",
        "teach": "Geniş pencere daha çok aday sağlar fakat eski örneği kabul etme riskini artırır. Bekleme süresi varış kısıtını değiştirir, pencere ölçüm zamanını sınırlar. İkisi eşdeğer değildir.",
        "terminals": "PLC karar belleği seçilen paket kimliklerini tutar; kablolama ayrıntısı değil örnekleme ve aktarım öğretimidir.",
        "visual": "Pencere bandı hedef çevresini, hedef ile karar arasındaki zaman farkı beklemeyi gösterir. Trendde artık ve u ayrı eğrilerdir.",
        "experiment": "Beklemeyi 0 s yap ve seçilen paketleri önceki 1,5 s beklemeyle karşılaştır.",
        "question": "Beklemeyi sıfırlamak örnekleri daha güncel hale getirir mi?",
        "answer": "Kararı erkene alır, ama henüz ulaşmamış örnekleri kullanamaz; daha az kanıt oluşabilir.",
        "action": [
          "wait",
          "0"
        ]
      }
    }
  },
  "sensor-lab-sen14r20": {
    "controls": {
      "clockOffset": "Saatin başlangıç sabit farkı, saniye.",
      "ppm": "Saat hız farkı; 1000 ppm yaklaşık 0,001 oran hatasıdır.",
      "quantum": "Ham damganın basamak genişliği, saniye.",
      "anchorError": "İki kalibrasyon noktasına verilen hata.",
      "calibrated": "Ham damga yerine iki noktalı saat düzeltmesini kullanır.",
      "lateness": "Watermark gecikme toleransı; düşük değer daha katı geç tanımı yapar.",
      "policy": "Geç paketi at veya yalnız ilerideki kararlara sakla.",
      "reorderEvery": "Her n. pakete ek gecikme uygular.",
      "extraDelay": "Sıra dışı paket ek gecikmesi.",
      "latency": "Ağın temel varış gecikmesi.",
      "lossEvery": "Paket kaybı sıklığı.",
      "refPeriod": "Referans örnek periyodu.",
      "wait": "Karar bekleme süresi.",
      "window": "Ölçüm zamanı eşleme penceresi.",
      "drift": "Transmitter sıcaklık ofseti, saat hatası değil.",
      "maxSlope": "Zaman hatasını sıcaklık sınırına dönüştüren üst eğim.",
      "threshold": "Artık inceleme eşiği.",
      "confidenceK": "u ile çarpılan güven marjı katsayısı.",
      "time": "Sanal zaman imleci."
    },
    "panels": [
      "cal",
      "decision",
      "budget"
    ],
    "table": "packets",
    "lessons": {
      "clock": {
        "title": "Ofset ve hız hatasının ayrılması",
        "teach": "Sabit ofset başlangıcı kaydırır, ppm farkı zamanla büyür. İki noktalı düzeltme affine saat dönüşümünü uygular; kuantalama ve çapa hatası yine kalabilir.",
        "terminals": "Referans saatinden alıcı düzeltmesine ve PLC saatine giden yol veri akışıdır, bir elektriksel terminal akım hesabı değildir.",
        "visual": "Amber ham saat, mint düzeltilmiş saat; clockplot yatay s ve düşey s. Beyaz imleç seçili anı gösterir.",
        "experiment": "Kalibrasyonu kapat, aynı imleçte kullanılan saat hatasını ve karar metnini incele.",
        "question": "Sabit ofseti sıfırlamak ppm hatasını da kaldırır mı?",
        "answer": "Hayır. Ofset başlangıç, ppm ise saat hız oranıdır.",
        "action": [
          "calibrated",
          false
        ]
      },
      "quant": {
        "title": "Kuantalanmış damga ve sıcaklık güveni",
        "teach": "Daha kaba damga fiziksel örnekleri aynı zaman hücresine sıkıştırabilir. Zaman belirsizliği sıcaklık eğimi ile çarpıldığında sıcaklık hata sınırı oluşur. Sayı çok basamaklı görünse bile güven artmaz.",
        "terminals": "Referans ham damga üretir; alıcı düzeltilmiş damgayı ve Bₜ değerini taşır; ADC ölçümü ayrı zincirdir.",
        "visual": "Saat grafiği saniye, artık grafiği °C; kalibrasyon kutusunda zaman sınırı ve bütçede sıcaklık bileşenini birlikte oku.",
        "experiment": "Damga adımını 0,5 s yap; saat hatası ve bütçe değişimini karşılaştır.",
        "question": "0,5 s damga adımı 0,5 °C hata mıdır?",
        "answer": "Hayır. Birimler farklıdır; sıcaklık eğimi ve zaman hata sınırı birlikte belirler.",
        "action": [
          "quantum",
          "0.5"
        ]
      },
      "water": {
        "title": "Watermark ve geç veri politikası",
        "teach": "Watermark en büyük görülmüş düzeltilmiş damga ile toleranstan oluşan ilerleyen olay zamanı sınırıdır. Geç varış ile eski olay zamanı farklıdır; saklanan geç paket ancak ilerideki kararda kullanılabilir.",
        "terminals": "Ağ yolu paketleri alıcıya taşır; karar belleği önceki kararı yeniden yazmaz.",
        "visual": "Watermark grafiği olay zamanı sınırı, paket tablosu damga/varış; artık grafiği karar anındaki r ve güven marjını gösterir.",
        "experiment": "Önce sıra değişimi senaryosunu kur; başlangıcı kaydet, toleransı sıfıra indir; geç/atılan sayısını incele.",
        "question": "Watermark bir duvar saati midir?",
        "answer": "Hayır. Alıcının gördüğü olay zamanı geçmişinden türetilen sınırdır.",
        "action": [
          "lateness",
          "0"
        ]
      }
    }
  },
  "sensor-lab-sen14r21": {
    "controls": {
      "clockOffset": "İlk saat sabit ofseti.",
      "ppm": "İlk epoch hız hatası.",
      "ppmAfter": "Reset sonrası yeni epoch saat hız hatası.",
      "quantum": "Ham zaman damgası çözünürlüğü.",
      "asymmetry": "İleri eksi geri ağ gecikmesi, saniye.",
      "asymBound": "Modelin kabul ettiği asimetri üst sınırı; gerçek yol garantisi değil.",
      "rtt": "İki yönün toplam ağ gecikmesi.",
      "resetAt": "Saat reseti zamanı.",
      "refPeriod": "Referans örnek aralığı.",
      "latency": "Veri paketinin temel gecikmesi.",
      "reorderEvery": "Her n. paket gecikmeye uğrar.",
      "extraDelay": "Ek ağ gecikmesi.",
      "lossEvery": "Her n. paket kaybolur.",
      "lateness": "Watermark toleransı.",
      "wait": "Karar bekleme süresi.",
      "update": "Çalışırken yeni kalibrasyon sürümünü etkinleştirir.",
      "resetClock": "Reset ile ayrı epoch oluşmasını sağlar.",
      "glitch": "60–62 s ham damga geri sıçraması kusuru.",
      "policy": "Geç veriyi atma veya ileri kararlar için saklama.",
      "time": "Sanal zaman imleci."
    },
    "panels": [
      "cal",
      "events",
      "decision"
    ],
    "table": "packets",
    "lessons": {
      "epoch": {
        "title": "Reset ve eski zaman bağlamı",
        "teach": "Reset sonrası aynı sayısal ham damga eski epoch değerine benzeyebilir. Epoch kimliği ayrı tutulmazsa farklı fiziksel anlar karışır. Yeni kalibrasyon gelene kadar ölçüm zincirinin zaman güveni yoktur.",
        "terminals": "Referans saati → paket → alıcı epoch/sürüm kontrolü → PLC karar zinciri. Fiziksel TT sıcaklığı reset ile sıfırlanmaz.",
        "visual": "Epoch şeritleri sürüm sürelerini; zaman grafiği kalan saat hatasını saniye ile gösterir. Karantina veri kabulünü engeller.",
        "experiment": "39 s imlecinde reset anını 36 s yap; yeni epoch ve kalibrasyon durumunu incele.",
        "question": "Reset sonrası eski damga ile yeni damga aynı sayıysa aynı fiziksel an mıdır?",
        "answer": "Hayır. Epoch kimliği zaman bağlamının parçasıdır.",
        "action": [
          "resetAt",
          "36"
        ]
      },
      "asym": {
        "title": "Yol asimetrisi ve kalibrasyon sınırı",
        "teach": "İleri ve geri gecikme aynı değilse orta nokta tahmininde asimetri yarısı kadar ofset yanlılığı oluşabilir. Toplam RTT ölçümü tek başına yönleri tanımlamaz.",
        "terminals": "Çift yönlü saat transferi ile tek yönlü ölçüm paketini ayır. Burada ağ zamanları temsili; PTP donanımı veya gerçek port çözülmez.",
        "visual": "Saat hata grafiği ham/düzeltilmiş saniyeleri gösterir; epoch ve olay listesi kalibrasyonun ne zaman geçerli olduğunu açıklar.",
        "experiment": "Asimetriyi 0,6 s yap; aynı anda kullanılan saat hata sınırı ile karar kaydını karşılaştır.",
        "question": "Aynı RTT iki yön gecikmesinin eşit olduğunu kanıtlar mı?",
        "answer": "Hayır. İleri ve geri sürelerin toplamı, farkı belirlemez.",
        "action": [
          "asymmetry",
          "0.6"
        ]
      },
      "collision": {
        "title": "Damga çakışması ve geri sıçrama",
        "teach": "Kaba kuantalama ardışık örnekleri aynı ham zamana taşıyabilir. Geri sıçrama ise sıralama bütünlüğünü bozabilir. Alıcı zaman bağlamı ve sıra kontrolleriyle reddeder; sayısal sıcaklığın varlığı kabul anlamına gelmez.",
        "terminals": "Paket kimliği ve epoch zaman bağlamından ayrı bilgidir. Alıcı aynı düzeltilmiş damgayı tekrar kullanmayabilir.",
        "visual": "Paket tablosu kabul/reddin nedenini, zaman çizgisi olayları ve trend karşılaştırma boşluklarını gösterir.",
        "experiment": "Damga çözünürlüğünü 0,5 s yap; çakışma oluşmayabilir, bu durumda referans periyodunu 0,25 s yapan hazır Damga çakışması senaryosunu ayrı deney olarak aç.",
        "question": "Reddedilen paket fiziksel sensör arızasını kanıtlar mı?",
        "answer": "Hayır. Zaman sırası/çözünürlük nedeniyle reddedilmiş olabilir.",
        "action": [
          "quantum",
          "0.5"
        ]
      }
    }
  },
  "sensor-lab-sen14r22": {
    "controls": {
      "processDelay": "Referans cihazının alma ve gönderme arasındaki işlem süresi.",
      "rtt": "Ortalama iki yönlü ağ süresi.",
      "asymmetry": "İleri eksi geri yol farkı.",
      "jitter": "Yol gecikmesinin değişken bileşeni.",
      "asymBound": "Varsayılan yön farkı sınırı; şerit genişliğine etki eder.",
      "quantum": "Zaman damgası çözünürlüğü.",
      "ppm": "İlk epoch saat hız hatası.",
      "ppmAfter": "Reset sonrası saat hız hatası.",
      "anchorLoss": "Her n. zaman çapasının kaybı.",
      "boundLimit": "Kalibrasyonun izinli zaman hata sınırı.",
      "rttLimit": "Geçerli çapanın ağ RTT üst sınırı.",
      "anchorOutlier": "Her çapa grubuna bir aykırı gözlem ekler.",
      "oldReply": "Eski çapa yanıtını geciktirir.",
      "resetClock": "Saat resetiyle yeni epoch açar.",
      "update": "Periyodik yeni kalibrasyon gruplarını açar.",
      "time": "Sanal deney zamanı."
    },
    "panels": [
      "transfer",
      "fit",
      "event",
      "decision"
    ],
    "table": "anchors",
    "lessons": {
      "transfer": {
        "title": "Dört damga ve işlem süresi",
        "teach": "t1 PLC gönderim, t2 referans alma, t3 referans gönderim, t4 PLC alma zamanıdır. t2–t3 cihaz saatinde işlem aralığıdır. İdeal aynı hız varsayımında ağ RTT toplam süreden işlem aralığı çıkarılarak bulunur; saat hız farkı ve kuantalama hata taşır.",
        "terminals": "PLC ve referans arasındaki iki çapraz ok mesaj yönüdür. Dört damga fiziksel port pinleri değildir; ağ mesaj zamanlarını temsil eder.",
        "visual": "Transfer şemasının dikey doğrultusu zaman, iki eğik ok iletim; çokgen saat hız/ofset uyumlu kümesidir.",
        "experiment": "Cihaz işlem süresini 1 s yap; transfer damgalarını ve ağ RTT bilgisini incele.",
        "question": "İşlem süresindeki 1 s artış ağ RTT de 1 s arttı demek midir?",
        "answer": "Hayır. İşlem süresi ağda geçen süre değildir; ideal ayrım dört damgadan elde edilir.",
        "action": [
          "processDelay",
          "1"
        ]
      },
      "fit": {
        "title": "Çapa şeritleri ve tek çoğunluk",
        "teach": "Her geçerli çapa saat parametrelerine bir şerit sınırı verir. Model en az üç ve katı çoğunluk olan tek en büyük uyumlu kümeyi arar; birden fazla eşit aday varsa belirsiz kabul eder. Geçersiz RTT veya eski epoch çapa değildir.",
        "terminals": "Çapalar zaman transferi kanıtıdır; ADC sıcaklık kalibrasyon noktasıyla karıştırılmaz.",
        "visual": "Çokgen eksenleri hız ve ofset parametrelerini gösterir; geniş bölge daha çok olası saat dönüşümüdür. Çapa tablosu hangi kimliğin kabul edildiğini gösterir.",
        "experiment": "Aykırı çapa kutusunu aç; aynı imleçte fit, reddedilen çapa ve sürümü karşılaştır.",
        "question": "Bir aykırı çapa otomatik olarak sıcaklık transmitter arızası mıdır?",
        "answer": "Hayır. Saat transferi kanıtı uyuşmazlığıdır; sıcaklık ölçümü ayrı zincirdir.",
        "action": [
          "anchorOutlier",
          true
        ]
      },
      "expiry": {
        "title": "Kalibrasyon süresi ve geçersiz karar",
        "teach": "Kullanılan saat dönüşümünün hata sınırı zamanla büyüyebilir. Model izinli sınır aşılırsa yeni örneği kabul etmez. Eski geçerli karar geçmişteki sürümüyle saklanır. Tüm çapalar kaybolursa yeni sürüm kurulamaması beklenir.",
        "terminals": "Alıcı saat kalibrasyonu ve PLC karar belleği farklı görevlerdir; fiziksel sensör akımı hâlâ akabilir.",
        "visual": "Fit/olay panelinde kalibrasyon kabul veya red nedeni; trendde güven marjı, veri yoksa boşluk.",
        "experiment": "Çapa kaybını 1 yap; kalibrasyon ve karar alanının geçerliliğini incele.",
        "question": "Hiç geçerli çapa yoksa eski sıcaklık değeri yeni zaman için otomatik geçerli midir?",
        "answer": "Hayır. Yeni karar için geçerli zaman bağlamı ve varış kanıtı gerekir.",
        "action": [
          "anchorLoss",
          "1"
        ]
      }
    }
  },
  "sensor-lab-sen14r23": {
    "controls": {
      "commonTime": "Ortak zaman hata sınırı; hiçbir referans çoğunluğu bunu küçültmez.",
      "refBound": "Her kaynağın bağımsız sıcaklık hata sınırına eklenen referans payı.",
      "maxSourceBound": "Tek kaynağın kabul edilebilir toplam bağımsız sınırı.",
      "maxSlope": "Zaman hata sınırını sıcaklık sınırına çeviren eğim üst sınırı.",
      "threshold": "PLC ile birleşik referans artığının değerlendirme eşiği.",
      "time": "Sanal zaman imleci; karar kayıtları tamamlanma anına bağlıdır."
    },
    "panels": [
      "budget",
      "decision",
      "events"
    ],
    "table": "evidence",
    "lessons": {
      "common": {
        "title": "Ortak hata payı neden bölünmez?",
        "teach": "Üç referansın bağımsız aralıkları kesişebilir. Kesişim yarı genişliği bağımsız paydır; ortak zaman sınırı maxSlope × commonTime olarak bütünüyle eklenir. Ortak sıcaklık ofseti de uyumlu çoğunluk tarafından fark edilmeyebilir.",
        "terminals": "P2 aynı fiziksel bölgedir; REF A/B/C ayrı saat yollarını, PLC birleştiricisi veri kararını temsil eder. Ortak montaj/enerji etkileri burada ayrı fizik devresi olarak çözülmez.",
        "visual": "Mint A, mor B, amber C; aralık grafiğinde beyaz noktalar merkez, yeşil bağımsız kesişim, geniş amber ortak pay; yatay eksen °C.",
        "experiment": "Ortak zaman sınırını 0,3 s yap; birleşik değer, bağımsız ve toplam sınırı karşılaştır.",
        "question": "Üç kaynak var diye ortak sınırı üçe bölebilir miyiz?",
        "answer": "Hayır. Ortak bileşen bağımsız değildir; model tamamını ekler.",
        "action": [
          "commonTime",
          "0.3"
        ]
      },
      "quorum": {
        "title": "Kalite sınırı ve sabit çoğunluk",
        "teach": "Kaynak kendi hata sınırını aşarsa geçerli çoğunluktan çıkar. Üç kaynaklı sistemde en az iki uyumlu kaynak gerekir; tek kalan kaynak çoğunluk değildir. Aynı büyüklükte birden çok kesişim belirsizliktir.",
        "terminals": "Üç paket hattı ayrı kaynak kimliği ve epoch/sürüm taşır. Birleştirici geçmiş kayıt yerine yalnız karar zamanına kadar ulaşmış kanıtı kullanır.",
        "visual": "Soluk aralık kalite dışı veya karantinadaki kaynak; QUORUM YOK yazısı geçerli birleşik değer bulunmadığını gösterir.",
        "experiment": "Kaynak kalite sınırını 0,1 °C yap ve uyumlu kaynak sayısı ile birleşik değeri karşılaştır.",
        "question": "Birleştirme yokken tek kaynak sıcaklığını otomatik doğru sayabilir miyiz?",
        "answer": "Hayır. Modelin sabit çoğunluk şartı sağlanmamıştır.",
        "action": [
          "maxSourceBound",
          "0.1"
        ]
      },
      "quarantine": {
        "title": "Kayıp ve bağımsız uyuşmazlık",
        "teach": "Kayıp/geç paket kalite kaybıdır, sensör sapması kanıtı değildir. Model iki ayrı yeni uyuşmaz kanıt ile karantina, üç ayrı yeni uyumlu kanıt ile sonraki kararda geri kabul uygular. Tek kanıt tekrar edilerek sayaç dolmaz.",
        "terminals": "A/B/C kaynak kimliği, epoch, sürüm ve paket kimliği kanıtı tanımlar. Ortak referans montajı gerçek güvenlik oylaması sayılmaz.",
        "visual": "Renkli paketler iletimdeki veridir; olay listesi karantina ve sonraki kararda geri kabulü ayırır. Trend x karar zamanı s, y artık °C.",
        "experiment": "Başlangıcı normal senaryoda kaydet; C ofset +3 °C senaryosuna geç. Senaryo değişimi uyarısını, karar ve karantina kaydını oku.",
        "question": "C paketi kaybolursa C mutlaka hatalı sıcaklık mı ölçmüştür?",
        "answer": "Hayır. Kayıp ile bağımsız uyuşmaz kanıt farklıdır.",
        "action": [
          "scenario",
          "outlier"
        ]
      }
    }
  }
};if(typeof module==="object"&&module.exports)module.exports=data;else root.SEN30EduContent=data;})(globalThis);
