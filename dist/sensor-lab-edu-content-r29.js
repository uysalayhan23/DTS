/* R29 process education; model sources unchanged. */
(()=>{const data={
  "sensor-lab-sen09c": {
    "controls": {
      "mode": "Otomatik histerezis veya manuel çalışma talebi.",
      "run": "Manuel modda RUN talebi; alarm varsa engellenir.",
      "ref": "Pompa hız komutu 0–50 Hz; modelde giriş debisi bununla orantılıdır.",
      "out": "Tanktan istenen çıkış debisi; seviye sıfırın altına inmez.",
      "failL": "LT ölçümü geçersiz, modelde arıza INT kodu 32767.",
      "failP": "PT ölçüm arızası; gerçek hidrostatik ilişki devam eder.",
      "failF": "FT sinyal arızası; ortak alarm pompayı durdurur.",
      "red": "Voltmetre pozitif probu; fark geriliminin birinci ucu.",
      "black": "Voltmetre negatif probu; fark geriliminin ikinci ucu.",
      "series": "Seri akım ölçümü için mevcut kablo; potansiyel ölçümü değildir."
    },
    "lessons": {
      "level": {
        "title": "Tank birikimi: LT, debi ve seviye",
        "teach": "Modelde seviye 0–100 birimlik tank hacmi ile eşleştirilir. Bir saniyedeki net değişim (Qin−Qout)/60; dolu/boş sınırında taşma veya mevcut sıvı kısıtı vardır. Anlık debi seviye değildir.",
        "terminals": "24+ → LT+ → LT− → AI0+ → AI0− → 0V. LT 0–100% için 4–20 mA, ham değer 0–27648.",
        "visual": "Su dikdörtgeni gerçek model seviyesine göre yükselir; yeşil trend LT yüzdesidir. Turuncu PT 10 kPa, mavi FT 20 L/dk, mor VFD 50 Hz ile normalize edilir; aynı düşey yüksekliğin aynı fiziksel birim olmadığına dikkat et.",
        "experiment": "Hazır bağlantıda 10 s adımla; seviye ve LT değerini karşılaştır. Çıkış debisi artınca sonraki adımda net birikimin azalmasını izle.",
        "question": "Qin=20 ve Qout=8 L/dk ise 10 s net giriş kaç litredir?",
        "answer": "2 L; modelin 100 L eşdeğer tankında sınır yoksa 2 yüzde puanı."
      },
      "pressure": {
        "title": "Hidrostatik PT: basınç ve seviye eşlemesi",
        "teach": "Durgun sıvıda p=ρgh; bu modelde p=0,0980665 × seviye kPa. %100 yaklaşık 9,807 kPa; PT aralığı 0–10 kPa olduğu için tam seviye ile tam PT ölçeği birebir aynı değildir. Model dinamik boru basıncı çözmez.",
        "terminals": "24+ → PT+ → PT− → AI1+ → AI1− → 0V. AI1 üzerindeki örnek 250 Ω burden akımı gerilime çevirir.",
        "visual": "Turuncu eğri p/10 oranına göre çizilir. PT hattı saydamlaşırsa değer geçersizdir; bu gerçek tank basıncının sıfırlandığı anlamına gelmez.",
        "experiment": "Normalde 10 s ilerlet; PT akımı ve seviye değişimini kaydet. Sonra PT arızasını aç ve ölçüm geçerliliğini karşılaştır.",
        "question": "%50 seviyede yaklaşık 4,903 kPa mı yoksa 5 kPa mı beklenir?",
        "answer": "4,903 kPa. Tam ölçek PT 10 kPa; model hidrostatik katsayısı 0,0980665."
      },
      "flow": {
        "title": "FT ve AO: iki farklı sinyal zinciri",
        "teach": "Bu model Qin=20×Hz/50 kabul eder; gerçek pompa eğrisi veya hidrolik kayıplar çözülmez. FT ölçüm bildirir, AO ise sürücüye 0–10 V komut verir.",
        "terminals": "FT1=24+, FT3=0V, FT2=AI2+; AI2−=0V. AO+ → VFD+, AO− → VFD−. FT besleme akımı bu modelde ayrı hesaplanmaz.",
        "visual": "Pompa rengi çalışırken yeşile döner, durunca gri olur. Mavi FT ve mor hız trendi farklı birimlerin normalize edilmiş değerleridir.",
        "experiment": "Referansı 25 Hz yap; FT, AO, VFD değerlerini karşılaştır. Sonra FT arızası ekle; kilitli alarmın hız komutunu nasıl etkilediğine bak.",
        "question": "25 Hz çalışmada ideal FT akımı ve AO kaçtır?",
        "answer": "Debi 10 L/dk, FT 12 mA, AO 5 V; bunlar modelin doğrusal eşlemesidir."
      },
      "fault": {
        "title": "Kablo kopukluğu ile transmitter arızasını ayır",
        "teach": "SEN09C kopuk kanalda mA/INT değerini bilinmiyor bırakır; cihaz arızasında 0 mA ve 32767 sentinel üretir. 32767 ölçülmüş basınç veya debi değildir. Alarm reset, arıza giderildikten sonra gereklidir.",
        "terminals": "Önce voltmetreyi AI+ ve AI− arasına bağla. Seri ölçüm için mevcut kablo seçilir; rastgele düğüm potansiyeli model tarafından çözümlenmez.",
        "visual": "Saydam sinyal hattı geçersiz kanalı gösterir. Trendde geçersiz örnek çizgiyi keser; sıfıra düşen geçerli değer değildir.",
        "experiment": "FT arızasını etkinleştir, sonra kaldır; reset öncesi ve sonrası alarmı izle. Ayrı deneyde tüm kabloları temizle ve bilinmeyen ölçümü gözle.",
        "question": "AI INT 32767 değeri doğrudan %118,5 diye ölçeklenmeli mi?",
        "answer": "Hayır. Bu modelde arıza sentinelidir; önce kalite değerlendirilir."
      }
    }
  },
  "sensor-lab-sen11": {
    "controls": {
      "mode": "Otomatik/manuel proses komutu.",
      "run": "Manuel RUN.",
      "hz": "Pompa hız referansı.",
      "out": "Çıkış debisi.",
      "calmode": "TX normal ölçüm veya izole SOURCE/SIMULATE deney kipi.",
      "meter": "DMM V veya mA konumu.",
      "fault": "Elektriksel açık/kısa/ters ve ofset/donma senaryosu.",
      "supply": "LT ölçüm devresi beslemesi.",
      "burden": "Seri DMM mA girişinin burden direnci; V modunda devreye girmez.",
      "cal": "Kalibratörün referans komutu."
    },
    "lessons": {
      "interlock": {
        "title": "Ölçüm kilidi ve prosesin güvenli ayrımı",
        "teach": "SEN11 gerçek tank seviyesini ayrı ölçüm modeline aktarır. Ölçüm geçersizliği veya model uyuşmazlığı kontrol kilidi oluşturabilir. Bu eğitim politikası gerçek tesis SIL fonksiyonu değildir.",
        "terminals": "Plant terminalleri PT/FT/AO, meter terminalleri LT ölçüm çevrimidir. İki kablolama listesi farklı devrelere aittir.",
        "visual": "Tank su yüksekliği fiziksel seviye, durum satırı alarm/kilit bilgisi. Yeşil gerçek seviye, mavi ölçülen seviye, turuncu debi ×5; ortak düşey skala mutlak birim değildir.",
        "experiment": "Normal TX ölçümünden başlayıp fault=open seç. Seviye, LT ölçüm durumu ve kilit mesajını karşılaştır.",
        "question": "LT kablosu kopunca tank fiziksel olarak anında boşalır mı?",
        "answer": "Hayır. Ölçüm geçersiz olur; fiziksel seviye ancak net akışla değişir."
      },
      "compliance": {
        "title": "Gerilim payı ve ampermetre burden: kontrol okumadan önce elektrik",
        "teach": "Besleme gerilimi transmitter, kablo ve AI yükü arasında bölünür. Bu modelde AI yükü 250 Ω sabittir; burden ayarı yalnız seri DMM mA ölçümünün ek direncidir. Akım aynıyken seri direnç artarsa gerilim payı azalır. R27 topolojilerinden farklı olarak burada bu durum bağlı proses kilidiyle birlikte okunur.",
        "terminals": "LT çevrimindeki AI burden akımı gerilime çevirir; DMM V paralel, mA seri ölçüm içindir. Hazır ölçüm düğmesi seçili moda uygun bağlantıyı kurar.",
        "visual": "Ölçüm kartındaki gerilim payı V, DMM mA ve PLC INT ayrı büyüklüklerdir; olay kaydı hata sırasını gösterir.",
        "experiment": "TX modunda DMM mA seç, hazır ölçüm devresini kur. Aynı zamanda burden artır; pay ve INT değişimini karşılaştır. V modunda burden etkisi olmamasını ayrıca incele.",
        "question": "Gerilim payı azalması gerçek seviye azalmasıyla aynı mıdır?",
        "answer": "Hayır. Elektriksel çalışma marjıdır; tank seviyesi bağımsız fiziksel durumdur."
      },
      "calibration": {
        "title": "İzole kalibrasyon ve proses geri beslemesi",
        "teach": "SOURCE ve SIMULATE bakım deneyleri normal TX kontrolünden ayrılır. Kalibratör komutu PLC ölçüm yolunu sınar; gerçek sıvı seviyesi hakkında doğrudan bilgi üretmez.",
        "terminals": "SOURCE aktif akım kaynağı, SIMULATE dış besleme ile akım ayarlayan alıcı eşdeğeridir. Hazır bağlantı yalnız seçilen ölçüm kipine göre kurulur.",
        "visual": "Olay kaydında kip değişimi ve INT ayrı kayıtlanır. Trendde mavi ölçülen değer ile yeşil gerçek seviye ayrılabilir; bakımda kontrol kilidi uyarısı önemlidir.",
        "experiment": "TX modundan SOURCE seç; hazır devreyi kur, kalibratör komutunu değiştir ve olay kaydını oku.",
        "question": "Kalibratörün 50% komutu tankın 50% dolduğunu ispatlar mı?",
        "answer": "Hayır; yalnız ölçüm zincirine verilen referansı ve ölçülen cevabı sınar."
      }
    }
  },
  "sensor-lab-sen14r4": {
    "controls": {
      "initial": "Başlangıç proses yüzdesi.",
      "target": "Basamak sonrası hedef.",
      "tau": "Sensör birinci dereceden tepki süresi.",
      "filter": "PLC filtre zaman sabiti; bozucuyu azaltırken gecikme ekler.",
      "noise": "3 Hz bozucu genliği.",
      "interference": "11 Hz bozucu genliği.",
      "zero": "Sıfır ofseti, yüzde puan.",
      "span": "Ölçek eğim hatası.",
      "supply": "Çevrim besleme gerilimi.",
      "burden": "AI seri yükü.",
      "cable": "Toplam seri kablo direnci.",
      "trim": "İki nokta düzeltmesini uygular.",
      "connected": "Kapalı/açık çevrim.",
      "seek": "Zaman imleci."
    },
    "lessons": {
      "filter": {
        "title": "Sensör tepki süresi ile PLC filtre gecikmesini ayır",
        "teach": "Proses komutu, sensörün takip ettiği fiziksel büyüklük ve filtreli PLC okuması farklıdır. Birinci derece filtre hızlı bozucuyu azaltır ama basamak cevabını geciktirir. RMS %FS ölçümü 8–10 s aralığındadır.",
        "terminals": "Transmitter akımı AI burden üzerinden akar; sayısal filtre ADC sonrasındaki hesaplamadır, kablo gerilim payını değiştirmez.",
        "visual": "Grafikte kesikli gri talep, koyu gri ideal sensör, turuncu ham ve turkuaz filtreli okuma. Yatay zaman s, düşey %FS. Ham/filtreli RMS ve ek %50 geçiş gecikmesi ayrı metriklerdir.",
        "experiment": "Aynı zamanda filtreyi 0,35 s’den 2 s’ye getir; RMS ile geçiş gecikmesini karşılaştır.",
        "question": "Filtreyi büyütmek kalibrasyon ofsetini giderir mi?",
        "answer": "Hayır; sabit ofseti düzeltmez. Gürültü ve dinamik gecikme üzerinde etkisi vardır."
      },
      "calibration": {
        "title": "İki nokta trim: eğim ve ofset, doyma ayrı",
        "teach": "Zero ve span hata terimleri farklıdır. İki bilinen referansta çıkarılan doğrusal düzeltme ofset/eğim hatasını azaltır; akım sınırı nedeniyle kesilmiş sinyali geri üretemez.",
        "terminals": "Transmitter 4–20 mA; AI akımı okur. Trim bu modelde aktarım doğrusunu düzeltir, gerçek proses seviyesini değiştirmez.",
        "visual": "Kalibrasyon grafiğinde ideal ve hatalı aktarım doğruları karşılaştırılır; süreç grafiğindeki turuncu ham sinyal ve turkuaz filtreli sinyal elektriksel sonuçtur.",
        "experiment": "Zero veya span değerini değiştir, sonra trim seçimini aç/kapat. Kalibrasyon doğrusu ve ham RMS değerini karşılaştır.",
        "question": "4 mA altındaki kırpılmış veri iki nokta trim ile her zaman geri gelir mi?",
        "answer": "Hayır. Kırpma bilgi kaybıdır; doğrusal düzeltme kaybolan örnekleri geri getirmez."
      },
      "headroom": {
        "title": "Akım çevrimi uyum sınırı ile açık devre ayrımı",
        "teach": "Seri dirençler için I×R gerilim düşümü vardır. Asgari transmitter gerilimi karşılanmadığında model kaliteyi geçersiz değerlendirebilir; kopuk çevrim ise topolojik olarak akım yolunu keser.",
        "terminals": "Besleme + → kablo RΣ → transmitter → AI burden → besleme −. Açık anahtar çevrim yolunu keser; terminal polaritesi fiziksel cihaz etiketine göre doğrulanmalıdır.",
        "visual": "Geçerli yolda turkuaz iz ve hareketli akım noktaları, geçersizde gri hat görülür. Kopuklukta turuncu açık anahtar işareti vardır. Grafikte geçersiz örnek yoktur.",
        "experiment": "Connected açık kalsın; burden artır ve gerilim payını oku. Ardından connected kapatıp kalite ve akımın geçersiz olduğunu doğrula.",
        "question": "Açık devre ve yetersiz besleme aynı fiziksel arıza mıdır?",
        "answer": "Hayır. Birinde yol kesilir, diğerinde kapalı yolun gerilim bütçesi yetersizdir."
      }
    }
  },
  "sensor-lab-sen14r17": {
    "controls": {
      "end": "Proses uç sıcaklığı.",
      "gradient": "Tank ekseni boyunca sıcaklık farkı.",
      "layerJump": "Tabaka sıcaklık sıçraması.",
      "level0": "Başlangıç gerçek sıvı seviyesi.",
      "level1": "Son gerçek seviye.",
      "levelMode": "Sabit/rampa/çevrim seviye hareketi.",
      "taper": "Tank kesit alanının yükseklikle değişimi.",
      "supply": "Üç bağımsız çevrimin ortak ayarlanan besleme değeri.",
      "burden": "Her AI kanalının örnek seri yükü.",
      "cable": "Her çevrim için toplam kablo direnci.",
      "u": "Bağımsız kanal standart belirsizliği.",
      "levelError": "LT ölçüm seviyesi ile gerçek seviyenin farkı.",
      "channel": "Yapay arıza uygulanacak kanal.",
      "telemetryFault": "20. saniyede başlayan elektrik/veri kalite arızası.",
      "time": "0–80 s zaman imleci."
    },
    "lessons": {
      "volume": {
        "title": "Geometri, hacim ağırlığı ve LT hatası",
        "teach": "Tank kesiti A(x)=A(0)(1+s·x/120) kabul edilir. Eşit yükseklik aralıkları eşit hacim değildir. LT hatası ölçülen ıslak bölgelerin hesabını değiştirir, gerçek sıcaklık alanını değiştirmez.",
        "terminals": "Üç PT100 → TT1/2/3 → bağımsız 4–20 mA → AI1/2/3. LT burada seviye referansı olarak modellenir; ayrı LT devresinin ayrıntılı elektrik çözümü yoktur.",
        "visual": "Sıvı sıcaklığı mavi-sıcak tonlar, beyaz gerçek seviye, sarı kesikli LT ölçülen seviye. Grafikte beyaz gerçek hacim sıcaklığı, yeşil tüm tank tahmini, renkli AI eğrileri; altta kapsam % ve yatay s.",
        "experiment": "Taper değerini 2 yap; kanal hacim paylarını ve tüm tank tahminini karşılaştır. Sonra levelError değiştir.",
        "question": "Genişleyen tankta üst bölge aynı yükseklikte daha büyük hacim taşır mı?",
        "answer": "Evet; pozitif taper için kesit alanı yükseklikle büyür. Ağırlıklar yükseklik değil hacim integralidir."
      },
      "quality": {
        "title": "Akım, ADC örneği ve yaş: ölçüm kalitesinin üç katmanı",
        "teach": "Anlık akım ile PLC’de tutulan örnek aynı olmayabilir. 20. saniyede başlayan kopuk, düşük/yüksek alarm ve donmuş veri senaryolarında geçerli örnek denetimi yapılır. Eksik temsil durumunda tüm tank tahmini engellenir.",
        "terminals": "L+ → TT → kablo Rk → AI burden → M; her kanal bağımsız. ADC kodu ve örnek yaşı PLC tarafındadır.",
        "visual": "P1 turkuaz, P2 altın, P3 mor. Akım varsa açık renk hareketli kesikler görünür. Kanal tablosunda renk/kalite ve ıslaklık ayrı; trendde geçersiz veri boşluk oluşturur.",
        "experiment": "80 s imlecinde P2 stale veya open seç; kanal tablosunda yaş, kod, kalite ve kapsamı karşılaştır.",
        "question": "Akımın 4–20 mA aralığında olması güncel PLC örneğini garanti eder mi?",
        "answer": "Hayır; bayat örnek tutulabilir, yaş ve kalite ayrıca denetlenmelidir."
      },
      "uncertainty": {
        "title": "Geçerli sinyal, gizli ofset ve belirsizlik",
        "teach": "Bağımsız standart belirsizlikler ağırlıkların kareleriyle birleştirilir; ortak 0,5 °C bileşen ortalamayla yok olmaz. Bu elektriksel bütçe ısıl gecikme, seviye hatası ve tabakalaşma örnekleme hatasını içermez.",
        "terminals": "TT ve AI ölçüm zinciri doğru akımda olsa bile PT100 veya kalibrasyon ofseti bulunabilir. Eğitim gerçek referansı gerçek tesiste otomatik mevcut kabul edilmez.",
        "visual": "Yeşil tüm tank tahmini beyaz referanstan sapabilir. Kalite tablosu yeşil olsa bile ofset gizli kalabilir. Elektriksel u kartı °C biriminde standart belirsizliktir.",
        "experiment": "Önce bağımsız u değerini 4 °C yap ve u kartını karşılaştır. Ayrı deneyde bias seç, geçerli kaliteye rağmen referans farkını incele.",
        "question": "Üç eşit bağımsız kanal ortalamasında ortak ofset kendiliğinden küçülür mü?",
        "answer": "Hayır. Ortak hata ortak kalır; yalnız bağımsız bileşen ağırlıklarla azalabilir."
      }
    }
  }
};if(typeof module!=="undefined"&&module.exports)module.exports=data;else globalThis.SEN29EduContent=data;})();
