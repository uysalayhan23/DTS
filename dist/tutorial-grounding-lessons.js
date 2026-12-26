(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('Topraklama dersleri yüklenmedi');
 const id=n=>'installation-grounding-outline-'+String(n).padStart(3,'0');
 const basic=['supply-1p','terminal-pe','bar-pe','ground'];
 const bond=['bar-pe','terminal-pe','ground'];
 const wired=['supply-1p','bar-pe','terminal-pe','socket-power','ground'];
 const safe='Yalnız sanal inceleme. Gerçek tesisatta montaj, enerji kesme, gerilimsizlik doğrulaması ve testler yetkili uzman tarafından uygulanır. PE iletkenini deneme amacıyla gerçek tesisattan ayırma.';
 const rows=[
 {n:15,types:['tutorial-lightning-protection','ground'],goal:'Yıldırımdan korunma ile elektrik tesisatının koruma topraklamasını ayırt edebilmek.',
  text:'Dış yıldırımdan korunma sistemi, yakalama ucu, iniş iletkeni ve topraklama düzeni ile yıldırım akımına tasarlanmış bir yol sağlar. Yıldırımı engellemez. PE koruma iletkeni ise cihazların elektriksel arızalarına karşı koruma düzeninin bir parçasıdır. İkisi farklı görevler üstlenir.',
  task:'Yıldırım akımının yapının dışındaki koruma yolunu ve cihaz gövdesindeki elektriksel arıza yolunu ayrı düşün.',
  evidence:'Yıldırım yakalama ucu → iniş iletkeni → topraklama düzeni. Cihaz gövdesi → PE → koruma düzeni. Bunlar kavramsal yollardır.',
  cause:'Yıldırımdan korunmanın neden sigorta veya kaçak akım korumasının görevini tek başına karşılamadığını açıkla.',
  question:'Dış yıldırımdan korunma sisteminin temel görevi hangisidir?',options:['Yıldırım oluşmasını engellemek','Yıldırım akımına tasarlanmış bir yol sağlamak','Cihazın normal nötr akımını taşımak'],answer:1,why:'Sistem yıldırımı ortadan kaldırmaz; etkilerini azaltmayı amaçlar.'},
 {n:16,types:basic,goal:'PE iletkeninin normal yük dönüşünden farklı olan koruma görevini açıklayabilmek.',
  text:'Faz ve nötr, bu tek fazlı örnekte normal yük akımının dolaştığı iletkenlerdir. PE, koruma düzeni için ayrılan iletkendir. Yalıtım arızasında gövdeye ulaşan arıza akımının güvenli biçimde kesilmesine katkıda bulunur. PE tek başına her arıza için güvenlik garantisi vermez.',
  task:'Metal gövdeli bir cihazın faz iletkeni gövdeye temas ederse hangi koruma yolunun önemli olacağını tahmin et.',
  evidence:'Kavramsal örnekte PE klemensi, bara ve topraklama sembolünü bul. Dersin çiziminde bunlar birbirine bağlanmamıştır.',
  cause:'PE iletkeninin kopuk olmasının koruma düzenini neden etkileyebileceğini açıkla.',
  question:'PE normal yük akımının dönüş iletkeni olarak kullanılabilir mi?',options:['Hayır, koruma için ayrılır','Evet, nötr yerine her zaman kullanılır','Yalnız lamba yüklerinde kullanılır'],answer:0,why:'Ayrı PE ve N olan düzenlerde PE normal yük dönüşü olarak tasarlanmaz.'},
 {n:17,types:basic,goal:'Topraklayıcı, topraklama iletkeni ve PE bağlantısının ilişkisini kavrayabilmek.',
  text:'Topraklayıcı, toprakla elektriksel bağlantı sağlayan iletken düzenidir. Topraklama iletkeni bu düzeni ana topraklama bağlantısına ulaştırır. Topraklama ve koruma iletkenleri arıza koşullarında dokunma gerilimini sınırlama ve korumanın çalışmasına katkı sağlar.',
  task:'Yalnız topraklama sembolü çizilmesiyle fiziksel toprak bağlantısı oluşup oluşmayacağını tahmin et.',
  evidence:'Görseldeki toprak sembolü ile PE klemensi ve barayı ayırt et. Bağlantı veya gerçek direnç değeri gösterilmemiştir.',
  cause:'Topraklama sembolünün niçin gerçek elektrot ve ölçüm kanıtının yerine geçmediğini anlat.',
  question:'Topraklama sembolü tek başına neyi kanıtlar?',options:['Elektrot direncinin sıfır olduğunu','Koruma her koşulda çalışır','Sadece şemadaki bağlantı amacını'],answer:2,why:'Fiziksel süreklilik ve tesisat uygunluğu ayrıca doğrulanmalıdır.'},
 {n:18,types:basic,goal:'Koruma, işletme ve işlevsel topraklamanın farklı amaçlarını ayırabilmek.',
  text:'Koruma topraklaması elektrik çarpması riskini azaltmaya katkı sağlar. İşletme topraklaması sistemin belirli noktalardaki potansiyel referansını düzenler. İşlevsel topraklama bir işlevin veya sinyal referansının gerektirdiği amaçla kullanılabilir. Yıldırımdan korunma düzeni de kendi tasarım koşullarıyla değerlendirilir.',
  task:'Metal gövdenin korunması ile bir ölçüm devresinin sinyal referansı aynı amaç mıdır?',
  evidence:'Örnek olarak cihaz gövdesini koruma, kaynak nötr noktasının referansını işletme, ölçekli sinyal referansını işlevsel amaçla eşleştir.',
  cause:'Tek bir toprak sembolüyle bütün işlevlerin doğrulanmış sayılamamasını açıkla.',
  question:'Cihazın erişilebilir metal gövdesinde elektrik çarpmasına karşı kullanılan düzen hangi amaca yöneliktir?',options:['İşlevsel sinyal referansı','Koruma topraklaması','Frekans ayarı'],answer:1,why:'Gövdenin korunması elektrik çarpmasına karşı koruma amacı taşır.'},
 {n:19,types:basic,goal:'Bina temel topraklamasının yapının topraklama düzenindeki yerini kavrayabilmek.',
  text:'Temel topraklama, uygun projelendirilmiş bir iletken düzeni ile yapı temelini topraklama sisteminin parçası yapabilir. Temelin malzemesi, yalıtım durumu, bağlantı noktaları ve korozyon koşulları tasarımı etkiler. Görselde gerçek temel örgüsü gösterilmemektedir.',
  task:'Temel bütünüyle yalıtımlıysa toprağa elektriksel temas koşullarının aynı kalıp kalmayacağını tahmin et.',
  evidence:'Örnek iki bina: biri toprakla temas eden temel, diğeri yalıtılmış temel. Aynı çözümün iki durumda otomatik olarak uygun olmadığına dikkat et.',
  cause:'Yapı ve zemin koşullarının topraklama tasarımını neden etkilediğini açıkla.',
  question:'Yapının temel yalıtımı değiştiğinde ne yapılmalıdır?',options:['Tasarımın uygunluğu yeniden değerlendirilir','Topraklama otomatik olarak aynı kalır','PE yerine nötr kullanılır'],answer:0,why:'Temas ve yapı koşulları topraklama düzeninin özelliklerini etkiler.'},
 {n:20,types:basic,goal:'Bina temelindeki süreklilik ve ana bağlantı noktasının önemini açıklayabilmek.',
  text:'Temel topraklama iletkeni ve bağlantı noktaları birlikte elektriksel bir yol oluşturur. Birleşimde kopukluk veya korozyon bulunması bu yolun davranışını etkileyebilir. Uygunluk, tasarım ve uzman ölçümleriyle değerlendirilir.',
  task:'İki temel bağlantı noktası arasındaki iletken yol koparsa ne değişir?',
  evidence:'Örnek süreklilik incelemesinde aynı iletken üzerinde düşük bağlantı direnci beklenebilir; açık yol kopukluk olasılığını düşündürür.',
  cause:'İletken sürekliliği ile toprağa yayılma direncinin neden ayrı ölçülmesi gerektiğini anlat.',
  question:'İki bağlantı noktası arasında süreklilik bulunması neyi tek başına kanıtlamaz?',options:['İletken yol bulunduğunu','İki nokta bağlantısının mümkün olduğunu','Toprağa yayılma direncinin ve korumanın uygunluğunu'],answer:2,why:'İletken sürekliliği, elektrodun toprakla etkileşim ölçümünden farklıdır.'},
 {n:21,types:basic,goal:'Temel topraklama düzeninin elemanlarını ve bağlantı görevlerini ayırt edebilmek.',
  text:'Temel topraklamasında iletkenler, uygun bağlantı elemanları ve ana topraklama bağlantı noktaları kullanılır. Uygun malzeme seçimi ve korozyon koşulları projenin özelliğine bağlıdır. Görseldeki PE barası ve klemens genel kavramları temsil eder, özel temel montajını göstermez.',
  task:'Bağlantı elemanı gevşerse iletkenin uzunluğu değişmese bile yolun güvenilirliği değişebilir mi?',
  evidence:'Kavramsal örnekte iletken, bağlantı noktası ve baranın görevlerini ayrı ayrı eşleştir.',
  cause:'Bir bağlantının mekanik sağlamlığı ile elektriksel sürekliliğini neden ayrı incelemek gerektiğini açıkla.',
  question:'Temel topraklama bağlantı elemanının uygunluğu neyle değerlendirilir?',options:['Yalnız rengiyle','Malzeme, tasarım, korozyon koşulları ve bağlantı kontrolüyle','Sadece iletkenin uzunluğuyla'],answer:1,why:'Bağlantının dayanımı ve sürekliliği birden fazla koşula bağlıdır.'},
 {n:22,types:basic,goal:'Temel topraklamasında gizli bağlantıların doğrulanması ve belgelendirilmesinin önemini öğrenebilmek.',
  text:'Temel içindeki bağlantılar yapı tamamlandıktan sonra erişilemez olabilir. Bu nedenle yetkili uygulayıcının proje ile karşılaştırma, süreklilik kontrolü ve kayıt işlemleri önemlidir. Görsel ders bu fiziksel kabulü gerçekleştirmez.',
  task:'Beton ve yapı işleri tamamlandığında gizli kalan bağlantı nasıl doğrulanabilir?',
  evidence:'Örnek belge: bağlantı yerleşim çizimi, fotoğraf ve uzman ölçüm kaydı. Bunların hiçbiri bu uygulamada fiziksel olarak üretilmemiştir.',
  cause:'Bağlantı belgesinin sonraki bakım ve hata araştırmasını neden kolaylaştırdığını açıkla.',
  question:'Gizli kalacak bağlantı için en anlamlı kanıt hangisidir?',options:['Proje, görüntü ve ölçüm kaydı','Yalnız malzemenin katalog ismi','Ekrandaki yeşil renk'],answer:0,why:'Bağlantı ve kontrol kayıtları, görünmeyen imalat hakkında izlenebilir kanıt sağlar.'},
 {n:23,types:['tutorial-conductor-cable','terminal-2'],goal:'Topraklama iletkeni bağlantısında süreklilik ve uygun bağlantı elemanı kavramını öğrenebilmek.',
  text:'Bağlantı elemanı iletkenler arasında amaçlanan elektriksel ve mekanik teması sağlar. Bu ders yalnız kablo ve genel klemensi temsil eder; gerçek elektrot veya ölçüm cihazı gösterilmemiştir.',
  task:'Temas noktası kopuksa iletken uçları arasında bir yol kalır mı?',
  evidence:'Elemanlar bağlı olmadığından ekran gerçek toprak ölçümü vermez. Varsayımsal kopuk birleşim açık yol oluşturur.',
  cause:'Bir klemensin tek başına topraklayıcı veya uygunluk kanıtı olmamasının nedenini açıkla.',
  question:'Bu ekranda kablo ve genel klemens görülmesi gerçek elektrot direncini gösterir mi?',options:['Hayır','Evet, her zaman 0 Ω','Evet, klemens boyuna göre'],answer:0,why:'Topraklayıcı ve gerçek ölçüm düzeneği bu görünümde bulunmaz.'},
 {n:24,types:basic,goal:'Temel topraklamasında iletken şeritler ve metal yapı elemanları arasındaki bağlantıların önemini kavramak.',
  text:'Projelendirilmiş temel topraklama düzeninde bağlantıların elektriksel sürekliliği, malzeme uyumu ve mekanik dayanımı değerlendirilir. Her çelik temasın uygun ve kalıcı bir topraklama birleşimi olduğu varsayılmaz. Ekrandaki malzemeler genel PE kavramını gösterir; galvanizli şerit ve inşaat demiri montajı temsil edilmemiştir.',
  task:'İki metal parça birbirine değiyorsa güvenilir bir bağlantı kesinleşir mi?',
  evidence:'Varsayımsal gevşek temas ile belgelenmiş bağlantıyı ayırt et. Ekranda şerit/armatür bağlantısı veya ölçümü yoktur.',
  cause:'Malzeme uyumu, süreklilik ve bağlantı kaydının neden birlikte değerlendirilmesi gerektiğini açıkla.',
  question:'Temel topraklama bağlantısında rastgele metal temas yeterli kanıt mıdır?',options:['Evet','Yalnız boyalı yüzeyde','Hayır, uygun tasarım ve doğrulama gerekir'],answer:2,why:'Geçici temas, mekanik ve elektriksel bağlantı özelliklerini tek başına kanıtlamaz.'},
 {n:25,types:bond,goal:'Eş potansiyel bağlantının erişilebilir metal bölümler arasındaki gerilim farkını azaltma amacını kavramak.',
  text:'Eş potansiyel bağlama, ilgili iletken bölümler arasında oluşabilecek potansiyel farkını azaltmayı amaçlar. Ana topraklama bağlantı noktası ve koruma iletkenleri bu düzenin parçaları olabilir. Gerçek arızada iletken empedansı, akım ve bağlantı düzeni önemlidir.',
  task:'Aynı anda erişilebilen iki metal bölümün potansiyelleri farklıysa hangi büyüklük önem kazanır?',
  evidence:'Örnek olarak A=12 V ve B=10 V kabul edilirse gerilim farkı 2 V olur. Değerler varsayımsaldır.',
  cause:'Potansiyel farkının azaltılmasının neden önemli olduğunu söyle; sıfır gerilim garantisi vermediğini de açıkla.',
  question:'Eş potansiyel bağlamanın temel amacı nedir?',options:['Motor hızını artırmak','İletken bölümler arasındaki potansiyel farkını azaltmak','Nötr akımını PE üzerinden geçirmek'],answer:1,why:'Bağlama, ilgili bölümler arasındaki gerilim farkını azaltmayı hedefler.'},
 {n:26,types:bond,goal:'PE barasının ortak bağlantı noktası görevini açıklayabilmek.',
  text:'PE barası koruma iletkenlerinin düzenli ve elektriksel olarak ortak bir noktaya bağlanmasını temsil eder. Bir dal bağlantısının kopması ilgili bölümün koruma yolunu kesebilir. Ortak bara görünümü tek başına bütün koruma koşullarının sağlandığını göstermez.',
  task:'Bara sağlamken tek bir dal iletkeni koparsa diğer dalların da mutlaka kopacağını düşünür müsün?',
  evidence:'Örnek yıldız bağlantıda A ve B dalları ortak baraya ayrı ayrı ulaşır. A dalı koparsa B dalının kendi yolu kalabilir.',
  cause:'Her dalın süreklilik kontrolünün neden ayrı önem taşıdığını açıkla.',
  question:'Tek bir PE dalı koparsa hangi sonuç beklenebilir?',options:['İlgili koruma yolu kesilebilir','Bütün cihazlar kesinlikle hızlanır','Faz ve nötr otomatik olarak değişir'],answer:0,why:'Bara bağlı olsa bile ilgili dalın kendi yolu açık olabilir.'},
 {n:27,types:wired,goal:'Sanal eş potansiyel bağlantıda PE yolunu takip edip kesik bağlantıyı belirleyebilmek.',
  text:'Sanal çizimde kaynak PE, baraya; bara da klemens üzerinden priz PE ucuna ve ayrı olarak topraklama sembolüne bağlanır. L ve N bağlı değildir; bu şema çalışan bir priz devresi değildir. Gerçek toprak direnci, dokunma gerilimi veya açma süresi bu çizimle ölçülmez.',
  task:'Priz PE ile bara arasında bir bağlantı eksikse ideal şemada koruma yolu kalır mı?',
  evidence:'Sanal terminal yolu: G1/PE → BPE/1; BPE/4 → XPE1/1; XPE1/2 → X1/PE. BPE/5 → PE1/PE, toprak bağlantısını temsil eder.',
  cause:'Prizin L ve N uçlarının boş olmasının neden normal yük akımı ve koruma testi anlamına gelmediğini açıkla.',
  question:'Bu sanal priz şemasında ne incelenebilir?',options:['Gerçek toprak direnci','PE terminal bağlantısının varlığı','Kesicinin fiziksel açma süresi'],answer:1,why:'Model ideal bağlantı yolunu gösterir. Gerçek koruma koşulları ayrı ölçüm gerektirir.'},
 {n:28,types:wired,goal:'Eş potansiyel bara temrininde PE yolu ile yanlış L/N bağlantısını ayırt edebilmek.',
  text:'Bu şema yalnız PE dağıtım yolunu inceler. Priz L ve N uçları bağlanmamıştır ve yük akımı modeli yoktur. İdeal potansiyel örneğinde A=1 V ve B=0,2 V ise büyüklük farkı 0,8 V olur; bu sayılar gerçek şemadan ölçülmemiştir.',
  task:'Sanal priz PE ucuna giden kablo koparsa G1/PE ile X1/PE arasındaki ideal yol açık mı kalır?',
  evidence:'Çizimde dört PE hattını izle. Kaynak PE ile priz PE arasındaki yol ve topraklama sembolüne giden dal ayrı kontrol edilir.',
  cause:'PE hattının L veya N ile yanlış bağlanmasının neden bu temrinin amaçlanan topolojisini bozduğunu anlat.',
  question:'Bu temrinde priz L ucu PE klemensine yanlış bağlanırsa ne olur?',options:['Doğru PE bağlantısı tamamlanır','Priz güvenli kabul edilir','Amaçlanan PE topolojisi bozulur'],answer:2,why:'Koruma iletkeni, faz veya normal nötr dönüşünün yerine kullanılmaz.'}
 ];
 const isWired=e=>e.n>=27;
 const edges=[['g1','PE','b1','1'],['b1','4','x1','1'],['x1','2','s1','PE'],['b1','5','e1','PE']];
 const edgeKey=(a,b)=>[a.c+'/'+a.p,b.c+'/'+b.p].sort().join('~');
 const expectedEdges=edges.map(e=>edgeKey({c:e[0],p:e[1]},{c:e[2],p:e[3]})).sort();
 const sameWires=p=>p.wires.length===4&&p.wires.every(w=>w.role==='PE')&&p.wires.map(w=>edgeKey(w.from,w.to)).sort().every((k,i)=>k===expectedEdges[i]);
 if(!rows.every(e=>{const l=L.byId[id(e.n)];return l?.kind===(isWired(e)?'wiring':'quiz')&&
  l.project.components.map(c=>c.typeId).join('|')===e.types.join('|')&&
  (isWired(e)?sameWires(l.project):l.project.wires.length===0);})){L._groundingRepair=false;return;}
 const roles={
 'tutorial-lightning-protection':'Yakalama ucu ve iniş iletkeni kavramını gösterir; sigorta veya RCD değildir.',
 'supply-1p':'L, N ve PE terminal ayrımını gösterir.',
 'terminal-pe':'Koruma iletkeni için bağlantı klemensini temsil eder.',
 'bar-pe':'Ortak PE bağlantı noktasını temsil eder.',
 'ground':'Şemadaki topraklama bağlantısını temsil eden semboldür; gerçek elektrot ölçümü değildir.',
 'tutorial-conductor-cable':'İletken kavramını temsil eder.',
 'terminal-2':'Genel bağlantı klemensini temsil eder; elektrot montajı için üretici uygunluğu kanıtı değildir.',
 'socket-power':'Prizin L, N ve PE uçlarını gösterir; bu örnekte yalnız PE çizilmiştir.'
 };
 for(const e of rows){
  const l=L.byId[id(e.n)],wiredLesson=isWired(e);
  const steps=['Tahmin et: '+e.task,'Örnek kanıt: '+e.evidence,'Neden-sonuç: '+e.cause,
   'Kendini değerlendir: Soruyu cevapla, gerekçeni söyle ve gerçek tesisat için hangi kanıtların eksik olduğunu belirt.'];
  l.summary=l.learningGoal=e.goal;l.explanation=e.text+(wiredLesson?'':' Bu bağlantısız görsel kavram dersinde elektriksel ölçüm yapılmaz.');
  l.safety=safe;l.beginnerSteps=steps.slice();
  l.quiz={question:e.question,options:e.options.slice(),answer:e.answer,why:e.why};
  l.materials=l.materials.map(m=>({...m,why:roles[m.typeId]||m.why}));
  l.practiceGuide={...l.practiceGuide,version:'practice-grounding-v1',heading:'Tahmin, bağlantı ve öz değerlendirme',
   method:wiredLesson?'virtual-circuit-check':'reference-only',virtualOnly:true,canonicalGraphUnchanged:true,
   physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,steps:steps.slice(),
   observations:[e.evidence,e.why,'Gerçek topraklama uygunluğu, ölçüm ve uzman denetimi açık kalır.']};
  l.pedagogyReview={...l.pedagogyReview,titleTopologyStatus:'REVIEW',physicalAcceptance:false,
   windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,groundingReview:'V1'};
 }
 L._groundingRepair=true;
})(typeof window==='undefined'?globalThis:window);
