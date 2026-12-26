(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;
 if(!L?.byId)throw Error('Diyak dersleri için öğretici kaynak yüklenmedi');
 const copy=x=>JSON.parse(JSON.stringify(x));
 const id=n=>'electronic-switching-outline-'+String(n).padStart(3,'0');
 const intro=L.byId[id(86)],check=L.byId[id(87)],donor=L.byId[id(85)];
 if(intro?.kind!=='quiz'||check?.kind!=='quiz'||!intro.project.referenceOnly||
    !check.project.referenceOnly||donor?.project.virtualTriacAvo!=='TRIAC-UNPOWERED-FLEX-V1')
  throw Error('Diyak kaynak önkoşulu değişti');
 intro.summary=intro.learningGoal='Diyakın çift yönlü kırılma davranışını açıklayabilmek.';
 intro.explanation='DB3 bir diyaktır ve iki uçludur. Gerilimin büyüklüğü kırılma eşiğinin altında kaldığında akım çok küçüktür. Eşik aşılınca her iki polaritede iletim başlayabilir. Akım tutma değerinin altına düşerse iletim sona erer. Yaklaşık 32 V nominal bir örnektir, gerçek eşik parça ve koşullara bağlıdır. Bu kavram ekranında fiziksel ölçüm yapılmaz.';
 intro.quiz={question:'Diyakın iletime geçmesi hangi koşula bağlıdır?',options:['Uçlar arası gerilim büyüklüğünün kırılma eşiğini aşması','Yalnız gate ucuna akım verilmesi','Her gerilimde kısa devre olması'],answer:0,
  why:'Diyakın gate ucu yoktur. Her iki yönde eşik aşılırsa iletim başlayabilir.'};
 intro.beginnerSteps=['A1 ve A2 uçlarını bul. Pozitif ve negatif gerilim için davranışı tahmin et.',
  '20 V ve 35 V büyüklüklerini nominal 32 V örneğiyle karşılaştır. Bunlar kavramsal değerlerdir.',
  'Eşik altında ve üstünde akım farkının nedenini açıkla.'];
 intro.pedagogyReview={...intro.pedagogyReview,independentPedagogicalAcceptance:false,windowsVisualAcceptance:false};
 {
  const p=copy(donor.project),old=check.project;
  p.projectId=old.projectId;p.name='Öğretici · '+check.title;
  p.tutorialLesson={id:check.id,topicId:check.topicId,phase:'demo',step:0,level:check.variant};
  p.virtualDiacAvo='DIAC-UNPOWERED-OHMS-V1';
  const q=p.components.find(c=>c.id==='pg0');q.typeId='db3-diac';q.label='DB3 diyak';
  const red=p.components.find(c=>c.id==='pg1-red'),black=p.components.find(c=>c.id==='pg1-black');
  red.probeTarget={c:'pg0',p:'A1'};black.probeTarget={c:'pg0',p:'A2'};
  check.project=p;check.kind='wiring';check.summary=check.learningGoal='Enerjisiz diyak direnç kontrolünün sınırını açıklayabilmek.';
  check.explanation='Sanal diyak devreden ayrılmıştır. M1 direnç kademesindeyken A1–A2 arasını iki yönde karşılaştır. Normal ideal modelde OL beklenir. Düşük direnç kısa devre olasılığına işaret eder. Multimetrenin düşük test gerilimi kırılma eşiğini doğrulayamaz. OL tek başına diyakın çalıştığını kanıtlamaz. Harici besleme bağlama.';
  check.quiz={question:'Diyakın iki yönde OL göstermesi neyi kanıtlar?',options:['Bu testte kısa devre görülmediğini','Kırılma geriliminin kesin 32 V olduğunu','Yük altında sağlam olduğunu'],answer:0,why:'Düşük gerilimli direnç testi kırılma davranışını doğrulamaz.'};
  check.beginnerSteps=['Harici besleme olmadığını kontrol et ve M1’i Ω kademesine al.',
   'Kırmızı ve siyah probları A1–A2 uçlarına yerleştir. Sonra yönlerini değiştir.',
   'OL sonucunu tahmininle karşılaştır. Bu testin neden kırılma gerilimini ölçmediğini açıkla.'];
  check.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
  check.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:c.label+' sanal ölçümdeki görevini üstlenir.'}));
  check.practiceGuide={version:'diac-source-repair-v1',heading:'Sanal inceleme rehberi',method:'virtual-circuit-check',
   virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:copy(check.beginnerSteps),observations:[check.explanation,check.quiz.why]};
  check.pedagogyReview={...check.pedagogyReview,sourceReusedFrom:donor.id,componentIds:p.components.map(c=>c.typeId),
   titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
 }
 L._diacSourceRepair=true;
})(typeof window==='undefined'?globalThis:window);
