(function(root){
'use strict';
const L=root.DTSTutorialLessons;
if(!L?.byId)throw Error('Öğretici kaynakları yok');
const install=n=>'installation-systems-outline-'+String(n).padStart(3,'0');
const motor=n=>'motor-special-outline-'+String(n).padStart(3,'0');
const labels={
 'satellite-dish':'Anten (uydu anteni sembolü)','satellite-receiver':'Uydu alıcısı','television':'TV','antenna-distributor':'Anten dağıtıcı referansı','tutorial-multiswitch':'Multiswitch','tutorial-tv-outlet':'TV prizi','tv-socket':'TV prizi',
 'knx-power':'KNX veri yolu beslemesi','knx-choke-power':'KNX şok bobinli besleme','knx-logic':'KNX lojik modül','knx-button':'KNX buton','knx-motion':'KNX hareket sensörü','knx-actuator':'KNX anahtarlama aktüatörü','knx-dimmer':'KNX dimmer aktüatörü','knx-coupler':'KNX hat bağlayıcı','knx-interface':'KNX arayüzü','knx-temperature':'KNX sıcaklık sensörü','blind-motor':'Panjur motoru','building-panel':'Pano planı','wall-light-outlet':'Aydınlatma ucu','terminal-2-array-4':'Klemens grubu','cable-marker':'Kablo işareti','supply-1p':'Tek faz kaynak sembolü','mcb-1p':'Otomatik sigorta','fuse':'Sigorta','motor-1p':'Tek faz motor','voltmeter':'Gerilim ölçü aleti','tutorial-synchronous-motor':'Senkron motor eğitim sembolü','capacitor':'Kondansatör örneği','ceiling-light':'Tavan aydınlatması','knx-time':'KNX zamanlama modülü','knx-wind':'KNX rüzgâr sensörü','knx-dimmer-button':'KNX dimmer butonu','knx-valve':'KNX vana aktüatörü','tutorial-fancoil':'Fan-coil referansı','tutorial-vrf':'VRF/VRV referansı','siren':'Alarm sireni','supply-3p':'Üç faz kaynak sembolü','mcb-3p':'Üç kutuplu koruma','motor-3p':'Üç faz motor','tutorial-threephase-plug':'Beş kutuplu fiş referansı','tutorial-threephase-socket':'Beş kutuplu priz referansı','bar-n':'Nötr barası N','bar-pe':'Koruma barası PE','tutorial-outdoor-light':'Dış aydınlatma armatürü ve direği','tutorial-junction-box':'Ek kutusu referansı','ldr-gl5528':'LDR ışık algılama örneği','coil-relay':'Genel röle bobini örneği','contact-no':'Genel NO kontak örneği'
};
// A conceptual reference is not a wired RF, KNX or motor experiment. Use the
// catalog's existing symbols, never an unrelated live circuit.
const rows=[
[install(99),['satellite-dish','satellite-dish','television','antenna-distributor'],'İki antenli TV sisteminde giriş ve kullanım uçlarını ayırt etmek.','İki anten farklı sinyaller alabilir. Bir TV girişinde bunların birleştirilmesi veya seçilmesi, sinyal türleri ve frekans bantlarıyla uyumlu bir düzen gerektirir. Sahnede iki anten ve bir TV örneği bulunur; birleştirici, seçici ve RF seviyeleri modellenmemiştir.','İki anteni aynı TV için kullanınca sinyaller her zaman uyumlu olur mu?','İki anteni ve tek TV sembolünü say.','Birleştirme/seçim elemanının neden bant ve sinyal türüne göre seçildiğini açıkla.','İki anteni bir TV için kullanmadan önce ne kontrol edilir?',['Sinyal türü, bant ve uygun ara eleman','Yalnız kablo rengi','TV kasasının genişliği'],0,'Uyumlu sinyal yolu olmadan iki antenin çıkışını rastgele birleştirmek doğru değildir.'],
[install(100),['satellite-dish','satellite-receiver','satellite-receiver'],'Tek antenli iki uydu alıcısında bağımsız alım ihtiyacını anlamak.','İki uydu alıcısı aynı anda farklı bant veya polarizasyon isteyebilir. Bağımsız alım için anten sisteminin uyumlu bağımsız çıkışları ya da uygun dağıtım teknolojisi gerekir. Sahnede anten ve iki alıcı gösterilir; LNB iç devresi, komut, RF ve gerçek bağlantı modellenmemiştir.','İki alıcı farklı kanalı seçerse her zaman tek basit bölücü yeterli mi?','Bir anten ve iki alıcı sembolünü ayırt et.','Alıcıların farklı seçim yapmasının neden dağıtımı etkilediğini açıkla.','İki uydu alıcısı için hangi özellik önemlidir?',['Aynı kasa rengi','Bağımsız seçimle uyumlu anten çıkışları','Her cihazı tek kabloda rastgele birleştirme'],1,'Her alıcının isteğine uygun sinyal yolu gerekir.'],
[install(101),['satellite-dish','tutorial-multiswitch','tutorial-tv-outlet','satellite-receiver'],'Multiswitchli merkezi dağıtımda kaynak, dağıtıcı ve kullanıcıyı ayırmak.','Merkezi sistem çok sayıda kullanıcıya uyumlu anten sinyali dağıtır. Multiswitch, uygun girişlerden alıcının istediği sinyal yolunu seçmeye yardım eder; priz kullanıcı uç noktasıdır. Giriş sayısı, LNB tipi, RF kaybı ve gerçek anahtarlama modellenmemiştir.','Aynı bina içinde farklı daireler farklı yayın seçebilir mi?','Anten, multiswitch, priz ve alıcıyı görevlerine göre sırala.','Merkezi dağıtıcı ile kullanıcı alıcısının farkını açıkla.','Multiswitchin temel görevi nedir?',['TV ekranını aydınlatmak','Şebeke nötrünü dağıtmak','Uygun anten sinyallerini kullanıcı çıkışlarına seçip dağıtmak'],2,'Sinyal dağıtımı ile alıcının görüntü işlemesi farklı görevdir.'],
[install(102),['knx-button','knx-logic','knx-actuator','wall-light-outlet'],'Akıllı evde komut, karar ve yük görevlerini ayırmak.','Buton gibi girişler istek bildirir; lojik karar üretebilir, aktüatör yükü kumanda eder. Veri yolu ile yük gücü ayrı kavramlardır. KNX haberleşmesi, güç ve fiziksel montaj modellenmemiştir.','Butona basılınca komut mu, doğrudan yük gücü mü iletilir?','Buton, lojik, aktüatör ve ışık sembollerini bul.','Komut ile yük gücü arasındaki farkı anlat.','Yükü kumanda eden cihaz hangisi?',['Aktüatör','Buton etiketi','Kablo işareti'],0,'Aktüatör komutu fiziksel yük işlevine dönüştürür.'],
[install(103),['knx-choke-power','knx-button','knx-actuator','building-panel'],'Akıllı ev kurulumunda cihazların görev ve yerlerini açıklamak.','Veri yolu beslemesi haberleşme hattına uygun enerji sağlar; giriş ve aktüatör cihazları işlevlerine göre yerleştirilir. Pano etiketi montaj yerini temsil eder. Gerçek terminal, veri yolu gerilimi ve montaj modellenmemiştir.','Bir pano sembolü doğru montaj yapıldığını kanıtlar mı?','Besleme, buton, aktüatör ve pano örneklerini seç.','Neden her cihazın terminal ve montaj bilgisi ayrıca doğrulanır?','Montaj doğruluğu için hangi kanıt gerekir?',['Yalnız sembol','Cihazın uygun bağlantı ve montaj bilgisi','Sadece cihaz sayısı'],1,'Sembolün varlığı gerçek montajı ispatlamaz.'],
[install(104),['knx-interface','knx-coupler','knx-button'],'Haberleşme protokolünün ortak kuralları anlamına geldiğini kavramak.','Bir protokol cihazların veriyi nasıl temsil edip alışveriş yaptığını tanımlar. KNX bunlardan biridir; bir arayüz veya hat bağlayıcı ona göre seçilir. Paket, adresleme, farklı protokol uyumluluğu ve ağ davranışı modellenmemiştir.','Aynı kabloyu kullanan iki cihaz mutlaka aynı dili konuşur mu?','KNX arayüzü, bağlayıcı ve butonu bul.','Neden protokol uyumu sadece fiziksel bağlantıdan farklıdır?','Cihazların anlaşması için ne gerekir?',['Kasa renklerinin eşitliği','Yalnız aynı voltaj','Uygun ortak protokol ve yapılandırma'],2,'Verinin anlamı ve iletişim kuralları da uyumlu olmalıdır.'],
[install(105),['knx-power','knx-motion','knx-temperature','knx-actuator'],'KNX cihazlarını besleme, algılama ve kumanda işlevlerine göre sınıflamak.','Hareket ve sıcaklık sensörleri bilgi sağlar; veri yolu beslemesi ve aktüatör farklı görevler üstlenir. Gerçek paket aktarımı ve ölçüm değerleri modellenmemiştir.','Hareket sensörü yükü tek başına sürmek zorunda mı?','Hareket sensörü ve aktüatörü ayrı göster.','Algılama ile iş yapmanın neden farklı görevler olduğunu söyle.','Ortamın hareketini algılayan örnek hangisidir?',['KNX hareket sensörü','KNX güç kaynağı','Kablo işareti'],0,'Sensör bilgi üretir, aktüatör ise kumanda eder.'],
[install(106),['knx-choke-power','knx-button','knx-actuator','blind-motor'],'KNX BUS ile yük bağlantısı ve polariteyi kavramsal olarak ayırt etmek.','BUS+ ve BUS− veri yolu polaritesini belirtir; aktüatörün yük uçları ayrı işlevdedir. Panjur yükünün gerçek güç devresi ve kilitlemesi, veri yolu montajı ve haberleşmesi modellenmemiştir.','Panjur motorunun güç hattı BUS ile aynı bağlantı mıdır?','BUS beslemesini ve aktüatör ile yük sembolünü ayır.','Yanlış polarite veya güç-veri karışıklığının neden sorun olabileceğini açıkla.','BUS uçları nasıl değerlendirilir?',['Şebeke L/N ile aynı','Cihazın belirtilen BUS polaritesine göre','Rastgele yönle'],1,'Veri yolu ve şebeke/yük uçları farklı işlev ve sınırlar taşır.'],
[install(107),['knx-motion','knx-actuator','knx-dimmer','knx-power'],'Akıllı ev projesi için işlevlere uygun donanım seçmek.','Önce gereken işlevi belirle: algılama, aç-kapat veya parlaklık ayarı. Ardından veri yolu kapasitesi, yük tipi ve uygun cihaz özellikleri kontrol edilir. Gerçek yük ve adresleme hesabı modellenmemiştir.','Aç-kapat aktüatörü her yükte parlaklığı ayarlayabilir mi?','Anahtarlama ve dimmer örneklerini ayır.','İstenen işlevin seçimi nasıl belirlediğini anlat.','Parlaklık ayarlanacaksa öncelikle ne incelenir?',['Pano rengi','Klemens sayısının tek olması','Yükle uyumlu dimmer işlevi'],2,'Her aktüatörün işlevi ve sürülebilir yük tipi aynı değildir.'],
[install(108),['knx-power','knx-button','knx-actuator','terminal-2-array-4','cable-marker'],'Donanım seçiminde işlev, kapasite ve bağlantı özelliklerini ayırt etmek.','Klemens ve kablo işareti düzeni destekler, fakat aktüatörün taşıyabileceği yükü belirlemez. Donanımın beslemesi, kanal sayısı ve yük türü uygun olmalıdır. Gerçek kapasite hesabı modellenmemiştir.','Beş yük için tek kanallı cihaz her zaman yeterli mi?','Pano cihazları ile bağlantı yardımcılarını sınıflandır.','Yük sayısı ve türü ile cihaz seçimini ilişkilendir.','Aktüatör seçimini hangi bilgi etkiler?',['Yük türü ve kanal kapasitesi','Etiketin biçimi','Sembolün ekrandaki yeri'],0,'İşlev ve kapasite yük gereksinimine göre seçilir.'],
[install(109),['building-panel','knx-coupler','knx-power','knx-actuator'],'Akıllı ev proje planında dağıtım, bakım ve uyumluluğu düşünmek.','Pano yeri, veri yolu hatlarının düzeni, yük devresi ve bakım erişimi planlanır. Gerçek kablo güzergâhı, hat uzunluğu, güç hesabı ve standart uygunluğu modellenmemiştir.','Tüm cihazları tek kutuda toplamak her projede doğru mu?','Pano, hat bağlayıcı, besleme ve aktüatörü sırala.','Bakım erişimini ve güç/veri ayrımını neden planlamak gerekir?','Projede hangi bilgi önemlidir?',['Sembol boyutu tek başına','Hat düzeni, yük bilgisi ve erişim','Sadece renk'],1,'Proje kullanılabilir ve doğrulanabilir bir sistem için bilgi taşımalıdır.'],
[install(110),['knx-button','knx-actuator','wall-light-outlet','building-panel'],'Akıllı ev projesini cihaz görevleri üzerinden okumak.','Sembol ve referans kodlarından komutun hangi yükü yönetebileceği izlenir. Fiziksel konum planı ile işlev şeması farklı bilgilerdir. Gerçek çizim güzergâhı ve KNX telegramları modellenmemiştir.','Bir plan sembolünün konumu komut adresini gösterir mi?','Buton, aktüatör ve ışık rollerini sırala.','Konum ile işlev ilişkisinin neden ayrı gösterilebileceğini açıkla.','Bir işlev şemasında ne aranır?',['Sadece oda rengi','Sembolün piksel sayısı','Cihaz ve kumanda işlevi ilişkisi'],2,'İşlev şeması komut ve yük ilişkisinin anlaşılmasını sağlar.'],
[install(111),['building-panel','knx-button','knx-motion','knx-actuator','wall-light-outlet'],'Zemin kat için giriş, aydınlatma ve kumanda ihtiyaçlarını planlamak.','Örneğin giriş koridorunda hareket algılama ve aydınlatma işlevleri düşünülür. Simgeler bir zemin kat planının malzeme örnekleridir; oda yerleşimi, güzergâh ve gerçek programlama modellenmemiştir.','Koridor aydınlatması için hareket bilgisi nasıl işe yarar?','Sensör, buton, ışık ve aktüatörü seç.','Giriş ve yükün hangi ihtiyaca karşılık geldiğini açıkla.','Koridor için örnek giriş hangisidir?',['Hareket sensörü','Yalnız motor gövdesi','Priz kasası'],0,'Sensör hareket bilgisi sağlayarak kumanda kararına yardım edebilir.'],
[install(112),['building-panel','knx-button','knx-temperature','knx-actuator','blind-motor'],'Birinci katın farklı kullanım ihtiyaçlarını kat planına bağlamak.','Örneğin odanın panjur ve sıcaklık bilgisi işlevlerini ayır. Katlar arasında veri yolu ve güç planı ayrı incelenir. Gerçek odalar, hat planı, motor yön kilidi ve programlama modellenmemiştir.','Panjur ve sıcaklık ölçümü aynı işlev midir?','Sıcaklık sensörü, aktüatör ve panjur yükünü ayır.','Katlara göre ihtiyaçların neden değiştiğini açıkla.','Panjuru kumanda edecek cihaz seçerken ne gerekir?',['Sıcaklık sayısını rastgele seçmek','Yük ve yön işleviyle uyum','Sadece kat numarası'],1,'Yükün hareket ve yön gereksinimi cihaz seçimini etkiler.'],
[install(113),['knx-power','knx-button','knx-coupler','knx-actuator'],'Otomasyon tek hat şemasında veri yolu ve işlevleri tanımak.','Tek hat şeması çok iletkenli bir bağlantıyı işlevsel olarak sadeleştirebilir; referans etiketleri cihaz ilişkisini izlemeye yardım eder. Bu sahne bağlantısız KNX sembolleri gösterir; gerçek tek hat çizimi, telegram, adresleme ve montaj modellenmemiştir.','X1 ve X2 etiketlerinin aynı noktayı gösterdiğini varsayabilir miyiz?','Besleme, komut, hat ve aktüatör işlevlerini sırala.','Referans etiketleri ve gerçek terminal listesi arasındaki farkı açıkla.','X1 ve X2 aynı referans mı?',['Evet','Her zaman kısa devre','Hayır'],2,'Etiketler farklıdır; fiziksel bağlantı bilgisi ayrıca doğrulanır.'],
[install(114),['supply-1p','mcb-1p','fuse','motor-1p'],'Kuvvet tek hat şemasında kaynak, koruma ve yükü ayırt etmek.','Kuvvet tek hat şeması güç akışını sade biçimde gösterir. Kaynak enerji sağlar, sigorta koruma işlevi taşır, motor elektrik enerjisini harekete dönüştürür. Bu kavram sahnesinde gerçek şebeke, koruma boyutu, PE ve ölçüm modellenmemiştir.','Sigorta motor gibi enerji dönüşümü yapar mı?','Kaynak, koruma ve yük sembollerini işlevsel sıraya koy.','Neden koruma elemanı yükün yerine kullanılamaz?','Sigorta hangi işlev grubundadır?',['Koruma','Enerji dönüşümü','Ölçüm'],0,'Sigorta aşırı akım koruması işlevine örnektir.'],
[install(115),['knx-power','knx-interface','knx-button','knx-actuator'],'Programlama ve devreye almada cihaz, grup işlevi ve kontrol sırasını tanımak.','KNX projesinde cihazlara kimlik ve işlev atanır; uygun grup haberleşmesiyle buton aktüatöre komut verebilir. Devreye alma, doğru cihaz ve grup ilişkisinin sanal plan üzerinden kontrolünü gerektirir; burada gerçek telegram veya program yüklemesi yoktur.','Butonun grup işlevi aktüatörden farklıysa komutun hedefe ulaşıp ulaşmayacağını düşün.','Semboller üzerinde besleme, arayüz, giriş ve çıkış görevini göster.','Doğru besleme tek başına doğru grup ilişkisinin kanıtı değildir.','Buton komutunun doğru aktüatöre ulaşması için ne eşleşmelidir?',['Uygun grup işlevi','Sadece gövde rengi','Yalnız güç kablosunun uzunluğu'],0,'Programdaki grup ilişkisi doğru işlev için gereklidir.'],
[install(116),['knx-button','knx-logic','ceiling-light','blind-motor'],'Bir senaryoda birden çok yükün önceden belirlenmiş durumunu ayırt etmek.','Örneğin çalışma senaryosu aydınlatmayı açmayı ve güneşliği uygun konuma almayı isteyebilir. Tek çağrı, farklı grup işlevlerine önceden belirlenen komutlar gönderir. Bu bağlantısız kart motor veya lamba çalışmasını simüle etmez.','Çalışma senaryosunda ışık açık ve güneşlik yarı kapalıysa tek komutun iki ayrı sonucu olmasını bekle.','Buton, lojik modül ve iki farklı yük sembolünü bul.','Senaryo hedef durumları birlikte çağırır; bağımsız elle kontrol farklı işlevdir.','Senaryo ile tek lamba komutu arasındaki fark nedir?',['Senaryo birden fazla önceden belirlenmiş durumu çağırabilir','Senaryo yalnız sigortayı değiştirir','İki yük daima aynı durumda olmak zorundadır'],0,'Farklı işlevler aynı senaryoya dahil edilebilir.'],
[install(117),['knx-interface','knx-logic','knx-actuator'],'Uzaktan erişimde izinli komut ile yerel cihaz işlevini ayırt etmek.','Uzaktan erişimde uygun arayüz ve yetkilendirilmiş kullanıcı işlemi gerekir. Yerel aktüatör, izinli komutu kendi işlevine göre uygular. Bu kart IP ayarı, gerçek ağ bağlantısı veya uzaktan komut çalıştırmaz.','Yetkisiz bir kişinin komut vermemesi gerektiğini tahmin et.','Arayüz, karar ve çıkış referanslarını birbirinden ayır.','Erişim yetkisi ile elektriksel yük işlevi ayrı konulardır.','Uzaktan erişim için hangi yaklaşım doğrudur?',['Yalnız yetkili kullanıcı ve uygun güvenli arayüz','Her kullanıcı sınırsız erişebilir','Koruma cihazları erişim yetkisi sağlar'],0,'Uzaktan erişim yetki ve güvenli uygulama gerektirir.'],
[install(118),['knx-button','knx-logic','knx-actuator'],'KNX cihaz kimliği ile grup işlevini ayırt etmek.','Cihazın bireysel adresi kimliğini, grup adresi belirli haberleşme işlevini ifade eder. Aç-kapat komutu ile başka bir işlev aynı değildir. Görsel yalnız programlama rollerini açıklar; gerçek ETS projesi içermez.','İki farklı cihaz aynı aydınlatma grup işlevine bağlanırsa ne olacağını düşün.','Buton, lojik ve aktüatörün farklı rollerini sembollerden ayırt et.','Cihaz kimliği tek cihazı, grup ilişkisi ortak işlevi tanımlar.','Grup adresinin temel görevi nedir?',['İşlevsel haberleşmeyi ilişkilendirmek','Cihazın fiziksel boyutunu belirlemek','Yükün anma akımını ölçmek'],0,'Adres ve işlev farklı kavramlardır.'],
[install(119),['knx-button','knx-actuator','ceiling-light'],'Aydınlatma aç-kapat komutunu ve yükü ayırt etmek.','Buton giriş komutunu bildirir; uygun anahtarlama aktüatörü aydınlatma koluna kumanda eder. Bu kartta gerçek besleme veya lamba akımı hesaplanmaz.','Aç komutundan sonra ve kapat komutundan sonra beklenen lamba durumunu söyle.','Giriş, anahtarlama elemanı ve lamba sembolünü sırayla göster.','Komutun gönderilmesi ile yükün enerji alması farklı aşamalardır.','Lambaya kumandayı hangi cihaz gerçekleştirir?',['Uygun anahtarlama aktüatörü','Butonun gövdesi','Kablo etiketi'],0,'Buton komut üretir, aktüatör yükü kumanda eder.'],
[install(120),['knx-motion','knx-time','ceiling-light'],'Hareket algısı ile zaman gecikmesi arasındaki ilişkiyi anlamak.','Örnek kullanımda hareket algılanınca aydınlatma isteği oluşur; belirlenen süre dolduğunda ve yeni hareket olmadığında kapanma istenir. Aydınlık seviyesi ve zamanlama ayarı ürüne göre değişir; bu sahnede gerçek zamanlayıcı çalışmaz.','Yeni hareket gelmezse ayarlı süre sonunda ne olacağını tahmin et.','Hareket sensörü, zamanlama modülü ve lamba referanslarını göster.','Algılama olayı ile sürenin bitişi farklı koşullardır.','Yeni hareket yoksa süre sonunda hangi komut beklenir?',['Örnekte kapatma komutu','Her zaman sürekli aç komutu','Koruma iletkenini kesme komutu'],0,'Zaman gecikmesi kapatma isteğini koşula bağlar.'],
[install(121),['knx-dimmer-button','knx-dimmer','ceiling-light'],'Parlaklık ayarı ile aç-kapat işlevinin farkını kavramak.','Dimmer komutu uygun ve dimlenebilir lamba sürücüsünde parlaklığı değiştirmek için kullanılır. Her lamba ve sürücü dimmer ile uyumlu değildir. Sembol üzerinde gerçek dalga biçimi veya akım ölçülmez.','%30 ve %80 komutunda hangi parlaklığın daha yüksek olması beklendiğini düşün.','Dimmer butonu, dimmer ve lamba sembollerini bul.','Uyumlu dimmer ve yük seçimi parlaklık kontrolünün ön koşuludur.','Dimmer ile kullanılacak lambada ne kontrol edilmelidir?',['Dimlemeye uygunluk','Yalnız lamba rengi','Yalnız kablo uzunluğu'],0,'Dimlemeyi desteklemeyen yük aynı şekilde kontrol edilemez.'],
[install(122),['knx-logic','knx-actuator','ceiling-light','ceiling-light'],'İki aydınlatma grubunun ayrı veya birlikte kontrolünü anlamak.','İki lamba grubu ayrı aktüatör kanalları ve grup işlevleriyle bağımsız kontrol edilebilir. Ortak senaryo iki gruba birlikte komut isteyebilir. Kart fiziksel kanal ve akım değerlerini simüle etmez.','Yalnız birinci grubun kapatılmasını istediğinde ikinci grubun durumunu tahmin et.','İki aynı lamba simgesini ve lojik/aktüatör görevlerini ayırt et.','Bağımsız grup komutları farklı yük durumlarını mümkün kılar.','İki grubun bağımsız çalışması için ne gerekir?',['Ayrı işlev ve uygun aktüatör kanalları','Her iki yükün mutlaka aynı durumda olması','PE iletkeninin anahtar olarak kullanılması'],0,'Grupların görevleri ve kanalları doğru eşleştirilir.'],
[install(123),['knx-button','knx-logic','blind-motor'],'Güneşlikte yukarı-aşağı komutlarının birbirinden ayrılmasını öğrenmek.','Güneşlik için uygun aktüatör, yön komutlarını karşılıklı kilitlemeli ve motorun sınır şartlarını dikkate almalıdır. Aynı anda zıt yön komutu verilmemelidir. Bu kart gerçek motor bağlantısı veya hareket deneyi değildir.','Yukarı ve aşağı istekleri aynı anda gelirse güvenli bir kontrolün ne yapması gerektiğini düşün.','Yön komutu, karar ve motor sembollerini eşleştir.','Zıt yön istekleri birlikte uygulanamaz; uygun ürün mantığı önemlidir.','Zıt yön komutları aynı anda uygulanmalı mı?',['Hayır, karşılıklı kilitleme gerekir','Evet, motor daha hızlı olur','Yönler sadece renkle ayrılır'],0,'Motor yön kontrolü için uygun ve güvenli kilitleme gereklidir.'],
[install(124),['knx-wind','knx-logic','blind-motor'],'Güneşlik kontrolünde rüzgâr uyarısının önceliğini ayırt etmek.','Rüzgâr uyarısı, ürün ve uygulama planındaki koruma koşuluna göre güneşliğin güvenli duruma alınmasını isteyebilir. Güvenli konum üreticiye göre belirlenir; burada rüzgâr eşiği, motor hareketi veya fiziksel güvenlik doğrulanmaz.','Normal kullanıcı komutu ile rüzgâr koruma isteği çakıştığında hangi işlevin öncelikli olması gerektiğini düşün.','Rüzgâr sensörü, lojik ve güneşlik motoru referanslarını bul.','Koruma isteği normal kullanım isteğinden farklı önceliğe sahip olabilir.','Rüzgâr koruma konumu nasıl seçilir?',['Ürün talimatı ve uygun koruma planına göre','Her cihaz için rastgele aynı konum','Sadece butonun rengine göre'],0,'Koruma davranışı cihaz ve uygulamaya bağlıdır.'],
[install(125),['knx-temperature','knx-valve','tutorial-fancoil'],'Fan-coil sisteminde sıcaklık bilgisi ile ısıtma/soğutma isteğini ayırt etmek.','Oda sıcaklık sensörü ölçüm bilgisi verir; kontrol mantığı ayar değerine göre uygun vana ve fan çalışmasını isteyebilir. Isıtma ve soğutma kipleri farklıdır. Bu sahnede su debisi, fan akımı veya termal model yoktur.','Soğutma kipinde oda sıcaklığı hedefin üstündeyse hangi isteğin oluşabileceğini düşün.','Sıcaklık sensörü, vana ve fan-coil sembollerini ayırt et.','Ölçülen sıcaklık ile ayar değeri arasındaki fark talebi etkiler.','Oda sıcaklığı ile ayar değeri aynı kavram mı?',['Hayır, ölçüm ve hedef farklıdır','Evet, daima aynı değerdir','Sıcaklık fan akımıdır'],0,'Kontrol, ölçüm ile hedefi karşılaştırır.'],
[install(126),['knx-temperature','knx-interface','tutorial-vrf'],'VRF/VRV sisteminde bölge talebi ile ortak sistem arayüzünü tanımak.','Farklı odalar farklı sıcaklık isteğinde bulunabilir; uyumlu ağ geçidi bu isteklerin desteklenen sistem işlevleriyle ilişkilendirilmesini sağlar. Isıtma/soğutma kip kısıtları sisteme göre değişir. Bu kart soğutucu akışkan, kapasite veya gerçek kontrol haberleşmesi simüle etmez.','İki odanın farklı hedef sıcaklıkları olabileceğini düşün.','Oda sensörü, arayüz ve VRF sistem referansını göster.','Bölge isteği ile ortak sistem kapasitesi ve kip kuralları ayrı değerlendirilir.','VRF cihazıyla KNX arasında ne kontrol edilmelidir?',['Uyumlu arayüz ve desteklenen işlevler','Sadece lamba parlaklığı','Her isteğin kesinlikle bağımsız uygulanması'],0,'Ürün uyumluluğu ve sistem kısıtları belirleyicidir.'],
[install(127),['knx-motion','knx-logic','siren'],'Algılama, karar ve alarm bildirimi işlevlerini birbirinden ayırmak.','Sensör olay bildirir; uygun kontrol mantığı alarm koşulunu değerlendirir ve çıkışa bildirim isteği verir. Alarmın güvenilirliği gerçek ürün, kurulum ve güvenlik değerlendirmesine bağlıdır. Bu kart çalışan alarm veya güvenlik kabulü değildir.','Bir algılama olayıyla gerçek alarm bildiriminin aynı şey olup olmadığını düşün.','Hareket sensörü, karar modülü ve siren sembollerini sırayla göster.','Algılama ile bildirim arasındaki karar ve uygun çıkış ayrı işlevlerdir.','Hareket sensörünün olay bildirmesi tek başına alarmın çalıştığını kanıtlar mı?',['Hayır, karar ve alarm çıkışı da doğrulanmalıdır','Evet, siren olmasa bile','Evet, sensörün rengi yeterlidir'],0,'Sistem düzeyinde algılama ve bildirim ayrı ayrı değerlendirilir.'],
[install(128),['supply-3p','mcb-3p','motor-3p'],'Kuvvet tesisatında üç fazlı besleme, koruma ve yükün görevlerini ayırt etmek.','Üç fazlı kaynak enerji sağlar, koruma elemanı devredeki aşırı akım koşullarına karşı seçilir, motor elektrik enerjisini mekanik enerjiye dönüştürür. PE koruma iletkenidir; normal yük akımının dönüş yolu değildir. Sahnede yalnız semboller vardır, enerji veya akım ölçümü yoktur.','Koruma elemanı ile motor aynı görevi yapar mı?','Kaynak, üç kutuplu koruma ve motor sembollerini ayrı ayrı göster.','Yükün ihtiyacı ile koruma elemanının seçiminin neden ilişkili olduğunu anlat.','PE iletkeninin amacı nedir?',['Koruma','Normal motor akımının dönüşü','Faz iletkeninin yerine geçmek'],0,'Koruma iletkeni normal yük akımını taşımak üzere kullanılmaz.'],
[install(129),['supply-3p','tutorial-threephase-plug','tutorial-threephase-socket'],'Üç fazlı fiş ve prizde kaynak ve yük arayüzünü tanımak.','Sahnedeki eğitim sembollerinde L1, L2, L3, N ve PE ayrı etiketlerdir. Fiş ve prizin uyumluluğu yalnız görünüşle anlaşılmaz; kutup sayısı, anma gerilimi, akımı ve kullanım ortamı da önemlidir. Gerçek temas ve kutup sırası modellenmemiştir.','İki bağlantı parçası aynı büyüklükteyse mutlaka uyumlu mudur?','Fiş ve prizdeki beş terminal işaretini karşılaştır.','N ve PE farklı işlevlere sahip olduğu için bunları neden karıştırmamak gerektiğini anlat.','Fiş ve priz uyumu neye göre değerlendirilir?',['Yalnız gövde rengi','Kutup, anma değerleri ve uygunluk bilgisi','Yalnız kablo uzunluğu'],1,'Mekanik ve elektriksel uygunluk birlikte değerlendirilir.'],
[install(130),['supply-3p','tutorial-threephase-plug','tutorial-threephase-socket'],'Üç fazlı bağlantı parçalarında kontak sayısı ile işlevi ilişkilendirmek.','Üç fazlı bir bağlantı parçası farklı kutup düzenlerinde olabilir. Üç faz ve PE içeren tip ile ayrıca N içeren tip aynı değildir. Eğitim kartındaki örnek beş kutuplu semboldür; dört kutuplu fiziksel ürün veya gerçek bağlantı gösterilmez.','Beş kutuplu sembolde üç fazdan başka kaç işlev görüyorsun?','L1, L2, L3, N ve PE etiketlerini say.','PE ile N işlevini birbirinden ayır.','Sahnede kullanılan beş kutuplu örnekte üç faz dışında ne vardır?',['İki ek faz','İki nötr','N ve PE'],2,'N nötr, PE ise koruma işlevini ifade eder.'],
[install(131),['supply-3p','tutorial-threephase-plug','tutorial-threephase-socket'],'Renk ile iletken işlevi arasındaki ilişkiyi ve rengin sınırını öğrenmek.','Yaygın harmonize renk düzeninde fazlar kahverengi, siyah ve gri; nötr mavi; koruma iletkeni yeşil-sarı olarak tanınır. Eski tesisatlar veya hatalı etiketleme farklı olabilir; renk tek başına kimlik ya da enerjisizlik kanıtı değildir. Bu kartta gerçek kablo veya ölçüm yoktur.','Mavi bir iletken gördüğünde yalnız rengine bakarak güvenli olduğunu söyleyebilir misin?','Sembolde N ve PE etiketlerini bul; anlatımdaki mavi ve yeşil-sarı renk adlarıyla karşılaştır.','Etiket, belge ve yetkili doğrulamasının neden renkten ayrı kanıt olduğunu açıkla.','Yeşil-sarı renk hangi işlev için ayrılmıştır?',['Koruma iletkeni PE','Faz L2','Nötr N'],0,'Renk bir işlev işaretidir; fiziksel güvenlik doğrulaması değildir.'],
[install(132),['supply-3p','tutorial-threephase-plug','tutorial-threephase-socket'],'Fiş ve priz çeşitlerini ihtiyaç üzerinden karşılaştırmak.','Bağlantı parçaları kutup sayısı, anma akımı, anma gerilimi ve çevre korumasına göre farklılaşır. Beş terminal gösteren bu örnek tek bir eğitim sembolüdür; farklı akım ve IP sınıflarının gövdeleri modellenmemiştir.','Dış ortam ile kuru iç ortam için aynı model her zaman uygun mudur?','Bu sembolde görülen terminal sayısını say; üzerinde fiziksel IP veya akım değeri kanıtı olmadığını belirt.','Çevre koşullarının ürün seçimine neden etki ettiğini açıkla.','İki fiş çeşidi arasındaki farkı neyle doğrularız?',['Kabloyu çekerek','Ürün etiketi ve teknik belgesiyle','Sadece boyaya bakarak'],1,'Görünüş yerine üreticinin belirtilen özellikleri değerlendirilir.'],
[install(133),['supply-3p','tutorial-threephase-plug','tutorial-threephase-socket'],'Fiş ve priz seçiminde etiket bilgileri ve yük ihtiyacını değerlendirmek.','Kutup düzeni, anma gerilimi ve akımı, çevre koşulları ve mekanik eşleşme birlikte değerlendirilir. Örneğin daha yüksek akım ihtiyacının yalnız kutup sayısı değişmeden karşılanacağını varsayamayız. Bu kart bir ürün seçim hesabı veya fiziksel uygunluk belgesi değildir.','Kutup sayısı aynı iki ürünün anma akımları farklı olabilir mi?','Sembolün L1/L2/L3/N/PE işaretlerini incele; gerçek anma değerinin burada ölçülmediğini belirt.','Yük ihtiyacı ile ürün etiketinin neden karşılaştırıldığını anlat.','Uygun seçim için yalnız kutup sayısı yeterli midir?',['Evet','Evet, aynı renkteyse','Hayır, anma değerleri ve ortam da değerlendirilir'],2,'Bağlantı parçasının uygunluğu çoklu koşula bağlıdır.'],
[install(134),['supply-3p','tutorial-threephase-plug','tutorial-threephase-socket'],'Fiş ve priz bağlantısında işlev eşleşmesinin önemini kavramak.','Bağlantı tasarımında her terminalin işlevi üretici şeması ve tesisat belgeleriyle doğrulanır. Faz sırası bazı üç fazlı yüklerin dönüş yönünü etkileyebilir; N ve PE birbirinin yerine kullanılamaz. Burada yalnız terminal adlarını inceliyoruz; gerçek kablolama, faz sırası ve ölçüm yapılmaz.','Fazların sırası değişirse bazı motorların davranışı değişebilir mi?','Fişte ve prizde L1, L2, L3, N, PE adlarını karşılaştır; kablo olmadığını göster.','Faz sırası ile motor yönü arasındaki ilişkiyi kavramsal olarak anlat.','Sanal sembol üzerindeki eşleşme gerçek montajın güvenli olduğunu kanıtlar mı?',['Hayır, yetkili doğrulaması gerekir','Evet, her durumda','Evet, kablo rengi aynıysa'],0,'Sembol bilgisi fiziksel kontrol veya ölçüm değildir.'],
[install(135),['terminal-2-array-4','cable-marker'],'Çok telli iletken ucunun düzenli ve uygun sonlandırılmasının amacını anlamak.','Kablo pabucu veya yüksük, uygun tip ve kesitte kullanıldığında iletken tellerinin terminale uygun sonlandırılmasına yardımcı olabilir. Sahnede klemens ve kablo işareti vardır; pabuç, pres geometrisi, çekme veya temas direnci testi modellenmemiştir. Gerçek montaj yetkili eğitim ve uygun araç gerektirir.','Dağınık tel uçlarının temas kalitesine etkisi ne olabilir?','Klemens ve kablo işareti sembollerini ayırt et; pabuç modeli bulunmadığını söyle.','Temas kalitesinin bağlantı güvenilirliğine neden etki ettiğini açıkla.','Bu kartta pabuç sıkma kalitesi ölçülebilir mi?',['Evet, sembole bakarak','Hayır, fiziksel araç ve doğrulama gerekir','Evet, kablo işareti yeterli'],1,'Sembol fiziksel sonlandırma kalitesinin kanıtı değildir.'],
[install(136),['supply-3p','tutorial-threephase-plug'],'Üç fazlı fişin terminal işlevlerini kavramsal olarak tanımak.','Fiş üzerindeki L1, L2, L3, N ve PE işaretleri ayrı işlevleri gösterir. Bu örnek bağlantısızdır; ürünün temas düzeni, kablo tutucu ve gerçek montajı doğrulanmış değildir. Gerçek fişe müdahale etmeden yalnız etiketi öğren.','Fişin dış görünüşü terminal görevlerini tek başına gösterir mi?','Fiş sembolünde fazları, N ve PE işaretlerini ayrı göster.','Bir terminalin işlevini tahmin etmek yerine belgeyle doğrulamanın neden gerekli olduğunu söyle.','Fiş üzerindeki PE hangi işleve karşılık gelir?',['Faz 1','Nötr','Koruma'],2,'PE korumadır; normal akım dönüş yolu değildir.'],
[install(137),['supply-3p','tutorial-threephase-socket'],'Üç fazlı prizde terminal işlevi ile gerçek güvenlik kontrolünü ayırmak.','Priz sembolünde L1/L2/L3, N ve PE etiketleri bulunur. Aynı etiketleri tanımak gerçek prizin enerjisiz, doğru bağlı veya güvenli olduğunu göstermez. Bu sahne canlı priz testi değildir ve ölçü aleti sonucu üretmez.','Priz etiketlerini doğru okusak bile gerçekten enerjisiz olduğunu kanıtlamış olur muyuz?','Priz sembolündeki beş etiketi göster ve ölçüm bulunmadığını belirt.','Etiket okumak ile yetkili kişinin enerjisizlik doğrulaması arasındaki farkı açıkla.','Bu kart gerçek priz gerilimini ölçüyor mu?',['Hayır','Evet, 230 V','Evet, 400 V'],0,'Bağlantısız sembol gerilim veya enerji durumuna kanıt değildir.'],
[install(138),['supply-3p','building-panel','mcb-3p','mcb-1p','mcb-1p','mcb-1p','mcb-1p','mcb-1p','bar-n','bar-pe'],'Üç faz beslemeli kat panosunda beş ayrı linye ile ana koruma ve bara işlevlerini ayırt etmek.','Linye, panodan ayrılan bir çıkış devresidir; beş linye beş iletken demek değildir. Bu örnek üç faz kaynak, pano sembolü, üç kutuplu koruma, beş örnek tek kutuplu çıkış koruması ve ayrı N/PE baraları gösterir. Eleman konumu, RCD gereksinimi, kesit, akım değeri, faz dağılımı ve gerçek montaj projeye bağlıdır; gerçek fiziksel montaj modellenmemiştir.','Beş linye ifadesi beş faz ya da beş çıkış devresi mi anlatır?','Üç kutuplu ana koruma ile beş tek kutuplu örnek çıkış korumasını say; N ve PE baralarını ayrı göster.','Ana koruma, çıkış koruması ve baraların işlevlerini birbirinden ayır.','Beş linye neyi ifade eder?',['Beş faz','Beş ayrı çıkış devresi','Beş nötr'],1,'Linye, panodan ayrılan çıkış devresidir.'],
[install(139),['supply-3p','building-panel','mcb-3p','mcb-1p','mcb-1p','mcb-1p','mcb-1p','mcb-1p','bar-n','bar-pe'],'Üç faz beslemeli kat panosunda beş linye ve N/PE ayrımını tasarım düzeyinde anlamak.','Beş çıkış devresi tek örnek panoda gösterilir. Üç fazın yük dağılımı tasarım verilerine bağlıdır; N normal dönüş işlevi görebilir, PE koruma işlevindedir. N ve PE baraları ayrı referanslardır; birleştirme veya gerçek terminal bağlantısı tarif edilmez. Kablo bağlantısı, koruma seçimi, faz dengesi ve ölçüm modellenmemiştir.','Beş çıkışın hepsi aynı faza bağlı olsaydı yük dağılımı her zaman dengeli olur muydu?','Üç faz kaynak etiketlerini, beş çıkış korumasını ve iki ayrı barayı say; sahnede kablo olmadığını doğrula.','Faz yüklerinin dağılımı ve N/PE işlev ayrımının neden ayrı tasarım koşulları olduğunu anlat.','Bu sahneye bakarak panonun akım ve koruma uygunluğu doğrulanabilir mi?',['Evet, beş çıkış görünüyor','Evet, N ve PE sembolü yeterli','Hayır, tasarım ve yetkili ölçüm doğrulaması gerekir'],2,'Semboller işlevi öğretir; gerçek tesisat, yük veya koruma ölçümü değildir.'],
[install(140),['supply-1p','mcb-1p','tutorial-outdoor-light'],'Dış aydınlatmada besleme, koruma ve armatürün rollerini ayırt etmek.','Dış aydınlatma, yol ve çevrede görüşü artırmayı amaçlar. Kaynak enerji sağlar, koruma elemanı devreyi korumaya hizmet eder, armatür ışık üretir ve yönlendirir. Bu bağlantısız sahnede gerilim, akım ve gerçek aydınlık düzeyi modellenmemiştir.','Armatürün güçlü olması tek başına yolun her yerini iyi aydınlatır mı?','Besleme, koruma ve armatür sembollerini ayrı ayrı göster.','Işığın dağılımının ve armatür konumunun neden önemli olduğunu anlat.','Dış aydınlatma başarısı yalnızca armatür gücüyle belirlenir mi?',['Hayır; ışık dağılımı ve ortam koşulları da önemlidir','Evet, her zaman','Evet, yalnız kablo rengi yeterlidir'],0,'Işık dağılımı, konum ve çevre birlikte değerlendirilir.'],
[install(141),['tutorial-outdoor-light','tutorial-junction-box','mcb-1p'],'Sokak aydınlatması gereçlerinin ayrı görevlerini tanımak.','Sokak aydınlatmasında armatür ışığı yönlendirir, direk taşıyıcı görevi görür, uygun ek kutusu bağlantıları barındırır, koruma cihazı elektriksel güvenliği destekler. Sembol boyutu, muhafaza sınıfı, yük kapasitesi ve gerçek bağlantı modellenmemiştir.','Bir ek kutusu ile bir sigorta aynı görevi yapar mı?','Armatür ve direk, ek kutusu ve koruma sembollerini bul.','Ek kutusunun muhafaza görevi ile elektriksel korumayı ayır.','Sokak aydınlatmasında bağlantıları barındıran öğe hangisidir?',['Armatür camı','Uygun ek kutusu','Direğin yüksekliği'],1,'Ek kutusu bağlantıları barındırır; tek başına koruma cihazı değildir.'],
[install(142),['tutorial-outdoor-light'],'Dış aydınlatma armatürlerinin ışık dağılımı ve çevreye dayanım özelliklerini kavramak.','Armatür, ışık kaynağını, optik düzeni ve muhafazayı bir arada barındırabilir. Yol, bahçe ve geniş alan aydınlatması için farklı ışık dağılımları gerekebilir. Sahnede ortak bir dış armatür sembolü var; ışık şiddeti, optik dağılım, IP/IK sınıfı ve fiziksel ürün doğrulaması modellenmemiştir.','Aynı ışık kaynağı farklı armatürlerde aynı alanı aydınlatır mı?','Armatür sembolündeki ışık kaynağı ve yönlendirme işlevini ayırt et; burada fotometrik ölçüm olmadığını belirt.','Optik yapının aydınlatılan alanı nasıl değiştirebileceğini anlat.','Yola ışığı yönlendirmek hangi özelliğe bağlıdır?',['Yalnızca armatürün renginden','Yalnızca besleme kablosundan','Optik yapı ve armatür konumundan'],2,'Optik dağılım ve armatür konumu ışığın nereye ulaştığını etkiler.'],
[install(143),['tutorial-outdoor-light','terminal-2-array-4','cable-marker'],'Armatürün iç bağlantı işlevlerini ve üretici şemasının önemini kavramak.','Armatürdeki L, N ve gerekiyorsa PE işlevleri ayrı tutulur; gerçek terminal düzeni ve cihazın koruma sınıfı üretici belgesine göre değişir. LED sürücü iç yapısı, polaritesi, gerçek armatür klemensleri ve iç kablolama modellenmemiştir. Bu kart bir montaj talimatı değildir.','İki farklı armatürün iç bağlantıları her zaman aynı mıdır?','Armatürün L/N/PE sembol uçlarını, klemens ve kablo işaretini bul; gerçek iç devrenin gösterilmediğini belirt.','Neden üretici şeması ve cihaz sınıfı belirlenmeden fiziksel bağlantı yapılmaz?','İç bağlantı düzeni için temel başvuru nedir?',['Üreticinin uygun ürün şeması','Sembolün sahne rengi','Sadece armatürün şekli'],0,'Ürün sınıfı ve iç bağlantı üreticiye göre doğrulanmalıdır.'],
[install(144),['tutorial-outdoor-light'],'Dış aydınlatma direğinin mekanik taşıyıcı görevini kavramak.','Direk, armatürü belirlenen yükseklik ve konumda taşıyan mekanik yapıdır. Rüzgâr, temel, bakım erişimi ve korozyon koşulları seçim ve yerleşimi etkileyebilir. Direk yüksekliği, temel hesabı, bağlantı elemanları ve mekanik dayanım modellenmemiştir.','Aynı direk her ortam ve her armatür için uygun olur mu?','Armatür ve direk sembolünü gör; taşıyıcı ve ışık işlevini ayrı söyle.','Yük, rüzgâr ve bakım koşullarının neden direk seçimini etkilediğini açıkla.','Direğin temel görevi nedir?',['Elektrik akımını her zaman sınırlamak','Armatürü uygun konumda taşımak','Işığın rengini değiştirmek'],1,'Direk taşıyıcıdır; mekanik uygunluk elektriksel işlevden ayrıdır.'],
[install(145),['tutorial-outdoor-light','tutorial-junction-box','mcb-1p','cable-marker'],'Dış aydınlatma malzemelerini çevre, elektriksel işlev ve bakım açısından değerlendirmek.','Dış ortamda nem, toz, sıcaklık, darbe ve bakım koşulları malzeme seçimini etkiler. Armatür, ek kutusu ve koruma elemanı farklı görevler üstlenir; etiketler tanımayı kolaylaştırır. Ürün IP/IK değerleri, kablo kesiti, akım kapasitesi ve koruma hesabı modellenmemiştir.','Kuru iç ortama uygun bir muhafaza yağmurlu dış ortamda her zaman kullanılabilir mi?','Muhafaza, armatür, koruma ve işaret sembollerini sınıflandır.','Çevre ve elektriksel yük koşullarının malzeme özellikleriyle neden karşılaştırıldığını söyle.','Dış ortam malzemesi seçiminde hangi bilgi gereklidir?',['Yalnız renk','Yalnız görünüm','Ortam şartları ve uygun ürün özellikleri'],2,'Ortam ve ürün özellikleri birlikte doğrulanır.'],
[install(146),['supply-1p','mcb-1p','tutorial-junction-box','tutorial-outdoor-light'],'Sokak armatürü montajı ile elektriksel hat bağlantısını ayrı işler olarak anlamak.','Armatürün uygun taşıyıcıya sabitlenmesi mekanik bir iştir; besleme, koruma ve ek kutusu ise elektriksel tasarım öğeleridir. Birinin görsel olarak varlığı diğerinin uygun olduğunu kanıtlamaz. Montaj torku, hat bağlantısı ve gerçek güvenlik doğrulaması modellenmemiştir.','Armatürün sağlam durması elektrik bağlantısının doğru olduğunu kanıtlar mı?','Kaynak, koruma, ek kutusu ve armatür sembollerini bul; kablo olmadığını gözle.','Mekanik sağlamlık ve elektriksel uygunluk için neden ayrı kanıt gerektiğini açıkla.','Sembol sahnesinde hangi işlem doğrulanabilir?',['Cihazların görevleri','Gerçek montaj sıkma torku','Gerçek şebeke gerilimi'],0,'Semboller görevleri öğretir; fiziksel montaj ve ölçüm yapmaz.'],
[install(147),['tutorial-outdoor-light','tutorial-junction-box','cable-marker'],'Armatür montajında taşıyıcı düzeni, muhafaza ve tanımlama öğelerini tanımak.','Fiziksel montajda taşıyıcı ve armatür birbirine uygun olmalı; muhafazalar çevreye uygun, servis erişimi güvenli ve bağlantılar tanımlanabilir olmalıdır. Yüksekte çalışma, sabitleme, bağlama noktaları ve sızdırmazlık deneyi modellenmemiştir.','Bakım erişimi düşünülmeden yapılan montaj ileride sorun oluşturabilir mi?','Armatür/direk, ek kutusu ve kablo işareti sembollerini göster.','Bakım erişimi ve muhafaza düzeninin neden önem taşıdığını belirt.','Uygun montaj için görünüş dışında neler incelenir?',['Yalnız lamba rengi','Ürün talimatı, sabitleme ve ortam uygunluğu','Yalnız kablo işareti'],1,'Fiziksel montaj, yetkili uzman ve ürün talimatıyla değerlendirilir.'],
[install(148),['building-panel','mcb-1p','bar-n','bar-pe','tutorial-outdoor-light'],'Dış aydınlatmada uygunluk değerlendirmesinin elektriksel ve mekanik şartlarını ayırt etmek.','Yürürlükteki yönetmelik ve üretici gereklilikleri, tesisin koşullarına göre yetkili uzman tarafından değerlendirilir. Sahnede pano, koruma, ayrı N ve PE bara referansları ile armatür bulunur. Koruma cihazı seçimi, topraklama ölçümü, mekanik güvenlik, yönetmelik uygunluğu ve fiziksel montaj modellenmemiştir.','Bir panonun sembolleri doğru isimlendirilmişse gerçek tesisat otomatik olarak mevzuata uygun olur mu?','Koruma cihazını, N ve PE görevlerini ve armatür sembolünü ayrı ayrı göster.','Neden belge, ölçüm ve saha doğrulaması birlikte gerekir?','Bu sahne yönetmelik uygunluğunu kanıtlar mı?',['Evet, bütün semboller var','Evet, N ve PE farklı etiketli','Hayır, gerçek tasarım ve yetkili değerlendirme gerekir'],2,'Kavramsal semboller, fiziksel veya yasal uygunluk belgesi değildir.'],
[install(149),['supply-1p','mcb-1p','tutorial-junction-box','terminal-2-array-4','tutorial-outdoor-light'],'Armatürün hat bağlantısı ile koruma ve terminal işlevlerinin farkını anlamak.','Kaynak, devre koruması, ek kutusu, terminal referansı ve armatürün görevleri şemada ayrı ele alınır. Sembollerdeki L, N ve PE fonksiyonları farklıdır; PE normal yük akımının dönüş yolu değildir. Gerçek kablo bağlantısı, kesit, montaj ve enerji ölçümü modellenmemiştir.','PE ile N aynı işlevi mi görür?','Kaynak, koruma, ek kutusu, terminal ve armatür sembollerini say.','Besleme işlevi ile koruma iletkeninin görevlerini ayır.','PE hangi görev için kullanılır?',['Koruma işlevi','Her zaman yük akımı dönüş yolu','Faz iletkeni'],0,'PE, koruma içindir; fiziksel bağlantı cihaz sınıfı ve tesisat tasarımına bağlıdır.'],
[install(150),['ldr-gl5528','coil-relay','contact-no','tutorial-outdoor-light'],'Fotosel rölenin aydınlık bilgisi ile yük kontrolünü ayıran çalışma ilkesini kavramak.','Karanlıkta yanacak biçimde tasarlanan sistemde ortam ışığı bir algılama öğesiyle izlenir, eşik değerlendirmesi ile röle kumandası oluşur; aydınlıkta ışık kapatılabilir. LDR, genel röle bobini ve NO kontak yalnız işlev örnekleridir; bu sahne ürünün gerçek fotosel röle devresi değildir. Eşik değeri, gecikme, histerezis, bağlantılar ve ölçümler modellenmemiştir.','Gece yanacak biçimde ayarlanmış sistemde aydınlık azalınca hangi karar beklenir?','LDR, röle bobini, NO kontak ve armatürü göster; algılama ve yük işlevlerini ayır.','Eşik çevresinde sık açıp kapamayı önlemek için gecikme veya histerezis düşünülmesinin nedenini açıkla.','Fotosel rölenin temel amacı nedir?',['Işığın gerçek rengini değiştirmek','Ortam aydınlığına göre yükü yönetmek','Armatür direğini yükseltmek'],1,'Algılama ile yük anahtarlama farklı görevlerdir; gerçek düzen üreticiye göre doğrulanır.'],
[motor(13),['tutorial-synchronous-motor'],'Senkron motor hızının elektriksel frekans ve kutup sayısıyla ilişkisini anlamak.','Senkron motorda kararlı durumda rotor hızı döner alan hızıyla eşittir. İdeal 50 Hz ve 4 kutup için n=120×50/4=1500 d/d; 8 kutupta 750 d/d. Rotor, uyartım, tork, akım ve gerçek hız ölçümü modellenmemiştir.','Kutup sayısı iki kat olursa senkron hız ne olur?','50 Hz için 4 ve 8 kutuplu ideal hesapları karşılaştır.','Aynı frekansta kutup sayısının hızla ters orantısını açıkla.','50 Hz ve 4 kutupta senkron hız kaçtır?',['1500 d/d','750 d/d','3000 d/d'],0,'120×50/4=1500. Bu hesap gerçek hız ölçümü değildir.'],
[motor(14),['tutorial-synchronous-motor'],'Sabit mıknatıslı senkron motorda kutup sayısı ile elektriksel frekansı ilişkilendirmek.','Sabit mıknatıs rotorun manyetik alanını oluşturur. Kararlı senkron hızda f=P×n/120; 8 kutup ve 750 d/d için 50 Hz. Sembol genel senkron motordur; mıknatıs rotor kesiti, sürücü, tork ve akım modellenmemiştir.','Aynı hızda kutup sayısı artsa elektriksel frekans nasıl değişir?','8×750/120 hesabını yap ve 50 Hz ile karşılaştır.','Bir mekanik turda kutup çiftlerinin elektriksel çevrimi nasıl etkilediğini anlat.','8 kutup ve 750 d/d için elektriksel frekans kaçtır?',['25 Hz','50 Hz','100 Hz'],1,'P×n/120=50 Hz.'],
[motor(15),['tutorial-synchronous-motor'],'Senkron motor bağlantı şartlarının motor türü ve besleme ile uyumunu kavramak.','Senkron motorun uçları, uyartım türü ve uygun sürücüsü üreticiye göre değişir. Aynı 50 Hz ve 4 kutup için alan hızı 1500 d/d hesaplanır; bağlantı şeması, uyartım, kalkış ve gerçek faz akımları modellenmemiştir.','Aynı güçte iki senkron motor her zaman aynı terminal şemasını kullanır mı?','Motor sembolünü incele ve 50 Hz/4 kutup hız hesabını yap.','Üretici bağlantı şeması ile hız hesabının neden ayrı olduğunu açıkla.','50 Hz, 4 kutup için alan hızı nedir?',['750 d/d','3000 d/d','1500 d/d'],2,'Alan hızı 120f/P bağıntısından gelir; gerçek bağlantı kanıtı değildir.'],
[motor(16),['motor-1p','capacitor'],'Tek fazlı asenkron motorun alan hızı ile rotor hızı arasındaki kaymayı anlamak.','Asenkron motorda motor çalışma bölgesinde rotor alan hızından daha yavaş döner. Örnek: 1500 d/d alan ve 1440 d/d rotor hızı için kayma %4. Kondansatör bazı motorlarda yardımcı sargıya faz farkı sağlamak için kullanılır; her motorun yapısı aynı değildir. Gerçek sargı bağlantısı, faz, hız ve kalkış momenti modellenmemiştir.','Rotor alan hızına tam eşit olursa bu örnekte kayma kaç olur?','1500−1440=60 d/d; 60/1500×100 hesabını yap.','Kayma ile iki hız arasındaki farkın ilişkisini açıkla.','1500 ve 1440 d/d için kayma nedir?',['%4','%40','%96'],0,'(1500−1440)/1500×100=%4.']
];
const oldTypes=l=>l.project.components.map(c=>c.typeId).join(',');
const guard=(id,l)=>{
 if(!l||!l.project||!Array.isArray(l.project.wires))return false;
 if(id.startsWith('motor-'))return l.kind==='wiring'&&l.project.wires.length===30&&oldTypes(l).includes('motor-3p')&&!!(l.batch110Practice||l.batch129Practice);
 const n=Number(id.slice(-3));
 if(n===113||n===114)return l.kind==='wiring'&&l.project.wires.length===3&&oldTypes(l)==='bell-transformer,bell-push,bell-electronic'&&l.batch128Practice?.version==='B128';
 if(n>=140){
  const before=n===150?'tutorial-outdoor-light,photoeye':'tutorial-outdoor-light';
  return n<=150&&l.kind==='quiz'&&l.project.referenceOnly===true&&l.project.wires.length===0&&l.steps.length===0&&oldTypes(l)===before;
 }
 if(n>=128){
  const before=n===128?'supply-3p,mcb-3p,motor-3p':n<=134?'supply-3p,tutorial-threephase-plug,tutorial-threephase-socket':n===135?'terminal-2-array-4,cable-marker':n===136?'supply-3p,tutorial-threephase-plug':n===137?'supply-3p,tutorial-threephase-socket':'supply-1p,mcb-1p,socket-power';
  return n<=139&&l.kind==='quiz'&&l.project.referenceOnly===true&&l.project.wires.length===0&&l.steps.length===0&&oldTypes(l)===before;
 }
 if(n>=115){
  const before=n===125?'knx-logic,knx-actuator,tutorial-fancoil':n===126?'knx-logic,tutorial-vrf':n>=119&&n<=122?'knx-logic,knx-actuator,ceiling-light':'knx-logic,knx-actuator,blind-motor';
  return l.kind==='quiz'&&l.project.referenceOnly===true&&l.project.wires.length===0&&l.steps.length===0&&oldTypes(l)===before;
 }
 const before=n<=100?'antenna-distributor':n===101?'tutorial-multiswitch,tutorial-tv-outlet':n===108?'terminal-2-array-4,cable-marker':'knx-logic,knx-actuator,blind-motor';
 return l.kind==='quiz'&&l.project.referenceOnly===true&&l.project.wires.length===0&&oldTypes(l)===before;
};
if(!rows.every(([id])=>guard(id,L.byId[id])))throw Error('Akıllı ev/motor kaynak tabanı değişti');
const key=JSON.stringify;
for(const [id,types,goal,body,predict,evidence,cause,question,options,answer,why] of rows){
 const l=L.byId[id],steps=['Tahmin et: '+predict,'Kanıt: '+evidence,'Neden-sonuç: '+cause,'Öz değerlendirme: Soruyu yanıtla, gerekçeni ve eksik fiziksel kanıtı belirt.'];
 const components=types.map((typeId,i)=>({id:'pg'+i,typeId,x:100+(i%4)*240,y:170+Math.floor(i/4)*210,rotation:0,ref:'X'+(i+1),label:((id===install(138)||id===install(139))&&typeId==='mcb-1p')?'Linye '+(i-2)+' · örnek çıkış koruması':labels[typeId],state:false,address:'',note:''}));
 l.kind='quiz';l.project={...l.project,components,wires:[],junctions:[],referenceOnly:true,tutorialLesson:{...l.project.tutorialLesson,phase:'quiz',step:0}};
 l.steps=[];l.powerSteps=[];l.summary=l.learningGoal=goal;l.explanation=body;l.beginnerSteps=steps.slice();l.quiz={question,options,answer,why};
 l.practiceGuide={...l.practiceGuide,version:'smart-motor-reference-v1',method:'reference-only',virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:steps.slice(),observations:[evidence,'Gerçek bağlantı ve ölçüm doğrulanmadı.']};
 l.pedagogyReview={...l.pedagogyReview,componentIds:types.slice(),titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
 l.topicReview={...l.topicReview,sourceCircuitPreserved:false,simulationAcceptance:false,visualAcceptance:false};
 l.meb={...l.meb,appLearningGoal:goal};l.materials=components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:'Bağlantısız konu referansı.'}));l.concepts=[l.title,...types.map(t=>labels[t])];
 l.powerExplanation='Sadece kavram ve ideal hesap; enerjili devre veya fiziksel ölçüm yok.';l.safety='Yalnız sanal eğitim; gerçek enerji ve cihaz bağlantılarına müdahale etme. Fiziksel tesisat ve üretici uygunluğu yetkili uzman tarafından doğrulanmalıdır.';
 for(const k of ['batch110Practice','batch128Practice','batch129Practice']){
  const b=l[k];if(!b)continue;
  const reference=JSON.parse(key(l.project));
  const inspect=q=>{if(!q||!Array.isArray(q.components)||!Array.isArray(q.wires))throw TypeError('project');
   const componentsMatch=key(q.components)===key(reference.components),extra=q.wires.map(key),duplicates=extra.filter((w,i)=>extra.indexOf(w)!==i);
   return {match:componentsMatch&&!extra.length&&q.referenceOnly===true&&Array.isArray(q.junctions)&&q.junctions.length===0,componentsMatch,missing:[],extra,duplicates};};
  l[k]={...b,observe:b.observe,historicalInspect:b.inspect,inspect,topologyCorrection:'Unrelated wired circuit replaced by topic reference; ideal observe scenarios retained.'};
 }
}
// Three actual five-wire LM35 lessons: preserve terminal graph and use a
// consistent 5 V positive role. Add a distinction between true zero and fault.
for(const id of ['sensor-analog-apps-src-05','sensor-analog-apps-outline-030','electronic-component-basics-outline-027']){
 const l=L.byId[id],p=l?.project;
 if(l?.kind!=='wiring'||p.wires.length!==5||p.components.find(c=>c.id==='ps')?.dcVoltage!==5||!p.components.some(c=>c.typeId==='arduino-lm35'))throw Error('LM35 kaynak tabanı değişti: '+id);
 for(const w of p.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P')){
  w.role='DC+';p.colorRoles={...p.colorRoles,[w.color]:'DC+'};
  const s=l.steps.find(s=>s.from.c===w.from.c&&s.from.p===w.from.p&&s.to.c===w.to.c&&s.to.p===w.to.p);if(!s)throw Error('LM35 bağlantı rehberi eksik');s.role='DC+';
 }
 const inquiry=['Tahmin et: 25 °C ile 50 °C arasında ADC sayısı nasıl değişir?','Kanıt: Sanal kaynak açıkken 25 °C / ADC 51 ve 50 °C / ADC 102 sonuçlarını karşılaştır. Kaynağı kapatınca geçerlilik durumunu da izle.','Neden-sonuç: Besleme kapalı veya kopuk olduğunda sıfır sayısı neden gerçek 0 °C kanıtı değildir?','Öz değerlendirme: Kaynağı yeniden aç, 0 °C ölçümünün geçerli sıfır olduğunu doğrula ve gerçek kalibrasyonun neden ayrı olduğunu söyle.'];
 l.beginnerSteps=[...l.beginnerSteps,...inquiry];l.explanation+=' 5 V kaynak devre dışı olduğunda ADC sonucu geçersizdir. Geçerli 0 °C ölçümünü arızalı 0 değerinden geçerlilik durumuyla ayır.';
 l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),...inquiry]};
}
// Restore the physical output pin mapping in both existing conceptual cards.
// Do not imply that a disconnected card implements a full demultiplexer.
for(const id of ['digital-logic-apps-src-10','digital-logic-apps-src-13']){
 const l=L.byId[id];
 if(l?.kind!=='quiz'||l.project.wires.length!==0||!l.project.components.some(c=>c.typeId==='sn74hc138n'))throw Error('SN74HC138 kaynak tabanı değişti: '+id);
 const pinMap='SN74HC138: A/B/C adres uçları 1/2/3; G1 izin ucu 6, /G2A ve /G2B 4/5; VCC 16, GND 8. Y0–Y7 sırasıyla 15, 14, 13, 12, 11, 10, 9 ve 7 numaralı uçlardır.';
 const inquiry=['Tahmin et: CBA=111 ve G1=1, /G2A=/G2B=0 iken hangi fiziksel uç LOW olur?','Kanıt: Y7 için pin 7, GND için pin 8 numarasını katalog sembolü üzerinde ayırt et.','Neden-sonuç: G1=0 olunca hiçbir Y seçilmez ve tüm Y çıkışları HIGH olur.','Öz değerlendirme: GND ucunun neden çıkış olmadığını ve gerçek demultiplexer için neden veri/izin ilişkisinin ayrıca tanımlanacağını açıkla.'];
 l.explanation+=' '+pinMap+' Bu sahne kablosuz kavram incelemesidir; fiziksel ölçüm değildir.';
 l.beginnerSteps=[...l.beginnerSteps,...inquiry];l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),...inquiry],observations:[...(l.practiceGuide?.observations||[]),pinMap]};
}
// Reed voltage and valid LOW/fault learning: keep all authored terminals.
for(const id of ['sensor-analog-apps-src-06','sensor-analog-apps-outline-036','sensor-analog-apps-outline-038']){
 const l=L.byId[id],p=l?.project,positive=p?.wires.filter(w=>w.from.c==='ps'&&w.from.p==='P');
 if(l?.kind!=='wiring'||p.wires.length!==5||p.components.find(c=>c.id==='ps')?.dcVoltage!==5||positive.length!==2||!positive.every(w=>w.role==='+24V'))throw Error('Reed kaynak tabanı değişti: '+id);
 for(const w of positive){w.role='DC+';p.colorRoles={...p.colorRoles,[w.color]:'DC+'};const step=l.steps.find(s=>s.from.c===w.from.c&&s.from.p===w.from.p&&s.to.c===w.to.c&&s.to.p===w.to.p);if(!step)throw Error('Reed bağlantı rehberi eksik');step.role='DC+';}
 const guide=['Tahmin et: Mıknatıs ayarı 64 iken ve 65 iken D2 hangi değeri okur?','Kanıt: 5 V kaynak açıkken 64 → 0, 65 → 1. 80 iken yalnız DO–D2 bağlantısını sanal olarak ayır; DO=1 olabilir ama D2=0 ve HATA olur.','Neden-sonuç: Reed kontağı tek başına enerji üretmez. Bu sanal KY-021 modülü 5 V ve ortak GND ister. Kaynak kapalıysa geçerli LOW ile geçersiz girişi HATA durumundan ayır.','Öz değerlendirme: Kaynağı yeniden aç ve doğru bağlantıyı kur. D2=0 her zaman mıknatıs uzakta mı demektir? D2 ile D3 köprülenirse neden ölçüm geçersiz olur? Gerekçeni açıkla.'];
 l.beginnerSteps=[...l.beginnerSteps,...guide];l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),...guide]};
 l.explanation+=' Kahverengi DC+ burada 5 V anlamındadır, 24 V değil. D2=0 tek başına geçerli ölçüm kanıtı değildir. 65 yalnız eğitimsel sürgü eşiğidir, gerçek mesafe değildir.';
 l.quiz={question:'D2=0 okuması mıknatısın kesinlikle uzakta olduğunu gösterir mi?',options:['Hayır; bağlantı, besleme ve HATA durumunu da kontrol et.','Evet, kablo kopsa bile geçerli ölçümdür.','D2 doğrudan sıcaklık değeridir.'],answer:0,why:'Mıknatıs uzak olduğunda geçerli LOW; besleme veya DO bağlantısı kesildiğinde geçersiz ölçüm olabilir.'};
 l.pedagogyReview={...l.pedagogyReview,reedRailAndFaultGuide:'REED-5V-D2-VALIDITY-V1'};
}
// Inquiry for the same ten HMT and three TX11 real lesson graphs.
const hmtLessons=[...['loop-420','loop-powered'].flatMap(k=>[1,2,3,4].map(n=>k+'-'+n)),'active-passive-1','active-passive-2'];
for(const [ids,type,guide] of [
 [hmtLessons,'hmt-transmitter',['Tahmin et: 0, 25, 50 ve 100 °C için 4, 8, 12 ve 20 mA sırasını tahmin et.','Kanıt: Seri ampermetrede değerleri karşılaştır. 25 °C iken sanal PT100 girişinin 4–5 uçlarını köprüleyip hata durumunu gözle.','Neden-sonuç: Giriş kısa devreyse 25 °C ölçümü geçerli değildir; doğru giriş ve kapalı akım yolu birlikte gereklidir.','Öz değerlendirme: Köprüyü kaldırınca 8 mA geri geldi mi? 4 mA ile ölçüm yok durumunu ayırt et.']],
 [['sensor-analog-apps-src-09','sensor-analog-apps-outline-046','sensor-analog-apps-outline-048'],'weighing-indicator',['Tahmin et: 0, 500 ve 1000 kg yük için 4, 12 ve 20 mA bekler misin?','Kanıt: Sanal göstergede değerleri karşılaştır; SIG+ ile SIG− uçlarını köprülediğinde hata oluşmalı, geçerli 0 kg gösterimi sayılmamalı.','Neden-sonuç: Besleme ve uyartım uçlarıyla ölçüm sinyali ayrı olmalıdır; çıkış akımı geçerli yük ölçümüne bağlıdır.','Öz değerlendirme: Köprüyü kaldırıp 500 kg ve 12 mA değerinin geri geldiğini kontrol et. Sonucu gerekçelendir.']]
]){
 for(const id of ids){const l=L.byId[id];if(l?.kind!=='wiring'||!l.project.components.some(c=>c.id==='tx'))throw Error('Analog ölçüm kaynak tabanı değişti: '+id);
  l.beginnerSteps=[...(l.beginnerSteps||[]),...guide];l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),...guide]};
 }
}
// Two recovered source aliases: preserve the authored sensor/indicator graph.
for(const [id,sensorType,count,guide] of [
 ['sensor-analog-apps-outline-029','thermocouple',6,[
  'Tahmin et: Sıcak ve soğuk birleşim 25 °C iken mV göstergesi ne okur? Sıcak birleşimi 100 °C yapınca ne değişir?',
  'Kanıt: Sanal ortamda 25 °C için yaklaşık 0 mV, 100 °C için 3,096 mV gözle. G1 fazını kapatınca PV geçersizken pasif termokupl mV ölçümünü ayrı izle.',
  'Neden-sonuç: Termokupl sıcaklık farkından gerilim üretir. Ölçü aleti uçlarını ters çevirmek işareti değiştirir; sensörün kontrolör girişindeki ters polaritesi veya kısa devresi ise geçerli PV değildir.',
  'Öz değerlendirme: 0 mV ile geçersiz ölçümü nasıl ayırırsın? Sanal bağlantı hatasını kaldırdıktan sonra PV ve mV sonuçlarını gerekçelendir.'
 ]],
 ['electronic-component-basics-outline-025','sensor-pt100',5,[
  'Tahmin et: PT100 0, 25 ve 100 °C olduğunda direnç nasıl değişir?',
  'Kanıt: Sanal örnekte yaklaşık 100 Ω, 109,735 Ω ve 138,506 Ω değerlerini karşılaştır. Sıcaklık değiştirilince PV aynı çözüm adımında güncellenmeli.',
  'Neden-sonuç: B1 ve B2 aynı uç tarafına ait iki ayrı ölçüm telidir; biri koparsa köprüyle geçerli ölçüm elde edilmiş sayılmaz. A ucu B ile yer değiştiremez.',
  'Öz değerlendirme: B1/B2 yer değişimi ile bir telin kopması neden farklı sonuç verir? Bu eğitim modeli gerçek üç telli hat direnci telafisini doğrulamaz.'
 ]]
]){
 const l=L.byId[id];if(l?.kind!=='wiring'||l.project.wires.length!==count||!l.project.components.some(c=>c.typeId===sensorType))throw Error('Sıcaklık ölçüm kaynak tabanı değişti: '+id);
 l.beginnerSteps=[...(l.beginnerSteps||[]),...guide];l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),...guide]};
}
// B129 Hall recovery: preserve the five parts, seven wires and every authored
// connection. The marker enables only the eight magnetic-target exercises.
for(const id of ['sensor-analog-apps-src-20','sensor-analog-apps-src-07','sensor-analog-apps-outline-035','sensor-analog-apps-outline-037','sensor-analog-apps-outline-039','sensor-analog-apps-outline-083','sensor-analog-apps-outline-112','sensor-analog-apps-outline-129']){
 const l=L.byId[id],p=l?.project,s=p?.components.find(c=>c.id==='s1');
 if(l?.kind!=='wiring'||p.components.length!==5||p.wires.length!==7||s?.typeId!=='sensor-hall'||s.outputType!=='PNP'||s.sensing?.target!=='magnet'||!Number.isFinite(s.sensing.range))throw Error('Hall kaynak tabanı değişti: '+id);
 s.tutorialHallTarget=true;
 const r=s.sensing.range;
 const guide=[
  'Tahmin et: Mıknatısı '+(r*2)+' mm uzaklıktan '+r+' mm sınırına ve '+(r/2)+' mm yakına getirince sensör, K1 ve H1 nasıl değişir?',
  'Kanıt: 24 V sanal besleme açıkken mıknatıs yakınsa K1 çeker ve H1 yanar; hedef yok, plastik veya 7 mm yana kaymış hedefle sonucu karşılaştır. BN, BU ve BK kablolarını ayrı ayrı sanal olarak kes ve geri bağla.',
  'Neden-sonuç: BK PNP sinyali bobini sürer; NO kontağı ayrı lamba yolunu açıp kapatır. Yalnız 14–H1 kablosu kesilirse K1 çekebilir ama H1 yanmaz. BK beslemeye veya NO kontağı köprüye zorlanamaz.',
  'Öz değerlendirme: K1 çalışırken H1 sönükse hangi yolu kontrol edersin? Hedef yokken eski elle tetikleme durumunun neden kanıt olmadığını ve mesafe değerlerinin gerçek Hall kalibrasyonu olmadığını açıkla.'
 ];
 l.beginnerSteps=[...(l.beginnerSteps||[]),...guide];
 l.explanation+=' Hedef yokken veya geçersiz mesafe ayarında eski elle açık bırakılmış durum algılama sayılmaz. BK, besleme ve ayrı yük yolu köprülenemez. Algılama, bobin ve lamba farklı aşamalardır; bu model gerçek Hall kalibrasyonu değildir.';
 l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),...guide]};
 l.pedagogyReview={...l.pedagogyReview,hallTargetAndNetGuide:'HALL-MAGNET-PNP-NO-FAULT-V1'};
}

const clone=v=>JSON.parse(JSON.stringify(v));
const C=(id,typeId,x,y,ref,label,extra={})=>({id,typeId,x,y,rotation:0,ref,label:label||ref,state:false,address:'',note:'',...extra});
let wi=67000;
const W=(a,ap,b,bp,hint,why,color='#8b5a2b',role='CONTROL',size='1.5')=>({id:'pgw'+(++wi),from:{c:a,p:ap},to:{c:b,p:bp},color,role,size,points:[],tutorialHint:hint,tutorialWhy:why});
const materialRows=p=>p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label||c.ref,why:'Sanal deneyde bileşen işlevini incele.'}));
function setLesson(l,p,opt={}){
 p.projectId='tutorial-session-source-'+l.id;p.name='Öğretici · '+l.title;p.tutorialLesson={id:l.id,topicId:l.topicId,phase:'demo',step:0,level:l.variant};l.project=p;l.workspaceMode=p.workspaceMode;l.kind='wiring';
 l.steps=p.wires.map(w=>({from:clone(w.from),to:clone(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
 l.summary=opt.summary;l.explanation=opt.explanation;l.learningGoal=opt.goal;l.beginnerSteps=opt.beginnerSteps;l.quiz=opt.quiz;l.materials=materialRows(p);
 l.pedagogyReview={...l.pedagogyReview,version:'v1.19.0-pedagogy10',reviewed:true,title:l.title,componentIds:p.components.map(c=>c.typeId),noSubstitute:true};
}
// Existing single-output proximity lessons: distinguish actual target, output
// polarity and independent load wiring. Four-wire exercises are separate.
for(const [id,type,target,range,mode] of [["inductive-capacitive-1","proximity","metal",4,"pnp"],["inductive-capacitive-2","sensor-capacitive-npn","plastic",10,"npn"],["inductive-capacitive-4","sensor-capacitive-nc","liquid",10,"nc"],["bero-1","proximity","metal",4,"pnp"],["sensor-analog-apps-src-13","proximity","metal",4,"relay"],["sensor-analog-apps-outline-081","proximity","metal",4,"relay"],["sensor-analog-apps-outline-082","capacitive-detector","liquid",10,"relay"]]){
 const l=L.byId[id],p=l?.project,relay=mode==='relay',sid=relay?'s1':'s',s=p?.components.find(c=>c.id===sid),g=p?.components.find(c=>c.id==='g1');
 const pairs=relay?[['g1','P','s1','BN'],['g1','M','s1','BU'],['s1','BK','k1','A1'],['k1','A2','g1','M'],['g1','P','ka1','13'],['ka1','14','h1','X1'],['h1','X2','g1','M']]:[['g1','P','s','BN'],['s','BU','g1','M'],...(mode==='npn'?[['g1','P','h','X1'],['h','X2','s','BK']]:[['s','BK','h','X1'],['h','X2','g1','M']])];
 if(l?.kind!=='wiring'||p.tutorialLesson?.id!==id||p.components.length!==(relay?5:3)||p.wires.length!==pairs.length||l.steps.length!==pairs.length||s?.typeId!==type||g?.typeId!=='arduino-bench-supply'||g.dcVoltage!==24||!pairs.every(([a,ap,b,bp])=>p.wires.some(w=>w.from.c===a&&w.from.p===ap&&w.to.c===b&&w.to.p===bp)))throw Error('Proximity baseline changed '+id);
 s.tutorialProximityTarget=true;s.state=false;
 s.sensing={target,range,distance:2*range,offset:0,face:'right',auto:false,travelDirection:-1};
 const inductive=type==='proximity',nc=mode==='nc',npn=mode==='npn';
 const principle=inductive?'Endüktif sensör, metal hedefin bobin alanında oluşturduğu değişimi algılar. Plastik ve ahşap bu sanal modelde algılanmaz.':'Kapasitif sensör elektrik alanındaki kapasite değişimine tepki verir. Sanal model metal, plastik, ahşap ve sıvıyı kabul eder; aynı mesafe eşiği kullanılması gerçek malzeme hassasiyeti değildir.';
 const output=npn?'NPN BK çıkışı yükün X2 ucunu 0 V tarafına çeker; H/X1 doğrudan +24 V hattındadır.':relay?'PNP BK çıkışı K1/A1 bobinine pozitif sinyal verir; K1 NO 13/14 ayrı lamba yolunu kapatır.':'PNP BK çıkışı H/X1 ucuna pozitif sinyal verir; H/X2 0 V hattındadır.';
 const normal=nc?'NC çıkış besleme sağlamken hedef yoksa veya uzaktaysa aktiftir; hedef algılanınca kesilir. Besleme yoksa NC çıkış da enerji veremez.':'NO çıkış hedef algılanınca aktiftir; hedef yoksa veya uzaktaysa pasiftir.';
 l.summary=principle.split('. ')[0]+'. '+(npn?'NPN':nc?'PNP NC': 'PNP NO')+' bağlantısı ve sanal hedef deneyi.';
 l.explanation=principle+' BN/BU uçları 24 V DC beslemedir. '+output+' '+normal+' '+range+' mm ve 6 mm yanal sınır yalnız eğitim ayarıdır; üretici menzili, histerezis, yük akımı ve saha kabulü değildir. Hedef yok seçimi eski elle tetikleme durumunu geçersiz kılar. Kopuk BK hattı ile besleme veya yük hattı arızasını birbirinden ayır.';
 l.learningGoal='Algılama, '+(npn?'akım çeken NPN':nc?'normalde kapalı PNP':'akım veren PNP')+' çıkış ve yük besleme yollarını ayırt etmek.';
 l.beginnerSteps=['BN ve BU beslemesini, BK çıkışını ve yük dönüşünü takip et. '+output,
 'Hedefi '+(2*range)+' mm uzakta, '+range+' mm sınırında ve '+(range/2)+' mm yakında dene. '+normal,
 'Hedef yok seç, sonra '+(inductive?'plastik hedef seç; metal ile karşılaştır.':'plastik, ahşap ve sıvı hedeflerini karşılaştır.'),
 'Uygun hedefi yakında tut, 7 mm yana kaydır ve geri hizala; algılama ile yük durumunu ayrı izle.',
 'BK kablosunu ayır; yük tepkisini gözle ve geri bağla.',
 ...(relay?['Yalnız K1/14–H1/X1 hattını ayır. K1 çekebilir ama H1 yanmaz; yük kablosunu geri bağla.']:[]),
 'BN veya BU kablosunu ayrı ayrı ayır ve geri bağla. Sanal 0 V besleme ile 24 V durumunu karşılaştır; NC de besleme gerektirir.',
 'Besleme ve çıkış düğümlerini köprüleme; sanal sonuçları gerçek üretici kalibrasyonu olarak yorumlama.'];
 l.quiz={question:nc?'Kapasitif NC sensörde besleme sağlıklı ve hedef yakındaysa yük ne yapar?':npn?'NPN çıkış aktifken yük akımı hangi hatta döner?':'Uygun hedef yakın fakat yük çalışmıyor. Önce hangi yolu kontrol edelim?',options:nc?['NC çıkış kesilir, yük söner.','NC çıkış her durumda enerji verir.','Sensör 230 V üretir.']:npn?['BK üzerinden BU/0 V hattına.','BK üzerinden +24 V üretir.','BN ile BU köprülenir.']:['BN/BU besleme, BK ve bağımsız yük dönüşünü.','BN ile BK uçlarını köprüleyelim.','Her hedefi metal kabul edelim.'],answer:0,why:output+' '+normal};
 l.pedagogyReview={...l.pedagogyReview,proximityTargetAndNetGuide:'PROXIMITY-SINGLE-OUTPUT-V1',nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
}

// Four-wire PNP lessons: both complementary outputs have independent loads.
for(const id of ["inductive-capacitive-3","bero-2"]){
 const l=L.byId[id],p=l?.project,s=p?.components.find(c=>c.id==='s'),h=p?.components.find(c=>c.id==='h'),g=p?.components.find(c=>c.id==='g1');
 const pairs=[['g1','P','s','BN'],['s','BU','g1','M'],['s','BK','h','X1'],['h','X2','g1','M']];
 if(l?.kind!=='wiring'||p.tutorialLesson?.id!==id||p.components.length!==3||p.wires.length!==4||l.steps.length!==4||s?.typeId!=='sensor-inductive-4wire-pnp'||h?.typeId!=='lamp-green'||g?.dcVoltage!==24||!pairs.every(([a,ap,b,bp])=>p.wires.some(w=>w.from.c===a&&w.from.p===ap&&w.to.c===b&&w.to.p===bp)))throw Error('Four-wire proximity baseline changed '+id);
 s.label='PNP · BK NO / WH NC';s.tutorialProximityTarget=true;s.state=false;s.sensorOutput='PNP';s.contactModes={output:'NO'};
 s.sensing={target:'metal',range:4,distance:8,offset:0,face:'right',auto:false,travelDirection:-1};
 h.label='H1 · BK / NO';h.x=780;h.y=170;
 p.components.push(C('h2','lamp-red',780,440,'H2','H2 · WH / NC'));
 const more=[W('s','WH','h2','X1','WH → H2/X1','Beyaz WH fiziksel NC çıkışını ayrı H2 yüküne taşır; mor çizgi sanal işaret rengidir.','#7c3aed','SIGNAL'),W('h2','X2','g1','M','H2/X2 → 0 V','NC yükünün bağımsız dönüş bağlantısı.','#111827','0V')];
 for(const w of more){if(p.wires.some(x=>x.id===w.id))throw Error('Duplicate wire ID');p.wires.push(w);l.steps.push({from:clone(w.from),to:clone(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size});}
 l.materials=materialRows(p).map(m=>({...m,why:m.componentId==='s'?'BN/BU besleme; BK normalde açık, WH normalde kapalı PNP çıkış.':m.componentId==='h'?'Yeşil H1, BK/NO yükünü gösterir.':m.componentId==='h2'?'Kırmızı H2, WH/NC yükünü gösterir; tek başına arıza alarmı değildir.':m.why}));
 l.summary='Dört telli PNP endüktif sensör: BK/NO yeşil H1 ve WH/NC kırmızı H2 ile tamamlayıcı yük deneyi.';
 l.explanation=(id==='bero-2'?'BERO yaklaşım algılayıcı adlandırmasıdır; sahne belirli bir üretici modelinin kalibrasyonu değildir. ':'')+'Endüktif sensör metal hedefin bobin alanına etkisini algılar. BN kahverengi +24 V, BU mavi 0 V, BK siyah NO, WH beyaz NC çıkışıdır. Her PNP çıkış ayrı 24 V sanal göstergeyi besler; iki X2 ucu ortak 0 V dönüşüne gider. 8 mm uzakta H1 sönük, H2 yanar; 4 mm ve yakınında H1 yanar, H2 söner. Hedef yokken veya plastik hedefte NC çıkış besleme varsa etkindir. BN ya da BU beslemesi kesilirse her iki çıkış enerjisizdir. BK ve WH birbirine veya besleme raylarına köprülenmez. WH kablosunun fiziksel rengi beyazdır; çizimde mor işaret hattı olarak ayrılır. 4 mm ve 6 mm yanal sınır yalnız sanal eğitim değerleridir; çıkış akım sınırı, fiziksel histerezis, üretici menzili veya saha güvenliği doğrulanmamıştır.';
 l.learningGoal='BK NO ve WH NC tamamlayıcı PNP çıkışlarının, iki bağımsız yükün ve ortak dönüşün ilişkisini gözlemlemek; besleme kaybını hedef yok durumundan ayırmak.';
 l.beginnerSteps=['BN/+24 V ile BU/0 V beslemesini, BK→H1 ve WH→H2 işaret hatlarını, iki X2 dönüşünü ayrı takip et.',
 'Metal hedefi 8 mm uzakta tut: H1 sönük, H2 yanar.',
 '4 mm sınırına ve 2 mm yakına getir: H1 yanar, H2 söner.',
 'Plastik veya hedef yok seç: H1 sönük, H2 yanar; metal hedefi geri seç.',
 'Hedef yakındayken BK kablosunu ayır; H1 söner. Geri bağla. Hedef uzaktayken WH kablosunu ayır; H2 söner. Geri bağla.',
 'BN ya da BU beslemesini ayrı kes; her iki gösterge de sönük kalmalı. Bağlantıyı geri kur ve 24 V beslemeyi doğrula.',
 'BK ile WH uçlarını köprüleme. NC aktif olması beslemenin yokluğunda enerji üretilmesi anlamına gelmez.'];
 l.quiz={question:'Hedef yokken H2 yanıyor. BN beslemesi koparsa iki lamba ne yapar?',options:['İkisi de söner; NC çıkışın da beslemeye ihtiyacı vardır.','H2 her koşulda yanar.','BK ve WH birbirine bağlanmalıdır.'],answer:0,why:'Tamamlayıcı elektronik çıkışlar BN/BU beslemesine bağlıdır; NC pasif bir kuru kontak değildir.'};
 l.safety='Yalnız sanal 24 V eğitim devresi; gerçek sensör ve yük akım kapasitesi üretici belgesiyle ayrıca doğrulanır.';
 l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),proximityTargetAndNetGuide:'PROXIMITY-DUAL-OUTPUT-V1',nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
}

// Existing reference cards: replace unrelated unconnected parts with a
// minimal PNP target-to-load experiment, keeping each lesson identity.
for(const [id,type,target,range] of [["sensor-analog-apps-outline-063","proximity","metal",4],["sensor-analog-apps-outline-064","capacitive-detector","plastic",10],["sensor-analog-apps-outline-125","capacitive-detector","liquid",10]]){
 const l=L.byId[id],old=l?.project;
 if(l?.kind!=='quiz'||old?.referenceOnly!==true||old.wires.length!==0||old.components.map(c=>c.typeId).join('|')!=='proximity|capacitive-detector|photoeye')throw Error('Proximity reference baseline changed '+id);
 const p=clone(old);delete p.referenceOnly;
 p.components=[C('g1','arduino-bench-supply',80,220,'G1','24 V sanal DC kaynak',{dcVoltage:24,currentLimit:1}),C('s',type,360,240,'B1',type==='proximity'?'Endüktif PNP NO':'Kapasitif PNP NO',{sensorOutput:'PNP',outputType:'PNP',tutorialProximityTarget:true,sensing:{target,range,distance:2*range,offset:0,face:'right',auto:false,travelDirection:-1}}),C('h','lamp-green',940,240,'H1','BK çıkış göstergesi')];
 p.wires=[W('g1','P','s','BN','G1/P → BN','Pozitif 24 V sanal besleme.','#8b5a2b','+24V'),W('s','BU','g1','M','BU → G1/M','Sensör beslemesinin 0 V dönüşü.','#111827','0V'),W('s','BK','h','X1','BK → H1/X1','PNP NO çıkışı yük girişine enerji verir.','#43a047','SIGNAL'),W('h','X2','g1','M','H1/X2 → G1/M','Bağımsız yük dönüş yolu.','#111827','0V')];
 const ind=type==='proximity',principle=ind?'Endüktif sensörün bobin alanına iletken metal girdiğinde girdap akımları oluşur ve osilatörün davranışı değişir. Bu sanal deneyde yalnız metal hedef algılanır.':'Kapasitif sensör elektrik alanı ve kapasite değişimine tepki verir. Metal, plastik, ahşap ve sıvı bu sanal modelde algılanabilir; gerçek malzemelerde eşik farklı olabilir.';
 const intro=id.endsWith('125')?'Burada PNP çıkışın yükü nasıl beslediğine odaklanıyoruz. ': '';
 const story=intro+principle+' G1/P, BN ucunu +24 V ile besler; BU, G1/M dönüşüne bağlıdır. Hedef algılanınca BK normalde açık PNP çıkışı H1/X1 ucuna pozitif sinyal verir. H1/X2 dönüşü 0 V olmalıdır. Hedef yok veya uzaktaysa BK pasiftir. '+range+' mm eşik ve 6 mm yanal sınır örnek yazılım ayarıdır; gerçek üretici kalibrasyonu, histerezis veya yük akım kapasitesi değildir. Açık besleme ya da yük kablosu, hedef algılaması ile yükün çalışması arasındaki farkı gösterir.';
 const quiz=ind?{question:'Aynı sanal mesafede metal algılanıyor fakat plastik algılanmıyor. Neden?',options:['Endüktif model metalin bobin alanına etkisini izler.','Plastik her zaman +24 V üretir.','BN ve BU aynı uçtur.'],answer:0,why:principle}:id.endsWith('125')?{question:'PNP NO çıkış aktif olduğunda H1 yükünün dönüşü nereye bağlanır?',options:['G1/M yani 0 V hattına.','BK ile BN köprülenir.','H1 iki ucu +24 V hattına bağlanır.'],answer:0,why:'PNP çıkış pozitif besleme sağlar; yükün ayrı 0 V dönüşü gerekir.'}:{question:'Kapasitif algılamanın endüktif algılamadan temel farkı nedir?',options:['Elektrik alanındaki kapasite değişimini algılayabilir; metal dışı hedefler de mümkün.','Yalnız demir algılar.','Beslemesiz her zaman 24 V verir.'],answer:0,why:principle};
 setLesson(l,p,{kind:'wiring',summary:(ind?'Endüktif metal':'Kapasitif malzeme')+' algılama ve üç telli PNP NO gösterge devresi.',explanation:story,goal:ind?'Metal ve metal dışı hedeflerin algılama farkını gerçek bağlantılı sanal deneyde gözlemek.':id.endsWith('125')?'PNP BK çıkış, pozitif besleme ve ayrı yük dönüşünü açıklamak.':'Farklı hedef malzemelerinin sanal kapasitif algılamasını karşılaştırmak.',quiz,beginnerSteps:['BN/+24 V ve BU/0 V besleme uçlarını, BK çıkışını ve H1 dönüşünü takip et.',
 'Hedefi '+(range*2)+' mm uzakta tut; '+range+' mm sınırına ve '+(range/2)+' mm yakına getir. Algılama ile H1 durumunu karşılaştır.',
 ind?'Aynı yakın mesafede plastik ve ahşap seç; metal hedefle karşılaştır.':'Aynı yakın mesafede metal, plastik, ahşap ve sıvıyı karşılaştır; gerçek eşiklerin eşit olduğunu varsayma.',
 'Hedef yok seç ve geri getir; eski elle tetikleme durumu algılama değildir.',
 'Uygun hedef yakınken BK kablosunu ayır, H1 durumunu gözle ve geri bağla. Ardından H1/X2 dönüşünü ayrı ayır ve geri bağla.',
 'BN ve BU beslemesini ayrı ayrı ayır; geçerli deney için ikisi de bağlı olmalıdır. Besleme ile BK çıkışını köprüleme.']});
 l.safety='Yalnız 24 V sanal eğitim devresi; fiziksel ürün ve akım sınırı kabulü yapılmamıştır.';
 l.pedagogyReview={...l.pedagogyReview,proximityTargetAndNetGuide:'PROXIMITY-SINGLE-OUTPUT-REFERENCE-V1',titleTopologyStatus:'REVIEW_VIRTUAL_PNP_TARGET_LOAD',nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
}

// Optical teaching modes: do not present beam interruption as a proximity
// reflection measurement. The remote optical element is explicitly virtual.
for(const [id,type,mode] of [["sensor-analog-apps-outline-060","sensor-through-beam","barrier"],["sensor-analog-apps-outline-049","sensor-diffuse","diffuse"],["sensor-analog-apps-outline-084","sensor-through-beam","barrier"],["sensor-analog-apps-outline-131","sensor-retroreflective","retro"]]){
 const l=L.byId[id],p=l?.project,s=p?.components.find(c=>c.id==='s1');
 const pairs=[['g1','P','s1','BN'],['g1','M','s1','BU'],['s1','BK','k1','A1'],['k1','A2','g1','M'],['g1','P','ka1','13'],['ka1','14','h1','X1'],['h1','X2','g1','M']];
 if(l?.kind!=='wiring'||p.tutorialLesson?.id!==id||p.components.length!==5||p.wires.length!==7||l.steps.length!==7||s?.typeId!=='sensor-through-beam'||p.components.find(c=>c.id==='g1')?.dcVoltage!==24||!pairs.every(([a,ap,b,bp])=>p.wires.some(w=>w.from.c===a&&w.from.p===ap&&w.to.c===b&&w.to.p===bp)))throw Error('Optical mode baseline changed '+id);
 s.typeId=type;s.tutorialOpticalMode=mode;s.sensorOutput='PNP';s.contactModes={output:'NO'};s.state=false;
 s.sensing={target:'plastic',range:40,distance:80,offset:0,face:'right',auto:false,travelDirection:-1};
 const label=mode==='diffuse'?'Cisimden yansımalı':mode==='barrier'?'Karşılıklı ışık bariyeri':'Reflektörlü optik';
 s.label=label+' · PNP';s.x=330;s.y=130;
 p.components.find(c=>c.id==='k1').y=440;p.components.find(c=>c.id==='ka1').y=650;p.components.find(c=>c.id==='h1').y=650;
 const principle=mode==='diffuse'?'Verici ve alıcı aynı gövdededir; ışığın hedeften geri dönmesiyle algılama oluşur. Sanal modelde metal, opak plastik, ahşap ve reflektör geri dönüş sağlayan örnek hedeflerdir. Gerçek yansıma yüzey, renk ve açıya bağlıdır.':mode==='barrier'?'Ayrı verici ve alıcı karşı karşıyadır. Sanal verici sabit karşı uçta gösterilir; opak hedef aradaki ışığı kesince karanlıkta çalışan çıkış (dark-on) etkinleşir. Vericinin ayrı elektriksel beslemesi bu modelde çözülmez; verici ideal ve sürekli ışık veren çevre elemanıdır.':'Verici ve alıcı aynı gövdededir; karşıdaki pasif reflektör ışığı geri gönderir. Opak hedef dönüş yolunu kesince karanlıkta çalışan çıkış (dark-on) etkinleşir. Sabit reflektör sanal çevre elemanıdır, ayrı elektriksel terminali yoktur.';
 const action=mode==='diffuse'?'Cisimden geri gelen ışık oluştuğunda':'Işık yolu uygun opak hedef tarafından kesildiğinde';
 l.summary=label+' sensörde '+(mode==='diffuse'?'geri dönüş':'ışık kesilmesi')+' ve bağımsız PNP röle/lamba kontrolü.';
 l.explanation=principle+' '+action+' B1/BK pozitif sinyal verir, K1 bobini çeker ve NO 13/14 üzerinden H1 beslenir. BN/BU 24 V beslemesi zorunludur. Hedef yoksa elle tetikleme algılama sayılmaz. 40 mm ve 6 mm yanal sınır yalnız sanal eğitim geometrisidir; ışık şiddeti, şeffaflık, gerçek menzil ve üretici kalibrasyonu çözülmez. Açık BK veya yük kablosu, optik olayla elektriksel yükün ayrı olduğunu gösterir.';
 l.learningGoal=label+' optik yolunu, algılama kararını ve bağımsız PNP elektriksel yük yolunu ayırt etmek.';
 l.beginnerSteps=['BN/BU beslemesini, BK–K1/A1 sinyal hattını ve K1 NO 13/14 üzerinden H1 yük yolunu bul.',
 'Hedefi 80 mm uzakta tut; sonra 20 mm yakına ve sıfır yanal kaçıklığa getir. '+action+' çıkışın etkinleşmesini izle.',
 'Hedefi 7 mm yana kaydır ve geri getir. '+(mode==='diffuse'?'Geri dönüşün hedef hizasına bağlı olduğunu incele.':'Işık yolunun yeniden açıldığını ve kesildiğini incele.'),
 'Hedef yok seç: BK pasif olmalı; '+(mode==='diffuse'?'geri dönen hedef ışığı yoktur.':'sabit optik yol açık kalır.'),
 'Opak plastik hedefi geri getir; BK kablosunu ayır ve geri bağla. K1/14–H1/X1 kablosunu ayrı ayır: bobin çekebilir ama lamba yanmaz.',
 'BN veya BU beslemesini ayrı kes ve geri bağla. Optik olayın varlığı besleme olmadan çıkış enerjisi üretmez.',
 'Sanal optik yol temsili bir öğretim çizimidir; gerçek ışın ölçümü ya da üretici kalibrasyonu değildir.'];
 l.quiz={question:mode==='diffuse'?'Cisimden yansımalı sensörde alıcıya ışık nasıl ulaşır?':mode==='barrier'?'Karşılıklı dark-on bariyerde H1 hangi durumda yanar?':'Reflektörlü dark-on sensörde opak cisim neyi değiştirir?',options:mode==='diffuse'?['Hedef yüzeyinden geri döner.','Ayrı sabit karşı vericiden doğrudan gelir.','BN ve BU birbirine bağlanır.']:mode==='barrier'?['Hedef karşı verici ile alıcı arasındaki ışığı kesince.','Hedef yokken ışık kesilmiş sayılır.','Sensör beslemesizken.']:['Reflektörden dönen ışık yolunu keser.','Reflektöre elektriksel BK çıkışı ekler.','Her hedef kendi başına ışık üretir.'],answer:0,why:principle};
 l.materials=materialRows(p).map(m=>m.componentId==='s1'?{...m,why:principle}:m);
 l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),opticalModeGuide:'OPTICAL-'+mode.toUpperCase()+'-V1',nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
}

// Repair two existing misidentified reference cards using real catalog parts.
{
 const id='sensor-analog-apps-outline-067',l=L.byId[id],old=l.project;
 if(l.kind!=='quiz'||old.wires.length||old.components.length!==1||old.components[0].typeId!=='sensor-through-beam')throw Error('Fiber baseline changed');
 const p=clone(old);delete p.referenceOnly;
 p.components=[C('g1','arduino-bench-supply',80,220,'G1','24 V sanal kaynak',{dcVoltage:24}),C('s','sensor-fiber',330,180,'B1','Fiber optik yükselteç · PNP NO',{sensorOutput:'PNP',tutorialOpticalMode:'fiber',state:false,sensing:{target:'plastic',range:40,distance:80,offset:0,face:'right',auto:false,travelDirection:-1}}),C('h','lamp-green',940,410,'H1','BK çıkış göstergesi')];
 p.wires=[W('g1','P','s','BN','+24 V → BN','Yükseltecin elektriksel beslemesi.','#8b5a2b','+24V'),W('s','BU','g1','M','BU → 0 V','Besleme dönüşü.','#111827','0V'),W('s','BK','h','X1','BK → H1/X1','PNP NO çıkış sinyali.','#43a047','SIGNAL'),W('h','X2','g1','M','H1/X2 → 0 V','Yük dönüşü.','#111827','0V')];
 const story='Fiber optik yükselteçte ışık, elektriksel iletken olmayan optik liflerle algılama ucuna taşınır. Bu sanal örnek cisimden yansımalı fiber düzenidir: hedefin geri gönderdiği ışık diğer lif üzerinden alıcıya ulaşır. BN/BU 24 V elektriksel besleme, BK ise PNP NO çıkışıdır; lifler elektriksel terminal değildir. 40 mm ve 6 mm yanal sınır örnek eğitim geometrisidir; gerçek fiber menzili, bükülme kaybı, ışık şiddeti veya üretici kalibrasyonu değildir. Hedef yoksa çıkış pasiftir. Besleme kesilirse ışık olayı elektriksel çıkış üretemez.';
 setLesson(l,p,{kind:'wiring',summary:'Fiber optik yükselteç, iki temsili ışık yolu ve PNP gösterge devresi.',explanation:story,goal:'Optik lif ile elektriksel BN/BU/BK hatlarını ve yansıma ile yük kontrolünü ayırmak.',beginnerSteps:['BN/BU beslemesini ve BK–H1 elektriksel yolunu izle.','Çizimdeki gidiş ve dönüş liflerinin elektrik kablosu olmadığını belirle.','Hedefi 80 mm uzaktan 20 mm yakına getir; geri dönüş ile BK durumunu izle.','Hedefi yana kaydır veya hedef yok seç; geri dönüşün kaybolmasını gözle.','BK ve BN kablolarını ayrı ayırıp geri bağla; hedef ile yük arasındaki farkı incele.'],quiz:{question:'Fiber optik uçtan yükseltece taşınan bilgi nedir?',options:['Işık; elektriksel çıkış yükseltecin BK ucundadır.','24 V besleme akımı.','Röle bobin akımı.'],answer:0,why:story}});
 l.pedagogyReview={...l.pedagogyReview,opticalModeGuide:'OPTICAL-FIBER-REFLECTION-V1',nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
}

for(const [id,kind] of [['inductive-capacitive-1','prox'],['inductive-capacitive-2','prox'],['inductive-capacitive-3','prox'],['inductive-capacitive-4','prox'],['bero-1','prox'],['bero-2','prox'],['sensor-analog-apps-src-13','prox'],['sensor-analog-apps-outline-081','prox'],['sensor-analog-apps-outline-082','prox'],['sensor-analog-apps-outline-063','prox'],['sensor-analog-apps-outline-064','prox'],['sensor-analog-apps-outline-125','prox'],['sensor-analog-apps-outline-060','opt'],['sensor-analog-apps-outline-049','opt'],['sensor-analog-apps-outline-084','opt'],['sensor-analog-apps-outline-131','opt'],['sensor-analog-apps-outline-067','opt']]){
 const l=L.byId[id],s=l.project.components.find(c=>c.id==='s'||c.id==='s1'),r=s.sensing.range;
 const steps=['Tahmin et: Hedef '+(2*r)+' mm uzaktan '+(r/2)+' mm yakına gelirse algılama ve yük nasıl değişir?',
 'Kanıt: Hedef türünü ve mesafesini değiştir; BK çıkışını, yükü ve varsa WH çıkışını ayrı ayrı gözle. BN, BU ve BK bağlantılarını sanal olarak ayrı kesip geri bağla.',
 'Neden-sonuç: '+(kind==='opt'?'Optik yansıma veya ışın kesilmesi, beslemeli elektriksel çıkışa dönüşür.':'Hedef uygunluğu algılamayı, NO/NC seçimi beslemeli çıkış tepkisini belirler.')+' Besleme veya yük yolu koparsa algılama tek başına yükün çalışmasını garantilemez.',
 'Öz değerlendirme: Hedef yokken NC ile besleme kesikken NC davranışını karşılaştır. Ölçümün sanal eğitim değerleri olduğunu ve fiziksel doğrulamanın neden ayrı olduğunu açıkla.'];
 if(kind==='opt'){
  const mode=s.tutorialOpticalMode,reflection=mode==='diffuse'||mode==='fiber';
  const mechanism=mode==='barrier'?'Karşı verici ile alıcı arasındaki ışık yolu opak hedefle kesilir.':mode==='retro'?'Reflektör ışığı alıcıya geri gönderir; opak hedef bu yolu keser.':mode==='fiber'?'Hedefin yansıttığı ışık dönüş lifinden yükseltece gelir; lif elektrik kablosu değildir.':'Hedef ışığı yansıtır; geri dönen ışık alıcıya ulaşır.';
  steps.splice(0,4,
   'Tahmin et: '+mechanism+' Hedefi 80 mm uzaktan 20 mm yakına getirince BK ve H1 nasıl değişir?',
   'Kanıt: Hedefi yana kaydırıp geri getir. '+(reflection?'Geri yansıyan ışığı':'Kesilen ışık yolunu')+' BK ve H1 ile karşılaştır. BN/BU beslemesini ayrı kesip geri bağla.',
   'Neden-sonuç: '+(reflection?'Bu model geri dönen ışıkla':'Bu dark-on model ışık kesilince')+' algılar. BK yalnız besleme varken elektriksel çıkış verir. '+(mode==='fiber'?'H1 doğrudan BK yolundadır.':'K1 bobini ve 13–14 üzerinden H1 yükü ayrı yollardır.'),
   'Öz değerlendirme: BK kopukken optik olay sürse de H1 neden sönük? '+(mode==='retro'?'Reflektörün elektrik üretmediğini':mode==='fiber'?'Lifin elektriksel terminal olmadığını':'Hedef yokken ışık yolunun durumunu')+' kendi cümlenle açıkla. Sanal mesafeyi gerçek kalibrasyonla karıştırma.');
 }
 l.beginnerSteps=[...(l.beginnerSteps||[]),...steps];l.practiceGuide={...l.practiceGuide,method:'guided-wiring',virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:[...(l.practiceGuide?.steps||[]),...steps]};
 l.pedagogyReview={...l.pedagogyReview,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
 l.meb={...l.meb,appLearningGoal:l.learningGoal};
 if(['sensor-analog-apps-outline-063','sensor-analog-apps-outline-064','sensor-analog-apps-outline-125','sensor-analog-apps-outline-067'].includes(id)){
  l.practiceGuide={...l.practiceGuide,steps:l.beginnerSteps.slice(),observations:['24 V sanal besleme, sensör çıkışı ve bağımsız yük dönüşünü incele.','Gerçek ürün kalibrasyonu ve fiziksel bağlantı doğrulanmadı.']};
  l.topicReview={...l.topicReview,sourceCircuitPreserved:false,simulationAcceptance:false,visualAcceptance:false};
 }
}
// BERO-3/4: preserve the authored sensor and lamp graph; teach its actual scope.
for(const id of ['bero-3','bero-4']){
 const l=L.byId[id],p=l?.project,c=p?.components.find(x=>x.id==='s'),g=p?.components.find(x=>x.id==='g1');
 const type=id==='bero-3'?'proximity':'sensor-inductive-4wire-pnp';
 const pairs=[['g1','P','s','BN'],['s','BU','g1','M'],['s','BK','h','X1'],['h','X2','g1','M']];
 if(l?.kind!=='wiring'||p.components.length!==3||p.wires.length!==4||l.steps.length!==4||c?.typeId!==type||g?.dcVoltage!==24||!pairs.every(([a,ap,b,bp])=>p.wires.some(w=>w.from.c===a&&w.from.p===ap&&w.to.c===b&&w.to.p===bp)))throw Error('BERO kaynak tabanı değişti: '+id);
 c.tutorialProximityTarget=true;c.state=false;c.sensing={target:'metal',range:4,distance:8,offset:0,face:'right',auto:false,travelDirection:-1};
 const counting=id==='bero-3';
 const goal=counting?'Bir metal hedefin algılama geçişlerini gözleyerek elle saymak ve bu devrede otomatik sayaç bulunmadığını ayırt etmek.':'Metal hedefin belirlenen sanal algılama bölgesinde var/yok durumunu BK ve H1 ile gözlemlemek.';
 const story=counting?'Sanal 24 V kaynak BN/BU uçlarını besler. Metal hedef 4 mm eğitim eşiğine yaklaşınca BK çıkışı H1 lambasını yakar. Hedef uzaklaşıp yeniden yaklaşırsa yeni bir açık-kapalı geçişi görülür; her ayrı geçişi elle say. Bu devrede otomatik sayaç veya kayıtlı sayım bulunmaz. Aynı hedefin tek bir yaklaşmasında lamba yanık kaldıkça tekrar sayma.':'Bu sanal deneyde dört telli endüktif sensör, metal hedefin 4 mm eğitim bölgesine girip girmediğini BK ve H1 ile gösterir. Bu bir ikili konum/var-yok bilgisidir; sürekli analog konum ölçümü değildir. WH/NC ucu devrede boşta, yani bağlı değildir; ikinci bir yükün durumu gösterilmez.';
 const steps=['Tahmin et: Metal hedef 8 mm uzaktan 4 mm sınırına gelirse H1 nasıl değişir?', 'Kanıt: 24 V besleme açıkken 8 mm, 4 mm ve 2 mm konumlarında H1 durumunu karşılaştır. Plastik hedefi aynı yerde dene; BK kablosunu ayırıp geri bağla.', counting?'Neden-sonuç: Bir yaklaşmada H1 bir kez yanmaya geçer; yanık kaldığı her anda yeni parça sayılmaz. Yeni geçiş için hedef önce uzaklaşır.':'Neden-sonuç: H1 yalnız BK çıkışına bağlıdır; hedefin belirlenen bölgeye girişi var/yok bilgisi verir. WH bağlı olmadığı için ikinci gösterge oluşmaz.', counting?'Öz değerlendirme: Üç ayrı yaklaşmayı elle say. Devrede neden otomatik sayaç sonucu veya gerçek kalibrasyon iddia edilemez?':'Öz değerlendirme: Hedef yokken, plastik hedefte ve besleme kesikken H1 durumlarını karşılaştır. Neden gerçek analog mesafe ölçümü değildir?'];
 l.summary=goal;l.learningGoal=goal;l.explanation=story+' 4 mm ve 6 mm yanal sınır yalnız eğitim modelidir; fiziksel sensör mesafesi, gerçek parça sayımı ve cihaz kalibrasyonu değildir.';l.beginnerSteps=steps;
 l.quiz=counting?{question:'H1 bir yaklaşma boyunca yanık kalırsa kaç yeni geçiş sayarsın?',options:['Yalnız ilk kapalıdan açığa geçişi','Her gözlem anını ayrı parça','Besleme kapalıyken bir geçiş'],answer:0,why:'Yeni geçiş için çıkış önce kapanıp yeniden açılmalıdır; devrede otomatik sayaç yoktur.'}:{question:'Bu devrede hangi konum bilgisi gösterilir?',options:['Hedefin sanal bölgede var/yok durumu','Sürekli analog milimetre ölçümü','Bağlı olmayan WH çıkışına ait ikinci lamba'],answer:0,why:'BK ve H1 anahtarlama gösterir; WH bağlı değildir.'};
 l.meb={...l.meb,appLearningGoal:goal};l.measurementUpgrade={...l.measurementUpgrade,goal,task:story,question:l.quiz.question,options:l.quiz.options,simulationOnly:true,canonicalCircuitPreserved:true};
 l.practiceGuide={...l.practiceGuide,method:'guided-wiring',virtualOnly:true,canonicalGraphUnchanged:true,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:steps.slice(),observations:[counting?'H1 geçişlerini öğrenci elle sayar; otomatik sayaç yoktur.':'BK var/yok gösterir; WH boşta.','Fiziksel kalibrasyon yapılmadı.']};
 l.pedagogyReview={...l.pedagogyReview,proximityTargetAndNetGuide:'PROXIMITY-BERO-3-4-V1',sourceCircuitPreserved:true,physicalAcceptance:false,windowsVisualAcceptance:false,simulationAcceptance:false};
}
// Restore missing LDR guide contracts without changing authored circuits or quizzes.
for(const [id,mode,parts,wires,voltage] of [['sensor-analog-apps-outline-050','dark',13,19,24],['sensor-analog-apps-outline-051','dark',13,19,24],['sensor-analog-apps-outline-052','dim',5,7,12]]){
 const l=L.byId[id],p=l?.project;
 if(l?.kind!=='wiring'||p.components.length!==parts||p.wires.length!==wires||p.components.find(c=>c.id==='g1')?.dcVoltage!==voltage||!p.components.some(c=>c.id==='s1'&&c.typeId==='ldr-gl5528'))throw Error('LDR kaynak tabanı değişti: '+id);
 const dark=mode==='dark',story=dark?'24 V sanal devrede LDR/R1 algılama düğümü ve R2/R3 karşılaştırma referansı ayrıdır. Karanlıkta sensör düğümü azalır, karşılaştırıcı ve MOSFET yük yolunu etkiler.':'Bu deney 12 V DC sanal LDR/MOSFET yük kontrolüdür. Kitaptaki AC faz dimmeriyle aynı devre değildir; AC faz açısı ve şebeke yükü burada modellenmez.';
 const steps=['Tahmin et: Aydınlık ve karanlıkta LDR direnci ve H1 nasıl değişir?',dark?'Kanıt: Sanal 1 lux ve 1000 lux değerlerinde H1 durumunu karşılaştır; sensör ve referans düğümlerini ölçüm uçlarıyla ayrı incele.':'Kanıt: Sanal 1 lux ve 1000 lux değerlerinde H1 durumunu karşılaştır; LDR/R1 düğümü ile MOSFET yük kolunu ayrı izle.','Neden-sonuç: LDR direnci ışığa bağlı değişir; algılama, kontrol ve yük yolu farklı görevlerdir. Bu düğümleri kabloyla köprülemek geçerli ölçüm değildir.','Öz değerlendirme: Besleme veya yük kablosu koparsa gözlediğin sonuç neyi kanıtlar? Sanal modelin neden gerçek kalibrasyon ve güvenlik kabulü olmadığını açıkla.'];
 l.explanation+=' '+story+' Sanal devre gerçek LDR kalibrasyonu veya fiziksel kabul değildir.';l.beginnerSteps=[...(l.beginnerSteps||[]),...steps];
 l.practiceGuide={...l.practiceGuide,method:'guided-wiring',virtualOnly:true,canonicalGraphUnchanged:true,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:[...(l.practiceGuide?.steps||[]),...steps]};
 l.pedagogyReview={...l.pedagogyReview,ldrIndependentNetGuide:'LDR-'+mode.toUpperCase()+'-NET-V1'};
}
// BPW34: replace two unwired reference cards with the recovered reverse-bias experiment.
for(const id of ['electronic-component-basics-outline-028','electronic-component-basics-outline-113']){
 const l=L.byId[id],old=l?.project;
 if(l?.kind!=='quiz'||old?.referenceOnly!==true||old.wires.length||l.steps.length||old.components.map(c=>c.typeId).join(',')!=='bpw34-photodiode,photoeye')throw Error('BPW34 kaynak tabanı değişti: '+id);
 const p=clone(old);delete p.referenceOnly;p.colorRoles['#8b5a2b']='DC+';
 p.components=[C('g1','arduino-bench-supply',100,190,'G1','5 V sanal DC kaynak',{dcVoltage:5}),C('pd','bpw34-photodiode',490,160,'PD1','BPW34 PIN fotodiyot',{illuminationLux:100}),C('r1','resistor',570,405,'R1','10 kΩ okuma direnci',{resistance:10000}),C('v1','meter-voltmeter',930,405,'V1','R1 DC gerilimi')];
 p.wires=[W('g1','P','pd','K','G1/P → PD1/K','Katodu +5 V ile ters polarmala.','#8b5a2b','DC+'),W('pd','A','r1','1','PD1/A → R1/1','Fotoakım ölçüm direncine ulaşır.','#43a047','SIGNAL'),W('r1','2','g1','M','R1/2 → G1/M','Akımın 0 V dönüşünü kur.','#111827','0V'),W('r1','1','v1','1','R1/1 → V1/1','Direnç üst ucunu ölç.','#43a047','SIGNAL'),W('r1','2','v1','2','R1/2 → V1/2','Ortak 0 V ölçüm referansı.','#111827','0V')];
 const goal='Işık, ters polarma, fotoakım ve paralel voltmetre arasındaki ilişkiyi sanal devrede keşfetmek.';
 const story='Fotodiyot ışığı algılar; LED gibi ışık yayması beklenmez. Bu deneyde katot (K) +5 V, anot (A) 10 kΩ dirence bağlıdır. Işıkla oluşan ters yönlü akım K’den A’ya akar; R1 akımı gerilime çevirir. V1 R1’e paraleldir; 10 MΩ iç direnci küçük bir ölçüm farkı oluşturur. Eğitim modeli 70 µA × lux/1000 + 2 nA varsayar. 0, 100, 500 ve 1000 lux için yaklaşık 0,020 mV; 0,070 V; 0,350 V ve 0,699 V beklenir. Gerçek fotoakım ışığın spektrumuna, geometriye ve üretici koşullarına bağlıdır; kalibre edilmiş BPW34 ölçümü değildir. Açık kablo, ters bağlantı veya beslemesiz durumda bu ters polarma deneyi geçersizdir.';
 const steps=['Tahmin et: Aynı 10 kΩ dirençte ışık artarsa V1 gerilimi yükselir mi? Neden?', 'Kanıt: PD1 katodu +5 V, anodu R1’e bağlı iken 0, 100, 500 ve 1000 lux seç; V1 değerini ve fotoakımı not et. Sanal olarak PD1/A veya V1 bağlantısını ayır; geçersiz sonucu ölçüm kabul etme. Doğru uçları geri bağla.', 'Neden-sonuç: V1 paraleldir; U≈I×R. 500 lux ile 1000 lux değerlerini karşılaştır; voltmetrenin küçük yükü nedeniyle ideal değerden az fark olur.', 'Öz değerlendirme: Neden katot pozitif, anot daha düşük gerilimde? Işık yokken küçük akımın ve açık kabloda geçersiz ölçümün farkını anlat.'];
 setLesson(l,p,{kind:'wiring',summary:'BPW34 ters polarma ve fotoakımın direnç üzerindeki gerilime dönüşümü.',explanation:story,goal,beginnerSteps:steps,quiz:{question:'Ters polarmalı bu devrede ışık artarken V1’de ne beklenir?',options:['Fotoakım arttığı için direnç gerilimi yükselir.','Fotodiyot mutlaka ışık yayar.','V1 her zaman 5 V gösterir.'],answer:0,why:'Fotoakım R1 üzerinden gerilim oluşturur; besleme ve ölçüm bağlantıları doğru olmalıdır.'}});
 l.materials=materialRows(p).map((m,i)=>({...m,why:['Katoda pozitif 5 V ters polarma sağlar.','Işık enerjisini fotoakıma dönüştürür.','Fotoakımı gerilime çevirir.','R1 gerilimini paralel olarak ölçer.'][i]}));
 l.practiceGuide={...l.practiceGuide,method:'guided-wiring',heading:'Sanal devrede bağlantı ve gözlem rehberi',virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:steps.slice(),observations:['Işık ile gerilimi karşılaştır.','Ölçüm gerçek üretici kalibrasyonu değildir.']};
 l.topicReview={...l.topicReview,sourceCircuitPreserved:false,simulationAcceptance:false,visualAcceptance:false};l.meb={...l.meb,appLearningGoal:goal};
 l.pedagogyReview={...l.pedagogyReview,photodiodeConceptGuide:'BPW34-NATIVE-REVERSE-CURRENT-V1',titleTopologyStatus:'REVIEW_BPW34_NUMERIC_MEASUREMENT',titleTopologyIssue:null,nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false,independentPedagogicalAcceptance:false};
 l.safety='Yalnız 5 V sanal eğitim devresi; gerçek ürün ve fiziksel güvenlik kabulü yapılmamıştır.';
}
// Preserve the historical supplement locks: recover only truthful book comparisons
// for the already repaired LDR graphs, without claiming the original circuits match.
for(const [id,mode] of [['sensor-analog-apps-outline-050','divider'],['sensor-analog-apps-src-10','dark'],['sensor-analog-apps-outline-051','dark'],['sensor-analog-apps-src-11','dim'],['sensor-analog-apps-outline-052','dim']]){
 const l=L.byId[id],p=l?.project,d=mode==='dim';
 if(l?.kind!=='wiring'||p.components.length!==(d?5:13)||p.wires.length!==(d?7:19)||p.components.find(c=>c.id==='g1')?.dcVoltage!==(d?12:24)||!p.components.some(c=>c.id==='s1'&&c.typeId==='ldr-gl5528'))throw Error('LDR ek anlatım tabanı değişti: '+id);
 const divider='İdeal üst LDR ve alt 10 kΩ dirençte U=24×10k/(R_LDR+10k). LDR 100 kΩ olduğunda 2,18 V, 1 kΩ olduğunda 21,82 V, 10 kΩ olduğunda 12 V hesaplanır. Bunlar örnek direnç hesaplarıdır; lux kalibrasyonu ve kesin anahtarlama eşiği değildir.';
 const compare=mode==='divider'?divider:mode==='dark'?divider+' Kitaptaki 12 V BC237’li karanlık algılama örneğinde LDR alt koldadır: karanlıkta yüklenmemiş bölücü düğümünün gerilimi yükselir. Bizim 24 V üst-LDR karşılaştırıcı devremizde ise karanlıkta düğüm gerilimi düşer. Transistörün gerçek baz yükü nedeniyle kitaptaki düğümün ideal bölücü değeri gerçek baz gerilimi değildir. Bu iki devre aynı topoloji değildir.':'Kitaptaki AC faz kontrolünde ateşleme açısı sinüsün iletim süresini değiştirir. İdeal direnç yükü için 0°, 90°, 180° açılarındaki güç sırasıyla %100, %50, %0 olur. Bu yalnız kavram hesabıdır; ekrandaki 12 V DC MOSFET örneğinde faz açısı, sıfır geçişi ve AC dalga şekli yoktur. Elektrik gücü yüzdesi gerçek lümen ölçümü değildir.';
 const question=mode==='dark'?'Karşılaştır: Karanlıkta iki farklı LDR konumunda düğüm gerilimlerinin neden zıt yönde değiştiğini anlat.':mode==='dim'?'Karşılaştır: DC yük gücü ile AC faz açısı aynı şey mi? Ekranda hangi değeri gerçekten gözledin?':'Hesapla: LDR direnci 10 kΩ olduğunda ideal bölücüde ne beklenir? Bu sayı neden lux ölçümü değildir?';
 l.explanation+=' '+compare;const prior=l.beginnerSteps||[],n=id.includes('-outline-')?Math.max(0,prior.length-4):prior.length;l.beginnerSteps=[...prior.slice(0,n),question,...prior.slice(n)];
 l.practiceGuide={...l.practiceGuide,steps:[...(l.practiceGuide?.steps||[]),question]};
 l.ldrBookComparisonV1={sourceTopologyEquivalenceVerified:false,physicalAcceptance:false,windowsVisualAcceptance:false};
}

// Restore SC141 guidance after the authored source layers and retain the
// SC431 UT33D+ variant, including its original probe leads and acceptance gate.
for(const id of ['electronic-switching-src-18',...['057','059','061','076'].map(n=>'electronic-switching-outline-'+n)]){
 const l=L.byId[id],p=l?.project,withMeter=id.endsWith('059');
 const types=['arduino-bench-supply','push-no','resistor','arduino-tlp521-1','arduino-bench-supply','resistor'];
 const wires=['g1/P>sg/13','sg/14>rin/1','rin/2>u1/1','u1/2>g1/M','g2/P>rout/1','rout/2>u1/4','u1/3>g2/M'];
 if(withMeter){types.push('unit-ut33d-plus','test-probe-red','test-probe-black');wires.push('v1/V>v1-red/PLUG','v1/COM>v1-black/PLUG');}
 const edge=w=>w.from.c+'/'+w.from.p+'>'+w.to.c+'/'+w.to.p;
 if(l?.kind!=='wiring'||p.components.map(c=>c.typeId).join()!==types.join()||
    p.wires.map(edge).join()!==wires.join()||l.steps.length!==wires.length||
    p.components.find(c=>c.id==='rin')?.resistance!==1000||p.components.find(c=>c.id==='rout')?.resistance!==4700)
  throw Error('TLP521 kaynak tabanı değişti: '+id);
 const goal='SG düğmesinden çıkış gerilimine kadar sinyalin yolunu izle. Giriş akımı ile çıkış akımının ayrı 5 V kaynaklardan geldiğini göster.';
 const story='G1, SG ve 1 kΩ RIN üzerinden iç LED’i besler. U1/1 anot, U1/2 katottur. SG basılıyken sanal 1,2 V LED düşümüyle giriş akımı (5 − 1,2) / 1000 = 3,8 mA olur. LED ışığı karşı taraftaki fototransistörü sürer. G2, 4,7 kΩ ROUT üzerinden U1/4 kolektörünü besler. U1/3 emetör G2’nin dönüşüne bağlıdır. Modelde CTR (akım aktarım oranı) %50 iken ROUT çıkışı yaklaşık 1,02 mA ile sınırlar ve kolektör-emetör gerilimi 0,2 V’a iner. SG bırakıldığında ROUT kolektörü yaklaşık 5 V’a çeker. G1 ile G2’nin dönüşlerini ayrı tut.';
 const meter=withMeter?' V1 DCV kademesinde kırmızı probu U1/4’e, siyah probu U1/3’e yerleştir. Prob uçlarını ters tuttuğunda aynı gerilim eksi işaretle görünür. Prob, çıkış dönüşü veya G2 beslemesi açıldığında ölçüm geçersizdir.':' C–E değerini öğretici paneldeki sanal modelden oku.';
 const steps=[
  'Tahmin et: SG kapalıyken C–E gerilimi yaklaşık 5 V. SG’ye basınca LED akımı, kolektör akımı ve C–E gerilimi nasıl değişir?',
  'Kanıt: SG’yi açıp kapat. LED akımını ve C–E gerilimini iki durum için kaydet.'+meter,
  'Neden-sonuç: LED akımını G1, kolektör akımını G2 sağlar. G1 kapandığında çalışan G2 kolektörü 5 V’a çeker. G2 kapandığında G1’in LED’i yanabilir, fakat C–E ölçümü geçersizdir.',
  'Öz değerlendirme: LED akımı 3,8 mA iken kolektör akımı neden yaklaşık 1,02 mA? G2 yokken LED’in yanması çıkış ölçümü için yeterli mi?'
 ];
 l.summary=goal;l.learningGoal=goal;l.explanation=story+meter+' Bu deney sabit CTR ile sanal davranışı gösterir. Üretici CTR eğrisi, fiziksel yalıtım ve bileşen sağlamlığı için ayrı ölçüm gerekir.';
 l.beginnerSteps=steps;
 l.practiceGuide={...l.practiceGuide,steps:steps.slice(),observations:[
  'SG bırakılmış: LED 0 mA, C–E yaklaşık 5 V. SG basılı: LED yaklaşık 3,8 mA, C–E yaklaşık 0,2 V.',
  'Sanal modelde G1 ve G2 beslemelerini ayrı keserek LED akımı ile çıkış gerilimini karşılaştır.'
 ]};
 if(id.endsWith('061'))l.pedagogyReview={...l.pedagogyReview,optoIndependentNetGuide:'TLP521-7-NET-V1'};
}
for(const id of ['opamp-apps-src-07','sensor-analog-apps-outline-054']){
 const lesson=L.byId[id];
 lesson.explanation='B1 ve R1, 24 V kaynağa seri bağlanarak bir gerilim bölücü oluşturur. Işık arttıkça B1 direnci azalır ve U1/3 (IN+) gerilimi yükselir. Eşit R2 ve R3 dirençleri U1/2 (IN−) için yaklaşık 12 V referans oluşturur. IN+ referansı geçince U1/1 çıkışı yükselir. İkinci kanalın U1/5 girişi 0 V’a, U1/6 girişi U1/7 çıkışına bağlıdır. Böylece kullanılmayan kanalın girişi açıkta kalmaz. Çıkışları ve prob okumalarını sanal devrede karşılaştır.';
 const steps=[
  'Tahmin et. 1 lux yerine 1000 lux seçildiğinde IN+ ve çıkış nasıl değişir? IN− ne olur?',
  'Kanıt topla. İki aydınlık düzeyinde IN+, IN− ve OUT değerlerini kaydet. V1’i DCV’ye al. Kırmızı probla U1/1’e, siyah probla G1/M’ye dokun ve OUT ile karşılaştır.',
  'Neden-sonuç kur. Işık artınca B1 direnci azalır. IN+ referansı geçtiğinde çıkış yükselir. U1B’nin yaklaşık 0 V çıkışını gözle ve 5, 6, 7 numaralı uçların görevlerini göster.',
  'Öz değerlendirme yap. Probların yerini değiştirince işaret neden ters döner? Bir prob çıkarsa ölçümü nasıl kontrol edersin?'
 ];
 lesson.beginnerSteps=steps;
 lesson.practiceGuide={...lesson.practiceGuide,steps:steps.slice()};
}
for(const id of ['opamp-apps-src-08','sensor-analog-apps-outline-055']){
 const lesson=L.byId[id],biased=id.endsWith('055');
 const reference=biased?'RB 100 kΩ direnci referansı yaklaşık 12,57 V’a yükseltir.':'R2 ve R3 eşit olduğu için referans yaklaşık 12 V’tur.';
 const experiment=biased?'Yalnız R2/2 → U1/2 kablosunu ayır. RB, IN− gerilimini beslemeye doğru çeker ve bu deneyde çıkış düşer.':'Devrede RB bulunmadığı için referans kablosu açıldığında eşik karşılaştırması geçersizdir.';
 const sourceNote=biased?' Bu sonuç yalnız belirtilen kablonun açık olduğu sanal deney için geçerlidir.':' Kitap örneğinde NTC alt kolda ve eviren giriştedir, referans 3 V’tur. Buradaki sanal devrede NTC üst kolda ve IN+ girişindedir.';
 lesson.explanation='B1 NTC ve R1, 24 V beslemede seri bir gerilim bölücü oluşturur. NTC ısındıkça direnci azalır ve U1/3 (IN+) gerilimi yükselir. Karşılaştırıcı bu gerilimi U1/2 (IN−) ile karşılaştırır. '+reference+' IN+ referansı geçince U1/1 çıkışı yükselir. U1B’nin pin 5 girişi 0 V’a, pin 6 girişi pin 7 çıkışına bağlıdır. '+experiment+sourceNote;
 const steps=[
  'Tahmin et. 15 °C’den 35 °C’ye çıkınca NTC direnci, IN+ ve OUT nasıl değişir?',
  'Kanıt topla. 15 → 35 → 15 °C seç ve üç okumayı kaydet. V1 DCV kademesindeyken kırmızı probu U1/1’e, siyah probu G1/M’ye temas ettir.',
  'Neden-sonuç kur. IN+ ile IN− değerlerini karşılaştır ve çıkışın ne zaman yükseldiğini açıkla. U1B çıkışını gözle. '+experiment,
  'Öz değerlendirme yap. Probların yerini değiştirince işaret neden ters döner? '+(biased?'RB’nin etkisi diğer kablo kopuklukları için de kanıt sayılır mı?':'Bir probun teması kesilirse voltmetre sonucunu nasıl yorumlarsın?')
 ];
 lesson.beginnerSteps=steps;
 lesson.practiceGuide={...lesson.practiceGuide,steps:steps.slice()};
}
for(const id of ['sensor-analog-apps-src-01','sensor-analog-apps-outline-031','sensor-analog-apps-outline-085']){
 const lesson=L.byId[id];
 lesson.explanation='B1 NTC ısındıkça direnci azalır ve R1 ile oluşturduğu bölücü U1/3 gerilimini yükseltir. Bu gerilim yaklaşık 12 V olan U1/2 referansını geçince U1/1 çıkışı yükselir. RG ve RP, Q1’in kapısındaki gerilimi belirler. Q1 iletimdeyken lamba akımı G1/P → H1 → Q1/D → Q1/S → G1/M yolunu izler. Akımın akması için yük yolunun kapanması gerekir. Gösterilen değerler sanal devreye aittir.';
 const steps=[
  'Tahmin et. 15 °C’den 35 °C’ye çıkınca NTC direnci, IN+ ve lamba akımı nasıl değişir?',
  'Kanıt topla. 15 → 35 → 15 °C seç. Her adımda IN+, IN−, Q1 kapı gerilimi ve H1 akımını kaydet. DCV ölçümünde kırmızı probu U1/1’e, siyah probu G1/M’ye temas ettir.',
  'Neden-sonuç kur. Q1’in kapı gerilimi yüksekken sanal H1 dönüş kablosunu ayır. Lamba akımının neden sıfıra düştüğünü akım yolunu izleyerek açıkla.',
  'Öz değerlendirme yap. Kapı gerilimi yüksekken lamba sönükse hangi bağlantıyı ölçersin? Probları ters takarsan gerilimin işareti nasıl değişir?'
 ];
 lesson.beginnerSteps=steps;
 lesson.quiz={
  question:'Q1’in kapı gerilimi yüksek, ama H1 dönüş kablosu açık. Lamba neden sönük?',
  options:['Yük devresi açık olduğu için H1’den akım geçmez.','NTC her sıcaklıkta aynı dirençtedir.','LM358’in referans gerilimi lamba akımıdır.'],
  answer:0,
  why:'Kapı gerilimi Q1’i kumanda eder. Lamba akımı kapalı yük yoluna ihtiyaç duyar.'
 };
 lesson.practiceGuide={...lesson.practiceGuide,steps:steps.slice()};
}
{
 const lesson=L.byId['sensor-analog-apps-src-02'];
 const steps=[
  'Tahmin et. 35 °C’den 65 °C’ye çıkınca PTC direnci ve IN− ucuna bağlı sensör gerilimi nasıl değişir?',
  'Kanıt topla. 35 → 65 → 35 °C seç. IN+ referansını, IN− sensör gerilimini ve H1 akımını yaz. DCV için kırmızı probu U1/1, siyah probu G1/M ucuna değdir.',
  'Neden-sonuç kur. PTC direnci arttığında IN− gerilimi düşer. IN− yaklaşık 12 V referansın altına inince Q1’in kapı gerilimi yükselir. Yük dönüşünü sanal olarak ayır ve H1 akımını tekrar oku.',
  'Öz değerlendirme yap. Q1 kapı gerilimi yüksek ve H1 akımı sıfırsa hangi yolu incelersin? Probların yerini değiştirirsen gerilimin işareti ne olur?'
 ];
 lesson.beginnerSteps=steps;
 lesson.practiceGuide={...lesson.practiceGuide,steps:steps.slice()};
}
{
 const lesson=L.byId['sensor-analog-apps-outline-032'];
 const steps=[
  'Tahmin et. 35 °C’den 65 °C’ye geçince PTC direnci ve A kanalının IN− (pin 2) gerilimi nasıl değişir? B kanalının çıkışı ne olur?',
  'Kanıt topla. 35 → 65 → 35 °C seç. A kanalında 2/3/1, B kanalında 5/6/7 numaralı uçların gerilimlerini karşılaştır. V1 DCV için kırmızı probu U1/7’ye, siyah probu G1/M’ye temas ettir.',
  'Neden-sonuç kur. PTC ısındığında direnci artar ve A IN− gerilimi düşer. A çıkışı ile PTC üst hat gerilimi, R4/R5/R6 üzerinden B IN+ girişini birlikte etkiler. 65 °C seç, kopuk üst hat deneyi düğmesine bas ve sanal kopyadaki A/B çıkışlarını karşılaştır.',
  'Öz değerlendirme yap. 65 °C’de A çıkışı yüksekken kopuk üst hat deneyinde B çıkışı neden yaklaşık 0,02 V? Ters prob işareti ne olur? OL görüldüğünde önce neyi kontrol edersin? Bu deney, diğer bütün kopuklukların güvenli olduğu anlamına gelir mi?'
 ];
 // Keep the authored wiring practice; replace the inaccessible cable-removal instruction.
 lesson.beginnerSteps=lesson.beginnerSteps.map((step,i)=>i===4?'65 °C’de kopuk üst hat deneyi düğmesini kullan: yalnız G1/P → S1/1 kablosunu sanal kopyada açar; V1’in ölçtüğü B çıkışının neden LOW olduğunu karşılaştır.':step).concat(steps);
 lesson.explanation+=' V1’in kırmızı probu U1/7, siyah probu G1/M (0 V) üzerindedir. Problar ters çevrilirse ölçümün işareti değişir. OL, bu deneyde bağlantı, besleme veya ölçüm kademesinin kontrol edilmesi gerektiğini belirtir. R6 dönüşü koparsa soğukta bile B çıkışı yüksek olabilir; yalnız belirli üst besleme kopukluğunun sonucu öğretilir.';
 lesson.quiz={question:'65 °C’de PTC üst +24 V kablosu koparılan sanal kopyada A çıkışı yüksek. B çıkışı ne olur?',
  options:['B çıkışı yaklaşık 0,02 V olur; B girişinde üst hat bilgisi eksilmiştir.','A çıkışı yüksek olduğu için B her durumda yüksek kalır.','B çıkışı doğrudan PTC direncinin ohm değeridir.'],
  answer:0,why:'R4/R5/R6 ağı A çıkışı ve PTC üst beslemesini birlikte izler. Üst hat açılınca B IN+ 12 V referansın altında kalır. Bu yalnız belirtilen sanal arıza için geçerlidir.'};
 lesson.practiceGuide={...lesson.practiceGuide,heading:'İki kanalı karşılaştır: sanal PTC deneyi',steps:steps.slice(),observations:[
  '35 °C: B çıkışı yaklaşık 0,02 V; 65 °C: yaklaşık 21,45 V; tekrar 35 °C: yaklaşık 0,02 V.',
  '65 °C’de yalnız üst besleme hattı açılan sanal kopyada A yüksekken B düşer. Özgün devreyi değiştirme.',
  'Diğer arızalar, gerçek bileşen toleransı ve fiziksel güvenlik bu deneyle doğrulanmaz.'
 ]};
}
// Publish separately authored thermal exercises after duplicate processing.
for(const [suffix,kind] of [['033','tc'],['034','rtd']]){
 const id='sensor-analog-apps-outline-'+suffix,l=L._thermalRepairSeeds?.[id];
 if(!l||L.byId[id])throw Error('Thermal source identity changed '+id);
 const C=(id,typeId,ref,label,x,y,extra={})=>({id,typeId,ref,label,x,y,rotation:0,state:false,address:'',note:'',...extra});
 const p=JSON.parse(JSON.stringify(l.project));
 let parts,lines,steps;
 if(kind==='tc'){
  parts=[C('tc','thermocouple','TC1','K tipi termokupl',400,210,{temperature:25,coldJunction:25,thermocoupleType:'K'}),
    C('vm','meter-voltmeter','V1','Termokupl mV',825,310)];
  lines=[['tc','+','vm','1'],['tc','−','vm','2']];
  steps=['Tahmin et: soğuk uç 25 °C iken sıcak uç 0 °C olursa gerilimin işareti ne olur?',
   'Kanıt topla: sanal sıcak ucu 0, 25, 50 ve 100 °C yap. Gerilimi mV olarak kaydet.',
   'Neden-sonuç kur: sıcak ve referans uç sıcaklıkları eşitse gerilim sıfıra yakındır. Probları ters çevirince işaret değişir.',
   'Öz değerlendirme: 0 mV okurken uçlar bağlı mı? Kopuk bağlantıda geçerli bir sıfır ölçümü beklenir mi?'];
 }else{
  parts=[C('g','supply-dc-plus','G1','Sanal 24 V',85,340),C('am','meter-ammeter','A1','Seri akım',315,195),
   C('sensor','sensor-pt100-2wire','PT100','İki telli PT100',660,195,{temperature:25}),
   C('r1','resistor','R1','1 kΩ',1020,195,{resistance:1000}),C('vm','meter-voltmeter','V1','PT100 gerilimi',730,500)];
  lines=[['g','P','am','1'],['am','2','sensor','A'],['sensor','B1','r1','1'],['r1','2','g','M'],
   ['vm','1','sensor','A'],['vm','2','sensor','B1']];
  steps=['Tahmin et: PT100 0 °C’den 50 °C’ye çıkınca direnç ve seri akım nasıl değişir?',
   'Kanıt topla: 0, 25 ve 50 °C seç. A1 akımını ve PT100 üzerindeki V1 gerilimini kaydet.',
   'Neden-sonuç kur: PT100 direnci artınca seri akım biraz azalır, sensörün gerilim düşümü artar. A1 seri, V1 paraleldir.',
   'Öz değerlendirme: sanal seri yolu açınca akım ne olur? Voltmetreyi seri bağlamak neden doğru ölçümü vermez?'];
 }
 p.components=parts;p.junctions=[];delete p.referenceOnly;
 p.tutorialLesson={...p.tutorialLesson,id,phase:'demo',step:0};
 p.wires=lines.map(([a,b,c,d],i)=>({id:'thermal-'+suffix+'-'+i,from:{c:a,p:b},to:{c,p:d},
  color:'#43857f',role:'SIGNAL',size:'1.5',points:[],tutorialHint:a+'/'+b+' → '+c+'/'+d,
  tutorialWhy:kind==='tc'?'Termokupl gerilim üretir.':'Akım ölçer seri, voltmetre sensöre paraleldir.'}));
 l.project=p;l.kind='wiring';l.steps=p.wires.map(w=>({from:{...w.from},to:{...w.to},hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
 l.materials=parts.map(c=>({id:c.id,typeId:c.typeId,label:c.label,why:c.label}));
 l.beginnerSteps=steps;l.learningGoal=steps[0];
 l.summary=kind==='tc'?'K tipi termokuplun sıcaklık farkına bağlı milivolt gerilimini ölç.':'İki telli PT100 direncinin sıcaklıkla değişimini seri akım ve paralel gerilim ölçümüyle incele.';
 l.explanation=steps.join(' ')+' Bu sanal deney fiziksel kalibrasyon içermez.';
 l.quiz=kind==='tc'?{question:'İki uç aynı sıcaklıktaysa ideal termokupl gerilimi nedir?',options:['0 mV','24 V','100 V'],answer:0,why:'Sıcaklık farkı sıfırdır.'}:
  {question:'PT100 ısındığında direnci nasıl değişir?',options:['Artar','Azalır','Sıfır olur'],answer:0,why:'Platin pozitif sıcaklık katsayısına sahiptir.'};
 l.practiceGuide={heading:l.title,method:'virtual-circuit-check',virtualOnly:true,physicalTestAccepted:false,pedagogicalAcceptance:false,steps:steps.slice()};
 l.pedagogyReview={...l.pedagogyReview,nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
 const anchor=L.lessons.findIndex(x=>x.id==='sensor-analog-apps-outline-032');
 L.lessons.splice(anchor<0?L.lessons.length:anchor+Number(suffix)-31,0,l);L.byId[id]=l;
}
delete L._thermalRepairSeeds;
// Explain the two distinct current paths without modifying the Hall circuits.
for(const suffix of ['035','037']){
 const l=L.byId['sensor-analog-apps-outline-'+suffix];
 if(!l||l.project?.components?.find(c=>c.id==='s1')?.typeId!=='sensor-hall')throw Error('Hall lesson baseline changed '+suffix);
 const steps=[
  'Tahmin et: mıknatıs uzaktayken K1 ve H1 nasıl davranır? Yaklaştırınca ne değişir?',
  'Kanıt topla: mıknatısı algılama sınırının dışına ve içine taşı. BN/BU beslemesini, BK sinyalini, K1 bobinini ve H1 göstergesini karşılaştır.',
  'Neden-sonuç kur: PNP çıkış BK üzerinden K1/A1 yolunu besler. K1/A2, 0 V dönüşüdür. K1 çekince 13–14 kapanır ve ayrı H1 yük yolu tamamlanır.',
  'Öz değerlendirme: BK hattı koparsa hangi bilgi kaybolur? K1 çekili olduğu halde H1 sönükse 13–14 ve yük dönüşünü nasıl kontrol edersin?'
 ];
 l.beginnerSteps=steps;
 l.practiceGuide={...l.practiceGuide,heading:'Hall sensöründe besleme, sinyal ve yük',steps:steps.slice()};
}
// Later Hall cards share the same virtual PNP graph, but each source topic
// needs its own question and explanation. Keep the authored circuit intact.
for(const [suffix,question,options,why,clarify] of [
 ['039','Bu PNP deneyinde mıknatıs uzaklaşınca K1 bırakıyor. US1881 gibi kilitlemeli bir Hall anahtarı da mutlaka bırakır mı?',
  ['Hayır. Kilitlemeli model önceki durumu koruyabilir; bu deney yakınlıkla çalışır.','Evet. Tüm Hall sensörleri aynı çıkışı verir.','Hayır. K1 bobini mıknatısın enerjisini üretir.'],
  'Bu sanal PNP yakınlık modeli hedef uzaklaşınca kapanır. US1881 örneğinde kutba bağlı durum hafızası ve aktif düşük çıkış ayrıdır.',
  'Kitaptaki US1881 kilitlemeli aktif düşük çıkış ile bu PNP yakınlık modeli farklıdır.'],
 ['083','Mıknatıs yakın ve K1 çekili, fakat H1 sönük. Önce hangi yolu incelersin?',
  ['K1/13–14, H1 ve 0 V yük dönüşünü.','Mıknatısın kesinlikle uzak olduğunu.','BK ile +24 V arasına köprü koymayı.'],
  'K1 bobin yolu çalışsa da ayrı lamba yolu açık olabilir. 13–14 ve yük dönüşü ayrı kontrol edilir.',
  'K1 bobini ile 13–14 kontağının yük yolu ayrı izlenir.'],
 ['112','Bu sanal Hall deneyinin çalışması neyi kanıtlar?',
  ['Hedefin modellenen PNP çıkışı ve K1/H1 yoluna etkisini.','Gerçek Hall sensörünün üretici kalibrasyonunu.','Sensörün fiziksel olarak üretildiğini ve güvenlik onayını.'],
  'Sanal devre davranışı incelenir. Gerçek sensör yapımı, alan ölçümü ve üretici kalibrasyonu ayrıca doğrulanmalıdır.',
  'Bu çalışma Hall sensörü yapımının fiziksel kabulünü sağlamaz.'],
 ['129','Mıknatıs yakınken yalnız BK–A1 kablosu ayrılırsa hangi sonuç beklenir?',
  ['Algılama sürebilir, K1 bırakır ve H1 söner.','Sensör kendi beslemesini üretir ve H1 yanar.','K1 kesin çekili kalır, çünkü BN beslemesi vardır.'],
  'BN ve BU sensörü besler. BK yolu açıkken bobin akımı tamamlanmaz; K1 kontağı ve H1 yükü ayrı aşamalardır.',
  'Manyetik hedefin algılanması, BK sinyali ve yükün çalışması ayrı gözlemlerdir.']
]){
 const l=L.byId['sensor-analog-apps-outline-'+suffix];
 if(!l||l.project?.components?.find(c=>c.id==='s1')?.typeId!=='sensor-hall')throw Error('Hall soru tabanı değişti '+suffix);
 l.quiz={question,options,answer:0,why};
 l.explanation=l.explanation.replace('Buton ve yardımcı kontaklar kumanda yolunu açıp kapatır; bobin enerjilenince ilişkili kontak davranışı değişir.','K1 bobini çekince 13–14 NO kontağı ayrı H1 yük yolunu tamamlar.')+' '+clarify;
}
// NTC comparator: distinguish the sensing divider, reference bias and probe evidence.
{
 const l=L.byId['sensor-analog-apps-outline-055'],p=l?.project;
 if(l?.kind!=='wiring'||p?.components.find(c=>c.id==='s1')?.typeId!=='sensor-ntc'||
    p.components.find(c=>c.id==='rb')?.resistance!==100000||
    !p.wires.some(w=>w.from.c==='r2'&&w.from.p==='2'&&w.to.c==='u1'&&w.to.p==='2'))
  throw Error('NTC karşılaştırıcı kaynak tabanı değişti');
 const steps=[
  'Tahmin et: 15 °C’den 35 °C’ye çıkınca NTC direnci azalır. Üst kol NTC ise U1/3 gerilimi ve U1/1 çıkışı nasıl değişir?',
  'Kanıt topla: Sıcaklık düğmeleriyle 15 → 25 → 35 → 15 °C seç. V1 DCV kırmızı probu U1/1, siyah probu G1/M üzerinde tut. U1/3 ve U1/2 gerilimlerini aynı 0 V’a göre ayrı ölç.',
  'Neden-sonuç kur: NTC üst kolun direnci azalınca U1/3 yükselir. U1/3, U1/2’yi geçince çıkış yükselir. Sanal deneyde yalnız R2/2 → U1/2 telini ayır. RB hâlâ bağlıysa IN− yukarı çekilir; çıkışı yeniden ölç ve teli geri bağla.',
  'Öz değerlendirme: Probları ters çevirince işaret neden değişir? RB de kopuksa aynı düşük çıkış sonucunu garanti edebilir misin? Bu sanal deneyi gerçek sensör kalibrasyonundan ayır.'
 ];
 l.beginnerSteps=steps;
 l.practiceGuide={...l.practiceGuide,steps:steps.slice(),physicalTestAccepted:false};
 l.quiz={question:'Yalnız R2/2 → U1/2 teli açık ve RB bağlıyken 35 °C’de çıkış neden düşer?',
  options:['RB, IN− gerilimini yükseltir ve IN+ bunun altında kalır.','NTC kendi başına 24 V üretir.','Her kopuk tel çıkışı mutlaka düşürür.'],
  answer:0,why:'Bu sonuç yalnız belirtilen bağlantı ve sanal model için geçerlidir. Diğer kopukluklarda girişler farklı davranabilir.'};
 l.pedagogyReview={...l.pedagogyReview,ntcReferenceInquiry:'NTC-REFERENCE-OPEN-V1',physicalAcceptance:false,windowsVisualAcceptance:false};
}
// The digital-logic cards contain a priority IC. The industrial card contains a shaft sensor.
for(const suffix of ['056','057']){
 const l=L.byId['sensor-analog-apps-outline-'+suffix],p=l?.project;
 if(l?.kind!=='quiz'||p?.wires.length!==0||p.components.length!==1||p.components[0].typeId!=='sn74hc148n')throw Error('Encoder kaynak tabanı değişti '+suffix);
 const practice=suffix==='057';
 const story='SN74HC148N sekiz girişten üç bitlik kod üreten öncelikli kodlayıcıdır. I0–I7 ve EI girişleri aktif düşük, yani 0 etkin durumdur. EI (pin 5) 0 iken birden çok giriş etkinse I7 en yüksek önceliklidir. A2/A1/A0 (pin 6/7/9) kod çıkışları terslenmiştir. Örneğin yalnız I2=0 ise A2 A1 A0=101; I2 ve I5 birlikte 0 ise I5 seçilir ve çıkış 010 olur. GS (pin 14) etkin bir giriş seçildiğinde 0, EO (pin 15) 1 olur. Yalnız I0 etkin iken ve hiçbir giriş etkin değilken kod 111 olsa da GS/EO farklıdır. EI=1 iken çıkışların hepsi 1 olur. VCC (16) ve GND (8) besleme uçlarıdır. Örnek ideal 5 V mantıktır; gerçek HC girişleri boşta bırakılmaz. Bu kart kablosuz referanstır ve tabloda verilen sonuçlar hesap örneğidir.';
 const steps=[
  practice?'Tahmin et: EI=0, I2 ve I5=0 iken hangi giriş seçilir? Üç kod bitini tahmin et.':'Tahmin et: 8 farklı girişi göstermek için kaç ikilik bit gerekir? I2 etkin olduğunda terslenmiş kod ne olur?',
  'Kanıt topla: Malzeme üzerindeki EI, I0–I7, A2/A1/A0, GS ve EO pinlerini bul. Örnek tabloda I2 → 101, I5 → 010, I7 → 000 sonuçlarını karşılaştır. Bunlar hesap örneği; bu kartta gerilim ölçülmüyor.',
  'Neden-sonuç kur: Aynı anda I2 ve I5 etkin olduğunda I5 seçilir; çıkış bitsel olarak terslenir. EI pasif olduğunda GS/EO ve kod bitlerinin durumunu kıyasla.',
  'Öz değerlendirme: I0 seçimi ve hiçbir giriş seçilmemesi neden aynı kodu verebilir? GS ile EO neyi ayırt eder? Gerçek kablolu devreyi burada doğruladığını söyleyebilir misin?'
 ];
 l.summary=practice?'SN74HC148N için iki etkin girişin önceliğini ve terslenmiş çıkış kodunu tablo üzerinden çöz.':'Sekiz girişli öncelikli mantık kodlayıcının 3 bitlik çıkışını ve aktif düşük girişleri tanı.';
 l.explanation=story;l.learningGoal='Giriş önceliği, terslenmiş 3 bitlik kod ve GS/EO durumlarını örneklerden açıklamak.';
 const c=p.components[0];l.materials=[{componentId:c.id,typeId:c.typeId,label:'SN74HC148N · 8→3 öncelikli kodlayıcı',why:'Sekiz aktif düşük girişin en yüksek önceliklisini üç bitlik terslenmiş kodla gösterir.'}];
 l.beginnerSteps=steps;l.practiceGuide={...l.practiceGuide,method:'reference-only',steps:steps.slice(),observations:['EI=0 ve I2 etkin: 101. I2 ve I5 etkin: 010.','GS ve EO, I0 seçimi ile hiçbir giriş seçilmemesini ayırt eder.','Bağlı devre veya gerçek ölçüm yoktur.'],physicalTestAccepted:false};
 l.quiz=practice?{question:'EI=0, I2 ve I5 etkin, diğer girişler 1. A2 A1 A0 hangi kodu verir?',options:['010 (I5 seçilir)','101 (I2 seçilir)','111'],answer:0,why:'I5 daha yüksek önceliklidir. 5 sayısının 101 ikilik kodu çıkışta terslenerek 010 olur.'}:{question:'Sekiz girişli bu kodlayıcıda kaç kod biti vardır?',options:['3','8','2'],answer:0,why:'Üç bit ile 2³=8 farklı giriş kodlanabilir. SN74HC148N çıkışları aktif düşüktür.'};
 l.pedagogyReview={...l.pedagogyReview,encoderConceptGuide:'PRIORITY-148-REFERENCE-V1',sourceCircuitPreserved:true,physicalAcceptance:false,windowsVisualAcceptance:false};
}
{
 const l=L.byId['sensor-analog-apps-outline-068'],p=l?.project;
 if(l?.kind!=='quiz'||p?.wires.length!==0||p.components.length!==1||p.components[0].typeId!=='encoder-incremental')throw Error('Rotary encoder kaynak tabanı değişti');
 const steps=[
  'Tahmin et: 100 PPR seçili bir enkoderin mili iki tur dönerse A kanalında kaç darbe çevrimi oluşur?',
  'Kanıt topla: Katalogdaki A, B, Z çıkışlarını ve +V/0 V uçlarını bul. 100 PPR × 2 tur = 200 çevrim hesabını yap. Bu kartta bağlı ölçüm cihazı yoktur.',
  'Neden-sonuç kur: A ve B arasındaki 90° faz farkı dönüş yönünü gösterir. Dört kenar sayan alıcı bir turda 400 sayım elde edebilir. Z indeks çıkışı bir tur referansını verir.',
  'Öz değerlendirme: A hattı koparsa yön bilgisi güvenilir kalır mı? NPN açık kollektörün geçerli HIGH seviyesi için neden uygun çekme devresi gerekir?'
 ];
 l.summary='Artımlı mil enkoderinde darbe sayısı, A/B faz farkı ve Z indeks işaretini tanı.';
 l.explanation='Mil döndüğünde A ve B çıkışları 90° faz farkıyla darbe üretir; sıralama ters dönünce yön bilgisi tersine döner. Z bir turda indeks işareti verir. Kütüphanedeki bu 38 mm sanal model 5–24 V DC besleme ve NPN açık kollektör çıkışlıdır. Çıkış etkin olduğunda 0 V yönüne akım çeker; HIGH için uygun bir çekme direnci veya uyumlu alıcı devresi gerekir. 100 PPR ayarı bir turda A kanalında 100 çevrim demektir; dört kenar sayan alıcı 400 sayım yapar. Mutlak enkoder doğrudan konum kodu verir; artımlı modelde konum sayımdan ve referanstan çıkarılır. Bu bağlantısız kartta besleme, mil hareketi, osiloskop veya gerçek cihaz kalibrasyonu ölçülmez.';
 l.learningGoal='Darbe çevrimi, dört kenarlı sayım, dönüş yönü ve indeks işaretini ayırt etmek.';
 l.materials=[{...l.materials[0],why:'Dönüşü A/B darbelerine, tur referansını Z indeksine dönüştüren açık kollektörlü model.'}];
 l.beginnerSteps=steps;l.practiceGuide={...l.practiceGuide,steps:steps.slice(),observations:['100 PPR × 2 tur = 200 A çevrimi.','A/B faz sırası yönü gösterir; Z tur referansıdır.','Bağlı devre ve gerçek ölçüm yoktur.'],physicalTestAccepted:false};
 l.quiz={question:'Artımlı enkoderin dönüş yönünü hangi bilgiyle çıkarabiliriz?',options:['A ve B kanallarının faz sırasıyla','Sadece besleme voltajıyla','Z işaretinin gövde rengiyle'],answer:0,why:'A/B 90° faz farkının hangi kanalda önce oluştuğu dönüş yönüne bağlıdır.'};
 l.pedagogyReview={...l.pedagogyReview,encoderConceptGuide:'ROTARY-ABZ-REFERENCE-V1',sourceCircuitPreserved:true,physicalAcceptance:false,windowsVisualAcceptance:false};
}
// Match these inquiry steps to the existing digital input and output graphs.
for(const suffix of ['053','059']){
 const l=L.byId['sensor-analog-apps-outline-'+suffix],p=l?.project,sound=suffix==='053';
 if(l?.kind!=='wiring'||p?.wires.length!==(sound?8:6)||!p.components.some(c=>c.typeId===(sound?'arduino-sound-sensor':'arduino-pir')))throw Error('Digital sensor lesson graph changed '+suffix);
 const steps=sound?[
  'Tahmin et: Sanal ses değeri 120’den 800’e çıkarsa DO, D2 ve buzzerın durumu nasıl değişir?',
  'Kanıt topla: 5 V ve GND hatlarını sensörde, UNO’da ve buzzerda izle. Sanal ses değerini 120 → 800 → 120 yap; buzzerın OFF → ON → OFF durumunu kaydet.',
  'Neden-sonuç kur: DO sinyali D2’de okunur; program D9 üzerinden buzzerın SIG girişini sürer. Düzenlenebilir sanal kopyada buzzer VCC veya GND hattını ayır; sinyal gelse de ses beklenmez.',
  'Öz değerlendirme: D2 hattı açıkken buzzer neden susar? Ses modeli gerçek desibel ölçümü veya alkış tanıma yapıyor mu? Doğru bağlantıyı geri kur.'
 ]:[
  'Tahmin et: Sanal PIR algılaması pasiften aktife geçerse Arduino D2, D9 ve LED nasıl değişir?',
  'Kanıt topla: PIR VCC ve GND uçlarını UNO 5V/GND ile eşleştir. Hareket durumunu yok → var → yok olarak değiştir. LED durumunu kaydet.',
  'Neden-sonuç kur: PIR OUT → D2 girişinden hareket bilgisi gelir; D9 çıkışı 220 Ω seri direnç üzerinden LED anodunu sürer. LED katodu GND dönüşüdür. Düzenlenebilir sanal kopyada LED/K dönüşünü ayır ve sonucu karşılaştır.',
  'Öz değerlendirme: PIR besleme veya OUT hattı koparsa LED’in yanmaması hangi bilgiyi gösterir? Bu sanal deney gerçek PIR menzili ve gecikmesini doğrular mı? Bağlantıları geri kur.'
 ];
 l.explanation=sound?'5 V sanal masa kaynağı KY-037/038 ses sensörünü, UNO’yu ve buzzerı besler. Sensörün DO çıkışı ayarlanan sanal eşik aşıldığında HIGH olur. UNO D2 girişini okur, D9 ile buzzer SIG ucunu sürer. 120 ve 800 değerleri birimsiz sanal uyaranlardır. Buzzerın ayrı VCC ve GND yolu tamamlanmalıdır. Mikrofon dalgası, dB kalibrasyonu ve alkış ayrıştırma bu deneyde modellenmez.':'Sanal Arduino UNO 5V/GND uçları PIR sensörünü besler. Sanal hareket algılandığında OUT üzerinden D2 HIGH olur. Program D9 çıkışını etkinleştirir. LED akım yolu D9 → 220 Ω direnç → LED A/K → GND şeklindedir. PIR besleme veya OUT yolu açıkken algılama bilgisi ulaşmaz; LED dönüşü açıksa D9 komutu olsa bile LED yanmaz. Bu sanal dijital deney gerçek PIR kalibrasyonu, ısınma, menzil veya gecikme testi değildir.';
 l.learningGoal=sound?'Ses eşiği, dijital giriş, program komutu ve buzzer beslemesini ayrı gözlemlerle açıklamak.':'PIR beslemesi, D2 hareket bilgisi, D9 komutu ve LED akım yolunu ayırt etmek.';
 l.beginnerSteps=steps;l.practiceGuide={...l.practiceGuide,steps:steps.slice(),observations:[sound?'120 → 800 → 120 sanal değerinde OFF → ON → OFF.':'Hareket yok → var → yok iken LED OFF → ON → OFF.',sound?'Ayrı buzzer beslemesi ve ortak 0 V gereklidir.':'LED katodu GND dönüşü olmadan yük akımı tamamlanmaz.','Gerçek sensör kalibrasyonu yapılmaz.'],physicalTestAccepted:false};
 l.quiz=sound?{question:'D9 sinyali HIGH olsa da buzzerın GND kablosu açık ise ne beklenir?',options:['Buzzer susar; besleme dönüşü tamamlanmaz.','Buzzer her durumda öter.','D2 gerçek dB ölçer.'],answer:0,why:'Sinyal komutu ile yükün besleme yolu farklıdır.'}:{question:'D9 HIGH ve LED katot dönüşü açık ise ne beklenir?',options:['LED sönük kalır; akım yolu tamamlanmaz.','PIR mutlaka arızalıdır.','LED daha parlak yanar.'],answer:0,why:'D9 komutu tek başına yeterli değildir; seri LED yük akımı için GND dönüşü gerekir.'};
 l.pedagogyReview={...l.pedagogyReview,digitalSensorInquiry:'INPUT-OUTPUT-SUPPLY-V1',sourceCircuitPreserved:true,physicalAcceptance:false,windowsVisualAcceptance:false};
}
// 060 is the introductory sensor/transducer example. Its standard PNP
// barrier graph remains intact; replace stale analog formula content.
{
 const l=L.byId['sensor-analog-apps-outline-060'];
 l.summary='Sensör ve transdüser kavramını karşılıklı optik bariyer ve dijital PNP yüküyle incele.';
 l.explanation='Sensör bir fiziksel olayı algılar; transdüser bir büyüklüğü başka tür bir sinyale dönüştürür. Bu örnekte ışığın kesilip kesilmediği bilgisi dijital elektriksel çıkışa dönüşür; doğrusal analog gerilim ölçümü yapılmaz. '+l.explanation;
 l.learningGoal='Işık olayının dijital bilgiye dönüşmesini, optik algılamayı, BN/BU beslemesini ve K1–H1 yük yolunu ayırt etmek.';
 l.practiceGuide={...l.practiceGuide,heading:'Optik bariyer: fiziksel olaydan dijital sinyale',canonicalGraphUnchanged:true,steps:l.beginnerSteps.slice(),observations:['Sanal opak hedef hizalı ve 20 mm yakında: K1 ve H1 etkin; 80 mm uzakta: pasif.','Optik olay, BK çıkışı ve H1 yük yolu ayrı gözlemlenir.','Sanal verici ideal çevre elemanıdır; gerçek verici beslemesi ve üretici kalibrasyonu doğrulanmaz.']};
 l.meb={...l.meb,appLearningGoal:l.learningGoal};
 l.pedagogyReview={...l.pedagogyReview,sourceCircuitPreserved:true};
}
// Reference-only concept cards: do not imply a live circuit or a measured value.
for(const card of [
 {
  n:'058',types:['proximity','capacitive-detector','photoeye'],
  summary:'Algılanacak hedefe göre uygun sensörü seç ve örnek eşik kararını yorumla.',
  explanation:'Endüktif sensör metal hedefe uygundur. Kapasitif sensör plastik gibi metal olmayan hedefleri de algılayabilir; optik sensör ışık yolunun kesilmesi veya geri dönmesiyle çalışabilir. Bir örnek aktif-yüksek eşik kuralında giriş 10 birimi bulduğunda çıkış 1, altında 0 olsun. 8 → 0, 10 → 1, 12 → 1; bunlar varsayımsal sayılardır, cihaz kalibrasyonu değildir.',
  goal:'Hedefin özelliğine göre algılama ilkesini ve örnek eşik kararını açıklamak.',
  steps:['Tahmin et: metal parça, plastik parça ve ışık yolunu kesen kutu için hangi sensörü seçersin?','Kanıt topla: üç malzemenin algılama ilkesini karttan karşılaştır; örnek eşik tablosunda 8, 10, 12 sayılarını sırayla işaretle.','Neden-sonuç kur: hedefin özelliği algılama yöntemini, belirlenen eşik kuralı dijital kararı etkiler.','Öz değerlendirme: plastik için endüktif sensörü neden ilk seçenek saymazsın? 10 örnek eşiği gerçek cihaz değeri mi?'],
  quiz:{question:'Varsayımsal aktif-yüksek eşik 10 ve giriş 8 birim ise çıkış nedir?',options:['0; giriş eşik altında.','1; giriş eşiği aştı.','Kesin arıza.'],answer:0,why:'Bu varsayımsal örnekte 10 ve üstü 1, altı 0 olarak tanımlandı; gerçek model değerleri farklı olabilir.'}
 },{
  n:'061',types:['sensor-through-beam'],
  summary:'Endüstriyel sensörü hedef, elektriksel özellikler ve çevre koşullarına göre seç.',
  explanation:'Önce besleme gerilimi ve polarite, sonra çıkış türü (PNP/NPN, NO/NC) ve izin verilen yük akımı doğrulanır. Menzil hedefin algılanabildiği uzaklığı, tekrarlanabilirlik aynı koşulda benzer karar verme özelliğini anlatır. Kir, nem, sıcaklık ve montaj hizası da seçimi etkiler. Gösterilen optik sensör yalnız bir örnektir; gerçek değerler ürünün veri sayfasından okunur.',
  goal:'Sensör seçiminde besleme, çıkış, menzil, yük ve ortam özelliklerini ayrı değerlendirmek.',
  steps:['Tahmin et: aynı görünümlü iki sensörün beslemesi veya çıkış tipi farklı olabilir mi?','Kanıt topla: örnek gövdede BN/BU/BK uçlarını bul; veri sayfasında aranacak gerilim, çıkış, yük akımı, menzil ve ortam bilgilerini listele.','Neden-sonuç kur: doğru hedefi algılayan sensör bile besleme veya alıcı girişine uygun değilse kullanılabilir sinyal vermeyebilir.','Öz değerlendirme: yalnız gövde rengiyle seçim yapmak yeterli mi? Bilmediğin özellikleri nereden doğrularsın?'],
  quiz:{question:'Bir sensörü seçmeden önce etiket ve veri sayfasında hangi bilgiler karşılaştırılır?',options:['Besleme, çıkış türü, yük sınırı, menzil ve ortam koşulları.','Yalnız gövdenin rengi.','Yalnız kablonun boyu.'],answer:0,why:'Veri sayfasındaki elektriksel ve çevresel özelliklerin hedefe ve alıcıya uygunluğu birlikte değerlendirilir.'}
 },{
  n:'062',types:['proximity','capacitive-detector','photoeye'],
  summary:'Dijital çıkışın iki durumunu, NO/NC mantığını ve PNP/NPN akım yönünü ayırt et.',
  explanation:'Dijital çıkış etkin veya pasif olabilir (1/0). Etkin PNP çıkış yük yolunu pozitif besleme tarafına, etkin NPN çıkış 0 V tarafına bağlayan elektronik anahtar gibi davranır. NO ve NC ise hedef yokken çıkışın normalde pasif ya da etkin olmasıyla ilgilidir; PNP/NPN ile aynı kavram değildir. Örnek üç telli 24 V modelde BN besleme, BU dönüş ve BK çıkış olarak kullanılır; her cihazın terminali ve elektriksel sınırı ayrıca doğrulanır. Elektronik çıkış mekanik kuru kontak değildir.',
  goal:'Dijital etkin/pasif çıkışı, akım yönünü ve NO/NC davranışını ayrı açıklamak.',
  steps:['Tahmin et: PNP-NO algıladığında ve PNP-NC algıladığında çıkış aynı durumda mıdır?','Kanıt topla: karttaki sensörlerin hedefini karşılaştır; örnek PNP/NPN akım yolu ve NO/NC durum tablosunu kâğıt üzerinde çiz.','Neden-sonuç kur: PNP/NPN etkin akım yolunu, NO/NC hedefe karşı hangi durumda etkin olunduğunu belirler. Besleme yokken etkinlik garanti edilmez.','Öz değerlendirme: NC bir sensörün beslemesi kesilirse çıkışının mutlaka etkin olduğunu neden söyleyemezsin?'],
  quiz:{question:'PNP/NPN ile NO/NC arasındaki fark nedir?',options:['PNP/NPN akım yolunu, NO/NC hedefe göre çıkış davranışını anlatır.','İkisi de yalnız kablo rengini anlatır.','NC beslemesiz de mutlaka pozitif çıkış verir.'],answer:0,why:'Elektronik çıkışın akım yönü ile algılama mantığı ayrı özelliklerdir.'}
 },{
  n:'065',types:['sensor-hall','reed-no','reed-nc'],source:['proximity','capacitive-detector','photoeye'],
  labels:['Hall etkili sensör · PNP','Reed manyetik kontak · NO','Reed manyetik kontak · NC'],
  summary:'Mıknatısın etkisini elektronik Hall sensörü ile mekanik reed kontaklarda karşılaştır.',
  explanation:'Hall etkili sensör manyetik alanı elektronik olarak algılar ve örnek PNP çıkışı için besleme ister. Reed kontakta manyetik alan ince kontakların konumunu değiştirebilir; yalın kontak kendi başına çıkış gerilimi üretmez. Gösterilen NO ve NC reed örneklerinin normal durumları farklıdır. Hall sensörünün elektronik çıkışı ile potansiyelsiz reed kontağı aynı biçimde değerlendirilmez.',
  goal:'Manyetik algılama, elektronik Hall çıkışı ve NO/NC reed kontak farkını açıklamak.',
  steps:['Tahmin et: aynı mıknatısı Hall ve NO reed yanına getirince hangi tür elektriksel değişiklik bekleriz?','Kanıt topla: Hall üzerindeki BN/BU/BK ve reed NO/NC kontak uçlarını ayrı bul; normal ve algılama durumlarını bir çizelgede karşılaştır.','Neden-sonuç kur: mıknatıs alanı Hall elektronik devresini veya reed kontağı etkiler. Hall için besleme, reed üzerinden yük akması için harici akım yolu gerekir.','Öz değerlendirme: reed kontağın kendi başına gerilim ürettiğini söylemek doğru mu? Hall ile NC reed aynı terminal yapısına sahip mi?'],
  quiz:{question:'Mıknatıs yaklaştığında yalın reed kontak ile Hall sensörü arasındaki temel fark nedir?',options:['Reed kontak konumu değişebilir; beslemeli Hall elektronik bir çıkış verir.','İkisi de kendi besleme gerilimini üretir.','İkisi de aynı üç terminali kullanır.'],answer:0,why:'Mıknatıs her ikisinin girişidir; reed kontak ve elektronik Hall çıkışı farklı yapılardır.'}
 },{
  n:'066',types:['sensor-through-beam'],
  summary:'Üç optik algılama ilkesini ve ışıkta/karanlıkta çalışan çıkış davranışını karşılaştır.',
  explanation:'Karşılıklı ışık bariyerinde ayrı verici ışığı alıcıya gönderir. Reflektörlü düzende karşıdaki reflektör ışığı geri döndürür. Cisimden yansıma düzeninde algılanan hedef ışığı alıcıya geri yansıtır. Dark-on ışık alıcıya ulaşmadığında, light-on ışık alıcıya ulaştığında etkin olmayı anlatır; bu tercih PNP/NPN çıkış yönünden ayrıdır. Hizalama, yüzey ve kir ışık yolunu etkileyebilir. Gösterilen malzeme karşılıklı bariyer örneğidir.',
  goal:'Optik yolun üç biçimini ve dark-on/light-on seçimini elektriksel çıkıştan ayırmak.',
  steps:['Tahmin et: opak bir kutu karşılıklı bariyerin ortasına girerse alıcıya ulaşan ışık artar mı azalır mı?','Kanıt topla: karttaki karşılıklı sensör örneğini incele; üç optik ışık yolunu oklarla kâğıda çiz.','Neden-sonuç kur: bariyerde ışık kesilir, cisimden yansımalı düzende hedef ışığı geri gönderebilir. Dark-on ve light-on bu değişime farklı cevap verir.','Öz değerlendirme: kirli veya hizasız alıcı neden hedef varmış gibi davranabilir? Işık algılansa bile besleme ve yük yolu neden gereklidir?'],
  quiz:{question:'Dark-on ile light-on arasındaki fark nedir?',options:['Dark-on ışık ulaşmadığında, light-on ulaştığında etkin olur.','İkisi PNP ve NPN ile tamamen aynı kavramdır.','Her ikisi de beslemesiz çalışır.'],answer:0,why:'Dark-on ve light-on optik kararın iki farklı biçimidir; çıkış devresinin türü ayrı belirlenir.'}
 }
]){
 const l=L.byId['sensor-analog-apps-outline-'+card.n],p=l?.project,original=card.source||card.types;
 if(l?.kind!=='quiz'||p?.referenceOnly!==true||p.wires.length||l.steps.length||p.components.map(c=>c.typeId).join('|')!==original.join('|'))throw Error('Sensor concept card baseline changed '+card.n);
 if(card.source)p.components=p.components.map((c,i)=>({...c,typeId:card.types[i],label:card.labels[i]}));
 l.summary=card.summary;l.explanation=card.explanation+' Bu kart kablosuz referans incelemesidir; canlı elektriksel ölçüm yapılmaz.';
 l.learningGoal=card.goal;l.beginnerSteps=card.steps;l.quiz=card.quiz;
 l.materials=materialRows(p);
 l.practiceGuide={...l.practiceGuide,heading:'Kavram inceleme ve öz değerlendirme',method:'reference-only',virtualOnly:true,canonicalGraphUnchanged:!card.source,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:card.steps.slice(),observations:[card.summary,'Kablosuz referans kartı; ölçülen elektriksel değer yoktur.']};
 l.meb={...l.meb,appLearningGoal:l.learningGoal};
 l.pedagogyReview={...l.pedagogyReview,componentIds:card.types.slice(),sensorConceptInquiry:'SENSOR-COMPARISON-V1',sourceCircuitPreserved:!card.source,physicalAcceptance:false,windowsVisualAcceptance:false};
 if(card.source)l.topicReview={...l.topicReview,sourceCircuitPreserved:false,simulationAcceptance:false,visualAcceptance:false,referenceMaterialCorrection:true};
}
// Analog/measurement reference cards: replace unrelated photos with real,
// existing catalog examples; a conceptual card is NOT a calibrated experiment.
for(const card of [
 {
  n:'069',types:['sensor-color'],labels:['Renk sensörü · PNP örneği'],why:['Öğretilmiş renk ile görsel hedefin eşleşmesini tanıtan dijital çıkış örneği.'],
  summary:'Renk tanıma ile dijital çıkış arasındaki ilişkiyi incele.',
  explanation:'Renk sensörü hedefin yansıttığı ışığın renk bileşenlerini karşılaştırır. Aydınlatma, parlaklık, yüzey ve sensöre uzaklık sonucu etkileyebilir. Gösterilen PNP örneğinde BN/BU besleme, BK ise dijital çıkıştır. Uygun renk eşleşmesinde çıkışın hangi durumda etkin olacağı cihaz ayarına bağlıdır; BK ölçülen RGB sayılarının kendisi değildir. Bu kartta renk öğretme ve gerçek renk algılama simülasyonu çözülmemektedir.',
  goal:'Renk algılama, optik koşullar ve dijital BK çıkışını birbirinden ayırt etmek.',
  steps:['Tahmin et: kırmızı olarak tanımlanmış hedefi mavi hedefle değiştirirsek eşleşme kararı nasıl değişebilir?','Kanıt topla: renk sensörünün BN, BU ve BK işaretlerini incele. Kâğıtta eşleşen ve eşleşmeyen hedef için örnek 1/0 tablosu oluştur; bu bir ölçüm değildir.','Neden-sonuç kur: yansıtılan renk bilgisi karşılaştırılır, eşleşme kararı beslemeli elektronik çıkışa çevrilir. Kirli yüzey ve farklı aydınlatma kararı değiştirebilir.','Öz değerlendirme: BK ucu 1 verdiğinde tam RGB değerini bildiğimizi söyleyebilir miyiz? Besleme ve gerçek renk ayarı için neyi doğrulamalıyız?'],
  quiz:{question:'Bir renk sensörünün dijital BK çıkışı renk hakkında hangi bilgiyi verir?',options:['Ayarlanan eşleşme koşuluna göre etkin/pasif karar.','Üç ayrı sayısal R, G ve B değeri.','Sensörün besleme gerilimini ürettiğini.'],answer:0,why:'Dijital BK eşleşme durumunu temsil eder; gerçek RGB ölçümü ve ayarları cihaz modeline bağlıdır.'}
 },{
  n:'070',types:['sensor-ultrasonic-analog','sensor-linear-position','sensor-laser-distance'],
  labels:['Ultrasonik mesafe · analog örnek','Lineer potansiyometre · Q','Lazer mesafe · Qa/Q'],
  why:['Mesafe bilgisinin analog akım sinyaline dönüştürülmesine eğitim örneği.','Uyarılmış direnç yolundaki hareketli uç üzerinden değişken gerilim örneği.','Qa analog akım çıkışı ile Q dijital çıkışının ayrı olduğunu gösterir.'],
  summary:'Analog sinyali ölçeklendir; akım ve gerilim ölçümünü, dijital çıkıştan ayır.',
  explanation:'Analog çıkış, ölçülen büyüklüğün bir aralık içindeki değerini elektriksel sinyalle temsil eder. Örnek doğrusal 4–20 mA aralığında 4 mA %0, 12 mA %50, 20 mA %100 değerine karşılık gelir; 0 mA normal alt sınır değildir ve besleme/kablo arızası gibi durumlar araştırılır. 0–10 V örneğinde ise 0 V geçerli alt sınır olabilir. Akım sinyali kapalı seri yolda, gerilim sinyali iki uç arasında paralel ölçülür. Aktif akım çıkışı ile loop-powered pasif transmitter aynı şekilde değerlendirilmez; besleme, polarite ve izin verilen yük cihaz tanımına göre seçilir. Ultrasonik analog eğitim örneğinde BN/BU/Q, lineer potansiyometrede 1/3 uyartım ve 2 hareketli uçtur. Lazer örneğinde L+/M besleme, Qa 4–20 mA analog çıkış, Q ayrı NPN dijital çıkış ve MF çok fonksiyonlu giriştir.',
  goal:'4–20 mA ve 0–10 V örneklerini yorumlamak, besleme ile sinyal yollarını ayırmak.',
  steps:['Tahmin et: 4 mA %0, 20 mA %100 ise ortadaki büyüklük hangi akıma karşılık gelir?','Kanıt topla: 4, 12 ve 20 mA değerlerini %0, %50 ve %100 ile eşleştir. Qa ile Q etiketini ve lineer konum sensörünün 2 numaralı ucunu bul; tablo hesap örneğidir.','Neden-sonuç kur: akım döngüsü kapanmazsa geçerli canlı sıfır kaybolabilir; voltmetre iki uç arasındaki gerilimi, ampermetre kapalı seri yolun akımını gözlemler.','Öz değerlendirme: 0 mA ile 4 mA aynı şey mi? Her 0 V okuması arıza mıdır? Sensörün Qa ve Q uçlarını karıştırırsak hangi bilgiyi kaybederiz?'],
  quiz:{question:'Doğrusal 4–20 mA aralığında 12 mA hangi orana karşılık gelir?',options:['%50','%60','%12'],answer:0,why:'Oran (12 − 4) / (20 − 4) = 8/16 = %50; bu yalnız örnek doğrusal ölçek hesaplamasıdır.'}
 },{
  n:'071',types:['sensor-ntc','sensor-ptc','sensor-pt100'],labels:['NTC · negatif sıcaklık katsayısı','PTC · pozitif sıcaklık katsayısı','PT100 · üç telli RTD'],
  why:['Sıcaklık arttığında direnci azalan termistör örneğidir.','Belirtilen çalışma bölgesinde sıcaklık arttığında direnci artan termistör örneğidir.','Platin direnç elemanı; nominal 0 °C değerinde 100 Ω ve üç telli bağlantı örneği.'],
  summary:'NTC, PTC ve PT100 sıcaklık–direnç davranışını karşılaştır.',
  explanation:'NTC termistörün direnci sıcaklık arttıkça azalır. PTC termistörün direnci çalışma bölgesinde sıcaklıkla artar. PT100, 0 °C’de nominal 100 Ω olan platin direnç termometresidir; çalışma aralığında sıcaklık yükseldikçe direnci artar. Bu pasif direnç elemanları doğrudan sıcaklık gerilimi üretmez; okuyucu uygun küçük ölçüm akımıyla direnci değerlendirir. Fazla ölçüm akımı elemanı ısıtıp hataya yol açabilir. Gösterilen üç telli PT100 A/B1/B2 uçlarıyla, uygun okuyucuda ve benzer hat dirençlerinde kablo etkisini azaltmaya yardımcı olur. NTC, PTC ve PT100 aynı dönüşüm eğrisine sahip değildir; termokupl ise sıcaklık farkından mV üretir.',
  goal:'Sıcaklıkla değişen direnç ile termokupl gerilimini, ölçüm akımı ve hat etkisini açıklamak.',
  steps:['Tahmin et: ısınan NTC ile PT100 direnci aynı yönde değişir mi? PTC nasıl davranır?','Kanıt topla: NTC/PTC üzerindeki 1–2, PT100 üzerindeki A/B1/B2 işaretlerini bul. Üç örneği sıcaklık artışı ve direnç artışı/azalışı tablosunda karşılaştır.','Neden-sonuç kur: direnç değişimini okuyucu elektriksel bilgiye çevirir. Gereksiz yüksek ölçüm akımı kendi ısınmasına, hat direnci ise ölçüm sapmasına neden olabilir.','Öz değerlendirme: 100 Ω okumasını her NTC için 0 °C sayabilir miyiz? PT100 ile termokupl neden aynı girişe doğrudan bağlanmaz?'],
  quiz:{question:'Sıcaklık arttığında NTC ve PT100 direncinin beklenen değişimi nedir?',options:['NTC azalır, PT100 artar.','İkisi de azalır.','İkisi de besleme gerilimi üretir.'],answer:0,why:'NTC negatif sıcaklık katsayılıdır; nominal platin PT100 pozitif sıcaklık katsayılı direnç elemanıdır.'}
 },{
  n:'072',types:['thermocouple'],why:['İki farklı metalin oluşturduğu termoelektrik ölçüm çiftlerini gösterir.'],
  summary:'Termokuplun sıcaklık farkından doğan küçük gerilimini ve uç polaritesini anla.',
  explanation:'Termokupl iki farklı iletkenin birleşimiyle sıcaklık farkı için küçük termoelektrik gerilim (mV) oluşturur. Ölçüm ve referans birleşiminin sıcaklığı aynıysa ideal fark gerilimi sıfıra yakındır; bu mutlak sıcaklığın 0 °C olduğu anlamına gelmez. Okuyucu referans uç sıcaklığını telafi ederek uygun tipin dönüşüm eğrisinden sıcaklığı hesaplar. Termokupl elemanına dış uyartım gerekmez; okuyucunun kendi beslemesi ayrı olabilir. Bu çift elemanlı örnekte 1+ / 1− ve 2+ / 2− iki ayrı ölçüm çiftidir. Probların terslenmesi gerilimin işaretini tersler. Açık devre ile doğru bağlanmış sıfır fark gerilimi aynı şey değildir.',
  goal:'Sıcaklık farkı, mV işareti ve referans uç telafisini birbirinden ayırt etmek.',
  steps:['Tahmin et: sıcak ve referans uç aynı sıcaklığa gelirse mV farkı ne olur?','Kanıt topla: 1+ / 1− ve 2+ / 2− uç çiftlerini bul. Aynı sıcaklık, daha sıcak ölçüm ucu ve ters prob için beklenen işaretleri kâğıda kaydet.','Neden-sonuç kur: sıcaklık farkı termoelektrik gerilim doğurur; ters polarite işareti değiştirir. Referans uç sıcaklığı bilinmeden mutlak sıcaklık belirlenemez.','Öz değerlendirme: 0 mV her zaman 0 °C midir? Kopuk bir kabloyu geçerli sıfır ölçümünden nasıl ayırt etmek gerekir?'],
  quiz:{question:'Termokupl ölçüm ve referans uçları aynı sıcaklıktaysa ne beklenir?',options:['Fark gerilimi ideal olarak sıfıra yakındır; sıcaklık mutlaka 0 °C değildir.','Termokupl 24 V besleme üretir.','İki uç mutlaka 0 °C olur.'],answer:0,why:'Termokuplun mV gerilimi sıcaklık farkına ve tipine bağlıdır; referans uç bilgisi mutlak sıcaklık için gerekir.'}
 },{
  n:'073',types:['pressure','capacitor','resistor'],labels:['Basınç şalteri · NO','Kapasitif ilke · temsili C','Piezodirençli ilke · temsili R'],
  why:['Eşik basıncında kontak durumu değişen dijital örnektir; analog transmitter değildir.','Membran hareketi ile kapasite değişimi kavramının elektriksel temsilidir; kendisi basınç sensörü değildir.','Gerinim ile direnç değişimi ilkesinin elektriksel temsilidir; kendisi basınç sensörü değildir.'],
  summary:'Basınçla değişen membran ve analog dönüştürme ilkelerini basınç şalterinden ayır.',
  explanation:'Basınç, bir yüzeye dik kuvvetin alana oranıdır (Pa = N/m²). Basınç membranı eğildiğinde bazı sensörlerde kapasitans, piezodirençli sensörlerde ise direnç değişimi oluşur. Okuyucu veya transmitter bu değişimi uygun besleme ve sinyal devresiyle değerlendirir. Basınç şalteri ise ayar eşiğinde kontak durumunu değiştirir, tüm basınç değerlerini analog olarak vermez. Bu kartta gerçek analog basınç transmitteri bulunmaz; kondansatör ve direnç yalnız algılama ilkelerini temsil eder. Örnek bir 0–10 bar, 4–20 mA doğrusal transmitter ölçeğinde 12 mA 5 bar olur; bu varsayımsal örnektir.',
  goal:'Basınç membranı, kapasitif/piezodirençli sinyal değişimi ve eşik şalteri ayrımını açıklamak.',
  steps:['Tahmin et: aynı kuvvet daha küçük alana uygulanırsa basınç artar mı?','Kanıt topla: basınç şalteri ile temsili kondansatör ve direnç işaretlerini ayır. 0, 5, 10 bar örnek değerlerini 4, 12, 20 mA ile eşleştir.','Neden-sonuç kur: basınç membranı hareket ettirebilir; değişen elektriksel büyüklük analog olarak okunabilir ya da şalter yalnız eşik kararını verir.','Öz değerlendirme: şalter kapanırsa basıncın tam kaç bar olduğunu biliyor muyuz? Gösterilen direnç ve kondansatörün basınç transmitteri olmadığını açıklayabilir misin?'],
  quiz:{question:'Basınç şalteri ile analog basınç transmitteri arasındaki fark nedir?',options:['Şalter eşik kararı verir; transmitter aralık içinde bir ölçüm sinyali verir.','Şalter her basınçta tam analog değer gösterir.','Temsili direnç tek başına basıncı bar cinsinden ölçer.'],answer:0,why:'Şalterin kontağı bir durum bilgisidir, uygun transmitter ise aralık içindeki ölçüm büyüklüğünü sinyale dönüştürür.'}
 },{
  n:'074',types:['load-cell','tutorial-concept','resistor'],labels:['Yük hücresi · gerinim köprüsü örneği','Gerinim ΔL/L · kavram kartı','Direnç değişimi · temsili R'],
  why:['İçinde gerinim ölçerlerden oluşan köprü bulunan gerçek malzeme örneği; çıplak gerinim ölçer değildir.','Boy değişiminin başlangıç boyuna oranı kavramının temsili.','Direnç değişimini açıklamak için temsili eleman; tek başına gerinim sensörü değildir.'],
  summary:'Gerinim, küçük boy değişimi ve direnç ölçüm köprüsünün ilişkisini öğren.',
  explanation:'Gerinim, malzemenin küçük boy değişiminin başlangıç boyuna oranıdır (ΔL/L); kuvvet veya mekanik gerilme ile aynı büyüklük değildir. Bağlanmış gerinim ölçer (strain gauge) şekil değişimine uğradığında elektriksel direnci değişebilir. Örnek metal ölçerde gerinimle oluşan küçük direnç farkı, Wheatstone köprüsü ve uygun uyartım gerilimiyle diferansiyel mV sinyaline dönüştürülür. Yük hücresi böyle bir köprü düzenine örnektir. Gösterilen yük hücresi çıplak strain gauge değildir; ayrıca bağımsız gerinim elemanını temsil eden gerçek malzeme eklenmemiştir. Direnç işareti yalnız elektriksel ilkeyi anlatır.',
  goal:'Gerinim, direnç değişimi, köprü uyartımı ve küçük diferansiyel ölçüm sinyalini ayırmak.',
  steps:['Tahmin et: elastik bir metal çubuk az miktarda uzarsa üzerindeki bağlı gerinim ölçerin direnci değişebilir mi?','Kanıt topla: varsayımsal 100 mm boyun 0,01 mm uzamasında ΔL/L = 0,0001 oranını hesapla. Yük hücresinin köprü uçlarını ve kavram kartını incele.','Neden-sonuç kur: şekil değişimi direnç değişimine yol açabilir; uyartılan köprü küçük direnç farkını diferansiyel gerilim olarak görünür kılar.','Öz değerlendirme: gerinim ölçerin tek başına kilogram gösterdiğini söyleyebilir miyiz? Yük hücresinin iç köprüsünü normal bir dirençten ayır.'],
  quiz:{question:'Gerinim ölçerde küçük şekil değişiminin neden olduğu temel elektriksel değişim nedir?',options:['Elektriksel direnç değişimi.','Kendi başına 24 V gerilim üretimi.','Yalnız kablo renginin değişimi.'],answer:0,why:'Gerinim ölçerdeki küçük direnç değişimi, uyartılan köprü ve okuyucu ile değerlendirilebilir.'}
 },{
  n:'075',types:['load-cell','weighing-indicator'],
  why:['Yükün oluşturduğu şekil değişimini diferansiyel mV sinyaline dönüştüren köprü.','Köprüyü uyartıp sinyali uygun kalibrasyonla tartım değerine çeviren gösterge örneği.'],
  summary:'Yük hücresinin köprü uyartımı, diferansiyel mV sinyali, gösterge ve dara ilişkisini öğren.',
  explanation:'Yük hücresi üzerine uygulanan kuvveti iç gerinim ölçer köprüsündeki küçük direnç değişimlerine dönüştürür. EX+ ve EX− köprü uyartım uçları; SIG+ ve SIG− diferansiyel mV çıkış uçlarıdır. Örnek 2 mV/V nominal duyarlılıkta ve 5 V uyartımda nominal tam yük için 2 × 5 = 10 mV, ideal yarım yükte 5 mV beklenir. Bu örnek doğrusal hesaplamadır, gerçek yük ve kalibrasyon değildir. Gösterge üzerindeki 24 V ve 0 V kendi beslemesidir; köprü uyartım çıkışı EX uçlarından ayrıdır, köprüye doğrudan 24 V uygulanacağı anlamına gelmez. S+/S− gösterge sinyal girişleridir; polarite ve uygun izin verilen uyartım doğrulanmalıdır. Dara boş kabın etkisini sıfırlar, kalibrasyon bilinen yük ile dönüşüm oranını belirler.',
  goal:'Köprü uyartımı, mV/V duyarlılık hesabı, diferansiyel sinyal ve tartım kalibrasyonunu ayrı açıklamak.',
  steps:['Tahmin et: 2 mV/V duyarlılık ve 5 V uyartımda nominal tam yükte kaç mV beklenir?','Kanıt topla: EX+/EX− ve SIG+/SIG− işaretlerini, göstergedeki EX+/EX− ve S+/S− gruplarını eşleştir. 0, yarım ve tam yük için ideal 0, 5 ve 10 mV değerlerini kâğıtta karşılaştır.','Neden-sonuç kur: uyartılan köprü yükle küçük bir fark gerilimi üretir, gösterge bunu uygun kalibrasyonla tartım bilgisine çevirir. Gösterge beslemesi ile köprü uyartımı farklıdır.','Öz değerlendirme: boş kapla sıfırlama neden gerekir? Sinyal uçları terslenirse işaret nasıl değişebilir? Bu kartta gerçek kütleyi ölçtüğümüzü söyleyebilir miyiz?'],
  quiz:{question:'2 mV/V duyarlılıklı bir yük hücresi ideal 5 V uyartımda nominal tam yükte ne verir?',options:['10 mV','2 mV','24 V'],answer:0,why:'Örnek nominal fark gerilimi 2 mV/V × 5 V = 10 mV olur; gerçek kalibrasyon yapılmış değildir.'}
 }
 ,{
  n:'076',types:['sensor-linear-position','sensor-ultrasonic-analog','sensor-laser-distance'],
  labels:['Doğrusal konum · temaslı potansiyometre','Ultrasonik mesafe · analog örnek','Lazer mesafe · Qa/Q'],
  why:['Hareketli mekanik ucun konumunu, uyartılmış direnç yolunda gerilim olarak temsil eder.','Ses yankısının gecikmesine bağlı temassız mesafe ilkesi; katalogdaki analog eğitim örneği.','Temassız optik mesafe ölçümünün analog ve dijital çıkış örneği.'],
  summary:'Temaslı konum ve temassız mesafe algılamasını karşılaştır.',
  explanation:'Doğrusal konum potansiyometresi mekanik olarak hareketli bir uca bağlıdır; 1/3 uyartım uçları, 2 hareketli uçtur. Ultrasonik mesafe sensörü gönderdiği sesin yankısını, lazer mesafe sensörü ışıkla elde edilen hedef bilgisini değerlendirir. Lazer ölçümü her modelde aynı optik yöntemle yapılmaz. Mesafe sensöründe hedefle fiziksel temas gerekmeyebilir, konum potansiyometresinde mekanik bağlantı gerekir. Uygun hedef yüzeyi, algılama aralığı, çevre koşulları, besleme ve çıkış türü seçimde önemlidir. Analog sinyal ölçüm bilgisini, dijital çıkış ise örnek bir eşik kararını taşıyabilir.',
  goal:'Bir uygulamaya uygun mesafe veya konum sensörünü hedef ve çalışma ilkesine göre seçmek.',
  steps:['Tahmin et: bir kutu sensöre yaklaşırken mekanik temas istemiyorsak hangi iki ilkeyi düşünebiliriz?','Kanıt topla: üç örneğin terminal adları ve algılama ilkesini karşılaştır. Kâğıtta temaslı konum, sesle mesafe ve ışıkla mesafe sütunları oluştur.','Neden-sonuç kur: potansiyometre mekanik hareketi, ultrasonik ve lazer örnekleri temassız hedef bilgisini elektriksel sinyale dönüştürebilir; hedef ve besleme koşulları sonucu etkiler.','Öz değerlendirme: her yaklaşım sensörü gerçek mesafeyi sayısal olarak bildirir mi? Yalnız eşik çıkışı olan bir sensörün hangi bilgiyi veremediğini açıkla.'],
  quiz:{question:'Bir kutunun mesafesini temas etmeden izlemek için hangi çalışma ilkeleri düşünülebilir?',options:['Ultrasonik yankı veya uygun lazer mesafe sensörü.','Yalnız mekanik hareketli potansiyometre.','Beslemesiz herhangi bir NO kontak.'],answer:0,why:'Mesafe bilgisi ses veya ışıkla temassız elde edilebilir; potansiyometre ise mekanik konuma bağlıdır.'}
 },{
  n:'077',types:['sensor-laser-distance'],labels:['B6 Lazer mesafe · SICK DT50-N2113'],
  why:['Onaylı B6 eğitim modelinde ayrı analog Qa ve NPN Q, beş terminal ve hareketli hedef örneği.'],
  summary:'B6 lazer sensörünün mesafe, analog akım ve bağımsız dijital çıkış ilişkisini öğren.',
  explanation:'B6 DT50-N2113 örneğinde beş terminal sırası L+, Qa, M, Q, MF şeklindedir. L+ ve M 10–30 V DC besleme ve dönüş, Qa 4–20 mA analog akım çıkışı, Q ayrı NPN anahtarlama çıkışı, MF çok fonksiyonlu giriştir. NPN çıkış etkin olduğunda yükün akımını 0 V yönüne çeker; Qa aynı çıkış değildir. Mevcut sanal modelin 200–20000 mm doğrusal ölçeğinde 200 mm 4 mA, 10100 mm 12 mA, 20000 mm 20 mA olur. Örnek kapalı 250 Ω yük yolunda 12 mA × 250 Ω = 3 V düşümü beklenir; bu hesap modelin yük sınırları içinde örnektir. Qa yolu açık ise akım tamamlanmaz; besleme yoksa geçerli ekran okuması beklenmez. Gerçek optik koşullar, kalibrasyon ve MF ayarları bu referans kartta denenmez.',
  goal:'B6 terminal gruplarını, mesafe ölçeklendirmesini ve Qa/Q ayrımını doğru yorumlamak.',
  steps:['Tahmin et: mevcut örnek ölçeğin orta mesafesi 10100 mm ise Qa yaklaşık kaç mA olmalıdır?','Kanıt topla: onaylı gövdedeki L+, Qa, M, Q, MF uçlarını sırayla bul. 200, 10100, 20000 mm ile 4, 12, 20 mA değerlerini kâğıtta eşleştir; 250 Ω üzerindeki örnek gerilimi hesapla.','Neden-sonuç kur: beslemeli sensör mesafeyi analog akıma dönüştürür; Qa akım yolu açık olursa yük akımı kesilir, NPN Q ise ayrı eşik bilgisi taşır.','Öz değerlendirme: Q etkin görünürken Qa değerini bildiğimizi söyleyebilir miyiz? 0 mA ile 4 mA arasındaki farkı ve ölçümün neden sadece hesap olduğunu açıkla.'],
  quiz:{question:'Mevcut B6 doğrusal modelinde 10100 mm mesafe ve kapalı 250 Ω yük yolunda hangi örnek sonuç beklenir?',options:['12 mA ve 3 V.','10 mA ve 24 V.','0 mA ve 3 V.'],answer:0,why:'10100 mm orta noktadır: (4 + 20) / 2 = 12 mA; 0,012 A × 250 Ω = 3 V.'}
 },{
  n:'078',types:['sensor-ultrasonic-analog','ultrasonic-switch'],
  labels:['Ultrasonik analog eğitim örneği','U1KT003 · iki dijital çıkış'],
  why:['Yankı gecikmesinden elde edilen mesafeyi analog sinyalle temsil eden eğitim uyarlaması.','Gerçek U1KT003 görünümü; bağımsız Q1/Q2 anahtarlama çıkışları gösterilir.'],
  summary:'Ultrasonik yankı süresinden mesafe ve eşik çıkışı arasındaki farkı öğren.',
  explanation:'Ultrasonik sensör ses dalgası gönderir ve hedeften dönen yankıyı bekler. Sesin gidiş-dönüş yolu iki kat mesafedir: d = c × t / 2. Örnek ses hızı 340 m/s, yankı süresi 2 ms (0,002 s) ise uzaklık 0,34 m olur. Bu yaklaşık hesapta ses hızı ortamın sıcaklık değerine bağlı değişebilir; kör bölge, eğik yüzey, zayıf yankı ve ortam sonucu etkiler. Gösterilen analog eğitim uyarlaması BN/BU besleme ve Q analog çıkışını örnekler; U1KT003 ürününün gerçek analog çıkış özelliği olduğu iddia edilmez. Ayrı U1KT003 anahtarlama örneğinde BN/BU besleme, Q1 (BK) ve Q2 (WH) dijital çıkışlardır. Analog mesafe bilgisi ile dijital eşik durumu aynı değildir.',
  goal:'Yankının gidiş-dönüş zamanı ve temassız mesafe ilişkisini, analog ve dijital çıkışı açıklamak.',
  steps:['Tahmin et: hedef iki kat uzaklaşırsa aynı ses hızında yankı süresi nasıl değişir?','Kanıt topla: 2 ms örneğini saniyeye çevir, 340 × 0,002 / 2 hesabını yap. İki görselde Q ve Q1/Q2 terminal gruplarını karşılaştır.','Neden-sonuç kur: ses hedefe gidip geri döner; bu nedenle tek yön mesafe toplam yolun yarısıdır. Uygun beslemeden sonra çıkış bilgi veya eşik durumuna çevrilir.','Öz değerlendirme: süreyi ikiye bölmezsek mesafeyi ne kadar hatalı hesaplarız? Kör bölge ve sıcaklık gerçek ölçümü nasıl etkileyebilir?'],
  quiz:{question:'Ultrasonik yankının gidiş-dönüş süresi neden ikiye bölünür?',options:['Ses hedefe gider ve geri döner; tek yön mesafe toplam yolun yarısıdır.','Sensör iki besleme gerilimi üretir.','İki dijital çıkış da mesafeyi ikiye böler.'],answer:0,why:'Yankı zamanı iki yönlü yolu içerdiği için mesafe ses hızı × süre / 2 ile hesaplanır; örnek 2 ms için yaklaşık 0,34 m.'}
 },{
  n:'079',types:['sensor-level-analog','float','capacitive-detector'],
  labels:['Analog seviye · Q','Seviye şalteri · C/NO/NC','Kapasitif algılama · genel ilke'],
  why:['Sürekli seviye bilgisini örnek analog sinyal olarak gösterir.','Belirli seviyede kontak durumunu değiştiren eşik elemanı.','Kapasitif algılama ilkesine örnek; doğrudan kalibre edilmiş sıvı seviye modeli değildir.'],
  summary:'Sürekli seviye bilgisi ile dolu/boş eşik kararını ve analog ölçeği ayır.',
  explanation:'Analog seviye sensörü bir tankın sıvı yüksekliğini belirli aralıkta sinyalle temsil eder. Mevcut eğitim modelinin 4–20 mA örneğinde 4 mA %0, 12 mA %50, 20 mA %100 seviyeye karşılık gelir. Seviye şalteri ise ayarlanan eşik aşıldığında kontak durumunu değiştirir; tam yüksekliği bildirmez. Kapasitif ilke ortamın dielektrik özelliklerindeki değişimden yararlanabilir; gösterilen genel kapasitif sensör gerçek kalibre edilmiş sıvı ölçer değildir. Analog seviye örneğinde +24 V ve 0 V besleme/dönüş uçları, Q sinyal çıkışıdır. Kapalı akım yolunda geçerli 4 mA alt sınırı ile 0 mA aynı değildir; 0 mA için besleme veya açık hat arızası gibi nedenler araştırılır. 0–10 V eğitim seçeneğinde 0 V geçerli alt değer olabilir. Tank yüksekliği ile hacim her tank şekli için doğrusal değildir.',
  goal:'Seviye şalteri ve analog seviye sinyalini ayırmak, besleme ve örnek 4–20 mA aralığını yorumlamak.',
  steps:['Tahmin et: tankın yüksekliği yarıya geldiğinde doğrusal 4–20 mA modelinin akımı kaç mA olur?','Kanıt topla: 0, 50, 100% yükseklik için 4, 12, 20 mA tablosunu oluştur. Analog sensörün besleme ve Q uçlarıyla C/NO/NC eşik kontaklarını karşılaştır.','Neden-sonuç kur: analog sinyal yükseklik aralığını, şalter bir eşik kararını temsil eder; sinyal akımı için besleme ve kapalı yol gerekir.','Öz değerlendirme: şalter kapandığında tankın hacmini tam bilir miyiz? 0 mA neden otomatik olarak boş tank sayılmamalıdır?'],
  quiz:{question:'Doğrusal 4–20 mA seviye örneğinde 12 mA hangi yüksekliği gösterir?',options:['%50','%60','Tankın kesinlikle tamamen boş olduğunu.'],answer:0,why:'(12 − 4) / (20 − 4) = %50 yükseklik; bu örnek tank hacminin de %50 olduğunu her geometri için garanti etmez.'}
 },{
  n:'080',types:['float','reed-no','reed-nc'],labels:['Seviye şalteri · genel C/NO/NC','Reed kontak · NO','Reed kontak · NC'],
  why:['Seviye eşik şalterinin genel kontak örneği, bütünleşik manyetik şamandıra modeli değildir.','Mıknatıs etkisiyle normalde açık kontağın durum değiştirmesini örnekler.','Normalde kapalı varyantın manyetik uyarana tepkisini örnekler.'],
  summary:'Manyetik şamandıranın hareketini reed kontak ve seviye eşik kararıyla ilişkilendir.',
  explanation:'Manyetik şamandıra sıvı seviyesiyle yukarı veya aşağı hareket ederek taşıdığı mıknatıs ile reed kontak yakınındaki manyetik alanı değiştirebilir. Uygun modelde mıknatıs yaklaştığında NO kontak kapanabilir, NC kontak açılabilir; normal durum uyarılmamış konumu ifade eder. Gösterilen C/NO/NC seviye şalteri genel kontak örneğidir; 13–14 NO ve 21–22 NC ayrı reed örnekleridir. Bu üç parça bütünleşik gerçek manyetik şamandıra mekanizması değildir; ilke temsili olarak gösterilir. Yalın reed kontak kendi başına gerilim üretmez: yükün çalışması için uygun harici besleme ve akım yolu gerekir. Montaj yönü, kontak akım sınırı, sıvıya uygunluk ve normal durum ürüne göre doğrulanmalıdır. Eşik kontağı ile sürekli seviye ölçümü farklıdır.',
  goal:'Şamandıra hareketi, manyetik reed algılama, NO/NC kontak ve yük devresini ayrı açıklamak.',
  steps:['Tahmin et: sıvı yükselince mıknatıs NO reed yakınına gelirse kontak hangi duruma geçebilir?','Kanıt topla: C/NO/NC seviye şalterini, 13–14 NO ve 21–22 NC reed uçlarını ayrı tanı. Uyarılmamış ve uyarılmış durum için açık/kapalı örnek tablosu çiz.','Neden-sonuç kur: sıvı hareketi mıknatısı taşır, manyetik alan reed kontağını etkiler, harici akım yolu kapanırsa yük çalışabilir. Kontak gerilim kaynağı değildir.','Öz değerlendirme: bir NO kontak kapandı diye seviye tam kaç santimetre diyebilir miyiz? Besleme kesildiğinde mekanik kontak durumu ile yük durumunu nasıl ayırırsın?'],
  quiz:{question:'Manyetik şamandıra içindeki mıknatıs reed kontağın işlevini nasıl etkiler?',options:['Manyetik alan kontak durumunu değiştirebilir.','Kontak kendi başına 24 V üretir.','NO/NC her durumda aynı davranır.'],answer:0,why:'Mıknatıs mekanik şamandıra ile hareket eder; reed kontak alan etkisiyle durum değiştirebilir, elektrik beslemesini üretmez.'}
 }
]){
 const l=L.byId['sensor-analog-apps-outline-'+card.n],p=l?.project;
 const replaced=!!card.labels,original=replaced?['proximity','capacitive-detector','photoeye']:card.types;
 if(l?.kind!=='quiz'||p?.referenceOnly!==true||p.wires.length||p.junctions.length||l.steps.length||p.components.map(c=>c.typeId).join('|')!==original.join('|'))throw Error('Analog sensor reference baseline changed '+card.n);
 if(replaced)p.components=card.types.map((typeId,i)=>({...p.components[i],typeId,label:card.labels[i],x:100+i*330}));
 l.summary=card.summary;l.explanation=card.explanation+' Bu kart kablosuz referans incelemesidir; canlı elektriksel ölçüm yapılmaz.';
 l.learningGoal=card.goal;l.beginnerSteps=card.steps;l.quiz=card.quiz;
 l.materials=materialRows(p).map((row,i)=>({...row,why:card.why[i]}));
 l.practiceGuide={...l.practiceGuide,heading:'Kavram inceleme ve öz değerlendirme',method:'reference-only',virtualOnly:true,canonicalGraphUnchanged:!replaced,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:card.steps.slice(),observations:[card.summary,'Örnek hesap ve temsili malzemeler gerçek ölçüm veya kalibrasyon değildir.']};
 l.meb={...l.meb,appLearningGoal:l.learningGoal};
 l.pedagogyReview={...l.pedagogyReview,componentIds:card.types.slice(),sensorConceptInquiry:'ANALOG-SENSOR-REFERENCE-V1',sourceCircuitPreserved:!replaced,physicalAcceptance:false,windowsVisualAcceptance:false,manufacturerCalibrationVerified:false};
 l.topicReview={...l.topicReview,sourceCircuitPreserved:!replaced,simulationAcceptance:false,visualAcceptance:false,referenceMaterialCorrection:replaced};
}
// 085–090: source-bound virtual exercises, scoped target guards, and honest reference cards.
{
 const l=L.byId['sensor-analog-apps-outline-085'],p=l?.project;
 if(l?.kind!=='wiring'||p.components.length!==13||p.wires.length!==19||p.components.find(c=>c.id==='s1')?.typeId!=='sensor-ntc')throw Error('085 NTC baseline changed');
 l.explanation='NTC sıcaklığı arttıkça direnci azalır. Üst koldaki B1 ve R1, 24 V beslemede seri gerilim bölücüdür. 15, 25 ve 35 °C’de U1/3 (IN+) yaklaşık 9,29; 12,00; 14,54 V olur. U1/2 (IN−) yaklaşık 12 V referanstır. Bu ideal modelde eşitlikte çıkış düşük kalır; 35 °C’de U1/1 yaklaşık 22 V, Q1 G–S yaklaşık 11 V ve H1 akımı yaklaşık 100 mA olur. 15 ve 25 °C’de akım yaklaşık 0 mA’dır. Ayrı yük yolu G1/P → H1 → Q1/D → Q1/S → G1/M kapanmalıdır. Yük dönüşü açıkken kapı gerilimi yüksek kalabilir ama akım sıfırdır. Bölücü veya referans eksikse karşılaştırma geçersizdir; kopukluk her zaman güvenli sönme anlamına gelmez. Sanal modelde histerezis yoktur; gerçek parça toleransı, termal gecikme, kalibrasyon ve fiziksel donanım doğrulanmamıştır.';
 l.beginnerSteps=['Tahmin et: 15 → 25 → 35 °C için IN+ ve lamba akımının nasıl değişeceğini yaz.',
  'Kanıt topla: 15, 25, 35 ve tekrar 15 °C seç; IN+, IN−, OUT, Q1 G–S ve H1 akımını panelden kaydet. V1 DCV kırmızı probunu sırayla U1/3, U1/2 ve U1/1’e, siyah probu G1/M’ye dokundur.',
  'Neden-sonuç kur: 35 °C · kopuk yük deneyi düğmesine bas. Sanal kopyada Q1 G–S ve H1 akımını karşılaştır; kapı gerilimi yüksek olsa bile kapalı seri yük yolu gerekir. Özgün devre değiştirilmez.',
  'Öz değerlendirme: Problar tersken işaret neden değişir? Giriş kopukluğunda OL değerini sıcaklık sayabilir misin? Modelin histerezis ve gerçek kalibrasyon sınırını açıkla.'];
 l.quiz={question:'35 °C’de Q1 kapısı yaklaşık 11 V iken kopuk yük deneyinde H1 akımı neden 0 mA?',options:['H1’in seri akım yolu açık.','NTC sıcaklıkla hiç değişmez.','Kapı gerilimi lamba akımıdır.'],answer:0,why:'Kapı gerilimi MOSFET’i kumanda eder, yük akımı ise kapalı bir yol ister.'};
 l.practiceGuide={...l.practiceGuide,steps:l.beginnerSteps.slice(),observations:['15/25/35 °C: IN+ ≈ 9,29/12,00/14,54 V; referans ≈ 12 V.','35 °C: G–S ≈ 11 V, H1 ≈ 100 mA; kopuk yük kopyasında H1 = 0 mA.','Geçersiz giriş ve açık yük farklı durumlardır.'],physicalTestAccepted:false};
 l.pedagogyReview={...l.pedagogyReview,ntcLoadOpenInquiry:'NTC-LOCKED-COPY-V1',sourceCircuitPreserved:true,physicalAcceptance:false,windowsVisualAcceptance:false};
}
for(const n of ['086','089']){
 const l=L.byId['sensor-analog-apps-outline-'+n],p=l?.project,ultra=n==='089',s=p?.components.find(c=>c.id==='s1'),h=p?.components.find(c=>c.id==='h1');
 if(l?.kind!=='wiring'||p.components.length!==5||p.wires.length!==7||l.steps.length!==7||s?.typeId!==(ultra?'ultrasonic-switch':'proximity')||h?.typeId!==(ultra?'buzzer':'lamp-green')||!l.batch125Practice?.inspect(p).match)throw Error('Sensor relay baseline changed '+n);
 // Preserve frozen B125 scenario and original inspection, extend it to exactly the
 // current canonical project (only target metadata is added; terminals unchanged).
 s.tutorialProximityTarget=true;s.state=false;
 if(!ultra)s.sensing={target:'metal',range:4,distance:8,offset:0,face:'right',auto:false};
 const b=l.batch125Practice,current=JSON.stringify(p),parts=JSON.stringify(p.components),inspect=q=>{const original=b.inspect(q);return {...original,match:JSON.stringify(q)===current,componentsMatch:JSON.stringify(q?.components)===parts};};
 l.batch125Practice={...b,observe:b.observe,historicalInspect:b.inspect,inspect};
 l.summary=ultra?'Sanal ultrasonik eşik algılaması, PNP çıkış ve röle ile ayrı buzzer akım yolunu incele.':'Tek PNP sensörle röle yolunu incele; iki ideal NO kuru kontak için seri VE ve paralel VEYA mantığını karşılaştır.';
 l.learningGoal=l.summary;
 l.explanation=ultra?
 'G1 sanal 24 V: BN pozitif besleme, BU 0 V dönüş, BK (Q1) PNP NO çıkış → K1/A1; K1/A2 → 0 V. WH (Q2) kullanılmıyor. K1/13–14 NO kontağı ayrı BZ1/1–2 yük yolunu kapatır. Sanal 30–400 mm bölgesinde hedef uygunsa çıkış etkin olabilir; 20 mm kör bölgede, 1000 mm uzakta, yanal hizalama kaybında veya hedef yokken çıkış pasiftir. Buzzer için geçerli besleme, bobin yolu ve kapalı yük yolu ayrı gereklidir. Yankının gidiş-dönüş süresinden d = c × t / 2; 340 m/s ve 2 ms için 0,34 m yaklaşık mesafe örneğidir. Bu devre analog yankı süresini ölçmez; eşik anahtarlamasını gösterir. Gerçek U1KT003 kalibrasyonu, anma değeri ve ses seviyesi kabulü değildir.':
 'Mevcut bağlı devrede tek endüktif PNP NO sensör var: G1/P → BN, BU → G1/M, BK → K1/A1, A2 → 0 V; ayrı K1/13–14 NO kontak yolu H1 lambasını besler. İki sensörün seri veya paralel bağlandığı canlı bir devre değildir. İki ideal potansiyelsiz NO kuru kontak için ayrı düşünce tablosu: S1/S2=00 → VE 0, VEYA 0; 01 → VE 0, VEYA 1; 10 → VE 0, VEYA 1; 11 → VE 1, VEYA 1. Seride ikisi kapanırsa tek akım yolu tamamlanır; paralelde en az bir kol kapanınca yol oluşur. Aktif elektronik sensörlerin beslemeleri ve çıkışları kuru kontak değildir; doğrudan seri/paralel bağlanması her cihaz için geçerli sayılmaz. Bu sanal 4 mm metal hedef modeli üretici kalibrasyonu değildir.';
 l.beginnerSteps=ultra?[
  'Tahmin et: 1000, 150, 20 mm için BK, röle ve buzzer durumları nasıl değişir?',
  'Kanıt topla: hedefi 1000 → 150 → 20 → 1000 mm sürükle; BK, K1 ve BZ1 durumlarını kaydet. BN/BU ve 1/2 terminal çiftlerini karşılaştır; yanal hizayı da dene.',
  'Neden-sonuç kur: hedef uygun → BK etkin → K1 çekili → 13–14 kapalı → BZ1 enerjili. Besleme yok veya yük yolu açık ise uyarı oluşmaz. 340 × 0,002 / 2 hesabının 0,34 m olduğunu kontrol et.',
  'Öz değerlendirme: hedef yokken eski manuel durum buzzeri neden çalıştırmamalı? WH bağlı mı? Eşik göstergesini gerçek mesafe ve ses kalibrasyonundan ayır.']:
 ['Tahmin et: iki ideal NO kontak için 00, 01, 10, 11 durumlarında seri VE ve paralel VEYA nasıl olur?',
  'Kanıt topla: tabloda dört satırı doldur. Tek sensörlü bağlı devrede metal hedefi 8 → 2 → 8 mm sürükle ve K1/H1 durumlarını yaz. Bu gözlem iki sensörlü devre ölçümü değildir.',
  'Neden-sonuç kur: seri kontakların tamamı kapanınca akım akar; paralelde tek kapalı kol yeterli olabilir. Mevcut BN/BU besleme, BK bobin yolu ve 13–14 ayrı yük yolunu izle.',
  'Öz değerlendirme: S1/S2=01 iken hangi düşünce devresi lambayı yakar? Neden üç telli PNP elektronik çıkışları ideal kuru kontak gibi bağlamamalıyız?'];
 l.quiz=ultra?{question:'Hedef 20 mm mesafede ve sensör doğru besleniyor. BZ1 neden sönük?',options:['Sanal kör bölge içinde BK etkin değil.','WH daima BK yerine kullanılır.','Buzzer kendi enerjisini üretir.'],answer:0,why:'Örnek 30–400 mm aralığı ve uygun hizalama BK eşik kararını belirler.'}:{question:'İki ideal NO kuru kontak için S1/S2=01 iken hangi mantık etkin olur?',options:['Yalnız paralel VEYA.','Seri VE ve paralel VEYA.','Yalnız seri VE.'],answer:0,why:'Seri yolun iki kontağı da kapanmalıdır; paralelde tek kapalı kol yeterlidir.'};
 l.practiceGuide={...l.practiceGuide,steps:l.beginnerSteps.slice(),observations:ultra?['1000/150/20 mm: BZ1 OFF/ON/OFF.','BK ayrı bobin yolu, 13–14 ayrı yük yolu, WH bağlı değil.']:['Tek PNP devre: 8/2/8 mm H1 OFF/ON/OFF.','İdeal kuru kontak tablosu: 00→0/0, 01→0/1, 10→0/1, 11→1/1 (VE/VEYA).'],canonicalGraphUnchanged:true,physicalTestAccepted:false};
 l.meb={...l.meb,appLearningGoal:l.learningGoal};
 l.pedagogyReview={...l.pedagogyReview,sensorRelayInquiry:'SENSOR-RELAY-INQUIRY-V1',sourceCircuitPreserved:true,physicalAcceptance:false,windowsVisualAcceptance:false};
}
for(const card of [
 {n:'087',types:['sensor-ntc','sensor-ptc','sensor-pt100'],labels:['NTC · termistör','PTC · termistör','PT100 · direnç termometresi'],
 summary:'Sıcaklığı direnç değişimine dönüştüren üç elemanı karşılaştır.',
 explanation:'NTC ısındığında direnci azalır; PTC ısındığında direnci artar. PT100 platin direnç termometresidir; 0 °C’de nominal 100 Ω, 100 °C’de yaklaşık 138,5 Ω. Bu yalın direnç elemanları kendi başına besleme gerilimi üretmez; direnç ölçümü veya uygun uyarma devresi gerekir. NTC/PTC eğrileri aynı değildir; PT100’de kablo direnci ölçümü etkileyebilir. Gösterilen PT100 üç telli örnektir. Ölçüm cihazı ve izin verilen akım modele göre seçilir.',
 steps:['Tahmin et: ısınan NTC, PTC ve PT100 dirençleri hangi yönde değişir?','Kanıt topla: üç parçanın uçlarını incele; 0 °C ve 100 °C PT100 nominal dirençlerini tabloya yaz. NTC ve PTC için artış/azalış okları çiz.','Neden-sonuç kur: direnç değişimi uygun ölçüm ya da uyarma devresinde elektriksel bilgiye dönüşür; kablo direnci sonucu etkileyebilir.','Öz değerlendirme: PT100’ün 100 Ω değeri her sıcaklıkta geçerli mi? NTC kendi gerilimini üretir mi?'],
 quiz:{question:'Sıcaklık arttığında NTC ve PTC dirençleri nasıl değişir?',options:['NTC azalır, PTC artar.','İkisi de sabit kalır.','İkisi kendi besleme gerilimini üretir.'],answer:0,why:'Sıcaklık katsayılarının işaretleri farklıdır.'}},
 {n:'088',types:['ldr-gl5528','bpw34-photodiode','photoeye'],labels:['GL5528 · LDR','BPW34 · fotodiyot','Optik sensör · dijital örnek'],
 summary:'Aydınlık bilgisi, fotodiyot akımı ve dijital optik çıkışı ayır.',
 explanation:'LDR’nin direnci aydınlık arttığında genellikle azalır; 1–2 uçları kutupsuz direnç elemanıdır. BPW34 fotodiyotta ışık elektrik akımına dönüşür; A anot, K katottur. Fotodiyot uygun ters kutuplamalı devrede ışıkla değişen akım veya fotovoltaik kipte küçük gerilim üretebilir. Beslemeli optik sensörün BN/BU uçları besleme, BK dijital eşik çıkışıdır; bu çıkış doğrudan lux değeri değildir. Işık şiddeti, yüzey, optik geometri ve cihaz kalibrasyonu farklıdır.',
 steps:['Tahmin et: ışık artarsa LDR direnci ile fotodiyotun ışıkla oluşan akımı hangi yönde değişir?','Kanıt topla: LDR 1/2, fotodiyot A/K, optik sensör BN/BU/BK uçlarını karşılaştır. Aydınlık ve karanlık için örnek nitel değişim tablosu çiz.','Neden-sonuç kur: ışık LDR direncini ve fotodiyot akımını farklı biçimde etkiler; beslemeli optik sensör eşik kararını BK çıkışına verir.','Öz değerlendirme: BK=1 ifadesi tam lux değerini bildirir mi? Fotodiyot polaritesi LDR ile neden aynı değildir?'],
 quiz:{question:'LDR’nin aydınlık arttığındaki tipik davranışı nedir?',options:['Direnci azalır.','Her zaman 24 V üretir.','Dijital BK ucu etkin olur.'],answer:0,why:'LDR ışığa bağlı dirençtir; BK ayrı bir beslemeli dijital sensörün çıkışıdır.'}},
 {n:'090',types:['thermocouple','load-cell','tutorial-microphone'],labels:['Termokupl · sıcaklık','Yük hücresi · kuvvet','Mikrofon · ses'],
 summary:'Fiziksel büyüklüklerin elektriksel bilgiye nasıl dönüştüğünü karşılaştır.',
 explanation:'Sensör fiziksel büyüklüğü algılar; transdüser enerji veya bilgi biçimini dönüştüren daha genel bir elemandır. Termokupl sıcaklık farkından küçük gerilim üretir; +/− polaritesi ve referans eklemi önemlidir. Yük hücresinde kuvvet, köprü dirençlerini değiştirir; EX+/EX− uyarma, SIG+/SIG− küçük diferansiyel sinyal uçlarıdır. Mikrofon ses basıncını elektriksel sinyale dönüştürür; mikrofon türüne göre uygun besleme ve ölçüm gerekir. Buzzer gibi bir çıkış transdüseri ise elektriksel enerjiyi sese dönüştürür; her transdüser ölçüm sensörü değildir. Sinyal, fiziksel büyüklüğün kendisi değildir ve kalibrasyon gerektirebilir.',
 steps:['Tahmin et: sıcaklık, kuvvet ve ses örneklerinde hangi fiziksel bilgi hangi elektriksel bilgiye dönüşür?','Kanıt topla: termokupl +/−, yük hücresi EX/SIG ve mikrofon uçlarını tanı; fiziksel giriş → elektriksel çıkış tablosu çiz.','Neden-sonuç kur: termokupl gerilim üretir, yük hücresi uygun uyarma ile fark sinyali verir; mikrofon sesi, buzzer ise ters yönde elektriği sese dönüştürür.','Öz değerlendirme: besleme yokken yük hücresinin SIG değeri neden anlamlı sayılmaz? Buzzer neden genel bir transdüserdir ama bu durumda ölçüm sensörü değildir?'],
 quiz:{question:'Sensör ve transdüser ilişkisi hangisidir?',options:['Transdüser daha genel dönüşüm kavramıdır; sensör fiziksel büyüklüğü algılar.','Her transdüser mutlaka dijital PNP sensördür.','Her sensör kendi 24 V beslemesini üretir.'],answer:0,why:'Giriş ve çıkış transdüserleri farklı dönüşüm yönlerinde çalışabilir.'}}
]){
 const l=L.byId['sensor-analog-apps-outline-'+card.n],p=l?.project;
 if(l?.kind!=='quiz'||p?.referenceOnly!==true||p.wires.length||p.junctions.length||l.steps.length||p.components.map(c=>c.typeId).join('|')!=='proximity|capacitive-detector|photoeye')throw Error('Sensor reference baseline changed '+card.n);
 p.components=p.components.map((c,i)=>({...c,typeId:card.types[i],label:card.labels[i]}));
 l.summary=card.summary;l.learningGoal=card.summary;l.explanation=card.explanation+' Bu kart kablosuz referans incelemesidir; canlı elektriksel ölçüm yapılmaz.';
 l.beginnerSteps=card.steps;l.quiz=card.quiz;l.materials=materialRows(p);l.concepts=[l.title,...card.labels];
 l.powerExplanation='Sadece kavram incelemesi; bağlı devre veya canlı ölçüm yok.';
 l.practiceGuide={...l.practiceGuide,heading:'Kavram inceleme ve öz değerlendirme',method:'reference-only',virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:card.steps.slice(),observations:[card.summary,'Örnek değerler canlı ölçüm veya kalibrasyon değildir.']};
 l.meb={...l.meb,appLearningGoal:l.learningGoal};
 l.pedagogyReview={...l.pedagogyReview,componentIds:card.types.slice(),sensorConceptInquiry:'SENSOR-TRANSDUCER-REFERENCE-V1',sourceCircuitPreserved:false,physicalAcceptance:false,windowsVisualAcceptance:false};
 l.topicReview={...l.topicReview,sourceCircuitPreserved:false,simulationAcceptance:false,visualAcceptance:false,referenceMaterialCorrection:true};
}
L._smartMotorReference=true;
})(typeof window==='undefined'?globalThis:window);
