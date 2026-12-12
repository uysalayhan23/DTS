/* R28, existing model teaching; no solver changes. */
(()=>{const data={
  "sensor-lab-sen14r11": {
    "controls": {
      "mode": "Ölçüm yöntemini değiştirir; aynı Pt elemanında farklı kablo düşümleri hesaba girer.",
      "ambient": "Isıl modelin hedef ortam sıcaklığı.",
      "a": "Kuvvet hattı Ra; akım geçerse gerilim düşümü oluşur.",
      "b": "Ortak dönüş Rb; iki uyartımlı düzende toplam akımı taşır.",
      "c": "Telafi hattı Rc; Ra ile farkı çift uyartım hatasını belirler.",
      "exc": "Uyartım akımı; güç I²R ile artar.",
      "bridge": "Köprü gerilimi; bölücü gerilimi ve öz ısınmayı etkiler.",
      "theta": "Öz ısınmanın sıcaklık artışına dönüşümü (°C/mW).",
      "tau": "Isıl tepkinin hızı; termokuplda CJC sensörünün gecikmesi.",
      "open": "Elektriksel yol kopuk; sonuç geçersiz, ısıl süreç devam edebilir.",
      "hot": "Sıcak birleşim sıcaklığı.",
      "cold": "Klemens sıcaklığı değişiminin hedefi.",
      "bias": "CJC sensöründe yapay ölçüm ofseti.",
      "cjc": "Soğuk uç düzeltmesini etkinleştirir.",
      "reverse": "Termokupl uçlarını ters yorumlar; EMK işareti değişir.",
      "time": "Grafikteki zaman imleci; 0–400 örnek, 20 saniyelik deney."
    },
    "lessons": {
      "current2": {
        "title": "İki telli PT100: kablo direnci ölçüme eklenir",
        "teach": "Sabit akım hem Pt elemanından hem iki kuvvet telinden geçer. Ölçülen toplam direnç Rpt+Ra+Rb olur. Yüksek sıcaklık ile ek tel direnci aynı yönde etki edebilir.",
        "terminals": "Akım kaynağı → Ra → Pt → Rb → dönüş. Aynı iki uç gerilimi de algılar.",
        "visual": "Turuncu Ra ve açık mavi Rb çizgilerinin hareketli izleri akım yoludur. Grafikte gri ortam, turuncu Pt elemanı, turkuaz ölçülen sıcaklık; kırmızı çizgi zaman imleci, yatay s, düşey °C.",
        "experiment": "Sabit zamanda Ra artır; Pt direncini ve okunan sıcaklığı karşılaştır. Sonra 4 telli Kelvin seç.",
        "question": "Her iki kablo 2 Ω ise ölçülen dirence kaç Ω eklenir?",
        "answer": "4 Ω; gerçek Pt direnci değişmeden okuma artabilir."
      },
      "current3": {
        "title": "Üç telli PT100: çift uyartım ve telafi",
        "teach": "İdeal eşit iki uyartımda Rölç=Rpt+Ra−Rc. Ortak dönüş iki akımı taşır. Telafi, eşit hat düşümlerine bağlıdır; üç tel tek başına hatasızlık sağlamaz.",
        "terminals": "Ra kuvvet, Rc telafi, Rb ortak dönüş. Rc üzerindeki düşüm ölçüm denkleminde çıkarılır.",
        "visual": "Turuncu ve yeşil hatlar ayrı uyartımları, mavi hat dönüşü gösterir. Çizgiler bağlantı eşdeğeridir, renkler üretici pin standardı değildir. Grafikte Pt ve ölçüm farkı kablo telafisi ile değişir.",
        "experiment": "Ra ve Rc eşitle; sonra Rc değerini artır. Okuma ile fiziksel Pt sıcaklığının ayrışmasını incele.",
        "question": "Ra=2 Ω, Rc=3 Ω iken ideal telafi kalanı nedir?",
        "answer": "−1 Ω. Ölçülen direnç Pt direncinden düşük olur."
      },
      "kelvin": {
        "title": "Dört telli Kelvin: kuvvet ve algılama uçları",
        "teach": "İdeal yüksek empedanslı gerilim ölçümü algılama tellerinden akım çekmez. Kuvvet hatlarındaki gerilim düşümü Pt üzerindeki gerilime eklenmez; uyartım öz ısınması devam eder.",
        "terminals": "Ra/Rb akım taşır; S+ ve S− Pt uçlarında gerilim algılar, modelde 0 mA.",
        "visual": "Hareketli iz kuvvet hatlarındadır. Sense hatları hareketsizdir; bu bağlantının kopuk olduğu anlamına gelmez. Turkuaz ölçüm ve turuncu fiziksel Pt eğrileri öz ısınma nedeniyle ortamdan ayrılabilir.",
        "experiment": "Ra artır ve sabit imleçte ölçümü karşılaştır; sonra uyartımı artır.",
        "question": "Kelvin yöntemi öz ısınmayı ortadan kaldırır mı?",
        "answer": "Hayır. Akım Pt elemanından geçmeye devam eder; I²R gücü vardır."
      },
      "bridge2": {
        "title": "İki telli Wheatstone: gerilim bölücüsü",
        "teach": "Köprüde iki kol gerilimi karşılaştırılır; Pt ve seri tel dirençleri bölücünün dengesini değiştirir. Bölücü doğrusal değildir.",
        "terminals": "Besleme üst düğüm, dönüş alt düğüm, orta uçlar fark gerilimi algılar; Ra ve Rb Pt koluna eklenir.",
        "visual": "Direnç blokları kahverengi, hatlar turuncu/mavi; köprü orta düğümlerinin farkı ölçümün temelidir. Zaman grafiğinde gerçek Pt ile çıkarılan sıcaklığı karşılaştır.",
        "experiment": "Ra artır; ardından köprü beslemesini değiştirerek öz ısınmayı gözle.",
        "question": "Köprü çıkışının sıfır olması 0 Ω anlamına gelir mi?",
        "answer": "Hayır, iki orta düğüm eşit potansiyeldedir; dirençler sıfır değildir."
      },
      "bridge3": {
        "title": "Üç telli Wheatstone: denge noktasında telafi",
        "teach": "Üçüncü algılama hattı kablo düşümlerini köprü kollarında dengelemeye yardım eder. Bu modelde tam telafi eşit kablolar ve denge noktasıyla sınırlıdır.",
        "terminals": "Köprü beslemesi, dönüş, Sense orta düğümü; ideal Sense akımı sıfır.",
        "visual": "Yeşil Sense hattında akım izi yoktur. Ölçüm eğrisi köprü ters dönüşümünün sonucudur; fiziksel sıcaklık ayrı eğridir.",
        "experiment": "Ra ve Rb değiştir; sabit sıcaklıkta köprü okumasını karşılaştır.",
        "question": "Eşit kablo her sıcaklıkta tam telafi demek midir?",
        "answer": "Hayır, köprü oranları denge noktasından uzaklaşınca artık hata oluşabilir."
      },
      "tc": {
        "title": "Termokupl: fark EMK’si ve soğuk uç",
        "teach": "Termokupl gerilim üretir; ideal EMK E(Thot)−E(Tcold). CJC, ölçülen fark EMK’sine klemens sıcaklığından hesaplanan EMK’yi ekler. Sıcaklığı fiziksel olarak değiştirmez.",
        "terminals": "Farklı alaşımlar sıcak birleşimde birleşir. +/− girişler gerilim algılar; CJC sensörü klemens sıcaklığını ölçer.",
        "visual": "Sarımsı ve mavi hatlar alaşım/polariteyi ayırır; ters polaritede renk sırası değişir. Gri klemens, mor CJC, turuncu sıcak birleşim, turkuaz okuma; kırmızı zaman imleci.",
        "experiment": "CJC etkin iken klemens sıcaklığını değiştir; sonra CJC kapat veya polariteyi tersle.",
        "question": "Klemens ısındığında CJC neden gerekir?",
        "answer": "Fark EMK azalır; gerçek sıcak birleşim sabit kalsa bile düzeltmesiz okuma değişir."
      }
    }
  },
  "sensor-lab-sen14r12": {
    "controls": {
      "temp": "Pt gerçek sıcaklığı; elektriksel hata ile karıştırma.",
      "exc": "İki nominal uyartımın büyüklüğü.",
      "mismatch": "I1/I2 göreli eşleşme hatası; kablo telafisi bozulabilir.",
      "drift": "Ortak uyartım değişimi; sinyal ve referans birlikte etkilenir.",
      "a": "Ra kaynak teli.",
      "b": "Rb ortak dönüş.",
      "c": "Rc telafi teli.",
      "refNom": "Nominal referans direnci; oranı ölçekler.",
      "tol": "Gerçek referans direncinin nominalden farkı.",
      "bits": "ADC kod basamaklarının sayısı.",
      "open": "Kopuk devre; geçerli kod/okuma yok.",
      "hot": "Sıcak birleşim.",
      "junction": "Uzatma alaşımı geçiş sıcaklığı.",
      "mean": "Klemenslerin ortalama sıcaklığı.",
      "gradient": "Pozitif/negatif klemens sıcaklık farkı.",
      "tau": "CJC gecikmesi.",
      "location": "CJC sensörünün klemensler arasındaki konumu.",
      "preset": "Uzatma alaşımının model seçimi.",
      "deltaP": "Pozitif ek Seebeck katsayısı.",
      "deltaN": "Negatif ek Seebeck katsayısı.",
      "cjc": "CJC düzeltmesini açar.",
      "time": "20 s deneyin örnek imleci."
    },
    "lessons": {
      "rtd": {
        "title": "Ratiometrik ADC: ortak akım hatasını ayır",
        "teach": "Vsig ve Vref aynı ortak uyartımdan türediğinde oran ortak ölçek hatasını azaltır. Referans toleransı, akım eşleşmesi ve ADC nicemlemesi kalır.",
        "terminals": "I1/I2 kaynak ve telafi uçları; Vsig ölçüm girişi, Vref ADC referansı. Rref akım-gerilim dönüşümü yapar.",
        "visual": "Gri gerçek Pt, turuncu nominal akım hesabı, turkuaz oran ADC; kırmızı çizgi aynı zamandaki değerleri seçer. Zaman s, değer °C; hata grafiği farkı gösterir.",
        "experiment": "Eşleşmeyi sıfırla, drift değiştir; ardından toleransı veya bit sayısını değiştir ve hata izle.",
        "question": "Oran ölçümü Rref toleransını da kendiliğinden yok eder mi?",
        "answer": "Hayır. Referans direncinin gerçek değeri oranın ölçeğini belirler."
      },
      "tc": {
        "title": "Uzatma alaşımı ve izotermal olmayan klemens",
        "teach": "CJC tek sıcaklığı temsil eder. İki farklı klemens sıcaklığı ve uyumsuz uzatma alaşımı ek termoelektrik gerilim oluşturabilir; tek CJC ölçümü bunları her durumda düzeltemez.",
        "terminals": "Sıcak birleşim → uzatma başlangıcı → ayrı + ve − klemens → ADC. CJC konumu bu iki klemens arasındadır.",
        "visual": "Gri sıcak birleşim, turkuaz okuma, turuncu + ve mor − klemens eğrileri. Hata grafiğinde sıcaklık farkı, akım veya güç değil.",
        "experiment": "Uyumlu kablodan bakıra geç; klemens gradyanını ve CJC konumunu değiştir.",
        "question": "İki bakır uzatma teli K tipi telin yerine koşulsuz geçebilir mi?",
        "answer": "Hayır. Alaşım geçiş sıcaklığına bağlı ek EMK oluşabilir."
      }
    }
  },
  "sensor-lab-sen14r13": {
    "controls": {
      "start": "Başlangıç düğüm sıcaklığı.",
      "end": "Proses hedefi.",
      "ambient": "Başlıktan ortama kaçan ısının sınır sıcaklığı.",
      "depth": "Islak alanı ve eksenel kaçak yolunu değiştirir.",
      "h": "Taşınım katsayısı; yüzey ısı alışverişi.",
      "k": "Kılıf iletkenliği; metalde ısı aktarımı.",
      "ptContact": "Pt-kılıf temas direnci; yüksek değer geciktirir.",
      "tcContact": "TC-kılıf temas direnci.",
      "exc": "Pt Joule ısısı.",
      "openPt": "Pt elektriksel kanalını koparır.",
      "openTc": "TC elektriksel kanalını koparır.",
      "profile": "Basamak veya rampa proses profili.",
      "time": "0–80 saniye imleci."
    },
    "lessons": {
      "thermal": {
        "title": "Isıl ağ: enerji sıcaklık farkıyla akar",
        "teach": "Proses → taşınım ve kılıf → eleman; kılıftan gövde/başlığa ve ortama ikinci yol vardır. Q=ΔT/Rth; ısıl kapasite enerji biriktirir.",
        "terminals": "Pt uyartım ve ölçüm zinciri ile TC gerilim zinciri ayrıdır. Isıl ağ düğümleri elektrik terminali değildir.",
        "visual": "Turuncu akış izi pozitif referans yönü, mavi ters yön; iz boyutu ısı akışına bağlıdır. Sıcaklık renkleri ayrı ölçek kullanır. Ağdaki W güçtür, °C sıcaklıktır.",
        "experiment": "Aynı zamanda daldırmayı azalt, ardından h artır. Isıl direnç ve Pt/TC okumasını karşılaştır.",
        "question": "Yüksek h, aynı alan ve ΔT ile taşınım direncini nasıl etkiler?",
        "answer": "Azaltır; Rconv=1/(hA)."
      },
      "lag": {
        "title": "Isıl zaman sabiti ve elektriksel kopukluk",
        "teach": "Birinci dereceli tek düğümde τ=Rth Cth; mevcut çok düğümlü model tek bir τ ile tam açıklanmaz. Temas direnci artınca elemanın kılıfı izlemesi gecikebilir.",
        "terminals": "PT ve TC açık devre anahtarları ölçüm kanalını keser; proses-kılıf-eleman ısıl bağlantısını kesmez.",
        "visual": "Zaman ekseni saniye, sıcaklık grafiği °C, hata grafiği ölçüm−proses. Kopuk kanalda ölçüm eğrisi yoktur; fiziksel ağ ve ısı akışları kalır.",
        "experiment": "Pt temas direncini artır; zaman imlecini sabitle ve Pt açık devreyi aç.",
        "question": "Kopuk PT100’un kılıfı soğumayı durdurur mu?",
        "answer": "Hayır. Geçersiz elektrik ölçümü fiziksel ısı aktarımını durdurmaz."
      }
    }
  },
  "sensor-lab-sen14r14": {
    "controls": {
      "kind": "Pt veya K tipi TC seçimi.",
      "well": "Koruyucu cep ek kütle ve temas yolu getirir.",
      "open": "Elektrik ölçümünü keser.",
      "profile": "Basamak/rampa sınır sıcaklığı.",
      "depth": "Islak uzunluğu belirler.",
      "velocity": "Modelde taşınım katsayısını etkiler.",
      "k": "Metal eksenel iletkenliği.",
      "gap": "Cep-kılıf temas iletkenliği; cep yokken etkin değil.",
      "contact": "Uç-eleman ısıl direnci.",
      "ambient": "Gövde ortam sınırı.",
      "start": "İlk proses sıcaklığı.",
      "end": "Hedef proses sıcaklığı.",
      "exc": "Pt öz ısınması, TC modunda etkin değil.",
      "time": "Zaman örneği.",
      "probe": "Uçtan başlığa hücre seçimi."
    },
    "lessons": {
      "well": {
        "title": "Termowell: koruma ile dinamik hata arasındaki fark",
        "teach": "Koruyucu cep prosesten sensöre ek ısıl kütle ve temas direnci getirir. Temas iletkenliği düşükse cep ile kılıf sıcaklığı ayrışır.",
        "terminals": "Proses → cep → kılıf → uç elemanı; Pt veya TC elektriksel çıkışı ayrı ölçüm katmanıdır.",
        "visual": "Kesitte sıcaklık renkle, metal yüzeyler gri tonlarla gösterilir. Uzaysal grafikte turkuaz kılıf, turuncu cep, gri ortam, kahverengi proses. Yatay mm, düşey °C.",
        "experiment": "Aynı zaman ve diğer parametrelerle cep aç/kapat; R14 ile R13 çıplak model sonuçlarını karşılaştır.",
        "question": "Termowell sadece elektriksel filtre midir?",
        "answer": "Hayır, fiziksel ısıl ağın kütle ve dirençlerini değiştirir."
      },
      "axial": {
        "title": "Eksenel iletim ve daldırma",
        "teach": "Islak bölümden başlığa eksenel iletim ve kuru bölümden ortama kayıp vardır. Daha sığ daldırma yerel prosesten sapmayı artırabilir.",
        "terminals": "Hücreler ısıl hesap düğümleridir; elektrik uçlarıyla aynı değildir. Probe, hücre sıcaklığını inceler.",
        "visual": "Uzaysal eğri uçtan uzaklık (mm), zaman grafiği s; R14 turkuaz, R13 mor, proses kahverengi. Qproses ve Qgövde W birimindedir.",
        "experiment": "Daldırmayı azaltıp probe hücresini değiştir. Açık devrede sıcaklık profilinin kaldığını incele.",
        "question": "Açık devrede uzaysal sıcaklık profili neden sürer?",
        "answer": "Isıl çözüm elektriksel okuma geçerliliğinden bağımsızdır."
      }
    }
  },
  "sensor-lab-sen14r15": {
    "controls": {
      "kind": "Pt/TC elektriksel ölçüm seçimi.",
      "well": "Koruyucu cep ısıl ağı.",
      "levelMode": "Seviye değişiminin zaman profili.",
      "open": "Elektriksel kopukluk.",
      "level0": "Başlangıç ıslak yüksekliği.",
      "level1": "Hedef ıslak yüksekliği.",
      "gradient": "120 mm boyunca yerel sıcaklık farkı.",
      "position": "Uçtan başlayan ölçüm hücresi.",
      "end": "Proses uç sıcaklığı.",
      "velocity": "Akış/taşınım ilişkisi.",
      "gap": "Cep-kılıf ısıl temas iletkenliği.",
      "contact": "Eleman temas direnci.",
      "k": "Metal eksenel iletkenliği.",
      "exc": "Pt uyartımı.",
      "time": "0–80 s zaman imleci."
    },
    "lessons": {
      "level": {
        "title": "Hareketli sıvı seviyesi: kuru ve ıslak referans",
        "teach": "Seviye hücrelerin ıslak oranını değiştirir. Ölçüm merkezi kuru kalırsa yerel sıvı sıcaklığı tanımsız olabilir; sensör metal/ortam etkisiyle ölçüm üretmeye devam edebilir.",
        "terminals": "Pt veya TC çıkışı ölçüm zinciridir. Islak sınır, elektriksel bağlantı değil ısı aktarım koşuludur.",
        "visual": "Sıvı rengi yerel sıcaklığa göre mavi-sıcak tonlarda değişir; kesikli açık renk çizgi seviye, açık mavi oklar akış. Uzaysal grafikte kahverengi ıslak bölge, turkuaz kılıf, mor cep.",
        "experiment": "Sabit düşük seviye seçip ölçüm hücresini yukarı taşı. Yerel referansın — olmasını gözle.",
        "question": "Kuru hücrenin yerel sıvı sıcaklığı 0 °C midir?",
        "answer": "Hayır, tanımsızdır; sıfır fiziksel bir sıcaklık değeridir."
      },
      "placement": {
        "title": "Yerel sıcaklık ile sıvı ortalaması",
        "teach": "Gradyan olduğunda yerel referans ile sıvı ortalaması farklıdır. Toplam hata, geçerli yerel referans varsa yerel tepki hatası ve yerleşim farkı olarak ayrılabilir.",
        "terminals": "Ölçüm hücresi konumu fiziksel örnekleme yeridir. Elektriksel open ölçümü geçersiz kılar.",
        "visual": "Zaman grafiği kahverengi sıvı ortalaması, mor yerel sıvı, turkuaz sensör; hata grafiğinde turkuaz tepki, mor yerleşim, kahverengi toplam.",
        "experiment": "Gradyanı ve konumu ayrı ayrı değiştir; aynı zaman noktasında yerel ve ortalama değerleri karşılaştır.",
        "question": "Yerel sıcaklığı kusursuz ölçmek tüm sıvının ortalamasını ölçmek midir?",
        "answer": "Hayır. Uzaysal gradyan varsa konum hatası kalır."
      }
    }
  },
  "sensor-lab-sen14r16": {
    "controls": {
      "levelMode": "Seviye zaman profili.",
      "weightMode": "Seri Pt parçalarının nominal direnç ağırlığı.",
      "single": "Tek nokta karşılaştırması için P1/P2/P3.",
      "fault": "Temsili ofset/açık devre senaryosu.",
      "well": "Koruyucu cep.",
      "open": "Seri Pt elektriksel ölçüm kopukluğu.",
      "level0": "Başlangıç seviyesi.",
      "level1": "Son seviye.",
      "end": "Uç proses sıcaklığı.",
      "gradient": "Eksenel sıcaklık gradyanı.",
      "layerJump": "Tabaka sınırındaki sıcaklık sıçraması.",
      "interfaceMm": "Tabaka sınırının yeri.",
      "first": "Pt başlangıç hücresi.",
      "span": "Seri Pt parça sayısı; fiziksel uzunluk.",
      "velocity": "Taşınım etkisi.",
      "contact": "Eleman temas direnci.",
      "exc": "Pt uyartımı ve öz ısınma.",
      "time": "0–80 s imleç."
    },
    "lessons": {
      "distributed": {
        "title": "Dağıtılmış seri Pt100: ağırlıklı direnç toplamı",
        "teach": "Birden çok Pt parçası seri olduğunda tüm dirençler toplanır. Kuru parça da seri elektrik yolundadır; ağırlıklı dirençten çıkarılan sıcaklık sıvı hacim ortalamasıyla aynı olmayabilir.",
        "terminals": "Seri Pt kuvvet yolu tüm seçili parçaları içerir. Ayrı P1–P3 noktaları bağımsız ölçüm karşılaştırmasıdır.",
        "visual": "Profil grafiği kahverengi sıvı, turkuaz kılıf, mor Pt segmentleri; yatay mm. Zaman grafiğinde seri Pt turkuaz, sıvı ortalaması kahverengi, tek nokta mor.",
        "experiment": "Ağırlık modunu ve Pt hücre sayısını ayrı deneylerde değiştir. Sıvı ortalaması ile seri Pt’yi karşılaştır.",
        "question": "Kuru Pt parçası seri dirençten otomatik çıkar mı?",
        "answer": "Hayır. Elektrik yolu devam ettiği sürece direnç toplamına katılır."
      },
      "diagnosis": {
        "title": "Çok noktalı ölçüm: arıza, tabakalaşma ve veri geçerliliği",
        "teach": "Noktalar arasındaki fark hem gerçek tabakalaşmadan hem sensör ofsetinden kaynaklanabilir. Model kontrollü ortalama, mevcut modelin uygun saydığı noktaları kullanır; gerçek tesis için bağımsız referans gerekir.",
        "terminals": "P1/P2/P3 ayrı nokta okuması; arıza seçimi modelde yapaydır. Seri Pt open tüm noktalara aynı arıza demek değildir.",
        "visual": "Trend grafiğinde turkuaz seri Pt, mor tek nokta, mavi ıslak nokta ortalaması, kırmızı model kontrollü ortalama. Tanı tablosu fiziksel sıcaklık, okuma, yerel sıvı ve model kalanı ayrımını gösterir.",
        "experiment": "Tabaka sıçramasını değiştir; sonra +20 °C yapay ofset veya açık devre dene ve tanı tablosunu karşılaştır.",
        "question": "İki noktanın farklı okuması tek başına arızayı ispatlar mı?",
        "answer": "Hayır. Gerçek tabakalaşma, ölçüm yeri veya ısıl gecikme farkı da olabilir."
      }
    }
  }
};if(typeof module!=="undefined"&&module.exports)module.exports=data;else globalThis.SEN28EduContent=data;})();
