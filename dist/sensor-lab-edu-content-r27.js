/* SEN R27 analog teaching, read-only. */
(()=>{const data={
  "sensor-lab-sen05": {
    "selector": "s5mode",
    "visible": "s5loopTab",
    "controls": {
      "s5mode": "Topolojiyi ve gerekli kaynak sayısını değiştirir; aynı akım farklı terminal güzergâhından akabilir.",
      "s5ma": "İstenen akım; 4 mA canlı sıfır, 20 mA tam ölçek.",
      "s5v": "Mevcut çevrim gerilimi; arttıkça uyum payı yükselir.",
      "s5load": "AI ölçüm direnci; I×R gerilimi ve gereken besleme artar.",
      "s5cable": "Toplam hat direnci; seri kayıp oluşturur.",
      "s5burden": "READ seçildiğinde seri ölçü aleti direnci; seçilmezse hesapta yoktur.",
      "s5read": "Ampermetreyi seri yola ekler; hazır bağlantıyı yeniden kur.",
      "s5reverse": "Ters polarite deneyi; koruma devresinin davranışı hesaplanmaz.",
      "s5double": "İkinci aktif kaynağı temsil eder; model ölçümü reddeder.",
      "s5red": "Gerilim ölçümünün pozitif ucu.",
      "s5black": "Gerilim ölçümünün referans ucu."
    },
    "outputs": {
      "s5status": "Çevrim durumu",
      "s5metrics|Akım": "Gerçek model akımı",
      "s5metrics|AI burden": "AI direnç gerilimi",
      "s5metrics|Ölçek": "Proses yüzdesi",
      "s5metrics|Gerilim payı": "Uyum payı",
      "s5metrics|READ": "Seri ölçüm",
      "s5meter": "Gerilim prob sonucu",
      "s5meterHelp": "Ölçüm gerekçesi"
    },
    "lessons": {
      "external": {
        "title": "Harici besleme: pasif TX ve pasif AI",
        "teach": "İki telli transmitter kendi beslemesini aynı seri akımdan alır; akımı ölçülen büyüklüğe göre düzenler. AI enerji kaynağı değil, akımın üzerinden geçtiği ölçüm direncidir.",
        "terminals": "g/+ → t/+ → t/− → a/I+ → a/I− → g/−",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "12 mA, 24 V, 250 Ω yük seç. Başlangıcı kaydet; hat direncini artır. Sonra 20 mA, yüksek yük ve düşük besleme ile uyum sınırını dene.",
        "question": "24 V, 20 mA, 250 Ω AI ve 10 V TX asgarisiyle hat kaybı yoksa pay kaç V?",
        "answer": "24 − 10 − 0,020×250 = 9 V. Hat ve seri ölçü direnci bu payı azaltır; pay negatifse model gerçek akımı bilinmiyor olarak bırakır."
      },
      "activeAI": {
        "title": "Aktif AI ile pasif iki telli transmitter",
        "teach": "Aktif AI çevrime enerji verir, akımı kendi girişinde ölçer. Harici kaynak eklemek bu örnekte çift beslemedir.",
        "terminals": "a/L+ → t/+ → t/− → a/I−",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "Aktif AI seç; hazır bağlantıdan sonra başlangıcı kaydet, çift beslemeyi işaretle ve sonucu karşılaştır.",
        "question": "Aktif AI ile pasif TX neden üçüncü bir kaynak istemez?",
        "answer": "AI zaten loop beslemesini sağlar. İkinci aktif kaynağın uyumluluğu kanıtlanmadığı için model bunu geçersiz sayar."
      },
      "three": {
        "title": "Üç telli aktif akım çıkışı",
        "teach": "L+ ve M elektronik beslemesidir; OUT akımı pasif girişe verir. M hem besleme dönüşü hem sinyal dönüşüdür.",
        "terminals": "g/+ → t/L+; t/M → g/−; t/OUT → a/I+ → a/I− → t/M",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "Hazır devreyi kaydet, t/M ile g/− arasındaki yardımcı besleme kablosunu kaldır.",
        "question": "Sinyal yolu sağlam olsa da yardımcı M koparsa ölçüm neden geçersiz?",
        "answer": "Üç telli verici elektroniği beslenemediğinde OUT akımı garanti edilemez. Model beklenen tüm yolları arar ve kopuk gösterir."
      },
      "four": {
        "title": "Dört telli ayrı beslemeli transmitter",
        "teach": "L+/M elektronik beslemesi, I+/I− aktif izole sinyal çevrimidir. Aynı isimdeki eksi uçları otomatik birleştirmek doğru değildir.",
        "terminals": "g/+ → t/L+; t/M → g/−; t/I+ → a/I+ → a/I− → t/I−",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "AI uçları arasında prob seç, kaydet; kırmızı probu g/+ besleme alanına taşı.",
        "question": "Neden iki farklı izole alan arasında prob sonucu çizgi olabilir?",
        "answer": "Model ortak referans vermediği iki alanın potansiyel farkını tanımlamaz; çizgi sıfır volt demek değildir."
      },
      "activeAO": {
        "title": "Aktif AO ve pasif alıcı",
        "teach": "Akım üreten AO I+ ucundan yükü besler; I− dönüşüdür. Alıcı giriş direnci akımı gerilime çevirir.",
        "terminals": "t/I+ → a/I+ → a/I− → t/I−",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "20 mA komutunda 250 Ω ve 1000 Ω yükü karşılaştır; düşük besleme ile sınırı gözle.",
        "question": "Yük dört katına çıkınca akım dört katına çıkar mı?",
        "answer": "Hayır. Uyum sınırı içindeyken akım komutu sabittir, yük gerilimi dört katına çıkar; sınır aşılırsa akım garanti edilmez."
      },
      "passiveAO": {
        "title": "Pasif AO ve harici kaynak",
        "teach": "Pasif AO akım düzenleyici yük gibi davranır; harici kaynak olmadan çevrime enerji vermez.",
        "terminals": "g/+ → t/+ → t/− → a/I+ → a/I− → g/−",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "Seri READ ölçümünü seç, hazır bağlantıyı kur. Ölçü aleti burden değerini artır, payı karşılaştır.",
        "question": "Ampermetreyi neden paralel değil seri ekliyoruz?",
        "answer": "Ölçülmesi gereken çevrim akımı ölçü aletinden geçmelidir. Paralel ampermetre kısa devre riski taşır; model gerçek hasarı hesaplamaz."
      },
      "source": {
        "title": "Kalibratör SOURCE",
        "teach": "Kalibratör kendi kaynağıyla pasif AI girişine test akımı verir. Sensör yerine bilinen giriş oluşturur.",
        "terminals": "t/mA+ → a/I+ → a/I− → t/COM",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "4, 12 ve 20 mA değerlerini sırayla uygula ve proses yüzdesini oku.",
        "question": "12 mA neden %50 eder?",
        "answer": "(12−4)/(20−4)×100 = %50. 4 mA canlı sıfırdır; fiziksel kopukluk aynı durum değildir."
      },
      "simulate": {
        "title": "Kalibratör SIMULATE",
        "teach": "Kalibratör harici loop beslemesini kullanarak pasif transmitter gibi akımı düzenler. SOURCE ile aynı elektriksel görev değildir.",
        "terminals": "a/L+ → t/mA+ → t/COM → a/I−",
        "visual": "SEN05 panosunda kahverengi kaynak +, mavi kaynak −, mor diğer bağlantılardır. Hareketli iz yalnız NORMAL durumunda çizilir; ok yönü kablonun çizim sırasından türetilmemelidir. Bütçe çubuğu mavi AI düşümü, kahverengi hat, mor READ düşümü, gri asgari cihaz gerilimi, yeşil kalan pay gösterir. Negatif payın sıfır uzunlukta çizilmesi kaybın yok olduğu anlamına gelmez; sayısal payı oku.",
        "experiment": "SIMULATE seç, hazır devreyi kaydet, ters polariteyi etkinleştir.",
        "question": "SIMULATE modunda besleme kimden gelir?",
        "answer": "Aktif AI besler. Kalibratör akımı düzenler; ters polaritede koruma tepkisi cihazdan cihaza değişir ve bu modelde hesaplanmaz."
      }
    }
  },
  "sensor-lab-sen06": {
    "selector": "range",
    "visible": "",
    "controls": {
      "range": "Analog aralık seçimi ADC sıfırını ve tam ölçeğini değiştirir.",
      "percent": "AO komutundan ideal gerilim belirlenir.",
      "rout": "Kaynak iç direnci, yük akımıyla gerilim düşürür.",
      "cable": "İki iletkenin toplam hat kaybı.",
      "rin": "AI giriş empedansı, gerilim bölücünün yüküdür.",
      "offset": "İzole olmayan girişte ek referans hatası.",
      "noise": "Sinüs parazit genliği, zamana göre değişen ölçüm.",
      "isolated": "Bu modelde referans farkını ideal olarak bastırır; gerçek izolasyon dayanımı değil.",
      "bits": "ADC kod adedini ve LSB büyüklüğünü belirler.",
      "mode": "Kablo, kırmızı veya siyah prob seçimi."
    },
    "outputs": {
      "status": "Bağlantı durumu",
      "aoDisplay": "AO hedef",
      "aiDisplay": "AI ölçüm",
      "metrics|Hat düşümü": "Hat ve kaynak kaybı",
      "metrics|ADC kodu": "ADC kodu",
      "metrics|Ölçüm": "Prob sonucu",
      "metrics|LSB": "Kod adımı",
      "hint": "Terminal seçimi"
    },
    "lessons": {
      "10": {
        "title": "0–10 V gerilim aktarımı",
        "teach": "AO gerilim kaynağı, AI yüksek empedanslı yük. AO+ ve AI+ sinyal; AO− ve AI− dönüş yolu. Hat ve kaynak direnci AI gerilimini düşürür.",
        "terminals": "AO+ → AI+; AI− → AO−",
        "visual": "Kahverengi çizgi kablodur; geçerli sinyalde hareketli wire sınıfı alır. Sarı seçili terminal, kırmızı/siyah prob ucu, açık renk boş terminaldir. Yeşil trend AI gerilim geçmişidir; yatay eksen örnek sırası, dikey aralık seçili gerilim aralığıdır. Boş sonuç çizgiyi keser. ADC aralık dışı durumda kod kırpılabilir; durum yazısı kontrol edilmeden kod geçerli sayılmaz.",
        "experiment": "Paraziti 0 yap; başlangıç kaydet. Hat direnci veya AI empedansını değiştir, sonra dönüş kablosunu sil. Prob yönünü değiştirerek işaretin anlamını incele.",
        "question": "5 V hedef, 10 kΩ AI, 150 Ω seri dirençte AI neden 5 V altında?",
        "answer": "Gerilim bölücü: 5×10000/(10000+150) ≈ 4,926 V."
      },
      "5": {
        "title": "0–5 V aralığı ve ADC çözünürlüğü",
        "teach": "Aynı gerilim kaybı daha dar ölçüm aralığında daha büyük yüzde hatasıdır. ADC bit sayısı elektriksel gerilimi değiştirmez.",
        "terminals": "AO+ → AI+; AI− → AO−",
        "visual": "Kahverengi çizgi kablodur; geçerli sinyalde hareketli wire sınıfı alır. Sarı seçili terminal, kırmızı/siyah prob ucu, açık renk boş terminaldir. Yeşil trend AI gerilim geçmişidir; yatay eksen örnek sırası, dikey aralık seçili gerilim aralığıdır. Boş sonuç çizgiyi keser. ADC aralık dışı durumda kod kırpılabilir; durum yazısı kontrol edilmeden kod geçerli sayılmaz.",
        "experiment": "Paraziti 0 yap; başlangıç kaydet. Hat direnci veya AI empedansını değiştir, sonra dönüş kablosunu sil. Prob yönünü değiştirerek işaretin anlamını incele.",
        "question": "12 bit 0–5 V ideal LSB kaç mV?",
        "answer": "5/4095 ≈ 1,221 mV. Bit sayısı ölçüm çözünürlüğünü değiştirir; kablo hatasını düzeltmez."
      },
      "bipolar": {
        "title": "±10 V: negatif ölçüm ve referans",
        "teach": "Negatif gerilim AO+ ucunun AO− referansından daha düşük olduğunu ifade eder. Orta komut ideal 0 V olup ADC orta koduna karşılık gelir.",
        "terminals": "AO+ → AI+; AI− → AO−",
        "visual": "Kahverengi çizgi kablodur; geçerli sinyalde hareketli wire sınıfı alır. Sarı seçili terminal, kırmızı/siyah prob ucu, açık renk boş terminaldir. Yeşil trend AI gerilim geçmişidir; yatay eksen örnek sırası, dikey aralık seçili gerilim aralığıdır. Boş sonuç çizgiyi keser. ADC aralık dışı durumda kod kırpılabilir; durum yazısı kontrol edilmeden kod geçerli sayılmaz.",
        "experiment": "Paraziti 0 yap; başlangıç kaydet. Hat direnci veya AI empedansını değiştir, sonra dönüş kablosunu sil. Prob yönünü değiştirerek işaretin anlamını incele.",
        "question": "±10 V aralıkta %25 komut kaç volt?",
        "answer": "−10 + 20×0,25 = −5 V. Negatif voltaj kopuklukla aynı şey değildir."
      }
    }
  },
  "sensor-lab-sen08b": {
    "selector": "range",
    "visible": "raw",
    "controls": {
      "range": "4–20 mA, 0–10 V veya ±10 V donanım aralığını seçer.",
      "signal": "Fiziksel giriş değeri.",
      "emin": "Proses ölçeğinin alt noktası.",
      "emax": "Proses ölçeğinin üst noktası."
    },
    "outputs": {
      "val": "Fiziksel giriş",
      "sv": "Giriş kutusu",
      "sr": "Ham INT",
      "se": "Proses değeri",
      "rawout": "Kod ve durum"
    },
    "lessons": {
      "ma": {
        "title": "4–20 mA ham değere dönüşüm",
        "teach": "Akım girişinin ölçtüğü elektriksel büyüklük ile ölçeklenen proses birimi ayrıdır.",
        "terminals": "Giriş sinyali → analog kart → ham INT → mühendislik değeri (bu sayfada fiziksel kablolama yok)",
        "visual": "Üç ayrı kutu fiziksel giriş, ham kod ve proses sonucudur. Burada hareketli akım animasyonu yoktur. HEX, INT bit gösterimidir; fiziksel akım değildir. Durum metni aralık dışı sonucu ayırt eder.",
        "experiment": "Geçerli orta noktada başlangıcı kaydet. EMAX değerini değiştir; fiziksel giriş ve ham değer değişmeden proses sonucu değişmeli.",
        "question": "Proses üst sınırını değiştirmek sensör akımını değiştirir mi?",
        "answer": "4 mA alt uç, 20 mA üst uçtur; 12 mA ortadır. Ham kod ve proses değeri aynı birim değildir. Üst sınır yalnız sayısal ölçeklemeyi değiştirir."
      },
      "v": {
        "title": "0–10 V ham değer ve mühendislik ölçeği",
        "teach": "Gerilim girişinde fiziksel voltaj önce ham koda, sonra ayarlanan mühendislik aralığına dönüştürülür.",
        "terminals": "Giriş sinyali → analog kart → ham INT → mühendislik değeri (bu sayfada fiziksel kablolama yok)",
        "visual": "Üç ayrı kutu fiziksel giriş, ham kod ve proses sonucudur. Burada hareketli akım animasyonu yoktur. HEX, INT bit gösterimidir; fiziksel akım değildir. Durum metni aralık dışı sonucu ayırt eder.",
        "experiment": "Geçerli orta noktada başlangıcı kaydet. EMAX değerini değiştir; fiziksel giriş ve ham değer değişmeden proses sonucu değişmeli.",
        "question": "Proses üst sınırını değiştirmek sensör akımını değiştirir mi?",
        "answer": "5 V, 0–10 V aralığının ortasıdır; 0–100 bar ölçeğinde 50 bar olur. Üst sınır yalnız sayısal ölçeklemeyi değiştirir."
      },
      "bip": {
        "title": "Bipolar ham INT ve proses ölçeği",
        "teach": "Negatif giriş işaretli ham değer üretebilir. Proses ölçeğinin başlangıcı −10 V, bitişi +10 V olarak yorumlanır.",
        "terminals": "Giriş sinyali → analog kart → ham INT → mühendislik değeri (bu sayfada fiziksel kablolama yok)",
        "visual": "Üç ayrı kutu fiziksel giriş, ham kod ve proses sonucudur. Burada hareketli akım animasyonu yoktur. HEX, INT bit gösterimidir; fiziksel akım değildir. Durum metni aralık dışı sonucu ayırt eder.",
        "experiment": "Geçerli orta noktada başlangıcı kaydet. EMAX değerini değiştir; fiziksel giriş ve ham değer değişmeden proses sonucu değişmeli.",
        "question": "Proses üst sınırını değiştirmek sensör akımını değiştirir mi?",
        "answer": "0 V elektriksel orta noktadır; 0–100 proses aralığında 50 eder. Üst sınır yalnız sayısal ölçeklemeyi değiştirir."
      }
    }
  },
  "sensor-lab-sen14r8": {
    "selector": "mode",
    "visible": "",
    "controls": {
      "mode": "Gerilim/akım eşdeğerini seçer; mod değişimi hazır deney yükler.",
      "ao": "Aktif kaynak ya da pasif akım düzenleyici.",
      "ai": "Pasif alıcı ya da aktif loop kaynağı.",
      "external": "Harici kaynağı ekler; akım modunda tek aktif kaynak gerekir.",
      "connected": "Açık bağlantıda geçerli çözüm yok.",
      "command": "0–100% referans; gerilimde 0–10 V, akımda 4–20 mA.",
      "supply": "Akım kaynağının uyum gerilimini belirler.",
      "rout": "Gerilim modunda AO iç direnci; akım modunda aynı denklem kullanılmaz.",
      "wire": "Her bir kablo direnci; toplam 2×R.",
      "rin": "AI alıcı direnci; paralel kol akımını belirler.",
      "aux": "Paralel yük, eşdeğer direnci azaltır ve akım paylaşır.",
      "meter": "Sonlu voltmetre AI uçlarına paralel ek yük; ideal mod yüklemez.",
      "red": "Pozitif prob terminali.",
      "black": "Negatif prob terminali.",
      "zero": "ADC sıfır ofseti, %FS.",
      "span": "ADC kazanç hatası, yüzde."
    },
    "outputs": {
      "status": "Geçerlilik",
      "metrics|AO toplam akımı": "AO toplam",
      "metrics|AI kol akımı": "AI kol",
      "metrics|Alıcı uç gerilimi": "AI gerilim",
      "metrics|Eşdeğer yük": "Paralel eşdeğer",
      "metrics|Ham ADC": "Ham ADC",
      "metrics|Kalibre değer": "Kalibre ADC",
      "metrics|Kablo düşümü": "Hat düşümü",
      "metrics|Gerilim payı": "Uyum payı",
      "meterValue": "Voltmetre",
      "calResult": "Kalibrasyon sonucu",
      "equation": "Model denklemi"
    },
    "lessons": {
      "voltage": {
        "title": "Gerilim kaynağı: paralel yük ve voltmetre",
        "teach": "Paralel AI, yardımcı yük ve voltmetre eşdeğer direnci düşürür. Sonlu AO iç direnci ile iki kablo kolu bu yükle gerilim bölücü oluşturur.",
        "terminals": "AO+ → AI+; AI− → AO−. L+ ve M akım çevrimi beslemesi olarak kullanılır.",
        "visual": "Sahne alıcı kollarını ve uç potansiyellerini ayrı gösterir. Grafik komut yüzdesine göre modelin ham ve kalibre cevabını gösterir; ölçüm noktası anlık komuttur. Boş ADC noktası geçersizdir. Voltmetre AI üzerinde paralel yük oluşturur.",
        "experiment": "Gerilim hazır deneyini seç. İdeal ölçümden 3 kΩ LoZ ölçüme geç, AI gerilimini karşılaştır. Sonra probu tersle.",
        "question": "3 kΩ voltmetre neden 10 MΩ ölçü aletene göre daha fazla hata yaratabilir?",
        "answer": "3 kΩ daha büyük ek akım çeker, eşdeğer yükü düşürür; kaynak/hat direncinde düşüm artar. Bu durum ölçümün devreyi değiştirmesidir."
      },
      "current": {
        "title": "Akım kaynağı: paylaşım, uyum ve kalibrasyon",
        "teach": "AO toplam akımı paralel alıcılar arasında paylaşılır. AI kolundan geçen akım 4–20 mA aralığı dışında kalabilir; elektriksel çözüm olsa bile ADC geçersiz olabilir.",
        "terminals": "Aktif AO: AO+ → AI+ → AI− → AO−. Pasif AO: tek aktif AI veya harici L+ → AO → AI → M.",
        "visual": "Sahne kablo ve paralel kolları gösterir; ölçülen AI akımı ile toplam akım ayrıdır. Grafik komut boyunca ham/kalibre eğriyi çizer. Kablo düşümü 2×Rhat×I; negatif uyum payında gerçek akım bilinmez.",
        "experiment": "Akım hazır deneyinde 250 Ω AI ile başlangıcı kaydet. 250 Ω paralel alıcı ekle. Sonra ikinci kaynak veya kopukluk seç. 20/80% kalibrasyon noktalarını yalnız aynı koşulda kaydet.",
        "question": "12 mA toplam ve iki eşit 250 Ω paralel alıcı varsa AI kolu kaç mA?",
        "answer": "6 mA. İki eşit paralel yük akımı eşit paylaşır; PLC yalnız kendi 6 mA kolunu ölçekler. Kalibrasyon fiziksel akım paylaşımını düzeltmez."
      }
    }
  },
  "sensor-lab-sen14r9": {
    "selector": "",
    "visible": "",
    "controls": {
      "f": "Analog sinyal frekansı.",
      "fs": "ADC örnekleme hızı; Nyquist fs/2.",
      "fc": "RC filtresinin kesim frekansı.",
      "phase": "Başlangıç fazı; örnek anındaki gerilimi değiştirir.",
      "offset": "AO ile CPU referans farkı, ortak-mod sınırını etkiler.",
      "filter": "RC analog ön filtreyi devreye alır.",
      "isolated": "İzole alan seçimi; modelin bariyer sınırını kullanır.",
      "reference": "Dönüş kopuksa ADC geçersiz.",
      "bits": "ADC çözünürlüğü.",
      "time": "Zaman imleci; son örnek ve anlık değer ayrı.",
      "red": "Pozitif prob.",
      "black": "Negatif prob."
    },
    "outputs": {
      "status": "ADC geçerliliği",
      "clock": "İmleç",
      "metrics|Katlanan frekans": "Alias",
      "metrics|RC genlik oranı": "Filtre kazancı",
      "metrics|ADC son örnek": "Tutulan örnek",
      "metrics|Geçersiz örnek": "Geçersiz sayısı",
      "metrics|Nyquist sınırı": "Nyquist",
      "metrics|RC faz gecikmesi": "Faz",
      "metrics|Ortak-mod": "Ortak-mod",
      "metrics|ADC adımı": "ADC adımı",
      "reading": "Prob",
      "explain": "Model gerekçesi"
    },
    "lessons": {
      "default": {
        "title": "Referans bütünlüğü ve örnekleme",
        "teach": "ADC son örneği tutar; analog gerilim sürekli değişebilir. Ortak-mod sınırı aşılırsa doğru diferansiyel gerilim dahi geçerli ölçüm garantisi vermez.",
        "terminals": "AO+ / AO− sinyal çifti → AI+ / AI− → RC → ADC; CPU M referansı.",
        "visual": "Grafikte kırmızı dikey çizgi imleçtir; yatay eksen zaman (ms), dikey gerilimdir. Geçersiz örnekler çarpı; AO ve RC eğrileri kuramsal olabilir, geçerli ölçüm sayılmaz.",
        "experiment": "İmleci sabit tut; referans bağlıyken kaydet, dönüşü aç. Ardından 37 Hz / 50 Hz örneklemede filtreyi değiştir.",
        "question": "37 Hz sinyal 50 Hz örneklemede hangi frekans gibi görünür?",
        "answer": "|37−50|=13 Hz. RC genliği azaltır, alias frekansını değiştirmez. Açık referansın sonucu geçerli 0 V değildir."
      }
    }
  },
  "sensor-lab-sen14r10": {
    "selector": "",
    "visible": "",
    "controls": {
      "offset": "Ortak-mod DC farkı.",
      "ripple": "Ortak-mod bozucu genliği.",
      "cmrr": "Ortak-mod bastırma oranı (dB); daha yüksek değer daha küçük hata.",
      "rp": "Pozitif kaynak direnci.",
      "rn": "Negatif kaynak direnci.",
      "rg": "Bias dönüş direnci.",
      "ip": "Pozitif bias akımı.",
      "inn": "Negatif bias akımı.",
      "fc": "Her filtre katı kesim frekansı.",
      "stages": "Tamponlu RC kat sayısı.",
      "fs": "Örnekleme hızı.",
      "noise": "Bozucu frekansı.",
      "bits": "ADC çözünürlüğü.",
      "reference": "Referans bağlılığı.",
      "time": "Zaman imleci.",
      "red": "Pozitif prob.",
      "black": "Negatif prob."
    },
    "outputs": {
      "status": "ADC geçerliliği",
      "timeLabel": "İmleç",
      "metrics|Ortak-mod": "Ortak-mod",
      "metrics|Bias fark hatası": "Bias hatası",
      "metrics|CMRR hata bileşeni": "CMRR hatası",
      "metrics|Tutulan ADC kodu": "ADC kodu",
      "metrics|DC toplam hata": "DC hata",
      "metrics|Bozucu kazancı": "Filtre kazancı",
      "metrics|Bozucu fazı": "Faz",
      "metrics|Katlanan frekans": "Alias",
      "meter": "Prob",
      "formula": "Model sınırı"
    },
    "lessons": {
      "default": {
        "title": "Ortak-mod bastırma, bias ve filtre zinciri",
        "teach": "Sonlu CMRR ortak-mod gerilimin küçük bölümünü diferansiyel hataya dönüştürür. Giriş bias akımları ve eşit olmayan kaynak dirençleri ofset oluşturur. ADC pin zarfı aşılırsa yüksek CMRR dahi çözüm değildir.",
        "terminals": "AI+ / AI− diferansiyel giriş; REF bias dönüşü; M referans.",
        "visual": "Zaman grafiğinde turuncu signal giriş, gri ideal eğri karşılaştırma içindir. Bode grafiğinde yatay eksen log frekans, dikey dB; farklı kat renkleri kazanç eğrilerini ayırır. Kırpılmış veya geçersiz örnek geçerli ADC değildir.",
        "experiment": "Sabit imleç ve bağlı referansta başlangıç kaydet; CMRR değerini yükselt, hata bileşenini karşılaştır. Sonra referansı aç.",
        "question": "CMRR 20 dB artarsa aynı ortak-mod hatası nasıl değişir?",
        "answer": "Gerilim oranı 10 kat artar, eşdeğer hata 10 kat azalır. Ancak pin zarfı dışında geçerli ADC oluşmaz."
      }
    }
  }
};if(typeof module!=="undefined"&&module.exports)module.exports=data;else globalThis.SEN27EduContent=data;})();
