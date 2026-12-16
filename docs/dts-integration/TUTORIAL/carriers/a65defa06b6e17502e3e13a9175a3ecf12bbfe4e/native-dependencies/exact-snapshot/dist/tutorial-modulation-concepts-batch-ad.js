/* SC235–241 · conceptual FM and oscillator study cards; no virtual RF broadcast or wired solver claim. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;if(!L||L._modulationConceptBatchAD)return;
const specs=[
 ['054','MODULATION_DEMODULATION_RF_CHAIN_UNWIRED',['tutorial-rf-transmitter','tutorial-rf-receiver','arduino-signal-generator'],
  'Modülasyon ve demodülasyonun görevleri nasıl farklıdır?',
  ['Vericide bilgi bir taşıyıcıya işlenir; alıcıda taşınan bilgi geri elde edilir.','Modülasyon, kablosuz elemanları doğrudan devreye bağlamaktır.','Demodülasyon, taşıyıcı frekansını her zaman sıfıra düşürmektir.'],
  'Bu kartta RF verici, alıcı ve bilgi işareti sembolleri yalnız referanstır; gerçek sinyal aktarımı veya ölçümü yoktur.',
  ['Bir mesajı taşıyıcıyla göndermek ve alıcıda mesajı yeniden okumak arasındaki farkı düşün.','Verici, alıcı ve bilgi işareti öğelerini ayrı tanı; aralarında henüz kablo bulunmadığını gör.','Bu konuyu doğrulanmış RF yayın veya demodülasyon deneyi diye anlatma.']],
 ['055','FM_TRANSMITTER_DEVIATION_UNWIRED',['tutorial-rf-transmitter','arduino-signal-generator'],
  'FM vericisinde bilgi işareti taşıyıcıda hangi özelliği değiştirir?',
  ['Taşıyıcının anlık frekansını.','Yalnız taşıyıcının kablo rengini.','Bütün taşıyıcıyı daima sabit DC gerilime dönüştürür.'],
  'FM, frekans değişimiyle bilgi taşır; gösterilen iki referans arasında çalışan verici veya ölçülmüş frekans sapması yoktur.',
  ['Bir melodinin bilgisi frekans değişimine kodlanmış gibi düşün.','FM verici bloğu ile bilgi sinyali kaynağını ayır.','Bağlantısız karttan yayın gücü veya ölçülmüş frekans sapması çıkarma.']],
 ['056','FM_TRANSMITTER_EXERCISE_UNWIRED',['tutorial-rf-transmitter','arduino-signal-generator'],
  'Bir FM verici temrininde çıktının gerçekten doğrulanması için ne gerekir?',
  ['Bağlı, uygun bir eğitim modeli ve ölçülebilir taşıyıcı-frekans değişimi.','Ekranda yalnız FM verici sembolünün bulunması.','İki malzemenin birbirine kablosuz görünmesi.'],
  'Bu temrin sayfasındaki öğeler bağlantısızdır. Yayın, gerçek RF sinyal üretimi veya üretici uygunluğu kabul edilmemiştir.',
  ['Temrinin amacıyla ekrandaki iki malzeme referansını karşılaştır.','Kablolama ve ölçüm olmadığı için uygulamanın henüz çalışır devre olmadığını belirle.','İlerideki doğrulamada frekans değişiminin ölçülmesi gerektiğini kavramsal olarak öğren.']],
 ['057','FM_RECEIVER_DISCRIMINATOR_UNWIRED',['tutorial-rf-receiver','arduino-signal-generator'],
  'FM alıcıda bilgi sinyaline ulaşmak için hangi işlemler gerekir?',
  ['İstenen taşıyıcıyı seçip frekans değişimindeki bilgiyi demodüle etmek.','Bir motorun hızını rastgele değiştirmek.','Alıcı sembolüne bakarak çıkış sesini ölçülmüş saymak.'],
  'Alıcıda kanal seçimi ve demodülasyon ayrı görevlerdir; bu kartta çalışan RF alıcı yolu yoktur.',
  ['Radyo istasyonunu seçmekle yayındaki bilgiyi çözmeyi farklı adımlar olarak düşün.','Alıcı bloğunu ve test/sinyal öğesini yalnız referans olarak incele.','Gerçek alıcı duyarlılığı, çıkış sesi veya spektrum ölçüldüğünü iddia etme.']],
 ['058',null,['tutorial-rf-receiver','arduino-signal-generator'],
  'FM alıcı uygulama kartında hangi sonuç henüz doğrulanamaz?',
  ['Bağlı alıcı, demodülatör ve ölçüm olmadığından gerçek çözülmüş ses/sinyal.','Alıcı bloğunun bir referans malzeme olduğu.','İki öğe arasında kablo bulunmadığı.'],
  'Temrin adının bulunması çalışır FM alıcı devresi olduğu anlamına gelmez; ölçülmüş demodülasyon çıkışı henüz yoktur.',
  ['Bir radyo alıcısının istasyonu seçip bilgiyi çıkarması gerektiğini hatırla.','Bu kartta yalnız alıcı ve test sinyali referansları bulunduğunu gör.','Gerçek devre ve ölçüm olmadan alım başarılı kabul edilmez.']],
 ['059',null,['lm358p-dip8','resistor','capacitor'],
  'Bir osilatörün kendi kendine sürdürülen sinyal üretmesi için ne gerekir?',
  ['Uygun aktif kazanç ile doğru fazda geri besleme sağlayan kapalı devre.','Bir direnç ve kondansatörün şemada yan yana gösterilmesi.','Tek başına bir filtre sembolünün bulunması.'],
  'LM358P, R ve C burada referanstır. Besleme, geri besleme ve çıkış ölçümü yapılmadan osilatör çalışıyor denemez.',
  ['Filtre başka bir sinyalin frekanslarını seçerken osilatörün sinyal ürettiğini düşün.','LM358P ile R-C öğelerini ayırt et; kartın hiç kablolanmadığını kontrol et.','Salınım için kapalı aktif çevrim gerektiğini kendi cümlenle anlat.']],
 ['060',null,['arduino-bd139','reactor','capacitor'],
  'Colpitts osilatörde iki kondansatörün temel görevi nedir?',
  ['C1 ve C2 birlikte kapasitif geri besleme bölücüsünü oluşturabilir.','Tek bir bobinin fiziksel rengini değiştirmek.','Kondansatörlerin tüm uçlarını bağlamadan salınımı kanıtlamak.'],
  'Kartta C1 ve C2 artık ayrı 10 nF örnek bileşenlerdir. Gerçek Colpitts salınımı için aktif kutuplama, kapalı geri besleme, besleme ve ölçüm gerekir; hiçbir terminal henüz bağlanmamıştır.',
  ['Bobinin rezonans ağındaki görevini, C1/C2 kapasitif bölücü görevinden ayır.','İki kondansatörü ayrı malzeme olarak bul; 10 nF yalnız eğitsel örnektir.','Bu kartın kablosu olmadığından hesaplanmış salınım veya fiziksel BD139 kabulü çıkarma.']]
];
// Production Batch N owns these exact prior quizzes; AD may specialize only these known inputs.
const batchN={"054":["Demodülasyonun amacı nedir?","Taşıyıcıdaki bilgiyi geri elde etmek","Besleme gerilimini sıfırlamak","Her sinyali yalnız DC yapmak"],"055":["FM vericisi bilgiyi nasıl kodlar?","Taşıyıcının frekansını değiştirerek","Her zaman yalnız genliği artırarak","Sinyal üretecini kapatarak"],"056":["FM verici denemesinde hangi sonuç doğrulanmalıdır?","Bilginin taşıyıcı frekansı etkilemesi","Yalnız LED renginin değişmesi","Her frekansın sıfır olması"],"057":["FM alıcısında bilgi hangi değişimden çıkarılır?","Frekans değişiminden","Kablo renginden","Direnç gövdesinin boyasından"],"058":["FM alıcıda demodülasyon hangi amaçla yapılır?","Frekans değişimindeki bilgiyi elde etmek","Antenin boyunu ölçmek","Taşıyıcıyı sürekli sıfırlamak"]};
const genericOptions=['Osilatör üretimi ve filtrenin frekansa bağlı aktarımı farklı işlevlerdir.','Her filtre kendi başına osilatördür.','Filtre davranışı frekansa bağlı değildir.'];
const exactQuiz=(q,question,options,why)=>q&&Object.keys(q).length===4&&q.question===question&&q.answer===0&&JSON.stringify(q.options)===JSON.stringify(options)&&q.why===why;
function verify(suffix,issue,types){
 const id='oscillator-filter-apps-outline-'+suffix,l=L.byId[id];
 if(!l||l.id!==id||l.topicId!=='oscillator-filter-apps'||l.kind!=='quiz'||l.project?.referenceOnly!==true||
    l.project?.components?.length!==types.length||l.project?.wires?.length!==0||l.project?.junctions?.length!==0||l.steps?.length!==0||l.materials?.length!==types.length||
    l.project.projectId!=='tutorial-session-source-'+id||l.project.tutorialLesson?.id!==id)
   throw Error('Concept card topology changed '+id);
 if(l.project.components.some((c,i)=>c.typeId!==types[i]||c.id!=='pg'+i||c.ref!=='X'+(i+1)||l.materials[i]?.componentId!==c.id||l.materials[i]?.typeId!==c.typeId))throw Error('Concept material source changed '+id);
 if(issue){
   if(l.pedagogyReview?.titleTopologyIssue!==issue||l.pedagogyReview?.titleTopologyStatus!=='REVIEW')
     throw Error('Previously open modulation issue unexpectedly resolved '+id);
   for(const k of ['nativeDynamicAcceptance','frequencyResponseAcceptance','modulationRuntimeAcceptance','physicalAcceptance','windowsVisualAcceptance','independentPedagogicalAcceptance'])
     if(l.pedagogyReview?.[k]!==false)throw Error('Existing acceptance lock changed '+id);
 }else if(l.pedagogyReview?.independentPedagogicalAcceptance===true||l.pedagogyReview?.physicalAcceptance===true)
   throw Error('Reference-only acceptance unexpectedly changed '+id);
 const oldQuestion='“'+l.title+'” konusunda hangi temel teknik ilke doğrudur?';
 for(const record of [l.pedagogyReview,l.topicReview,l.practiceGuide])
   if(Object.entries(record||{}).some(([k,v])=>/(Acceptance|Accepted)$/.test(k)&&v===true))throw Error('Protected acceptance differs '+id);
 const prior=batchN[suffix],guide=l.practiceGuide;
 const known=prior&&L._practiceGuideBatchN===true&&guide?.version==='practice-n1'&&guide.method==='reference-only'&&guide.virtualOnly===true&&guide.physicalTestAccepted===false&&guide.pedagogicalAcceptance===false&&
   exactQuiz(l.quiz,prior[0],prior.slice(1),prior[1]+'. Kartın sorusu teoriyi yoklar; elektriksel native veya fiziksel kabul kanıtı değildir.');
 if(!known&&!exactQuiz(l.quiz,oldQuestion,genericOptions,'İlgili temel ilke: '+genericOptions[0]+' Bu soru bir fiziksel testin veya özgün kaynak ayrıntılarının yerine geçmez.'))
   throw Error('Previously specialized concept question - preserve '+id);
 if(suffix==='060'&&(l.project.components[2]?.typeId!=='capacitor'||l.project.components.some(c=>c.id==='colpitts-c2')||l.materials.length!==3||!l.materials.some(m=>m.componentId===l.project.components[2].id)))
   throw Error('Colpitts concept source cannot be repaired safely: '+id);
}
for(const [suffix,issue,types] of specs)verify(suffix,issue,types);
for(const [suffix,issue,types,question,options,why,steps] of specs){
 const id='oscillator-filter-apps-outline-'+suffix,l=L.byId[id];
 if(suffix==='060'){
   const oldCap=l.project.components[2],p=l.project;
   if(oldCap?.typeId!=='capacitor'||p.components.some(c=>c.id==='colpitts-c2')||
      l.materials.length!==3||!l.materials.some(m=>m.componentId===oldCap.id))
     throw Error('Colpitts concept source cannot be repaired safely: '+id);
   const oldFirstTwo=JSON.stringify(p.components.slice(0,2));
   oldCap.ref='C1';oldCap.label='C1 · örnek 10 nF';
   oldCap.capacitance=10e-9;
   oldCap.tutorialPurpose='İlk Colpitts kapasitif geri besleme bölücü elemanı; değer yalnız kavramsal örnektir.';
   const second={id:'colpitts-c2',typeId:'capacitor',x:790,y:170,rotation:0,
      ref:'C2',label:'C2 · ikinci örnek 10 nF',state:false,address:'',note:'',
      capacitance:10e-9,
      tutorialPurpose:'İkinci Colpitts kapasitif geri besleme bölücü elemanı; kablo ve salınım modeli henüz yoktur.'};
   p.components.push(second);
   l.materials=l.materials.map(m=>m.componentId===oldCap.id?
      {...m,label:oldCap.label,why:oldCap.tutorialPurpose}:m);
   l.materials.push({componentId:second.id,typeId:second.typeId,
      label:second.label,why:second.tutorialPurpose});
   l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId)};
   l.explanation+=' C1 ve C2 örnek kondansatörler kartta ayrı bulunur; bağlantı, ölçüm ve gerçek osilasyon yoktur.';
   if(JSON.stringify(p.components.slice(0,2))!==oldFirstTwo||p.wires.length!==0||
      p.referenceOnly!==true||l.steps.length!==0)
     throw Error('Colpitts concept repair modified protected source: '+id);
 }
 const original=JSON.stringify([l.project,l.steps,l.kind,l.materials,l.pedagogyReview]);
 l.quiz={question,options:[...options],answer:0,why};
 l.beginnerSteps=[...steps];
 if(original!==JSON.stringify([l.project,l.steps,l.kind,l.materials,l.pedagogyReview]))
   throw Error('Source graph / acceptance modified '+id);
}
L._modulationConceptBatchAD=true;
})(typeof window==='undefined'?globalThis:window);