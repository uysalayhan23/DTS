/* R26: source-specific electrical teaching, not device certification. */
(function(root){const data={
  "sensor-lab": {
    "wiring": {
      "title": "Dijital bağlantı: beslemeden dönüşe",
      "teach": "PNP çıkışı pozitif raya, NPN çıkışı negatif raya anahtarlanan bir yol oluşturur. NO algılanınca iletir, NC algılanmayınca iletir; çıkış polaritesi ve kontak mantığı ayrı seçimlerdir. İki telli DC sensör besleme akımını da seri yükten alır; AC örneğinde RMS değer ve alternatif yön söz konusudur.",
      "terminals": {
        "P / M": "DC kaynak +24 V ve dönüş; M her zaman koruma toprağı değildir.",
        "BN / BU": "Üç/dört telli DC besleme: kahverengi +, mavi 0 V.",
        "BK / WH": "Ana çıkış ve bu örnekte tamamlayıcı çıkış; WH işlevi her üründe aynı değildir.",
        "DI / DI2 / COM": "Sinyal girişleri ve akımın dönüş veya kaynak ortak ucu; PNP için COM=0 V, NPN için COM=+24 V.",
        "A / B / X / C": "İki telli seri sensör uçları, yük girişi ve dönüş; AC örneğinde L/N yönü sabit DC değildir."
      },
      "visual": "Kahverengi besleme, mavi dönüş, koyu sinyal ve açık ikinci çıkış kablo kimliğidir; hareketli iz geçerli model yolunu, giriş lambası DI kararını gösterir. Kablo renginden tek başına akım aktığı çıkarılmaz.",
      "controls": {
        "kind": "Tel sayısını veya AC/DC seçimini değiştirir; eski bağlantılar sıfırlanır.",
        "pol": "Üç/dört telli anahtarın yönü; doğru COM yeniden kurulmalı.",
        "contact": "Hedef bilgisi ile iletim arasındaki terslemeyi seçer.",
        "distance": "Hedef mesafesi algı eşiğini ve histerezisi etkiler.",
        "leak": "İki telli kesimde yükten geçen küçük akımı artırır; yalancı ON olabilir.",
        "drop": "İletimde sensörün harcadığı gerilimi artırır; yüke kalan gerilim azalır.",
        "load": "Seri yük direnci akım ve gerilim bölüşümünü etkiler.",
        "d-auto": "Seçili topoloji için örnek kablo çiftlerini kurar.",
        "d-clear": "Tüm yolları kaldırır; geçerli giriş beklenmez."
      },
      "outputs": {
        "d-state": "Algı / çıkış",
        "d-bits": "PLC girişleri",
        "d-voltage": "Yük gerilimi",
        "d-current": "Yük akımı",
        "d-status": "Bağlantı teşhisi"
      },
      "experiment": "3 telli PNP ve NO seç; hazır bağlantı kur, yakın hedefle başlangıcı kaydet. NPN seç ve önce kabloları değiştirmeden oku, sonra hazır bağlantıyı yeniden kur. İki tellide kaçak ve düşümü ayrı ayrı değiştir.",
      "question": "NPN çıkışı seçildiğinde PNP ortak ucu aynen kalabilir mi?",
      "answer": "Hayır. NPN yük akımını negatif raya çeker; bu devrede COM pozitif raya taşınmalıdır. Geçersiz ölçüm sıfır bit olarak yorumlanmaz.",
      "why": "wiring"
    },
    "analog": {
      "title": "Analog bağlantıda referans ve çevrim",
      "teach": "İki telli pasif transmitter akımı besleme çevriminde düzenler. Üç telli gerilim çıkışında AI− ortak referanstır; dört telli yalıtılmış akım çıkışında besleme ve sinyal dönüşü ayrı kalır.",
      "terminals": {
        "TX+ / TX−": "Besleme uçları; iki tellide sinyal de aynı çevrimdedir.",
        "OUT / RET": "Aktif çıkış ve dönüşü; yalıtılmış dönüşü otomatik M ile birleştirme.",
        "AI / REF": "Ölçümün iki ucu; gerilim farkı veya seri akım okunur."
      },
      "visual": "Döngüde hareketli iz yalnız kapalı model yolunu gösterir. DMM sonucu bağlantı ve kademe uygun olduğunda geçerlidir.",
      "controls": {
        "a-kind": "Aktif/pasif ve gerilim/akım topolojisini değiştirir.",
        "a-level": "Fiziksel seviye komutunu değiştirir.",
        "a-auto": "Doğru kabloları kurar.",
        "a-clear": "Ölçüm yolunu açar.",
        "meter-mode": "Gerilim veya akım kademesini seçer.",
        "meter-place": "Paralel veya seri ölçüm yerleşimini seçer."
      },
      "outputs": {
        "a-read": "AI ölçümü",
        "a-scaled": "Ölçek",
        "a-status": "Bağlantı",
        "meter-read": "DMM",
        "meter-note": "Ölçüm uyarısı"
      },
      "experiment": "İki telli bağlantıyı kur, seviye %0 iken kaydet. Kabloları sil; 4 mA canlı sıfır ile geçersiz ölçümü karşılaştır.",
      "question": "0% seviye ile açık akım döngüsü aynı mıdır?",
      "answer": "Hayır. Geçerli 4–20 mA döngüsünde %0 = 4 mA; kopukluk ölçümün geçersizliğine işaret eder.",
      "why": "status"
    }
  },
  "sensor-lab-sen01": {
    "digital": {
      "title": "Üç telli yaklaşım sensörü: algı, anahtar, giriş",
      "teach": "Metal hedef algılanması iç karar devresini değiştirir; NO/NC bu kararın çıkışa nasıl yansıdığını belirler. PLC bitinin oluşması için çıkış ile doğru COM arasında kapalı elektrik yolu gerekir.",
      "terminals": {
        "BN": "Besleme +24 V.",
        "BU": "Besleme 0 V; algılama elektroniğinin dönüşü.",
        "BK": "Anahtarlanan Q çıkışı.",
        "PLC I / COM": "Giriş ve ortak uç; PNP’de M, NPN’de P."
      },
      "visual": "Yeşil sensör LED’i çıkış iletimini, alan opaklığı algıyı gösterir; PLC biti bağımsız kontrol edilmelidir.",
      "controls": {
        "d-distance": "Hedef uzaklaşırsa algı eşiği aşılabilir.",
        "d-type": "PNP/NPN akım yolunun yönünü değiştirir.",
        "d-contact": "NO/NC iletim mantığını tersler.",
        "d-com": "Girişin ortak rayını seçer; topolojiyle uyum gerekir.",
        "d-demo": "Örnek kabloları kurar.",
        "d-reset": "Kabloları kaldırır."
      },
      "outputs": {
        "d-detect": "Algı",
        "d-active": "Transistör",
        "d-bit": "PLC biti",
        "d-status": "Geçerlilik"
      },
      "experiment": "PNP, NO ve yakın hedefle hazır bağlantı kur. NC seç, hedefi oynatma; çıkış ve bit farkını kaydet. Yanlış COM seçerek karşılaştır: bu eski model uyumsuz bağlantıda 0 gösterir; teşhis uyarısı nedeniyle bu geçerli OFF ölçümü sayılmaz.",
      "question": "Hedef algılandıysa PLC biti her koşulda 1 midir?",
      "answer": "Hayır. NC çıkış, kopuk kablo veya uyumsuz ortak uç sonucu değiştirebilir.",
      "why": "digital"
    },
    "loop": {
      "title": "Pasif transmitter ve AI besleme yetkisi",
      "teach": "Akım çevriminde tek uygun besleme yolu gerekir. Pasif iki telli transmitter dış kaynak veya aktif AI ile beslenir; dört telli aktif çıkış kendi enerjisiyle akım sürer. Yükte I×R gerilim düşer, transmitter için yeterli gerilim kalmalıdır.",
      "terminals": {
        "TX": "Akım düzenleyen transmitter; pasif veya aktif işlevi seçime bağlı.",
        "AI": "Akımı ölçen giriş; aktif giriş besleme de sağlar.",
        "Besleme / dönüş": "Kapalı seri yol; iki kaynağın doğrudan birleştirilmesi uygun değildir."
      },
      "visual": "İstenen akım ile gerçekleşen akım farklı alanlardır. Bağlantı veya besleme uyumsuzsa animasyon geçerli yol göstermez.",
      "controls": {
        "l-pressure": "0–10 bar basınç komutundan akım isteği oluşur.",
        "l-tx": "Pasif veya aktif transmitter seçer.",
        "l-ai": "Aktif AI kaynak sağlar; pasif AI yalnız ölçer.",
        "l-external": "Harici kaynak ekler.",
        "l-break": "Seri yolu açar.",
        "l-res": "Yük direnci arttıkça gerekli gerilim yükselir."
      },
      "outputs": {
        "l-request": "İstenen",
        "l-current": "Gerçekleşen",
        "l-drop": "Yük düşümü",
        "l-status": "Teşhis"
      },
      "experiment": "Geçerli bağlantıda basıncı sabit tutup yük direncini artır; ardından kopukluk seç. İstenen ve gerçekleşen akımı ayır.",
      "question": "İstenen 12 mA her koşulda AI üzerinde gerçekleşir mi?",
      "answer": "Hayır; açık çevrim, uygunsuz besleme veya yetersiz gerilim payı akımı engeller.",
      "why": "status"
    }
  },
  "sensor-lab-sen03": {
    "di": {
      "title": "Optokuplörün elektriksel ve optik tarafı",
      "teach": "Girişin seri direnci LED akımını sınırlar. LED ışığı izolasyon bariyerinden fotodedektöre geçer; elektriksel ortak uç ile CPU lojik referansı doğrudan birleştirilmez. Bu örnek 5 V ve 15 V gerilim sınırları kullanır; arada bit belirsizdir.",
      "terminals": {
        "I": "Sensörden gelen sinyal potansiyeli.",
        "COM": "PNP için 0 V, NPN için +24 V.",
        "LED / R": "Seri direnç ve ışık yayan diyot; akım yönü önemlidir.",
        "CPU": "Optik tarafın lojik sonucu; giriş kablosundan beslenmez."
      },
      "visual": "Giriş LED ışığı ile CPU bitinin çizimi farklı fiziksel aşamalardır. NPN’de 24−sinyal gerilimi giriş farkıdır; 0 V sinyal ON olabilir.",
      "controls": {
        "di-pol": "PNP/NPN fark gerilimi yönünü belirler.",
        "di-com": "Ortak ray; uyumsuz seçim geçersizdir.",
        "di-v": "Sinyal potansiyelini 0–24 V aralığında değiştirir.",
        "di-connected": "Giriş yolu açık/kapalı durumunu değiştirir."
      },
      "outputs": {
        "di-i": "LED akımı",
        "di-bit": "Lojik",
        "di-status": "Model teşhisi"
      },
      "experiment": "PNP, COM 0 V, bağlı ve 24 V seç. Başlangıcı kaydet; 10 V ve 0 V dene. Sonra NPN, COM +24 V ve 0 V ile karşılaştır.",
      "question": "NPN sinyali 0 V olduğunda lojik 1 mümkün mü?",
      "answer": "Evet. COM +24 V ise giriş farkı 24 V olur ve LED akımı akar. Sinyalin mutlak potansiyeli bit değildir.",
      "why": "di"
    },
    "do": {
      "title": "PLC çıkışından yüke enerji",
      "teach": "Röle kuru kontağı mekanik olarak ayrı yük çevrimini kapatır. PNP transistör DC yükü pozitif raya bağlar. Triyak AC akımı tetiklendikten sonra sıfır geçişine kadar sürdürebilir; bu örnek yarım periyot davranışını temsil eder.",
      "terminals": {
        "Q": "CPU çıkış komutu; doğrudan ölçülen yük enerjisi değildir.",
        "Röle kontağı": "Harici yük beslemesini anahtarlar; bobin ve kontak ayrı.",
        "Transistör / M": "DC yükün dönüşü 0 V olmalıdır.",
        "Triyak / AC dönüş": "AC çevrim; DC’de bu örnek uyumsuzdur."
      },
      "visual": "Q komutu, iletim ve yük gerilimi üç ayrı sonuçtur. Triyakta komut kesilse de bir sonraki sıfır geçişi beklenebilir.",
      "controls": {
        "do-type": "Röle, PNP transistör veya triyak seçer.",
        "do-supply": "AC/DC besleme uyumluluğunu değiştirir.",
        "do-command": "CPU çıkış isteği.",
        "do-zero": "AC sıfır geçişi olayını tetikler."
      },
      "outputs": {
        "do-q": "Komut",
        "do-state": "İletim",
        "do-v": "Yük gerilimi",
        "do-msg": "Teşhis"
      },
      "experiment": "Triyak ve AC seç. Komutu açıp kapat; iletim durumunu izle. Sıfır geçişi düğmesini uygula. Transistör+AC uyumsuzluğunu karşılaştır.",
      "question": "Q=0 olduğunda triyak anında kesime geçmek zorunda mı?",
      "answer": "Hayır. AC akım sıfır geçişine kadar iletim sürebilir; bu modelde olay düğmesi bunu temsil eder.",
      "why": "status"
    },
    "connector": {
      "title": "M8/M12: pin numarasını izle",
      "teach": "Konnektör çapı sinyal türünü tek başına belirlemez. Bu A-kodlu örnekte 1 BN besleme+, 3 BU dönüş, 4 BK Q1/C-Q ve dört pinli örnekte 2 WH ek işlevdir. Ön/arka görünüş karıştırılmamalı; gerçek ürün şeması belirleyicidir.",
      "terminals": {
        "1 / BN": "+24 V örnek besleme.",
        "3 / BU": "0 V dönüş.",
        "4 / BK": "Q1 veya C/Q; protokole bağlı.",
        "2 / WH": "Q2 veya ek işlev; üç pinli örnekte yok."
      },
      "visual": "Pin rengi kablo işlevini tanımlar, canlı gerilim ölçümü değildir. Seçili pin ve geri bildirim eşleştirme sonucudur.",
      "controls": {
        "conn-size": "M8 veya M12 mekanik örneğini seçer.",
        "conn-count": "3/4 pin seçimi; pin 2 üç pinli örnekte yok.",
        "conn-answer": "Seçilen pinin işlevine tahmin girer."
      },
      "outputs": {
        "conn-pin": "Seçilen pin",
        "conn-color": "Kablo rengi",
        "conn-feedback": "Eşleştirme"
      },
      "experiment": "Dört pinli M12 seç ve pin 2, 4 işlevlerini ayrı ayrı dene. Üç pinli örneğe geç, pin 2 bulunmadığını doğrula.",
      "question": "Bütün dört telli M12 sensörlerde pin 2 NC midir?",
      "answer": "Hayır. Bu pin ek işlev olabilir; üretici pin tablosu ve kodlama doğrulanmalıdır.",
      "why": "status"
    },
    "namur": {
      "title": "NAMUR: akım kodundan lojik ve hat teşhisi",
      "teach": "NAMUR sensörün akım seviyeleri özel değerlendirme girişinde yorumlanır. Bu model <0,1 mA kopuk; >6 mA kısa devre; 1,2–2,1 mA arası belirsiz bölge kabul eder. Bunlar eğitim modelinin değerleridir, ürün kabul sınırı değildir.",
      "terminals": {
        "İki sensör ucu": "Aynı çevrim hem besleme hem akım kodu taşır.",
        "Değerlendirme girişi": "Uygun sınırlı kaynak ve eşik değerlendirmesi; sıradan 24 V DI yerine kullanılmalı.",
        "Lojik çıkış": "Değerlendirilmiş bit; tersleme fiziksel akımı değiştirmez."
      },
      "visual": "Akım kaydırıcısı modelin girişidir. Düşük/yüksek akım, belirsiz bölge ve hat arızası ayrı durumlar olarak gösterilir.",
      "controls": {
        "nam-current": "mA kodunu ve teşhis durumunu değiştirir.",
        "nam-invert": "Geçerli bitin mantığını tersler, akım sınırlarını değiştirmez."
      },
      "outputs": {
        "nam-i": "Akım",
        "nam-bit": "Bit",
        "nam-state": "Hat durumu"
      },
      "experiment": "1 mA, 1,6 mA ve 3 mA değerlerini karşılaştır. Terslemeyi değiştir; ardından 0 mA ile kopukluğu gözle.",
      "question": "Tersleme kablo kopmasını geçerli lojik 1 yapar mı?",
      "answer": "Hayır. Kopukluk ve kısa devre null/ geçersiz kalır; yalnız geçerli bit terslenir.",
      "why": "namur"
    },
    "probe": {
      "title": "Problar: gerilim farkı ve seri akım",
      "teach": "Gerilim kademesi iki noktanın potansiyel farkını okur. Akım kademesi açık seri yolu tamamlar; paralel bağlantı gerçek ölçü aletinde tehlikelidir. Yüzen nokta, ideal modelde tanımsız olabilir.",
      "terminals": {
        "P / M": "24 V ve 0 V kaynak düğümleri.",
        "Q": "PNP çıkış ucu.",
        "X": "Yük giriş düğümü.",
        "Kırmızı / siyah": "V ölçümünde kırmızı eksi siyah; mA ölçümünde seri yön."
      },
      "visual": "Sanal prob sonucu ve ölçüm durumu birlikte okunur. OL/— sıfır değildir.",
      "controls": {
        "probe-mode": "V veya mA ölçüm ilkesi.",
        "probe-on": "Sensör çıkışını iletime/kesime alır.",
        "probe-bridge": "Q-X köprüsünü kapatır; seri ampermetre için yol açılır.",
        "probe-red": "Kırmızı prob seçim modu.",
        "probe-black": "Siyah prob seçim modu.",
        "probe-clear": "Probları ayırır."
      },
      "outputs": {
        "probe-selection": "Prob seçimi",
        "probe-value": "Ölçüm",
        "probe-status": "Ölçüm koşulu"
      },
      "experiment": "Önce V kademesinde P-M ölç. Probları ters yerleştir. Ardından Q-X köprüsü kapalıyken mA kademesinde yanlış bağlantı uyarısını incele (yalnız sanal deney).",
      "question": "Kırmızı ve siyah yer değiştirdiğinde DC gerilim işareti ne olur?",
      "answer": "Aynı iki düğüm için işaret ters döner; büyüklük aynı kalır.",
      "why": "status"
    }
  },
  "sensor-lab-sen05": {
    "s5loopTab": {
      "title": "Akım çevrimi: yük, kablo ve burden",
      "teach": "Akımın tek seri yolu besleme, transmitter, AI ve dönüşten oluşur. Aktif/pasif eşleşme, doğru polarite ve yeterli gerilim payı gerekir. Kablo direnci ve seri ampermetrenin burden direnci de gerilim harcar.",
      "terminals": {
        "Kaynak +/−": "Çevrime enerji sağlar; ikinci kaynağı doğrudan ekleme.",
        "TX +/−": "Akım düzenleyici; seçilen topolojiye göre besleme.",
        "AI +/−": "Yükteki gerilim üzerinden akım bilgisi.",
        "DMM": "Gerilim için paralel prob; okuma yolu seri eklenirse burden etkisi vardır."
      },
      "visual": "Kablo çizgisi topolojiye, ölçüm kartları çözümün gerçek sayısal çıktısına dayanır. Kısa devre ve ters besleme geçersiz sonuç olarak kalır.",
      "controls": {
        "s5mode": "Aktif/pasif topolojiyi değiştirir.",
        "s5ma": "İstenen akımı değiştirir.",
        "s5v": "Besleme gerilimini değiştirir.",
        "s5load": "AI yük direnci; düşüm I×R.",
        "s5cable": "Toplam seri kablo direnci.",
        "s5burden": "Seri ölçü aletinin ek yükü.",
        "s5read": "Seri ölçüm yolu seçimi.",
        "s5reverse": "Ters polarite deneyini seçer.",
        "s5double": "Çift besleme hata koşulu.",
        "s5ready": "Geçerli örnek kablolar.",
        "s5clear": "Kabloları ayırır.",
        "s5undo": "Son kabloyu kaldırır.",
        "s5cancel": "Uç seçimini iptal eder.",
        "s5red": "Kırmızı prob terminali.",
        "s5black": "Siyah prob terminali.",
        "s5redpick": "Kırmızı prob yerleşimi.",
        "s5blackpick": "Siyah prob yerleşimi.",
        "s5wirepick": "Kablo moduna döner."
      },
      "outputs": {
        "s5status": "Çözüm durumu",
        "s5metrics": "Akım / düşüm / marj",
        "s5meter": "DMM",
        "s5meterHelp": "Ölçüm açıklaması"
      },
      "experiment": "Hazır bağlantıyı kur; 20 mA isteğinde yükü ve kablo direncini artır. Başlangıç ile yeni gerilim payını karşılaştır. Sonra tek kabloyu sök.",
      "question": "Seri dirençler arttığında gerekli besleme payı artar mı?",
      "answer": "Evet. Sabit akım için I×R düşümü artar; gerilim payı tükenince istenen akım sağlanamayabilir.",
      "why": "status"
    }
  },
  "sensor-lab-sen08b": {
    "do": {
      "title": "Serbest kablolama: PNP/NPN PLC çıkışı",
      "teach": "PNP çıkış yükü pozitif raya sürer, NPN çıkış yükü negatif raya çeker. Yükün diğer ucu zıt raya bağlanır. Komut yalnız anahtarın isteğidir, doğru yük yolu olmadan akım oluşmaz.",
      "terminals": {
        "P / M": "DC kaynak pozitif ve dönüş.",
        "Q": "Anahtarlanan çıkış ucu.",
        "Yük uçları": "Çıkış ile karşı ray arasında kapalı akım yolu oluşturur."
      },
      "visual": "Turkuaz anahtar çizgisi geçerli iletim durumunu, gri kesimi gösterir. Kablolar çizilmiş olsa da yanlış topoloji geçersiz olabilir.",
      "controls": {
        "kind": "PNP/NPN yönünü seçer; kablo eşleşmesini yeniden denetle.",
        "cmd": "Çıkış komutu.",
        "load": "Yük direnci akım değerini etkiler.",
        "ready": "Örnek topolojiyi kurar.",
        "clear": "Bütün kabloları siler."
      },
      "outputs": {
        "doout": "Gerçek model sonucu"
      },
      "experiment": "PNP hazır bağlantı kur, komutu aç ve kaydet. NPN seç, eski bağlantıyı gözle; hazır bağlantıyı yeniden kur. Son olarak kabloları sil.",
      "question": "CPU komutu açıkken yük yolu kopuksa geçerli akım olur mu?",
      "answer": "Hayır. Komut ve fiziksel iletim yolu ayrı koşullardır.",
      "why": "status"
    },
    "di": {
      "title": "DI gerilimi → LED akımı → lojik",
      "teach": "Seri direnç LED akımını sınırlar; giriş gerilimi LED eşik gerilimini aşmadıkça akım oluşmaz. Bu modelin gerilim ve akım eşikleri birlikte değerlendirilir; aradaki durum belirsiz olabilir.",
      "terminals": {
        "DI": "Giriş gerilimi.",
        "R": "Seri akım sınırlayıcı.",
        "LED / fototransistör": "Elektriksel ve optik taraf.",
        "CPU": "Değerlendirilmiş bit."
      },
      "visual": "Sarı LED görünümü modelde lojik 1 ile ilişkilidir; gri görünüm tek başına kesin lojik 0 anlamına gelmez. Gerçek çıktı metnini oku.",
      "controls": {
        "diV": "Giriş gerilimini değiştirir.",
        "diR": "Seri direnci değiştirir; aynı V için akım düşer."
      },
      "outputs": {
        "diout": "LED akımı ve bit"
      },
      "experiment": "24 V ve başlangıç direnciyle kaydet. Direnci artır, aynı gerilimde akımın değiştiğini gör; gerilimi düşürerek bit durumunu karşılaştır.",
      "question": "Aynı DI gerilimi her seri dirençte aynı LED akımını verir mi?",
      "answer": "Hayır. Seri direnç yükseldikçe LED akımı düşer; optik lojik eşik sağlanmayabilir.",
      "why": "status"
    }
  },
  "sensor-lab-sen14r5": {
    "default": {
      "title": "R5: bağımsız terminal ve gerçek akım yolu",
      "teach": "2 telli sensör seri anahtardır; kendi beslemesi de aynı yoldadır. 3 tellide BN/BU bağımsız besleme, BK ana çıkıştır. Bu dört telli örnekte BK=NO, WH=NC ve iki bağımsız DI bulunur. PNP’de geleneksel akım +V→çıkış→DI→COM→0 V; NPN’de +V→COM→DI→çıkış→0 V.",
      "terminals": {
        "P / M": "Besleme rayları; kısa devre çözümlenmez.",
        "BN / BU": "Sensör uçları; iki tellide topolojiye göre biri seri yük ucudur.",
        "BK / WH": "NO ve NC çıkışları; birleştirmek geçersizdir.",
        "I1 / C1": "Birinci optokuplör giriş ve ortak uç.",
        "I2 / C2": "İkinci bağımsız giriş; ortak ucu ayrıca bağla."
      },
      "visual": "Turkuaz hareketli iz yalnız çözülen DI yoludur; ok yönü geleneksel akım yönüdür. LED ışığı temsili optik iletimi gösterir. Grafikte giriş gerilimi–akım eğrisi ve çalışma noktaları; model geçersiz olduğunda nokta yoktur. Sensörün iç besleme akımı hesaplanmaz.",
      "controls": {
        "n": "Tel sayısı; topoloji ve terminalleri değiştirir.",
        "pol": "PNP/NPN; doğru ortak uç karşı raya geçer.",
        "target": "Algı kararını değiştirir.",
        "nc": "2/3 telli NO/NC mantığı; dört tellide BK/WH tamamlayıcı.",
        "supply": "Mevcut gerilim payı.",
        "resistance": "DI seri direnci; I azalır.",
        "leak": "İki telli kesim kaçağı.",
        "residual": "İki telli iletim düşümü; yük gerilimi azalır.",
        "preset": "Doğru örnek kabloları kurar.",
        "clear": "Tüm akım yollarını kaldırır.",
        "pause": "Görsel hareketi durdurur; elektriksel çözüm değişmez."
      },
      "outputs": {
        "status": "Bağlantı teşhisi",
        "metrics": "DI bitleri / akım / gerilim"
      },
      "experiment": "4 telli PNP hazır bağlantı kur, hedef açıkken DI1 ve DI2’yi kaydet. Hedefi kaldır; tamamlayıcılığı karşılaştır. C2 kablosunu sil, yalnız ikinci girişin geçersizliğini gözle. NPN ve 2 telli senaryoları ayrı dene.",
      "question": "Tamamlayıcı çıkışların ikisi her durumda birbirinin tersi mi okunur?",
      "answer": "Yalnız doğru ve geçerli iki giriş yolu varsa. Kopuk C2, ikinci girişin bitini tanımsız yapar; NC fiziksel çıkış ile CPU biti aynı şey değildir.",
      "why": "r5"
    }
  },
  "sensor-lab-sen14r6": {
    "default": {
      "title": "R6: akım, optik gecikme ve CPU örnekleme",
      "teach": "Sensör komutu darbe oluşturur; LED akımı kablo ve DI direncinden etkilenir. Optik eşdeğer birinci dereceden gecikme ile akımı takip eder; DI eşiklerinden geçer. CPU yalnız tarama anındaki bit değerini tutar.",
      "terminals": {
        "Besleme / sensör": "Seçilen tel sayısı ve PNP/NPN yönünde enerji sağlar.",
        "DI / COM": "Kapalı akım yolu; kopukluk akımı sıfırlar.",
        "Optik bariyer": "Işık eşdeğeri; kısa devrede çözüm geçersiz.",
        "CPU görüntüsü": "Son tarama örneğini tutar; anlık DI ile farklı olabilir."
      },
      "visual": "Kırmızı dikey imleç zaman konumudur; turkuaz hareketli yol ve ışık yoğunluğu model akımını/optik durumu temsil eder. Grafikte akım, optik eşdeğer, DI ve örneklenmiş CPU ayrı eğrilerdir; kısa devre boşlukları sıfır sayılmaz.",
      "controls": {
        "n": "2/3/4 telli topoloji.",
        "pol": "Akım yönü.",
        "supply": "Besleme gerilim payı.",
        "r": "DI seri direnci.",
        "cable": "Seri kablo direnci ve düşüm.",
        "leak": "2 telli kesim akımı.",
        "residual": "2 telli iletim gerilim kaybı.",
        "pulse": "Hedef darbe süresi; kısa darbe kaçabilir.",
        "tau": "Optik zaman sabiti; daha büyük değer daha geç tepki.",
        "scan": "PLC örnek aralığı.",
        "phase": "İlk örnek zamanının taramaya göre kayması.",
        "fault": "55 ms sonrasında kopuk, dirençli veya geçersiz kısa devre.",
        "seek": "Gerçek zaman imlecini taşır.",
        "play": "Zaman oynatımı.",
        "reset": "Zamanı başa getirir.",
        "task": "Mevcut teşhis görevi.",
        "answer": "Görev teşhis cevabı.",
        "check": "Mevcut görev değerlendirmesi."
      },
      "outputs": {
        "time": "Zaman",
        "state": "Arıza durumu",
        "metrics": "Elektrik ve optik değerler",
        "result": "Örnekleme ve eşik özeti"
      },
      "experiment": "55 ms öncesi ve sonrası imleci gezdir. Kopukluk seçip aynı zaman konumunda akım ve DI değişimini incele. Darbe süresi ve fazı tek tek değiştir; yakalanan CPU örneğini karşılaştır.",
      "question": "LED akımı sıfıra düştüğü anda CPU biti kesin olarak 0 olur mu?",
      "answer": "Hayır. Optik gecikme ve tarama süresi vardır; CPU bir sonraki örnekleme anına kadar önceki biti tutabilir.",
      "why": "r6"
    }
  },
  "sensor-lab-sen14r7": {
    "default": {
      "title": "R7: tamamlayıcı kanal, kontak ve ölçüm",
      "teach": "Dört telli NO/NC çıkışlar iki ayrı girişe gider. Temas arızası yalnız seçilen kanalda akım yolunu kesebilir veya seri direnci artırabilir. Optik gecikme, DI filtre süresi ve CPU taraması farklı aşamalardır.",
      "terminals": {
        "BN / BU": "Sensör beslemesi.",
        "BK / WH": "NO ve NC sinyal uçları.",
        "I1/C1, I2/C2": "Bağımsız giriş yolları ve ortak uçlar.",
        "Kırmızı / siyah": "İki düğüm arasındaki gerilim farkı; açık kontak potansiyeli tanımsız olabilir."
      },
      "visual": "Zaman imleci kırmızı; kanal LED akımları, ham DI, filtre ve CPU ayrı izler. Temas periyodu kısa olduğunda ham kenarlar filtrelenebilir. OL/ ? açık düğüm modelinin tanımsız potansiyelidir.",
      "controls": {
        "pol": "PNP/NPN yönü.",
        "supply": "Besleme gerilimi.",
        "r1": "DI1 seri direnci.",
        "r2": "DI2 seri direnci.",
        "cable": "Her yolun kablo direnci.",
        "pulse": "Hedef darbe süresi.",
        "tau1": "DI1 optik gecikme.",
        "tau2": "DI2 optik gecikme.",
        "filter1": "DI1 kararlı kalma süresi.",
        "filter2": "DI2 kararlı kalma süresi.",
        "scan": "CPU taraması.",
        "phase": "Örnekleme fazı.",
        "fault": "Kopuk, sekme veya dirençli temas.",
        "faultChannel": "Yalnız arızalı kanal seçimi.",
        "period": "Temas sekmesi periyodu.",
        "normal": "Sağlam devre senaryosu.",
        "bounce": "Kesintili temas senaryosu.",
        "seek": "Gerçek zaman imleci.",
        "play": "Zaman oynatımı.",
        "reset": "Başa döner.",
        "red": "Pozitif prob düğümü.",
        "black": "Referans prob düğümü.",
        "swap": "Prob işaretini ters çevirir."
      },
      "outputs": {
        "time": "Zaman",
        "status": "Temas durumu",
        "metrics": "Kanal akımları / ham / filtre / CPU",
        "voltage": "DMM",
        "meter-note": "DMM koşulu",
        "stats": "Kenar ve CPU değişim sayıları"
      },
      "experiment": "Sağlam devrede 48 ms konumunda kaydet (varsayılan temas periyodu 6 ms); kesintili temas seç ve aynı anda iki kanalı karşılaştır. Filtre1’i artır; ham ve filtreli kenar sayısını incele. Probları ters çevir.",
      "question": "Ham girişteki her sekme CPU’da mutlaka görünür mü?",
      "answer": "Hayır. Optik gecikme, kararlılık filtresi ve örnekleme kısa değişimleri bastırabilir; diğer kanal arızasız kalabilir.",
      "why": "r7"
    }
  }
};if(typeof module==="object"&&module.exports)module.exports=data;else root.SEN26EduContent=data;})(globalThis);
