(function(root){'use strict';
const topics=[
  {
    "id": "wiring",
    "title": "Bağlantılar: L, N, P1/P2 ve S1/S2",
    "basic": "Analizör iki farklı bilgiyi birleştirir: gerilim iki nokta arasındaki elektriksel farktır, akım ise yükten geçen elektrik akışıdır. Akım trafosu (CT) büyük akımı ölçülebilir küçük akıma dönüştürür.",
    "technical": "L–N gerilim ölçümü yüke paralel; P1→P2 primer yolu yükle seri, S1–S2 sekonderi analizörün akım girişine kapalı ölçüm çevrimi oluşturur. Gerilim ve akımın aynı devreye ait olması gerekir.",
    "advanced": "Analizör gerilimi kompleks RMS fazör farkı V_L−V_N, akımı elektriksel olarak eşleşen CT primer dalının işaretli fazörü olarak kullanır. Tek, yalıtılmış analizör yükü doğrulanır; ortak sekonder veya belirsiz referans geçersizdir.",
    "visual": "Cihazın L/N uçları gerilim referansıdır; CT çizimindeki kırmızı hat primer yolu, mor sargı sekonderi, koyu halka nüveyi temsil eder. Renkler iletken geriliminin veya akım büyüklüğünün kanıtı değildir.",
    "change": "Gerilim bağlantısı koparsa U ve P/Q/S güvenilir değildir. Sekonder kısa, açık veya birden fazla CT ile ortak ise cihaz ölçümü reddedebilir.",
    "experiment": "Yalnız sanal devrede STOP sonrası S2 bağlantısını kaldır; RUN yaptığında geçersiz ölçüm uyarısını gözle. Tekrar STOP ile özgün bağlantıyı geri getir.",
    "industry": "Dağıtım panosunda bir fiderin tüketimini ve yük karakterini takip etmek.",
    "misconception": "CT sekonderi fiziksel olarak enerjiliyken açılmaz; tehlikeli gerilim oluşabilir. Bu yazılım saha bağlantısı veya devreye alma talimatı değildir."
  },
  {
    "id": "rms",
    "title": "U ve I: etkin değerler",
    "basic": "Alternatif gerilim ve akım sürekli yön değiştirir. Etkin (RMS) değer, aynı dirençte aynı ortalama ısıyı oluşturacak doğru akım değeridir.",
    "technical": "U_RMS=√ortalama(u²), I_RMS=√ortalama(i²). Sinüs için tepe değer RMS değerinin √2 katıdır; ortalama işaretli akım sıfır olsa bile RMS sıfır değildir.",
    "advanced": "Tek frekanslı sinüzoidal kararlı durumda kompleks fazör büyüklüğü RMS değeridir. Analizör U=|V_L−V_N|, I=|I_CT,primer| verir; sekonder amperi primer amperiyle karıştırma.",
    "visual": "LCD U satırı V, I satırı A cinsindendir; iki sayının büyüklüğünü ortak ölçekte kıyaslama. Ana sahnedeki akım okları anlık referans yönüdür, RMS değeri değildir.",
    "change": "Sabit empedanslı yükte gerilim artarsa akım artar; sabit R için P gerilimin karesiyle değişir. Yük empedansı değişiyorsa aynı orantı geçerli olmayabilir.",
    "experiment": "Sanal eğitim devresinde gerilim veya yük değerini değiştir; U ve I satırlarının neden birlikte veya farklı oranda değiştiğini açıkla.",
    "industry": "Kablo ve şalt elemanı seçimi için RMS akım önemli bir girdidir; gerçek ölçüm ve termik değerlendirme ayrıca gerekir.",
    "misconception": "I=0 değeri ile ölçüm geçersiz olduğunda görünen — aynı şey değildir."
  },
  {
    "id": "active",
    "title": "P: aktif güç ve güç yönü",
    "basic": "Aktif güç yükün elektrik enerjisini işe veya ısıya dönüştürme hızıdır. Watt birimi, saniyede bir joule enerji dönüşümü anlamına gelir.",
    "technical": "P=UI cosφ. Akım ve gerilim aynı fazdaysa sabit U,I için P en büyüktür. İşaret referansa bağlıdır: P<0 ters güç ölçümüdür.",
    "advanced": "P=Re(V I*)=V_r I_r+V_i I_i. CT veya gerilim referansı tek başına ters çevrilirse P ve Q birlikte işaret değiştirir; S değişmez.",
    "visual": "LCD P satırı W, durum satırı İLERİ GÜÇ / TERS GÜÇ / AKTİF GÜÇ YOK. Yeni üçgende yatay bileşen P; sola doğru negatif işaret demektir.",
    "change": "Yükte R veya güç faktörü değiştiğinde P, akım ve fazın birlikte değişmesiyle belirlenir. Polarite tersliği yükün fiziksel karakterini değiştirmez.",
    "experiment": "Sanal örnekte normal bağlantıyla P değerini kaydet. STOP sonrası yalnız CT sekonder polaritesini tersle ve tekrar RUN yap; P işaretini, S değerini karşılaştır.",
    "industry": "Sayaçlarda ithal/ihracat yönünü, üretim ve tüketim ayrımını anlamak.",
    "misconception": "Negatif P her zaman gerçek üretim anlamına gelmez; referans bağlantısı yanlış olabilir."
  },
  {
    "id": "reactive",
    "title": "Q: reaktif güç ve alan enerjisi",
    "basic": "Bobin ve kondansatör enerji depolar ve kaynağa geri verir. Bu alışveriş akım oluşturur fakat ideal elemanda bir çevrim boyunca net iş üretmez.",
    "technical": "Normal güç yönünde Q=UI sinφ. Endüktif yükte akım geride, Q>0; kapasitif yükte akım ileride, Q<0. Birim var.",
    "advanced": "Q=Im(V I*)=V_i I_r−V_r I_i. Sinüzoidal modelde Q işareti ölçüm referansına bağlıdır; ters P durumunda fiziksel yük türü yalnız Q işaretiyle belirlenemez.",
    "visual": "LCD Q satırı var, üçgende yukarı +Q ve aşağı −Q. Cihazın karakter etiketi ölçülen Q işaretini gösterir; ters güçte gerçek yük türünü kesinleştirmez.",
    "change": "Sabit aktif güçte |Q| büyürse S ve akım artar; kompanzasyon uygun şartlarda net Q büyüklüğünü azaltabilir.",
    "experiment": "Sanal eğitim yükünü dirençli, endüktif ve kapasitif seç; P ve Q değerlerini karşılaştır. Ters referansla aynı yükü tekrar ölç.",
    "industry": "Motor tesislerinde kompanzasyon ve reaktif güç takibi.",
    "misconception": "Reaktif güç gereksiz enerji kaybı ile aynı değildir; gerçek hat kayıpları artan akımdan kaynaklanabilir."
  },
  {
    "id": "apparent",
    "title": "S ve PF: kapasite ile faydalı güç oranı",
    "basic": "Görünür güç, gerilim ve akım büyüklüklerinin çarpımıdır. Aynı aktif işi yapmak için daha düşük güç faktöründe daha büyük akım gerekebilir.",
    "technical": "S=UI, PF=P/S (S>0). Sinüzoidal durumda S²=P²+Q². PF işareti güç yönünü; |PF| büyüklüğü aktif gücün görünür güce oranını gösterir.",
    "advanced": "Kompleks güç V I*=P+jQ, |V I*|=S. Faz açısı atan2(Q,P) ile okunur. Bu eşitlik ideal tek frekanslı model içindir; harmonikli gerçek sistemde farklı PF tanımları gerekir.",
    "visual": "LCD S VA, PF boyutsuzdur. Üçgende yatay P, düşey Q, köşegen S. Eksenler eşit, otomatik ölçekli; sıfır S durumunda PF — olur.",
    "change": "Sabit P ve U altında |PF| azalırsa I=P/(U·|PF|) artar. Eğitim yükünde nominal S sabit tutularak PF değiştirildiğinde P ve Q değişir; iki deney aynı şartta değildir.",
    "experiment": "Nominal VA sabitken PF ayarını değiştir; ardından yükün VA ayarını değiştir. Hangi büyüklüğün sabit kaldığını karşılaştır.",
    "industry": "Trafo, jeneratör ve UPS kapasitesinin VA ile belirtilmesini anlamak.",
    "misconception": "PF yüzde verim değildir. PF=1 olsa bile cihazın iç kayıpları olabilir."
  },
  {
    "id": "frequency",
    "title": "f: frekans ve ölçüm süresi",
    "basic": "Frekans bir saniyede kaç tam alternatif akım çevrimi gerçekleştiğini söyler. 50 Hz, saniyede 50 çevrim demektir.",
    "technical": "T=1/f. 50 Hz için periyot 20 ms; 60 Hz için yaklaşık 16,67 ms. RMS ölçümü periyodik dalganın etkin değeridir.",
    "advanced": "ω=2πf; endüktif reaktans ωL, kapasitif reaktans 1/(ωC). Bu modelde frekans çözülen AC kaynağına bağlıdır; frekans karışımı ve harmonik spektrum ölçümü yapılmaz.",
    "visual": "LCD f Hz satırını gösterir. Frekans, ekran yenileme hızı veya animasyonun görsel hızından bağımsızdır.",
    "change": "R sabitken ideal R yükünde f değişimi tek başına I değiştirmez. L/C bulunan devrede empedans ve faz değişebilir.",
    "experiment": "Sanal 50/60 Hz kaynağı bulunan devrede frekansı değiştir; f ve reaktif yük akımını karşılaştır. Mevcut kaynak frekans ayarı yoksa başka uygun sanal örnek kullan.",
    "industry": "Şebeke ve jeneratör nominal frekansının izlenmesi.",
    "misconception": "Ekrandaki animasyonun yavaşlatılması şebeke frekansını değiştirmez."
  },
  {
    "id": "energy",
    "title": "E: birikimli ithal enerji (Wh)",
    "basic": "Güç enerji tüketme hızıdır; enerji ise bu hızın zaman boyunca birikmesidir. 100 W bir saat sürerse 100 Wh olur.",
    "technical": "E=∫P dt, zaman saat ise Wh. Bu cihaz yalnız ileri yönlü geçerli aktif gücü biriktirir; negatif güçte ithal sayaç artmaz.",
    "advanced": "Gerçek kod, artan geçerli zaman damgaları ve ardışık geçerli örneklerle ΔE=P·min(1 saat, Δt_saat) ekler. Geçersiz aralık geri doldurulmaz; sayaç gerçek sertifikalı faturalama değildir.",
    "visual": "LCD E satırı Wh; P satırı W. Durum geçersizken geçmiş E gösterilebilir ama yeni enerji biriktiği anlamına gelmez. STOP/yeniden başlatmada sanal oturum davranışı geçerlidir.",
    "change": "P büyürse geçerli çalışma süresinde E artış hızı büyür. Ters güç, sıfır güç veya geçersiz ölçümde ithal artışı durur.",
    "experiment": "Sanal örnekte RUN sırasında E artışını izle; STOP ile ölçüm durur. Deney sayacı fatura sayacı değildir.",
    "industry": "Enerji izleme, çalışma süresi ile tüketimin ayrılması.",
    "misconception": "W ve Wh aynı birim değildir. Geçmiş Wh okunması güncel ölçümün geçerli olduğunu göstermez."
  },
  {
    "id": "polarity",
    "title": "CT polaritesi ve ters ölçüm",
    "basic": "Primer ve sekonder uçlarının sırası ölçümün yönünü belirler. Uçların ters algılanması akımın ölçüm işaretini ters çevirebilir.",
    "technical": "P1/P2 ve S1/S2 referans sırası gerilim L/N referansıyla birlikte değerlendirilir. Tek ters çevirme P,Q işaretlerini değiştirir; iki ters çevirme birbirini götürür.",
    "advanced": "İdeal eşleşmede sekonder yön katsayısı ±1; I_m=±I_CT. V veya I işaret değiştirirse V I* işaret değiştirir, |V I*| değişmez. Native model fiziksel eşleşmeyi kontrol eder.",
    "visual": "Ters güç LCD durumunda görünür. P yatay sola, Q işareti ters olabilir. CT sembolündeki kırmızı çizgi primeri, mor sargı sekonderi gösterir; sabit çizgi akım yönü değildir.",
    "change": "Sanal polarite değişimi R/L/C empedansını değiştirmez. Ölçümün yön referansını değiştirir.",
    "experiment": "Yalnız sanal devrede STOP ile bir polariteyi değiştir, RUN ile P,Q,S karşılaştır. Fiziksel enerjili CT üzerinde kesinlikle deney yapma.",
    "industry": "Sayaç devrelerinin yön mantığını öğrenmek; gerçek devreye alma yetkili elektrik personeline aittir.",
    "misconception": "Q<0 tek başına kapasitif yük kanıtı değildir; ters güçte referans kontrol edilmelidir."
  },
  {
    "id": "ratio",
    "title": "CT oranı: primer ve sekonder akımı",
    "basic": "Akım trafosu, büyük alternatif akımı ölçü cihazının kullanabileceği küçük bir akıma dönüştürür. Primer ve sekonder elektriksel olarak ayrı devrelerdir.",
    "technical": "İdeal oran k=I_p,n/I_s,n. I_s=I_p/k. 100/5 A oranı 20 demektir; 40 A primer için ideal sekonder 2 A olur.",
    "advanced": "İdeal amper-sarım dengesi N_p I_p≈N_s I_s. Gerçek CT mıknatıslanma akımı, doyum, faz ve oran hatası içerir. DTS primer akımını gerçek dal modelinden, sekonderi ideal orandan hesaplar; nüve modeli değildir.",
    "visual": "CT görselindeki koyu halka nüve, kırmızı çizgi primer, mor çizgi sekonder sargıdır. Gövdede 100/5 A temsili yazısı sabittir; seçili gerçek sanal oran ayarından okunmalıdır.",
    "change": "Aynı primer akımında 200/5 oranı 100/5 oranına göre yarı ideal sekonder akımı verir. Analizörün I satırı primer RMS değeridir.",
    "experiment": "Sanal STOP sonrası oranı 100/5 ve 200/5 seçip RUN sonuçlarını kıyasla. Primer aynı kalırken ideal sekonderin değişmesini bekle.",
    "industry": "Büyük akımlı fiderlerin ölçü ve koruma cihazlarına uygun ölçeklenmesi.",
    "misconception": "100/5 A oranı her zaman 100 A aktığı anlamına gelmez. Nominal oran ve gerçek akım farklıdır."
  },
  {
    "id": "burden",
    "title": "CT sekonder çevrimi, yük ve güvenlik",
    "basic": "CT sekonderinin akımın dolaşabileceği güvenli bir ölçüm yolu olmalıdır. Primer akımı varken açık sekonder gerçek cihazda tehlikeli yüksek gerilim oluşturabilir.",
    "technical": "Sekonder yükü (burden) akım girişinin ve kabloların toplam empedansıdır. İdeal örnekte U_s≈I_s Z_b, S_b≈I_s²|Z_b|. Gerçek seçim CT etiketine ve üretici sınırına bağlıdır.",
    "advanced": "Sekonder açık devrede amper-sarım dengesi bozulur, akı ve gerilim büyüyebilir; doyum ve izolasyon riski vardır. DTS yalnız bağlantı erişilebilirliği ve ideal RMS oranını gösterir; açık devre gerilimini veya güvenli kısa devre şartını hesaplamaz.",
    "visual": "S1/S2 iki ayrı sekonder ucu. Öğretici canlı durum “yol açık” veya “bağlantı yolu var” der; ikinci ifade doğru burden veya güvenlik sertifikası değildir.",
    "change": "Sekonder açık olduğunda ideal oranla hesaplanan değer fiilen akan sekonder akımı değildir. Birden fazla ölçüm yükü veya kısa devre analizör modelini geçersiz kılabilir.",
    "experiment": "Yalnız yazılımda STOP sonrası sekonder bağlantısını kaldırıp RUN yap; CT ve analizör durumlarını karşılaştır. Gerçek CT sekonderini açma.",
    "industry": "CT yükü, kablo empedansı ve ölçü sınıfının pano tasarımında dikkate alınması.",
    "misconception": "Bir sekonder bağlantı yolu bulunması, fiziksel olarak doğru veya güvenli bir tesisat olduğunu kanıtlamaz."
  },
  {
    "id": "load",
    "title": "Sanal eğitim yükü: R, L, C ve nominal VA",
    "basic": "Yük karakteri akımın gerilimle ilişkisini değiştirir. Direnç elektrik enerjisini ısıya dönüştürür; bobin ve kondansatör alanlarında enerji depolayıp geri verir.",
    "technical": "Nominal S ve ayarlı PF ile P=S·PF; endüktif/kapasitif seçimde |Q|=S√(1−PF²), Q işareti sırasıyla +/−. Dirençli seçimde model Q=0 alır; ayarlı PF nominal aktif iletkenliği belirler, ölçülen PF idealde 1 olur ve gerçek S nominal VA’dan düşük olabilir.",
    "advanced": "Nominal gerilimde Y=(P−jQ)/U_n². Sabit kompleks admitans modelinde gerçek P ve Q gerilim karesiyle ölçeklenir; nominal etiket ölçüm değildir.",
    "visual": "R/L/C etiketi yük karakterini, 230 VA gövde yazısı temsili etiketi, PF sayısı ayarı gösterir. Gerçek sonuçları çözüm satırlarından oku.",
    "change": "Nominal VA veya PF değiştirildiğinde admitans değişir. Gerçek gerilim nominalden farklıysa cihazın canlı P/Q/S değeri etiketten farklı olur.",
    "experiment": "Nominal VA sabitken yük karakteri ve PF seçimini değiştir; ardından sanal gerilimi azalt, canlı P/Q/S değerlerini nominal değerlerle kıyasla.",
    "industry": "Motor ve kompanzasyon davranışlarını ilk yaklaşımda incelemek.",
    "misconception": "Sanal yük gerçek motorun kalkış, doyum, harmonik veya mekanik tork modelini içermez."
  }
];
const groups={'energy-analyzer':['wiring','rms','active','reactive','apparent','frequency','energy','polarity','ratio','burden','load'],'current-transformer':['ratio','burden','polarity','wiring'],'energy-training-load':['load','rms','active','reactive','apparent']};
const fmt=(v,n=2)=>Number.isFinite(v)?v.toFixed(n).replace('.',','):'—';
const valid=a=>!!a&&a.measurementValid!==false&&!a.warning&&['voltageV','currentA','activePowerW','reactivePowerVar','apparentPowerVA','powerFactor','frequencyHz'].every(k=>Number.isFinite(a[k]));
function reading(c,kind,running){
 if(!running||!c)return {text:'Simülasyon durdu veya ölçüm seçilmedi. Canlı sonuç yok.',power:null};
 if(kind==='current-transformer'){
  const primary=Number(c.ctPrimary??100),secondary=Number(c.ctSecondary??5);
  const k=primary>0&&secondary>0?primary/secondary:NaN;
  const known=Number.isFinite(c._primaryCurrent)&&Number.isFinite(c._secondaryCurrent)&&typeof c._secondaryOpen==='boolean';
  return {text:`Seçili oran ${fmt(primary,0)}/${fmt(secondary,0)} A · k=${fmt(k)}. `+(known?`Primer model RMS ${fmt(c._primaryCurrent,3)} A. ${c._secondaryOpen?'Sekonder yolu açık: '+fmt(c._secondaryCurrent,3)+' A yalnız ideal oran hesabı, gerçekleşen akım değildir.':'Sekonder bağlantı yolu var; ideal oran hesabı '+fmt(c._secondaryCurrent,3)+' A. Yük güvenliği doğrulanmış değildir.'}`:'Henüz doğrulanmış primer/sekonder model sonucu yok.'),power:null};
 }
 const a=kind==='energy-training-load'?c._energyLoad:c._energyAnalyzer;
 if(!valid(a))return {text:'Canlı ölçüm geçersiz veya henüz yok. '+(a?.warning||'— sıfır değildir.')+(Number.isFinite(a?.energyWh)?' Önceki ithal enerji '+fmt(a.energyWh,3)+' Wh; güncel güç bilinmiyor.':''),power:null};
 const {activePowerW:P,reactivePowerVar:Q,apparentPowerVA:S}=a;
 const direction=P< -1e-8?'Ters güç referansı: gerçek yük türünü Q işaretinden tek başına çıkarma.':S<=1e-9?'Yük akımı/görünür güç yok; PF ve faz tanımsız.':Q>1e-8?'Ölçülen Q pozitif (normal güç yönünde endüktif).':Q< -1e-8?'Ölçülen Q negatif (normal güç yönünde kapasitif).':'Ölçülen Q sıfıra yakın.';
 return {text:`U=${fmt(a.voltageV)} V RMS · I=${fmt(a.currentA,3)} A RMS · P=${fmt(P)} W · Q=${fmt(Q)} var · S=${fmt(S)} VA · PF=${S>1e-9?fmt(a.powerFactor,3):'—'} · f=${fmt(a.frequencyHz,1)} Hz${Number.isFinite(a.energyWh)?' · E='+fmt(a.energyWh,3)+' Wh (ithal)':''}. ${direction}`,power:S>1e-9?{P,Q,S}:null};
}
function explainTopic(id,c,kind,running){
 if(!running||!c||kind==='current-transformer')return '';
 const a=kind==='energy-training-load'?c._energyLoad:c._energyAnalyzer;
 if(!valid(a))return '';
 const P=a.activePowerW,Q=a.reactivePowerVar,S=a.apparentPowerVA;
 switch(id){
 case 'rms':return `Sinüzoidal modelde tepe U ≈ ${fmt(Math.SQRT2*a.voltageV)} V, tepe I ≈ ${fmt(Math.SQRT2*a.currentA,3)} A; LCD ise RMS gösterir.`;
 case 'active':return P< -1e-8?'P negatif: güç yönü referansı ters; fiziksel üretim kesinleşmiş değildir.':`Ortalama güç ${fmt(P)} W, yani saniyede ${fmt(P)} joule.`;
 case 'reactive':return Math.abs(Q)<1e-8?'Net Q sıfıra yakın: bu durum tek tek L/C alanlarında enerji alışverişi olmadığını kanıtlamaz.':`|Q|=${fmt(Math.abs(Q))} var, alan alışverişinin ölçüm bileşeni; aktif iş hızı P ile farklı büyüklüktür.`;
 case 'apparent':return S>1e-9?`P/S = ${fmt(P,3)} / ${fmt(S,3)} = ${fmt(P/S,3)}. √(P²+Q²) = ${fmt(Math.hypot(P,Q))} VA; sinüzoidal modelde S ile karşılaştır.`:'S=0: P/S bölümü tanımsız.';
 case 'frequency':return a.frequencyHz>0?`T=1/f=${fmt(1000/a.frequencyHz,3)} ms; her periyot bu süreye karşılık gelir.`:'Geçerli periyot hesaplanamaz.';
 case 'energy':return Number.isFinite(a.energyWh)?(P>0&&S>1e-9?`Bu P sabit ve örnekler geçerliyse bir dakikada yaklaşık ${fmt(P/60,3)} Wh eklenir; bu bir tahmin, mevcut E ise sayaç değeridir.`:'İleri aktif güç yok; ithal enerji artışı beklenmez.'):'Yükün kendi birikimli enerji sayacı yok.';
 case 'polarity':return P< -1e-8?'P ve Q birlikte yön değiştirebilir; işaretlerden önce L/N ve S1/S2 referansını kontrol et.':'Bu ölçümde P negatif değil; bağlantıların fiziksel uygunluğu yalnız bundan çıkarılamaz.';
 case 'load':return kind==='energy-training-load'?`Ayarlı nominal S=${fmt(Number(c.apparentPowerVA??230))} VA, PF=${fmt(Number(c.powerFactor??1),3)}; gerçek S=${fmt(S)} VA. Nominal değer ile gerçek çözülen değeri karşılaştır.`:'Analizör yalnız gerçek çözümü gösterir; eğitim yükü ayarlarını yük seçildiğinde incele.';
 default:return '';
 }
}
function triangle(p){
 if(!p||![p.P,p.Q,p.S].every(Number.isFinite)||p.S<=1e-9)return null;
 const scale=100/Math.max(Math.abs(p.P),Math.abs(p.Q),p.S,1e-9);
 return {x:170+p.P*scale,y:124-p.Q*scale,angle:Math.atan2(p.Q,p.P)*180/Math.PI};
}
function mount(host){
 const doc=host.ownerDocument,make=(tag,t,cls)=>{const x=doc.createElement(tag);if(t!=null)x.textContent=t;if(cls)x.className=cls;return x};
 const section=make('section',null,'dts-teach30 dts-teach29');
 const h=make('h2','Enerji ölçümünü öğren'),head=make('div',null,'dts-teach29-head'),close=make('button','Kapat','dts-teach29-jump');close.type='button';head.append(h,close);section.append(head,make('p','Önce prensibi öğren, sonra sanal deney yap ve gerçek model sonucunu yorumla. Açıklama devreyi değiştirmez.'));
 const controls=make('div',null,'dts-teach29-controls'),select=make('select'),depth=make('select');select.setAttribute('aria-label','Enerji öğrenme konusu');depth.setAttribute('aria-label','Enerji anlatım seviyesi');
 for(const [i,t] of ['Temel · 9. sınıf','Teknik','İleri mühendislik'].entries()){const o=make('option',t);o.value=String(i);depth.append(o)}
 function label(t,e){const l=make('label',t);l.append(e);return l}
 controls.append(label('Konu',select),label('Seviye',depth));section.append(controls);
 const title=make('h3'),intro=make('p',null,'dts-teach30-principle'),live=make('div',null,'dts-teach29-live dts-teach30-live');section.append(title,intro,make('h4','Şu an ne oluyor?'),live);
 const graph=make('div',null,'dts-teach30-graph');graph.innerHTML='<svg viewBox="0 0 340 248" role="img" aria-label="İşaretli gerçek P Q S güç üçgeni"><path d="M40 124H300 M170 20V228" stroke="#9cb4c9" fill="none"/><text x="295" y="114" fill="#ffcf78">+P</text><text x="40" y="114" fill="#ffcf78">−P</text><text x="180" y="22" fill="#81dfb0">+Q</text><text x="180" y="230" fill="#81dfb0">−Q</text><path data-triangle-p stroke="#ffcf78" stroke-width="4" fill="none"/><path data-triangle-q stroke="#81dfb0" stroke-width="4" fill="none"/><path data-triangle-s stroke="#7dc6ff" stroke-width="3" fill="none"/></svg><p data-triangle-label></p><small>Yatay sarı: P (W) · düşey yeşil: Q (var) · mavi köşegen: S (VA). Eşit, otomatik ölçek; referans işaretleri korunur.</small>';section.append(graph);
 const grid=make('div',null,'dts-teach29-grid'),fields={};
 for(const [k,t] of [['visual','Görseli nasıl okuyacaksın?'],['change','Değer değişirse neden değişir?'],['experiment','Deney: önce tahmin et, sonra gözle'],['industry','Endüstride nerede kullanılır?'],['misconception','Sık yapılan yanlış / güvenlik']]){const a=make('article'),v=make('p');a.append(make('h4',t),v);grid.append(a);fields[k]=v}
 section.append(grid);host.append(section);
 let kind='',c=null,running=false,chosen='',last='';
 const ids=()=>groups[kind]||[];
 function update(){const r=reading(c,kind,running),extra=explainTopic(chosen,c,kind,running),text=r.text+(extra?' '+extra:'');if(text!==last){live.textContent=text;last=text}const g=triangle(r.power);graph.hidden=!g;if(g){graph.querySelector('[data-triangle-p]').setAttribute('d',`M170 124H${g.x}`);graph.querySelector('[data-triangle-q]').setAttribute('d',`M${g.x} 124V${g.y}`);graph.querySelector('[data-triangle-s]').setAttribute('d',`M170 124L${g.x} ${g.y}`);graph.querySelector('[data-triangle-label]').textContent=`Ölçüm referansında φ=${fmt(g.angle,1)}° · S=${fmt(r.power.S)} VA`;}}
 function render(){const t=topics.find(x=>x.id===chosen);if(!t)return;title.textContent=t.title;intro.textContent=t[['basic','technical','advanced'][Number(depth.value)]||'basic'];for(const k in fields)fields[k].textContent=t[k];update()}
 select.addEventListener('change',()=>{chosen=select.value;render()});depth.addEventListener('change',render);close.addEventListener('click',()=>{const el=host.parentElement;if(el?.tagName==='DETAILS'){el.open=false;el.querySelector('summary')?.focus()}});
 return {sync(component,k,run){c=component;running=run;if(kind!==k){kind=k;select.replaceChildren();for(const id of ids()){const o=make('option',topics.find(t=>t.id===id).title);o.value=id;select.append(o)}chosen=ids()[0]||'';select.value=chosen;render()}else update()},select(id){if(!ids().includes(id))return false;chosen=id;select.value=id;render();return true},clear(){c=null;running=false;update()}};
}
const api={topics,groups,reading,explainTopic,triangle,mount};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSTeach30=api;
})(typeof window==='undefined'?globalThis:window);
