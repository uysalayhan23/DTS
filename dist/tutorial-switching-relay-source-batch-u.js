/* SC124–125: relay terminal lessons. Keep their canonical virtual wiring unchanged. */
(function(root){
'use strict';
const L=root.DTSTutorialLessons;
if(!L||L._switchingRelaySourceBatchU)return;
const clone=x=>JSON.parse(JSON.stringify(x));
const rows=[
 {id:'electronic-switching-src-01',parts:['arduino-bench-supply','push-no','coil-relay','lamp-green','contact-no','contact-nc','lamp-red'],wires:9,
  goal:'Rölenin bobin uçları ile anahtarladığı kontak uçlarını birbirinden ayırt et.',
  story:'Bu sanal devrede S1 butonuna basınca K1 bobini A1–A2 üzerinden enerjilenir. Bobin çektiğinde K1 yardımcı NO kontağı 13–14 kapanır ve H1 lambasının ayrı yolu tamamlanır. Aynı anda NC 21–22 kontağı açılır ve H2 kırmızı lamba söner. S1 bırakıldığında bobin enerjisizleşir, H1 söner ve H2 yeniden yanar. Gösterilen örnek yalnız NO ve NC yardımcı kontakları kapsar.',
  steps:['G1 sanal 24 V kaynağı ile S1/13–14 girişini tanı.','K1/A1 ve K1/A2 bobin uçlarını gör.','K1/13–14 NO kontağının yeşil H1 yolunu, 21–22 NC kontağının kırmızı H2 yolunu yönettiğini gör.','Sanal S1 butonuna basıp bırakınca H1 ve H2 durumlarının birbirinin tersi olduğunu karşılaştır.'],
  question:'K1 rölesinin hangi terminal çifti bobine aittir?',
  answers:['A1 ve A2','13 ve 14','H1/X1 ve X2'],
  why:'A1–A2 bobindir. 13–14 normalde açık, 21–22 normalde kapalı yardımcı kontak çiftleridir.'},
 {id:'electronic-switching-src-02',parts:['arduino-bench-supply','push-nc','push-no','contact-no','coil-relay'],wires:6,
  goal:'Başlat butonu bırakıldıktan sonra K1 rölesinin hangi yoldan çalışmaya devam ettiğini keşfet.',
  story:'Sanal S1 Başlat butonuna kısa süre bastığında K1 bobini çeker. K1/13–14 yardımcı NO kontağı, Başlat ile paralel ikinci bir yol açar; böylece S1 bırakıldığında bobin enerjili kalabilir. S0 Durdur butonu 21–22 NC yolunu açınca hem ilk başlatma hem de mühürleme yolu kesilir.',
  steps:['S0/21–22 normalde kapalı Durdur yolunu bul.','S1/13–14 Başlat yolunu ve buna paralel K1/13–14 mühürleme yolunu karşılaştır.','K1/A1–A2 bobini ile 24 VDC kaynağın dönüş yolunu izle.','Sanal Başlat ve Durdur komutlarının farkını gözlemle.'],
  question:'Başlat butonu bırakıldığında K1 bobininin çalışmasını hangi bağlantı sürdürür?',
  answers:['K1/13–14 mühürleme kontağının paralel yolu','S0 Durdur butonunun sürekli basılı kalması','A2 bobin ucunu PE kabul etmek'],
  why:'K1 yardımcı NO kontağı kapandığında S1’e paralel tutma yolu kurulur. S0 açılırsa bu yol da kesilir.'}
];
const affected=[];
for(const r of rows){
 const l=L.byId[r.id];
 if(!l||l.topicId!=='electronic-switching'||!l.project||!Array.isArray(l.steps))throw Error('Missing relay lesson '+r.id);
 // SC124: the fully authored MQ07 K1 lesson has seven real devices, including
 // separate NO/NC contacts. Check every terminal and role BEFORE the generic
 // accepted-lesson early return, so forged acceptance cannot bypass the guard.
 let source124=null;
 if(r.id==='electronic-switching-src-01'&&l.pedagogyReview?.noSubstitute===true){
  const parts=[['g1','arduino-bench-supply','G1'],['b','push-no','S1'],
   ['k','coil-relay','K1'],['h','lamp-green','H1'],['q','contact-no','K1'],
   ['nc','contact-nc','K1'],['h2','lamp-red','H2']];
  const routes=[['g1/P>b/13','CONTROL'],['b/14>k/A1','CONTROL'],
   ['k/A2>g1/M','0V'],['g1/P>q/13','CONTROL'],['q/14>h/X1','CONTROL'],
   ['h/X2>g1/M','0V'],['g1/P>nc/21','+24V'],['nc/22>h2/X1','SIGNAL'],
   ['h2/X2>g1/M','0V']];
  const p=l.project,review=l.pedagogyReview;
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  if(l.kind!=='wiring'||p.referenceOnly===true||
     p.components?.length!==parts.length||p.wires?.length!==routes.length||
     p.junctions?.length!==0||l.steps.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==5||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.components[0].dcVoltage!==24||p.components[0].currentLimit!==1||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     !l.beginnerSteps[0]?.includes('A1/A2 bobin uçlarını bul')||
     !l.beginnerSteps[1]?.includes('K1/21–22 yolunun kapalı')||
     !l.beginnerSteps[2]?.includes('Sanal S1 butonuna bas')||
     !l.beginnerSteps[3]?.includes('Butonu bırakınca')||
     !l.beginnerSteps[4]?.includes('Bobinin A1/A2 uçları')||
     !l.explanation?.includes('K1/21–22 normalde kapalı (NC)')||
     !l.explanation?.includes('Bu sanal modelin gerilimi 24 VDC’dir')||
     !l.learningGoal?.includes('S1 OFF→ON→OFF')||
     !l.summary?.includes('A1/A2 bobini')||
     review.titleTopologyStatus!=='REVIEW'||review.physicalAcceptance!==false||
     review.windowsVisualAcceptance!==false||review.independentPedagogicalAcceptance!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true)
   throw Error('SC124 canonical K1 relay source changed; review required');
  source124={summary:l.summary,learningGoal:l.learningGoal,
   explanation:l.explanation,beginnerSteps:clone(l.beginnerSteps)};
 }
 // SC125: STOP must interrupt both the START and K1 seal-in branches. Guard
 // the full authored six-edge graph before any unverified acceptance bypass.
 let source125=null;
 if(r.id==='electronic-switching-src-02'&&l.pedagogyReview?.noSubstitute===true){
  const parts=[['g1','arduino-bench-supply','G1'],['stop','push-nc','S0'],
   ['start','push-no','S1'],['hold','contact-no','K1'],['coil','coil-relay','K1']];
  const routes=[['g1/P>stop/21','CONTROL'],['stop/22>start/13','CONTROL'],
   ['stop/22>hold/13','CONTROL'],['start/14>coil/A1','CONTROL'],
   ['hold/14>coil/A1','CONTROL'],['coil/A2>g1/M','0V']];
  const p=l.project,review=l.pedagogyReview;
  const pair=w=>w?.from?.c+'/'+w?.from?.p+'>'+w?.to?.c+'/'+w?.to?.p;
  if(l.kind!=='wiring'||p.referenceOnly===true||
     p.components?.length!==parts.length||p.wires?.length!==routes.length||
     p.junctions?.length!==0||l.steps.length!==routes.length||
     l.materials?.length!==parts.length||l.beginnerSteps?.length!==7||
     p.components.some((c,j)=>c.id!==parts[j][0]||c.typeId!==parts[j][1]||c.ref!==parts[j][2])||
     p.components[0].dcVoltage!==24||p.components[0].currentLimit!==1||
     l.materials.some((m,j)=>m.componentId!==parts[j][0]||m.typeId!==parts[j][1])||
     p.wires.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     l.steps.some((w,j)=>pair(w)!==routes[j][0]||w.role!==routes[j][1])||
     !l.beginnerSteps[0]?.includes('START bırakıldıktan sonra enerjinin neden sürdüğünü')||
     !l.beginnerSteps[1]?.includes('G1/P → S0/21')||
     !l.beginnerSteps[2]?.includes('S0/22 → S1/13')||
     !l.beginnerSteps[3]?.includes('S0/22 → K1/13')||
     !l.beginnerSteps[4]?.includes('S1/14 → K1/A1')||
     !l.beginnerSteps[5]?.includes('Başlat→bırak→STOP')||
     !l.beginnerSteps[6]?.includes('gerçek solver çıktısı olmadan')||
     !l.explanation?.includes('STOP açılınca her iki yol da enerjisiz kalmalıdır')||
     !l.explanation?.includes('K1/A2 → G1/M')||
     !l.learningGoal?.includes('hangi sonucun kuramsal')||
     !l.summary?.includes('6 terminal bağlantısı')||
     review.titleTopologyStatus!=='SOURCE_ALIGNED'||review.titleTopologyIssue!==null||
     review.physicalAcceptance!==false||review.windowsVisualAcceptance!==false||
     review.independentPedagogicalAcceptance!==false||
     review.simulationAcceptance===true||review.visualAcceptance===true)
   throw Error('SC125 canonical K1 seal-in source changed; review required');
  source125={summary:l.summary,learningGoal:l.learningGoal,
   explanation:l.explanation,beginnerSteps:clone(l.beginnerSteps)};
 }
 if(l.designStandard==='rich-reference-v1'||l.pedagogyReview?.simulationAcceptance===true){affected.push(r.id+':rich-preserved');continue}
 const before=JSON.stringify(l.project),p=l.project;
 if(p.components.length!==r.parts.length||p.components.some((c,i)=>c.typeId!==r.parts[i])||p.wires.length!==r.wires||l.steps.length!==r.wires)
  throw Error('Changed canonical relay topology '+r.id);
 const ids=new Set(p.components.map(c=>c.id));
 const stepEnds=new Set(l.steps.map(s=>JSON.stringify([s.from?.c,s.from?.p,s.to?.c,s.to?.p])));
 for(const w of p.wires){
  if(!ids.has(w.from?.c)||!ids.has(w.to?.c)||!stepEnds.has(JSON.stringify([w.from?.c,w.from?.p,w.to?.c,w.to?.p])))
   throw Error('Unmatched canonical terminal '+r.id);
 }
 const source=source124||source125;
 l.learningGoal=source?source.learningGoal:r.goal;
 l.summary=source?source.summary:r.goal;
 l.explanation=source?source.explanation:r.story+' Bu bir sanal bağlantı çalışmasıdır; gerçek cihazın ölçülmüş çalışma garantisi değildir.';
 l.beginnerSteps=source?source.beginnerSteps:clone(r.steps);
 l.quiz={question:r.question,options:clone(r.answers),answer:0,why:r.why};
 l.safety='Yalnız sanal 24 VDC röle devresinde çalışılır; gerçek enerjili tesisata bağlantı yapılmaz.';
 l.pedagogyReview={...(l.pedagogyReview||{}),
  version:'v1.19.20-switching-relay-batch-u',
  reviewed:true,codeImplemented:true,sourceCircuitPreserved:true,
  ...(source124?{componentIds:r.parts.slice(),version:'20261130-sc124-relay-preserved1'}:{}),
  ...(source125?{version:'20261130-sc125-seal-preserved1'}:{}),
  simulationAcceptance:l.pedagogyReview?.simulationAcceptance??false,
  visualAcceptance:l.pedagogyReview?.visualAcceptance??false};
 if(JSON.stringify(l.project)!==before)throw Error('Canonical project modified '+r.id);
 affected.push(r.id+':wiring-preserved');
}
L._switchingRelaySourceBatchU=true;
L._switchingRelayBatchUResult=affected;
})(typeof window==='undefined'?globalThis:window);
