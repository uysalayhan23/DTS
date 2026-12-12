/* R32 read-only lesson configuration */
(function(r){const d={
  "sensor-lab-sen09a": {
    "fields": {
      "pct": "Gerçek seviye",
      "reading": "Ham INT",
      "status": "Pompa ve ölçüm"
    },
    "lessons": [
      {
        "title": "Ölçüm kopukluğu: seviye sıfır değildir",
        "teach": "Adım başındaki LT örneği pompa kararını oluşturur. Kopukluk 0 mA olarak yorumlanır; bu eğitim modelinde ham INT 32767 tanı işaretidir, ölçülen seviye geçersizdir. 32767 bütün gerçek PLC modüllerinde aynı tanıyı ifade etmez. Bu model pompayı durdurur fakat tank tüketimle boşalmaya devam eder.",
        "visual": "Mavi alan gerçek sıvı; yeşil pompa çalışır, gri durur. Kesikli çizgi işlevsel ölçüm yolu, gerçek kablo kesiti değildir.",
        "task": "Başlangıcı kaydet, kopuk kutusunu işaretle. Gerçek seviye aynı kalırken ölçüm geçersiz olmalı. Ardından adımla; bu ikinci, zamana bağlı deneydir.",
        "question": "0 mA, %0 seviye ile aynı mı?",
        "answer": "Hayır. Sağlıklı nominal %0 seviyesi 4 mA; 0 mA kopukluk olarak ele alınır."
      },
      {
        "title": "Histerezis ve adım başı karar",
        "teach": "%30 ve altı pompa açılır, %70 ve üstü kapanır; arada önceki komut tutulur. Giriş debisi yalnız pompa ON iken eklenir. Adım sonu görüntüsü karar anındaki seviye değildir.",
        "visual": "Sıvı yüksekliği yüzde, debi %/s. Renk yalnız komut durumunu gösterir, motorun fiziksel elektrik akımını değil.",
        "task": "Sıfırla, varsayılan 25% seviyede bir saniye ilerlet. 8−3=5 yüzde puan artış ve ON bekle. Bu bir durum geçişidir.",
        "question": "Seviye 40% iken pompa durumu yalnız seviyeden çıkar mı?",
        "answer": "Hayır, önceki pompa durumu da gerekir."
      }
    ]
  },
  "sensor-lab-sen09b": {
    "fields": {
      "status": "AI / AO / debi / alarm",
      "level": "Tank seviyesi",
      "hz": "Sürücü komutu",
      "wires": "Kablolar"
    },
    "lessons": [
      {
        "title": "AI ve AO dönüş yolları farklıdır",
        "teach": "24+→TX+, TX−→AI+, AI−→0V akım çevrimidir. AO+→VFD+ ve AO−→VFD− gerilim komutunun iki ucudur. AI sağlıklı iken AO kopabilir; model alarm ile Hz komutunu sıfırlar.",
        "visual": "Mavi sıvı seviyesi; kesikli yatay çizgiler %30/%70; trend x ekseni son en fazla 60 örnek, y ekseni 0–100% (yüksek seviye yukarı). Kablo listesi gerçek model topolojisidir.",
        "task": "Hazır bağlantıda adımla, başlangıcı kaydet. AO− ↔ VFD− kablosunu sök, adımla. AI ham değeri mevcutken AO kopuk alarmı ve 0 Hz gözle.",
        "question": "AI sayısı mevcutken sürücü neden durabilir?",
        "answer": "AO yolu bağımsız kopmuş olabilir; alarm kontrolü engeller."
      },
      {
        "title": "Alarm hafızası ve reset",
        "teach": "Arıza ortadan kalkınca alarm otomatik silinmez. Reset komutu yalnız mevcut arıza yoksa eski alarmı kaldırır; reset de bir zaman adımı yürütür.",
        "visual": "Hz komut göstergesi, debi %/s ve seviye trendi ayrı büyüklüklerdir; trend gerçek süre değil adım dizisidir.",
        "task": "Transmitter arızasını seç, adımla. Seçimi kaldır, adımla ve başlangıcı kaydet. Alarm reset düğmesine bas; alarmın kalktığını gözle.",
        "question": "Kablo hâlâ kopukken reset yeterli mi?",
        "answer": "Hayır. Aktif arıza önceliklidir."
      }
    ]
  },
  "sensor-lab-sen10": {
    "fields": {
      "status": "Model durumu",
      "metrics": "Ölçüm sonuçları",
      "diag": "Tanı ipuçları",
      "clock": "Zaman / olay sayısı",
      "answer": "Ölçüm veya teşhis sonucu"
    },
    "lessons": [
      {
        "title": "Yanlış DMM jakı ile fiziksel kopukluğu ayır",
        "teach": "V probu AI+ ile AI− arasında potansiyel farkını okur. mA jakı dönüş yolunda seri bağlanır. DMM modunu değiştirip eski jak bağlantısını bırakırsan model WRONG_JACK verir. Bu, transmitterin mutlaka bozuk olduğunu kanıtlamaz.",
        "visual": "Sarı uçlar seçilebilir terminallerdir; çizgiler bağlantı topolojisi, canlı sınıfı ise geçerli pozitif akım koşuludur. Gerilim payı V, INT boyutsuz ham sayıdır.",
        "task": "Varsayılan V bağlantısında hazır devreyi kur, başlangıcı kaydet. Yalnız DMM modunu mA yap; WRONG_JACK bekle. Sonra ayrı deneyde hazır bağlantı ile seri ölçümü kur.",
        "question": "mA jakı paralel bağlanır mı?",
        "answer": "Hayır. Gerçek donanımda kısa devre riski vardır; enerjisiz güvenli yeniden bağlantı gerekir."
      },
      {
        "title": "Donmuş sinyal ve kalibrasyon ofseti",
        "teach": "Donmuş transmitter belirli bir seviyeye karşılık gelen akımı üretmeye devam edebilir. Gerilim ve akım geçerli olsa da LT/PT uyuşmayabilir. Model uyuşmazlığı kesin arıza tanısı saymaz.",
        "visual": "Ölçüm ekranındaki normal durum elektriksel geçerliliktir; tanı satırı süreç tutarlılığını ayrıca bildirir.",
        "task": "Varsayılan TX ve hazır V devresinde başlangıcı kaydet. Arıza seçimini frozen yap; akım ve uyuşmazlık metnini karşılaştır.",
        "question": "Geçerli 4–20 mA değeri gerçek prosesin doğru ölçüldüğünü garanti eder mi?",
        "answer": "Hayır. Donma, ofset veya proses varsayımı hatası olabilir."
      }
    ]
  },
  "sensor-lab-sen11b": {
    "fields": {
      "status": "Native durum",
      "raw": "Ham AI",
      "ai": "Geçerli AI",
      "hz": "Motor Hz",
      "mag": "Akım büyüklüğü",
      "signed": "İşaretli AO",
      "detail": "Ölçüm gerekçesi"
    },
    "lessons": [
      {
        "title": "Referans kopukluğunda yeniden çözüm",
        "teach": "Sensor − ile V20/5 dönüşü kontrol topolojisinin parçasıdır. Kopuk dönüşte ham çözücü değeri görülebilir; SEN koruması geçerli AI ve RUN kararını ayrıca değerlendirir.",
        "visual": "Yeşil çizgi doğrulanan bağlantı, kırmızı eksik bağlantı; değerler ancak RUN çözümü ardından güncellenir.",
        "task": "V20 hazır projede RUN ile çöz, başlangıcı kaydet. Referansı kes ve RUN ile yeniden çöz. Kilit ve geçerli AI/Hz alanlarına bak.",
        "question": "Ham sayısal akım varsa RUN zorunlu mu?",
        "answer": "Hayır, topoloji ve geçerli ölçüm koşulları ayrıca gereklidir."
      },
      {
        "title": "İşaretli akım ile büyüklük",
        "teach": "AO ölçü uçları ters çevrildiğinde işaretli okuma yön değiştirir. Büyüklük mutlak değerdir; fiziksel yön bilgisi değildir.",
        "visual": "mA göstergelerinde büyüklük ve işaret ayrı; bu model gerçek V20 firmware kabulü değildir.",
        "task": "V20 hazır projede RUN ile çöz, başlangıcı kaydet. AO uçlarını ters çevir ve yeniden RUN. Büyüklük ile işaretli değeri karşılaştır.",
        "question": "−10 mA ve +10 mA aynı yön mü?",
        "answer": "Hayır, büyüklük eşit olsa da ölçüm yönleri zıttır."
      }
    ]
  },
  "sensor-lab-sen12a": {
    "fields": {
      "progress": "Vaka",
      "mode": "Sanal durum",
      "meter": "Son ölçüm",
      "count": "Farklı ölçüm sayısı",
      "log": "Ölçüm günlüğü",
      "error": "Uyarı",
      "needed": "Kanıt koşulu"
    },
    "lessons": [
      {
        "title": "STOP sürekliliği, RUN işlev ölçümü",
        "teach": "Sanal STOP sırasında bağlantı sürekliliği sorgulanır; RUN sırasında geçerli AI, ham AI, frekans ve işaretli AO ölçülür. STOP burada gerçek enerji izolasyonu sertifikası değildir.",
        "visual": "Düğmelerin etkinliği modelin ölçüm koşulunu gösterir; ölçüm defteri önceki kayıtları saklar.",
        "task": "STOP durumunda referans sürekliliğini ölç. Başlangıcı kaydet. RUN seç, geçerli AI ölçümünü al; iki kaydı ve farklı ölçüm sayısını karşılaştır.",
        "question": "RUN ile STOP ölçümleri birbirinin yerine geçer mi?",
        "answer": "Hayır; birisi bağlantı, diğeri işlevsel davranış hakkında kanıt verir. Gizli vaka yanıtı açıklanmıyor."
      }
    ]
  },
  "sensor-lab-sen12b": {
    "fields": {
      "progress": "Vaka",
      "title": "Konu",
      "meter": "Son ölçüm",
      "distinct": "Farklı ölçüm / kayıt",
      "log": "Ölçüm geçmişi",
      "error": "Uyarı",
      "proof": "Değerlendirme"
    },
    "lessons": [
      {
        "title": "Tekrarlanan ölçüm bağımsız kanıt değildir",
        "teach": "Ölçüm geçmişinde aynı kimliği tekrar ölçmek kayıt sayısını artırır, farklı ölçüm sayısını artırmaz. Birim ve koşul önemlidir. Sınav gerekli ölçüm kimliklerini değerlendirir.",
        "visual": "RUN/STOP düğmeleri izinli ölçümleri değiştirir; görünür günlük ölçüm geçmişidir, gerçek zaman dalga şekli değildir.",
        "task": "STOP iken etkin bir ölçüm seç. Başlangıcı kaydet ve aynı ölçümü tekrar al. Kayıt sayısı artmalı, farklı ölçüm sayısı aynı kalmalı.",
        "question": "Aynı ölçümü üç kere yapmak üç farklı kanıt mı?",
        "answer": "Hayır; tekrar edilebilirlik farklı ölçüm noktasıyla aynı şey değildir."
      }
    ]
  },
  "sensor-lab-sen12c": {
    "fields": {
      "progress": "Vaka",
      "model": "Model türü",
      "revision": "Bağlantı revizyonu",
      "meter": "Ölçüm",
      "error": "Uyarı",
      "log": "Revizyonlu kayıtlar",
      "selected": "Seçili uçlar"
    },
    "lessons": [
      {
        "title": "Onarım öncesi ve sonrası ölçüm revizyonu",
        "teach": "İlk bağlantı düzenlemesinden önce başlangıç RUN A ölçümü ve hatalı bağlantıya ilişkin STOP süreklilik kanıtı gerekir. Her kablo değişikliği revizyonu artırır. Son revizyonda iki RUN ölçümü olmadan gönderim kabul edilmez.",
        "visual": "Yeşil çizgiler çizilen kabloyu, seçili uç rengi seçim durumunu gösterir; süreklilik yalnız modelin bağlantı grafiğidir, gerçek ohm ölçümü değildir.",
        "task": "Henüz onarım yapmadan başlangıcı kaydet ve Gönder düğmesine bas. Onarım yapılmadı uyarısını incele. Gizli kablo çözümü verilmeden gerekli kanıtları topla.",
        "question": "Önceki revizyondaki doğru değerler son onarımı kanıtlar mı?",
        "answer": "Hayır. Son revizyonun iki RUN ölçümü ve başarılı model kontrolü gereklidir."
      }
    ]
  },
  "sensor-lab-student-sen12c": {
    "fields": {
      "total": "Toplam",
      "rows": "Rapor tablosu",
      "status": "İçe aktarma uyarısı"
    },
    "lessons": [
      {
        "title": "Rapor biçimi doğrulaması özgünlük değildir",
        "teach": "Merkez sürüm, kapsam, vaka sayısı, kayıt sıra numarası ve puan toplamını denetler. Aynı kapsam tekrar yüklenirse öncekini değiştirir; kriptografik imza kontrolü veya özgünlük kanıtı yoktur.",
        "visual": "Tablo her sınav kapsamı için bir satır, toplam ise yalnız yüklenen raporların puanıdır. Boş liste 0/0 rapor demektir; sınav başarısızlığı değildir.",
        "task": "Gerçek bir tamamlanmış sınav JSON raporunu yükle. Aynı raporu yeniden yükle; toplam artmamalı. Sonra listeyi temizle. Test ortamındaki sentetik dosya gerçek sınav kanıtı değildir.",
        "question": "Üç rapor toplamı fiziksel yetkinlik sertifikası mı?",
        "answer": "Hayır. Biçim denetimi ve puan toplama, bağımsız kabul ya da özgünlük doğrulaması değildir."
      }
    ]
  }
};if(typeof module!=="undefined")module.exports=d;else r.SEN32Edu=d;})(globalThis);
