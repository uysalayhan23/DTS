# Devre Tasarım Stüdyosu — Kalıcı Çalışma Anayasası (2026-10-23)

**Tek yetkili repo/dal:** `uysalayhan23/DevreTasarimStudyo` / `main`. Bu belge `AGENTS.md` ve `docs/KURALLAR_VE_KILITLER.md` ile birlikte okunur; kilitleri gevşetmez. Kullanıcının yeni açık talimatı önceliklidir.

## Amaç
1.686 dersin **teknik olarak doğru ve pedagojik olarak öğretici** olması. Amaç rapor hazırlamak veya yalnız PASS yazmak değil, kaynak hatasını **bulmak → gerçekten düzeltmek → pozitif/negatif hedefli testle kanıtlamak → [skip ci] ile main'e teslim etmek → kabul ve ilerleme kaydını güncellemek**tir.

## Oturum açılış zorunluluğu
1. Canlı `main` HEAD ve yazma erişimini doğrula; yerel ZIP/checkout ile SHA farkını kontrol et.
2. `AGENTS.md`, bu belge, `ACCEPTANCE_PROTOCOL.md`, `NEXT_TASK.md`, `LESSON_PROGRESS.json` ve `LESSON_EVIDENCE.jsonl` oku. Var olmayan kaydı var sayma.
3. Önceki PASS ve HOLD kayıtlarını koru. Mevcut testleri baştan koşturma; yalnız açık kusuru hedefle.
4. `NEXT_TASK.md` içindeki işe devam et; görev gerçekten bitmeden başka dersi tamamlandı sayma.
5. Önceki sohbetlerin kendi başına güvenilir kabul kanıtı olmadığını, SHA ve native test kanıtının esas olduğunu unutma.

## Dersin gerektirdiği kalite
- **Teknik:** gerçek katalog pinleri, devre topolojisi, bağlantı/terminal eşleşmesi, simülasyon dinamiği, ölçü aleti pozitif ve negatif davranışı; 3D/fiziksel görsel gerektiren derslerde ölçek, terminal-kablo hizası ve gerçek görsel doğrulaması.
- **Pedagojik:** sade, samimi, doğal, hikâye gibi; öğrencinin neyi, neden ve nasıl yaptığını açıklayan kısa adımlar; monoton/robotik metin yok. Kavramsal kartı çalışan kablolu devre diye sunma.
- **Doğrulama:** çalıştırılmamış native testi PASS, görülmemiş Windows/Edge görünümünü kabul, eksik dosyayı onarılmış ilan etme.
- **İlerleme:** ekran sayacı ile kanıt defterini karıştırma. Önceden bildirilen 77/1686 *tarihsel sıralı ilerleme göstergesidir*; 77 ders için bağımsız yeni sertifikasyon değildir. Artış ancak kabul kanıtıyla olur.

## Çözüm zorunluluğu — sonsuz döngü yasağı
- FAIL → kök neden; kod / test beklentisi / kaynak eksikliği ayrımı; küçük gerçek onarım; yeniden hedefli test.
- Aynı değişikliği kanıtsız yineleme. Her deneme yeni hipotez ve kanıt taşımalı.
- En çok **3 anlamlı farklı onarım yaklaşımı**; bu sayı yüzeysel tekrar veya test sayısı değil.
- Üç deneme sonuç vermezse açık blocker, yapılan denemeler, elde edilen test kanıtı ve yeniden açma koşulunu kaydet; sahte PASS/COMPLETE yok.
- Güvenli uygulanabilir farklı yöntem/kanıt çıkarsa tekrar aç. Engelli tek ders bağımsız kalan 1.685 dersi durdurmaz; sıralı görev kuyruğunda blocker'ı kaybetme.
- İlerleme için testleri gevşetme, korumalı kabloları sessizce değiştirme, kabul şartını atlama. Eksik test ve fiziksel kabul ayrı izlenir.

## Korunacak kilitler
Golden, AGENTS.md, BASLAT.bat (`file:///dist/index.html` çevrimdışı), NE555 ve iki-BD139, SC119–123 HOLD, SC128/131 native pending, SC256/262, SC387, Arduino D2/A0, TDA2030/TDA7293, bütün önceki PASS ve kabul edilmiş kaynaklar, Edge/3D kabul; Miller/Boot Strobe REVIEW. GitHub Actions, Work/Codex, force-push, geçici dal, rapor-only commit ve gereksiz QA tekrarları yasak.

## Her dersin rapor biçimi
Ders kimliği ve gerçek değişen dosyalar; teknik ve pedagojik sonuç; hedefli pozitif/negatif native kanıt; tam canlı HEAD ve uzak blob SHA; kabul/engel; **tamamlanan / 1686, yüzde, kalan**; kullanıcıdan gerçekten beklenen tek şey (yoksa 'Senden hiçbir işlem beklemiyorum'). Arka planda çalışma iddiası yoktur.


---

## 2026-12-10 — Bağlayıcı görsel üretim standardı V1.0 (ANA / LAB / SEC / SEN)

Kullanıcının açık talimatıyla aşağıdaki 19 maddelik standart eksiksiz eklenmiştir. Mevcut kilitler, fiziksel ölçek sözleşmesi, dosya sahipliği, çevrimdışı çalışma, gerçek kabul ve yayın yetkileri aynen korunur. Şema, ölçüm grafiği ve teknik veri görünümleri mühendislik doğruluğuna uygun kalır; fiziksel model gerektiren görseller statik şema veya temsili render ile kabul edilmez. Her yeni görsel için Q1–Q4 kanıtı ayrı kaydedilir; test edilmemiş ölçüt PASS değildir.

# ENGINEERING-ACCURATE PHOTOREALISTIC 3D CGI TECHNICAL VISUALIZATION
## Mühendislik Doğruluklu Fotogerçekçi 3D Teknik Görselleştirme Standardı V1.0

### 1. TEMEL VE BAĞLAYICI GÖRSEL ÜRETİM STANDARDI

Proje kapsamında üretilecek bütün elektrik, elektronik, elektromekanik, mekanik, endüstriyel otomasyon, enerji, güvenlik, ölçme, kontrol ve eğitim materyallerinde aşağıdaki görsel üretim standardı uygulanacaktır:

**Engineering-Accurate Photorealistic 3D CGI Technical Visualization with Precision CAD Geometry, Physically Based Rendering, Interactive Technical Cutaway, Realistic Industrial Materials and Physically Accurate Functional Animation.**

Bütün görseller, gerçek bir endüstriyel ürünün profesyonel mühendislik yazılımlarıyla modellenmiş ve yüksek kaliteli stüdyo ortamında render edilmiş karşılığı niteliğinde olmalıdır.

Basit, sembolik, çizgi film tarzında, oyuncak görünümünde veya mühendislik gerçekliğinden uzak modeller kabul edilmeyecektir.

### 2. ZORUNLU GÖRSEL KALİTE TEKNİKLERİ

Üretilen içeriğin niteliğine uygun olarak aşağıdaki teknikler kullanılacaktır:

- Photorealistic 3D CGI Rendering
- High-Fidelity Industrial Product Visualization
- Precision CAD-Style Modeling
- Physically Based Rendering (PBR)
- Technical Cutaway Rendering
- Cross-Section Visualization
- Exploded View Rendering
- Transparent and X-Ray Visualization
- Orthographic Engineering Visualization
- Isometric Technical Visualization
- Three-Quarter Perspective Rendering
- Macro Technical Visualization
- Global Illumination
- Ambient Occlusion
- Physically Accurate Reflections
- Ray-Traced Lighting veya eşdeğer görsel kalite
- Realistic Material Textures
- Soft Contact Shadows
- Functional Mechanical Animation
- Electromagnetic Field Visualization
- Interactive Educational 3D Simulation

Kullanılacak teknikler yalnızca görsel estetik amacıyla değil, teknik bilgi aktarımını ve öğrencinin konuyu anlamasını güçlendirmek amacıyla seçilecektir.

### 3. MÜHENDİSLİK DOĞRULUĞU

Görsel gerçekçilikten önce mühendislik doğruluğu sağlanacaktır.

Her model için aşağıdaki özellikler doğrulanacaktır:

- Gerçek fiziksel boyutlar
- Gerçek geometrik oranlar
- Üretici katalog ölçüleri
- Mekanik montaj ilişkileri
- Elektriksel bağlantı noktaları
- Terminal sayıları ve konumları
- Terminal isimleri ve numaraları
- Pin dizilimleri
- Elektriksel polariteler
- İç bileşenlerin gerçek yerleşimi
- Malzeme özellikleri
- Mekanik hareket yönleri
- Elektriksel çalışma prensipleri
- Montaj ve sökme sıraları
- Enerji aktarım yolları
- Isı oluşumu ve dağılımı
- Elektriksel ve mekanik güvenlik sınırları

Üretici katalogları, teknik çizimler, veri sayfaları, güvenilir mühendislik kaynakları ve ilgili ders kitapları öncelikli referans olarak kullanılacaktır.

Doğrulanmamış teknik bilgiler kesin gerçekmiş gibi gösterilmeyecektir.

Kaynağı bulunamayan ölçüler veya iç yapılar açıkça temsili olarak işaretlenecektir.

### 4. GERÇEK FİZİKSEL BOYUTLANDIRMA

Bütün ürün ve malzeme modelleri gerçek dünyadaki fiziksel boyutlarına göre oluşturulacaktır.

- Milimetre tabanlı ortak fiziksel ölçülendirme kullanılacaktır.
- Ürünler arasındaki gerçek boyut ilişkileri korunacaktır.
- Boyutlandırma görsel tahminlerle yapılmayacaktır.
- DIN rayı, montaj plakası, bağlantı elemanları ve kablo kanalları gerçek ölçüleriyle temsil edilecektir.
- Küçük bir röle büyük bir kontaktörden daha büyük gösterilmeyecektir.
- Terminal aralıkları ve montaj delikleri doğrulanacaktır.
- Eğitim amacıyla yapılan büyütmeler fiziksel modelin gerçek boyutunu değiştirmeyecektir.
- Kamera yakınlaştırması ile fiziksel ölçek birbirinden bağımsız tutulacaktır.

Devre tasarım alanlarında, elektrik panolarında ve malzeme kütüphanelerinde ortografik üstten veya montaj düzlemine dik görünüm kullanılacaktır.

Perspektif kaynaklı boyut bozulmalarına izin verilmeyecektir.

### 5. GERÇEKÇİ MALZEME VE YÜZEY ÖZELLİKLERİ

Her bileşen gerçek üretim malzemesine uygun biçimde modellenmelidir.

Aşağıdaki malzemelerin görsel karakteristikleri birbirinden doğru şekilde ayrılmalıdır:

- Bakır
- Emaye kaplı bakır tel
- Alüminyum
- Dökme demir
- Paslanmaz çelik
- Silisyumlu elektrik sacı
- Lamine manyetik çekirdek
- Ferrit
- Pirinç
- Gümüş alaşımlı kontak
- Endüstriyel plastik
- Bakalit
- Seramik
- Kauçuk
- İzolasyon malzemeleri
- PVC kablo izolasyonu
- Epoksi
- FR4 baskılı devre kartı
- Endüstriyel boyalı metal

Malzemelere uygun renk, parlaklık, pürüzlülük, yansıma, metaliklik, yüzey dokusu ve şeffaflık özellikleri uygulanacaktır.

Bütün parçalar aynı plastik veya metal görünümünde olmayacaktır.

### 6. TEKNİK KESİT GÖRSELLEŞTİRMESİ

İç yapısı eğitim açısından önemli olan her ürün için teknik kesit görünümü hazırlanacaktır.

Kesit görselleri:

- Gerçek iç bileşenleri ortaya çıkarmalıdır.
- Parçaların fiziksel montaj ilişkilerini korumalıdır.
- Kesilen yüzeyleri gerçekçi göstermelidir.
- Kesit dışında kalan bileşenleri bozmamalıdır.
- Elektriksel bağlantıları anlaşılır göstermelidir.
- Mekanik hareket mekanizmalarını görünür kılmalıdır.
- Parçaların isimlerini ve görevlerini öğretmelidir.
- İç yapı hakkında yanlış veya yanıltıcı bilgi oluşturmamalıdır.

Örneğin bir asenkron motor modelinde stator, rotor, oluklar, sargılar, hava aralığı, rulmanlar, mil, klemens kutusu, fan, fan muhafazası ve gövde gerçek motor yapısına uygun gösterilmelidir.

Rastgele oluşturulmuş, fiziksel olarak birbirine geçemeyen veya gerçek üründe bulunmayan bileşenler kullanılmayacaktır.

### 7. PATLATILMIŞ MONTAJ GÖRÜNÜMÜ

Uygun ürünlerde Exploded View oluşturulacaktır.

Patlatılmış görünümlerde:

- Parçalar gerçek montaj eksenleri boyunca ayrılmalıdır.
- Montaj sırası korunmalıdır.
- Bağlantı elemanları doğru konumlandırılmalıdır.
- Parçaların birbirleriyle ilişkileri gösterilmelidir.
- Her parçanın adı, görevi ve malzemesi açıklanabilmelidir.
- Sökme ve yeniden montaj animasyonu hazırlanabilmelidir.

Parçalar dekoratif veya rastgele şekilde dağıtılmayacaktır.

### 8. ZORUNLU GÖRÜNÜM MODLARI

Teknik ve pedagojik açıdan uygulanabilir olan ürünlerde aşağıdaki görünüm seçenekleri sağlanacaktır:

1. Fotogerçekçi dış görünüm
2. Ön görünüm
3. Arka görünüm
4. Sağ görünüm
5. Sol görünüm
6. Üst görünüm
7. Alt görünüm
8. İzometrik görünüm
9. Üç çeyrek perspektif
10. Boyuna teknik kesit
11. Enine teknik kesit
12. Patlatılmış montaj görünümü
13. Şeffaf gövde görünümü
14. İç bileşen inceleme görünümü
15. Elektriksel bağlantı görünümü
16. Çalışma prensibi görünümü
17. Arıza durumu görünümü
18. Etkileşimli eğitim görünümü

Bütün görünüm modları mümkün olduğunda aynı doğrulanmış temel modelden türetilmelidir.

Farklı görünümlerde ürün geometrisi, terminal konumu veya fiziksel bileşenler değişmemelidir.

### 9. FİZİKSEL OLARAK DOĞRU ANİMASYONLAR

Animasyonlar dekoratif hareketlerden ibaret olmayacaktır.

Her animasyon gerçek bir fiziksel olayın, mekanik hareketin veya elektriksel çalışma prensibinin öğretici karşılığı olmalıdır.

Uygun sistemlerde aşağıdakiler görselleştirilecektir:

- Motor dönüşü
- Rotor ve stator ilişkisi
- Elektromanyetik kuvvet
- Döner manyetik alan
- Manyetik akı
- Elektrik akımı
- Gerilim değişimi
- Faz ilişkileri
- Kontak açılması ve kapanması
- Röle bobininin enerjilenmesi
- Kontaktör nüvesinin hareketi
- Piston hareketi
- Dişli hareketi
- Mekanik kuvvet aktarımı
- Transformatör çalışma prensibi
- Isınma ve soğuma
- Sensör algılama
- Yarı iletken anahtarlama
- Elektriksel geçici rejimler
- Koruma elemanlarının çalışması
- Arıza oluşumu ve koruma tepkisi

Animasyonun hareket yönü, çalışma sırası, zamanlaması ve sebep-sonuç ilişkisi fiziksel gerçeklikle uyumlu olmalıdır.

Öğretim amacıyla yavaşlatılan, hızlandırılan veya büyütülen fiziksel olaylar kullanıcıya belirtilmelidir.

### 10. ELEKTRİKSEL GÖRSELLEŞTİRME

Elektriksel olayların gösteriminde kontrollü ve tutarlı bir görsel dil kullanılacaktır.

Gerektiğinde aşağıdakiler ayrı katmanlar hâlinde gösterilecektir:

- Gerilim
- Geleneksel akım yönü
- Elektron hareketi
- Alternatif akım
- Doğru akım
- Manyetik akı
- Elektrik alan
- Faz açıları
- Enerji aktarımı
- Aktif güç
- Reaktif güç
- Görünür güç
- Isıl kayıplar
- Kaçak akım
- Kısa devre
- Aşırı akım
- Topraklama
- Koruma devreleri

Görsel efektler gerçek fiziksel olayların yerine geçmeyecektir.

Elektrik akımının, manyetik alanın veya elektromanyetik kuvvetin temsili gösterimi gerçek hesaplamalarla ve çalışma prensibiyle uyumlu olacaktır.

### 11. ETKİLEŞİMLİ 3D MODEL STANDARDI

Uygulama ortamı desteklediğinde modeller aşağıdaki işlevlere sahip olacaktır:

- 360 derece döndürme
- Yakınlaştırma ve uzaklaştırma
- Serbest kamera hareketi
- Ortografik ve perspektif kamera seçimi
- Parça seçimi
- Seçilen parçayı vurgulama
- Bileşen gizleme ve gösterme
- Şeffaflık ayarı
- Dinamik kesit düzlemi
- Patlatılmış görünüm mesafesi ayarı
- Montaj ve sökme animasyonu
- Animasyonu başlatma ve durdurma
- Animasyon hızını değiştirme
- Adım adım ilerleme
- Ölçülendirme
- Teknik bilgi gösterimi
- Elektriksel değerleri görüntüleme
- Çalışma koşullarını değiştirme
- Güvenli sanal arıza senaryoları
- Başlangıç görünümüne dönme

İşlevsiz, yalnızca dekoratif veya gerçek davranışı bulunmayan kontrol elemanları oluşturulmayacaktır.

Etkileşimli model istenen yerlerde statik bir görsel gerçek 3D model olarak kabul edilmeyecektir.

### 12. EĞİTİM VE PEDAGOJİK KALİTE

Bütün görsel içerikler mesleki ve teknik eğitimde kullanılabilecek nitelikte olmalıdır.

Öğrenci yalnızca bir ürünün dış görünümünü değil, aşağıdaki bilgileri de öğrenebilmelidir:

- Bu ürün nedir?
- Ne işe yarar?
- Hangi parçalardan oluşur?
- Hangi fiziksel prensiple çalışır?
- Elektrik bağlantıları nasıl gerçekleştirilir?
- Mekanik montajı nasıl yapılır?
- Enerji hangi yollardan aktarılır?
- Hangi koşullarda kullanılır?
- Hangi koşullarda kullanılmamalıdır?
- Nasıl ölçülür ve kontrol edilir?
- Hangi arızalar oluşabilir?
- Arızalar nasıl teşhis edilir?
- Hangi güvenlik tedbirleri alınmalıdır?

Türkçe açıklamalar doğal, anlaşılır, arkadaşça ve deneyimli bir meslek dersi öğretmeninin anlatımına uygun olmalıdır.

Teknik terimler doğru kullanılmalı, gereksiz robotik ifadelerden kaçınılmalıdır.

### 13. TEKNİK İNFOGRAFİK STANDARDI

İnfografiklerde fotogerçekçi 3D modeller, doğru teknik şemalar ve öğretici açıklamalar birlikte kullanılacaktır.

- Yüksek okunabilirlik
- Belirgin görsel hiyerarşi
- Büyük ve okunaklı yazılar
- Doğru Türkçe teknik terminoloji
- Dengeli renk kullanımı
- Numaralandırılmış bileşenler
- Anlaşılır açıklama okları
- Gerçekçi teknik kesitler
- Doğru elektriksel semboller
- Doğru bağlantı şemaları
- Kaynaklandırılmış teknik bilgiler
- Tutarlı renk ve sembol sistemi
- Yeterli boşluk ve kontrast
- Profesyonel mühendislik sunumu

Fotogerçekçi 3D modeller ile devre şeması sembolleri birbirinden ayrılmalı, ancak işlevsel olarak ilişkilendirilmelidir.

Elektrik devre şemalarında ilgili IEC standartlarına uygun semboller kullanılmalıdır.

### 14. AYDINLATMA, KAMERA VE RENDER KALİTESİ

Görsel üretiminde profesyonel endüstriyel ürün fotoğrafçılığı kalitesi hedeflenecektir.

- Gerçekçi stüdyo aydınlatması
- Yumuşak ve kontrollü gölgeler
- Doğal metal yansımaları
- Dengeli pozlama
- Yüksek kenar netliği
- Doğru renk üretimi
- Yüksek detay seviyesi
- Gerçekçi temas gölgeleri
- Temiz ve sade arka plan
- Teknik incelemeye uygun kamera açıları
- Statik çıktılarda mümkün olduğunda 4K veya 8K render kalitesi

Etkileşimli web uygulamalarında görsel kalite ile performans arasında kontrollü denge kurulacaktır.

Görsel kaliteyi artırmak adına uygulamanın çalışabilirliği ve kullanıcı deneyimi bozulmayacaktır.

### 15. YASAKLANAN GÖRSEL ÜRETİM YAKLAŞIMLARI

Aşağıdaki kusurlar kabul edilmeyecektir:

- Cartoon style
- Comic style
- Toy-like appearance
- Low-poly appearance
- Clipart-style graphics
- Oversimplified geometry
- Fake industrial components
- Hallucinated mechanical parts
- Incorrect electrical wiring
- Incorrect terminal numbering
- Incorrect pinouts
- Wrong physical proportions
- Impossible mechanical assemblies
- Floating components
- Unrealistic material appearance
- Distorted geometry
- Incorrect magnetic field representation
- Physically impossible animation
- Unreadable labels
- Random decorative effects
- Excessive glow effects
- Excessive reflections
- Misleading electrical connections
- Non-functional interactive controls
- Placeholder graphics
- Static images presented as interactive 3D models
- Unsupported claims of engineering accuracy

Kalitesiz model üretip daha sonra iyileştirmeyi planlayan yaklaşım yerine, ilk üretimden itibaren hedef kalite sağlanmalıdır.

### 16. GERÇEK UYGULAMA VE PERFORMANS

Uygulama içerisinde mümkün olduğunca gerçek model geometrisi, malzeme katmanları ve fiziksel bileşen ilişkileri kullanılacaktır.

Statik görseller yalnızca statik görsel gerektiren içeriklerde kullanılacaktır.

Etkileşimli simülasyonlarda gerçek çalışma davranışını temsil eden programlanmış modeller kullanılacaktır.

Mevcut uygulama mimarisi, yerel çalışma koşulları, çevrimdışı erişim, tarayıcı uyumluluğu ve kullanıcı performansı korunacaktır.

Görsel iyileştirmeler mevcut çalışan özellikleri, simülasyon doğruluğunu, kullanıcı kayıtlarını veya önceki geliştirme kazanımlarını bozmamalıdır.

### 17. DÖRT BOYUTLU KALİTE KABULÜ — 4/4

Her üretilen görsel, model, animasyon ve simülasyon aşağıdaki dört bağımsız kalite boyutundan geçmelidir.

**Q1 — Mühendislik Doğruluğu**

Geometrik, elektriksel, mekanik, fiziksel ve işlevsel doğruluk.

**Q2 — Görsel Kalite**

Fotogerçekçilik, malzeme kalitesi, detay seviyesi, aydınlatma ve profesyonel sunum.

**Q3 — Pedagojik Kalite**

Anlaşılabilirlik, doğru öğretim sırası, açıklama kalitesi ve öğrenme kazanımlarına katkı.

**Q4 — İşlevsel Kalite**

Animasyonların, etkileşimlerin, simülasyonların ve kullanıcı kontrollerinin gerçek çalışma doğruluğu.

Dört kalite boyutunun tamamı PASS olmadan ürün tamamlanmış olarak kabul edilmeyecektir.

Uygulanabilir olmayan kabul ölçütleri gerekçesiyle birlikte N/A olarak kaydedilecektir. Test edilmeyen özellikler PASS olarak gösterilmeyecektir.

### 18. ÜRETİM VE DOĞRULAMA METODOLOJİSİ

Her geliştirme turunda aşağıdaki sıra bağlayıcıdır:

**TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → TESLİM ET**

1. Mevcut ürünü ve kaynaklarını incele.
2. Teknik referansları belirle.
3. Fiziksel ve elektriksel yapıyı doğrula.
4. Görsel veya etkileşimli modeli üret.
5. Fotogerçekçi kaliteyi geliştir.
6. Eğitim işlevlerini bütünleştir.
7. Elektriksel ve mekanik doğruluk denetimini gerçekleştir.
8. Görsel ve işlevsel kabulü gerçekleştir.
9. Mevcut kazanımların korunduğunu doğrula.
10. Gerçek kaynakları ve doğrulama kanıtlarını teslim et.

Yalnızca geliştirme planı, durum raporu veya gelecekte yapılacak işler listesi üretmek tamamlanmış geliştirme sayılmayacaktır.

Gerçekleşmeyen üretim, render, simülasyon veya doğrulama işlemleri gerçekleştirilmiş gibi raporlanmayacaktır.

### 19. NİHAİ KALİTE HEDEFİ

Ortaya çıkan bütün içerikler profesyonel endüstriyel ürün kataloglarının görsel kalitesini, mühendislik yazılımlarının teknik doğruluğunu, interaktif laboratuvarların işlevselliğini ve modern eğitim materyallerinin pedagojik gücünü bir araya getirmelidir.

Nihai hedef yalnızca güzel görünen bir ürün değil; gerçek dünyadaki karşılığını doğru temsil eden, incelenebilen, çalıştırılabilen, ölçülebilen ve üzerinden eğitim alınabilen yüksek kaliteli bir dijital mühendislik modelidir.

Bu standart mevcut ve gelecekteki bütün geliştirme turlarında korunacaktır. Mevcut proje manifestolarının, güvenlik kurallarının ve doğrulanmış teknik kaynakların yerine geçmeyecek; onları tamamlayacaktır.
