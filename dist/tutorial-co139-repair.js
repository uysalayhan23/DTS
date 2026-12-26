(function(root){
'use strict';
const L=root.DTSTutorialLessons,l=L?.byId?.['sensor-analog-apps-outline-139'];
if(!l||L._co139Repair)return;
// Replace only the known unrelated reference card, preserving the original lesson ID.
if(l.kind!=='quiz'||l.project.wires.length!==0||l.project.components.map(c=>c.typeId).join(',')!=='proximity,capacitive-detector,photoeye')throw Error('CO139 kaynak kartı değişmiş');
const c=(id,typeId,ref,label,x,y,extra={})=>({id,typeId,ref,label,x,y,rotation:0,state:false,address:'',note:'',...extra});
const components=[
 c('ps','arduino-bench-supply','G1','Sanal 5 V DC kaynak',100,150,{dcVoltage:5,currentLimit:0.5}),
 c('board','arduino-uno','A1','Arduino UNO',450,280,{arduinoProgramName:'CO139 · ADC',arduinoSketch:'void setup(){Serial.begin(9600);} void loop(){int adc=analogRead(A0);Serial.println(adc);delay(100);}'}),
 c('co','arduino-sen0466-co','B1','SEN0466 · sanal CO',900,150,{coVirtualPpm:0})
];
const pairs=[['ps','P','board','5V','DC+','#8b5a2b','Sanal 5 V besleme'],['ps','M','board','GND','0V','#111827','Ortak dönüş'],['co','VCC','board','5V','DC+','#8b5a2b','Sensör beslemesi'],['co','GND','board','GND','0V','#111827','Sensör ve UNO aynı referansta'],['co','V0','board','A0','SIGNAL','#43a047','Ham gerilim ADC girişine ulaşır']];
const wires=pairs.map(([a,ap,b,bp,role,color,why],i)=>({id:'co139-'+(i+1),from:{c:a,p:ap},to:{c:b,p:bp},role,color,size:'1.5',points:[],tutorialHint:a+'/'+ap+' → '+b+'/'+bp,tutorialWhy:why}));
l.project={...l.project,components,wires,junctions:[],tutorialLesson:{...l.project.tutorialLesson,phase:'demo',step:0}};
delete l.project.referenceOnly;
l.kind='wiring';
l.steps=wires.map(w=>({from:w.from,to:w.to,hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
l.summary=l.learningGoal='Sanal CO değeri ile ham gerilim ve UNO ADC okuması arasındaki ilişkiyi açıklamak.';
l.explanation='Bu sanal ders 0–400 ppm aralığında ideal V0 = 0,6 + 0,0015 × ppm bağıntısını kullanır. UNO 5 V referansla 0–1023 arasında ADC değeri gösterir. Üreticinin örnek gerilimleri 0, 200 ve 400 ppm için 0,6, 0,9 ve 1,2 V değerleridir. Gerçek analog çıkış kalibre edilmemiştir. Bu simülasyon CO alarmı, güvenlik ölçümü veya gerçek gaz deneyi değildir.';
const steps=['Tahmin et: sanal değer 0, 200 ve 400 ppm olduğunda ADC sayısı nasıl değişir?','Kanıt: simülasyonu başlat, B1 değerini değiştir ve ADC göstergesini karşılaştır.','Neden-sonuç: V0 kablosu veya ortak dönüş koparsa geçerli ölçüm neden kaybolur?','Öz değerlendirme: 0 ppm ile geçersiz ölçüm aynı şey mi? Sonucunu gözleminle açıkla.'];
l.beginnerSteps=steps.slice();l.powerExplanation='Yalnız sanal 5 V kaynak ve ortak 0 V referansı kullanılır.';
l.powerSteps=['Besleme ve ölçüm yolunu simülasyonda izle.'];
l.materials=components.map(p=>({componentId:p.id,typeId:p.typeId,label:p.label,why:p.id==='co'?'Ham analog gerilim üretir.':p.id==='board'?'Gerilimi sayısal ADC değerine dönüştürür.':'Sanal devreyi besler.'}));
l.concepts=['CO','ham analog gerilim','ADC','ortak referans','geçersiz ölçüm'];
l.safety='Yalnız sanal girişleri kullan. Gerçek CO gazı üretme, soluma veya bu modeli güvenlik alarmı olarak kullanma.';
l.quiz={question:'V0 bağlantısı koparsa sonuç nedir?',options:['Ölçüm geçersiz olur.','CO mutlaka 0 ppm olur.','ADC her zaman 1023 olur.'],answer:0,why:'Ölçüm yolu kopunca sayısal sonuç güvenilir değildir.'};
l.practiceGuide={version:'co139-virtual-v1',heading:'Sanal ölçüm rehberi',virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,method:'virtual-circuit-check',steps:steps.slice(),observations:['0 ppm: ADC 123','200 ppm: ADC 184','400 ppm: ADC 246','Kopuk V0: ölçüm geçersiz']};
l.pedagogyReview={...l.pedagogyReview,componentIds:components.map(p=>p.typeId),titleTopologyStatus:'REVIEW',physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false};
l.topicReview={...l.topicReview,source:'https://wiki.dfrobot.com/sen0466/',sourceCircuitPreserved:false,summary:l.summary};
l.meb={...l.meb,appLearningGoal:l.learningGoal};
L._co139Repair=true;
})(typeof window==='undefined'?globalThis:window);
