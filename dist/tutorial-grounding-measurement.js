(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('Topraklama ölçüm dersleri yüklenmedi');
 const id=n=>'installation-grounding-outline-'+String(n).padStart(3,'0');
 const ins='tutorial-insulation-tester',earth='tutorial-earth-tester',lightning='tutorial-lightning-protection';
 const safe='Yalnız sanal kavram incelemesi. Gerçek ölçüm, enerji kesme, gerilimsizlik doğrulaması, cihaz seçimi ve testler yetkili uzman tarafından yapılır. İzolasyon testi enerjisiz tesisatta bile test gerilimi oluşturabilir; gerçek prob bağlantısı veya ayar denemesi yapma.';
 const rows=[
 [42,[ins,'terminal-2','ground'],'Topraklama direnci, yalıtkanlık direnci ve PE sürekliliğinin farklı amaçlarını ayırmak.',
 'Topraklama direnci elektrot ile toprak arasındaki elektriksel davranışı; yalıtkanlık direnci iletkenler arasındaki istenmeyen akım yoluna karşı yalıtımın direncini anlatır. PE sürekliliği ise koruma iletkeninde yol olup olmadığıyla ilgilidir. Aynı birim ailesi kullanılsa da üç farklı incelemedir.',
 'Bir PE hattı sürekli ise yalıtımın da kesin sağlam olduğunu söyleyebilir misin?',
 'Ekranda iki ayrı cihaz sembolünü bul: topraklama direnci için toprak ölçer, yalıtkanlık direnci için megohmmetre. Bunlar ayrı ölçüm amaçlarıdır.',
 'Neden PE sürekliliği, elektrot direnci ve yalıtım direnci birbirinin yerine geçmez?',
 'Yalıtkanlık direnci hangi özelliği inceler?',['Normal motor çalışma hızı','Yalıtımın istenmeyen akıma karşı direnci','Yalnız PE kablosunun rengi'],1,'Yalıtım direnci ayrı bir ölçüm büyüklüğüdür; PE sürekliliğinin veya elektrot direncinin yerine geçmez.'],
 [43,[earth,'ground'],'Topraklama direncine uygun ölçüm işlevini tanımak.',
 'Kaynak başlığında izolasyon test cihazı denir; ancak her megohmmetre topraklama direncini ölçemez. Topraklama direnci için buna uygun özel ölçüm işlevi ve yöntem gerekir. Birleşik cihazlarda farklı test işlevleri ayrı ayrı seçilir.',
 'Üzerinde MΩ yazan her cihazla topraklama direnci ölçülebilir mi?',
 'Bu sahnede topraklama ölçer sembolü ve toprak referansı var; yardımcı elektrotlar, toprak modeli veya ölçüm kabloları yok.',
 'Aynı direnç birimini kullanan cihazların farklı işlevleri olabileceğini açıkla.',
 'Topraklama direnci için hangi cihaz gerekir?',['Herhangi bir standart megohmmetre','Herhangi bir voltmetre','Topraklama direncine uygun ölçüm işlevi olan cihaz'],2,'Toprak ölçme ve yalıtım ölçme işlevleri ayrıdır. Bu sembol gerçek ölçüm yapmaz.'],
 [44,[earth,'ground'],'Varsayımsal topraklama direnci sonuçlarını doğru yorumlamak.',
 'Bu temrin gerçek ölçüm devresi değildir. Örnek A=8 Ω ve B=16 Ω olarak verilirse A sayısal olarak daha küçüktür; bu değerler sahneden ölçülmemiştir. Gerçek uygunluk, tesis koşullarına ve uzman ölçümüne göre değerlendirilir.',
 'Örnek A ve B değerlerinden hangisi daha küçüktür; bu tek başına tesisin güvenli olduğunu gösterir mi?',
 'Varsayımsal 8 Ω < 16 Ω. Ekranda toprak ölçer sembolü bulunur ancak toprak/elektrot ve ölçüm uçları modellenmemiştir.',
 'Daha küçük bir sayı ile standart uygunluğu kararının neden farklı olduğunu açıkla.',
 'Bu temrindeki 8 Ω ve 16 Ω değerleri nereden geliyor?',['Varsayımsal karşılaştırma örneği','Gerçek simülasyon ölçümü','Otomatik fiziksel kabul'],0,'Sayılar öğretim örneğidir; model sonucu ya da gerçek kabul ölçütü değildir.'],
 [45,[earth,'ground'],'Direnç birimini ve topraklama ölçümünün sınırlarını ayırt etmek.',
 'Ölçüm sonuçlarının birimi ve seçilen ölçüm işlevi birlikte okunur. 1 kΩ = 1.000 Ω, 1 MΩ = 1.000.000 Ω. Toprak koşulları, elektrot düzeni ve ölçüm yöntemi sonuçları etkileyebilir. Bu sahne bunları hesaplamaz.',
 '8 Ω ile 8 MΩ aynı değer midir?',
 '8 MΩ = 8.000.000 Ω; aynı görünen 8 sayısı farklı birimle çok farklı büyüklük verir.',
 'Birimi ve yöntemi okumadan sayıya bakmanın neden yanıltıcı olacağını açıkla.',
 '8 MΩ kaç Ω eder?',['8 Ω','8.000.000 Ω','8.000 Ω'],1,'Mega öneki bir milyon katı ifade eder; bu birim alıştırması gerçek ölçüm değildir.'],
 [46,[lightning,'ground'],'Yıldırımdan korunma düzeninin görevini sigorta ve RCD görevlerinden ayırmak.',
 'Yakalama ucu, iniş iletkeni ve topraklama düzeni yıldırım akımına tasarlanmış bir yol sağlamayı amaçlar. Yıldırımı engellemez; aşırı akım kesicisi veya kaçak akım koruma cihazı değildir. Gerçek sistem tasarımı ve kontrolü ayrı uzmanlık gerektirir.',
 'Bir paratoner bulunduğunda sigorta ve RCD gereksiz olur mu?',
 'Şematik kavram yolu: yakalama ucu → iniş iletkeni → topraklama düzeni. Ekranda yıldırım darbesi, bağlantı ve koruma açması modeli yoktur.',
 'Yıldırım korumasının ve elektrik devresi koruma cihazlarının farklı görevlerini açıkla.',
 'Paratoner temel olarak neyi amaçlar?',['Sigorta gibi yük akımını kesmeyi','RCD gibi kaçak akımı algılamayı','Yıldırım akımı için tasarlanmış bir koruma yolu sağlamayı'],2,'Yıldırımdan korunma düzeni normal devre koruma cihazının yerine geçmez.'],
 [47,['tutorial-conductor-cable','terminal-2'],'Paratoner başlığı ile iniş iletkeni arasındaki bağlantı kavramını tanımak.',
 'Yakalama ucu, iniş iletkeni ve topraklama düzeni bir sistem oluşturur. Görsel bağlantı elemanı, gereken elektriksel ve mekanik bağlantıyı temsil eder; bu sahne üreticiye uygun birleşim, iletken güzergâhı veya fiziksel süreklilik testi göstermez.',
 'Bir klemens sembolü görmek, paratoner bağlantısının gerçek sistemde doğrulandığını kanıtlar mı?',
 'Paratoner, iletken, klemens ve topraklama sembollerini ayırt et. Aralarında gerçek kablo veya montaj ayrıntısı yoktur.',
 'Bağlantı kavramı ile uygun tasarım, fiziksel süreklilik ve uzman kontrolü arasındaki farkı anlat.',
 'Sahnedeki genel klemens gerçek montaj uygunluğunu kanıtlar mı?',['Hayır, yalnız kavram gösteriliyor','Evet, her klemens uygundur','Evet, toprak sembolü varsa'],0,'Yıldırım koruma sisteminin uygunluğu gerçek tasarım, ürün bilgisi ve uzman kontrolü gerektirir.']
 ];
 const motor=L.byId['motor-special-outline-018'];
 const systemId=n=>'installation-systems-outline-'+String(n).padStart(3,'0');
 const systems=[
 [43,'Binalarda dış yıldırımdan korunma düzeninin bütününü kavramak.',
  'Dış yıldırımdan korunma düzeninin yakalama ucu, iniş iletkeni ve topraklama bölümleri birlikte değerlendirilir. Tasarımın amacı riski azaltmaktır; tek bir yakalama ucu bütün yapının uygunluğunu kanıtlamaz.',
  'Yalnız yakalama ucu görülürse bütün koruma sistemi doğrulanmış sayılır mı?',
  'Paratoner, iniş iletkeni ve topraklama referansını ayrı tanı. Bunlar bağlantısız kavram sembolleridir; bina geometrisi ve yıldırım darbesi modellenmemiştir.',
  'Sistem bileşenlerinin birlikte değerlendirilmesinin neden önemli olduğunu anlat.',
  'Tek bir paratoner sembolü tüm sistemin kabul edildiğini gösterir mi?',['Evet','Hayır, bütün sistem ayrıca değerlendirilir','Yalnız PE sembolü varsa'],1,'Yıldırımdan korunma bir sistemin tasarımı ve doğrulamasıyla ilgilidir; sembol tek başına yeterli değildir.'],
 [44,'Yıldırım koruma sisteminde donanımın farklı görevlerini tanımak.',
  'Yakalama ucu, iniş iletkeni, bağlantı elemanı ve topraklama düzeni farklı görevler görür. Genel klemens sembolü belirli bir ürünün yıldırım korumasında kullanılabilirliğini kanıtlamaz.',
  'Bir kablo klemensi görülürse her bağlantı elemanının uygun olduğunu varsayabilir misin?',
  'Paratoner, iletken, klemens ve toprak referansı farklı parçaları temsil eder. Gerçek bağlantı, malzeme ve güzergâh verisi yoktur.',
  'Kavramsal parça tanımanın gerçek donanım uygunluğu ile neden aynı olmadığını açıkla.',
  'İniş iletkeninin kavramsal görevi nedir?',['Yükün normal nötr akımını taşımak','Motor hızını değiştirmek','Yakalama ve topraklama düzeni arasındaki koruma yolunun parçası olmak'],2,'İniş iletkeni dış yıldırım koruma düzeninin bir parçasıdır. Gerçek uygunluk ayrıca değerlendirilir.']
 ];
 if(!rows.every(([n,types])=>{const l=L.byId[id(n)];return l?.kind==='quiz'&&l.project.referenceOnly===true&&l.project.wires.length===0&&l.project.components.map(c=>c.typeId).join('|')===types.join('|');})||
  !systems.every(([n])=>{const l=L.byId[systemId(n)];return l?.kind==='quiz'&&l.project.referenceOnly===true&&l.project.wires.length===0&&l.project.components.map(c=>c.typeId).join('|')==='terminal-2-array-4|cable-marker';})||
  motor?.kind!=='wiring'||motor.project.wires.length!==30||motor.project.components.length!==15||
  !motor.project.components.some(c=>c.typeId==='motor-3p')||!motor.project.components.some(c=>c.typeId==='supply-3p')||
  motor.batch129Practice?.version!=='B129'||motor.batch129Practice?.model!=='divide'){
  L._groundingMeasurementRepair=false;return;
 }
 const c=(id,typeId,x,ref,label)=>({id,typeId,x,y:170,rotation:0,ref,label,state:false,address:'',note:''});
 const roles={
 [ins]:'Megohmmetre kavramı; L/E şekil uçları vardır, model test gerilimi veya MΩ ölçüm sonucu üretmez.',
 [earth]:'Topraklama direnci ölçer kavramı; modelde ölçüm uçları, elektrot/toprak modeli ve ölçüm sonucu yoktur.',
 [lightning]:'Yakalama ucu ve iniş iletkeni kavramı; aşırı akım kesicisi veya RCD değildir.',
 'terminal-2':'Ayrı iletken veya genel bağlantı noktası sembolü; gerçek test ve montaj kanıtı değildir.',
 'ground':'Toprak/gövde referans sembolü; gerçek elektrot veya ölçüm sonucu değildir.',
 'tutorial-conductor-cable':'İniş iletkeni kavramını temsil eder; gerçek malzeme veya kesit uygunluğu kanıtlanmaz.'};
 function edit(l,goal,body,predict,evidence,cause,question,options,answer,why,changed=false){
  const steps=['Tahmin et: '+predict,'Örnek kanıt: '+evidence,'Neden-sonuç: '+cause,
   'Kendini değerlendir: Soruyu gerekçelendir; neyin varsayımsal olduğunu ve neyin gerçek ölçüm/uzman kanıtı gerektirdiğini söyle.'];
  l.summary=l.learningGoal=goal;l.explanation=body+' Bu bağlantısız referans sahnesi gerçek ölçüm, besleme veya fiziksel kabul sonucu üretmez.';
  l.safety=safe;l.beginnerSteps=steps.slice();l.quiz={question,options,answer,why};
  l.powerExplanation='Bu bağlantısız kavram sahnesinde besleme, test gerilimi ve ölçüm sonucu yoktur.';l.powerSteps=[];
  l.materials=l.project.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:roles[c.typeId]}));
  l.practiceGuide={...l.practiceGuide,version:'practice-grounding-v3',heading:'Tahmin, kanıt ve öz değerlendirme',
   method:'reference-only',virtualOnly:true,canonicalGraphUnchanged:!changed,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:steps.slice(),observations:[evidence,why,'Fiziksel/ölçüm kabulü açık kalır.']};
  l.pedagogyReview={...l.pedagogyReview,componentIds:l.project.components.map(c=>c.typeId),titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,groundingReview:'V3'};
  l.topicReview={...l.topicReview,sourceCircuitPreserved:!changed,simulationAcceptance:false,visualAcceptance:false};
  l.meb={...l.meb,appLearningGoal:goal};
  l.concepts=l.id===id(46)||l.id===id(47)||l.id===systemId(43)||l.id===systemId(44)?['yıldırımdan korunma','yakalama ucu','iniş iletkeni','topraklama',l.title]:['topraklama direnci','yalıtkanlık direnci','PE sürekliliği','ölçüm sınırı',l.title];
 }
 for(const [n,types,...lesson] of rows){
  const l=L.byId[id(n)];
  if(n===42)l.project.components.push(c('pg3',earth,790,'MET2','Topraklama direnci ölçer'));
  if(n===47)l.project.components=[c('pg2',lightning,100,'LP1','Paratoner / iniş iletkeni'),{...l.project.components[0],x:330,ref:'X1',label:'İniş iletkeni'},{...l.project.components[1],x:560,ref:'X2',label:'Genel bağlantı klemensi'},c('pg3','ground',790,'ET','Topraklama referansı')];
  edit(l,...lesson,n===42||n===47);
 }
 for(const [n,...lesson] of systems){
  const l=L.byId[systemId(n)];
  l.project.components=[c('pg0',lightning,100,'LP1','Paratoner / iniş iletkeni'),
   c('pg1','tutorial-conductor-cable',330,'X1','İniş iletkeni'),
   ...(n===44?[c('pg2','terminal-2',560,'X2','Genel bağlantı klemensi')]:[]),
   c('pg3','ground',n===44?790:560,'ET','Topraklama referansı')];
  edit(l,...lesson,true);
 }
 // B129 historical graph and ratio examples remain provenance, not live measurement.
 // The catalog megohmmeter is diagramOnly: a wired exercise could falsely imply
 // a physical MΩ result. Keep the same lesson identity and convert only the
 // unrelated 30-wire scene to the existing reference/quiz mode.
 motor.project={...motor.project,components:[
  c('pg0',ins,100,'MET1','Yalıtkanlık direnci ölçer'),
  c('pg1','terminal-2',330,'XL','L iletkeni · kavram'),
  c('pg2','terminal-2',560,'XN','N iletkeni · kavram'),
  c('pg3','ground',790,'PE','PE / gövde referansı')],
  wires:[],junctions:[],referenceOnly:true,tutorialLesson:{...motor.project.tutorialLesson,phase:'quiz',step:0}};
 motor.kind='quiz';motor.steps=[];
 edit(motor,'Bir fazlı tesisatta yalıtkanlık direncinin neyi anlattığını ve varsayımsal R=V/I hesabını öğrenmek.',
  'L ve N iletkenleri, PE/gövde referansı ve megohmmetre ayrı sembollerdir. Gerçek yalıtkanlık testi enerjisiz tesisat için uygun ölçüm cihazıyla değerlendirilir. Sabit varsayımsal gerilimde kaçak akım küçülürse hesaplanan direnç büyür. Bu sahne ölçüm cihazı ayarı veya gerçek test bağlantısı değildir.',
  'Aynı varsayımsal V değerinde kaçak akım yarıya inerse R nasıl değişir?',
  'Sadece aritmetik örnek: 10 V / 1 µA = 10 MΩ; bunlar gerçek test ayarı, ölçülen değer veya kabul eşiği değildir.',
  'Aynı gerilim için daha küçük akımın neden daha büyük hesaplanan direnç anlamına geldiğini açıkla.',
  'Varsayımsal 10 V ve 1 µA için R=V/I hesabı nedir?',['10 Ω','10 MΩ','10 kΩ'],1,
  '10 / 0,000001 = 10.000.000 Ω. Bu matematik örneği gerçek yalıtım testi sonucu değildir.',true);
 motor.concepts=['bir fazlı tesisat','yalıtkanlık direnci','kaçak akım','MΩ','varsayımsal R=V/I',motor.title];
 motor.topicReview={...motor.topicReview,previousTopology:'15 components / 30 wires; unrelated three-phase reversing circuit',correction:'reference-only single-phase insulation measurement concept; catalog diagram-only tester',measurementModelAvailable:false};
 motor.batch129Practice={...motor.batch129Practice,topologyCorrection:'three-phase graph superseded; prior is historical, arithmetic scenarios hypothetical only'};
 L._groundingMeasurementRepair=true;
})(typeof window==='undefined'?globalThis:window);
