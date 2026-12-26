(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('Topraklama devam dersleri yüklenmedi');
 const id=n=>'installation-grounding-outline-'+String(n).padStart(3,'0');
 const clone=v=>JSON.parse(JSON.stringify(v));
 const basic=['supply-1p','terminal-pe','bar-pe','ground'];
 const safe='Yalnız sanal inceleme. Gerçek tesisatta montaj, enerji kesme, gerilimsizliğin doğrulanması ve ölçümler yetkili uzman tarafından yapılır. Gerçek PE hattını deneme için ayırma.';
 const rows=[
 [29,basic,'Kolon, linye ve sorti boyunca PE yolunu kavramak.',
 'Kolon hattı dağıtım noktalarına, linye ilgili son devreye, sorti ise son kullanım noktasına uzanan bölümleri anlatır. Koruma yolu, cihazın erişilebilir iletken gövdesinden PE bağlantı düzenine kadar süreklilik gerektirir.',
 'Bir bölümde PE kesilirse uçtaki cihazın koruma yolu kalır mı?',
 'Şematik örnek: ana PE bağlantısı → kolon PE → linye PE → sorti PE → cihaz PE. Ekrandaki elemanlar bu hattın tümünü çizmez.',
 'Bir kopukluğun kendisinden sonraki koruma yoluna etkisini açıkla.',
 'Bu dersin temel hedefi nedir?',['Motor yönünü değiştirme','Koruma iletkeninin dağıtım yolunu izleme','Nötrü PE ile değiştirme'],1,'PE sürekliliği ile dağıtımın güç beslemesi farklı görevlerdir.'],
 [30,basic,'Kolon PE hattını faz ve nötr ile karıştırmadan tanımlamak.',
 'Kolon PE hattı koruma düzeninin bir bölümüdür; normal çalışma akımının dönüş yolu N ile aynı görevde değildir. Bu ders ayrı PE, L ve N terminal kavramlarını gösterir.',
 'Bir cihaz çalışıyorsa PE yolunun da kesin sağlam olduğunu söyleyebilir misin?',
 'Varsayımsal cihaz normal L/N devresinde çalışırken PE yolu kopuk olabilir.',
 'Normal çalışma ile koruma yolunun farklı olmasını açıkla.',
 'Cihazın çalışması PE sürekliliğini kanıtlar mı?',['Hayır, ayrı doğrulama gerekir','Evet, kesinlikle','Yalnız cihaz hızlıysa'],0,'Yük akımı ve koruma hattı farklı işlevlere sahiptir.'],
 [31,basic,'PE hattında süreklilik, uygunluk ve tanımlamanın önemini öğrenmek.',
 'PE hattının kimliği, kesintisizliği, uygun iletken seçimi ve bağlantı dayanımı önemlidir. Kesit ve malzeme gerçek tesisin tasarım koşullarına bağlıdır; ekrandan uygunluk sonucu çıkarılamaz.',
 'Bir iletkenin yalnız rengine bakarak bağlantısının sağlam olduğunu anlayabilir misin?',
 'Örnek: aynı görünen A bağlantısı sağlam, B bağlantısı gevşek olabilir; gözlem tek başına ölçüm değildir.',
 'Kimlik ve elektriksel süreklilik kanıtlarını ayır.',
 'Yeşil PE gösterimi tek başına neyi kanıtlamaz?',['Şemadaki PE kimliğini','Gerçek bağlantının sürekliliğini','Çizimin bir sembol olduğunu'],1,'Renk tanımlama sağlar, fiziksel süreklilik ölçmez.'],
 [32,basic,'Koruma yolunu bozan yanlış bağlantıları fark etmek.',
 'PE hattına normal bir açma-kapama işlevi verilmez; faz, nötr ve koruma terminalleri amaçlarına göre ayrılır. Montaj uygunluğu yalnız sembollerle değil proje ve uzman doğrulamasıyla değerlendirilir.',
 'Bir sanal PE yoluna açık kontak eklenirse koruma yolu nasıl değişir?',
 'Varsayımsal açık kontak PE yolunu keser; bu ekranda böyle bir kontak bağlı değildir.',
 'PE hattının normal işletme anahtarı gibi kullanılmaması gerektiğini açıkla.',
 'PE hattına sıradan işletme anahtarı eklenmesi doğru mudur?',['Evet','Yalnız motor kapalıysa','Hayır'],2,'Koruma yolunun sürekliliği normal açma-kapama komutuna bağlı olmamalıdır.'],
 [33,['tutorial-conductor-cable','terminal-2'],'Kolon, linye ve sorti PE noktalarını ayrı ayrı tanımlamak.',
 'BPE, PE-K, PE-L ve PE-S ayrı sembolik bağlantı noktalarıdır; ET topraklama referansını gösterir. Bunlar bağlantısız kavram görselleridir, tamamlanmış bir tesisat veya süreklilik ölçümü değildir.',
 'PE-K ile PE-L arasında kablo yoksa bu çizim bir tamamlanmış bağlantı mıdır?',
 'Ekrandaki BPE, PE-K, PE-L, PE-S ve ET etiketlerini sırayla bul; hiçbir kablo çizilmemiştir.',
 'Bir noktanın adının PE olması ile gerçekten bağlı olması arasındaki farkı açıkla.',
 'Bu ekranda PE-K ve PE-L arasında süreklilik ölçülmüş müdür?',['Hayır, yalnız semboller var','Evet, aynı renk oldukları için','Evet, ET sembolü bulunduğu için'],0,'Ayrı semboller arasındaki elektriksel bağlantı veya fiziksel test gösterilmez.'],
 [34,basic,'Dağıtım panosunda PE barasının amacını anlamak.',
 'PE barası koruma bağlantıları için ortak bir noktadır. Uygun tasarımda ilgili iletken gövde bölümleri koruma düzenine bağlanır. N barası ve PE barasının görevleri aynı değildir.',
 'PE bara gövde bağlantısı kaybolduğunda faz ve nötr devresi çalışmaya devam edebilir mi?',
 'Örnek olarak L/N besleme yolu kapalı, PE gövde yolu açık olabilir. Ekranda gerçek pano gövdesi yoktur.',
 'Pano çalışıyor görünürken koruma yolunun neden ayrıca doğrulanması gerektiğini anlat.',
 'PE barasının görevi hangisidir?',['Normal nötr dönüşünü üstlenmek','Koruma bağlantıları için ortak nokta olmak','Motor hızını ayarlamak'],1,'PE barası koruma düzeninin parçasıdır.'],
 [35,basic,'Yalıtım arızasında gövde korumasının neden önemli olduğunu kavramak.',
 'Yalıtım arızasında erişilebilir metal gövde tehlikeli potansiyele gelebilir. PE yolu ve tasarlanmış koruma düzeni riski azaltmayı amaçlar; gerçek açma süresi bu modelden çıkarılamaz.',
 'Gövdeye varsayımsal faz teması olduğunda sağlam ve kopuk PE yolları aynı mıdır?',
 'Sanal düşünce deneyi: bağlı PE bir koruma yolu sunar; kopuk PE bu yolu keser. Ekran arıza akımı veya gerilim ölçmez.',
 'PE ile koruma cihazlarının neden birlikte değerlendirilmesi gerektiğini açıkla.',
 'PE sembolü görülünce koruma cihazının açma süresi bilinir mi?',['Evet','Sadece ekran yeşilse','Hayır'],2,'Sembol, fiziksel arıza akımı ve açma sürelerinin kanıtı değildir.'],
 [36,basic,'Pano koruma bağlantılarında görsel ve elektriksel kanıtı ayırmak.',
 'İlgili metal bölümlerin bağlanması, bağlantı kimliği, malzeme uygunluğu ve süreklilik proje ile birlikte değerlendirilir. Gerçek kapak, menteşe ve gövde bağlantıları ekranda temsil edilmez.',
 'Sadece bir metal menteşe görünce güvenilir elektriksel süreklilik kesinleşir mi?',
 'Varsayımsal boyalı/gevşek temas ile tasarlanmış ve doğrulanmış koruma bağlantısı farklıdır.',
 'Mekanik temasın tek başına elektriksel doğrulama olmamasını açıkla.',
 'Pano kapak bağlantısında uygunluk ne ile belirlenir?',['Proje ve uzman doğrulaması','Sadece parlak metal görünümü','Lamba rengi'],0,'Görsel temas, sürekliliğin ölçülmüş olduğunu göstermez.'],
 [37,['supply-3p','mcb-3p','bar-pe','ground'],'Üç faz besleme, kesici ve PE barasının farklı rollerini tanımak.',
 'Üç kutuplu kesici faz devrelerine aittir; PE barası ayrı koruma bağlantı noktasıdır. Bu temrin bağlantısız eleman tanıtımıdır; pano gövdesi, faz kabloları ve PE bağlantısı çizilmemiştir.',
 'Kesici kapalı veya açık olsa da PE hattının koruma görevi değişmeli mi?',
 'Besleme L1/L2/L3 terminallerini, kesici ve PE barasını ayırt et. Ekranda bunlara ait kablo yoktur.',
 'Faz kesicisinin PE sürekliliğinin yerine geçmemesinin nedenini belirt.',
 'Üç kutuplu kesici PE barasının yerine geçer mi?',['Evet','Hayır, farklı görevleri var','Yalnız bir fazda'],1,'Kesici faz devresi için, PE barası koruma bağlantıları içindir.'],
 [38,basic,'Makine gövdesi korumasını çalışma beslemesinden ayırmak.',
 'Koruma iletkeni bağlanması gereken cihazlarda PE, erişilebilir iletken gövdeye ait koruma düzeninin parçasıdır. Her cihazın koruma sınıfı ve üretici tasarımı aynı değildir. Görselde gerçek makine gövdesi yoktur.',
 'Motorun dönmesi gövde korumasının da doğrulandığı anlamına gelir mi?',
 'Örnek: L/N üzerinden çalışan bir yükün PE bağlantısı eksik olabilir.',
 'İşlev testi ile koruma testi arasındaki farkı söyle.',
 'Makine çalışıyorsa gövde PE bağlantısı kesin doğru mudur?',['Evet','Yalnız yavaş çalışıyorsa','Hayır'],2,'Normal yük çalışması koruma sürekliliğini göstermez.'],
 [39,basic,'Gövdeye yalıtım arızası ile PE kopukluğunun riskini ayırt etmek.',
 'Gövdeye yalıtım arızası ve koruma hattının kesik olması farklı durumlardır. Birlikte meydana gelmeleri tehlikeyi artırabilir. Bu kavram görselinde fiziksel arıza akımı hesaplanmaz.',
 'Bir PE kopukluğu normal çalışmada fark edilmeyebilir mi?',
 'Varsayımsal A: normal çalışan yük, sağlam PE. B: normal çalışan yük, kopuk PE. Çalışma görünümü aynı olabilir.',
 'Gizli koruma hatasının neden bağımsız doğrulama gerektirdiğini açıkla.',
 'Kopuk PE normal yük çalışmasında her zaman fark edilir mi?',['Hayır','Evet, motor kesin durur','Evet, sigorta kesin açar'],0,'PE normal yük akımının dönüş yolu olmadığı için kopukluk gizli kalabilir.'],
 [40,basic,'Cihazın PE terminali, besleme terminali ve uygunluk incelemesini ayırmak.',
 'Koruma iletkeni bağlantısı gereken cihazlarda doğru PE terminali ve üretici bilgisi önemlidir; L/N veya sargı terminali PE olarak kullanılmaz. Bu ekranda cihazın gerçek terminal geometrisi ve ölçümü yoktur.',
 'PE işaretli terminal ile motor sargı ucunun görevleri aynı mıdır?',
 'Örnek terminal adları: PE koruma, L/N besleme; motorlarda U1/U2 gibi sargı uçları bulunabilir.',
 'Yanlış terminal seçiminin sanal bağlantı amacını neden bozduğunu açıkla.',
 'Cihazın koruma terminalini nasıl ayırt edersin?',['Herhangi bir sargı ucuyla','PE işareti ve cihaz bilgisiyle','Kablo uzunluğuyla'],1,'Koruma terminali, çalışma beslemesi veya sargı terminalinden farklıdır.'],
 [41,['socket-power','terminal-pe','ground'],'Prizin PE, L ve N uçlarını tanımak ve ölçüm sınırını kavramak.',
 'Topraklı prizde PE kontağı koruma düzenine ayrılır. Bu bağlantısız ekran terminal tanıtımıdır; prizde gerçek enerji, kutuplama veya PE sürekliliği ölçülmez.',
 'Prizde PE sembolü görünüyorsa gerçek PE hattının bağlı olduğu kesin midir?',
 'Priz L, N ve PE uçlarını ekranda bul; PE klemensi ve toprak sembolü arasında çizilmiş kablo yoktur.',
 'Terminal tanıma ile gerçek süreklilik ve güvenlik testini ayır.',
 'Priz üzerindeki PE işareti fiziksel sürekliliği kanıtlar mı?',['Evet','Evet, yalnız üç uç varsa','Hayır'],2,'Terminal kimliği, fiziksel bağlantı ve doğrulama farklı kanıtlardır.']
 ];
 const motor=L.byId['motor-special-outline-017'],donor=L.byId['installation-grounding-src-03'];
 if(!rows.every(([n,types])=>{const l=L.byId[id(n)];return l?.kind==='quiz'&&l.project.wires.length===0&&l.project.components.map(c=>c.typeId).join('|')===types.join('|');}) ||
  motor?.kind!=='wiring'||motor.project.wires.length!==30||motor.project.components.length!==15||
  !motor.project.components.some(c=>c.typeId==='motor-3p')||!motor.project.components.some(c=>c.typeId==='supply-3p')||
  donor?.kind!=='quiz'||donor.project.wires.length!==0||donor.project.components.map(c=>c.typeId).join('|')!=='bar-pe|terminal-pe|terminal-pe|terminal-pe|ground'){
  L._groundingContinuation=false;return;
 }
 const roles={'supply-1p':'L/N besleme ile PE terminal ayrımını gösterir.','supply-3p':'Üç faz besleme uçları ve koruma terminalini gösterir.',
 'terminal-pe':'Sembolik koruma bağlantı klemensi.','bar-pe':'Ortak PE bağlantı noktasını temsil eder.',
 'ground':'Topraklama referans sembolüdür, fiziksel ölçüm değildir.','mcb-3p':'Faz devrelerine ait üç kutuplu kesiciyi temsil eder; PE kesicisi değildir.',
 'socket-power':'Prizin L, N ve PE terminal ayrımını gösterir.','motor-1p':'Tek fazlı motorun sargı ve gövde PE uçlarını gösterir; besleme uçları bağlanmamıştır.'};
 function edit(l,goal,body,predict,evidence,cause,question,options,answer,why,changed=false){
  const steps=['Tahmin et: '+predict,'Örnek kanıt: '+evidence,'Neden-sonuç: '+cause,'Kendini değerlendir: Soruyu gerekçelendir; ekranda neyi gördüğünü, hangi fiziksel kanıtın eksik olduğunu söyle.'];
  const wired=l.kind==='wiring';
  l.summary=l.learningGoal=goal;l.explanation=body+(wired?'':' Bu bağlantısız kavram dersinde elektriksel ölçüm yapılmaz.');
  l.safety=safe;l.beginnerSteps=steps.slice();l.quiz={question,options,answer,why};
  l.materials=l.project.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:c.tutorialPurpose||roles[c.typeId]||'Sembolik kavram elemanı.'}));
  l.practiceGuide={...l.practiceGuide,version:'practice-grounding-v2',heading:'Tahmin, kanıt ve öz değerlendirme',
   method:wired?'virtual-circuit-check':'reference-only',virtualOnly:true,canonicalGraphUnchanged:!changed,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:steps.slice(),observations:[evidence,why,'Fiziksel test ve gerçek tesisat uygunluğu açık kalır.']};
  l.pedagogyReview={...l.pedagogyReview,componentIds:l.project.components.map(c=>c.typeId),titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,groundingReview:'V2'};
  l.topicReview={...l.topicReview,sourceCircuitPreserved:!changed,simulationAcceptance:false,visualAcceptance:false};
  l.meb={...l.meb,appLearningGoal:goal};
 }
 for(const [n,types,...lesson] of rows){
  const l=L.byId[id(n)];
  if(n===33){
   // Existing same-topic reference scene, not new physical wiring or acceptance.
   l.project.components=clone(donor.project.components);
   l.topicReview={...l.topicReview,referenceSceneSource:donor.id};
  }
  edit(l,...lesson,n===33);
 }
 // The old 30-wire reversing circuit belongs to a different title. Correct only
 // this lesson; preserve its ID, curriculum position, wiring exercise and B129 provenance.
 const c=(id,typeId,x,ref,label)=>({id,typeId,x,y:250,rotation:0,ref,label,state:false,address:'',note:''});
 const steps=[
  {from:{c:'g1',p:'PE'},to:{c:'x1',p:'1'},hint:'G1/PE → XPE1/1',why:'Kaynak PE referansı sanal koruma klemensine bağlanır.'},
  {from:{c:'x1',p:'2'},to:{c:'motor',p:'PE'},hint:'XPE1/2 → M1/PE',why:'Sanal koruma yolu motorun gövde PE terminalinde sonlanır.'}
 ].map(s=>({...s,color:'#16a34a',role:'PE',size:'1.5'}));
 motor.project={...motor.project,components:[c('g1','supply-1p',70,'G1','L/N/PE kaynak'),c('x1','terminal-pe',370,'XPE1','PE klemensi'),c('motor','motor-1p',670,'M1','Bir fazlı motor')],
  wires:steps.map((s,i)=>({id:'groundmotor'+(i+1),from:s.from,to:s.to,color:s.color,role:s.role,size:s.size,points:[],tutorialHint:s.hint,tutorialWhy:s.why})),junctions:[],colorRoles:{...motor.project.colorRoles,'#16a34a':'PE'}};
 motor.steps=steps;
 motor.powerExplanation='Bu bir motor besleme veya yön değiştirme devresi değildir. L/N ve sargı uçları boş bırakılır; motor çalıştırılmaz.';
 motor.powerSteps=['Yalnız sanal PE yolunu takip et: G1/PE → XPE1/1; XPE1/2 → M1/PE.','L, N, U1, U2, Z1 ve Z2 uçlarının boş kaldığını kontrol et.'];
 motor.concepts=['bir fazlı motor','gövde PE terminali','koruma iletkeni','süreklilik kavramı',motor.title];
 edit(motor,'Bir fazlı motorun sanal gövde PE bağlantısını kurup yanlış ucu fark etmek.',
  'Sanal kaynak PE ucu, PE klemensi üzerinden tek fazlı motorun gövde PE ucuna bağlanır. L/N ve motor sargı uçları boş bırakılır; motorun dönmesi, gerçek süreklilik direnci, arıza akımı ve koruma cihazı açması gösterilmez.',
  'Klemens ile M1/PE arasındaki sanal kablo eksikse G1/PE ile M1/PE arasında yol kalır mı?',
  'İki kabloyu takip et: G1/PE → XPE1/1; XPE1/2 → M1/PE. L/N ve sargı uçları boş kalır.',
  'PE kablosunu motorun U1 sargı ucuna bağlamanın bu temrinin amacını neden bozduğunu açıkla.',
  'Temrinde motorun çalışması gerekli midir?',['Evet, motor dönmelidir','Hayır, yalnız PE yolu incelenir','Evet, iki faz değiştirilmelidir'],1,
  'Bu temrin normal besleme veya motor sürme değil, koruma terminali bağlantısıdır.',true);
 motor.topicReview={...motor.topicReview,previousTopology:'15 components / 30 wires; three-phase reversing circuit',correction:'single-phase PE-only wiring'};
 // B129 scenarios distinguish PE/N/L roles and remain valid for the revised terminals.
 motor.batch129Practice={...motor.batch129Practice,topologyCorrection:'single-phase PE-only; old three-phase graph superseded for this lesson'};
 L._groundingContinuation=true;
})(typeof window==='undefined'?globalThis:window);
