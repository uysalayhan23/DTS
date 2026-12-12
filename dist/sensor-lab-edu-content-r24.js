/* DTS SEN R24 education content; source-specific, no model mutation. */
(function(root){const data={
  "lessons": {
    "sensor-lab": {
      "io": {
        "title": "DI, DO, AI ve AO",
        "intro": "DI bir durum, AI ise değişen bir büyüklük bildirir. DO bir aç/kapa komutudur; AO sürekli bir referans verir. Aynı tankın seviye şalteri ile seviye transmitteri farklı bilgiler sağlar.",
        "causal": [
          "Seviye şalteri eşik geçilince durum değiştirir",
          "Transmitter seviyenin büyüklüğünü elektriksel sinyale çevirir",
          "PLC çıkışındaki RUN ve hız referansı birbirinden bağımsız sürücü işlevleridir."
        ],
        "graph": "Tank seviyesi ve eşik çizgisi aynı yüksekliğe geldiğinde DI değişir; analog değer kademesiz değişir. Sürücü çizimindeki RUN ve hız referansını ayrı takip et.",
        "experiment": [
          "Seviyeyi eşik altına getir ve DI durumunu oku",
          "Seviyeyi eşik üstüne çıkar, AI ile DI arasındaki farkı not et",
          "RUN kablosunu ve referans kablosunu ayrı ayrı kes, hız komutu ile çalışma iznini karıştırma."
        ],
        "field": "Tank taşma şalteri emniyetli durum bilgisi verir; sürekli seviye ölçümü kontrol için gerekir. Eğitim devresi emniyet fonksiyonu onayı değildir.",
        "advanced": "DI = eşik karşılaştırması; AI ölçüm aralığına ölçeklenir. 4–20 mA için p=(I−4)/16. AO ve DO'nun aynı fiziksel çıkış olmadığını unutma.",
        "live": [
          "level-label",
          "limit-label",
          "speed-label"
        ]
      },
      "wiring": {
        "title": "Dijital sensörün akım yolu",
        "intro": "Yaklaşım sensörü hedefi temassız algılar. PNP ve NPN, çıkış transistörünün yükü hangi besleme yönüne anahtarladığını tarif eder; NO/NC bunun mantıksal terslenmesidir.",
        "causal": [
          "Sensör beslemesi elektroniği çalıştırır",
          "PNP çıkışı akımı yük tarafına verir, NPN dönüşe çeker",
          "PLC girişinde akımın kapanabileceği ortak uç gerekir."
        ],
        "graph": "Sensör kesitindeki hedef mesafesi ve giriş durumunu birlikte izle. Çizilen akım yolu kapalı çevrim olduğunda anlamlıdır; LED tek başına kablo doğrulaması değildir.",
        "experiment": [
          "3 telli PNP seç ve hazır bağlantıyı kur",
          "Hedefi yaklaştır ve uzaklaştır, NO/NC değiştir",
          "2 telli sensöre geç, kaçak akımı değiştir ve girişin OFF kalıp kalmadığını gözle."
        ],
        "field": "Konveyör kutu algılamasında uygun PNP/NPN ve PLC COM seçimi yanlış sayımı engeller.",
        "advanced": "İki telli modelde OFF kaçak akımı ve ON gerilim düşümü vardır. U=IR ile giriş gerilimi oluşur; eşiklerin modüle özgü olduğunu unutma.",
        "live": [
          "d-state",
          "d-status",
          "d-explain"
        ]
      },
      "analog": {
        "title": "Analog sensörü bağla ve ölç",
        "intro": "Analog sinyal sayısal durum değil, seviye veya sıcaklık gibi büyüklüğün ölçeklenmiş karşılığıdır. Besleme, sinyal ve dönüş bağlantıları ayrı amaçlar taşır.",
        "causal": [
          "Sensör ölçtüğü büyüklüğe göre akım/gerilim üretir",
          "AI girişinin elektriksel yolu kapanırsa ölçüm elde edilir",
          "Multimetre gerilimi paralel, akımı uygun seri yolda ölçer."
        ],
        "graph": "Analog devrede sinyal ve dönüş yollarını izle. Seviye ve elektriksel ölçüm değeri arasındaki eğimi karşılaştır; kopuk devrede çizgi ile gerçek ölçüm ayrılır.",
        "experiment": [
          "Analog sensör türünü seç ve hazır devreyi kur",
          "Seviyeyi %0, %50, %100 yap, okunan değerleri not et",
          "Ölçü aleti modunu ve yerini değiştir, akım/gerilim farkını açıkla."
        ],
        "field": "Basınç transmitterinin 4 mA göstermesi, alt ölçüm aralığı olabilir; bunu kablo kopması olarak yorumlama.",
        "advanced": "İdeal doğrusal 4–20 mA: I=4+16p. 0–10 V: V=10p. Gerçek giriş empedansı ve uyum gerilimi sonraki derslerde incelenir.",
        "live": [
          "a-level-label",
          "a-status",
          "meter-read"
        ]
      },
      "convert": {
        "title": "ADC ve DAC neden gerekir?",
        "intro": "PLC, analog gerilimi bellekte sayı olarak işler. ADC gerilimi sayıya çevirir, DAC ise sayısal komuttan analog çıkış üretir.",
        "causal": [
          "Giriş aralığı sonlu sayıda basamağa bölünür",
          "Analog değer en yakın sayısal koda dönüştürülür",
          "DAC bu kodu temsil eden gerilimi üretir, kayıp ayrıntı geri gelmez."
        ],
        "graph": "Merdiven biçimli dönüşüm basamakları aynı kodu paylaşan gerilimleri gösterir. Bit sayısı arttıkça basamak aralığı küçülür.",
        "experiment": [
          "ADC gerilimini yavaşça değiştir",
          "Bit sayısını azalt ve aynı kodda kalan aralığı gözle",
          "Bit sayısını artır, gerilim ile geri oluşturulan değeri karşılaştır."
        ],
        "field": "PLC analog giriş çözünürlüğü küçük seviye değişimlerinin ayırt edilmesini sınırlar.",
        "advanced": "N bit için 2^N kod vardır. İdeal uç noktaları dahil ölçeklemede ΔV=VFS/(2^N−1); kuantalama hatası yaklaşık yarım LSB ile sınırlıdır.",
        "live": [
          "adc-v-label",
          "bits"
        ]
      },
      "atlas": {
        "title": "Sensör atlası: ilkeye göre seçim",
        "intro": "Her sensör aynı fiziksel etkiyi kullanmaz. Metal için endüktif alan, dielektrik için kapasite, ışık için fotoelektrik, mesafe için yankı gibi ilkeler vardır.",
        "causal": [
          "Hedef fiziksel alanı değiştirir",
          "Algılama elemanı bunu elektriksel işarete dönüştürür",
          "Çıkış elektroniği eşik ya da ölçekleme ile PLC'ye uygun sinyal verir."
        ],
        "graph": "Atlas kartlarında hedef hareketi ve çıkış göstergesini birlikte oku; farklı fiziksel büyüklüklerin birimleri karşılaştırılmaz.",
        "experiment": [
          "Konum kaydırıcısını değiştir",
          "Metal hedef seçimini değiştir",
          "Aynı algılama görevine uygun sensör türünü seç ve gerekçelendir."
        ],
        "field": "Ambalaj bandında plastik ürün için fotoelektrik veya kapasitif, metal parça için endüktif tercih edilebilir; gerçek uygulamada katalog ve çevre koşulları belirleyicidir.",
        "advanced": "Algılama aralığı, hedef malzemesi, histerezis, tepki süresi ve çıkış türü ayrı seçim kriterleridir.",
        "live": [
          "atlas-pos-label",
          "atlas-metal"
        ]
      }
    },
    "sensor-lab-sen01": {
      "digital": {
        "title": "Üç telli yaklaşım sensörü",
        "intro": "Besleme uçları sensörün iç elektroniğini çalıştırır; üçüncü uç algılama sonucunu iletir. BERO, yaklaşım sensörleri için kullanılan bir ürün adıdır.",
        "causal": [
          "Hedef yaklaştığında algılama eşiği geçilir",
          "NO/NC seçimi çıkışın mantıksal durumunu belirler",
          "PNP/NPN ile COM seçimi akımın girişte kapanmasını belirler."
        ],
        "graph": "Sensör çiziminde hedef ve aktif göstergeyi, bağlantıda besleme ve çıkış yolunu birlikte izle.",
        "experiment": [
          "Mesafeyi azalt ve çıkış durumunu oku",
          "PNP/NPN değiştir, COM ayarını gözle",
          "NO/NC değiştir ve aynı mesafede mantığın terslenmesini incele."
        ],
        "field": "Metal parça varlık kontrolünde sensör çıkış tipi ile PLC giriş ortak ucu uyumlu olmalıdır.",
        "advanced": "NO/NC, PNP/NPN'den bağımsızdır. Nominal algılama mesafesi ve gerçek anahtarlama noktası aynı kavram değildir.",
        "live": [
          "d-distance-value",
          "d-status"
        ]
      },
      "loop": {
        "title": "İlk 4–20 mA çevrimi",
        "intro": "Akım sinyali kapalı seri çevrimde akar. Pasif transmitter akım ayarlar fakat harici veya aktif giriş beslemesine ihtiyaç duyar.",
        "causal": [
          "Basınç değişince transmitter akım talebini değiştirir",
          "Seri direnç akım nedeniyle gerilim düşümü oluşturur",
          "Besleme veya dönüş kesilirse sağlıklı ölçüm olmaz."
        ],
        "graph": "Akım yolunun tüm seri elemanlarından aynı akım geçer. Yük direnci büyüdüğünde düşen gerilim artar; akım sınırı devreye girebilir.",
        "experiment": [
          "Basıncı 0, 5, 10 bar yap",
          "AI ve transmitter türlerini değiştir, beslemeyi kontrol et",
          "Yük direncini artır ve kopukluk düğmesini dene."
        ],
        "field": "Uzak basınç ölçümünde akım döngüsü kablo direncine karşı avantajlıdır, ancak uyum gerilimi sınırlıdır.",
        "advanced": "0–10 bar için I=4+1,6p mA. Uyük=I·R. Akımın korunması için transmitter asgari çalışma gerilimi kalmalıdır.",
        "live": [
          "l-pressure-value",
          "l-res-value",
          "l-status"
        ]
      },
      "voltage": {
        "title": "0–10 V analog gerilim",
        "intro": "Gerilim iki nokta arasındaki potansiyel farkıdır. Ortak referans hattı olmadan sinyalin tek başına anlamı yoktur.",
        "causal": [
          "Seviye gerilim komutuna ölçeklenir",
          "Sinyal hattı AI'ya ulaşır",
          "Ortak referans veya besleme kesildiğinde geçerli ölçüm kaybolur."
        ],
        "graph": "Sinyal hattı ve referans çizgilerini ayrı izle; seviye arttıkça ideal gerilim de artar.",
        "experiment": [
          "%50 seviyede gerilimi oku",
          "Sinyal hattını kes ve geri bağla",
          "Referans hattını kes, gerilimin neden artık geçerli olmadığını açıkla."
        ],
        "field": "Sürücü 0–10 V hız referansında analog ortak uç doğru bağlanmalıdır.",
        "advanced": "İdeal V=10·p. Gerçek devrede giriş empedansı ve referans farkı hataya sebep olabilir.",
        "live": [
          "v-level-value",
          "v-status"
        ]
      },
      "atlas": {
        "title": "Görsel sensör atlası",
        "intro": "Atlas, algılanan fiziksel büyüklüğü ve sensörün tipik kullanımını tanıtır. Bir sensör seçerken önce ölçmek istediğin şeyi belirle.",
        "causal": [
          "Hedefle algılama elemanı etkileşir",
          "Elektronik sinyali koşullandırır",
          "Uygulamaya uygun sayısal veya analog çıkış seçilir."
        ],
        "graph": "Kart çizimleri fiziksel prensipleri tanıtır; katalog ölçüsü veya canlı hesap sonucu olarak okunmaz.",
        "experiment": [
          "Üç farklı kart seç",
          "Her kart için ölçülen büyüklüğü ve hedefi yaz",
          "Bir fabrika uygulamasına sensör seçip gerekçelendir."
        ],
        "field": "Robot konum kontrolü, tank seviye ölçümü ve konveyör varlık kontrolü farklı algılama görevleridir.",
        "advanced": "Seçim kriterleri hassasiyet, ölçüm aralığı, tekrar edilebilirlik, çevre ve çıkış arayüzüdür.",
        "live": [
          "atlas-grid"
        ]
      }
    },
    "sensor-lab-sen03": {
      "di": {
        "title": "PLC girişinde optokuplör",
        "intro": "PLC DI, saha gerilimini mantıksal bilgiye dönüştürür. Optokuplörün LED'i giriş akımıyla yanar; ışık karşı taraftaki alıcıyı etkiler.",
        "causal": [
          "Akım sınırlama direnci LED'i korur",
          "Akım eşik değerini aşarsa optik algılama oluşur",
          "Besleme ve COM yolu kesilirse giriş akımı azalır ya da yok olur."
        ],
        "graph": "Giriş devresindeki LED ve lojik durumunu izle; gerilim tek başına yeterli değil, kapalı akım yolu gerekir.",
        "experiment": [
          "Besleme gerilimini azalt ve giriş durumunu oku",
          "PNP/NPN ile COM seçimini karşılaştır",
          "Bağlantıyı kes ve lojik çıkışı gözle."
        ],
        "field": "PLC ile saha devresi arasındaki izolasyon elektriksel ayırmaya yardım eder; gerçek izolasyon değeri modül kataloğundan gelir.",
        "advanced": "I_LED≈(V−Vf)/R. Optik eşik ve giriş devresi tipik bir eğitim yaklaşımıdır.",
        "live": [
          "di-v-label",
          "di-status"
        ]
      },
      "do": {
        "title": "Röle, transistör ve triyak çıkış",
        "intro": "PLC'nin çıkış elemanı harici yükü anahtarlar. Röle mekanik kontak, transistör yarıiletken DC anahtar, triyak tipik AC anahtardır.",
        "causal": [
          "Komut çıkış elemanını sürer",
          "Yükün besleme yolu uygun elemanla kapanır",
          "Triyak akımı tutma koşuluna bağlı olarak sıfır geçişinde kesilebilir."
        ],
        "graph": "Yük ve anahtar çizimindeki akım yolu ile komut ve gerçek çıkış durumunu karşılaştır. AC sıfır geçişi komut anından farklı olabilir.",
        "experiment": [
          "Çıkış türünü seç, komut ver",
          "Besleme türünü değiştir ve uyum durumunu oku",
          "Triyakta komutu kaldır, sıfır geçişi işlevini incele."
        ],
        "field": "DC hızlı valf kontrolünde transistör, uygun AC yükte triyak, farklı devrelerin anahtarlanmasında röle kullanılabilir.",
        "advanced": "Yük gerilimi, akım, indüktif enerji ve anahtarlama frekansı ayrı sınırlar oluşturur.",
        "live": [
          "do-state"
        ]
      },
      "connector": {
        "title": "M8 ve M12 pin eşleştirme",
        "intro": "M8/M12 konnektörleri mekanik bağlantı biçimidir. Pin sayısı ve işlevi, sensör modeline göre kontrol edilmelidir.",
        "causal": [
          "Konnektörün görünüş yönü pin sırasını belirler",
          "Pin işlevi doğru besleme/sinyal yoluna atanır",
          "Yanlış pin bağlantısı yanlış sinyal veya cihaz hasarı oluşturabilir."
        ],
        "graph": "Çizimde pin numarasını ve kablo eşleştirmesini takip et; ön ve arka görünüşü karıştırma.",
        "experiment": [
          "Konnektör boyutu ve pin sayısını seç",
          "Bir pini işaretle ve yanıtı seç",
          "Geri bildirimle pin görevini kontrol et."
        ],
        "field": "Sahada hazır M12 kablo ve konnektör kullanılırken üreticinin pin şeması şarttır.",
        "advanced": "Renk veya mekanik biçim tek başına işlev garantisi değildir; gerçek katalog pinout esas alınır.",
        "live": [
          "conn-feedback"
        ]
      },
      "namur": {
        "title": "NAMUR akım kodlu sensör",
        "intro": "NAMUR tipi sensörün iki telli çevriminde farklı akım seviyeleri farklı durumları temsil eder. Uygun ayırıcı giriş akımı yorumlar.",
        "causal": [
          "Hedef sensörün akım seviyesini değiştirir",
          "Ayırıcı düşük/yüksek akımı eşiklerle değerlendirir",
          "Çok düşük veya çok yüksek akım arıza bölgesi olabilir."
        ],
        "graph": "Akım göstergesi ve durum çıktısı birlikte okunur; sıfır akım sıradan OFF ile aynı kabul edilmemelidir.",
        "experiment": [
          "Düşük ve yüksek akım hazır değerlerini seç",
          "Kopuk ve kısa senaryolarını dene",
          "Tersleme seçeneğinde normal durum ile arıza ayrımını kontrol et."
        ],
        "field": "Patlayıcı ortamda kullanılan NAMUR cihazları için sertifikalı bariyer ve uygun tesis tasarımı gerekir; bu model güvenlik onayı değildir.",
        "advanced": "Akım eşikleri cihaz standardı ve üreticiye bağlıdır; simülasyon seçilen eşik yaklaşımını öğretir.",
        "live": [
          "nam-label",
          "nam-state"
        ]
      },
      "probe": {
        "title": "Serbest probla ölçüm",
        "intro": "Voltmeter iki nokta arasındaki potansiyel farkını, ampermetre uygun seri akım yolunu ölçer. Prob yönü işareti etkiler.",
        "causal": [
          "Kırmızı prob ölçümün pozitif referansıdır",
          "Siyah prob karşılaştırma noktasını belirler",
          "Seri akım ölçümü devre açılarak yapılır, paralel bağlanmaz."
        ],
        "graph": "Prob uçlarının bağlandığı düğümleri izle. Aynı düğümde 0 V, ters probda ters işaret beklenir.",
        "experiment": [
          "Kırmızı ve siyah probu farklı terminallere yerleştir",
          "Probların yerini değiştir",
          "Köprü durumunu ve ölçüm modunu değiştir, geçerlilik mesajını oku."
        ],
        "field": "PLC DI arızasında önce besleme ve COM potansiyeli ölçülür; gerçek cihazda ölçüm güvenliği ve yetkili çalışma gerekir.",
        "advanced": "Vab=Va−Vb. Akım ölçümü devreye düşük direnç ekler; açık/kapalı köprü kontrolü önemlidir.",
        "live": [
          "probe-value",
          "probe-status"
        ]
      },
      "project": {
        "title": "DTS proje aktarımı",
        "intro": "Eğitim deneyindeki bağlantıyı düzenlenebilir projeye aktararak native devre çözümünü incelemek mümkündür. Hazır ve boş proje farklı başlangıç noktalarıdır.",
        "causal": [
          "Hazır proje örnek bağlantıyı içerir",
          "Boş proje bağlantı kurmayı öğrenciye bırakır",
          "Native editörde gerçek modelin çözdüğü sonuç ile temsili deney ayrılır."
        ],
        "graph": "Projeye aktarım şemasındaki klemensleri karşılaştır; bir çıktı dosyası oluşması fiziksel devre kabulü değildir.",
        "experiment": [
          "Hazır örnek aktarımını incele",
          "Boş proje seçeneğinin amacını açıkla",
          "DTS editöründe bağlantıyı kontrol etmeden sonuç varsayma."
        ],
        "field": "Devre tasarımında çizim, simülasyon ve saha devreye alma ayrı aşamalardır.",
        "advanced": "Dosya biçimi ve model sınırları, gerçek üretici firmware veya güvenlik doğrulaması anlamına gelmez.",
        "live": [
          "export-status"
        ]
      }
    },
    "sensor-lab-sen04": {
      "loop": {
        "title": "Gerilim bütçesi ve aktif/pasif akım çevrimi",
        "intro": "Akım döngüsü seri devredir. Transmitter akım talebini belirlerken kaynağın yeterli gerilim sağlaması gerekir.",
        "causal": [
          "Besleme gerilimi yük ve kablo üzerinde düşer",
          "Transmitter için kalan gerilim asgari çalışma sınırını sağlamalıdır",
          "Kopuk çevrim veya iki uyumsuz aktif kaynak geçerli ölçüm oluşturmaz."
        ],
        "graph": "İstenen ve ölçülen akımı karşılaştır; gerilim payı ve tam skala Rmax, yükün neden sınırlandırıldığını gösterir.",
        "experiment": [
          "Proses yüzdesini %100 yap",
          "Yük veya kablo direncini artır, gerilim payını izle",
          "Akım modunda açık köprüye prob bağlama görevini modelde dene."
        ],
        "field": "Uzun 4–20 mA hattında kablo ve bariyer direnci transmitter gerilimini azaltabilir.",
        "advanced": "KVL: Vs=Vtx+I(Rload+Rcable). Rmax=(Vs−Vtx,min)/0,020. Aktif/pasif uyumu ayrıca denetlenir.",
        "live": [
          "loop-status",
          "loop-metrics"
        ]
      },
      "voltage": {
        "title": "Gerilim ölçümünde yüklenme",
        "intro": "Analog çıkış ideal kaynak değildir; seri kaynak ve kablo direnci bulunur. AI giriş direnci sonlu olduğundan gerilim bölünür.",
        "causal": [
          "Kaynak gerilimi seri dirençten geçerken yük akımı oluşur",
          "Giriş direnci düştükçe ölçüm gerilimi düşebilir",
          "Referans farkı doğrudan ölçüm hatası olarak eklenir."
        ],
        "graph": "Kaynak ve ölçülen gerilimi yan yana izle; kopuk veya referanssız devrede geçersiz durumu sıfırla karıştırma.",
        "experiment": [
          "Kaynak direncini artır",
          "Giriş direncini azalt ve ölçümü karşılaştır",
          "Referans veya sinyal kopukluğunu deneyerek farkı açıkla."
        ],
        "field": "0–10 V hız referansında yüksek empedanslı giriş ve doğru analog ortak bağlantısı önemlidir.",
        "advanced": "VAI=Vs·Rin/(Rs+Rw+Rin); referans farkı ve kopukluk ayrı hata kaynaklarıdır.",
        "live": [
          "voltage-status",
          "voltage-metrics"
        ]
      },
      "rtd": {
        "title": "PT100/PT1000 ve kablo direnci",
        "intro": "Platin direnç termometresinin direnci sıcaklıkla artar. PT100, 0 °C'de nominal 100 Ω; PT1000 nominal 1000 Ω'dur.",
        "causal": [
          "Ölçüm modülü direnç değerini okur",
          "İki telli bağlantıda hat dirençleri sensöre eklenir",
          "Üç telli tel eşitliği varsayımıyla, dört telli Kelvin ise ayrı algılama ile kablo etkisini azaltır."
        ],
        "graph": "Direnç, sıcaklık ve hata göstergelerini karşılaştır; tel sayısı değiştiğinde gerçek proses aynı kalsa da okuma değişebilir.",
        "experiment": [
          "Sıcaklığı 100 °C civarına getir",
          "İki telli ölçümde kablo direncini artır",
          "Üç ve dört tel seç, eşit ve eşit olmayan hatları karşılaştır."
        ],
        "field": "Motor sargısı veya tank sıcaklığı ölçümünde uzun RTD kablosu sistematik sapma yaratabilir.",
        "advanced": "Pozitif sıcaklıklarda CVD: R=R0(1+AT+BT²). İki telde Rölç=R+Ra+Rb; üç telde kablo dengesi koşulludur.",
        "live": [
          "rtd-status",
          "rtd-metrics"
        ]
      },
      "tc": {
        "title": "Termokupl ve soğuk uç kompanzasyonu",
        "intro": "İki farklı metalin oluşturduğu termoelektrik gerilim, sıcak uç ile referans uç sıcaklıklarına bağlıdır. Mutlak sıcaklık için referans bilinmelidir.",
        "causal": [
          "Sıcaklık farkı elektromotor kuvvet üretir",
          "Ölçüm cihazı klemens sıcaklığını ölçer",
          "CJC, referans uç etkisini ekleyerek sıcak uç tahmini oluşturur."
        ],
        "graph": "Sıcak uç ve klemens sıcaklığını, mV ve °C göstergelerini birlikte oku; ters polarite işareti değiştirebilir.",
        "experiment": [
          "Sıcak ucu sabit tut ve soğuk ucu artır",
          "CJC aç/kapat ve sıcaklık tahminini karşılaştır",
          "Polariteyi ters çevir veya hattı kes, durumu gözle."
        ],
        "field": "Fırın sıcaklığında doğru termokupl tipi, polarite ve uzatma kablosu gerekir.",
        "advanced": "Eölç=E(Th)−E(Tc); ideal CJC ile E(Th)=Eölç+E(Tc). Gerçek E(T) doğrusal olmak zorunda değildir.",
        "live": [
          "tc-status",
          "tc-metrics"
        ]
      },
      "cal": {
        "title": "Transmitter zero ve span",
        "intro": "Alt ve üst ölçüm noktaları birlikte doğrulanmalıdır. Sıfır hatası tüm aralığı kaydırırken span hatası eğimi değiştirir.",
        "causal": [
          "İdeal 4–20 mA doğru çizgisi referanstır",
          "Zero ayarı alt noktayı kaydırır",
          "Span ayarı üst noktanın alt noktaya göre farkını değiştirir."
        ],
        "graph": "Gri ideal ve gerçek eğriyi, proses yüzde konumu üzerindeki işaretçiyi karşılaştır.",
        "experiment": [
          "Proses değerini %0 ve %100 yap",
          "Sıfır hatasını değiştir ve iki uçtaki farkı gözle",
          "Span hatasını değiştir, orta noktanın neden etkilendiğini açıkla."
        ],
        "field": "Basınç transmitterinin kalibrasyonu izlenebilir referansla iki uçtan ve ara noktalardan kontrol edilir.",
        "advanced": "I=4+16p+b+g·p. Offset b ve span g farklı katsayılardır; tek nokta ikisini belirleyemez.",
        "live": [
          "cal-status",
          "cal-metrics"
        ]
      }
    },
    "sensor-lab-sen05": {
      "s5loopTab": {
        "title": "Akım çevrimini kendin kur",
        "intro": "Transmitter ve AI'nın aktif veya pasif oluşu hangi elemanın çevrime enerji verdiğini belirler. Bağlantı kurmadan akımın nereden çıkıp nereye döneceğini düşün.",
        "causal": [
          "Gerilim kaynağı kapalı çevrim oluşturur",
          "Transmitter proses değerine göre akımı ayarlar",
          "Kablo ve burden dirençleri gerilimi paylaşır",
          "açık çevrim ve ters bağlantı ayrı arızalardır."
        ],
        "graph": "Klemens çizimindeki hareketli yol seri akımı temsil eder. Gerilim bütçesindeki paylar aynı kaynak geriliminden karşılanır.",
        "experiment": [
          "Hazır bağlantıyı kur, %0 ve %100 değerlerini oku",
          "Besleme, yük ve burden değerlerini değiştir",
          "Kopuk/ters bağlantı ile ölçü aleti problarını deneyerek gerilim payını karşılaştır."
        ],
        "field": "Uzun saha kablosu, izolatör ve AI burden toplamı transmitter çalışma gerilimini düşürür.",
        "advanced": "KVL çevrimi ve Rmax bağıntısı geçerli kaynak yönüyle birlikte değerlendirilir. Gerilim probu paralel, ampermetre seri.",
        "live": [
          "s5status",
          "s5metrics",
          "s5meter"
        ]
      },
      "s5projectTab": {
        "title": "V20 analog referans devresi",
        "intro": "Sürücüye hız referansı vermek için AO ile analog girişin elektriksel türü ve ortak ucu uyuşmalıdır.",
        "causal": [
          "Proje terminalleri gerçek bağlantıyı temsil eder",
          "AO komutu analog sinyali oluşturur",
          "V20 girişindeki ölçekleme ve RUN koşulu ayrı işlevlerdir."
        ],
        "graph": "Proje şemasında sinyal ve dönüş terminallerini takip et; indirilen dosya gerçek saha kabulü değildir.",
        "experiment": [
          "Örnek devrenin terminal bağlantılarını incele",
          "Hazır projeyi ve uygulama görevini karşılaştır",
          "Native DTS içinde referans ve giriş değerini bağımsız olarak doğrula."
        ],
        "field": "Konveyör hız komutu ve sürücü çalıştırma izni birbirinden ayrılmalıdır.",
        "advanced": "V20 parametre ve klemens seçimi gerçek cihaz kılavuzuna bağlıdır; temsili native model firmware'in tamamı değildir.",
        "live": [
          "s5projectStatus"
        ]
      },
      "s5quizTab": {
        "title": "Akım çevrimi sınavı",
        "intro": "Bağlantı sorularında önce enerji kaynağını, sonra yükün akım yolunu belirle. Yanıtı ölçümle doğrulamak tahminden daha değerlidir.",
        "causal": [
          "Aktif/pasif türü güç kaynağını belirler",
          "Dönüş bağlantısı tamamlanır",
          "Geçerli akım ve gerilim bütçesi ile tanı doğrulanır."
        ],
        "graph": "Görev ve not çıktısını ölçümle birlikte değerlendir. Sınav sonucu modeldeki bağlantı bilgisini ölçer.",
        "experiment": [
          "Görevi oku ve çevrim yolunu çiz",
          "Kabloları ve ölçüm uçlarını belirle",
          "Değerlendirme sonrasında yanlış seçimin nedenini açıkla."
        ],
        "field": "Devreye alma öncesi bağlantı kontrol listesi ve ölçüm kaydı tutulur.",
        "advanced": "Kaynağın uyum gerilimi ve AI yük sınırı, tek bir akım ölçümünden daha fazla bilgi verir.",
        "live": [
          "s5status",
          "s5metrics"
        ]
      }
    },
    "sensor-lab-sen06": {
      "default": {
        "title": "Analog gerilim atölyesi",
        "intro": "Analog gerilim çıkışı, AI girişinde referansa göre ölçülür. Bipolar aralık negatif gerilimi de kodlayabilir; tek kutuplu aralık bunu desteklemeyebilir.",
        "causal": [
          "AO sürücüsü komutu gerilime dönüştürür",
          "Sinyal ve dönüş terminalleri doğru bağlanır",
          "Sonlu empedans ve ADC çözünürlüğü ölçülen değeri belirler."
        ],
        "graph": "Canlı trendin zaman ekseni örnekleri gösterir; gerilim ile sayısal kod arasındaki dönüşümü birlikte oku.",
        "experiment": [
          "Hazır bağlantıyı kur ve aralığı değiştir",
          "İzolasyon ve ADC bit değerini karşılaştır",
          "Bir terminali ayır ve geçerlilik göstergesini izle."
        ],
        "field": "0–10 V ve ±10 V servo/sürücü arayüzlerinde aralık ve ortak uç uyumu şarttır.",
        "advanced": "İdeal ADC kodu aralık alt ve üst sınırlarıyla normalize edilir. Gerçek izolasyon bariyeri ve giriş empedansı üreticiye bağlıdır.",
        "live": [
          "status",
          "metrics"
        ]
      }
    },
    "sensor-lab-sen07": {
      "0": {
        "title": "Endüktif · fizik ve karakteristik",
        "intro": "İletken hedef bobin alanında girdap akımı oluşturur. Enerji kaybı algılamayı sağlar.",
        "causal": [
          "İletken hedef bobin alanında girdap akımı oluşturur. Enerji kaybı algılamayı sağlar.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Mesafe küçülürken bit eşik altında 1 olur; bu atlas 8 mm nominal eşiği kullanır. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "Metal hedefi 8 mm sınırının iki yanına getir.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Metal parça varlığı uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "Atlasın bit eşiği temsili, gerçek alan çözümü değildir.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "1": {
        "title": "Kapasitif · fizik ve karakteristik",
        "intro": "Hedefin dielektrik özelliği elektrot kapasitesini değiştirir. Bu nedenle yalıtkan bir hedef de algılanabilir; hedefin metal olması gerekmez.",
        "causal": [
          "Hedefin dielektrik özelliği elektrot kapasitesini değiştirir.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Mesafe 12 mm sınırını geçince bit durumunun neden değiştiğine bak. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "Hedefi 12 mm yakınına getir ve uzaklaştır.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Plastik tankta ürün varlığı uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "C≈εA/d, atlas mesafeye bağlı ideal bit üretir.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "2": {
        "title": "Fotoelektrik · fizik ve karakteristik",
        "intro": "Alıcıya ulaşan ışık, elektriksel çıkış için eşiklenir. Bu, ışık alan alıcı ile ışığın kesildiği durumun neden farklı elektriksel bit ürettiğini açıklar.",
        "causal": [
          "Alıcıya ulaşan ışık, elektriksel çıkış için eşiklenir.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Yatay eksen ışık yüzdesidir; %50 üzerinde bit aktif olur. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "Işık oranını %50 altı ve üstüne ayarla.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Konveyör ürün algılama uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "Optik güç ve eşik karşılaştırması; gerçek optik geometri modellenmez.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "3": {
        "title": "Ultrasonik · fizik ve karakteristik",
        "intro": "Ses hedefe gidip geri döner; süre mesafeyle artar. Ölçülen zaman iki yönlü yol içindir; tek yön mesafeyi elde etmek için süre ikiye bölünür.",
        "causal": [
          "Ses hedefe gidip geri döner; süre mesafeyle artar.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Atlas 10–100 cm içinde bit 1, dışında 0 gösterir. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "Mesafeyi 10, 50, 100 ve 150 cm yap; yankı süresini oku.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Temassız mesafe ve seviye uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "t=2d/343; sabit ses hızı ve ideal pencere varsayılır.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "4": {
        "title": "Hall · fizik ve karakteristik",
        "intro": "Manyetik alan ile Hall gerilimi arasında ilişki vardır. Bir mıknatıs hareket ettiğinde alan şiddeti değişebilir ve elektronik bunu eşikleyebilir.",
        "causal": [
          "Manyetik alan ile Hall gerilimi arasında ilişki vardır.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "30 mT eşiğinin altında ve üstünde bit değişir. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "Alanı 30 mT sınırının iki yanına getir.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Manyetik konum algılama uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "Hall gerilimi akım, alan ve malzemeye bağlıdır; atlas yalnız ideal bit verir.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "5": {
        "title": "Enkoder · fizik ve karakteristik",
        "intro": "Mil döndükçe sensör darbe üretir; daha hızlı dönüş daha sık darbe demektir. Bir turda üretilen darbe sayısı sabitse hız ile frekans arasında doğrusal ilişki vardır.",
        "causal": [
          "Mil döndükçe sensör darbe üretir; daha hızlı dönüş daha sık darbe demektir.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Yatay eksen rpm, düşey eksen Hz; doğru eğimi PPR belirler. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "RPM değerini yarıya ve iki katına getir, frekansı karşılaştır.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Motor hızı uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "Atlas f=rpm·100/60 kullanır; 100 PPR temsili.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "6": {
        "title": "Basınç · fizik ve karakteristik",
        "intro": "Membran basınç etkisiyle şekil değiştirir, transmitter bunu akıma dönüştürür. Basınç büyüklüğü ve çıkış akımı farklı birimlerle gösterilir.",
        "causal": [
          "Membran basınç etkisiyle şekil değiştirir, transmitter bunu akıma dönüştürür.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "0–10 bar aralığı 4–20 mA olarak doğrusal ölçeklenir. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "0, 5, 10 bar değerlerinde akımı oku.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Hidrolik basınç izleme uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "I=4+16·p/10; ideal doğrusal model. Basınç bar, akım mA; sıfır basınçta canlı sıfır 4 mA.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "7": {
        "title": "Seviye · fizik ve karakteristik",
        "intro": "Sıvının ağırlığı hidrostatik basınç oluşturur. Sıvı yoğunluğu sabit kaldığında yükseklikle basınç doğrusal artar; farklı yoğunlukta aynı yükseklik farklı basınç verebilir.",
        "causal": [
          "Sıvının ağırlığı hidrostatik basınç oluşturur.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Yükseklik arttıkça basınç ve transmitter akımı artar. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "0, 2,5, 5 m değerlerinde akım ve kPa değerini oku.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Su tankı uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "p=ρgh, ρ=998 kg/m³; I=4+16h/5. Yükseklik m, basınç Pa; ekrandaki kPa değeri birim dönüşümüdür.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "8": {
        "title": "Debi · fizik ve karakteristik",
        "intro": "Debi birim zamanda geçen hacimdir. Atlas fiziksel algılayıcı ayrıntısını değil analog ölçeklemeyi gösterir.",
        "causal": [
          "Debi birim zamanda geçen hacimdir. Atlas fiziksel algılayıcı ayrıntısını değil analog ölçeklemeyi gösterir.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "0–100 L/dk aralığında doğrusal 4–20 mA eğrisi görülür. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "0, 50, 100 L/dk seç ve akımı kıyasla.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Pompa debisi izleme uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "I=4+16Q/100; gerçek debimetre prensibi burada çözülmez.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      },
      "9": {
        "title": "Sıcaklık · fizik ve karakteristik",
        "intro": "PT100 platin direncinin sıcaklıkla değişmesini kullanır. Ölçüm cihazı platin direncini okuyarak sıcaklığı tahmin eder; kablo direnci gerçek uygulamada ayrıca değerlendirilir.",
        "causal": [
          "PT100 platin direncinin sıcaklıkla değişmesini kullanır.",
          "Algılayıcı sonucu sinyal yolu üzerinden alıcıya iletir.",
          "Sinyal veya referans kesilirse alıcı geçerli değer göstermez."
        ],
        "graph": "Yatay °C, düşey Ω; direnç arttığında eğrinin noktası yukarı çıkar. Yeşil çizgi ideal karakteristiği, turuncu nokta geçerli anlık değeri gösterir.",
        "experiment": [
          "0 ve 100 °C seç, direnç farkını oku.",
          "Sinyal hattını sök; fiziksel giriş değişse de geçerli ölçümün kaybolduğunu gözle.",
          "Referansı bağla ve arıza seçeneğini dene; fiziksel giriş ile ölçüm geçerliliğini ayır."
        ],
        "field": "Motor sıcaklık ölçümü uygulamasında doğru sensör seçimi ve cihaz kataloğu önemlidir.",
        "advanced": "R=100(1+0,0039083T−0,0000005775T²). Pozitif sıcaklıklar için CVD yaklaşımı; gerçek prob toleransı ayrıca belirlenir.",
        "live": [
          "quantity",
          "result",
          "extra"
        ]
      }
    },
    "sensor-lab-sen07b": {
      "encTab": {
        "title": "Enkoder A/B/Z ve yön",
        "intro": "Döner enkoder mil hareketini darbelere çevirir. A/B faz sırası dönüş yönünü, Z işareti referans tur konumunu gösterir.",
        "causal": [
          "Mil döndükçe iki kanal faz kaymalı kare dalga üretir",
          "PLC yükselen ve düşen kenarları seçili sayma moduna göre sayar",
          "Hız artınca kenarlar arasındaki süre kısalır ve giriş sınırı önem kazanır."
        ],
        "graph": "A/B/Z zaman izlerini sırayla oku. Yön tersine dönerse A/B önceliği değişir; sayaç eğimi değişir.",
        "experiment": [
          "PPR ve RPM'yi sabitle, ileri ve geri döndür",
          "×1 ve ×4 sayımını karşılaştır",
          "Kenar kaybı senaryosunu dene ve sayacın neden gerçek konuma uymadığını açıkla."
        ],
        "field": "Motor mil konumu, boy ölçme ve konveyör senkronizasyonunda HSC kullanılır.",
        "advanced": "f=PPR·rpm/60; ×4 modunda kenar sayma hızı 4f. Z her turda referans olabilir, mutlak konum değildir.",
        "live": [
          "readouts",
          "rpmVal",
          "explain"
        ]
      },
      "indTab": {
        "title": "Yaklaşım sensörü ve histerezis",
        "intro": "Algılama ve bırakma eşikleri birbirinden ayrılır. Bu sayede hedef sınırda titreşse de gereksiz anahtarlama azalır.",
        "causal": [
          "Metal hedef alanı sönümler",
          "Yaklaşırken ON eşiği geçilir",
          "Uzaklaşırken OFF eşiği daha farklı mesafede geçilir ve son durum korunur."
        ],
        "graph": "Mesafe ve çıkış izlerini yaklaşma/uzaklaşma yönüyle oku. Aynı mesafede farklı bit, hafıza etkisini gösterir.",
        "experiment": [
          "Hedefi yavaş yaklaştır",
          "Aynı mesafeyi uzaklaşırken yeniden dene",
          "Malzemeyi ve beslemeyi değiştir, eşiğin koşula bağlı olduğunu gözle."
        ],
        "field": "Konveyör parçasının titreşiminde kararlı sayım için histerezis önemlidir.",
        "advanced": "İki eşikli Schmitt davranışı önceki çıkışa bağlıdır; katalog anahtarlama mesafesi modelden farklı olabilir.",
        "live": [
          "distanceVal",
          "status",
          "explain"
        ]
      }
    },
    "sensor-lab-sen08-legacy": {
      "default": {
        "title": "PLC iç yapısı: ADC, filtre, optik giriş, HSC",
        "intro": "PLC analog ve dijital saha sinyallerini işlemcinin anlayacağı değerlere dönüştürür. Analog örnekleme, DI optik eşiği ve hızlı sayıcı farklı işlevlerdir.",
        "causal": [
          "ADC gerilimi koda dönüştürür ve DAC temsil gerilimi üretir",
          "Filtre ardışık örnekleri yumuşatır fakat tepkiyi geciktirir",
          "Optokuplör akım eşiklerini, HSC ise kenar frekansını değerlendirir."
        ],
        "graph": "ADC, filtre, DI ve HSC bölümlerinin çıktılarını ayrı oku; birindeki sayısal değeri ötekinin fiziksel birimiyle karıştırma.",
        "experiment": [
          "Gerilim ve bit sayısını değiştir",
          "Filtre zaman sabitini değiştir, çıkışı gözle",
          "DI akımını ve RPM/PPR değerini değiştirerek iki farklı sınırı incele."
        ],
        "field": "Hızlı enkoder için sıradan PLC taramasının yerine HSC, gürültülü analog sinyal için uygun filtre seçilir.",
        "advanced": "ΔV=VFS/(2^N−1); filtre modeli birinci dereceden, f=PPR·rpm/60. Gerçek PLC modül sınırı katalogla belirlenir.",
        "live": [
          "adc",
          "fout",
          "iout",
          "hout"
        ]
      }
    },
    "sensor-lab-sen08b": {
      "raw": {
        "title": "PLC ham sayı ve mühendislik birimi",
        "intro": "PLC, analog sinyali ham INT sayısına dönüştürür. HMI'daki bar veya °C değerini program bu sayıyı ölçekleyerek oluşturur.",
        "causal": [
          "Elektrik aralığı seçilir",
          "Modülün ham sayı aralığına dönüştürülür",
          "Mühendislik alt ve üst değerleriyle ikinci ölçekleme yapılır."
        ],
        "graph": "INT ve HEX aynı sayının farklı gösterimleridir; proses birimi ayrı ölçeklemedir.",
        "experiment": [
          "4–20 mA ve gerilim aralıklarını karşılaştır",
          "Sinyali orta noktaya getir ve ham kodu oku",
          "Mühendislik alt/üst aralığını değiştir, aynı ham kodun farklı proses karşılığını açıkla."
        ],
        "field": "Basınç transmitterinden PLC/HMI'ya ölçekleme devreye almada doğrulanır.",
        "advanced": "Genel p=(x−xmin)/(xmax−xmin), E=Emin+p(Emax−Emin). Modüle özgü ham sınırlar doğrulanmalıdır.",
        "live": [
          "rawout"
        ]
      },
      "alias": {
        "title": "Örnekleme ve aliasing",
        "intro": "PLC sürekli sinyalin yalnız belirli anlarını görür. Örnekler yetersizse hızlı bir değişim yavaşmış gibi görünebilir.",
        "causal": [
          "Analog sinyal sürekli değişir",
          "ADC belirli zaman aralıklarında nokta alır",
          "Bu noktaları birleştiren görünür dalga gerçek frekans olmayabilir."
        ],
        "graph": "Turuncu sürekli eğri ile yeşil örnek noktalarını kıyasla; görünen frekans örneklerin arasındaki görünür değişimdir.",
        "experiment": [
          "Sinyal frekansını örnekleme frekansının yarısının altına ayarla",
          "Frekansı artırıp alias durumunu oku",
          "Örnekleme hızını artır ve gerçek eğriye yaklaşımı karşılaştır."
        ],
        "field": "Titreşim veya hızlı analog sinyal için uygun analog ön filtre ve örnekleme hızı gerekir.",
        "advanced": "f_alias=abs(f−n·fs), en yakın katla 0…fs/2. Nyquist koşulu bant sınırlı sinyal için geçerlidir.",
        "live": [
          "aliasout"
        ]
      },
      "do": {
        "title": "PNP/NPN transistör çıkışı",
        "intro": "Transistör çıkışı yükü besleme veya dönüş tarafına anahtarlar. Doğru bağlantı olmadan PLC komutu tek başına yükü çalıştırmaz.",
        "causal": [
          "PNP yükü pozitif taraftan besler",
          "NPN yük akımını dönüşe çeker",
          "Yükün diğer ucu uygun beslemeye bağlanırsa çevrim tamamlanır."
        ],
        "graph": "Devrede Q çıkışı ve yük akım yolunu izle. Komut ON olsa bile yanlış klemens yolu yükü etkinleştirmez.",
        "experiment": [
          "Hazır bağlantıyı kur ve komutu değiştir",
          "PNP/NPN seçimini değiştir, bağlantıyı düzelt",
          "Yük parametresini değiştir ve durum/akımı izle."
        ],
        "field": "Solenoid valf ve sinyal lambası için DC çıkış tipi doğru seçilir.",
        "advanced": "I yaklaşık V/R yük ile belirlenir; transistör gerilim düşümü, azami akım ve endüktif koruma gerçek tasarımda önemlidir.",
        "live": [
          "doout"
        ]
      },
      "di": {
        "title": "Elektriksel girişten optik lojik",
        "intro": "DI girişinde gerilim, akım sınırlama direnci ve LED eşik davranışı birlikte etkilidir.",
        "causal": [
          "Giriş gerilimi LED'e akım sağlar",
          "Akım arttıkça optik etki artar",
          "Eşik geçildiğinde dijital durum oluşur."
        ],
        "graph": "Akım ile lojik durum aynı ölçü değildir. Gerilim artarken durum yalnız eşikte değişir.",
        "experiment": [
          "DI gerilimini azalt ve artır",
          "Giriş direncini değiştir",
          "Aynı gerilimde farklı akımın neden farklı lojik sonuç ürettiğini açıkla."
        ],
        "field": "Uzun kablo veya kaçak akım PLC girişini yanlış duruma getirebilir.",
        "advanced": "I_LED yaklaşık (V−Vf)/R; model eşikleri belirli bir öğretim devresini temsil eder.",
        "live": [
          "diout"
        ]
      },
      "hsc": {
        "title": "HSC frekans sınırı",
        "intro": "Hızlı sayıcı, PLC'nin normal taramasından bağımsız darbe kenarlarını saymak için kullanılır.",
        "causal": [
          "Enkoder tur başına darbe üretir",
          "RPM arttıkça darbe frekansı artar",
          "Quadrature modu daha fazla kenar sayar ve sayıcı sınırına yaklaşabilir."
        ],
        "graph": "Frekans göstergesini seçili HSC sınırıyla karşılaştır. Sınırı geçmek sayım güvenini azaltır.",
        "experiment": [
          "PPR değerini değiştir",
          "RPM'yi artır ve sınırı incele",
          "Quadrature sayım modunu değiştirerek kenar frekansını karşılaştır."
        ],
        "field": "Konveyör boy ölçümünde sayıcı kapasitesi motorun maksimum hızına göre seçilmelidir.",
        "advanced": "f=PPR·rpm/60 ve kenar modu çarpanı. Gerçek CPU kanalına, kablolamaya ve modül ayarına göre sınırlar değişir.",
        "live": [
          "hscout"
        ]
      }
    },
    "sensor-lab-sen09a": {
      "default": {
        "title": "Tank seviye kontrolü",
        "intro": "Tankta seviye giren ve çıkan akışın farkıyla değişir. PLC seviye ölçümüne göre pompa komutu verir.",
        "causal": [
          "Giriş akışı seviyeyi yükseltir, çıkış akışı azaltır",
          "Ölçülen seviye kontrol kararını etkiler",
          "Ölçüm koparsa kontrolün güvenli kararı model durumuna bağlıdır."
        ],
        "graph": "Sıvı yüksekliği, pompa simgesi ve okunan seviye birlikte değişir. Ölçüm kopukluğu gerçek seviye sıfır demek değildir.",
        "experiment": [
          "Giriş ve çıkış debisini değiştir",
          "Otomatik modu aç, adım veya çalıştır ile seviyeyi izle",
          "Sensör kopukluğunda pompa davranışını ve ölçüm durumunu karşılaştır."
        ],
        "field": "Tank dolum sistemlerinde kuru çalışma ve taşma için bağımsız korumalar gerekir.",
        "advanced": "dV/dt=Qin−Qout; sabit kesitte dH/dt=(Qin−Qout)/A. Kontrol mantığı fiziksel denklemin yerine geçmez.",
        "live": [
          "pct",
          "reading",
          "status"
        ]
      }
    },
    "sensor-lab-sen09b": {
      "default": {
        "title": "Sanal fabrika: tank, AI, AO, VFD",
        "intro": "PLC ölçülen seviyeye göre sürücüye hız komutu verebilir. Kontrol zincirindeki her terminalin ayrı görevi vardır.",
        "causal": [
          "LT seviyeyi elektriksel sinyale dönüştürür",
          "PLC otomatik veya manuel komutu hesaplar",
          "AO ve RUN sürücüyü etkiler, pompa debisi seviyeyi değiştirir."
        ],
        "graph": "Seviye trendi ve Hz göstergesini birlikte oku; komutun oluşması tank seviyesini anında değiştirmez.",
        "experiment": [
          "Hazır devreyi kur",
          "Manuel referansı ve çıkış debisini değiştir, adımları izle",
          "Otomatik mod ve arıza seçimiyle yanlış geri besleme etkisini karşılaştır."
        ],
        "field": "Pompa kontrolü, seviye ve debi arasındaki gecikmeler nedeniyle aşırı tepki verebilir.",
        "advanced": "Kütle dengesi ve sürücü/pompa modeli eğitim amaçlıdır; gerçek PID ayarı, emniyet ve pompa eğrisi ayrıca gerekir.",
        "live": [
          "level",
          "hz",
          "status"
        ]
      }
    },
    "sensor-lab-sen09c": {
      "default": {
        "title": "Üç transmitterli proses",
        "intro": "Seviye, basınç ve debi aynı prosesin farklı ölçümleridir. Tek bir arıza bütün kanallara eşit etki etmek zorunda değildir.",
        "causal": [
          "LT, PT, FT ayrı ölçüm çevrimleri oluşturur",
          "PLC komutu ve AO sürücüyü etkiler",
          "Akış ve basınç değişirken seviye birikimle değişir, her kanal ayrı izlenir."
        ],
        "graph": "Tank, pompa ve üç sinyal çizgisini takip et; dört trendde zaman aynı olsa da birimler ve fiziksel etkiler farklıdır.",
        "experiment": [
          "Hazır terminalleri bağla ve adımla",
          "Referans ve çıkış debisini değiştir, dört eğriyi kıyasla",
          "LT/PT/FT arızalarını ayrı uygula, probla ölç ve tanı seç."
        ],
        "field": "Bir tank sistemi devreye alınırken 19 terminalin bağımsız bağlantısı ve kanal kalite kontrolü önemlidir.",
        "advanced": "Kütle dengesi ile analog ölçekleme ayrı modellerdir. Arızayı sadece bir trendin şekline göre kesinleştirme.",
        "live": [
          "tlabel",
          "status",
          "cards",
          "volt",
          "amp"
        ]
      }
    },
    "sensor-lab-sen10": {
      "default": {
        "title": "Ölçüm ve arıza atölyesi",
        "intro": "Doğru teşhis için ölçümün nerede, hangi modda, hangi referansla yapıldığını bilmek gerekir.",
        "causal": [
          "Bağlantı şekli gerilim bütçesini belirler",
          "DMM veya kalibratör ölçümü çevrimin bir bölümünü doğrular",
          "Olay günlüğü tanıyı ölçüm kanıtıyla ilişkilendirir."
        ],
        "graph": "Devre çizimi ve gerilim bütçesindeki düşümleri oku; ölçü aletinin modu ile göstergeyi ayır.",
        "experiment": [
          "Hazır devreyi seç, normal ölçümü yap",
          "Bir arıza seçip ölçüm al",
          "Tanıyı işaretle, olay kaydındaki kanıtla doğrula."
        ],
        "field": "Transmitter kopukluğu, burden fazlalığı ve besleme eksikliği ayrı nedenlerdir.",
        "advanced": "KVL ve U=IR, tek ölçümün tanı için yeterli olmayabileceğini gösterir. CAL kaynağı ile DMM ölçümü farklı işlevlerdir.",
        "live": [
          "status",
          "metrics"
        ]
      }
    },
    "sensor-lab-sen11": {
      "default": {
        "title": "Bağlı proses ve ölçüm entegrasyonu",
        "intro": "Bir proses devresi yalnız fiziksel tanktan ibaret değildir; LT ölçüm döngüsü, PT/FT ölçümleri, AO ve kalibrasyon birlikte değerlendirilir.",
        "causal": [
          "Tank modeli gerçek seviye üretir",
          "LT elektriksel yol üzerinden PLC'ye ulaşır, diğer transmitterler ayrı ölçülür",
          "Kontrol çıkışı pompayı etkiler ve süreç tekrar beslenir."
        ],
        "graph": "Ortak zaman çizgisinde seviye, komut ve ölçüm değerlerini birlikte oku. Ölçüm yolunun kopması fiziksel seviyenin anında değiştiği anlamına gelmez.",
        "experiment": [
          "Normal bağlantıyı kur ve çalıştır",
          "TX ve seri mA ölçümünü kur; DMM burden ve besleme ayarlarını ayrı ayrı değiştir. AI yükü 250 Ω sabittir; V modunda DMM burden çevrime eklenmez",
          "Kalibrasyon/meter modunu ve arıza durumunu karşılaştır."
        ],
        "field": "Fabrika devreye almada proses değeri ile ölçüm zincirinin ayrı doğrulanması gerekir.",
        "advanced": "Kapalı çevrim dinamiği ve elektriksel KVL birlikte çözülür; kalibrasyon kilidi normal kontrol ile bakım durumunu ayırır.",
        "live": [
          "status",
          "plantMetrics",
          "meterMetrics"
        ]
      }
    },
    "sensor-lab-sen11b": {
      "default": {
        "title": "Native çözümde referans ve işaret",
        "intro": "Gerilim ölçümü işaretlidir; referans düğümü değişirse aynı uçtaki potansiyel farklı yorumlanabilir. Native proje çözümü temsili tek ekran modelinden ayrıdır.",
        "causal": [
          "Proje seçilip native solver çalıştırılır",
          "Analog giriş referansı ve polaritesi çözümü belirler",
          "Kopuk referans veya ters bağlantı, geçersiz ya da işaret değiştirmiş ölçüm üretir."
        ],
        "graph": "Native proje terminal çizimi ile ham sayı, AI, Hz, büyüklük ve işaretli değeri karşılaştır.",
        "experiment": [
          "Hazır proje seçip çalıştır",
          "Referansı kes ve sonucu incele",
          "Ters AO senaryosunda işaretli ölçümü büyüklükle karşılaştır."
        ],
        "field": "Sürücüde yön veya bipolar analog komut incelenirken negatif işaret kaybolmamalıdır.",
        "advanced": "Vab=Va−Vb. Native modelin çözdüğü elektriksel sonuç üretici firmware'inin tamamı veya fiziksel kabul değildir.",
        "live": [
          "status",
          "raw",
          "ai",
          "hz",
          "mag",
          "signed"
        ]
      }
    },
    "sensor-lab-sen11-projects": {
      "default": {
        "title": "Native proje atölyesi",
        "intro": "Örnek projeler ayrı bir native editörde açılır. PNP-röle-lamba ve V20 analog devresi farklı elektriksel amaçları öğretir.",
        "causal": [
          "PNP çıkışı röle bobini akımını sağlar",
          "Kontak ayrı yük devresini anahtarlar",
          "V20 referans devresinde analog sinyal ve ortak dönüş doğru eşleşir."
        ],
        "graph": "Hazır şema, klemens ve bağlantı listelerini okuyarak enerji yolunu takip et; statik önizleme canlı native simülasyon değildir.",
        "experiment": [
          "Önce PNP proje bağlantısını incele",
          "V20 analog örneğiyle farkı belirle",
          "Native DTS'de ayrı ölçüm ve arıza örneğini açarak doğrula."
        ],
        "field": "Pano tasarımında röle yükü ile analog referans devresini birbirinden ayırmak gerekir.",
        "advanced": "Hazır dosyalar salt okunur örneklerdir; düzenleme için kopya gerekir. Native test ve fiziksel doğrulama ayrı aşamalardır.",
        "live": []
      }
    },
    "sensor-lab-sen12a": {
      "default": {
        "title": "Ölçerek teşhis: native V20",
        "intro": "Kör teşhiste arızanın adı başlangıçta verilmez. Doğru tanı için gözlem ve ölçüm kanıtı toplamak gerekir.",
        "causal": [
          "Native devre çalıştırılır",
          "Farklı düğümlerden işaretli ölçüm alınır",
          "Ölçüm defteri ve tanı birlikte değerlendirilir."
        ],
        "graph": "Vaka göstergesi, ölçüm defteri ve sonuç ekranını sırayla oku. Tek gerilim değerinden kesin arıza sonucu çıkarma.",
        "experiment": [
          "Vakayı çalıştır ve besleme/referans ölçümlerini al",
          "Kalan ölçüm hakkını iki olası nedeni ayıracak noktaya harca",
          "Tanıyı seçip raporda kanıtları incele."
        ],
        "field": "Saha bakımında enerji, referans, sinyal ve yük sırasıyla kontrol edilir.",
        "advanced": "Vab farkı ve devre topolojisi ölçümün anlamını belirler. Sınav puanı fiziksel yeterlilik sertifikası değildir.",
        "live": [
          "result",
          "feedback"
        ]
      }
    },
    "sensor-lab-sen12b": {
      "default": {
        "title": "Kör ölçüm sınavı",
        "intro": "Dijital bağlantı, PT100, burden, kalibratör ve hızlı sayıcı arızaları farklı kanıt gerektirir. Önce ölçülen büyüklüğü belirle.",
        "causal": [
          "Vaka normal veya arızalı model üretir",
          "Öğrenci uygun ölçümü seçerek kanıt toplar",
          "Tanı ve ölçüm geçmişi değerlendirilir."
        ],
        "graph": "Ölçü aleti ve ölçüm defterindeki birimi ve işareti oku; aynı sayı farklı büyüklükleri temsil edebilir.",
        "experiment": [
          "Vakayı başlat ve doğru ölçüm tipini seç",
          "İki olası arızayı ayıran ikinci ölçümü al",
          "Tanıyı gönder ve açıklamayı incele."
        ],
        "field": "Bakım personeli rastgele parça değiştirmek yerine ölçülebilir arıza nedenini araştırır.",
        "advanced": "V, I, R ve Hz ayrı fiziksel büyüklüklerdir. Birden fazla uyumlu hipotez varsa ek ölçüm gerekir.",
        "live": [
          "meter",
          "result",
          "summary"
        ]
      }
    },
    "sensor-lab-sen12c": {
      "default": {
        "title": "Terminal onarım sınavı",
        "intro": "Arıza teşhisi ile onarım ayrı aşamalardır. Bir bağlantıyı değiştirmeden önce ölçümle eksik veya yanlış yolu belirle.",
        "causal": [
          "Arızalı başlangıç devresi gösterilir",
          "Ölçümle bağlantı hipotezi sınanır",
          "Terminal onarımı sonrası devre tekrar çözülür ve sonuç değerlendirilir."
        ],
        "graph": "Klemens seçimi, kablo listesi, ölçüm ekranı ve olay günlüğünü birlikte oku. Kablo rengi tek başına işlev kanıtı değildir.",
        "experiment": [
          "Vakayı incele, ölçüm yap",
          "Yalnız gerekli kabloyu onar",
          "Yeniden değerlendir ve raporun önce/sonra kanıtını kontrol et."
        ],
        "field": "Pano bakımında gereksiz bağlantı değişikliği yeni arıza oluşturabilir.",
        "advanced": "Devre topolojisi ve ölçüm kanıtı esastır. Native ve fiziksel test ayrıdır.",
        "live": [
          "meter",
          "error",
          "result",
          "score"
        ]
      }
    },
    "sensor-lab-student-sen12c": {
      "default": {
        "title": "Öğrenci sınav ve sonuç merkezi",
        "intro": "Öğrenme, ölçerek teşhis ve bağlantıyı onarma ayrı yetkinliklerdir. Bu merkez sınavları ve raporları bir araya getirir.",
        "causal": [
          "SEN12A native V20 tanısı içerir",
          "SEN12B farklı ideal ölçüm modellerini sınar",
          "SEN12C terminal onarımını ve kanıt raporunu kapsar."
        ],
        "graph": "Rapor toplamını ve vaka kapsamını oku; eksik rapor tamamlanan sınav sayılmamalıdır.",
        "experiment": [
          "Önce açıklamalı dersleri tamamla",
          "Üç sınav türünden birini seç",
          "Gerçek sonuç dosyalarını birleştir ve eksik vaka varsa ayır."
        ],
        "field": "Mesleki eğitimde ölçüm, teşhis ve onarım kayıtlarının ayrı tutulması ilerlemeyi görünür kılar.",
        "advanced": "Rapor birleştirme eğitim verisi yönetimidir; fiziksel veya bağımsız kabul yerine geçmez.",
        "live": [
          "status"
        ]
      }
    },
    "sensor-lab-sen14": {
      "tab-conveyor": {
        "title": "Fotoelektrik bariyer ve PLC taraması",
        "intro": "Işık bariyerinden geçen ürün alıcıya ulaşan ışığı değiştirir. PLC, sensörün sürekli durumunu değil tarama anındaki görüntüsünü okuyabilir.",
        "causal": [
          "Ürün konveyörde hareket eder ve ışık yolunu keser",
          "Sensörün çıkışı ürün geçiş süresince değişir",
          "PLC tarama anında darbe varsa görür, iki tarama arasındaki kısa darbeyi kaçırabilir."
        ],
        "graph": "Ürün konumu ve ışık çizgisini, sensör darbesi ve PLC örnek işaretleriyle eşleştir. Hız arttığında darbe daralır.",
        "experiment": [
          "Konveyör hızını düşük seç ve oynat",
          "Hızı artırarak sensör darbesinin süresini karşılaştır",
          "Tarama süresi/fazını değiştir ve kaçırılan darbenin nedenini açıkla."
        ],
        "field": "Hızlı ürün sayımında uygun giriş filtresi ve hızlı sayıcı gerekebilir.",
        "advanced": "Darbe süresi yaklaşık hedef boyu/hız. Örnekleme fazı, darbenin görülüp görülmemesini etkiler.",
        "live": [
          "time",
          "state",
          "metrics",
          "explain"
        ]
      },
      "tab-ultra": {
        "title": "Ultrasonik yankı ve sıcaklık",
        "intro": "Ultrasonik sensör ses darbesi gönderir ve hedeften dönen yankının süresini ölçer. Ses hızı ortam sıcaklığına bağlıdır.",
        "causal": [
          "Verici darbe üretir",
          "Darbe hedefe gidip geri döner",
          "Cihaz süre ve kabul ettiği ses hızıyla mesafe hesaplar, yankı yoksa geçerli mesafe yoktur."
        ],
        "graph": "Hareketli ses dalgaları gidiş ve dönüşü temsil eder; yankı zamanındaki işaret mesafeyle artar. Kırmızı zaman işareti animasyonla eşleşir.",
        "experiment": [
          "Mesafeyi artır ve yankı süresini karşılaştır",
          "Ortam sıcaklığını değiştir, kompanzasyonu aç/kapat",
          "Yankı seçeneğini kapat ve mesafe çıktısının neden geçersiz olduğunu açıkla."
        ],
        "field": "Temassız tank seviye ölçümünde köpük, buhar ve kör bölge gerçek uygulamada önemlidir.",
        "advanced": "d=c·t/2, eğitim yaklaşımı c≈331,3+0,606T m/s. Yankı geometrisi gerçek akustik çözüm değildir.",
        "live": [
          "time",
          "state",
          "metrics",
          "explain"
        ]
      }
    },
    "sensor-lab-sen14r2": {
      "inductive": {
        "title": "Endüktif sensörün içindeki enerji kaybı",
        "intro": "Bobinden geçen alternatif akım elektromanyetik alan oluşturur. İletken hedef bu alana yaklaşınca hedefte girdap akımları oluşur; bunlar osilatörden enerji çeker.",
        "causal": [
          "Bobin alan üretir, hedef uzaktayken kayıp azdır",
          "Mesafe küçüldükçe iletken hedefin etkisi artar ve osilatör genliği azalır",
          "Genlik eşik koşulunu sağlayınca elektronik çıkışı değiştirir."
        ],
        "graph": "Mavi alan çizgileri temsilidir, metaldeki girdap akımları kayıp mekanizmasını gösterir. Genlik/mesafe eğrisinde mesafe azalınca sönüm artar. Kırmızı işaretçi anlık konumu gösterir.",
        "experiment": [
          "Çelik hedef seç, mesafeyi azalt ve genliği izle",
          "Plastik hedef seçip aynı mesafeyi dene",
          "Alüminyum ve pirinci kıyasla, neden her metalin aynı eşikte algılanmadığını açıkla."
        ],
        "field": "Metal parça algılamada hedef malzemesi ve montaj mesafesi üretici katalog değerlerini etkiler.",
        "advanced": "R2 eşdeğer kayıp yaklaşımı 120k·exp(−2d/λ), genlik 30/(30+kayıp). Bu, gerçek elektromanyetik alan çözümü değil öğretim modelidir.",
        "live": [
          "time",
          "state",
          "metrics",
          "explain"
        ]
      },
      "capacitive": {
        "title": "Kapasitif sensör: elektrik alanı",
        "intro": "Kapasitif sensörün elektrotları elektrik alanı oluşturur. Hedefin dielektrik özelliği alanı ve elektriksel kapasiteyi değiştirir.",
        "causal": [
          "Hava referans kapasitesi oluşur",
          "R2’de dielektrik hedef yaklaştığında veya bağıl geçirgenlik değiştiğinde kapasite değişir; doluluk yalnız çizimi değiştirir",
          "Sinyal hava referansına göre eşiklenir."
        ],
        "graph": "Alan çizgileri ve hedef konumunu izle. Kapasite/sinyal eğrisi mesafe ve dielektrik sabitiyle değişir; renkler alanın temsilidir.",
        "experiment": [
          "Dielektrik sabitini 1'e yaklaştır",
          "Yüksek dielektrik seç ve mesafeyi azalt",
          "Doluluk oranını tek başına değiştir; aynı mesafe ve geçirgenlikte sinyalin değişmediğini gözle. R3 tank modelinde ıslak alan hesabı vardır."
        ],
        "field": "Plastik kap arkasından sıvı algılama mümkündür fakat duvar, nem ve kalibrasyon etkileri değerlendirilmelidir.",
        "advanced": "C≈εA/d; seri dielektrik tabakalarının d/ε katkıları toplanır. Saçak alan modeli yaklaşık.",
        "live": [
          "time",
          "state",
          "metrics",
          "explain"
        ]
      },
      "hysteresis": {
        "title": "Histerezis: sensörün neden iki eşiği var?",
        "intro": "Algılama ve bırakma mesafeleri farklıdır. Böylece titreşen hedef çıkışın sürekli açılıp kapanmasına neden olmaz.",
        "causal": [
          "Hedef yaklaşınca sinyal ON eşiğini geçer",
          "Hedef geri çekilince ON durumunu bir süre korur",
          "OFF eşiği geçilince çıkış bırakır."
        ],
        "graph": "Yaklaşma ve uzaklaşma eğrilerini ayrı oku. Aynı mesafede farklı çıkış önceki durum bilgisinden gelir; eşikler arasındaki bölge histerezistir.",
        "experiment": [
          "Animasyonu baştan oynat, ON anını not et",
          "Uzaklaşırken OFF anını not et",
          "Malzeme veya dielektriği değiştir, pencerenin nasıl kaydığını incele."
        ],
        "field": "Konveyörde titreşimli hedef ve sınırda sıvı seviyesinde kararlı anahtarlama gerekir.",
        "advanced": "Schmitt mantığı önceki bit durumunu korur; R2 sinyal eşikleri 0,35/0,25 temsili değerlerdir.",
        "live": [
          "time",
          "state",
          "metrics",
          "explain"
        ]
      },
      "analog": {
        "title": "Analog sensörün dinamik tepkisi",
        "intro": "Sensörün ölçüm elemanı bir anda yeni proses değerine ulaşmayabilir. Zaman sabiti ne kadar büyükse tepki o kadar yavaş olur.",
        "causal": [
          "Proses hedef seviyeye değişir",
          "Sensör birinci dereceden tepkiyle hedefe yaklaşır",
          "4–20 mA çıkışı ölçüm değerine ölçeklenir, kopuk PLC yolunda okuma geçersiz olur."
        ],
        "graph": "Gerçek hedef ve sensör eğrisini karşılaştır. Başlangıç farkı büyük olduğunda eğim büyük, hedefe yaklaşınca küçük olur.",
        "experiment": [
          "Başlangıç ve hedefi farklı ayarla",
          "Zaman sabitini büyüt ve aynı zamanda ölçülen değeri kıyasla",
          "Zero/span ve PLC bağlantısını değiştir, statik hata ile gecikmeyi ayır."
        ],
        "field": "Tank ve basınç ölçümünde aşırı filtre veya yavaş sensör kontrolün gecikmesine neden olabilir.",
        "advanced": "Tepki y=yson+(y0−yson)e^(−t/τ). τ süresinde basamak farkının yaklaşık %63,2'si tamamlanır.",
        "live": [
          "time",
          "state",
          "metrics",
          "explain"
        ]
      }
    },
    "sensor-lab-sen14r3": {
      "h": {
        "title": "Histerezis hareket izini okumak",
        "intro": "Sinyal seviyesini ve sensörün bit durumunu farklı büyüklükler olarak düşün. Aynı sinyal bölgesinde bit, hedefin hangi yönden geldiğine bağlı kalabilir.",
        "causal": [
          "Hareketli hedef alan etkileşimini değiştirir",
          "Eşik geçişi çıkışı değiştirir",
          "Eşikler arasında çıkış önceki durumunu korur."
        ],
        "graph": "Canlı konum izi, eşik işaretleri ve bit grafiğini eşleştir. Sinyal eğrisi kesintisiz olabilir ama bit basamaklıdır.",
        "experiment": [
          "Oynat ve yaklaşma/bırakma anlarını karşılaştır",
          "Sensör türü ve malzeme seçimini değiştir",
          "Aynı mesafede farklı durumun nedenini anlat."
        ],
        "field": "Sınırda duran metal veya dielektrik hedefin PLC sayacına gereksiz darbe üretmesi engellenir.",
        "advanced": "R3, R2'nin histerezis hesaplarını kullanır; iki eşik ve önceki durum belirleyicidir.",
        "live": [
          "time",
          "state",
          "metrics",
          "formula"
        ]
      },
      "c": {
        "title": "Kapasitif tankta ürün ve montaj",
        "intro": "Tank duvarı arkasındaki kapasitif sensör çevresindeki dielektrik bileşimini algılar. Su, yağ, tahıl ve hava farklı elektriksel etki oluşturur.",
        "causal": [
          "Sıvı seviyesi sensörün montaj bölgesine gelir",
          "Alan içinde ıslak/dolu alan payı artar",
          "Kapasite ve normalize sinyal eşik koşuluna göre çıkışı değiştirir."
        ],
        "graph": "Ürün rengi sıvı türünün temsili, çizgiler alanın şemasıdır. Sinyal/seviye eğrisinde montaj yüksekliği ve ürün türünün eşiği kaydırmasını izle.",
        "experiment": [
          "Su ile tankı doldur ve geçişi izle",
          "Yağ/tahıl seç, aynı seviyeyi karşılaştır",
          "Duvar/boşluk ve montaj ayarlarını değiştir, algılama koşulunu incele."
        ],
        "field": "Metal olmayan tankta seviye şalterinin kalibrasyonu ürün ve duvar koşuluna göre yapılır.",
        "advanced": "Kuru ve dolu alan kapasite katkıları paralel, tabakalar seri yaklaşılır; gerçek menisküs/saçak alan çözülmez.",
        "live": [
          "time",
          "state",
          "metrics",
          "formula"
        ]
      },
      "a": {
        "title": "Gürültü, tepki ve filtre gecikmesi",
        "intro": "Ölçülen sinyal fiziksel değerin yanı sıra gürültü ve gecikme içerebilir. Filtre gürültüyü azaltırken yeni değişimleri yavaşlatır.",
        "causal": [
          "Proses hareketi sensör tepkisini oluşturur",
          "Gürültü elektriksel okumaya eklenir",
          "Üstel hareketli ortalama yeni örneği geçmiş değere ağırlıkla ekler."
        ],
        "graph": "Gerçek, ham ve filtreli eğrilerin farkını izle. Gürültü dalgalanması azalırken basamak veya hızlı değişim daha geç görülür.",
        "experiment": [
          "Gürültüyü artır",
          "Filtre gücünü değiştir ve ham/filtreli eğriyi karşılaştır",
          "Hızlı proses değişiminde gecikmenin neden arttığını not et."
        ],
        "field": "Pompa titreşimi veya EMI nedeniyle gürültülü analog değerlerde filtre ayarı kontrol hızına göre yapılır.",
        "advanced": "EMA: yk=αxk+(1−α)yk−1. α küçüldükçe yumuşatma artar; RMS hata ile zaman gecikmesi birlikte değerlendirilir.",
        "live": [
          "time",
          "state",
          "metrics",
          "formula"
        ]
      }
    },
    "sensor-lab-sen14r4": {
      "default": {
        "title": "Kalibrasyon, çevrim ve sinyal kalitesi",
        "intro": "Bir transmitter hem elektriksel açıdan çalışmalı hem de doğru ölçeklenmelidir. Akım çevrimi uyum sınırı, kalibrasyon ve filtre farklı hatalar oluşturur.",
        "causal": [
          "Besleme gerilimi seri yüklerde paylaşılır",
          "Zero/span hatası akım komutunu kaydırır",
          "Zaman tepkisi ve filtre PLC okumasını fiziksel prosesten ayırabilir."
        ],
        "graph": "Hareketli akım yolu kapalı çevrimi temsil eder. Zaman grafiğinde ham/filtreli değer, kalibrasyon grafiğinde ideal/gerçek doğru ayrıdır.",
        "experiment": [
          "Normal çevrimde ölçümü izle",
          "Yükü artırarak uyum sınırını incele",
          "Zero/span hatası ve trim ile düzeltmeyi, filtre gecikmesinden ayrı değerlendir."
        ],
        "field": "Basınç transmitterinin %0/%100 kalibrasyonu, yeterli besleme ve uygun AI girişinden sonra yapılmalıdır.",
        "advanced": "I=4+16p; Vtx=Vs−IΣR. İki nokta eğim/ofset düzeltir; doygunlukta kayıp sinyal geri gelmez.",
        "live": [
          "clock",
          "status",
          "metrics"
        ]
      }
    },
    "sensor-lab-sen14r5": {
      "default": {
        "title": "Sensörden PLC'ye akım yolu",
        "intro": "2, 3 ve 4 telli dijital sensörler aynı bağlantıyı kullanmaz. Dört tellide iki bağımsız çıkış yolu olabilir; ortak terminal birleştirme gerekçesiz yapılmamalıdır.",
        "causal": [
          "Besleme sensör elektroniğini çalıştırır",
          "PNP/NPN çıkış seçimi yük akım yönünü belirler",
          "Optokuplör giriş eşiği ve iki telli kaçak akım gerçek lojik durumu belirler."
        ],
        "graph": "Teknik kesitte tel ve LED durumunu, PLC giriş çalışma noktası grafiğindeki akım/gerilim koşuluyla eşleştir. COM kopuksa çizilen hedef hareketi tek başına giriş oluşturmaz.",
        "experiment": [
          "3 telli PNP hazır bağlantıyla başla",
          "2 telli kaçak akımı ve 4 telli NO/NC yollarını ayrı dene",
          "COM bağlantısını kopar, iki kanalın etkisini karşılaştır."
        ],
        "field": "Pano tasarımında bağımsız DI ortak uçları ve sensör çıkış polaritesi doğru seçilir.",
        "advanced": "U=IR, LED eşik akımı ve iki telli OFF kaçak modeli. 4 telli iki çıkışın bağımsız ölçümü korunur.",
        "live": [
          "status",
          "metrics",
          "explain"
        ]
      }
    },
    "sensor-lab-sen14r6": {
      "default": {
        "title": "Sensör darbesi, optokuplör ve PLC örnekleme",
        "intro": "Sensörün çıkış darbesi PLC girişinde hemen bit olmayabilir. Optik tepki, histerezis, giriş filtresi ve tarama birbirinden farklı gecikmelerdir.",
        "causal": [
          "Sensör darbesi LED akımını değiştirir",
          "Optik yanıt eşikleri geçer ve DI oluşur",
          "PLC tarama anlarında filtrelenmiş durum görüntüye alınır."
        ],
        "graph": "Çok kanallı zaman diyagramını üstten alta takip et: hedef/sensör, optik durum, DI, filtre ve örneklenen bit. Darbe kısalınca sonraki katlarda kaybolabilir.",
        "experiment": [
          "Uzun darbe ile oynat ve her izdeki geçişi bul",
          "Darbe süresini azalt, optik gecikme ve filtreyi karşılaştır",
          "Tarama fazını değiştir ve PLC'nin darbe kaçırmasını açıklayarak görev yap."
        ],
        "field": "Hızlı konveyör sayımında giriş filtre süresi ve PLC çevrim süresi darbe genişliğiyle uyumlu olmalıdır.",
        "advanced": "Birinci dereceden optik yanıt ve Schmitt eşikleri, kararlı süre filtresi ve ayrık tarama ayrı durum makineleridir.",
        "live": [
          "time",
          "state",
          "metrics",
          "result"
        ]
      }
    },
    "sensor-lab-sen14r7": {
      "default": {
        "title": "Çift kanal, temas ve filtre",
        "intro": "Dört telli sensörün NO ve NC çıkışları normalde birbirini tamamlayabilir fakat kablo veya temas arızası her kanalı farklı etkiler.",
        "causal": [
          "Her çıkışın bağımsız devre yolu vardır",
          "Temas kesintileri optokuplör akımını kısa aralıklarla değiştirir",
          "Filtre yalnız yeterince kararlı girişleri PLC görüntüsüne geçirir."
        ],
        "graph": "İki kanalın optik/DI/filtre izlerini karşılaştır. Aynı hedefe rağmen bir kanal arızalıysa farklı dalga biçimi oluşur.",
        "experiment": [
          "Normal senaryoda iki kanalı izle",
          "Kesintili temas senaryosunu seç",
          "Serbest probları iki kanalın terminallerine bağlayarak arıza ve filtre etkisini ayır."
        ],
        "field": "İki bağımsız algılamanın tutarlılığı arıza incelemesine yardımcı olur, tek başına güvenlik kategorisi sağlamaz.",
        "advanced": "Bağımsız akım yolu ve filtre durumları; debounce süresi yeterli değilse yalancı geçiş veya kaçan darbe oluşabilir.",
        "live": [
          "time",
          "status",
          "metrics"
        ]
      }
    },
    "sensor-lab-sen14r8": {
      "default": {
        "title": "Analog yüklenme ve iki nokta düzeltmesi",
        "intro": "Analog çıkış ve girişin iç dirençleri ölçümü etkiler. Paralel bir voltmetre bile sonlu giriş direncine sahiptir.",
        "causal": [
          "Kaynak, kablo ve giriş dirençleri akımı belirler",
          "Paralel alıcı eşdeğer yükü değiştirir",
          "İki referans noktası kararlı doğrusal sapmayı düzeltir ancak kopukluk ya da doyumu onarmaz."
        ],
        "graph": "Devre ve gerilim ölçüm noktalarını oku; istenen, gerçek AI ve düzeltilmiş değerler ayrı çizilir. Kalibrasyon çizgisinin eğimi yükle değişebilir.",
        "experiment": [
          "Gerilim hazır devresinde AI ve voltmetre empedansını değiştir",
          "Akım/pasif AO hazır devresine geç, uyum gerilimini incele",
          "20/80 referanslarıyla kalibrasyon yap ve yük değişiminde düzeltmenin sınırını test et."
        ],
        "field": "Bir AO sinyalini birden fazla alıcıya bağlarken toplam yük sınırı kontrol edilmelidir.",
        "advanced": "Thevenin: V=Vth·R/(Rth+R), paralel 1/Req=Σ1/R. Akım çevrimi KVL ve uyum sınırına bağlıdır.",
        "live": [
          "status",
          "metrics",
          "calState",
          "calResult"
        ]
      }
    },
    "sensor-lab-sen14r9": {
      "default": {
        "title": "Örnekleme, aliasing ve izolasyon",
        "intro": "ADC sürekli dalgayı zaman noktalarında örnekler. Analog ön filtre yüksek frekansları azaltır; izolasyon referans ve ortak mod koşullarını değiştirebilir.",
        "causal": [
          "Diferansiyel AI iki terminal farkını ölçer",
          "RC filtresi sinyal genliği/fazını değiştirir",
          "ADC örnekleme ve kuantalama yapar, ortak-mod sınırı aşılırsa ölçüm geçersiz olabilir."
        ],
        "graph": "Analog, filtre ve örnek noktalarını kıyasla; görünür düşük frekans alias olabilir. Referans kopuk veya ortak mod sınırında geçersiz göstergeyi sıfır olarak yorumlama.",
        "experiment": [
          "Katlanan frekans hazır deneyini seç",
          "Analog ön filtreyi etkinleştir ve genlik/faz farkını gözle",
          "Ortak mod, izolasyon ve referans kopuk senaryolarında serbest prob kullan."
        ],
        "field": "EMI ve hızlı analog sinyalde uygun ön filtre ve izolasyon ölçüm güvenilirliği için önemlidir.",
        "advanced": "RC kazancı 1/√(1+(f/fc)²), faz −atan(f/fc). f_alias en yakın fs katından farktır; bariyer ve giriş sınırları ayrıdır.",
        "live": [
          "clock",
          "status",
          "metrics",
          "explain"
        ]
      }
    },
    "sensor-lab-sen14r10": {
      "default": {
        "title": "İleri analog sinyal fiziği",
        "intro": "Diferansiyel giriş ideal olarak ortak gerilimi yok sayar; gerçek devrede sonlu CMRR ve bias akımları hata oluşturur. Ardışık filtreler genlik ve fazı birlikte değiştirir.",
        "causal": [
          "Ortak-mod gerilimin küçük bölümü diferansiyel ölçüme sızar",
          "Bias akımları kaynak/dönüş dirençlerinde gerilim farkı oluşturur",
          "Tamponlu RC katları sinyali zayıflatıp fazı geciktirir ve ADC örnekler."
        ],
        "graph": "Devre kesiti hatanın kaynağını, osiloskop anlık sinyali, Bode grafiği frekansla kazanç ve fazı gösterir. Her ek RC katı eğimi ve fazı etkiler.",
        "experiment": [
          "CMRR hatası hazır deneyini seç ve ortak-mod değerini değiştir",
          "Bias dengesizliği ile prob gerilimlerini karşılaştır",
          "Filtre kat sayısını artır, scope ve Bode eğrilerinin neden birlikte değiştiğini incele."
        ],
        "field": "Uzun analog kablolarda diferansiyel ölçüm, ortak-mod aralığı ve dönüş yolu önemlidir.",
        "advanced": "Ad=1, Acm≈10^(−CMRRdB/20); N tamponlu RC için H=(1+jf/fc)^−N. Temsili ideal tampon modeli.",
        "live": [
          "timeLabel",
          "status",
          "metrics",
          "formula"
        ]
      }
    },
    "sensor-lab-sen14r11": {
      "rtd": {
        "title": "PT100 uyartımı, köprü ve öz ısınma",
        "intro": "Platin direnç değişimini ölçmek için akım uygulanır. Akım sensör üzerinde güç oluşturduğundan sensör kendisini ısıtabilir.",
        "causal": [
          "Uyartım akımı direnç üzerinde gerilim oluşturur",
          "2/3/4 telli veya köprü bağlantısı kablo etkisini farklı azaltır",
          "I²R kaybı sıcaklığı artırır, sıcaklık direnci yeniden etkiler."
        ],
        "graph": "Devre kesitinde uyartım ve ölçüm yollarını, gerçek/ölçülen sıcaklık eğrilerini karşılaştır. Akım arttığında öz ısınma ve ölçüm farkı artabilir.",
        "experiment": [
          "Uyartım akımını azalt/artır",
          "2/3/4 tel ve köprü modlarını kıyasla",
          "Kablo direnci ve kopukluğu değiştir, öz ısınma ile elektriksel hatayı ayır."
        ],
        "field": "Sıcaklık probunda hassas ölçüm için düşük uygun uyartım ve montaj koşulu önemlidir.",
        "advanced": "CVD R(T), P=I²R ve birinci dereceden ısıl yükselme. Üç telli köprü dengesi koşulludur.",
        "live": [
          "timeLabel",
          "status",
          "metrics",
          "formula"
        ]
      },
      "tc": {
        "title": "K tipi termokupl ve dinamik CJC",
        "intro": "Termokupl gerilimi sıcak uç ile klemens sıcaklığı arasındaki farkla ilişkilidir. Klemens sıcaklığı değişirse kompanzasyon sensörü de gecikebilir.",
        "causal": [
          "Sıcak uç termoelektrik EMK üretir",
          "Klemens sıcaklık değişimi ölçülen farkı etkiler",
          "CJC algılayıcısının gecikmesi geçici sıcaklık hatası oluşturur."
        ],
        "graph": "Sıcak uç ve klemens göstergelerini, gerçek ve okunan sıcaklık eğrilerini izle. CJC açıldığında hata hemen sıfır olmayabilir.",
        "experiment": [
          "Sıcak ucu sabit tut, klemens sıcaklığını değiştir",
          "CJC gecikmesini artır ve zaman grafiğini karşılaştır",
          "Polariteyi tersle veya hattı aç, geçerli ölçüm koşulunu incele."
        ],
        "field": "Fırın kontrolünde soğuk uç sıcaklık sensörünün yerleşimi ve klemens sıcaklık eşitliği önemlidir.",
        "advanced": "NIST Type K E(T) yaklaşımı: Eham=E(Th)−E(Tc); Etop=Eham+E(Tcjc). CJC gecikmesi ayrı modeldir.",
        "live": [
          "timeLabel",
          "status",
          "metrics",
          "formula"
        ]
      }
    },
    "sensor-lab-sen14r12": {
      "rtd": {
        "title": "Ratiometrik PT100 ve akım eşleşmesi",
        "intro": "Ölçüm akımı değişirse mutlak gerilim değişebilir. Aynı akımdan türetilen referans gerilimiyle oranlamak ortak akım değişimini azaltabilir.",
        "causal": [
          "İki uyartım kolu RTD ve kablo düşümlerini oluşturur",
          "Referans direnç toplam uyartımdan referans gerilimi üretir",
          "ADC oranı ölçer, akım uyumsuzluğu ve referans toleransı kalan hatayı belirler."
        ],
        "graph": "Mutlak ve ratiometrik sıcaklık eğrilerini hata grafiğinde karşılaştır; ortak drift oranı daha az etkiler, kol uyumsuzluğu oranı da bozabilir.",
        "experiment": [
          "Akım driftini artır ve iki okuma yöntemini karşılaştır",
          "Kablo ve akım eşleşmesini boz",
          "Referans toleransı veya ADC bit değerini değiştirerek kalan hatayı incele."
        ],
        "field": "Hassas RTD ölçüm modüllerinde referans direnci ve uyartım eşleşmesi önemlidir.",
        "advanced": "ADC∝Vsig/Vref. Ratiometrik iptal yalnız ortak ölçek değişimi için geçerlidir; uyum gerilimi ve kuantalama ayrıca sınırdır.",
        "live": [
          "timeLabel",
          "state",
          "metrics",
          "formula"
        ]
      },
      "tc": {
        "title": "Termokupl uzatma kablosu ve klemens gradyanı",
        "intro": "Termokuplun iki kolunda farklı malzemeler bulunur. Ek bağlantılar ve eşit olmayan klemens sıcaklıkları istenmeyen termoelektrik gerilimler üretebilir.",
        "causal": [
          "Uzatma kablosu malzeme eşleşmesi ölçüm EMK'sını etkiler",
          "Klemenslerin farklı sıcaklığı iki kolda farklı katkı oluşturur",
          "CJC algılayıcısının yeri ve gecikmesi düzeltmenin doğruluğunu etkiler."
        ],
        "graph": "İki klemens sıcaklığı, CJC ölçümü ve büyütülmüş hata eğrisini birlikte oku; aynı sıcak uçta farklı montaj hatası oluşabilir.",
        "experiment": [
          "Eşleşmiş uzatma kablosuyla başla",
          "Bakır veya özel malzeme seç, klemens gradyanını değiştir",
          "CJC konumunu ve gecikmesini değiştir, hata işaretini karşılaştır."
        ],
        "field": "Fırın klemens kutusunda sıcaklık gradyanı ve yanlış uzatma kablosu ölçüm sapması yaratabilir.",
        "advanced": "Model, tek kolun bağıl termoelektrik katsayısını temsili alır; NIST çift EMK'sı ile gerçek kablo katalog doğrulaması ayrıdır.",
        "live": [
          "timeLabel",
          "state",
          "metrics",
          "formula"
        ]
      }
    },
    "sensor-lab-sen14r13": {
      "default": {
        "title": "Isı transferi: proses ve sensör sıcaklığı",
        "intro": "Proses sıcaklığı değiştiğinde ölçüm elemanı aynı anda değişmez. Metal kılıf, ölçüm elemanı ve başlık farklı ısıl kapasiteye ve ısı yollarına sahiptir.",
        "causal": [
          "Akışkandan kılıfa taşınım ve duvar iletimiyle ısı geçer",
          "Kılıf ile eleman arasındaki temas direnci tepkiyi geciktirir",
          "Kılıftan başlığa ve ortam havasına ısı kaçağı oluşur."
        ],
        "graph": "Tank kesitindeki sıcaklık renklerini ve enerji yolu oklarını izle. Ağdaki düğümler farklı sıcaklıklar alır. Grafik, proses basamağına PT100/termokupl tepkisini ve hata eğrisini gösterir.",
        "experiment": [
          "Normal sıcaklık basamağını oynat",
          "Sığ daldırma ve zayıf temas deneylerini seç, gecikmeyi karşılaştır",
          "Soğuma deneyinde ısı akış yönünün neden tersine döndüğünü açıkla."
        ],
        "field": "Buhar, yağ veya su hattındaki prob montajı proses sıcaklığını doğru temsil etmeyebilir.",
        "advanced": "C·dT/dt=ΣG(Tkomşu−T)+P; G=1/Rθ. Düğümler ısıl kapasite, oklar model ısı akısıdır; CFD/FEM değildir.",
        "live": [
          "clock",
          "status",
          "metrics"
        ]
      }
    },
    "sensor-lab-sen14r14": {
      "default": {
        "title": "Termowell ve eksenel ısı iletimi",
        "intro": "Koruyucu cep sensörü prosesten mekanik olarak ayırabilir fakat ek ısıl direnç ve kapasite getirir. Başlık boyunca ısı kaçağı oluşur.",
        "causal": [
          "Akış hızı taşınım katsayısını etkiler",
          "Akışkandan koruyucu cebe, aralıktan kılıfa, kılıftan elemana ısı geçer",
          "Eksen boyunca metal başlığa ısı iletir, daldırma azsa ortam etkisi artar."
        ],
        "graph": "12 hücre sıcaklık renkleri aynı anın eksenel profilidir; ısı okları sıcak taraftan soğuğa gider. Dağıtılmış ve R13 toplu model eğrileri farklı varsayımları gösterir.",
        "experiment": [
          "Koruyucu cep ve çıplak sensörü karşılaştır",
          "Daldırmayı azalt, prob hücrelerini seçerek profil farkını oku",
          "Akış hızını değiştir, durağan ve akışlı koşullarda tepkiyi karşılaştır."
        ],
        "field": "Boru hattındaki termowell için ısı transferinin yanında mekanik dayanım ve titreşim ayrıca incelenir.",
        "advanced": "Geksen=kA/Δx; h(v) temsili korelasyon. Sonlu hacim ısıl ağ ve örtük Euler, 80 s değerini kararlı hal kabul etmez.",
        "live": [
          "clock",
          "status",
          "metrics",
          "probeResult"
        ]
      }
    },
    "sensor-lab-sen14r15": {
      "default": {
        "title": "Hareketli seviye, gradyan ve ölçüm konumu",
        "intro": "Tankın sıcaklığı her yerde aynı olmayabilir. Sıvı seviyesi değişince sensör kısmen kuru kalabilir; ölçüm konumu yerel sıcaklığın hangi noktada alındığını belirler.",
        "causal": [
          "Hücrenin ıslak kısmı sıvı ile, kuru kısmı ortamla ısı alışverişi yapar",
          "Eksenel sıcaklık gradyanı yerel akışkan değerini değiştirir",
          "Ölçüm elemanı kuru kalırsa elektriksel okuma sürebilir fakat yerel sıvı referansı tanımsızdır."
        ],
        "graph": "Hareketli sıvı yüzeyini ve seçili ölçüm hücresini izle. Profil grafiği konum, zaman grafiği gecikme, hata grafiği yerel tepki ve yerleşim farkını ayırır.",
        "experiment": [
          "Dolum/boşalma senaryosunu oynat",
          "Ölçüm hücresini sıvı yüzeyine yakın seç ve kuru kalma anını incele",
          "Gradyanı değiştir, yerel sıcaklık ve sıvı ortalamasını ayır."
        ],
        "field": "Değişken seviyeli tankta tek prob her zaman sıvı sıcaklığını ölçmeyebilir.",
        "advanced": "fıslak=clamp((Lliq−xi)/Δx,0,1). e_toplam=e_tepki+e_yerleşim; kuru hücrede yerel referans yoktur.",
        "live": [
          "clock",
          "status",
          "metrics",
          "probeResult"
        ]
      }
    },
    "sensor-lab-sen14r16": {
      "default": {
        "title": "Dağıtılmış PT100 ve ısıl tabakalaşma",
        "intro": "Uzun PT100 elemanı boyunca sıcaklık farklı olabilir; toplam direnç tek bir noktayı değil dağıtılmış ağırlığı temsil eder. Üç bağımsız prob ayrı sıcaklıklar ölçer.",
        "causal": [
          "Her seri segment kendi sıcaklığına göre direnç oluşturur",
          "Seri direnç toplamı ters CVD ile sıcaklığa çevrilir",
          "Bağımsız nokta sensörleri ayrı ısıl tepki alır, kuru nokta sıvı ortalamasından çıkarılır."
        ],
        "graph": "Tabaka renkleri proses alanı, segment göstergeleri metal/eleman sıcaklığıdır. Profil, zaman ve hata grafiklerinde ortalama türlerini ayırt et.",
        "experiment": [
          "Tabakalı ve homojen deneyleri kıyasla",
          "PT100 uzunluğu ve ağırlık modunu değiştir",
          "Boşalma veya ofset deneyinde kuru seri segmentin neden dirençte kaldığını, kuru noktanın neden dışlandığını anlat."
        ],
        "field": "Büyük tanklarda tabakalaşma için birden fazla yükseklikte sıcaklık ölçümü gerekebilir.",
        "advanced": "Σwi=1, Rtop=ΣwiR(Ti), Tölç=R⁻¹(Rtop). Seri Pt, aritmetik sıcaklık ortalaması değildir; ofset teşhisi model referansı gerektirir.",
        "live": [
          "clock",
          "status",
          "metrics"
        ]
      }
    },
    "sensor-lab-sen14r17": {
      "default": {
        "title": "Çok kanallı 4–20 mA ve hacim tahmini",
        "intro": "Üç sıcaklık transmitteri ayrı PLC analog girişlerine bağlanır. Her ölçüm tankın bir hacim bölgesini temsil eder; eksik kanal bütün tankı temsil edemez.",
        "causal": [
          "Transmitter sıcaklığı akıma ölçekler ve çevrim uyumu akımı sınırlar",
          "PLC ADC örnek alır, alarm/örnek yaşı/seviye ile kalite değerlendirir",
          "Geçerli ıslak bölgeler hacim ağırlığıyla birleştirilir."
        ],
        "graph": "Akım çizgileri bağımsızdır, PLC tutulan örneği gösterir. Sıcaklık eğrisi ve kapsam göstergesinde kanal dışlamanın fiziksel sıcaklığı değiştirmediğini gör.",
        "experiment": [
          "Normal ve genişleyen tank senaryosunu kıyasla",
          "P2 kopuk veya bayat veri deneyinde kapsamı izle",
          "Gizli ofset deneyinde neden geçerli akımın doğru sıcaklığı kanıtlamadığını açıkla."
        ],
        "field": "Tank hacim ortalaması için sensör konumu ve kesit geometrisi önemlidir.",
        "advanced": "I=4+16T/300; Vi=∫A(x)dx, T̂=ΣViTi/ΣVi. Ortak belirsizlik ortalamayla azalmaz; ısıl gecikme ayrı hata.",
        "live": [
          "clock",
          "metrics",
          "diagnosis"
        ]
      }
    },
    "sensor-lab-sen14r18": {
      "default": {
        "title": "Dinamik kalibrasyon, artık ve alarm",
        "intro": "Kalibrasyon ölçümün eğim ve sıfır hatasını düzeltir. Referans ile PLC örneği farklı zamanlara aitse doğru sensör bile hatalı görünür.",
        "causal": [
          "İki referans noktasından eğim/ofset belirlenir",
          "PLC örneği ile aynı zamanlı referans karşılaştırılır",
          "Artık eşik ve süre koşulunu sağlarsa alarm oluşur",
          "operatör onayı dışlama ve yeniden kabulü belirler."
        ],
        "graph": "Ham ve eşleşmiş artık eğrileri zaman uyumsuzluğunu gösterir. Alarm, kapsam ve operatör olaylarını aynı zaman çizgisinde oku.",
        "experiment": [
          "Kalibrasyon öncesi/sonrası değerleri karşılaştır",
          "Zaman farkı deneyinde ham/eşleşmiş artığı incele",
          "Geçici ofsette alarm oluşana kadar bekle, erken dışlama ve geri kabulün neden reddedildiğini dene."
        ],
        "field": "Endüstride kalibrasyon, zaman eşleme ve bakım onayı ayrı kayıtlar gerektirir.",
        "advanced": "T̂=(Traw−b)/a. r=PLC−referans(ts). Standart belirsizlik bileşenleri uygun varsayımlarla birleşir; alarm eşikleri eğitim ayarlarıdır.",
        "live": [
          "clock",
          "metrics",
          "budget",
          "status"
        ]
      }
    },
    "sensor-lab-sen14r19": {
      "default": {
        "title": "Asenkron ölçüm ve paket eşleştirme",
        "intro": "Ölçüm zamanı ile paketin alıcıya varış zamanı aynı değildir. Geciken veri doğru bir sıcaklık değeri taşısa bile eski kararda kullanılamaz.",
        "causal": [
          "Referans kendi periyodunda örnek alır",
          "Paket gecikmesi, kayıp ve sıra değişimi alıcı tamponunu etkiler",
          "Karar anında ulaşan pencere içi örneklerden eşleştirme yapılır, aşırı eğim reddedilir."
        ],
        "graph": "Paket hareketi ölçümden varışa geçen süreyi temsil eder. Zaman penceresinde hedef/karar anı ve paket konumlarını, artık grafiğinde boşlukları birlikte oku.",
        "experiment": [
          "Normal ve paket kaybı senaryolarını kıyasla",
          "Gecikmeyi karar bekleme sınırının üstüne çıkar",
          "Eğim sınırını azalt, neden ölçüm üretilmediğini açıkla."
        ],
        "field": "Dağıtık PLC ve veri toplama sistemlerinde olay zamanı ile işleme zamanı ayrılmalıdır.",
        "advanced": "tarrival=ts+d; yalnız arrival≤td, pencere abs(ts−target)≤W. Doğrusal enterpolasyon geçerli iki komşuya bağlıdır; gelecekte varacak veri kullanılamaz.",
        "live": [
          "clock",
          "metrics",
          "decision"
        ]
      }
    },
    "sensor-lab-sen14r20": {
      "default": {
        "title": "Saat ofseti, sürüklenme ve watermark",
        "intro": "İki cihaz aynı anda farklı zaman gösterebilir. Sabit ofset ve saat hız hatası farklıdır; kuantalama zaman damgasını basamaklı yapar.",
        "causal": [
          "Referans kendi hızında damga üretir",
          "İki kalibrasyon noktası affine saati düzeltir",
          "Alıcı düzeltilmiş damgalarla watermark üretir ve geç paketi politika ile değerlendirir."
        ],
        "graph": "Saat hatası grafiğinde ham ve düzeltilmiş damgayı, watermark grafiğinde geç bölgeyi, artık grafiğinde güven marjını oku.",
        "experiment": [
          "Kalibre ve kalibrasyonsuz senaryoyu kıyasla",
          "Kaba damga ve ince zaman tabanını karşılaştır",
          "Geç paketi at/sakla politikalarını seç, geçmiş kararların neden değişmediğini gözle."
        ],
        "field": "Dağıtık ölçümde küçük sıcaklık artığı güvenilir zaman eşleme garantisi değildir.",
        "advanced": "tref=Qq((1+ε)t+b). Watermark=max görülen düzeltilmiş damga−izinli gecikme. Zaman hata sınırı abs(dT/dt) ile sıcaklık sınırına dönüşür.",
        "live": [
          "clock",
          "metrics",
          "decision",
          "budget"
        ]
      }
    },
    "sensor-lab-sen14r21": {
      "default": {
        "title": "Saat reseti, epoch ve kalibrasyon sürümü",
        "intro": "Saatin resetlenmesi zaman damgasının geriye gitmesine neden olabilir. Eski ve yeni zaman bağlamları aynı sayı değerlerini taşısa bile karıştırılmamalıdır.",
        "causal": [
          "Çift yönlü transferle yeni kalibrasyon tamamlanır",
          "Reset algılandığında yeni epoch açılır ve eski tampon ayrılır",
          "Bekleyen eski sürümlü kararlar iptal olur, tamamlanan kararlar değişmez."
        ],
        "graph": "Epoch çizgisinde sürüm geçişlerini, saat hata profilinde kalan hatayı, karar grafiğinde karantina boşluğunu oku. Hareketli paketler alıcının gördüğü varışları temsil eder.",
        "experiment": [
          "Normal dinamik kalibrasyonu oynat",
          "Reset/karantina senaryosunda kalibrasyon yok durumunu izle",
          "Eski epoch ve damga çakışması deneylerinde paket reddinin nedenini açıkla."
        ],
        "field": "Cihaz yeniden başlatıldığında tarihsel kayıtlar yeni saat bilgisiyle sessizce yeniden yorumlanmamalıdır.",
        "advanced": "Orta nokta ofset hatası (df−dr)/2; epoch ve sürüm kimliği örnek anında sabitlenir. Gerçek NTP/PTP protokolü değildir.",
        "live": [
          "clock",
          "metrics",
          "decision"
        ]
      }
    },
    "sensor-lab-sen14r22": {
      "default": {
        "title": "Dört damga ve çoklu çapa kalibrasyonu",
        "intro": "Zaman transferinde cihaz işlem süresi ağ gecikmesi değildir. Dört damga ile iki yön ve işlem süresi ayrılır; çoklu çapalar uyumlu saat parametrelerini sınırlar.",
        "causal": [
          "PLC gönderir, referans alır ve işlemden sonra yanıtlar",
          "PLC yanıtı alınca dört damga tamamlanır",
          "Çapa şeritlerinin kesişimi ve çoğunluk geçerliyse yeni kalibrasyon etkinleşir."
        ],
        "graph": "Transfer kesitindeki iki ok ağ yolu, dikey cihaz süresi işlem süresidir. Çokgen olası saat hız/ofset kümesini, zaman eğrisi belirsizlik ve eşik sınırını gösterir.",
        "experiment": [
          "Normal ve uzun işlem senaryolarını kıyasla",
          "Aykırı çapa ve kısmi/tam kayıpta çokgeni incele",
          "Süre dolumu veya eski epoch deneyinde yeni kararın neden engellendiğini açıkla."
        ],
        "field": "Çoklu zaman transferi ağ asimetrisi ve paket kayıplarıyla güvenli ölçüm altyapısına yardımcı olur.",
        "advanced": "İdeal saatte RTT=(t4−t1)−(t3−t2). abs(s(xi−x0)+c−yi)≤Bi şeritleri; gerçek hata sınırı varsayılan asimetriye bağlıdır.",
        "live": [
          "clock",
          "metrics",
          "decision"
        ]
      }
    },
    "sensor-lab-sen14r23": {
      "default": {
        "title": "Çoklu referans, ortak hata ve karantina",
        "intro": "Üç bağımsız zaman zincirinden gelen sıcaklıklar güven aralıklarıyla karşılaştırılır. Birbiriyle uyumlu ölçümlerin ortak hatası olabilir; çoğunluk mutlak doğruluğu kanıtlamaz.",
        "causal": [
          "Her referans kendi saat/epoch ve paket geçmişinden karar anında ulaşmış kanıtı seçer",
          "En az iki kaynağın tek en büyük uyumlu aralık kesişimi kullanılır",
          "Tekrarlanan yeni uyuşmazlık kaynak karantinası oluşturur, ortak hata tam olarak korunur."
        ],
        "graph": "A/B/C renkleri bağımsız referans yollarıdır, hareketli noktalar ağdaki paketlerdir. Aralık grafiğinde yeşil kesişim bağımsız, geniş sarı aralık ortak sınırdır. Artık grafiği karar zamanındaki karşılaştırmadır; boşluk ölçüm yok demektir.",
        "experiment": [
          "Normal deneyde üç aralığı ve varış zamanlarını oku",
          "C ofseti ve C kayıp senaryolarını kıyasla: kalite kaybı tek başına arıza tanısı değildir",
          "Ortak ofset ve üçlü uyuşmazlık deneylerinde neden çoğunluk veya birleştirme sonucunun sınırları olduğunu açıkla."
        ],
        "field": "Kritik proses ölçümünde farklı sensörler ortak güç, saat veya montaj nedeniyle aynı hatayı paylaşabilir; bu eğitim sistemi emniyet oylayıcısı değildir.",
        "advanced": "Ii=[Ti−Bi,Ti+Bi], bağımsız kesişim I=∩Ii; ortak B=L·Btime aralığa bütünüyle eklenir. Sabit 3 kaynakta en az 2 uyumlu kaynak gerekir.",
        "live": [
          "clock",
          "metrics",
          "budget",
          "decision",
          "events"
        ]
      }
    }
  },
  "selectors": {
    "sensor-lab": "[data-tab][aria-pressed=\"true\"]",
    "sensor-lab-sen01": "[data-tab][aria-pressed=\"true\"]",
    "sensor-lab-sen03": "[data-s3][aria-pressed=\"true\"]",
    "sensor-lab-sen04": "[data-s4][aria-pressed=\"true\"]",
    "sensor-lab-sen05": "#s5loopTab[aria-pressed=\"true\"],#s5projectTab[aria-pressed=\"true\"],#s5quizTab[aria-pressed=\"true\"]",
    "sensor-lab-sen07": "#kind",
    "sensor-lab-sen07b": "#encTab[aria-pressed=\"true\"],#indTab[aria-pressed=\"true\"]",
    "sensor-lab-sen08b": "#nav [data-tab][aria-pressed=\"true\"]",
    "sensor-lab-sen14": "#tab-conveyor[aria-pressed=\"true\"],#tab-ultra[aria-pressed=\"true\"]",
    "sensor-lab-sen14r2": "[data-tab][aria-pressed=\"true\"]",
    "sensor-lab-sen14r3": "[data-tab][aria-pressed=\"true\"]",
    "sensor-lab-sen14r11": "#rtd[aria-pressed=\"true\"],#tc[aria-pressed=\"true\"]",
    "sensor-lab-sen14r12": "[data-tab][aria-pressed=\"true\"]"
  },
  "rules": {
    "sensor-lab-sen14:tab-conveyor": [
      [
        "PLC darbeyi kaçırdı",
        "Sensör darbesi fiziksel olarak var; PLC tarama anı darbenin dışına düşüyor. Darbeyi uzat veya tarama süresini kısalt."
      ],
      [
        "Sensör tepki veremedi",
        "Ürün geçişi sensörün tepki koşulunu karşılamıyor; önce algılama katı, sonra PLC taraması değerlendirilir."
      ],
      [
        "Darbe yakalandı",
        "PLC örnekleme anı geçerli darbe ile örtüşüyor. Grafik üzerinde örnek işaretini darbeyle eşleştir."
      ]
    ],
    "sensor-lab-sen14r2:inductive": [
      [
        "Anahtarlama bölgesi",
        "Hedef kayıp etkisi yeterli: normalize algılama sinyali ON bölgesine geldi. Osilatör genliği ve normalize algılama sinyali ters yönde değişebilir."
      ],
      [
        "Histerezis bandı",
        "Sinyal iki eşik arasında. Tek başına bu konum bitin önceki durumunu belirlemez."
      ],
      [
        "Çıkış pasif",
        "Hedefin alan üzerindeki etkisi OFF eşiğinin altında; osilatör yeterince sönümlenmiyor."
      ]
    ],
    "sensor-lab-sen14r2:capacitive": [
      [
        "Anahtarlama bölgesi",
        "Dielektrik etkisi hava referansına göre yeterli kapasite değişimi oluşturuyor."
      ],
      [
        "Histerezis bandı",
        "Kapasite değişimi iki eşik arasında; çıkışın geçmişi önemlidir."
      ],
      [
        "Çıkış pasif",
        "Kapasite farkı OFF eşiği altında. Mesafe veya dielektrik sabitini değiştirerek nedeni sınayabilirsin. R2 doluluk kontrolü yalnız görseldir."
      ]
    ],
    "sensor-lab-sen14r2:hysteresis": [
      [
        "Çıkış aktif",
        "ON eşiği daha önce geçildi veya çıkış henüz OFF eşiğine gelmedi. Hedefi ters yönde izleyerek farkı gör."
      ],
      [
        "Çıkış pasif",
        "Çıkış henüz ON eşiğine gelmedi veya OFF eşiği geçildi. Yalnız anlık mesafe önceki durumu anlatmaz."
      ]
    ],
    "sensor-lab-sen14r2:analog": [
      [
        "Açık devre",
        "PLC okuma yolu açık. Fiziksel sensör modeli çalışsa bile PLC değeri geçersizdir."
      ],
      [
        "Doyumda",
        "İstenen akım temsil edilen aralığı aştığı için çıkış sınırlanıyor; kalibrasyon kayıp bilgiyi geri getirmez."
      ],
      [
        "Bağlı ve ölçüyor",
        "Sensör tepkisi hedefe zaman sabitiyle yaklaşır; PLC geçerli çevrimi okuyor."
      ]
    ],
    "sensor-lab-sen14r3:h": [
      [
        "DI = 1",
        "Çıkış aktif; eşik geçmişi ve hareket yönü birlikte belirleyicidir."
      ],
      [
        "DI = 0",
        "Çıkış pasif; bit durumunun değiştiği mesafeyi yaklaşma ve uzaklaşmada ayrı kaydet."
      ]
    ],
    "sensor-lab-sen14r3:c": [
      [
        "Algılama eşiği aşıldı",
        "Ürün ve montaj nedeniyle normalize kapasite sinyali eşik koşulunu sağlıyor."
      ],
      [
        "Algılama eşiği altında",
        "Alan etkisi yetersiz; sıvı türü, seviye ve boşluğu ayrı değiştir."
      ]
    ],
    "sensor-lab-sen14r3:a": [
      [
        "Açık devre",
        "Fiziksel seviye devam ediyor ama PLC ölçümü geçersiz."
      ],
      [
        "Ölçüm bağlı",
        "Ham sinyal ile filtreli sinyalin farkını aynı zaman işaretinde oku: gürültü bastırma gecikme pahasına gerçekleşir."
      ]
    ],
    "sensor-lab-sen14r4:default": [
      [
        "AÇIK ÇEVRİM",
        "Seri yol kapanmadığı için transmitter akımını sürdüremez."
      ],
      [
        "YETERSİZ GERİLİM",
        "Kaynak geriliminden yük/kablo düşümleri çıktıktan sonra transmitter asgari gerilimi kalmıyor."
      ],
      [
        "GEÇERLİ ÖLÇÜM",
        "Elektriksel çevrim uygun, ancak zero/span ve dinamik gecikme hâlâ ölçüm hatası yaratabilir."
      ]
    ],
    "sensor-lab-sen14r6:default": [
      [
        "Kısa devre",
        "Normal giriş yolu bozulduğundan ölçüm geçersiz. Kısa devre, sıradan OFF ile aynı değildir."
      ],
      [
        "Kablo kopuk",
        "Akım yolu açık olduğundan optokuplör enerjilenemez; PLC filtresinin önceki durumunu grafikte izle."
      ],
      [
        "Yüksek kablo direnci",
        "Seri gerilim düşümü artıyor, optik akım eşiğine ulaşmak zorlaşabilir."
      ],
      [
        "Model geçerli",
        "Fiziksel darbe ile örneklenen PLC bitini karşılaştır; geçerli bağlantı darbenin her zaman yakalanmasını garanti etmez."
      ]
    ],
    "sensor-lab-sen14r7:default": [
      [
        "Temas açık",
        "En az bir kanalda akım yolu kesiliyor; filtre ve PLC görüntüsü anında aynı duruma dönmeyebilir."
      ],
      [
        "Dirençli temas",
        "Seri temas direnci akımı düşürüyor. Optik eşik ve kararlı süre filtresini karşılaştır."
      ],
      [
        "İki kanal izleniyor",
        "İki yol ayrı çözülüyor; NO/NC mantığını çıkış polaritesiyle karıştırma."
      ]
    ],
    "sensor-lab-sen14r10:default": [
      [
        "Referans kopuk",
        "Diferansiyel girişin ölçüm bağlamı geçersiz, ADC kodu güvenilir kabul edilmez."
      ],
      [
        "Giriş sınırı aşıldı",
        "Ortak-mod veya giriş koşulu uygun değil. Küçük diferansiyel sinyal tek başına yeterli değildir."
      ],
      [
        "ADC aralık dışı",
        "Dönüştürücünün temsil aralığı aşıldı."
      ],
      [
        "Geçerli ADC",
        "ADC geçerli kod üretiyor; CMRR, bias ve filtre hataları yine olabilir."
      ]
    ],
    "sensor-lab-sen14r13:default": [
      [
        "En az bir ölçüm geçersiz",
        "Elektriksel kopukluk/uyartım yokluğu sıcaklık çözümünü ortadan kaldırmaz; yalnız okuma geçersizdir."
      ],
      [
        "İki ölçüm kanalı aktif",
        "Her iki eleman farklı ısıl kapasite ve temasla ısınır. Proses eğrisine farklı hızlarda yaklaşmaları normaldir."
      ]
    ],
    "sensor-lab-sen14r14:default": [
      [
        "Cep aktif",
        "Akışkandan gelen ısı önce termowell üzerinden kılıfa geçiyor; ek ısıl yol nedeniyle gecikme beklenir."
      ],
      [
        "Çıplak sensör",
        "Koruyucu cep aralığı yok; ısı kılıfa daha doğrudan ulaşır. Eksenel kaçak hâlâ vardır."
      ],
      [
        "Ölçüm geçersiz",
        "Isıl model sürer fakat elektriksel okuma kullanılamaz."
      ]
    ],
    "sensor-lab-sen14r15:default": [
      [
        "Kuru ölçüm merkezi",
        "Seçili elemanın merkezi sıvı dışındadır. Elektriksel sıcaklık okunsa bile yerel sıvı referansı ve tepki hatası tanımsız."
      ],
      [
        "Islak ölçüm merkezi",
        "Yerel sıvı referansı tanımlı. Ölçümün bu referansa farkı ısıl tepkiyi, sıvı ortalamasına farkı yerleşimi de içerir."
      ],
      [
        "Ölçüm geçersiz",
        "Sıcaklık alanı çözülmeye devam eder; elektriksel ölçüm geçersizdir."
      ]
    ],
    "sensor-lab-sen14r17:default": [
      [
        "Tüm tank tahmini engellendi",
        "Kayıp/kuruluk/kalite nedeniyle bir bölge temsil edilmiyor veya yeterli nokta yok; kalan bölgelerin tahmini tüm tankın değeri değildir."
      ],
      [
        "Tüm ölçülmüş hacim kapsandı",
        "Hacim kapsamı yeterli; ısıl gecikme, yerleşim veya gizli ofset hâlâ hata oluşturabilir."
      ]
    ],
    "sensor-lab-sen14r18:default": [
      [
        "operatör dışladı",
        "Kanal dışlama kararı operatör tarafından verildi. Alarm temizlense bile kanal otomatik geri kabul edilmez."
      ],
      [
        "alarm otomatik dışlama değildir",
        "Artık ve zaman koşulu alarm üretebilir, fakat kapsamı değiştirmek için ayrı operatör kararı gerekir."
      ]
    ],
    "sensor-lab-sen14r19:default": [
      [
        "Henüz tamamlanan",
        "Karar son zamanı gelmedi, uçuş halindeki paket geçmiş kanıt sayılamaz."
      ],
      [
        "Karşılaştırma yok",
        "Pencere, varış veya eğim kapısı nedeniyle karşılaştırma yok; sıfır hata anlamına gelmez."
      ],
      [
        "Eşik içinde",
        "Karar anında geçerli eşleştirilmiş referans ile PLC örneği kıyaslandı; seçili belirsizlik varsayımlarını kontrol et."
      ],
      [
        "İncele",
        "Artık eşiğinin aşıldığı karar arızayı kesinleştirmez; zaman ve kalibrasyon koşullarını ayır."
      ]
    ],
    "sensor-lab-sen14r20:default": [
      [
        "Henüz karar yok",
        "Paketlerin varışı veya karar bekleme süresi tamamlanmadı."
      ],
      [
        "Karşılaştırma yok",
        "Geçerli eşleme olmadığından artık hesaplanamaz."
      ],
      [
        "Belirsiz",
        "Artık güven marjı eşikle kesişiyor; küçük artık tek başına kabul için yeterli değil."
      ],
      [
        "Eşik içinde",
        "Hesaplanan güven marjı seçili eşik içinde. Varsayılan hata sınırı ve sıcaklık eğimi geçerliliğini ayrıca kontrol et."
      ]
    ],
    "sensor-lab-sen14r22:default": [
      [
        "Henüz tamamlanmış karar yok",
        "Kalibrasyon veya karar süresi tamamlanmadı."
      ],
      [
        "Kalibrasyon yok",
        "Geçerli saat parametreleri yok; karşılaştırma engellenir."
      ],
      [
        "Sürüm değişti",
        "PLC örneğinin zaman bağlamı karar anında değişti. Eski karar veya örnek yeni kalibrasyonla sessizce düzeltilmez."
      ],
      [
        "Belirsiz",
        "Sınır marjı seçilen eşiğin kesin tarafında değil."
      ]
    ],
    "sensor-lab-sen14r23:default": [
      [
        "Henüz tamamlanan karar yok",
        "Sonuç üretilmedi; ağdaki hareketli paketler henüz karar kanıtı değildir."
      ],
      [
        "Birleştirme engellendi",
        "Yeterli tek uyumlu küme yok. Kaynak aralıklarına ve kalite tablosuna bak; ölçüm yok demek sıcaklık sıfır değildir."
      ],
      [
        "Kesişim yarı genişliği",
        "En az iki kaynağın kesişimi elde edildi. Bağımsız kesişim genişliği daralabilir ama ortak zaman sınırı tam eklenir."
      ]
    ],
    "sensor-lab-sen08b:alias": [
      [
        "ALIAS",
        "Örnekler gerçek dalganın hızlı dönüşlerini ayırt etmiyor; düşük görünen frekans yanıltıcı olabilir."
      ],
      [
        "Nyquist koşulu sağlanıyor",
        "Seçili ideal sinüs yeterli hızla örnekleniyor; gerçek bant sınırlama ve filtre koşulu ayrıca önemlidir."
      ]
    ],
    "sensor-lab-sen08b:hsc": [
      [
        "SINIR AŞILDI",
        "Kanal frekansı sınırı aştı; ideal kenar sayımı gerçek girişte güvenilir olmayabilir."
      ],
      [
        "Frekans sınırı içinde",
        "Seçili model kanal frekansı sınırında. Kablo, giriş filtresi ve modül gerçek uygulamada ayrıca kontrol edilir."
      ]
    ],
    "sensor-lab:wiring": [
      [
        "VAR / ON",
        "Hedef algılandı ve çıkış komutu ON. PLC bitini doğrulamak için akım yolu ve COM da doğru olmalıdır."
      ],
      [
        "YOK / ON",
        "Hedef algılanmıyor ama seçilen ters mantık çıkışı ON tutuyor. NO/NC mantığını algılama ile karıştırma."
      ],
      [
        "VAR / OFF",
        "Hedef algılanmış olsa da seçilen ters mantık çıkışı OFF yapıyor; bağlantı durumu ayrıca değerlendirilir."
      ],
      [
        "YOK / OFF",
        "Hedef algılama bölgesinde değil ve çıkış komutu OFF; iki telli modelde kaçak akım yine olabilir."
      ]
    ],
    "sensor-lab:analog": [
      [
        "Besleme kısa devresi",
        "Besleme yolu hatalı olduğundan normal ölçüm durduruldu; bu sonuç sıfır proses değeri değildir."
      ],
      [
        "Eksik/yanlış/fazladan",
        "Sinyal veya dönüş yolu doğrulanmıyor. Kablo bağlantısını düzeltmeden ölçekleme yapma."
      ],
      [
        "Doğru örnek bağlantı",
        "Analog yol geçerli. Seviye değişince elektriksel büyüklük modelde ölçeklenir; multimetre modu ve yeri doğru olmalı."
      ]
    ],
    "sensor-lab-sen01:digital": [
      [
        "Bağlantı eksik veya uyumsuz",
        "PNP/NPN ve COM eşleşmiyor ya da bağlantı eksik; algılama tek başına PLC bitini oluşturmaz."
      ],
      [
        "PLC girişi 1",
        "Giriş akım yolu kapanmış ve bit 1; hedef algılama ile NO/NC seçimini ayrı oku."
      ],
      [
        "PLC girişi 0",
        "Doğru bağlantıda bit 0; hedef ve NO/NC seçimine göre normal pasif durum olabilir."
      ]
    ],
    "sensor-lab-sen01:voltage": [
      [
        "Geçerli ölçüm garantisi yok",
        "Besleme, sinyal veya referans doğrulanmıyor. Proses seviyesi sıfır olmasa bile AI geçersiz."
      ],
      [
        "Geçerli ölçüm ·",
        "Doğru besleme ve dönüş ile seviye 0–10 V aralığına doğrusal dönüştürülüyor."
      ]
    ],
    "sensor-lab-sen03:do": [
      [
        "UYUMSUZ",
        "Seçilen çıkış katı ile besleme tipi bu deneyde uyumsuz; komut yükü geçerli şekilde süremez."
      ]
    ],
    "sensor-lab-sen07b:encTab": [
      [
        "A/B ters bağlı",
        "Faz sırası ters okunduğu için hesaplanan dönüş yönü gerçek mil yönünün tersine çıkabilir."
      ],
      [
        "Bağlantı eksik",
        "Ölçüm için gerekli sinyal veya referans yolu yok; sayaç sonucu bilinmiyor."
      ],
      [
        "A/B geçerli",
        "A/B yön ve kenar bilgisi kullanılabilir; Z referans işareti ayrı işlevdir."
      ]
    ],
    "sensor-lab-sen09a:default": [
      [
        "Ölçülen: geçersiz",
        "Sensör yolu geçersiz; gerçek tank seviyesi var olmaya devam eder. Pompa kararını ölçüm kalitesiyle birlikte incele."
      ],
      [
        "Pompa: ON",
        "Pompa açık; gerçek seviye giriş ve çıkış debisi farkına göre değişir."
      ],
      [
        "Pompa: OFF",
        "Pompa kapalı; çıkış debisi varsa tank seviyesi yine değişebilir."
      ]
    ],
    "sensor-lab-sen09b:default": [
      [
        "AI GEÇERSİZ",
        "Kontrol geri beslemesi geçersiz. Gerçek seviye ile PLC okumasını ayrı değerlendirmelisin."
      ],
      [
        "Normal",
        "PLC, analog komut ve ölçüm yoluyla prosesi kontrol ediyor; seviye birikimle değişir, komutla anında eşitlenmez."
      ]
    ],
    "sensor-lab-sen09c:default": [
      [
        "Aktif arıza",
        "En az bir bağımsız kanal arızalı. Hangi sinyalin değiştiğini terminal ve trend üzerinden ölç."
      ],
      [
        "Reset bekleniyor",
        "Alarm koşulu ile yeniden çalışma izni aynı şey değildir; arızayı giderip reset koşulunu incele."
      ],
      [
        "Kontrol hazır",
        "Ölçüm ve kontrol yolu hazır; fiziksel seviye ve diğer proses değişkenleri ayrı zaman tepkilerine sahip."
      ]
    ],
    "sensor-lab-sen11:default": [
      [
        "Ölçüm kilidi aktif",
        "Ölçüm/kalibrasyon koşulu normal kontrolü kısıtlıyor; fiziksel prosesin değişimi sürer."
      ],
      [
        "ALARM",
        "Proses veya ölçüm kalite alarmı oluştu. Hangi fiziksel büyüklüğün ve elektriksel yolun etkili olduğunu ayır."
      ],
      [
        "Normal çalışma",
        "Proses ve LT ölçüm döngüsü birlikte çalışıyor. LT, PT, FT ve AO farklı işlevler taşır."
      ]
    ],
    "sensor-lab-sen11b:default": [
      [
        "AI dönüş / besleme / sinyal doğrulanmadı",
        "Native çözümün doğrulama koşulu sağlanmadığı için RUN kilitli."
      ],
      [
        "Henüz çözüm yok",
        "Henüz native çözüm yürütülmedi; şema tek başına ölçüm değildir."
      ],
      [
        "Native çözüm tamamlandı",
        "Native model sonucu üretildi; işaretli değer ile büyüklüğü ayrı oku."
      ]
    ],
    "sensor-lab-sen14r8:default": [
      [
        "Birden fazla aktif besleme",
        "İki kaynak aynı çevrime enerji vermeye çalışıyor; bu model geçerli ölçüm üretmiyor."
      ],
      [
        "kaynak yok",
        "Pasif uçların akım çevrimi için enerji sağlayan eleman gerekir."
      ],
      [
        "Açık bağlantı",
        "Çevrim veya sinyal yolu kopuk; geçerli ADC yok."
      ],
      [
        "Akım uyum gerilimi yetersiz",
        "Yük ve kablo gerilim düşümü sonrası AO çalışma gerilimi yetersiz kalıyor."
      ],
      [
        "Geçerli çalışma",
        "Elektriksel bağlantı çalışıyor; sonlu empedans yüklenmesi ve kalibrasyon sapması hâlâ incelenmeli."
      ]
    ],
    "sensor-lab-sen14r9:default": [
      [
        "Ortak-mod sınırı aşıldı",
        "İki girişin ortalama potansiyeli giriş katının sınırı dışında. Diferansiyel fark küçük olsa bile geçerli ölçüm yok."
      ],
      [
        "bariyer sınırı aşıldı",
        "İzole modelde dahi bariyerin temsili ortak-mod sınırı geçilmiş."
      ],
      [
        "Referans dönüşü kopuk",
        "Ölçüm referansı yok; ADC kodu geçersiz."
      ],
      [
        "Nyquist üstü",
        "Analog sinyal örneklemeden daha hızlı değişiyor; alias oluşuyor, önce filtre ve fs değerini incele."
      ],
      [
        "Geçerli giriş",
        "Giriş elektriksel olarak uygun; örnekleme ve filtre sinyali ayrıca değiştirebilir."
      ]
    ],
    "sensor-lab-sen14r21:default": [
      [
        "Kalibrasyon: Bekleniyor",
        "Gözlenen epoch için geçerli kalibrasyon sürümü bekleniyor. Yeni bağlamda eski paketler kullanılmaz."
      ],
      [
        "Sürüm değişti",
        "Örnek ve karar arasında kalibrasyon değiştiği için karşılaştırma iptal edilir."
      ],
      [
        "Kalibrasyon yok",
        "Yeni epoch için saat düzeltmesi yok, geçerli karşılaştırma yapılamaz."
      ],
      [
        "Eşleşme yok",
        "Karar anında uygun zaman penceresi ve paket koşulu sağlanmadı."
      ]
    ],
    "sensor-lab-sen07:0": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:1": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:2": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:3": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:4": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:5": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:6": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:7": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:8": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ],
    "sensor-lab-sen07:9": [
      [
        "Geçersiz ölçüm",
        "Sinyal, referans veya arıza koşulu nedeniyle alıcı ölçümü geçersiz. Fiziksel giriş kaydırıcısı hâlâ fiziksel büyüklüğü temsil eder."
      ]
    ]
  },
  "visuals": {
    "sensor-lab-sen14r23": {
      "scene": "A/B/C turkuaz, mor ve altın renkli bağımsız referans yollarıdır. Hareketli noktalar ölçümden sonra yolda olan ve henüz ulaşmamış paketlerdir. Kartlar son kararın değerini gösterir.",
      "interval": "Yatay eksen °C: renkli çubuk her referansın bağımsız aralığı, beyaz nokta tahmin. Yeşil kesişim yalnız uyumlu kaynakları, daha geniş altın çubuk ortak hata eklenmiş aralığı gösterir.",
      "trend": "Yatay zaman (s), düşey artık (°C). Dikey çizgi güven marjı, nokta artık, alt işaret geçerli karşılaştırma yok. Eşik çizgileri karar sınırıdır."
    },
    "sensor-lab-sen14r22": {
      "scene": "İleri ve geri transfer okları t1–t2 ve t3–t4 arasında ağda hareketi; cihaz içindeki süre t2–t3 işlem beklemesini gösterir.",
      "poly": "Her çapa bir şerit kısıtıdır; kesişen çokgen saat hız/ofset olasılıklarını kapsar. Dar çokgen daha küçük parametre aralığı verir; boş veya kararsız küme yeni kalibrasyon oluşturmaz.",
      "trend": "Kalibrasyon sürümü ve zaman sınırı zamana göre okunur. Sınır aşımı yeni kalibrasyon gelene kadar ölçüm geçerliliğini engeller.",
      "residual": "Artık ve güven aralığı seçili eşikle kıyaslanır; boş nokta geçersiz karar, sıfır artık değildir."
    },
    "sensor-lab-sen14r21": {
      "scene": "Çift yönlü paketler alıcı zamanında ulaşır; yönlerin farklı süreleri orta nokta varsayımını etkiler.",
      "epochs": "Epoch/sürüm çizgisi zaman bağlamını gösterir. Reset algılaması ile yeni kalibrasyon arasındaki bölüm karantinadır.",
      "clockplot": "Ham/düzeltilmiş damga ile hata sınırı farklıdır; küçük kalıntı tek başına küçük sınır anlamına gelmez.",
      "trend": "Karar güveni zamanla değişir, bağlam değişikliği veya kalibrasyon yokluğunda geçerli karşılaştırma üretilmez."
    },
    "sensor-lab-sen14r20": {
      "scene": "Referans ve PLC saati farklıdır; ham damga ofset ve hız hatasıyla oluşur, kalibrasyon düzeltir.",
      "clockplot": "Ham/düzeltilmiş hata ve sınır saniye cinsindendir; doğrusal sürüklenme zamanla birikir.",
      "water": "Watermark alıcıya ulaşmış düzeltilmiş damgalarla ilerler. Geç paket atılır veya yalnız sonraki karar için saklanır.",
      "trend": "Artık °C, güven aralığı seçili zaman hata bütçesinden etkilenir."
    },
    "sensor-lab-sen14r19": {
      "scene": "Hareketli paketler ölçümden alıcıya ulaşma süresini gösterir.",
      "timeline": "Zaman penceresi hedef örneğinin çevresidir; son karar zamanına kadar ulaşmayan paket kullanılamaz.",
      "trend": "Artık ve eşleme belirsizliği °C cinsinden; eksik eşleşmede boşluk vardır."
    },
    "sensor-lab-sen14r18": {
      "scene": "PT100, transmitter, ADC, PLC ve bağımsız referans ayrı ölçüm yollarıdır.",
      "trend": "Ham ve eşleştirilmiş artık aynı zaman ekseninde görülür. Alarm süre ve eşik şartlarını birlikte kullanır."
    },
    "sensor-lab-sen14r17": {
      "scene": "Tank kesitinde sıcaklık renkleri, P1–P3 prob noktaları ve bağımsız çevrimler ayrı temsil edilir. Sıvı dışında kalan prob elektriksel olarak çalışabilir.",
      "trend": "Sıcaklık eğrileri ve hacim kapsamını kıyasla. Kapsam düştüğünde tüm tank eğrisi geçersiz olabilir."
    },
    "sensor-lab-sen14r16": {
      "scene": "PT segmentleri seri direnç katkısını, üç bağımsız nokta ayrı ölçüm yollarını temsil eder.",
      "profile": "Konum ekseninde proses alanı, kılıf ve eleman sıcaklığı farklıdır. Tabaka sıçraması metalde aynı keskinlikte görünmez.",
      "trend": "Zamana göre seri Pt ve nokta ortalaması farklı dinamikler gösterir.",
      "errors": "Tepki, yerleşim ve toplam hata ayrı okunur."
    },
    "sensor-lab-sen14r15": {
      "scene": "Hareketli sıvı yüzeyi hücreyi tamamen veya kısmen ıslatır. Seçili hücre merkezi kuruysa sıvı referansı yok.",
      "spatial": "Konum eksenindeki profil aynı anın yerel akışkan ve metal sıcaklıklarını karşılaştırır.",
      "plot": "Zaman ekseninde sensörün gecikmesini yerel ve hacim referanslarından ayır.",
      "errorPlot": "Yerel tepki hatası ile yerleşim farkını toplama; yalnız geçerli yerel referansta tanımlıdır."
    },
    "sensor-lab-sen14r14": {
      "scene": "Sıcaklık renkleri ısıl durum; oklar sıcaklık farkı nedeniyle oluşan enerji geçişidir. Cep kapalı/açık senaryoları farklı ısıl yol kullanır.",
      "spatial": "12 eksenel hücre aynı anda farklı sıcaklıkta olabilir; uç ve başlık arasındaki fark ısı kaçağına işaret eder.",
      "plot": "Dağıtılmış ve R13 toplu model aynı fiziksel ayrıntıya sahip değildir.",
      "errorPlot": "Proses ile okuma farkı geçici hata; 80 s sonunda sıfır olmaması kararlı hal garantisi olmadığı içindir."
    },
    "sensor-lab-sen14r13": {
      "scene": "Kılıf, eleman ve başlık aynı sıcaklık olmak zorunda değildir; ısı sıcak düğümden soğuğa geçer.",
      "network": "Her düğüm ısıl kapasite, bağlantı ısıl iletkenliktir. Okların yönü farkın işaretinden gelir.",
      "plot": "Proses adımı ve Pt/TC okuma eğrilerini karşılaştır; küçük ısıl kapasite daha hızlı tepkiye yardım eder.",
      "errorPlot": "Okuma−proses işareti ısıtma ve soğumada değişebilir."
    },
    "sensor-lab-sen14r10": {
      "scene": "Ortak-mod ve bias etkileri diferansiyel sinyale eklenir; referans yoksa geçerli okuma yok.",
      "scope": "Gerçek sinyal, filtre ve ADC örnekleri aynı zaman ekseninde; genlik ve faz farkını gözle.",
      "bode": "Frekans arttıkça RC zayıflatması ve faz gecikmesi artar; daha fazla tamponlu kat bu etkiyi büyütür."
    },
    "sensor-lab-sen14r9": {
      "scene": "Diferansiyel giriş, RC, ADC ve CPU sırasıyla analog sinyali işler.",
      "plot": "Sürekli sinyal, filtre ve örnek noktalarını ayır; düşük görünen frekans alias olabilir."
    },
    "sensor-lab-sen14r8": {
      "scene": "AO, kaynak direnci, AI ve voltmetre yükleri ölçümü belirler; voltmetre sonsuz empedanslı değildir.",
      "chart": "İstenen değer, yük altındaki gerçek okuma ve kalibrasyon sonrası değer farklı eğrilerdir."
    },
    "sensor-lab-sen14r7": {
      "scene": "İki bağımsız akım yolu ve optokuplörler aynı hedefe farklı temas koşuluyla tepki verir.",
      "plot": "Zaman diyagramında temas, optik, DI, filtre ve PLC sırasını karşılaştır."
    },
    "sensor-lab-sen14r6": {
      "scene": "Sensör çıkışından optokuplöre akım akar; kopukluk veya seri direnç optik tepkiyi değiştirir.",
      "scope": "Darbe, optik eşik, DI ve tarama işaretleri aynı zamanda okunur; kısa darbe sonraki katta kaybolabilir."
    },
    "sensor-lab-sen14r5": {
      "scene": "PNP/NPN ve NO/NC ayrı kavramlardır. İki DI yolu kendi COM bağlantısıyla kapanır.",
      "plot": "PLC çalışma noktası akım/gerilim koşuluna göre değerlendirilir; kaçak akım OFF eşiğini etkileyebilir."
    },
    "sensor-lab-sen14r4": {
      "scene": "Hareketli çizgiler seri çevrimi temsil eder; gerilim payları kaynağın sınırından karşılanır.",
      "plot": "Proses ve PLC okuması aynı zaman ekseninde; filtre gecikmesini karşılaştır.",
      "calplot": "Zero ve span değiştikçe kalibrasyon doğrusunun kesişimi ve eğimi farklı değişir."
    }
  },
  "anchors": {
    "sensor-lab": {
      "io": [
        "tank-svg",
        "drive-svg"
      ],
      "wiring": [
        "sensor-svg",
        "digital-svg"
      ],
      "analog": [
        "analog-svg"
      ],
      "convert": [
        "adc-svg"
      ]
    },
    "sensor-lab-sen01": {
      "digital": [
        "d-sensor",
        "d-wiring"
      ],
      "loop": [
        "l-diagram"
      ]
    },
    "sensor-lab-sen03": {
      "di": [
        "di-svg"
      ],
      "do": [
        "do-svg"
      ],
      "connector": [
        "conn-svg"
      ],
      "namur": [
        "nam-svg"
      ],
      "probe": [
        "probe-svg"
      ],
      "project": [
        "proj-svg"
      ]
    },
    "sensor-lab-sen04": {
      "loop": [
        "loop-svg"
      ],
      "voltage": [
        "voltage-svg"
      ],
      "rtd": [
        "rtd-svg"
      ],
      "tc": [
        "tc-svg"
      ],
      "cal": [
        "cal-svg"
      ]
    },
    "sensor-lab-sen05": {
      "s5loopTab": [
        "s5board",
        "s5budget"
      ]
    },
    "sensor-lab-sen06": {
      "default": [
        "circuit",
        "trend"
      ]
    },
    "sensor-lab-sen07": {
      "0": [
        "physics",
        "curve"
      ],
      "1": [
        "physics",
        "curve"
      ],
      "2": [
        "physics",
        "curve"
      ],
      "3": [
        "physics",
        "curve"
      ],
      "4": [
        "physics",
        "curve"
      ],
      "5": [
        "physics",
        "curve"
      ],
      "6": [
        "physics",
        "curve"
      ],
      "7": [
        "physics",
        "curve"
      ],
      "8": [
        "physics",
        "curve"
      ],
      "9": [
        "physics",
        "curve"
      ]
    },
    "sensor-lab-sen08b": {
      "alias": [
        "plot"
      ],
      "do": [
        "circuit"
      ]
    },
    "sensor-lab-sen09c": {
      "default": [
        "trend"
      ]
    },
    "sensor-lab-sen10": {
      "default": [
        "diagram"
      ]
    },
    "sensor-lab-sen11": {
      "default": [
        "trend"
      ]
    },
    "sensor-lab-sen14": {
      "tab-conveyor": [
        "scene",
        "plot"
      ],
      "tab-ultra": [
        "scene",
        "plot"
      ]
    },
    "sensor-lab-sen14r2": {
      "inductive": [
        "scene",
        "plot"
      ],
      "capacitive": [
        "scene",
        "plot"
      ],
      "hysteresis": [
        "scene",
        "plot"
      ],
      "analog": [
        "scene",
        "plot"
      ]
    },
    "sensor-lab-sen14r3": {
      "h": [
        "scene",
        "graph"
      ],
      "c": [
        "scene",
        "graph"
      ],
      "a": [
        "scene",
        "graph"
      ]
    },
    "sensor-lab-sen14r11": {
      "rtd": [
        "scene",
        "plot"
      ],
      "tc": [
        "scene",
        "plot"
      ]
    },
    "sensor-lab-sen14r12": {
      "rtd": [
        "scene",
        "plot",
        "errorPlot"
      ],
      "tc": [
        "scene",
        "plot",
        "errorPlot"
      ]
    }
  },
  "topicVisuals": {
    "sensor-lab:io": {
      "tank-svg": "Seviye şalterinin eşik durumu ile AI seviyesini eşzamanlı oku; tank yüksekliğinden yalnız bit ile gerçek yüzdeyi ayırt et.",
      "drive-svg": "RUN komutu ve analog hız referansı ayrı bağlantılardır; referans hattı, çalışma izni yerine geçmez."
    },
    "sensor-lab:wiring": {
      "sensor-svg": "Hedef hareketi fiziksel algılamayı, çıkış durumu NO/NC mantığını temsil eder.",
      "digital-svg": "PNP/NPN akım yönü ve ortak uç bağlantısı PLC giriş bitini belirler."
    },
    "sensor-lab-sen01:digital": {
      "d-sensor": "Hedef sensör algılama yüzeyine yaklaşır; gösterge hedef ve çıkış durumunu birlikte temsil eder.",
      "d-wiring": "Besleme, çıkış ve COM yolunu izleyerek PLC girişinin nasıl kapandığını gör."
    }
  }
};if(typeof module!=="undefined")module.exports=data;else root.SEN24EduContent=data;})(globalThis);
