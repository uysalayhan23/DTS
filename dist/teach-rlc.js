/* Energy29 — read-only teaching layer. Does not write project or change solver. */
(function(root){'use strict';
const topics= [
  {
    "id": "circuit",
    "title": "Akım yönü ve devrenin yolu",
    "basic": "Elektrik akımının oluşması için kaynak ile yük arasında kapalı bir yol gerekir. Alternatif akımda kaynak geriliminin işareti periyodik değişir; bu nedenle akımın yönü de değişebilir. Direnç, bobin ve kondansatör akıma farklı biçimde tepki verir.",
    "technical": "Konvansiyonel akım yönü pozitif yüklerin hareket yönü olarak tanımlanır. Seri devrede aynı dal akımı bütün elemanlardan geçer; paralelde akım düğümde kollara ayrılır ve Kirchhoff akım yasasına göre işaretli toplamı kaynak akımıdır.",
    "advanced": "Çözücü, RMS karmaşık dal akımlarından i(t)=√2·Re{I·exp(jωt)} örneklerini üretir. Bir telin yönü kayıtlı terminal yönüne göre işaretlenir; akımın işareti değişince ok 180° döner. Düğümde Σi(t)=0; bu, fazları farklı olan dallarda da geçerlidir.",
    "visual": "Okun yönü anlık konvansiyonel akımı, görünürlüğü ise akımın büyüklüğünü temsil eder. Sıfıra yakınken ok gizlenebilir. Okların yol üzerindeki hareketi yavaşlatılmış gösterimdir, elektron hızı değildir.",
    "change": "Seride R artarsa |Z| artar ve kaynak akımı azalır. Paralelde R kolunun akımı U/R ile azalır; toplam akımın değişimi diğer kolların fazına da bağlıdır.",
    "experiment": "Önce fazı 0° ve 180° konumuna al. Yönlerin ters döndüğünü gözle. Ardından devreyi aç; okların kaybolmasını ve akımın sıfıra yaklaşmasını incele.",
    "industry": "Tek fazlı motor yardımcı devresi ve AC filtre devrelerinde dal akımlarını yorumlamak.",
    "misconception": "Okların animasyon hızı, fiziksel elektron sürüklenme hızı veya frekans ölçümü değildir. Bilinmeyen akım ile hesaplanan sıfır aynı değildir."
  },
  {
    "id": "wave",
    "title": "Dalga şekli ve faz farkı",
    "basic": "Gerilim elektriksel itme etkisini, akım ise birim zamanda geçen yükü anlatır. Bir AC periyodunda değerler pozitif ve negatif olur. İki dalganın tepe noktalarının aynı anda oluşmaması faz farkıdır.",
    "technical": "Dirençte gerilim ile akım aynı fazdadır. Bobinde u=L·di/dt olduğundan akımın değişimi gerilime bağlıdır; ideal bobin akımı 90° geridedir. Kondansatörde i=C·du/dt olduğundan ideal kondansatör akımı 90° ileridedir. RLC bileşiminde net faz, reaktif etkilerin dengesinden oluşur.",
    "advanced": "u(t)=√2 U cos(ωt+φu), i(t)=√2 I cos(ωt+φi). φ=φu−φi, Q=UI sinφ. Pozitif φ endüktif; negatif φ kapasitif. Normalize eğriler ayrı ayrı kendi tepesine bölündüğü için genlik oranı vermez.",
    "visual": "Açık mavi eğri gerilim, turuncu eğri akım; düşey imleç aynı faz anındaki örnekleri gösterir. Yatay eksen 0–360° (bir periyot), düşey eksen boyutsuz normalize değerdir. Tepe aralığı faz farkıdır.",
    "change": "Seride C sabitken L artışı X_L−X_C değerini artırır; sistem kapasitiften endüktife geçebilir. Rezonansın iki yanında akım önce artıp sonra azalabileceğinden her zaman azalır denemez.",
    "experiment": "Seri RLC seç; L değerini değiştir. Tepe sırasının ve faz işaretinin değişimini takip et. Fazı elle ilerleterek aynı anda u ve i değerlerini oku.",
    "industry": "Motor, kontaktör bobini ve kompanzasyon panosunda gerilim-akım faz farkını anlamak.",
    "misconception": "Dalga çizgilerinin ekranda aynı yüksekliğe çıkması, volt ve amper büyüklüklerinin eşit olduğu anlamına gelmez."
  },
  {
    "id": "phasor",
    "title": "Dönen fazörler",
    "basic": "Bir dönen okun yatay izdüşümü, dalganın o andaki değerini anlatmak için kullanılır. Gerilim ile akım okları arasındaki açı, hangisinin önce tepeye ulaştığını gösterir.",
    "technical": "Her iki fazör aynı açısal hızla döner; aralarındaki açı kararlı hâlde sabittir. Akım gerilimden geride ise gerilim fazörü dönüş yönünde öndedir.",
    "advanced": "RMS fazörleri karmaşık sayılardır; U=|U|e^(jφu), I=|I|e^(jφi). Gerçek izdüşüm √2 ile çarpıldığında anlık değer elde edilir. φ=arg(U·I*). Sıfır akımın fazı tanımsızdır.",
    "visual": "Mavi ok gerilimi, turuncu ok akımı temsil eder. Daireye normalize uzunluklar açı okumayı kolaylaştırır; genlik karşılaştırması için RMS sayıları kullanılmalıdır.",
    "change": "Seri devrede X_L=2πfL ve X_C=1/(2πfC) birbirini dengelediğinde açı sıfıra yaklaşır. Paralel devrede denge iletkenlik/suseptans üzerinden oluşur.",
    "experiment": "Animasyonu durdur; faz sürgüsünü hareket ettir. Oklar birlikte dönse de aralarındaki açının değişmediğini gözle. L veya C'yi değiştir; açı değişimini incele.",
    "industry": "AC güç üçgeni, motor eşdeğer devresi ve fazör hesabı.",
    "misconception": "Fazör, dönen gerçek bir tel veya rotor değildir. Normalize ok uzunluğu gerçek V veya A değildir."
  },
  {
    "id": "power",
    "title": "RMS, güç ve güç faktörü",
    "basic": "RMS, AC'nin ısı etkisine eşdeğer DC büyüklüğüdür. Aktif güç işe veya ısıya dönüşür; reaktif güç enerji depolayan elemanlarla kaynak arasındaki alışverişi anlatır. Görünür güç tesisatın taşıdığı yükle ilişkilidir.",
    "technical": "Sinüzoidal gerilim ve akımda P=UI cosφ, Q=UI sinφ, S=UI, PF=P/S. Birimler W, var, VA; güç faktörü boyutsuzdur. Akım sıfırken güç faktörü ve faz tanımsızdır.",
    "advanced": "Kompleks güç S_complex=U·I* = P+jQ. |S_complex|=U_rms I_rms. İdeal C/L'nin periyot ortalama aktif gücü sıfır, Q işaretleri zıttır; R'nin ortalama gücü I²R'dir. Bu bağıntılar ideal sinüzoidal model içindir.",
    "visual": "RMS kartları ve analog ibreler anlık dalganın tepe noktası değil, etkili değeri gösterir. Faz/PF ibresi açıya göre konumlanır; sayısal PF ayrıca okunur. Otomatik skala değişebilir.",
    "change": "R sabitken reaktif dengenin iyileşmesi PF'yi 1'e yaklaştırır. Aynı aktif güç ve gerilim altında düşük PF daha yüksek akım gerektirir; bu deneyde aktif güç sabit tutulmadığı için doğrudan karşılaştırma yapma.",
    "experiment": "L/C dengesini değiştirirken Q işaretini, PF'yi ve akımı birlikte not et. Devreyi açınca PF'nin tanımsız olduğunu doğrula.",
    "industry": "Motor ve transformatör yüklerinde kablo boyutlandırma ve kompanzasyon.",
    "misconception": "Q, doğrudan tüketilen enerji değildir. PF=1 her zaman verim=1 anlamına gelmez."
  },
  {
    "id": "scope-lab",
    "title": "Osiloskop: kaynak gerilimi ve akım",
    "basic": "Osiloskop zaman içinde değişen bir büyüklüğü gösterir. Bu laboratuvarda bir iz gerilim, diğeri akım için ayrılmıştır; aynı anda okuma, faz farkını görmeye yarar.",
    "technical": "CH1 kaynak gerilimi V, CH2 kaynak akımı A olarak gösterilir. Her kanal kendi ölçeğinde çizilir. Bir periyot 50 Hz'de 20 ms'dir. Zaman penceresini büyütmek sinyali değiştirmez, daha fazla periyodu görünür kılar.",
    "advanced": "Sinüzoidal sinyalde tepeden tepeye değer 2√2·RMS; faz farkı Δφ=360° f Δt (zaman farkının yönüne dikkat). Bu laboratuvarın normalize izleri gerçek bir cihazın ortak V/div ölçeğini temsil etmez.",
    "visual": "Yeşil CH1 gerilim, açık mavi CH2 akım, sarı kesikli çizgi hareketli imleçtir. Alttaki Vrms/Vpp ve Arms/App değerleri farklı birimlerdedir; CH2 bir akım gözlemidir.",
    "change": "Periyot seçimi 1, 2 veya 4 yapılınca yalnız zaman penceresi değişir. Kanalı gizlemek devreyi açmaz ve çözücünün sonucunu etkilemez.",
    "experiment": "CH2'yi kapatıp aç; RMS değerinin değişmediğini kontrol et. Pencereyi dört periyoda çıkar; tepe sayısını ve faz farkını incele.",
    "industry": "Akım probu ve osiloskopla periyodik yüklerin karşılaştırılması (burada ideal sanal gözlem).",
    "misconception": "Gerçek osiloskop girişine akım doğrudan bağlanmaz; uygun akım probu gerekir. Buradaki CH2 gerçek cihaz bağlantısı değildir."
  },
  {
    "id": "scope-main",
    "title": "İki kanallı diferansiyel osiloskop",
    "basic": "Her kanal seçtiğin iki terminal arasındaki gerilimi gösterir. Bir probun artı ve eksi ucunu seçmeden hangi gerilimin ölçüldüğü belli olmaz.",
    "technical": "CH1 ve CH2 ayrı gerilim farklarını izler. + ve − yer değiştirirse gerilimin işareti tersine döner. Dikey V/div ölçeği ve ofset çizimin yerini, ms/div yatay zaman penceresini belirler; elektriksel devreyi değiştirmez.",
    "advanced": "U_CH=U_+−U_−. RMS genlik |U_CH|, Vpp=2√2|U_CH|. İki kanalın fazı tanımlıysa Δφ=arg(U_CH2)−arg(U_CH1), gecikme Δt=−Δφ/(360°f). Yüzer veya bilinmeyen uç için sonuç yayınlanmaz.",
    "visual": "CH1/CH2 renkleri panel etiketlerinde gösterilir. Artı/eksi prob çizgileri yalnız sanal gözlem bağlantısıdır. Izgara 10 yatay ve 8 dikey bölmedir; kırpılan iz gerçek genliğin küçüldüğü anlamına gelmez.",
    "change": "V/div küçülürse iz büyür ve ekrana sığmayabilir. Ofset iz konumunu değiştirir. Otomatik ölçek gösterimi sığdırmaya çalışır, ölçülen RMS'yi değiştirmez.",
    "experiment": "Bir kanalda kaynak L/N uçlarını seç. Sonra uçları ters çevir ve fazı karşılaştır. Zaman tabanını değiştirip RMS'nin aynı kaldığını gözle.",
    "industry": "İki nokta arasındaki gerilim farkı ve faz ilişkisi incelemesi; sahada uygun izole/diferansiyel prob gerekir.",
    "misconception": "Bu simülasyon yalıtılmış, yüklemesiz sanal gözlemdir. Gerçek şebekede toprak klipsi rastgele terminale bağlanmaz. Bilinmeyen ölçüm 0 V değildir."
  },
  {
    "id": "resistor",
    "title": "Dirençte ısı ve aktif güç",
    "basic": "Direnç elektrik enerjisini ısıya dönüştürür. Akım yönü değişse de ısınma devam edebilir, çünkü enerji harcaması yön işaretine değil akımın büyüklüğüne bağlıdır.",
    "technical": "u=Ri, p=ui=Ri². İdeal dirençte gerilim ve akım birlikte işaret değiştirir, çarpımları negatif olmaz. RMS akım için ortalama güç P=RI².",
    "advanced": "i(t)=√2 I cosωt ise p(t)=RI²(1+cos2ωt). Güç iki kat frekansta salınır; ortalaması RI². Görsel alan sıcaklık termal dinamiğini değil, normalize anlık gücü temsil eder.",
    "visual": "Turuncu ısı etkisi ve direnç çubuğu anlık güce göre parlaklık/genişlik değiştirir. W sayısı anlık gücü verir; sıcaklık °C değildir.",
    "change": "Seride R artışı akımı düşürür; R üzerindeki güç R ve I birlikte değiştiği için her zaman aynı yönde değişmez. Paralelde ideal sabit gerilim altında P=U²/R azalır.",
    "experiment": "Fazı elle gezdir; akım sıfırdan geçerken ısı göstergesinin zayıfladığını gözle. Akım yönü ters dönse de p'nin negatif olmadığını doğrula.",
    "industry": "Frenleme direnci, ısıtıcı ve güç direncinin güç kaybını anlamak.",
    "misconception": "Parlaklık gerçek yüzey sıcaklığı veya güvenli güç derecesi değildir."
  },
  {
    "id": "capacitor",
    "title": "Kondansatörde elektrik alanı",
    "basic": "Kondansatör iki iletken plaka arasına elektrik alanında enerji depolar. Şarj olurken kaynak enerji verir; boşalırken depolanan enerjinin bir kısmı devreye döner.",
    "technical": "q=Cu, i=C·du/dt. Gerilim en hızlı değişirken akım büyüktür. Elektrik alanı gerilimle ilişkili; enerji W_C=½Cu² olduğundan işaret değişse de depolanan enerji negatif olmaz.",
    "advanced": "İdeal C'de Z_C=1/(jωC)=−j/(ωC). Sinüzoidal u için akım 90° ileridedir. p_C=d(½Cu²)/dt=ui; pozitif p depolama, negatif p geri verme. Ortalama aktif güç sıfırdır.",
    "visual": "Mavi alanın parlaklığı ve enerji çubuğu normalize W_C'ye göre değişir; +/− plaka işaretleri anlık gerilim polaritesidir. mJ enerji, W anlık alışveriştir.",
    "change": "C artınca X_C azalır. Sabit gerilimli paralel kolda akım artar; seride tüm devrenin empedansı değişir, akımın yönünü tek başına C ile yorumlama.",
    "experiment": "Fazı durdurup plaka işareti ve mJ değerini izle. p_C işaretinin değişmesini, enerji büyüklüğünün sıfırdan aşağı inmediğini kontrol et.",
    "industry": "Kompanzasyon kondansatörleri ve AC filtreler.",
    "misconception": "Kondansatörden ideal dielektrik boyunca iletim akımı geçiyor gibi düşünülmemeli; plakalardaki yük değişimi devre akımını oluşturur."
  },
  {
    "id": "inductor",
    "title": "Bobinde manyetik alan",
    "basic": "Bobin akım geçtiğinde manyetik alan oluşturur. Akım değişmeye çalıştığında bobin bu değişime karşı koyan gerilim üretir. Enerji alanda depolanır ve devreye dönebilir.",
    "technical": "u=L·di/dt. Akım en büyükken ideal bobin gerilimi sıfıra yaklaşır. W_L=½Li², depolanan enerji akım işaretinden bağımsızdır.",
    "advanced": "Z_L=jωL. İdeal bobinde akım gerilimden 90° geridedir. p_L=d(½Li²)/dt=ui; pozitif p alan enerjisini artırır, negatif p azaltır. Nüve doyumu ve kayıplar bu ideal modelde yoktur.",
    "visual": "Yeşil manyetik alanın parlaklığı ve enerji çubuğu normalize W_L'yi temsil eder. Akım yönü ters dönse de enerji pozitif kalır. mJ ve W değerleri farklı fiziksel büyüklüklerdir.",
    "change": "L artınca X_L artar. Sabit gerilimli paralel bobin kolunda akım azalır; seride rezonansa yaklaşma veya uzaklaşma nedeniyle sonuç değişebilir.",
    "experiment": "Fazı 180° kaydır ve alan enerjisini karşılaştır. L değiştirip Q ve kaynak akımını izle; depolama/geri verme işaretlerini oku.",
    "industry": "Kontaktör bobini, motor sargısı, reaktör ve endüktif filtreler.",
    "misconception": "Yeşil çizgiler gerçek akı dağılımı veya Tesla ölçümü değildir; ideal depolama enerjisinin görsel temsilidir."
  }
];
const levels=['basic','technical','advanced'];
const mainVisual={
 circuit:'Kablo üzerindeki oklar anlık konvansiyonel akımın işaretini gösterir. Sıfıra yakınken gizlenir. Okların hareket hızı fiziksel elektron hızı değildir.',
 wave:'Ana editörün açık mavi U ve turuncu I izleri ayrı normalize edilir. İmleç anlık U/I sayılarıyla aynı faz konumunu gösterir; düşey genlikler ortak volt/amper ölçeği değildir.',
 phasor:'Ana editörde faz açısı φ sayısal olarak ve U/I izlerinde görülür. Dönen fazör çizimi ayrı RLC laboratuvarındadır; bu açıklama açıyı yorumlamak içindir.',
 power:'Ana editörün iki RMS ibresi U ve I için otomatik ölçeklenir. P/Q/S satırı üç güç değerini, PF/φ satırı güç faktörü ve fazı bildirir.',
 resistor:'Ana editör, ilgili dirençlerin anlık gücünü öğretici yorumda sayısal olarak verir. Turuncu ısı alanı ve enerji çubuğu ayrı RLC laboratuvarında görülür.',
 capacitor:'Ana editörde öğretici yorum anlık gerilim, akım ve depolanan enerjiyi sayısal gösterir. Elektrik alanı ve plaka işaretleri ayrı RLC laboratuvarında çizilir.',
 inductor:'Ana editörde öğretici yorum anlık akım ve manyetik enerji değerini sayısal gösterir. Yeşil alan çizgileri ayrı RLC laboratuvarındadır.'
};
const mainExperiment={
 circuit:'RUN durumunda animasyonu duraklat, fazı 0° ve 180° yap. Kablo yönünü karşılaştır. Kablo değiştirmek için önce STOP kullan.',
 wave:'Faz sürgüsünü hareket ettir, anlık U/I değerini oku. L/C değerlerini değiştirmek için mevcut güvenli parametre düzenleme akışını kullan.',
 phasor:'φ değerini oku. RLC laboratuvarı bağlantısı görünüyorsa aynı değerlerle dönen fazör deneyini aç.',
 power:'RMS ibreleri ve P/Q/S değerlerini birlikte oku. Farklı RLC değerlerini güvenli düzenle ve simülasyonu yeniden çalıştır.',
 resistor:'Fazı 0°–360° arasında değiştirip öğretici yorumdaki p değerini oku; negatif olup olmadığını kontrol et.',
 capacitor:'Fazı değiştir; öğretici yorumda mJ ve p işaretini karşılaştır.',
 inductor:'Fazı değiştir; öğretici yorumda akımın işareti değişse de mJ değerinin negatif olmadığını gözle.'
};

const fmt=(x,d=2)=>Number.isFinite(x)?x.toFixed(d).replace('.',','):'—';
function live(id,m,s,theta,topology){
 if(!m||!s)return 'Doğrulanmış sonuç yok. Görüntüdeki boş değer sıfır ölçüm değildir.';
 const mag=v=>Math.hypot(...v), phase=s.phaseDeg, current=mag(m.input), voltage=mag(m.voltage);
 const nature=!Number.isFinite(phase)?'Akım yok: faz ve PF tanımsız.':Math.abs(phase)<.1?'Net faz farkı sıfıra yakın.':phase>0?'Akım gerilimden geride (endüktif).':'Akım gerilimden ileride (kapasitif).';
 const hz=m.frequencyHz;
 const base=`Kaynak ${fmt(voltage)} V RMS · ${fmt(current,3)} A RMS · ${nature}`;
 const c=m.elements.find(e=>e.kind==='capacitor'),l=m.elements.find(e=>e.kind==='reactor');
 const w=2*Math.PI*hz,xc=c&&c.value>0?1/(w*c.value):null,xl=l&&l.value>0?w*l.value:null;
 const react=Number.isFinite(xc)&&Number.isFinite(xl)?` X_L=${fmt(xl)} Ω, X_C=${fmt(xc)} Ω. ${topology==='series'?'Seri net reaktans X_L−X_C='+fmt(xl-xc)+' Ω.':topology==='parallel'?'Paralel net suseptans 1/X_C−1/X_L='+fmt(1/xc-1/xl,5)+' S.':''}`:'';

 if(id==='circuit')return `${topology==='series'?'Seri: tek akım yolu. ':topology==='parallel'?'Paralel: ayrı dal akımları. ':''}Faz ${fmt(theta*180/Math.PI,0)}°; i = ${fmt(s.i,3)} A. ${Math.abs(s.i)<1e-8?'Kaynak akımı bu anda sıfıra yakın; bu tek başına açık devre kanıtı değildir.':s.i>0?'Kaynak akımı L terminalinden çıkış yönünde.':'Kaynak akımı referans çıkış yönüne ters.'}`;
 if(id==='wave'||id==='phasor')return `${base} φ = ${fmt(phase,1)}°. Anlık u=${fmt(s.u)} V, i=${fmt(s.i,3)} A.${react}`;
 if(id==='power')return `P=${fmt(s.P)} W; Q=${fmt(s.Q)} var; S=${fmt(s.S)} VA; PF=${fmt(s.pf,3)}. ${nature}${react}`;
 if(id==='scope-lab')return `CH1 ${fmt(voltage)} Vrms / ${fmt(2*Math.SQRT2*voltage)} Vpp; CH2 ${fmt(current,3)} Arms / ${fmt(2*Math.SQRT2*current,3)} App. Periyot ${fmt(1000/hz)} ms.`;
 if(id==='scope-main')return `Kaynak referansı: ${fmt(voltage)} Vrms, ${fmt(hz,1)} Hz. Bu değer CH1 veya CH2 seçili terminal ölçümü değildir; kanal sonuçlarını aşağıdaki osiloskopta oku.`;
 const kind={resistor:'resistor',capacitor:'capacitor',inductor:'reactor'}[id];
 if(kind){const es=s.elements.filter(e=>e.kind===kind);if(!es.length)return 'Bu devrede ilgili eleman yok; örnek açıklama geçerlidir, canlı değer üretilmez.';
 return es.map((e,i)=>`${es.length>1?'Eleman '+(i+1)+': ':''}u=${fmt(e.v)} V, i=${fmt(e.a,3)} A, p=${fmt(e.power)} W${kind==='resistor'?' (ısıya dönüşen anlık güç)':`; W=${fmt(e.energy*1000)} mJ — ${e.power>1e-7?'enerji depoluyor':e.power< -1e-7?'enerjiyi geri veriyor':'anlık alışveriş yok'}`}`).join(' | ');}
 return base;
}
function mount(host,mode){
 if(!host)return null;
 const doc=host.ownerDocument, available=topics.filter(t=>mode==='main'?t.id!=='scope-lab':t.id!=='scope-main');
 let selected=available[0],level=0,state=null,lastText='';
 const create=(tag,text,cls)=>{const el=doc.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el};
 const section=create('section',null,'dts-teach29');section.setAttribute('aria-label','Öğretici anlatım');
 const heading=create('h2','Önce öğren, sonra deney yap');
 if(mode==='main'){const head=create('div',null,'dts-teach29-head'),close=create('button','Kapat','dts-teach29-jump');close.type='button';close.addEventListener('click',()=>{const d=host.parentElement;if(d?.tagName==='DETAILS'){d.open=false;d.querySelector('summary')?.focus()}});head.append(heading,close);section.append(head)}else section.append(heading);
 section.append(create('p','Konu ve eğitim seviyesini seç. Açıklama gerçek çözücü değerlerini okur; devreyi değiştirmez.'));
 const controls=create('div',null,'dts-teach29-controls'), topic=create('select'), depth=create('select');
 topic.setAttribute('aria-label','Öğrenme konusu');depth.setAttribute('aria-label','Anlatım seviyesi');
 for(const t of available){const o=create('option',t.title);o.value=t.id;topic.append(o)}
 for(const [i,t] of ['Temel · 9. sınıf','Teknik','İleri mühendislik'].entries()){const o=create('option',t);o.value=String(i);depth.append(o)}
 const label=(title,el)=>{const l=create('label',title);l.append(el);return l};
 controls.append(label('Konu',topic),label('Seviye',depth));section.append(controls);
 const title=create('h3'), intro=create('p',null,'dts-teach29-principle'), livebox=create('div',null,'dts-teach29-live');
 livebox.setAttribute('aria-label','Canlı çözümün yorumu'); // not aria-live: avoid 30/60Hz announcements
 section.append(title,intro,create('h4','Şu an ne oluyor?'),livebox);
 const grid=create('div',null,'dts-teach29-grid'), fields={};
 for(const [key,labelText] of [['visual','Görseli nasıl okuyacaksın?'],['change','Değer değişirse neden değişir?'],['experiment','Deney: önce tahmin et, sonra gözle'],['industry','Endüstride nerede kullanılır?'],['misconception','Sık yapılan yanlış']]){const block=create('article');const p=create('p');block.append(create('h4',labelText),p);grid.append(block);fields[key]=p}
 section.append(grid);host.append(section);
 function update(){if(mode==='main'&&host.parentElement?.tagName==='DETAILS'&&!host.parentElement.open)return;const text=state?live(selected.id,state.m,state.s,state.theta,state.topology):'Simülasyonu başlat veya deney değerini seç.';if(text!==lastText){livebox.textContent=text;lastText=text}}
 function render(){title.textContent=selected.title;intro.textContent=selected[levels[level]];for(const k in fields)fields[k].textContent=(mode==='main'&&k==='visual'&&mainVisual[selected.id])||(mode==='main'&&k==='experiment'&&mainExperiment[selected.id])||selected[k];update()}
 if(mode==='main')host.parentElement?.addEventListener('toggle',update);topic.addEventListener('change',()=>{selected=available.find(t=>t.id===topic.value)||available[0];render()});depth.addEventListener('change',()=>{level=Number(depth.value);if(!levels[level])level=0;render()});render();
 return {select(id){const t=available.find(x=>x.id===id);if(!t)return false;selected=t;topic.value=id;render();heading.tabIndex=-1;heading.focus();heading.scrollIntoView({block:'start'});return true},sync(m,s,theta,topology){state={m,s,theta,topology};update()},clear(){state=null;update()}};
}
const api={topics,live,mount};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSTeach29=api;
})(typeof window==='undefined'?globalThis:window);
