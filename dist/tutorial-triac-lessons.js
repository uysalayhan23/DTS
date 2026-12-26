(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;
 if(!L?.byId)throw Error('Triyak dersleri için öğretici kaynak yüklenmedi');
 const copy=x=>JSON.parse(JSON.stringify(x));
 const id=n=>'electronic-switching-outline-'+String(n).padStart(3,'0');
 const specs=[
  [83,50,'Triyak MT1–MT2 arasında iki yönde akım geçirebilir. G ucu tetikleme içindir. Yalıtılmış sanal AC kaynağında yük ve gate yollarını izle. Akım sıfıra yaklaşınca iletim sona erer ve sonraki yarım dalgada yeniden tetik gerekir.',
   'Triyakın iki yönlü yük yolunu ve gate görevini açıklayabilmek.',
   'Triyakın ana akım yolu hangi uçlar arasındadır?',['MT1–MT2','G–MT1','G–MT2'],'Gate tetikler, yük akımı MT1–MT2 yolundan geçer.',
   ['MT1, MT2 ve G uçlarını bul.','Akımın iki yarım dalgada yönünü tahmin et.','Sanal dalga ve yük tepkisiyle tahminini karşılaştır.']],
  [84,51,'Sanal tetik açısı her yarım dalgada iletimin başladığı zamanı etkiler. Tetik darbesi bittikten sonra yük akımı tutma eşiğinin üzerindeyse iletim sürer. 45° ve 135° açılarını karşılaştır. Daha erken tetiklemede dirençli yükün etkin gerilimi genellikle daha büyüktür. Model gerçek şebeke sürücüsünü doğrulamaz.',
   'Tetik açısı, yarım dalga ve yük etkin gerilimi arasındaki ilişkiyi açıklayabilmek.',
   'Aynı dirençli yükte 45° ve 135° tetiklemeden hangisi daha uzun iletim sağlar?',['45°','135°','İkisi her zaman aynı'],'Erken tetikleme yarım dalganın daha büyük bölümünde akıma izin verir.',
   ['45° ve 135° için yük tepkisini tahmin et.','Sanal tetik açısını değiştir ve dalga ile RMS değerini karşılaştır.','Sonucun nedenini kendi sözlerinle açıkla.']],
  [85,52,'Enerjisiz ve devreden ayrılmış triyak üzerinde sanal direnç ölçümü yap. MT1–MT2 arasında yüksek direnç veya OL kısa devre görülmediğini düşündürür. Düşük direnç kısa devre olasılığına işaret eder. Tek ölçüm tetikleme işlevini veya fiziksel sağlamlığı kanıtlamaz. G ucunu ve paket sırasını üretici belgesinden doğrula.',
   'Triyak uçlarını tanımak ve enerjisiz direnç kontrolünün sınırını açıklayabilmek.',
   'MT1–MT2 ölçümünde OL görülmesi neyi gösterir?',['Bu ölçümde kısa devre görülmediğini','Triyakın kesin sağlam olduğunu','Gate tetiklemesinin doğrulandığını'],'OL tek başına tetikleme veya yük altında çalışma kanıtı değildir.',
   ['Harici besleme olmadığını kontrol et. M1’i direnç kademesine al.','Probları MT1 ve MT2’ye yerleştir. Ters yönü karşılaştır.','Düşük direnç ile OL farkını ve testin sınırını açıkla.']]
 ];
 for(const [n,donor,explanation,goal,question,options,why,steps] of specs){
  const l=L.byId[id(n)],d=L.byId[id(donor)],old=l?.project,src=d?.project;
  if(l?.kind!=='quiz'||!old?.referenceOnly||old.wires.length!==0||!src||
    !src.components.some(c=>c.typeId==='bta16-600b-triac')||src.wires.length!==(n===85?4:7))
   throw Error('Triyak kaynak önkoşulu değişti: '+n);
  const p=copy(src);p.projectId=old.projectId;p.name='Öğretici · '+l.title;
  p.tutorialLesson={id:l.id,topicId:l.topicId,phase:'demo',step:0,level:l.variant};p.referenceOnly=false;
  if(n===85){
   p.virtualTriacAvo='TRIAC-UNPOWERED-FLEX-V1';
   p.wires=p.wires.filter(w=>w.from.c==='pg1'||w.to.c==='pg1');
   const red=p.components.find(c=>c.id==='pg1-red'),black=p.components.find(c=>c.id==='pg1-black');
   red.probeTarget={c:'pg0',p:'MT1'};black.probeTarget={c:'pg0',p:'MT2'};
  }
  l.project=p;l.kind='wiring';l.summary=l.learningGoal=goal;l.explanation=explanation;l.beginnerSteps=steps;
  l.quiz={question,options,answer:0,why};
  l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
  l.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:c.tutorialPurpose||c.label+' sanal devredeki görevini üstlenir.'}));
  l.practiceGuide={version:'triac-source-repair-v1',heading:'Sanal inceleme rehberi',method:'virtual-circuit-check',
   virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:copy(steps),observations:[explanation,why]};
  l.pedagogyReview={...l.pedagogyReview,sourceReusedFrom:d.id,componentIds:p.components.map(c=>c.typeId),
   titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
 }
 L._triacSourceRepair=true;
})(typeof window==='undefined'?globalThis:window);
