# SEN — 14 YAŞ ÖĞRENCİ ODAKLI SENSÖR PEDAGOJİSİ V1.1 (LOCKED)
16.12.2026 — Kullanıcının açık talimatı. SEN uzman hattında bağlayıcı ek kuraldır. Merkezi PROTOCOL.md, NİHAİ LOCKED, önceki kazanımlar, güvenlik, kalite, gerçek kaynak, kurtarma, regresyon ve ANA teslimi aynen korunur. Bu dosya GitHub sunucu dal koruması değildir.

## Amaç ve öncelik
14 yaşındaki meslek lisesi öğrencisi sensörü tanır, uygun sensörü seçer, bağlantı kurar, fiziksel olayı ve sinyali eşzamanlı gözler, ölçer, yanlış bağlantıyı teşhis eder. Her tur öğrenciye görünen bir somut ders/deney kazanımı önceliklidir. Teknik iç denetim, ABA, tarihsel kurtarma ve kabul çalışmaları gerekli oldukları ölçüde devam eder; pedagojik hedefin yerine geçmez. Gereksiz yeni modül, menü, test veya rapor üretme; mevcut çalışan eğitimi iyileştir. Önce bir örneği güçlü yap, sonra aynı standardı diğer derslere uygula.

## Mevcut laboratuvar sınırı — 16.12.2026
Kullanıcının açık kararı: Yeni laboratuvar, bağımsız deney ekranı, dashboard kartı, rota veya paralel eğitim modülü oluşturulmaz. Mevcut laboratuvarlar, deneyler, bağlantı modelleri, işlevler ve navigasyon korunur. Görselleştirme, animasyon, şema ve ölçüm grafikleri mevcut deneylerin içinde geliştirilir; önce mevcut envanter ve kaynak incelenir. Yeni sensör kapsamı ancak mevcut ekran ve deney yapısında uygun yerde ele alınır; yeni laboratuvar için ayrıca açık kullanıcı izni gerekir. Gereksiz tekrar test ve rapor yok; değişikliğe yönelik gerekli doğrulama yapılır.

## Öğretim sırası
Neyi algılar → nerede kullanılır → nasıl bağlanır → tahmin et → fiziksel olayı değiştir → sinyal ve ölçüyü izle → yanlış bağlantıyı bul → gerekçeli kısa pekiştirme. Her ekran tek ana kavram; kısa doğal Türkçe, terim önce basit sonra teknik açıklama. Görsel ve metin aynı veri modelinden beslenir; öğrencinin yanlış anlamasına yol açan metaforlar kullanılmaz.

## Zorunlu kapsam (mevcut dersler korunarak envanterlenir)
İndüktif, kapasitif, optik (karşılıklı, reflektörlü, yansımalı), ultrasonik, lazer mesafe, radar, lineer cetvel/LVDT, enkoder, reed/Hall, limit switch, sıcaklık (PT100, NTC/PTC, termokupl), basınç, seviye, akış, nem, gaz, alev, kuvvet/yük, titreşim ve diğer endüstriyel tipler. Sınıflandırma: ölçülen fiziksel büyüklük, algılama ilkesi, çıkış türü ve tel sayısı birbirinden ayrılır. BERO Siemens'in yaklaşım anahtarı ticari adı; tüm sensörleri aynı tür sayma. BERO temassız bekçi metaforu, örneğin metal algılayan indüktif tür için kullanılır.

## Görsel ve deney standardı
Gerçek üretici görseli/STEP varsa doğrulanmış model; yoksa açıkça etiketlenmiş temsili çizim. Şema, pano/terminal, kablo ve ölçüm noktaları eşleşir. Hareketli metal hedef, kapasitif farklı malzemeler, optik ışık kesme, güvenli sanal alev, tank dolum/boşaltma, sıcaklık/basınç, lazer hedefi ve lineer cetvel gibi fiziksel olaylar öğrenci kontrolünde hareket eder. Görsel hareket, sensör LED'i, PLC durumu, çıkış sinyali ve ölçü aynı hesap sonucuyla güncellenir. Dijital 0/1 ile fiziksel gerilim ve PNP/NPN ayrı açıklanır; analog 0–10 V ve 4–20 mA grafik/ölçek, birim, geçerli ölçü/arıza farkı gösterilir. Zaman grafiği ancak gerçek model zamanı varsa; giriş-çıkış grafiği zaman diye adlandırılmaz. Kopuk veya belirsiz ölçüm, geçerli sıfır olarak gösterilmez.

## Bağlantı ve kavram doğruluğu
2/3/4 telli yapı tek başına sinyal türünü belirlemez. İki telli seri anahtar, 4–20 mA loop, 2/3/4 telli RTD ve ayrı beslemeli transmitter ayrı örneklerdir. 3 telli tipik DC kahverengi L+, mavi M, siyah çıkış; beyaz ve diğer uçlar modele göre değişir. PNP kaynaklar, NPN akım çeker; uygun PLC giriş ortak ucu ve yük gösterilir. NO/NC ile PNP/NPN karıştırılmaz. Gerçek cihazda katalog ve uygun gerilim/akım sınırı esas; simülasyon fiziksel hasar veya güvenlik sertifikası iddiası değildir. Alev/enerji/sıvı deneyleri sanal ve güvenli olmalıdır. Öğrenciye yanlış bağlantı belirtisi, neden ve düzeltme öğretilir. Analog fiziksel büyüklükle aynı anda çıkış ve PLC ölçeği gösterilir; 4 mA geçerli sıfır örneği, kopuk döngü ve referans kaybı ayrı gösterilir.

## Kabul ve aktarım
Her tur hangi dersin hangi kazanımı güçlendirildi, gerçek kaynak ve model/şema bağlantısı, kontrol edilen örnekler ve açık native/ürün kapıları kaydedilir. Öğrenciye doğrudan fayda ve yanlış anlama kontrolü öncelikli. ANA ortak dashboard/yayın sahibi; doğrudan runtime yayını yok. Kural yolu her yeni SEN aktarımında korunur. Kullanıcıdan kurulum veya rutin test isteme; kısa devam promptu üret.
