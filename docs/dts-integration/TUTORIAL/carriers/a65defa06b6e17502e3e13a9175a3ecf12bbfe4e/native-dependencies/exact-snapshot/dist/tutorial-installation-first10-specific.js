/* SC112–121: installation-system conceptual lessons; retain canonical project and safety locks. */
(function(root){'use strict';const L=root.DTSTutorialLessons;if(!L||L._installationFirst10Specific)return;
const rows=[["Bir evin elektrik tesisatını düşün: beslemenin panodan aydınlatma ve priz linyelerine uygun koruma elemanlarıyla dağıtılması gerekir.","Bir tesisat projesinde ilk ne belirlenir?",["Besleme, yükler ve koruma düzeni","Kablo rengini rastgele seçmek","Tüm hatları doğrudan birleştirmek"]],["Kolon hattı, sayaç ve dağıtım panosuna giden ana besleme yoludur; uygun iletken ve koruma seçimi projeyle yapılır.","Kolon hattı ne taşır?",["Ana besleme yolunu","Yalnız zil sinyalini","Yalnız topraklama ölçümünü"]],["Linye, panodan çıkan ve uygun korumayla beslenen devre koludur; sorti ise kullanım noktasına ayrılan bağlantıdır.","Linye ile sorti arasındaki temel fark nedir?",["Linye ana devre kolu, sorti kullanım noktasına ayrılan bağlantıdır","İkisi de yalnız PE'dir","İkisi de gerilim ölçer"]],["Bir odaya ait aydınlatma anahtarını düşün. Anahtarın yükün beslemesini uygun şekilde kesmesi gerekir; canlı uç bağlantıları gerçek projeye göre yapılır.","Aydınlatma anahtarı hangi görevi yapar?",["Yükü açıp kapatmak","PE hattını açmak","Sigortanın yerine geçmek"]],["Priz tesisatında uygun faz, nötr ve koruma iletkeni düzeni esastır; bir prizin görünümü gerçek güvenliği tek başına kanıtlamaz.","Priz tesisatında hangi kontrol önemlidir?",["Besleme ve koruma iletkeninin uygunluğu","Yalnız kapak rengi","Priz sayısının rastgele artırılması"]],["Bir anahtar iki farklı noktadan aynı lambayı kontrol ettiriyorsa buna vavien kumanda örneği denir; bağlantı yetkin kişi tarafından yapılmalıdır.","Vavien düzeninin amacı nedir?",["Bir lambayı iki noktadan kontrol etmek","İki fazı doğrudan birleştirmek","Topraklamayı iptal etmek"]],["Merdiven otomatiği belirli bir süre sonunda aydınlatmayı söndürür; süre ve kumanda devresi uygun ürünün verisine göre belirlenir.","Merdiven otomatiği ne sağlar?",["Süreli aydınlatma kontrolü","Sınırsız kısa devre akımı","Korumasız sürekli besleme"]],["Bir dağıtım panosundaki sigorta, koruduğu hatla ve beklenen arıza koşullarıyla uyumlu seçilmelidir; tek başına kaçak akım korumasının yerine geçmez.","Aşırı akım koruma elemanının görevi nedir?",["Uygun arızalarda akımı kesmeye yardımcı olmak","Tüm ölçüleri gereksiz kılmak","PE'yi faz yapmak"]],["Kaçak akım koruma cihazı, uygun tesisatta ek hata akımı korumasına katkı sağlar; devre tasarımındaki diğer korumalar da gerekir.","Kaçak akım koruması tek başına yeterli mi?",["Hayır, diğer koruma koşulları da sağlanmalı","Evet, PE kaldırılabilir","Her hat doğrudan köprülenebilir"]],["Bir tesisatı teslim etmeden önce etiketleme, koruma sürekliliği ve gerekli doğrulama ölçümlerinin yapılması gerekir; sonuçlar yetkin kişi tarafından değerlendirilir.","Tesisat tesliminde hangisi gereklidir?",["Uygun kontrol ve ölçüm kayıtları","Yalnız düğmeyi denemek","Kabloları rastgele değiştirmek"]]];
for(let i=0;i<rows.length;i++){
 const id='installation-systems-src-'+String(i+1).padStart(2,'0'),l=L.byId[id];
 if(!l||l.topicId!=='installation-systems')throw Error('Installation source lesson missing '+id);
 if(i===0){
  // SC112 is a validated four-wire virtual circuit, not an unwired general-installation card.
  // Guard every source device and terminal pair before preserving its five-step teaching layer.
  const types=['supply-1p','mcb-1p','wall-switch','ceiling-light'];
  const endpoints=['pg0/L>pg1/1','pg1/2>pg2/13','pg2/14>pg3/X1','pg3/X2>pg0/N'];
  const p=l.project;
  if(l.kind!=='wiring'||p?.components?.length!==4||p?.wires?.length!==4||
     p.components.some((c,j)=>c.id!=='pg'+j||c.typeId!==types[j])||
     p.wires.some((w,j)=>w.from?.c+'/'+w.from?.p+'>'+w.to?.c+'/'+w.to?.p!==endpoints[j])||
     l.steps?.length!==4||l.beginnerSteps?.length!==5||
     !l.explanation?.includes('Kayıtlı şemadan izlenecek bağlantılar:'))
   throw Error('SC112 canonical switch lighting source changed; review required');
  l.pedagogyReview={...l.pedagogyReview,version:'20261129-sc112-source-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===1){
  // SC113 is a live six-wire, two-branch commutator lesson, not a column-feeder reference.
  const parts=[['g1','supply-1p','G1'],['s','wall-commutator','S1'],
   ['h1','ceiling-light','H1'],['h2','lampholder-e27','H2']];
  const endpoints=['g1/L>s/1','g1/L>s/3','s/2>h1/X1','s/4>h2/X1',
   'h1/X2>g1/N','h2/X2>g1/N'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j])||
     l.steps?.length!==endpoints.length||l.steps.some((w,j)=>pair(w)!==endpoints[j])||
     l.beginnerSteps?.length!==5||!l.explanation?.includes('S1/1 ve S1/3'))
   throw Error('SC113 canonical two-branch commutator source changed; review required');
  l.quiz={question:'Komütatörün iki kolu hangi işi yapar?',
   options:['H1 ve H2’yi ayrı ayrı anahtarlar','Nötr ile PE’yi birleştirir',
    'Kaynağın frekansını değiştirir'],answer:0,
   why:'S1/1–2 kolu H1’i, S1/3–4 kolu H2’yi bağımsız kontrol eder; ikisinin nötr dönüşü G1/N üzerindedir. Yalnız sanal devre, gerçek tesisat kabulü değildir.'};
  l.pedagogyReview={...l.pedagogyReview,version:'20261129-sc113-commutator-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===2){
  // SC114 has two live three-terminal two-way switches and a validated traveler pair.
  const parts=[['g1','supply-1p','G1'],['s1','wall-vavien','S1'],
   ['s2','wall-vavien','S2'],['h','ceiling-light','H1']];
  const endpoints=['g1/L>s1/11','s1/12>s2/12','s1/14>s2/14',
   's2/11>h/X1','h/X2>g1/N'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j])||
     l.steps?.length!==endpoints.length||l.steps.some((w,j)=>pair(w)!==endpoints[j])||
     l.beginnerSteps?.length!==5||!l.explanation?.includes('S1/12 → S2/12'))
   throw Error('SC114 canonical two-way traveler source changed; review required');
  l.quiz={question:'İki vaviyenin arasında bulunan iki hat ne işe yarar?',
   options:['Anahtarların seçtiği güzergâhı taşır','İki ayrı nötr sağlar',
    'PE üzerinden lamba besler'],answer:0,
   why:'S1 ve S2 ortak 11 uçları arasında 12 ve 14 gezginleri alternatif sanal faz yoludur. S1 veya S2 konumunun değişmesi H1 durumunu değiştirir; gerçek tesisat kabulü değildir.'};
  l.pedagogyReview={...l.pedagogyReview,version:'20261130-sc114-two-way-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===3){
  // SC115 is a seven-wire, three-position virtual circuit with two end and one crossover switch.
  const parts=[['g1','supply-1p','G1'],['s1','wall-vavien','S1'],
   ['sx','wall-intermediate','S2'],['s2','wall-vavien','S3'],
   ['h','ceiling-light','H1']];
  const endpoints=['g1/L>s1/11','s1/12>sx/1','s1/14>sx/3','sx/2>s2/12',
   'sx/4>s2/14','s2/11>h/X1','h/X2>g1/N'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j])||
     l.steps?.length!==endpoints.length||l.steps.some((w,j)=>pair(w)!==endpoints[j])||
     l.beginnerSteps?.length!==7||!l.explanation?.includes('S2 ara vaviyenin 1 ucuna'))
   throw Error('SC115 canonical three-position crossover source changed; review required');
  l.quiz={question:'Ara vaviyen hangi bağlantıyı değiştirir?',
   options:['İki gezgin yolun düz ya da çapraz geçişini','Nötr frekansını',
    'Lamba anma gerilimini'],answer:0,
   why:'Ortadaki S2 ara vaviyen, S1 ve S3 arasındaki iki gezgin hattını düz veya çapraz geçirir. Herhangi bir anahtarın konumu sanal lambanın durumunu değiştirebilir; gerçek tesisat kabulü değildir.'};
  l.pedagogyReview={...l.pedagogyReview,version:'20261130-sc115-three-position-preserved1',
   componentIds:parts.map(part=>part[1]),codeImplemented:true,
   visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===4){
  // SC116 is an isolated virtual bell secondary with no accessible mains-primary wiring.
  const parts=[['tr','bell-transformer','TR1'],['b0','bell-push','B1'],
   ['z','bell-electronic','Z1']];
  const endpoints=['tr/S1>b0/13','b0/14>z/1','z/2>tr/S2'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j])||
     l.steps?.length!==endpoints.length||l.steps.some((w,j)=>pair(w)!==endpoints[j])||
     l.beginnerSteps?.length!==5||!l.explanation?.includes('TR1/S1 alçak gerilim')||
     !l.safety?.includes('yalıtılmış 12 V AC'))
   throw Error('SC116 canonical isolated bell secondary source changed; review required');
  l.quiz={question:'Tek butona basınca hangi yol kapanır?',
   options:['Yalıtılmış 12 V zil çevrimi','230 V şebeke tarafı',
    'PE koruma iletkeni'],answer:0,
   why:'Sanal TR1/S1–S2 yalıtılmış 12 V AC sekonder çevriminde B1/13–14 kapanır ve Z1 çalışır. Primer şebeke bağlantısı bu derste yoktur; fiziksel güvenlik kabulü değildir.'};
  l.pedagogyReview={...l.pedagogyReview,version:'20261130-sc116-isolated-bell-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===5){
  // SC117 is an isolated three-button PARALLEL bell network, not a two-point lighting switch.
  const parts=[['tr','bell-transformer','TR1'],['b0','bell-push','B1'],
   ['b1','bell-push','B2'],['b2','bell-push','B3'],['z','bell-electronic','Z1']];
  const endpoints=['tr/S1>b0/13','b0/14>z/1','tr/S1>b1/13','b1/14>z/1',
   'tr/S1>b2/13','b2/14>z/1','z/2>tr/S2'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project;
  if(l.kind!=='wiring'||p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j])||
     l.steps?.length!==endpoints.length||l.steps.some((w,j)=>pair(w)!==endpoints[j])||
     l.beginnerSteps?.length!==6||!l.explanation?.includes('B2 ve B3 butonları')||
     !l.safety?.includes('yalıtılmış 12 V AC'))
   throw Error('SC117 canonical parallel isolated bell source changed; review required');
  l.learningGoal='Üç çağrı butonunun aynı sanal zile bağımsız komut verdiğini anla.';
  l.quiz={question:'Üç paralel butondan herhangi birine basınca ne olur?',
   options:['Ortak zil için bir çağrı yolu kapanır','Bütün butonlar seri bağlanır',
    'Trafo çıkışı iki katına çıkar'],answer:0,
   why:'B1/B2/B3 kendi 13–14 kontaklarını ayrı ayrı kapatır; herhangi biri sanal TR1/S1–S2 yalıtılmış 12 V AC sekonderinde Z1 yolunu tamamlar. Gerçek şebeke/ürün kabulü değildir.'};
  l.pedagogyReview={...l.pedagogyReview,version:'20261130-sc117-parallel-bell-preserved1',
   componentIds:parts.map(part=>part[1]),codeImplemented:true,
   visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===6){
  // SC118 is a five-device, ZERO-WIRE reference card; never turn it into a live installation.
  const parts=[['pg0','supply-1p','X1'],['pg1','mcb-1p','Q1'],
   ['pg2','ceiling-light','X3'],['pg3','socket-power','X4'],['q2','mcb-1p','Q2']];
  const p=l.project,rev=l.pedagogyReview;
  if(l.kind!=='quiz'||p?.referenceOnly!==true||p?.components?.length!==parts.length||
     p?.wires?.length!==0||p?.junctions?.length!==0||l.steps?.length!==0||
     l.beginnerSteps?.length!==4||l.materials?.length!==parts.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     !l.explanation?.includes('HİÇ kablo yoktur')||
     l.quiz?.question!=='Bu kablosuz tesisat kartında Q1 ve Q2 neden ayrı gösteriliyor?'||
     rev?.noSubstitute!==true||rev?.titleTopologyIssue!=='NO_WIRED_CIRCUIT'||
     rev?.physicalAcceptance!==false||rev?.electricalFunctionAcceptance!==false||
     rev?.windowsVisualAcceptance!==false||rev?.independentPedagogicalAcceptance!==false)
   throw Error('SC118 canonical zero-wire light/socket reference changed; review required');
  // The authored G1/H1/X1 teaching text and material purposes already use these IDs;
  // repair only the three mismatched visible references, never fabricate wires/PE.
  p.components[0].ref='G1';p.components[2].ref='H1';p.components[3].ref='X1';
  l.pedagogyReview={...rev,version:'20261130-sc118-reference-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   preserveSourceCircuit:true,sourceOutlineConceptual:true};
  continue;
 }
 if(i===7){
  // SC119 is a live four-wire teaching circuit with TWO INDEPENDENT junction splices.
  // Never replace its source instruction with an unrelated MCB/overcurrent story.
  const parts=[['g1','supply-1p','G1'],['j1','building-junction','B1-L'],
   ['j2','building-junction','B1-N'],['h1','ceiling-light','H1']];
  const endpoints=['g1/L>j1/1','j1/2>h1/X1','g1/N>j2/3','j2/4>h1/X2'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,rev=l.pedagogyReview;
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p?.junctions?.length!==0||l.steps?.length!==endpoints.length||
     l.beginnerSteps?.length!==5||l.materials?.length!==parts.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j]||w.role!==(j<2?'L1':'N'))||
     l.steps.some((w,j)=>pair(w)!==endpoints[j]||w.role!==(j<2?'L1':'N'))||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     !l.beginnerSteps[0]?.includes('G1/L → B1-L/1')||
     !l.beginnerSteps[1]?.includes('G1/N → B1-N/3')||
     !l.beginnerSteps[3]?.includes('PE bağlantısı gösterilmediğini')||
     !l.explanation?.includes('armatür PE koruma bağlantısı')||
     !l.safety?.includes('230 VAC')||
     l.quiz?.question!=='“Buat içi bağlantı” konusunda hangi temel teknik ilke doğrudur?'||
     rev?.noSubstitute!==true||rev?.titleTopologyStatus!=='SOURCE_ALIGNED'||
     rev?.independentPedagogicalAcceptance!==false||rev?.windowsVisualAcceptance!==false||
     rev?.physicalAcceptance===true)
   throw Error('SC119 canonical independent building-junction wiring changed; review required');
  l.quiz={question:'Buat içindeki B1-L ve B1-N eklerini neden ayrı tutmalıyız?',
   options:['Faz ve nötr ayrı eklerden lambanın farklı uçlarına ulaşmalıdır',
    'PE iletkenini nötr yerine bağlamak için','Faz ve nötrü aynı ek terminalinde birleştirmek için'],
   answer:0,
   why:'B1-L/1–2 fazı H1/X1’e, B1-N/3–4 nötrü H1/X2’ye taşır. İki ekin birleştirilmesi kısa devre oluşturur; bu sanal şemada anahtar ve PE yoktur, fiziksel tesisat kabulü değildir.'};
  l.pedagogyReview={...rev,version:'20261130-sc119-junction-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   physicalAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===8){
  // SC120 is a live virtual bus tap/MCB/1kΩ load circuit, never an RCD card.
  // Keep the authored theory-only 230V/0.23A/52.9W steps and exact conductor path.
  const parts=[['g1','supply-1p','G1'],['bt','one-line-bus-tap','BT1'],
   ['f1','mcb-1p','F1'],['r1','resistor','R1']];
  const endpoints=['g1/L>bt/1','bt/2>f1/1','f1/2>r1/1','r1/2>g1/N'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,rev=l.pedagogyReview;
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p?.junctions?.length!==0||l.steps?.length!==endpoints.length||
     l.beginnerSteps?.length!==5||l.materials?.length!==parts.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.components[3].resistance!==1000||
     p.wires.some((w,j)=>pair(w)!==endpoints[j]||w.role!==(j===3?'N':'L1'))||
     l.steps.some((w,j)=>pair(w)!==endpoints[j]||w.role!==(j===3?'N':'L1'))||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     !l.beginnerSteps[0]?.includes('G1/L → BT1/1')||
     !l.beginnerSteps[2]?.includes('R=1 kΩ')||
     !l.beginnerSteps[4]?.includes('güvenlik PASS')||
     !l.explanation?.includes('I=230/1000=0,23 A')||
     !l.explanation?.includes('P=U²/R=52,9 W')||
     !l.explanation?.includes('gerçek açma eğrisi')||
     l.quiz?.question!=='“Busbar çıkış kutusu ve yük bağlantısı” konusunda hangi temel teknik ilke doğrudur?'||
     rev?.noSubstitute!==true||rev?.titleTopologyStatus!=='SOURCE_ALIGNED'||
     rev?.numericalMeasurementStatus!=='THEORY_ONLY_UNLESS_ACTUAL_INSTRUMENT_PRESENT'||
     rev?.independentPedagogicalAcceptance!==false||rev?.windowsVisualAcceptance!==false||
     rev?.physicalAcceptance===true)
   throw Error('SC120 canonical busbar/MCB/1kΩ source changed; review required');
  l.quiz={question:'BT1 bara çıkışından R1 yüküne faz hangi sırayla ulaşır?',
   options:['BT1/2 → F1/1 → F1/2 → R1/1',
    'BT1/2 → RCD → PE → R1/1','G1/N → BT1/2 → R1/1'],
   answer:0,why:'Faz sanal BT1/2 çıkışından F1/1 girişine, F1/2 çıkışından R1/1 yüküne ulaşır; R1/2 G1/N nötrüne döner. 230 V RMS ve 1 kΩ için 0,23 A/52,9 W yalnız teoridir, gerçek ölçüm veya MCB açma/güç dayanımı kabulü değildir.'};
  l.safety='230 V AC tesisat bağlantıları yalnız yetkin kişilerce güvenli çalışma koşullarında yapılmalıdır. Bu sanal BT1–F1–R1 dersinde 230 V RMS ve 1 kΩ varsayımından 0,23 A ve 52,9 W yalnız teorik hesaplanır; gerçek direnç güç dayanımı, MCB açma eğrisi, PE sürekliliği ve fiziksel tesisat güvenliği doğrulanmamıştır.';
  l.pedagogyReview={...rev,version:'20261130-sc120-busbar-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   physicalAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:false};
  continue;
 }
 if(i===9){
  // SC121 is a PASSIVE telephone a/b pair, not a 12VAC bell or powered call simulator.
  const parts=[['f1','phone-floor-box','KTK'],['a1','phone-apartment-box','DTK'],
   ['t1','telephone','T1']];
  const endpoints=['f1/a>a1/a','f1/b>a1/b','a1/a>t1/a','a1/b>t1/b'];
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  const p=l.project,rev=l.pedagogyReview;
  if(l.kind!=='wiring'||p?.referenceOnly===true||
     p?.components?.length!==parts.length||p?.wires?.length!==endpoints.length||
     p?.junctions?.length!==0||l.steps?.length!==endpoints.length||
     l.beginnerSteps?.length!==5||l.materials?.length!==parts.length||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.wires.some((w,j)=>pair(w)!==endpoints[j]||w.role!=='SIGNAL')||
     l.steps.some((w,j)=>pair(w)!==endpoints[j]||w.role!=='SIGNAL')||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     !l.beginnerSteps[0]?.includes('KTK/a → DTK/a → T1/a')||
     !l.beginnerSteps[1]?.includes('KTK/b → DTK/b → T1/b')||
     !l.beginnerSteps[4]?.includes('REVIEW bırak')||
     !l.explanation?.includes('besleme santrali, hat gerilimi')||
     !l.explanation?.includes('telefon görüşmesi çalışıyor')||
     !l.safety?.includes('12 VAC zil trafosu')||
     l.quiz?.question!=='“Telefon terminal kutusu bağlantısı” konusunda hangi temel teknik ilke doğrudur?'||
     rev?.noSubstitute!==true||rev?.titleTopologyStatus!=='SOURCE_ALIGNED'||
     rev?.independentPedagogicalAcceptance!==false||rev?.windowsVisualAcceptance!==false||
     rev?.physicalAcceptance===true)
   throw Error('SC121 canonical passive telephone a/b source changed; review required');
  l.quiz={question:'KTK → DTK → T1 arasında telefonun a ve b damarları nasıl bağlanır?',
   options:['KTK/a → DTK/a → T1/a ve KTK/b → DTK/b → T1/b',
    'KTK/a → DTK/b ve KTK/b → DTK/a çapraz bağlanır',
    'Telefon a ve b damarları birleştirilerek santral oluşturulur'],
   answer:0,why:'KTK/a → DTK/a → T1/a, KTK/b → DTK/b → T1/b olarak iki damar ayrı izlenir. Bu kaynakta santral, hat gerilimi, zil/konuşma ve fiziksel haberleşme kabul modeli bulunmaz.'};
  l.safety='Bu sanal telefon terminal kutusu dersinde yalnız a/b damar eşlemesi gösterilir. Telefon santrali, hat gerilimi, zil veya konuşma sinyali ve ölçüm modeli yoktur; çalışır telefon görüşmesi, belirli voltaj veya fiziksel hat güvenliği doğrulanmaz. Gerçek telekom hattı bağlantısı yetkin kişilerce kontrol edilmelidir.';
  l.pedagogyReview={...rev,version:'20261130-sc121-telephone-pair-preserved1',
   codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,
   physicalAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:true};
  continue;
 }
 const [story,question,options]=rows[i];
 l.learningGoal=question;
 l.explanation=story+' Bu konuya ait genel şema gerçek sahada doğrulanmış bir kablolu uygulama değildir. Enerjili tesisat çalışmaları yalnız yetkin kişilerin işidir.';
 l.beginnerSteps=['Günlük örneği oku: '+story,question,'Doğru yanıtı kendi sözlerinle gerekçelendir.'];
 l.quiz={question,options:[...options],answer:0,why:story};
 l.pedagogyReview={...l.pedagogyReview,version:'20261023-installation-first10-specific1',codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:true};
}
L._installationFirst10Specific=true;
})(typeof window==='undefined'?globalThis:window);
