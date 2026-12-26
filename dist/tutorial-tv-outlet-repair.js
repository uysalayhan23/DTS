(function(root){
'use strict';
const L=root.DTSTutorialLessons,l=L?.byId?.['installation-systems-outline-097'];
if(!l||l.kind!=='quiz'||!l.project.referenceOnly||l.project.wires.length||l.project.components.map(c=>c.typeId).join('|')!=='supply-1p|mcb-1p|socket-power')return;
l.project.components=['antenna-distributor','tv-socket','tutorial-f-connector'].map((typeId,i)=>({id:'pg'+i,typeId,x:130+i*230,y:170,rotation:0,ref:'X'+(i+1),label:['Anten dağıtım kutusu','TV prizi IN/OUT','F konnektör kavramı'][i],state:false,address:'',note:''}));
l.summary=l.learningGoal='Anten dağıtımı ve TV prizinin görevlerini ayırt etmek.';
l.explanation='TV prizi anten sinyali kullanım noktasıdır; enerji prizi değildir. Dağıtıcı, TV prizi ve F konnektör bağlantısız kavram sembolleridir. Koaksiyel kablo, gerçek montaj, RF seviyesi ve süreklilik ölçümü modellenmemiştir.';
const steps=['Tahmin et: TV prizi elektrik priziyle aynı görevi görür mü?','Örnek kanıt: Anten dağıtıcı ve TV prizi sembollerini karşılaştır.','Neden-sonuç: Dağıtım noktası ile kullanıcı prizinin görevlerini ayır.','Kendini değerlendir: Hangi gerçek bağlantı ve ölçüm kanıtları eksik?'];
l.beginnerSteps=steps.slice();l.quiz={question:'TV prizi bu sahnede hangi hizmeti temsil eder?',options:['Anten sinyali','Şebeke enerji prizi','Motor kumandası'],answer:0,why:'Anten sinyal prizi ile enerji prizi farklı elemanlardır.'};
l.practiceGuide={...l.practiceGuide,version:'tv-outlet-v1',method:'reference-only',virtualOnly:true,physicalTestAccepted:false,pedagogicalAcceptance:false,steps,observations:['Bağlantısız semboller fiziksel montaj veya sinyal ölçümü değildir.']};
l.pedagogyReview={...l.pedagogyReview,componentIds:l.project.components.map(c=>c.typeId),titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
l.topicReview={...l.topicReview,simulationAcceptance:false,visualAcceptance:false};l.meb={...l.meb,appLearningGoal:l.learningGoal};
l.materials=l.project.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:'Bağlantısız anten tesisatı kavramı; fiziksel montaj doğrulaması yok.'}));l.concepts=['anten dağıtımı','TV prizi','koaksiyel bağlantı'];l.powerSteps=[];l.powerExplanation='Elektriksel veya RF sinyal simülasyonu yoktur.';l.steps=[];L._tvOutletRepair=true;
})(typeof window==='undefined'?globalThis:window);
