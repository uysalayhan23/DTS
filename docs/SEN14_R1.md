# SEN14 R1 — Dinamik ölçüm stüdyosu

Tespit: SEN07 anlık sensör fiziği ve SEN08B örnekleme modelleri mevcut. Bu ayrı atölye hareketli hedef, sensör darbesi ve PLC anlık örneklemesini ortak zaman ekseninde gösterir. Ultrasonik deney sıcaklık telafisi ve kör bölgeyi ekler.

- İdeal noktasal ışın: t=L/v (mm, mm/ms). Simetrik inertial gecikme, yalnız t>gecikme için geçerli çıkış; [başlangıç+gecikme,bitiş+gecikme). PLC periyodik anlık örnekleme t_k=φ+kT; rastgele düzgün fazda yakalama olasılığı min(1,t/T). Gerçek giriş filtresi/PLC çevrim mimarisi üreticiye bağlı.
- Ultrasonik c≈331.3+0.606T m/s, t=2d/c; ideal sıcaklık telafisi veya sabit 20°C; örnek 15 cm kör bölge. Geçersiz yankı null. Fiziksel darbe biçimi temsili, nem ve gürültü kapsam dışı.
- Çizimler özgün SVG, gerçek ürün ölçüsü/marka iddiası yok. Animasyon yavaşlatılmıştır. Yerel kaynak, dış ağ yok.
- R12 600/844 ve R5 828/828 kanıtları donduruldu; SEN14 tam regresyon ve nihai kabul açık. Yeni LAB VISUAL13A farkı ayrı; birleşik güncel kabul değil. Main/Actions/otomasyon yok.
