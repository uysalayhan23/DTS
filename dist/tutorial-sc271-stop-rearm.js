/* SC271 only: physically wired K0 cycle permission for virtual limit-controlled travel.
   STOP must clear auto-return permission; releasing STOP must never rearm the motor.
   No mechanical travel or real emergency-stop safety is implied. */
(function(root){'use strict';
const L=root.DTSTutorialLessons;if(!L||L._sc271StopRearmGuard)return;
const l=L.byId['motor-direct-power-src-17'];
if(!l||l.sc263Sc282Story!=='20261024-sc263-sc282-1'||
 l.pedagogyReview?.titleTopologyIssue!=='LIMIT_AUTO_RETURN_NATIVE_PENDING'||
 l.project.components.length!==21||l.project.wires.length!==38||
 l.project.components.some(c=>c.id==='armCoil'))
 throw Error('SC271 protected original limit-return circuit changed');
const clone=x=>JSON.parse(JSON.stringify(x)),p=clone(l.project);
// Validate the entire retained, protected predecessor before copying any
// automatic-return branch. A valid count alone cannot exclude STOP bypass,
// an inverted contactor reference, phase swapping or forged acceptance.
const required=[['g1','supply-3p','G1'],['stop','push-nc','S0'],['startF','push-no','S1'],
 ['holdF','contact-no','K1'],['lockR','contact-nc','K2'],['coilF','coil-contactor','K1'],
 ['startR','push-no','S2'],['holdR','contact-no','K2'],['lockF','contact-nc','K1'],
 ['coilR','coil-contactor','K2'],['mainF','main-contact','K1'],['mainR','main-contact','K2'],
 ['motor','motor-3p','M1'],['ls1','limit-nc','LS1'],['ls2','limit-nc','LS2'],
 ['senseF','coil-relay','KR1'],['senseR','coil-relay','KR2'],['passF','contact-no','KR1'],
 ['passR','contact-no','KR2'],['autoR','contact-nc','KR1'],['autoF','contact-nc','KR2']];
const expectedWires=[
 'g1.L1>stop.21','stop.22>lockR.21','lockR.22>startF.13','lockR.22>holdF.13',
 'startF.14>passF.13','holdF.14>passF.13','stop.22>lockF.21','lockF.22>startR.13',
 'lockF.22>holdR.13','startR.14>passR.13','holdR.14>passR.13','coilF.A2>g1.N',
 'coilR.A2>g1.N','g1.L1>mainF.1','g1.L1>mainR.1','g1.L2>mainF.3','g1.L2>mainR.3',
 'g1.L3>mainF.5','g1.L3>mainR.5','mainF.2>motor.U','mainF.4>motor.V','mainF.6>motor.W',
 'mainR.2>motor.W','mainR.4>motor.V','mainR.6>motor.U','g1.PE>motor.PE','g1.L1>ls1.21',
 'ls1.22>senseF.A1','senseF.A2>g1.N','g1.L1>ls2.21','ls2.22>senseR.A1',
 'senseR.A2>g1.N','passF.14>coilF.A1','passR.14>coilR.A1','lockF.22>autoR.21',
 'autoR.22>passR.13','lockR.22>autoF.21','autoF.22>passF.13'];
const edge=w=>`${w.from?.c}.${w.from?.p}>${w.to?.c}.${w.to?.p}`;
const actualIds=new Set(p.components.map(c=>c.id));
if(actualIds.size!==required.length||!required.every(([id,type,ref])=>
 p.components.some(c=>c.id===id&&c.typeId===type&&c.ref===ref&&c.state===false)))
 throw Error('SC271 real motor component identity mismatch');
if(!Array.isArray(p.junctions)||p.junctions.length!==0||
 new Set(p.wires.map(w=>w.id)).size!==expectedWires.length||
 !expectedWires.every((w,i)=>edge(p.wires[i])===w)||
 !Array.isArray(l.steps)||l.steps.length!==expectedWires.length||
 !expectedWires.every((w,i)=>edge(l.steps[i])===w)||
 !Array.isArray(l.materials)||l.materials.length!==required.length||
 !required.every(([id,type])=>l.materials.filter(m=>m.componentId===id&&m.typeId===type).length===1)||
 l.pedagogyReview.titleTopologyStatus!=='REVIEW'||
 !['physicalAcceptance','windowsVisualAcceptance','independentPedagogicalAcceptance'].every(k=>l.pedagogyReview[k]===false)||
 l.pedagogyReview.nativeDynamicAcceptance===true)
 throw Error('SC271 protected original graph, guided material or review state changed');
const erase=(a,ap,b,bp)=>{
 const i=p.wires.findIndex(w=>w.from?.c===a&&w.from?.p===ap&&w.to?.c===b&&w.to?.p===bp);
 if(i<0)throw Error('SC271 old automatic branch missing: '+a+'→'+b);
 p.wires.splice(i,1);
};
erase('lockF','22','autoR','21');
erase('lockR','22','autoF','21');
const C=(id,typeId,x,y,ref,label,purpose)=>({id,typeId,x,y,rotation:0,ref,label,state:false,address:'',note:'',tutorialPurpose:purpose});
p.components.push(
 C('armCoil','coil-contactor',890,890,'K0','K0 · hareket çevrim izni','Motor ileri/geri çalıştığında kurulan ve STOP ile sıfırlanan izin bobini.'),
 C('armSeal','contact-no',690,900,'K0','K0 NO · izin mühürleme','STOP bırakılıp yeniden START verilene kadar izin yeniden kurulmaz.'),
 C('armFromF','contact-no',470,895,'K1','K1 NO · K0 başlatma','İleri kontaktör çalışınca K0 çevrim izni kurulur.'),
 C('armFromR','contact-no',470,1000,'K2','K2 NO · K0 başlatma','Geri kontaktör çalışınca K0 çevrim izni kurulur.'),
 C('autoGateR','contact-no',1270,895,'K0','K0 NO · otomatik geri izin','K0 yoksa LS1 üzerinden otomatik geri START yolu kapalıdır.'),
 C('autoGateF','contact-no',1270,1000,'K0','K0 NO · otomatik ileri izin','K0 yoksa LS2 üzerinden otomatik ileri START yolu kapalıdır.'));
let seq=0;const W=(a,ap,b,bp,why)=>({id:'sc271-stop-rearm-'+(++seq),from:{c:a,p:ap},to:{c:b,p:bp},
 color:'#e53935',role:'L1',size:'1.5',points:[],tutorialHint:a+'/'+ap+' → '+b+'/'+bp,tutorialWhy:why});
p.wires.push(
 W('stop','22','armFromF','13','STOP sonrası K1 yardımcı NO, K0 iznini başlatır.'),
 W('armFromF','14','armCoil','A1','K1 çekince K0 çevrim izni enerjilenir.'),
 W('stop','22','armFromR','13','STOP sonrası K2 yardımcı NO, K0 iznini başlatır.'),
 W('armFromR','14','armCoil','A1','K2 çekince K0 çevrim izni enerjilenir.'),
 W('stop','22','armSeal','13','K0 izin mühürlemesi STOP sonrasından beslenir.'),
 W('armSeal','14','armCoil','A1','K0 NO ile çevrim izni tutulur.'),
 W('armCoil','A2','g1','N','K0 çevrim izni bobini nötr dönüşüdür.'),
 W('lockF','22','autoGateR','13','Otomatik geri komutu yalnız K0 izniyle geçer.'),
 W('autoGateR','14','autoR','21','K0 izinli geri otomatik yol KR1 NC kontağına gelir.'),
 W('lockR','22','autoGateF','13','Otomatik ileri komutu yalnız K0 izniyle geçer.'),
 W('autoGateF','14','autoF','21','K0 izinli ileri otomatik yol KR2 NC kontağına gelir.'));
if(p.components.length!==27||p.wires.length!==47||
 new Set(p.wires.map(w=>w.id)).size!==47)throw Error('SC271 rearm protection invalid graph');
p.projectId='tutorial-session-source-'+l.id;
p.name='Öğretici · '+l.title;
p.tutorialLesson={id:l.id,topicId:l.topicId,phase:'demo',step:0,level:l.variant};
l.project=p;l.kind='wiring';l.workspaceMode=p.workspaceMode;
l.steps=p.wires.map(w=>({from:clone(w.from),to:clone(w.to),
 hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
l.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label||c.ref,
 why:c.tutorialPurpose||'Sanal motor çevrimindeki terminal görevini izle.'}));
l.summary='Sanal araç sınır anahtarında yön değiştirir. S0 STOP çevrim iznini de siler; STOP bırakılınca motor kendiliğinden başlamaz.';
l.explanation='Bir taşıma aracının iki uç arasında gidip geldiğini düşün. S1 ile ileri, S2 ile geri komut verebilirsin. Sınır anahtarına gelince KR1/KR2 algı kontakları karşı yönü başlatabilir. K0 izin rölesi çevrimi hatırlar. STOP’a basınca hem motor hem K0 düşer; butonu bıraksan da yeni START olmadan araç hareket etmez. Bu yalnız sanal elektriksel kumanda modelidir; aracın fiziksel hareketi, mekanik frenlemesi ve gerçek emniyet devresi modellenmez.';
l.beginnerSteps=[
 'S1 START ile ileri çalıştır; K1 ve K0 izin rölesinin çektiğini izle.',
 'LS1 sınır anahtarını sanal olarak etkinleştir: K1 bırakır, K2 ile geri yön komutu oluşur.',
 'S0 STOP’a bas: hem motor hem K0 çevrim izni sıfırlanır.',
 'STOP’u bırak; LS1 etkin kalsa bile motorun yeniden çalışmaması gerekir.',
 'LS1’i bırakıp yeniden START ver; izin ancak yeni kullanıcı komutuyla kurulur.'
];
l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),
 nativeDynamicAcceptance:false,physicalAcceptance:false,windowsVisualAcceptance:false};
l.learningSupport={...l.learningSupport,sc271StopRearm:'k0-armed-auto-return-v1',
 nativeAcceptanceRequired:true,mechanicalTravelAcceptance:false};
l.sc271StopRearm='k0-armed-auto-return-v1';L._sc271StopRearmGuard=true;
})(typeof window==='undefined'?globalThis:window);
