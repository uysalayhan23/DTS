(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('Dersler yüklenmedi');
 const edits={
  'workshop-safety-mechanics-outline-132':{
   goal:'Röle bobini ile değiştirici kontağın görevini ayırt edebilmek.',
   text:'Röle bobininden akım geçince mekanizma hareket eder. Değiştirici kontakta ortak uç, bobin enerjisizken NC ucuna bağlıdır. Bobin çekince ortak uç NO ucuna geçer. Bu görsel çalışmada bağlı devre yoktur. Gerçek bobin ile kontak gerilimleri ayrı değerlerdir.',
   steps:['Bobin enerjisizken ortak ucun hangi kontakla bağlı olduğunu tahmin et.','NC ve NO adlarını görselde bul. Bobin çekince bağlantının nasıl değişeceğini çiz.','Çizimini tanımlarla karşılaştır. Bobin ve kontak devrelerinin neden ayrı olabileceğini açıkla.'],
   q:'Röle bobini çekince ortak uç hangi kontağa geçer?',a:['NO','NC','Bobin ucuna'],why:'Mekanizma ortak ucu NC’den NO’ya taşır.'},
  'workshop-safety-mechanics-outline-133':{
   goal:'Osiloskopta zaman, gerilim ve tetikleme ayarlarının görevini açıklayabilmek.',
   text:'Osiloskop yatayda zamanı, dikeyde gerilimi gösterir. Time/div bir yatay bölmenin süresini, V/div bir dikey bölmenin gerilimini belirtir. Tetikleme, seçilen seviyedeki kenarı başlangıç referansı yaparak izi sabitler. Bu görsel çalışmada cihazlar bağlı değildir. Jeneratör sinyal üretir, osiloskop ölçer.',
   steps:['Time/div küçülürse ekranda kaç çevrim göreceğini tahmin et.','V/div ve tetikleme seviyesinin neyi değiştirdiğini ayrı ayrı belirt.','Tahminini eksenlerle karşılaştır. Tetiklemenin neden sinyal frekansını değiştirmediğini açıkla.'],
   q:'Time/div küçültülürse sabit frekanslı sinyal nasıl görünür?',a:['Daha az çevrim görünür','Frekans artar','Gerilim sıfırlanır'],why:'Ekranın kapsadığı süre azalır. Sinyalin kendi periyodu değişmez.'},
  'workshop-safety-mechanics-outline-134':{
   goal:'Tam dalga köprü doğrultmanın çıkış polaritesini açıklayabilmek.',
   text:'Köprü doğrultucu AC girişin iki yarım periyodunda farklı diyot çiftlerini iletime sokar. Yük akımı aynı yönde akar. Çıkış darbeli DC olur. Kondansatör tepeye yakın şarj olur, aralarda yük üzerinden boşalır. Bu görsel çalışmada bağlı devre ve ölçülen dalga yoktur. Gerçek diyotlarda gerilim düşümü vardır.',
   steps:['AC giriş polaritesi değişince yük akımının yönünü tahmin et.','İki yarım periyotta ileten diyot çiftlerini kâğıtta izle.','Kondansatör eklenince dalgalanmanın neden azaldığını açıkla.'],
   q:'Tam dalga köprüde yük akımı neden aynı yönde kalır?',a:['İletime geçen diyot çifti değişir','AC girişin frekansı sıfırlanır','Kondansatör her zaman kısa devredir'],why:'Her yarım periyotta farklı diyotlar yük uçlarının polaritesini korur.'}
 };
 for(const [id,e] of Object.entries(edits)){
  const l=L.byId[id];if(l?.kind!=='quiz'||l.project?.wires?.length!==0){L._scopeRelayRepair=false;return;}
 }
 for(const [id,e] of Object.entries(edits)){
  const l=L.byId[id];l.summary=l.learningGoal=e.goal;l.explanation=e.text;
  l.beginnerSteps=e.steps;l.quiz={question:e.q,options:e.a,answer:0,why:e.why};
  l.pedagogyReview={...l.pedagogyReview,independentPedagogicalAcceptance:false,windowsVisualAcceptance:false};
 }
 for(const id of ['measurement-workshop-outline-044','measurement-workshop-outline-045']){
  const l=L.byId[id];if(l?.project?.components?.find(c=>c.id==='osc')?.typeId!=='arduino-oscilloscope'||
   l.project.wires.length!==2){L._scopeRelayRepair=false;return;}
  l.summary=l.learningGoal='Osiloskopta Vpp, periyot ve frekansı eksenlerden okuyup bağlantıyı doğrulayabilmek.';
  l.explanation='FG1’in OUT ucu CH1’e, GND ucu osiloskop GND’ye bağlıdır. Sanal kare dalga 0–5 V arasındadır. Vpp en büyük ve en küçük gerilimin farkıdır. Periyot T=1/f olur. 1 kHz için T=1 ms’dir. Frekansı değiştirip zaman tabanını uygun seç. Tetikleme izi sabitler. GND bağlantısı yoksa model geçerli dalga göstermez.';
  l.beginnerSteps=['1 kHz için bir çevrimin süresini tahmin et.','CH1 izinde iki aynı kenar arasını ve tepe farkını oku. Frekansı 50 Hz yapıp karşılaştır.','GND bağlantısını kaldırınca izin neden geçerli ölçüm olmadığını açıkla.'];
  l.quiz={question:'1 kHz sinyalin periyodu kaçtır?',options:['1 ms','1 s','10 ms'],answer:0,why:'T=1/1000 s=0,001 s=1 ms.'};
 }
 for(const id of ['oscillator-filter-apps-outline-085','workshop-safety-mechanics-outline-135']){
  const l=L.byId[id];if(l?.project?.components?.find(c=>c.id==='ps1')?.typeId!=='smps'){L._scopeRelayRepair=false;return;}
  l.summary=l.learningGoal='AC/DC güç kaynağının yükteki DC çıkışını ölçerek regülasyonun amacını açıklayabilmek.';
  l.explanation='Sanal PS1, AC girişten 24 V DC çıkış sağlayan bir güç kaynağı bloğudur. V1, P ile M arasına paralel bağlanır. R1 yük akımını sınırlar. Bu blok iç diyotların, filtrenin veya regülatörün dalga biçimini göstermez. Giriş kesilince model çıkış beslemesini kaybeder. Gerçek kaynakta yük ve ısıl sınırlar ayrıca değerlendirilir.';
  l.beginnerSteps=['Giriş varken V1’in ne göstereceğini tahmin et.','V1 ile P–M gerilimini oku. R1=1 kΩ için I=V/R hesabını yap.','Giriş kesilince ölçümü karşılaştır. Regülasyonun neden sınırsız yük anlamına gelmediğini açıkla.'];
  l.quiz={question:'24 V çıkışta 1 kΩ yükün ideal akımı kaçtır?',options:['24 mA','24 A','1 mA'],answer:0,why:'I=24 V / 1000 Ω=0,024 A=24 mA.'};
 }
 L._scopeRelayRepair=true;
})(typeof window==='undefined'?globalThis:window);
