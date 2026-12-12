/* SEN R25: source-specific explanatory extension, no solver mutation. */
(function(root){const data={
  "sensor-lab": {
    "io": {
      "principle": "Bir büyüklüğü bilmek ile bir sınırı geçip geçmediğini bilmek farklıdır. PLC bu iki bilgi türünü farklı girişlerden alır.",
      "phases": [
        "Tank yükselir: analog giriş sürekli değişen seviyeyi taşır.",
        "Seviye şalterinin eşiği geçilince DI biti değişir; eşikten önce de AI değişebilir.",
        "DO çalışma izni, AO hız isteğidir; sürücünün RUN ve referans girişleri farklı iş yapar."
      ],
      "visual": "Tank yüzeyi gerçek proses yüzdesini, yatay eşik çizgisi anahtarlama yüksekliğini temsil eder. Sürücü, motor ve konveyör çizimi sinyal zinciridir; gerçek motor ivmesi çözülmez.",
      "graph": "Yükseklik ile DI durumunu karşılaştır: DI basamak, AI doğrusal ölçektir. RUN kesildiğinde AO değerinin var olması çalışma izni sağlamaz.",
      "controls": {
        "level": "Seviyeyi artırmak AI değerini artırır; DI yalnız eşikte değişir.",
        "limit": "Şalterin geçiş yüksekliğini değiştirir, gerçek seviyeyi değiştirmez.",
        "di-wire": "DI yolunu keser, analog ölçüm ayrı kalabilir.",
        "ai-wire": "AI bilgisini keser, eşik şalteri ayrı kalabilir.",
        "drive-mode": "Sabit hız ve analog hız komutunu ayırır.",
        "run": "Çalışma isteğidir.",
        "run-wire": "Çalışma komutu yolunun sürekliliğidir.",
        "speed": "Analog hız isteğinin yüzdesidir.",
        "ref-wire": "Referans yolunu keser; DO hattını değiştirmez."
      },
      "question": "Seviye %40 iken eşik %50’den %30’a indirilirse AI da artar mı?",
      "answer": "Hayır. Fiziksel seviye aynı kalır; yalnız eşik karşılaştırması değişir."
    },
    "wiring": {
      "principle": "Sensör hedefi algılasa da PLC biti ancak uygun elektriksel akım yolu oluşursa değişir.",
      "phases": [
        "Besleme bobin ve elektroniği etkinleştirir.",
        "Metal hedefin yaklaşması algı durumunu etkiler.",
        "NO/NC mantığı çıkış isteğini belirler.",
        "PNP kaynaklar, NPN dönüşe çeker; COM ve yük doğru tarafta olmalıdır."
      ],
      "visual": "Sensör kesitindeki hedef hareketi fiziksel algıdır; terminal çizimindeki bağlantılar akımın gidiş ve dönüşüdür. LED tek başına PLC’ye akım ulaştığını ispatlamaz.",
      "graph": "Mesafeyi sabit tutup NO/NC değiştir; algı geometrisi değişmeden çıkış terslenebilir. İki telli seri devrede OFF kaçak akımı sıfır olmayabilir.",
      "controls": {
        "kind": "2/3/4 telli türler besleme ve yük topolojisini değiştirir.",
        "pol": "PNP/NPN akım anahtarlama tarafını değiştirir.",
        "contact": "NO/NC algı ile çıkış arasındaki mantığı tersler.",
        "distance": "Algılama yüzeyine hedef mesafesidir.",
        "leak": "İki telli OFF durumundaki akımı değiştirir.",
        "drop": "ON gerilim kaybı yüke kalan gerilimi azaltır.",
        "load": "Giriş direnci aynı akımda oluşan gerilimi belirler."
      },
      "question": "PNP sensörü NPN yerine seçmek NO’yu NC yapar mı?",
      "answer": "Hayır. PNP/NPN elektriksel yön, NO/NC mantıksal durumdur."
    },
    "analog": {
      "principle": "Analog giriş bir akım veya gerilimi ölçer; sensör değeri ancak bağlantı ve referans doğruysa yorumlanabilir.",
      "phases": [
        "Ölçülen seviye ölçeklenmiş sinyal olur.",
        "Akım yolunda çevrim, gerilim yolunda iki uç arasındaki potansiyel farkı oluşur.",
        "AI veya ölçü aleti elektriksel değeri okur.",
        "PLC ölçekleyerek mühendislik birimine döner."
      ],
      "visual": "Sinyal ve referans terminallerini ayrı izle. Ampermetre akım yoluna seri, voltmetre iki uca paralel bağlanır; eğitim çizimi gerçek güvenli ölçüm talimatı değildir.",
      "graph": "Seviye %0→50→100 için 4→12→20 mA ya da 0→5→10 V ideal ilişkisidir. Geçersiz devreyi %0 olarak kaydetme.",
      "controls": {
        "a-kind": "Çıkış tipine göre besleme ve referans yolu değişir.",
        "a-level": "İdeal elektriksel çıkışın büyüklüğünü belirler.",
        "meter-mode": "V veya mA ölçümünü seçer; bağlantı şekli farklıdır.",
        "meter-place": "Paralel/seri ölçüm konumunu değiştirir."
      },
      "question": "%0 seviyede 4 mA mı 0 mA mı beklenir?",
      "answer": "4–20 mA normal çalışma modelinde 4 mA; 0 mA kopukluk gibi bir durumu düşündürür."
    },
    "convert": {
      "principle": "Sayısallaştırma bir sürekliliği sonlu kodlara ayırır. DAC aynı kodu tekrar gerilime dönüştürse de kaybolan ayrıntıyı geri getiremez.",
      "phases": [
        "Analog gerilim ADC aralığında yer alır.",
        "Gerilim en yakın temsil edilebilir koda çevrilir.",
        "CPU bu kodu işler.",
        "DAC kodun temsil ettiği seviyeyi üretir."
      ],
      "visual": "ADC–CPU–DAC blokları farklı dönüşümleri gösterir; merdiven basamakları kod aralığıdır, gerçek girişin sıçraması değildir.",
      "graph": "0–10 V aralığında bit sayısı arttığında kod sayısı artar ve LSB küçülür. Aynı koda düşen küçük giriş farkları yeniden üretilemez.",
      "controls": {
        "adc-v": "Analog giriş değerini kaydırır.",
        "bits": "2^N kod sayısını ve basamak genişliğini belirler."
      },
      "question": "8 bit yerine 16 bit seçmek fiziksel sensör doğruluğunu otomatik artırır mı?",
      "answer": "Hayır. Kuantalama küçülür; sensör, gürültü ve kalibrasyon hataları kalır."
    },
    "atlas": {
      "principle": "Sensör seçimi hedefin fiziksel özelliğine ve istenen bilgiye dayanır.",
      "phases": [
        "Hedef bir alanı, ışığı veya mekanik büyüklüğü değiştirir.",
        "Algılayıcı bu değişimi elektriksel sinyale dönüştürür.",
        "Çıkış eşikli bit, frekans veya analog değer olabilir."
      ],
      "visual": "Atlas kartları farklı prensipleri temsil eder, tek bir fiziksel çizim her sensörün iç yapısı değildir.",
      "graph": "Hedef konumu veya malzeme ile çıkışın değişimini karşılaştır; atlas ideal örnekleri üretici sınırı değildir.",
      "controls": {
        "atlas-pos": "Karttaki hedef konumunu değiştirir.",
        "atlas-metal": "Metal hedef şartını değiştirir."
      },
      "question": "Plastik kutu için sadece endüktif sensör uygun mudur?",
      "answer": "Genellikle hayır; optik veya kapasitif çözüm hedef ve ortama göre seçilebilir."
    }
  },
  "sensor-lab-sen01": {
    "digital": {
      "principle": "Üç telli sensörün iki besleme ucu elektroniği çalıştırır; üçüncü uç anahtarlanan sinyaldir.",
      "phases": [
        "Metal yüzeye yaklaşır, algı durumunu değiştirir.",
        "NO/NC çıkış komutunu belirler.",
        "PNP veya NPN çıkış ile COM uyumluysa PLC akım yolu tamamlanır."
      ],
      "visual": "d-sensor hedef mesafesini ve temsili algılamayı; d-wiring ise gerçek seçili terminal bağlantılarını gösterir.",
      "graph": "Mesafe ve PLC durumunu birlikte oku. Algı oluştuğu halde yanlış COM veya kopuk uç nedeniyle giriş gelmeyebilir.",
      "controls": {
        "d-distance": "Hedef mesafesi.",
        "d-type": "PNP/NPN akım yolu.",
        "d-contact": "NO/NC mantığı.",
        "d-com": "PLC ortak referansı; uyumsuz seçim akım yolunu bozar."
      },
      "question": "Sensör LED’i yanıyor ama PLC DI yok. İlk neyi ayırırsın?",
      "answer": "Fiziksel algı ile elektriksel giriş yolunu; besleme, çıkış ve COM bağlantısını kontrol ederim."
    },
    "loop": {
      "principle": "Akım transmitteri ölçüm aralığına göre akımı düzenler, fakat akımı sağlayabilmek için gerilim payına ihtiyaç duyar.",
      "phases": [
        "Basınç artar ve istenen akım artar.",
        "Aktif kaynak çevrimi besler; pasif cihaz çevrimden beslenir.",
        "AI direnci akımı gerilime dönüştürür.",
        "Yük veya kablo kaybı büyürse transmitter için gerilim azalır."
      ],
      "visual": "Döngü şemasındaki kaynak, transmitter ve AI yükü aynı akım yolunun parçalarıdır.",
      "graph": "0–10 bar için 5 bar→12 mA; 250 Ω üzerinde 3 V. R artınca istenen akım aynı, gerekli gerilim büyür.",
      "controls": {
        "l-pressure": "İstenen 4–20 mA akımını belirler.",
        "l-tx": "Aktif/pasif kaynak rolünü değiştirir.",
        "l-ai": "AI’nin çevrime besleme sağlayıp sağlamadığını seçer.",
        "l-external": "Harici kaynağı ekler veya çıkarır.",
        "l-break": "Seri yolu keser.",
        "l-res": "Akım için gereken yük gerilimini artırır."
      },
      "question": "12 mA ve 500 Ω için yük gerilimi kaç V?",
      "answer": "6 V. Buna transmitterin ve varsa kablonun gerilim ihtiyacı eklenir."
    },
    "voltage": {
      "principle": "Gerilim tek bir kablonun mutlak değeri değildir; iki terminal arasındaki farktır.",
      "phases": [
        "Tank seviyesi analog gerilime dönüştürülür.",
        "Besleme transmitter elektroniğini çalıştırır.",
        "Sinyal ve ortak referans PLC girişine ulaşır.",
        "AI doğru referansa göre ölçer."
      ],
      "visual": "Tank yüksekliği ve sinyal/reference çizgileri ayrı bilgi taşır. Besleme ile ölçüm referansını aynı işlev sanma.",
      "graph": "İdeal 0–10 V doğrusal eğimde %50, 5 V demektir. Sinyal veya referans kopuksa ölçüm geçersizdir.",
      "controls": {
        "v-level": "Analog sinyal seviyesini ayarlar.",
        "v-signal": "Sinyal yolunun sürekliliği.",
        "v-ref": "Ortak referans yolunun sürekliliği.",
        "v-power": "Transmitter beslemesi."
      },
      "question": "Sinyal kablosu bağlı, referans kopuksa 5 V ölçümü kesin midir?",
      "answer": "Hayır; doğru ölçüm için tanımlı dönüş/referans gerekir."
    },
    "atlas": {
      "principle": "Algılama prensibi hedefin hangi fiziksel özelliğini kullandığını, çıkış formatı ise PLC’ye bu bilgiyi nasıl aktaracağını belirler. İkisini ayrı seç.",
      "phases": [
        "Hedef özelliğini belirle.",
        "Algılama ilkesini seç.",
        "Montaj, menzil ve çıkış uyumunu denetle."
      ],
      "visual": "Atlas resimleri işlevsel sembollerdir. Gerçek iç yapı ve montaj boyutu katalogdan doğrulanır.",
      "graph": "Bu kart koleksiyonunda eğri yerine prensip karşılaştırması vardır; sürekli sinyal ile eşik bitini karıştırma.",
      "controls": {},
      "question": "Optik bir sensör yalnız metal hedef mi algılar?",
      "answer": "Hayır; ışığın kesilmesi/yansıması önemlidir, hedef malzemesi tek başına belirleyici değildir."
    }
  },
  "sensor-lab-sen03": {
    "di": {
      "principle": "PLC girişinde elektriksel akımın ışığa, ışığın lojik duruma dönüşümü galvanik ayrımı öğretir.",
      "phases": [
        "Girişte uygun gerilim ve kapalı yol LED akımı oluşturur.",
        "LED ışığı optik alıcıya ulaşır.",
        "Eşik sağlanırsa CPU bit değiştirir."
      ],
      "visual": "Optokuplör çizimindeki LED ve ışık yönü, elektriksel bağlantı ile mantık arasındaki optik aktarımı temsil eder.",
      "graph": "Giriş gerilimi ile LED akımını ve bit durumunu ayrı oku; geçiş bölgesi kesin 0/1 olmayabilir.",
      "controls": {
        "di-pol": "Sensör çıkış tarafını değiştirir.",
        "di-com": "Ortak uç ve akım dönüş yönünü belirler.",
        "di-v": "LED akımının büyüklüğünü etkiler.",
        "di-connected": "Akım yolunu açar/kapatır."
      },
      "question": "24 V görmek her durumda 1 demek midir?",
      "answer": "Hayır; doğru COM ve giriş akımı gerekir, eşikler modele/cihaza bağlıdır."
    },
    "do": {
      "principle": "Çıkış modülü CPU komutunu yükü süren elektriksel anahtara çevirir.",
      "phases": [
        "CPU komutu anahtarı sürer.",
        "Röle kontak mekanik yol, transistör DC yarıiletken yol, triyak AC yarıiletken yol oluşturur.",
        "Uygun besleme ve yük varsa akım akar."
      ],
      "visual": "Anahtarın çizimde kapanması lojik komutu, yükün enerjilenmesi tamamlanmış güç yolunu gösterir.",
      "graph": "Komut ve yük durumunu ayrı oku. Uyumsuz AC/DC seçimi geçerli çıkış değildir.",
      "controls": {
        "do-type": "Anahtarlama elemanının çalışma ilkesini değiştirir.",
        "do-supply": "AC/DC yük besleme tipidir.",
        "do-command": "CPU’nun çıkış komutunu değiştirir."
      },
      "question": "Triyak çıkışın DC yükü röle gibi kesmesi beklenir mi?",
      "answer": "Hayır. Tipik AC triyak akımın sıfıra yaklaşmasıyla söner; DC için uygun anahtar seçilir."
    },
    "connector": {
      "principle": "Konnektörün mekanik şekli ile pinlerin elektriksel görevi farklıdır.",
      "phases": [
        "Konnektör tipi ve pin sayısı seçilir.",
        "Numaralandırma yönü çizimde okunur.",
        "Her pin işlevi katalogla eşleştirilir."
      ],
      "visual": "M8/M12 çizimleri pin numaralarını gösterir; karşıdan görünüş ile kablo tarafından görünüş ters olabilir.",
      "graph": "Bu bir pin eşleştirme deneyidir, zaman grafiği yoktur. Doğru cevap geri bildirimi üretici pinout yerine geçmez.",
      "controls": {
        "conn-size": "M8/M12 mekanik aile seçimi.",
        "conn-count": "Pin adedini değiştirir.",
        "conn-answer": "Seçilen pin için işlev cevabıdır."
      },
      "question": "Aynı M12 gövdesindeki her sensör aynı pin görevine sahip midir?",
      "answer": "Hayır; kodlama, pinout ve cihaz işlevini gerçek dokümandan kontrol et."
    },
    "namur": {
      "principle": "NAMUR arayüzünde anahtarlama bilgisi akım seviyeleriyle taşınır; yükselteç bunu dijital duruma çevirir.",
      "phases": [
        "Sensör akım durumunu üretir.",
        "Yükselteç akımı kendi eşikleriyle değerlendirir.",
        "Tersleme seçilirse lojik sonuç değişir."
      ],
      "visual": "Sensör ile anahtarlama yükselteci farklı bloklardır. Düşük/yüksek akım bilgisi doğrudan 24 V PNP çıkışı değildir.",
      "graph": "Akım değerini ve algı durumunu birlikte oku, ara bölgeleri ve geçersiz arızaları kesin bit sayma.",
      "controls": {
        "nam-current": "Arayüz akımını değiştirir.",
        "nam-invert": "Çıkış yorumunu tersler."
      },
      "question": "NAMUR sensörü normal 24 V DI’ye doğrudan bağlamak doğru mudur?",
      "answer": "Uyumluluk doğrulanmadan hayır; uygun yükselteç veya NAMUR girişi gerekir."
    },
    "probe": {
      "principle": "Ölçü aleti devreye bağlandığında ölçümün kendisi de devreyi etkileyebilir.",
      "phases": [
        "Gerilim modunda iki nokta arasındaki fark okunur.",
        "Akım modunda seri yol gerekir.",
        "Köprü ve prob konumu değiştiğinde topoloji değişebilir."
      ],
      "visual": "Kırmızı ve siyah prob işaretleri ölçüm uçlarını gösterir. Akım girişini besleme uçlarına paralel bağlamak gerçek sahada kısa devre riski taşır.",
      "graph": "Göstergeyi prob konumu ile birlikte yorumla. Eksi değer yön bilgisi olabilir; geçersiz sonuç sıfır değildir.",
      "controls": {
        "probe-mode": "V/mA ölçüm türü.",
        "probe-on": "Ölçüm bağlantısını etkinleştirir.",
        "probe-bridge": "Köprü üzerinden yol sürekliliğini değiştirir."
      },
      "question": "Akım modunda iki besleme ucu arasına prob bağlamak güvenli midir?",
      "answer": "Hayır. Uygun seri ölçüm yöntemi ve cihaz limitleri gerekir."
    },
    "project": {
      "principle": "DTS proje aktarımı çizimdeki işlevsel elektrik bağlantısını tekrar kullanılabilir proje biçimine taşır.",
      "phases": [
        "Kaynak besleme ve sensör uçlarını takip et.",
        "Sensör çıkışı röleyi sürer; röle kontağı lambanın yolunu açar/kapatır.",
        "Proje dışa aktarımı bağlantı bilgilerini saklar."
      ],
      "visual": "G1, B1, K1 ve H1 kaynak, sensör, röle ve lamba işlevlerini gösterir; BN/BU/BK ve A1/A2 terminal adlarıdır.",
      "graph": "Bağlantı şemasını akım yolu olarak oku; aktarım durumu fiziksel cihazın çalıştığının ispatı değildir.",
      "controls": {},
      "question": "Dışa aktarılan proje gerçek pano kabulü sayılır mı?",
      "answer": "Hayır; doğru klemens, cihaz sınırları ve fiziksel kabul ayrıca gerekir."
    }
  },
  "sensor-lab-sen04": {
    "loop": {
      "principle": "Gerilim bütçesi, akım çevriminin istediği akımı üretmeye yetecek elektriksel payı gösterir.",
      "phases": [
        "Proses isteği 4–20 mA’ya dönüşür.",
        "Kaynak geriliminin bir kısmı transmitter iç çalışmasına ayrılır.",
        "Kalan gerilim AI ve kablo dirençlerine düşer.",
        "Yetersiz bütçede komutlanan akım gerçekleşmeyebilir."
      ],
      "visual": "Şemadaki kaynak ve düşümler Kirchhoff gerilim çevrimidir; aktif/pasif ayarı kaynak yönünü belirler.",
      "graph": "Yük akımı ile gerilim payını karşılaştır. 20 mA’da Rmax=(Vs−Vmin)/0,020; kısa devre veya kopukluk ayrı durumdur.",
      "controls": {
        "tx": "Transmitterin kaynak/pasif rolü.",
        "ai": "Girişin besleme rolü.",
        "external": "Harici çevrim kaynağı.",
        "supply": "Kullanılabilir toplam gerilim.",
        "minv": "İç çalışma için ayrılan gerilim.",
        "load": "AI yük direnci.",
        "cable": "Toplam kablo direnci.",
        "pv": "İstenen akım.",
        "broken": "Seri yol kopukluğu.",
        "meter-mode": "Akım veya gerilim okuması."
      },
      "question": "24 V ve 10 V iç payda 20 mA için toplam direnç en fazla kaç Ω?",
      "answer": "700 Ω (kablo dahil ideal bütçe)."
    },
    "voltage": {
      "principle": "Analog gerilim kaynağının çıkış direnci ve PLC’nin giriş empedansı gerilim bölücüsü oluşturur.",
      "phases": [
        "Kaynak ideal komut gerilimini üretir.",
        "Çıkış ve hat direnci üzerinde akıma bağlı gerilim düşer.",
        "AI giriş empedansı kalan gerilimi belirler.",
        "Ortak referans farkı ölçümü kaydırabilir."
      ],
      "visual": "Kaynak, hat, Rin ve referans ayrı elektriksel öğelerdir; sinyal yolu kopuksa giriş değeri tanımsızdır.",
      "graph": "Rin büyüdükçe yüklenme düşer. Rs+Rw büyüdükçe giriş gerilimi azalır; referans ofseti ise ayrı eklenir.",
      "controls": {
        "vp": "İdeal proses gerilimi.",
        "rs": "Kaynak iç direnci.",
        "rw": "Hat direnci.",
        "ri": "AI giriş empedansı.",
        "offset": "Referans potansiyel farkı.",
        "ref": "Referans sürekliliği.",
        "vbroken": "Sinyal kopukluğu."
      },
      "question": "Rin sonsuza yaklaşırsa bölücü kaynaklı hata ne olur?",
      "answer": "İdeal modelde sıfıra yaklaşır; referans ve diğer hatalar kalabilir."
    },
    "rtd": {
      "principle": "PT100 metal direnç elemanıdır; ölçüm elektroniği direnci sıcaklığa dönüştürür.",
      "phases": [
        "Platin sıcaklığı artınca direnç artar.",
        "Ölçüm akımı direnç üzerinde gerilim oluşturur.",
        "İki telli bağlantıda hat dirençleri ölçüme eklenir.",
        "Üç tel dengeli hat varsayımıyla telafiyi, dört tel ayrı algı uçlarını temsil eder."
      ],
      "visual": "Sensör elemanı ile kablo yollarını ayrı izle; 4 telli modelde akım ve gerilim algı uçlarının ayrılması hat direnci etkisini azaltır.",
      "graph": "R–T ilişkisi pozitif sıcaklıklarda eğridir, salt doğrusal değildir. Gerçek sıcaklık ve ölçülen sıcaklık farkını kıyasla.",
      "controls": {
        "r0": "0 °C nominal direnç (100 veya 1000 Ω).",
        "wires": "Hat direnci telafi yöntemi.",
        "temp": "Eleman sıcaklığı.",
        "a": "Birinci hat direnci.",
        "b": "İkinci hat direnci.",
        "rbroken": "Elektriksel kopukluk."
      },
      "question": "PT100 iki telli uzun kabloda neden yüksek okur?",
      "answer": "Hat direnci eleman direncine eklenir; dönüşüm bunu sıcaklık artışı sanabilir."
    },
    "tc": {
      "principle": "Termokupl iki farklı iletkenin oluşturduğu termoelektrik gerilimi ölçer; mutlak sıcaklık doğrudan tek gerilim değildir.",
      "phases": [
        "Sıcak ve referans uç farklı sıcaklıklardadır.",
        "E(Th)−E(Tc) gerilimi oluşur.",
        "CJC referans ucun etkisini ekleyerek sıcak uç eşdeğerini bulur.",
        "Kutup tersliği işareti değiştirir."
      ],
      "visual": "Sıcak uç, referans terminali ve ölçüm devresi ayrı fiziksel konumlardır.",
      "graph": "Soğuk uç değişirken sıcak uç sabit: ham gerilim değişebilir. İdeal CJC doğru kutup ve bağlantıda bunu telafi eder.",
      "controls": {
        "hot": "Ölçülecek sıcak uç.",
        "cold": "Referans uç sıcaklığı.",
        "cjc": "Soğuk uç düzeltmesi.",
        "reverse": "Kutup tersliği.",
        "tbroken": "Kablo kopukluğu."
      },
      "question": "CJC açıkken sıcak uç 200 °C sabit, referans 25→40 °C olursa ham gerilim aynı mı?",
      "answer": "Hayır, ham fark değişir; ideal telafi sıcak uç tahminini korur."
    },
    "cal": {
      "principle": "Zero hatası bütün aralığa sabit eklenir; span hatası giriş yüzdesiyle büyür.",
      "phases": [
        "Proses yüzdeye çevrilir.",
        "İdeal akım üretilir.",
        "Offset ve kazanç hataları akım eğrisini kaydırır ve eğimini değiştirir.",
        "Alt ve üst nokta birlikte denenerek ayrılır."
      ],
      "visual": "Kalibrasyon çizimindeki proses ve akım göstergesi doğrusal dönüştürme zinciridir.",
      "graph": "%0’da span katkısı yoktur; %100’de zero ve span birlikte görünür. Tek nokta iki bilinmeyeni ayıramaz.",
      "controls": {
        "process": "Mühendislik aralığını seçer.",
        "cp": "Gerçek proses yüzdesi.",
        "zero": "Sabit mA ofseti.",
        "span": "Üst aralıktaki ek mA kazanç hatası."
      },
      "question": "Sadece 20 mA noktasında ayar yapmak zero ve spanı ayrı belirler mi?",
      "answer": "Hayır; en az iki bağımsız referans gerekir."
    }
  },
  "sensor-lab-sen05": {
    "s5loopTab": {
      "principle": "Gerçek bağlantı tezgahında doğru topoloji gerilim bütçesinden önce gelir.",
      "phases": [
        "Aktif/pasif kaynak rolünü seç.",
        "Kablolarla kapalı seri çevrimi oluştur.",
        "AI, hat ve seri ampermetre dirençleri gerilim tüketir.",
        "Kalan iç çalışma gerilimi sınırı karşılaştırılır."
      ],
      "visual": "s5board tıklanabilir uçları, s5budget gerilim payını gösterir. Ölçü aleti burden değeri ideal sıfır direnç değildir.",
      "graph": "Bütçe dilimlerinin toplamı kaynak gerilimiyle kıyaslanır; istenen akım ve ölçülen akımı ayır.",
      "controls": {
        "s5mode": "Çevrim topolojisi.",
        "s5ma": "İstenen akım.",
        "s5v": "Besleme gerilimi.",
        "s5load": "AI yükü.",
        "s5cable": "Hat direnci.",
        "s5burden": "Seri ölçü aleti direnci.",
        "s5read": "Ölçü aleti durumu.",
        "s5reverse": "Ters bağlama.",
        "s5double": "İkinci besleme senaryosu.",
        "s5red": "Kırmızı prob konumu.",
        "s5black": "Siyah prob konumu."
      },
      "question": "Ampermetre eklenmesi neden çalışır çevrimi bozabilir?",
      "answer": "Seri burden ek gerilim düşürür; uyum sınırı aşılabilir."
    },
    "s5projectTab": {
      "principle": "Analog referans motor hızı isteğidir, güç beslemesi değildir.",
      "phases": [
        "Transmitter proses değerini akıma çevirir.",
        "Sürücü analog girişten referansı yorumlar.",
        "RUN ve güç katı uygun olduğunda motor sürülür."
      ],
      "visual": "V20, TX ve motor blokları işlevsel sinyal yolunu gösterir; üretici klemens ölçüsü veya gerçek firmware değildir.",
      "graph": "mA ile Hz göstergesini kıyasla. Referansın olması çalışma izni veya gerçek mil hızı garantisi değildir.",
      "controls": {},
      "question": "12 mA’yı motor besleme akımı olarak yorumlayabilir miyiz?",
      "answer": "Hayır; bu analog bilgi akımıdır, motor güç akımı ayrı devrededir."
    },
    "s5quizTab": {
      "principle": "Akım çevrimi sınavı ezber değil, bağlantı ve ölçümden gerekçe üretme deneyidir.",
      "phases": [
        "Önce kaynak rolünü ve çevrimi tanı.",
        "KVL ile yük ve iç payı hesapla.",
        "Ölçüm sonucunu arıza senaryosuyla karşılaştır."
      ],
      "visual": "Sınav geri bildirimi bir eğitim değerlendirmesidir; gerçek tezgah gerilim altında test edilmez.",
      "graph": "Hesaplanan istek ile gerçekleşen değer arasındaki farkı gerekçelendir.",
      "controls": {},
      "question": "4 mA ile 0 mA neden aynı değildir?",
      "answer": "4 mA canlı sıfır, 0 mA normal ölçüm dışı durum olabilir."
    }
  },
  "sensor-lab-sen06": {
    "default": {
      "principle": "Analog AO bir kaynak, AI ise sonlu empedanslı alıcıdır; ADC yalnız girişte oluşan değeri kodlar.",
      "phases": [
        "AO komutundan hedef gerilim oluşur.",
        "Rout ve kablo ile Rin gerilim bölücüsü oluşturur.",
        "Referans farkı ve bozucu giriş değerini değiştirir.",
        "ADC geçerli aralığa kırpar ve kodlar."
      ],
      "visual": "circuit üzerindeki Rout/Rin ve AO±/AI± gerçek işlevleri temsil eder. İzole model referans farkını kaldırır; gerçek yalıtım fiziksel olarak çözülmez.",
      "graph": "trend değer değişiminin geçmişidir. Kırpılan ADC kodu aralık dışındaki gerçek değeri tek başına göstermez.",
      "controls": {
        "range": "0–10,0–5 veya ±10 V aralığı.",
        "isolated": "Modelde referans ofsetini sıfırlar.",
        "bits": "Kod çözünürlüğünü değiştirir.",
        "mode": "Kablo veya prob seçimi.",
        "percent": "AO hedefinin aralık içindeki yüzdesidir.",
        "rout": "Kaynak direnci gerilim bölücüsünde düşüm oluşturur.",
        "cable": "Toplam hat direnci AI gerilimini azaltır.",
        "rin": "Giriş empedansı arttıkça yüklenme azalır.",
        "offset": "İzole olmayan girişin referans farkını değiştirir.",
        "noise": "Sinüsoidal bozucu genliğidir."
      },
      "question": "Rin küçülürse hedef AO değişmeden AI gerilimi ne olur?",
      "answer": "Gerilim bölücüsü nedeniyle azalabilir."
    }
  },
  "sensor-lab-sen07": {
    "0": {
      "principle": "Bobin AC alan üretir; iletken hedefte girdap akımları doğar. Enerji kaybı osilatörün genliğini azaltır. Atlas bu fiziksel süreci 8 mm eşikli ideal bit ile temsil eder.",
      "phases": [
        "Bobin alanı doğar.",
        "Metal yaklaşınca girdap akımları enerji çeker.",
        "Atlas mesafe ≤8 mm olduğunda 1 gösterir."
      ],
      "visual": "Dalgalı şekil alan sembolü, hareketli hedef konum sembolüdür; gerçek alan şiddeti veya girdap akımı hesaplanmaz. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X mesafe 0–20 mm, Y bit. 8 mm’de basamak görürsün; histerezis bu atlas modelinde yoktur. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "Mesafe 9 mm’den 7 mm’ye inince?",
      "answer": "Model 0’dan 1’e geçer."
    },
    "1": {
      "principle": "İki elektrot arasında elektrik alanı vardır. Dielektrik hedef elektrik akısının dağılımını değiştirir ve etkin kapasite artabilir. Atlas yalnız 12 mm eşik bitini hesaplar.",
      "phases": [
        "Elektrotlar alan oluşturur.",
        "Hedef dielektrik etkisi oluşturur.",
        "Mesafe ≤12 mm ise atlas bit 1."
      ],
      "visual": "Paralel elektrot çizimi kondansatör benzetimidir; tank duvarı ve saçak alanı R3’te ayrıca incelenir. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "0–30 mm mesafe, 12 mm eşik. Bu eğri gerçek pF karakteristiği değil, bit eğrisidir. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "12 mm eşiğinde hedef malzemesinin εr değeri hesaplanıyor mu?",
      "answer": "Hayır; atlas sabit temsili eşiği kullanır, R2/R3 fizik modelini ayrıca aç."
    },
    "2": {
      "principle": "Verici ışık gönderir; alıcı ışık şiddetini elektrik sinyaline çevirir. Bu atlas ışık alan yüzdesini doğrudan eşikle karşılaştırır.",
      "phases": [
        "Işık hedefle kesilir veya yansır.",
        "Alıcıya ulaşan ışık değişir.",
        "Işık ≥%50 ise bit 1."
      ],
      "visual": "Düz ok ışık yoludur; optik ışın izleme ve gerçek yansıma katsayısı hesaplanmaz. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X alıcı ışık yüzdesi, Y bit. Bu deney ışıkta aktif davranışı gösterir; gerçek karanlıkta aktif seçenekleri ayrıdır. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "Işık %49’dan %51’e çıkarsa?",
      "answer": "İdeal atlas bit 1 olur."
    },
    "3": {
      "principle": "Ses darbesinin gidiş-dönüş süresi mesafe bilgisidir. Çok yakın hedeflerde vericinin sönmesi ve alıcının toparlanması ölçümü sınırlayabilir.",
      "phases": [
        "Ses hedefe gider.",
        "Yansıma geri döner.",
        "Atlas 10–100 cm arası bit 1, diğer konumlarda 0; süre 343 m/s ile gösterilir."
      ],
      "visual": "Kavisler ses dalgasını temsil eder, gerçek ses basıncı alanı hesaplanmaz. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X cm, Y bit; iki sınır nedeniyle pencere şeklindedir. Ek yankı süresi t=2d/343; R1 sıcaklık telafisini ayrıca çözer. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "5 cm yakın hedef her zaman daha iyi algılanır mı?",
      "answer": "Hayır; atlas yakın kör bölgeyi 10 cm altı olarak temsil eder."
    },
    "4": {
      "principle": "Akım taşıyan iletkende enine manyetik alan yük taşıyıcılarını saptırarak Hall gerilimi oluşturabilir. Atlas bu gerilimi değil, 30 mT eşik bitini hesaplar.",
      "phases": [
        "Manyetik alan artar.",
        "Hall elemanı sinyal üretir.",
        "Atlas alan ≥30 mT olduğunda 1."
      ],
      "visual": "Mıknatıs/eleman sembolü alan etkisini gösterir; gerçek Hall gerilimi ve yön bağımlılığı çözülmez. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X manyetik alan mT, Y bit. Manyetik alan ile mesafeyi aynı şey sanma. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "Alan 25→35 mT olursa?",
      "answer": "Atlas çıkışı 0→1 değişir."
    },
    "5": {
      "principle": "Dönen milin konum işaretlerinden darbeler üretilir; bir turdaki darbe sayısı ile devir hızının çarpımı frekanstır.",
      "phases": [
        "Mil döndükçe disk üzerindeki işaretler algılayıcıdan geçer.",
        "İşaretler okuyucunun önünden geçer.",
        "100 P/R temsili katsayıyla f=100·rpm/60."
      ],
      "visual": "Disk sembolü dönüş ilkesini temsil eder; A/B fazları burada çizilmez, SEN07B’de vardır. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X rpm, Y Hz. 600 rpm=1000 Hz; hız iki katına çıkınca frekans iki katına çıkar. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "1200 rpm için atlas frekansı?",
      "answer": "1200 devir/dakika × 100 darbe/devir ÷ 60 saniye/dakika = 2000 Hz."
    },
    "6": {
      "principle": "Basınç yüzeye kuvvet uygular; gerçek transmitter membran deformasyonunu elektriksel büyüklüğe dönüştürebilir. Atlas doğrudan 0–10 bar / 4–20 mA ölçekler.",
      "phases": [
        "Basınç yükseldiğinde membrana etki eden kuvvet büyür.",
        "Algılama elemanı tepki verir.",
        "Doğrusal akım dönüşümü oluşur."
      ],
      "visual": "Membran sembolü prensip açıklamasıdır; elastik gerilme veya gerçek piezorezistif köprü çözülmez. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X bar, Y mA. 0 bar 4 mA, 5 bar 12 mA, 10 bar 20 mA. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "4 mA basınç sensörü kopuk mu?",
      "answer": "Normal ölçümde 0 bar olabilir."
    },
    "7": {
      "principle": "Sıvı sütununun ağırlığı hidrostatik basınç yaratır. Açık tankta aynı yoğunluk için p=ρgh; farklı yoğunluk aynı yükseklikte farklı basınçtır.",
      "phases": [
        "Yükseklik artar.",
        "Taban basıncı artar.",
        "0–5 m aralık ideal 4–20 mA’ya çevrilir."
      ],
      "visual": "Tank çizgisi sıvı yüksekliğini, ek kPa değeri ρ=998 kg/m³ varsayımıyla basıncı gösterir. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X m, Y mA; ayrıca basınç kPa görünür. 2,5 m’de 12 mA; yaklaşık 24,48 kPa. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "Yoğunluk iki katına çıkarsa aynı yükseklikte basınç?",
      "answer": "İdeal hidrostatik bağıntıda iki katına çıkar; atlas sabit yoğunluk kullanır."
    },
    "8": {
      "principle": "Debi birim zamanda geçen hacimdir. Türbin, elektromanyetik veya ultrasonik debimetre farklı fiziksel ilkeler kullanabilir; atlas seçili fiziksel yöntemi çözmez.",
      "phases": [
        "Akış miktarı değişir.",
        "Gerçek cihaz bu değişimi algılar.",
        "Atlas 0–100 L/min değerini 4–20 mA’ya ölçekler."
      ],
      "visual": "Akış okları yönü temsil eder; hız profili ve türbülans hesaplanmaz. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X L/min, Y mA. 50 L/min=12 mA; boru çapı ve hız ilişkisi ayrı bir hesap gerektirir. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "Akım 12 mA ise bu atlas debisi kaç?",
      "answer": "(12−4)/16 = 0,5; 100 L/min aralığın yarısı, yani 50 L/min."
    },
    "9": {
      "principle": "Platin direnci sıcaklıkla artar. PT100’ün 0 °C’deki nominal direnci 100 Ω’dur.",
      "phases": [
        "Sıcaklık elemanın direncini değiştirir.",
        "Ölçüm akımı gerilim oluşturur (atlas direnç gösterir).",
        "Direnç sıcaklık eğrisiyle yorumlanır."
      ],
      "visual": "Zikzak direnç sembolü; gerçek sıcaklık geçişi ve öz ısınma bu atlas modelinde yoktur. Sinyal ve referans hatlarının opaklığı bağlantı durumudur; arızada ölçüm noktası gizlenir.",
      "graph": "X °C, Y Ω. R=100(1+0,0039083T−0,0000005775T²), 100 °C≈138,51 Ω. Eğri ideal modelin tamamıdır; hareketli nokta anlık giriş/çıkışı gösterir, bağlantı kesilince fiziksel büyüklük kaybolmaz.",
      "controls": {
        "kind": "Fiziksel algılama ilkesini ve giriş birimini değiştirir.",
        "x": "Seçili sensörün fiziksel girişini değiştirir.",
        "wire": "Sinyal hattını söker veya bağlar.",
        "ref": "Referans hattını söker veya bağlar.",
        "fault": "Eğitim arızası nedeniyle ölçümü geçersiz kılar."
      },
      "question": "100 Ω neden 100 °C değildir?",
      "answer": "PT100 adı 0 °C nominal direncini belirtir."
    }
  },
  "sensor-lab-sen07b": {
    "encTab": {
      "principle": "A/B darbe dizisinin sırası yönü, kenar sayısı yer değiştirmeyi belirtir. Z tur referansıdır.",
      "phases": [
        "Disk bir yönde dönerken 00→10→11→01→00 sırası oluşur.",
        "Yön terslenirse sıra ters döner.",
        "×1, ×2, ×4 farklı sayıda kenar sayar.",
        "A/B kabloları yer değiştirirse algılanan yön terslenebilir; iki bit birden değişirse atlanan kenar hatası oluşur."
      ],
      "visual": "Disk ve A/B/Z kanalları faz ilişkisini gösterir. Z her tur işareti, tek başına mutlak konum değildir.",
      "graph": "Zaman ekseninde A/B faz kayması yön bilgisi verir; Z işareti seyrektir. PPR ile kenar çarpanını ayır. A yeşil, B mavi, Z amber; son 32 örnekte boşluk geçersiz/bilinmeyen değerdir.",
      "controls": {
        "ppr": "Bir tur başına darbe sayısı.",
        "mode": "×1/2/4 sayılan kenar seçimi.",
        "rpm": "Devir frekansını belirler.",
        "cw": "İleri dönüş.",
        "ccw": "Ters dönüş.",
        "rev": "Yönü değiştirir.",
        "run": "Deneyi çalıştırır.",
        "reset": "Deney sayaçlarını sıfırlar.",
        "skip": "Atlanan geçişi gösterir.",
        "swap": "A/B girişini değiştirerek yön algısını tersler.",
        "ready": "Hazır bağlantı.",
        "clear": "Bağlantıları temizler."
      },
      "question": "1000 P/R ve 600 rpm ×4 için kenar hızı?",
      "answer": "Darbe frekansı 10 kHz, kenar sayma hızı 40 kHz."
    },
    "indTab": {
      "principle": "Histerezis, açma ve bırakma eşiklerinin farklı olmasından doğan durum hafızasıdır.",
      "phases": [
        "Hedef algı yüzeyine yaklaşır.",
        "Açma mesafesine gelince aktif olur.",
        "Uzaklaşırken önceki durum korunur.",
        "Bırakma mesafesinde pasif olur."
      ],
      "visual": "Sensör, hedef ve gösterge akım yolu ile fiziksel algıyı ayrı gösterir. 10–30 V besleme aralığı bu eğitim modeline aittir.",
      "graph": "Model çelik için 4 mm ON, 4,2 mm OFF; malzeme katsayısı her ikisini değiştirir. Aradaki bölgede önceki durum önemlidir. Yeşil sürekli çizgi uzaklaşma, mavi kesikli çizgi yaklaşma; sarı bant histerezis, kahverengi imleç mesafedir.",
      "controls": {
        "distance": "Mesafe; önceki durum nedeniyle aynı mesafede iki sonuç olabilir.",
        "material": "Temsili algılama katsayısını değiştirir.",
        "voltage": "Besleme yeterliliğini değiştirir.",
        "ready": "Uygun örnek kablolama.",
        "clear": "Kablo yollarını kaldırır."
      },
      "question": "Çelik hedef 4,1 mm’de kesin aktif midir?",
      "answer": "Hayır. Önceden açılmışsa aktif kalabilir; yaklaşırken henüz açılmamıştır."
    }
  },
  "sensor-lab-sen08-legacy": {
    "default": {
      "principle": "PLC fiziksel gerilimleri sonlu hız ve eşiklerle işler; ADC, filtre, optokuplör ve HSC farklı katlardır.",
      "phases": [
        "ADC analog değeri kodlar.",
        "Filtre zaman içinde değişim hızını sınırlar.",
        "Optik giriş akım ve eşiğe göre bit üretir.",
        "HSC hızlı kenarları sayar; frekans sınırı vardır."
      ],
      "visual": "ADC/CPU/DAC şeması dönüşüm; filtre eğrisi zaman; giriş LED’i optik durum; HSC tablosu frekans değerlendirmesidir.",
      "graph": "Filtre grafiğinde büyük τ daha yavaş tepki demektir. ADC basamağını bit, HSC frekansını PPR ve rpm belirler.",
      "controls": {
        "v": "ADC gerilimi.",
        "range": "Unipolar/bipolar aralık.",
        "bits": "Kod çözünürlüğü.",
        "step": "Filtre giriş adımı.",
        "tau": "Filtre zaman sabiti.",
        "dt": "Örnekleme adımı.",
        "iv": "Opto giriş gerilimi.",
        "ir": "Seri direnç.",
        "wire": "Giriş yolu.",
        "rpm": "Mil hızı ve yön.",
        "ppr": "Tur başına darbe.",
        "mode": "Kenar sayım çarpanı.",
        "limit": "Frekans kapasitesi."
      },
      "question": "Filtreyi büyütmek HSC kayıp kenarlarını düzeltir mi?",
      "answer": "Hayır; farklı katlardır. Filtre gecikme ekleyebilir, HSC kapasitesi ayrı değerlendirilir."
    }
  },
  "sensor-lab-sen08b": {
    "raw": {
      "principle": "Ham sayı, ADC’nin ve PLC modül ölçeğinin dijital temsilidir; her 16 bit değer gerçek proses bilgisi değildir.",
      "phases": [
        "Analog giriş aralığı belirlenir.",
        "Nominal aralık 0 veya −27648 ile +27648 arasında kodlanır.",
        "Alt/üst aralık, taşma ve kopukluk ayrı sınıflandırılır.",
        "Yalnız nominal değer mühendislik aralığına dönüştürülür."
      ],
      "visual": "AI→INT→SCALE zincirini izle. INT kodunun işaretli oluşu ve HEX görünümü farklı yazımlardır.",
      "graph": "4–20 mA modelinde 12 mA→13824; 0–100 aralıkta 50. Özel durum kodları normal ölçeklenmez.",
      "controls": {
        "range": "Modülün sinyal aralığı.",
        "signal": "Elektriksel giriş.",
        "emin": "Mühendislik alt sınırı.",
        "emax": "Mühendislik üst sınırı."
      },
      "question": "32767 her zaman en büyük proses değeri midir?",
      "answer": "Hayır, modelde overflow veya kopukluk kodu olabilir."
    },
    "alias": {
      "principle": "Örnekleme yalnız belirli anlarda sinyali görür; bu yüzden farklı frekanstaki sinyaller aynı örnek dizisini üretebilir.",
      "phases": [
        "Sürekli sinyal salınır.",
        "PLC fs aralığında örnek alır.",
        "Örnekler düşük frekans gibi görünebilir.",
        "Nyquist koşulu ve anti-alias filtre gerekebilir."
      ],
      "visual": "Plot üzerinde sürekli eğri ve örnek noktaları ayrı izlenir; noktalar arasındaki gerçek davranış bilinmez.",
      "graph": "17 Hz sinyal ve 20 Hz örnekleme ile alias 3 Hz olur. Örnek dizisi tek başına gerçek frekansı kanıtlamaz.",
      "controls": {
        "freq": "Gerçek giriş frekansı.",
        "fs": "Örnekleme frekansı."
      },
      "question": "17 Hz sinyal fs=20 Hz’de hangi alias görülür?",
      "answer": "3 Hz; |17−20|."
    },
    "do": {
      "principle": "PNP/NPN çıkış yük akımının hangi besleme yönünden anahtarlanacağını belirler.",
      "phases": [
        "Besleme ve ortak uçlar bağlanır.",
        "Komut aktif olur.",
        "PNP yükü +24 V’a, NPN 0 V’a doğru anahtarlar.",
        "Uygun yükte akım oluşur, aşırı akım ayrı hata durumudur."
      ],
      "visual": "circuit üzerindeki terminal bağlantılarını izle; bypass ve kısa devre geçerli yük yolu değildir.",
      "graph": "Akım yaklaşık 24/(R+0,6) A; model 500 mA üstünü aşırı yük sayar. Gerçek modül katalog sınırı ayrıca kontrol edilir.",
      "controls": {
        "kind": "PNP/NPN topoloji.",
        "cmd": "Çıkış komutu.",
        "load": "Yük direnci, azaldıkça akım artar."
      },
      "question": "Yük direnci yarıya inerse akım ne olur?",
      "answer": "İdeal kaynakta yaklaşık iki kat artar; sınır aşılabilir."
    },
    "di": {
      "principle": "Optokuplörde giriş akımı LED’i aydınlatır, alıcı lojik eşik üretir.",
      "phases": [
        "Gerilim LED ileri düşümünü aşar.",
        "Seri direnç akımı sınırlar.",
        "Yeterli gerilim ve akımda bit 1, düşük değerlerde 0, arada belirsiz olabilir."
      ],
      "visual": "LED ışığı optik izolasyonu temsil eder; modelde 1,2 V düşüm ve örnek eşikler vardır.",
      "graph": "24 V, 3800 Ω ile yaklaşık 6 mA. Gerilim ve akım koşulları birlikte kontrol edilir.",
      "controls": {
        "diV": "Giriş gerilimi.",
        "diR": "Akım sınırlayan direnç."
      },
      "question": "Ara bölgede bit kesin 0 veya 1 midir?",
      "answer": "Hayır; model undefined durumunu ayrı gösterir."
    },
    "hsc": {
      "principle": "Hızlı sayaç CPU’nun sıradan taramasından daha hızlı giriş darbelerini donanımsal yakalamayı amaçlar; kapasitesi sonludur.",
      "phases": [
        "Mil darbe frekansı üretir.",
        "Kenar sayım modu toplam sayaç hızını belirler.",
        "Model frekansı 80/100 kHz kanal sınırıyla karşılaştırır."
      ],
      "visual": "HSC ekranında frekans ve sayaç artış hızı farklı büyüklüklerdir; negatif rpm yönü gösterir.",
      "graph": "f=|rpm|·PPR/60; ×4 counts=4f. Limit modelde giriş frekansına uygulanır, counts değerine değil.",
      "controls": {
        "ppr": "Tur başına darbe sayısı.",
        "rpm": "Mil hızı.",
        "quad": "×4 A/B kenar sayım seçimi."
      },
      "question": "1000 PPR ve 6000 rpm’de giriş frekansı?",
      "answer": "100 kHz. Model quadrature için 80 kHz sınırını aşar."
    }
  },
  "sensor-lab-sen14": {
    "tab-conveyor": {
      "principle": "Fotoelektrik bariyer fiziksel kesintiyi algılar, ama PLC sadece örnek anlarında giriş durumunu okur. Bu nedenle doğru çalışan sensör de kısa darbeyi PLC’ye kaybettirebilir.",
      "phases": [
        "Kutu ışın hizasına gelmeden alıcı ışık alır.",
        "Kutu bariyeri keser; süre L/v olur.",
        "Kesinti tepki gecikmesinden uzunsa sensör darbesi oluşur.",
        "PLC tarama noktası darbe aralığına düşerse 1 örneği yakalanır; düşmezse olay kaçırılır."
      ],
      "visual": "Turuncu kutu ve makaralar taşıma hareketidir. Turkuaz kesikli ışın alıcıya ulaşır, turuncu kesik çizgi engellenmiş ışındır. Verici üzerindeki yeşil LED sensör çıkışı, PLC üzerindeki yeşil LED tutulan son DI örneğidir.",
      "graph": "Yatay eksen ms. Turuncu hedef darbesi fiziksel kesinti, turkuaz sensör darbesi gecikmiş çıkış, içi dolu noktalar PLC 1 örnekleridir. Kırmızı imleç o anı gösterir; tüm deney sonucu ile anlık DI’yi karıştırma.",
      "controls": {
        "width": "Kutu uzunluğu arttıkça ışık kesinti süresi uzar.",
        "speed": "Bant hızı arttıkça aynı kutu daha kısa süre ışığı keser.",
        "delay": "Kesinti bu süreyi aşmıyorsa model darbe üretmez.",
        "scan": "PLC örnekleri arasındaki süre; büyürse kısa darbeyi kaçırma olasılığı artar.",
        "phase": "Örneklerin başlangıç kayması; fiziksel darbeyi değiştirmez.",
        "seek": "Animasyonun fiziksel zamanını seçer."
      },
      "question": "30 mm kutu 2 m/s hızla geçerse kesinti kaç ms? 20 ms taramada garanti var mı?",
      "answer": "15 ms. Tepki gecikmesi <15 ms ise darbe oluşur; 20 ms taramada faza bağlı yakalama vardır, garanti yoktur."
    },
    "tab-ultra": {
      "principle": "Ultrasonik sensör mesafeyi doğrudan cetvelle ölçmez; sesin iki yönlü uçuş süresini ses hızıyla çarpar.",
      "phases": [
        "TX ses darbesi gönderir.",
        "Dalga hedefe gider; ortam sıcaklığı ses hızını etkiler.",
        "Yankı geri döner, alıcı geçerli yankıyı arar.",
        "Kör bölgede veya yankı yokken sonuç üretilmez; telafi doğru ses hızını kullanır."
      ],
      "visual": "Turkuaz kavis giden ses, amber kavis dönen yankıdır. Sarı bölge 15 cm örnek kör bölgedir. Hedef çizgisi fiziksel mesafeyi, ok benzeri dalga kavisleri yönü temsil eder; genlik ve gerçek saçılma hesaplanmaz.",
      "graph": "TX gönderim darbesi turkuaz, RX yankısı amber, kırmızı imleç zaman; sarı bant blanking süresidir. Yatay eksen ms; iki yönlü uçuşta d=c·t/2.",
      "controls": {
        "distance": "Hedef mesafesi arttıkça uçuş süresi artar.",
        "temp": "Sıcaklık arttıkça model ses hızı artar; aynı mesafede süre azalır.",
        "comp": "Doğru sıcaklıkla c hesaplanır, kapalıyken 20 °C referansı kullanılır.",
        "echo": "Yankı gelmezse ölçüm geçersizdir.",
        "seek": "Gidiş veya dönüş fazını seçer."
      },
      "question": "Sıcak hava, telafi kapalı iken mesafe okumasını hangi yöne kaydırır?",
      "answer": "Gerçek c yükselir, uçuş kısalır; sabit 20 °C c değeriyle hesaplanan mesafe daha küçük olur."
    }
  },
  "sensor-lab-sen14r2": {
    "inductive": {
      "principle": "Bobin, alternatif akımla değişken manyetik alan oluşturur. İletken hedefte oluşan girdap akımları osilatörden enerji çeker; bu, elektriksel olarak ilave kayıp gibi görünür. Model gerçek elektromanyetik alan çözümü değil, eşdeğer kayıp ve genlik hesabıdır.",
      "phases": [
        "Uzakta: kuplaj küçük, osilatör genliği büyük.",
        "Hedef yaklaşır: eşdeğer kayıp üstel artar.",
        "Enerji kaybı genliği azaltır, S=1−genlik artar.",
        "S 0,35 eşiğini geçince açar; uzaklaşırken 0,25 sınırına kadar açık kalır."
      ],
      "visual": "Altın renkli şeritler bobin sarımı, gri merkez ferrit nüve, turkuaz elipsler temsili alan, hedefte amber kapalı izler girdap akımlarıdır. Hedef rengi aynı kalsa bile seçilen malzeme katsayısı değişir. Üst yeşil lamba ON eşiğini, orta amber lamba OFF eşiğini, alt turkuaz lamba çıkışı gösterir.",
      "graph": "X mesafe mm, Y normalize değer. Turkuaz S eğrisi yaklaşınca yükselir, amber genlik eğrisi düşer; toplamları 1’dir. Kesikli ON/OFF çizgileri iki eşiktir. Kırmızı çizgi anlık mesafeyi işaretler. Alan çizgilerinin parlaklığı gerçek tesla değeri değildir.",
      "controls": {
        "inductive-controls-material": "Çelik 1, alüminyum 0,55, pirinç 0,35, plastik 0 kuplaj katsayısı; üretici menzil değeri değildir.",
        "inductive-controls-decay": "Sönüm uzunluğu arttıkça uzak mesafede kayıp daha yavaş azalır.",
        "inductive-controls-distance": "Hedef uzaklığını hareket koluna göre ayarlar.",
        "seek": "Yaklaşma veya uzaklaşma kolunu seçer."
      },
      "question": "Plastik seçildiğinde alan çizgisi görünse bile çıkış neden pasif?",
      "answer": "Plastik katsayısı 0 olduğundan kayıp 0, genlik 1, S 0. Görsel alan sensörün varlığını temsil eder, algı oluştuğunu değil."
    },
    "capacitive": {
      "principle": "Kapasite, elektrotlar arasındaki elektrik alanında depolanabilen yükün gerilime oranıdır. Dielektrik hedef etkili kapasiteyi değiştirir. Bu model hava aralığı ve dielektrik katmanı seri kabul eder.",
      "phases": [
        "Elektrotlar elektrik alanı oluşturur.",
        "Hedefin εr değeri büyüdükçe etkin elektriksel kalınlık küçülür.",
        "C ile aynı geometrinin hava kapasitesi arasındaki fark ΔC büyür.",
        "S=ΔC/(ΔC+2) karşılaştırma büyüklüğüne dönüşür."
      ],
      "visual": "İki açık renkli dikey plaka elektrot, turkuaz kavisler temsili elektrik alanı, hedef içindeki sıvı seviyesi görsel doluluktur. Alan, gerçek saçak alan hesabı değildir.",
      "graph": "X mesafe mm, Y normalize sinyal ve kapasite. Turkuaz S, amber normalize kapasite; kırmızı mesafe imleci ve kesikli iki eşik. εr=1’de ΔC sıfırdır.",
      "controls": {
        "capacitive-controls-er": "Bağıl geçirgenliği artırmak dielektrik katmanın etkin kalınlığını azaltır.",
        "capacitive-controls-distance": "Hava aralığını değiştirir.",
        "capacitive-controls-fill": "Yalnız sıvı çiziminin yüksekliğini değiştirir; R2 kapasite hesabına girmez. R3 tank modeli gerçek ıslak alanı hesaplar.",
        "seek": "Anlık mesafeyi değiştirir."
      },
      "question": "Yalnız R2 doluluk kaydırıcısı değiştirilirse ΔC değişir mi?",
      "answer": "Hayır. R2’de yalnız görsel; R3’te doluluk fiziksel hesaba girer."
    },
    "hysteresis": {
      "principle": "Eşik çevresinde küçük titreşimlerin sürekli açma-kapama üretmemesi için iki farklı sınır kullanılır. Aynı anlık sinyalde çıkış geçmiş harekete bağlıdır.",
      "phases": [
        "0–3 s hedef 24 mm’den 0’a yaklaşır.",
        "S≥0,35 ilk açma koşulu.",
        "3–6 s hedef uzaklaşır, S>0,25 iken açık kalır.",
        "S≤0,25 bırakma koşulu."
      ],
      "visual": "Hedefin konumu fiziksel mesafedir. İki eşik göstergesi ve çıkış ışığı farklı anlam taşır.",
      "graph": "X zaman s, Y göreli sinyal. İlk/ikinci yarı yaklaşma/uzaklaşma; eşikler yatay kesikli. Açma ve bırakma mesafelerini metriklerde karşılaştır.",
      "controls": {
        "hysteresis-controls-kind": "Algılama modelini değiştirir.",
        "hysteresis-controls-material": "Endüktif kuplajı değiştirir.",
        "hysteresis-controls-er": "Kapasitif dielektrik etkisi.",
        "hysteresis-controls-decay": "Endüktif sönüm uzunluğu.",
        "seek": "Hareket yönü ve anlık eşik geçmişi."
      },
      "question": "S=0,30 iken çıkış kesin 1 mi?",
      "answer": "Hayır. Yaklaşma kolunda henüz 0, uzaklaşmada önce açıldıysa 1 olabilir."
    },
    "analog": {
      "principle": "Fiziksel sensörün tepki hızı sonludur. Prosesin adım değişimi anında olurken eleman çıkışı yeni değere üstel yaklaşır.",
      "phases": [
        "1 s öncesi başlangıç değeri.",
        "1 s’de hedef değer değişir.",
        "Sensör τ ile yavaşça yaklaşır.",
        "Zero/span akım dönüşümünü düzeltir; 4–20 mA sınırına kırpılır; açık devrede çıkış tanımsızdır."
      ],
      "visual": "Tank ve sinyal göstergeleri proses ve sensör tepkisini ayırır; kablo yolunun kesilmesi iç fiziksel tepkiyi durdurmaz.",
      "graph": "X zaman s, Y normalize değer. Gri kesikli istek, turkuaz filtrelenmiş sensör, amber akım eşdeğeri. Kırmızı zaman imleci; %95 yerleşme yaklaşık 1+3τ.",
      "controls": {
        "analog-controls-initial": "Adım öncesi seviye.",
        "analog-controls-target": "1 s sonrası hedef.",
        "analog-controls-tau": "Zaman sabiti, artınca tepki yavaşlar.",
        "analog-controls-zero": "Sabit yüzde ofseti.",
        "analog-controls-span": "Kazanç düzeltmesi.",
        "analog-connected": "Ölçüm yolu; kopuklukta akım yok.",
        "seek": "Adımdan önce veya sonra zaman seçer."
      },
      "question": "τ iki katına çıkarsa son hedef değişir mi?",
      "answer": "İdeal fiziksel son hedef aynı, yaklaşma daha yavaştır; kalibrasyon ve kırpma ayrı etkiler."
    }
  },
  "sensor-lab-sen14r3": {
    "h": {
      "principle": "R2’nin iki eşikli modelini zaman boyunca birlikte izlemek, histerezisin fiziksel sinyal ve lojik çıkış farkını görünür kılar.",
      "phases": [
        "0–3 s yaklaşma: mesafe azalır, S artar.",
        "ON eşiği geçilince çıkış 1.",
        "3–6 s uzaklaşma: S azalır, çıkış bir süre 1 kalır.",
        "OFF eşiğine gelince çıkış 0."
      ],
      "visual": "Sarı fiziksel bant iki eşik mesafesi farkıdır, gerçek alan hacmi değildir. Hareket yönü ile ON/OFF ışığını birlikte takip et.",
      "graph": "Gri mesafe/24 mm, turkuaz S, amber dijital çıkış. Yeşilimsi ilk zaman bandı yaklaşma, amber ikinci bant uzaklaşmadır; kırmızı çizgi zaman.",
      "controls": {
        "p-kind": "Endüktif veya kapasitif model.",
        "p-material": "Endüktif kuplaj.",
        "p-er": "Kapasitif geçirgenlik.",
        "p-decay": "Endüktif sönüm uzunluğu.",
        "seek": "0–6 s hareket fazı."
      },
      "question": "ON ve OFF mesafelerinin farkı neyi gösterir?",
      "answer": "Histerezis genişliğini; aynı mesafede geçmişe bağlı durum olabilir."
    },
    "c": {
      "principle": "Dıştan kapasitif seviye sensöründe hava boşluğu, yalıtkan duvar ve tank ürünü seri dielektrik katmanlarıdır. Etkin yüzeyin kuru ve ıslak bölgeleri paralel kapasite gibi toplanır.",
      "phases": [
        "Tank boş: etkin yüzey kuru, C kuru referansa eşit.",
        "Seviye montajın 8 yüzde puan altını geçince yüzey kısmen ıslanır.",
        "Islanan oran arttıkça ürünün εr etkisi ΔC’yi büyütür.",
        "Montajın 8 puan üstünde yüzey tamamen ıslak; boşalmada ters sıra."
      ],
      "visual": "Turkuaz alan yolları temsili, yarı saydam tank duvarı seri dielektrik, sarı çerçeve %16 yüksekliğindeki etkin ayak izi. Su mavi, yağ amber, tahıl desenli, hava saydamdır. Yeşil algı lambası S≥0,35 sonucudur.",
      "graph": "X zaman 0–10 s, Y normalize değer. Gri doluluk, amber etkin ıslak alan, turkuaz sinyal. 5 s’de doluluk tepeye gelir. Islak alanın eğimi yalnız montaj çevresinde değişir; S aynı hızda değişmek zorunda değildir.",
      "controls": {
        "p-product": "Su 78, yağ 2,2, tahıl 3,5, hava 1 temsili εr; daha yüksek fark daha büyük ΔC.",
        "p-wall": "Duvar kalınlığı seri elektriksel mesafeyi büyütür.",
        "p-gap": "Hava aralığı arttıkça kapasite ve fark azalır.",
        "p-mount": "Sensör yüksekliğini değiştirir, dolumda algı zamanını kaydırır.",
        "seek": "Dolum veya boşalma konumunu seçer."
      },
      "question": "Montaj %50 iken seviye %46 ise etkin alan ne kadar ıslak?",
      "answer": "Alt sınır %42, toplam %16; (46−42)/16=%25."
    },
    "a": {
      "principle": "Ölçüm zincirinde fiziksel sensör gecikmesi ve PLC dijital filtresi ayrı zaman sabitleridir. Elektriksel bozucular ham ölçüme eklenir; filtre gürültüyü azaltırken gecikme getirir.",
      "phases": [
        "1 s’de proses adımı, sensör τ ile izler.",
        "3 Hz ve 11 Hz bozucular ham sinyale eklenir.",
        "PLC 20 ms aralıklarla örnekler, EMA filtre hesaplar.",
        "Kopuk devrede fiziksel model içte sürer, akım ve ölçüm grafikleri kaldırılır."
      ],
      "visual": "Mavi tank seviyesi fiziksel sensör değeri, amber ham sinyal ekranı bozucu dahil yüzde, amber kablo sinyal yolu, turkuaz PLC ekranı filtreli sonuçtur. Filtreli mA fiziksel kablo akımı değil sayısal eşdeğerdir.",
      "graph": "Gri ideal sensör, amber ham, turkuaz filtreli eğri. Boyalı bant deterministik bozucu genlik toplamından hesaplanan sınır, istatistiksel güven aralığı değil. Kırmızı imleç zamanı gösterir.",
      "controls": {
        "p-initial": "Adım öncesi proses.",
        "p-target": "Adım sonrası hedef.",
        "p-tau": "Fiziksel sensör zaman sabiti.",
        "p-filter": "PLC filtresinin zaman sabiti; 0 ise atlanır.",
        "p-noise": "3 Hz bozucu genliği.",
        "p-interference": "11 Hz bozucu genliği.",
        "p-connected": "Ölçüm yolunun sürekliliği.",
        "seek": "Örnek zamanı."
      },
      "question": "Filtre τf artınca ham akım da düzgünleşir mi?",
      "answer": "Hayır. PLC filtresi ham kablo sinyalini değil, dijital sonuç eğrisini değiştirir; tepki yavaşlar."
    }
  }
};if(typeof module==="object"&&module.exports)module.exports=data;else root.SEN25EduContent=data;})(globalThis);
