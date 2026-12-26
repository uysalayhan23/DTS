(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;
 if(!L?.byId)throw Error('SCR dersleri için öğretici kaynak yüklenmedi');
 const copy=x=>JSON.parse(JSON.stringify(x));
 const specs=[
  [80,44,'g1,sw,rg,q1,h1',6,
   'Tristörün A–K güç yolu yük akımını taşır. G–K yolu tetikleme içindir. SW darbesiyle başlayan iletim, yük akımı sanal tutma eşiğinin üzerindeyse sürebilir. Gate sinyalinin kesilmesi tek başına iletimi durdurmaz. Bu düşük gerilimli model gerçek tetik ve tutma eğrilerini doğrulamaz.',
   'SCR tetik yolu ile güç yolunu ayırt edebilmek.',
   'Gate darbesi bittikten sonra H1 neden yanık kalabilir?',
   ['Anot akımı tutma eşiğinin üzerinde kaldığı için','Gate sürekli enerji ürettiği için','Katot bağlantısı gerekmediği için'],
   'SCR, yeterli anot akımı sürerken iletimde kalabilir.',
   ['A, K ve G uçlarını bul. Yükün akım yolunu izle.','Sanal SW’ye kısa süre bas. H1’in durumunu tahmininle karşılaştır.','SW bırakılınca H1’in neden yanık kalabildiğini açıkla.']],
  [81,45,'g1,sg,rg,sp,q1,h1',7,
   'SG, gate üzerinden tetikler. SP ise anot yük yolunu keser. Önce SG ile tetikle, SG’yi bırak ve H1’i gözle. SP’ye basınca anot akımı kesilir. SG bırakılmışsa SP serbest bırakıldığında SCR yeniden tetiklenene kadar yük sönük kalır. SG basılı tutulursa yeniden tetikleme mümkündür. Model gerçek geçici rejimi veya üretici eşiklerini doğrulamaz.',
   'SCR’nin tetiklenmesi ile anot akımı kesilerek durdurulmasını açıklayabilmek.',
   'SG bırakılmışken SP’ye basıp bırakınca H1 ne yapar?',
   ['Yeni tetik gelene kadar sönük kalır','Her zaman yeniden yanar','Gate akımı artar'],
   'Anot akımı kesilince sanal tutma sona erer. Yeniden iletim için tetik gerekir.',
   ['SG ve SP’nin görevlerini ayrı ayrı tahmin et.','SG’ye basıp bırak. H1 durumunu kaydet.','SP’ye basıp bırak. H1’in neden sönük kaldığını açıkla.']],
  [82,43,'g1,sg,rg,sp,q1,h1,vl,vg',11,
   'Q1’in A–K uçları güç yolunda, G–K uçları tetik yolundadır. V1 yük gerilimini, V2 gate–katot gerilimini gösterir. SG ile tetikleyip SP ile akımı keserek ölçümleri karşılaştır. Bu işlevsel sanal kontrol fiziksel paket pin sırasını veya gerçek parçanın sağlamlığını kesin doğrulamaz. Gerçek uç dizilimini üretici veri sayfasından doğrulamak gerekir.',
   'SCR uçlarının işlevini ve sanal ölçümün sınırını ayırt edebilmek.',
   'V2 hangi iki uç arasındaki gerilimi gösterir?',
   ['G–K','A–K','H1 uçları'],
   'V2 gate ve katot arasına paralel bağlıdır.',
   ['Q1 üzerinde A, K ve G etiketlerini bul.','V1 ve V2’nin paralel bağlı olduğu uçları göster.','SG ile tetikle, SP ile kes. Ölçümlerin neden farklı olduğunu açıkla.','Bu testin fiziksel pin sırasını neden kesin belirlemediğini değerlendir.']]
 ];
 for(const [n,donor,ids,count,explanation,goal,question,options,why,steps] of specs){
  const id=k=>'electronic-switching-outline-'+String(k).padStart(3,'0');
  const l=L.byId[id(n)],d=L.byId[id(donor)],old=l?.project,src=d?.project;
  if(!l||l.kind!=='quiz'||!old?.referenceOnly||old.wires.length!==0||
     !src||src.components.map(c=>c.id).join(',')!==ids||src.wires.length!==count||
     !src.components.some(c=>c.typeId==='tyn612rg-scr'&&c.mq07ScrHoldLesson===true))
   throw Error('SCR kaynak önkoşulu değişti: '+n);
  const p=copy(src);p.projectId=old.projectId;p.name='Öğretici · '+l.title;
  p.tutorialLesson={id:l.id,topicId:l.topicId,phase:'demo',step:0,level:l.variant};
  p.referenceOnly=false;l.project=p;l.kind='wiring';l.summary=goal;l.learningGoal=goal;
  l.explanation=explanation;l.beginnerSteps=steps;
  l.quiz={question,options,answer:0,why};
  l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
  l.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:c.tutorialPurpose||c.label+' sanal devredeki görevini üstlenir.'}));
  l.practiceGuide={version:'scr-source-repair-v1',heading:'Sanal inceleme rehberi',method:'virtual-circuit-check',
   virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:copy(steps),observations:[explanation,why]};
  l.pedagogyReview={...l.pedagogyReview,sourceReusedFrom:d.id,componentIds:p.components.map(c=>c.typeId),
   titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
 }
 L._scrSourceRepair=true;
})(typeof window==='undefined'?globalThis:window);
