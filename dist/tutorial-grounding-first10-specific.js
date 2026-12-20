/* SC102–111: grounding and protection concepts; NO canonical wiring modification. */
(function(root){'use strict';
const L=root.DTSTutorialLessons;if(!L||L._groundingFirst10Specific)return;
const rows=[["Koruma topraklamasının görevi, arıza halinde dokunulabilir metal bölümlerde tehlikeli gerilim oluşma riskini azaltmaya yardımcı olmaktır.","PE iletkeninin amacı nedir?",["Arıza korumasının parçası olmak","Normal yük akımını taşımak","Faz hattının yerine geçmek"]],["Eş potansiyel bağlantı, aynı anda dokunulabilen iletken bölümler arasında gerilim farkını sınırlandırmaya yardımcı olur.","Eş potansiyel baranın amacı nedir?",["Potansiyel farkını azaltmaya yardımcı olmak","Sigortayı gereksiz kılmak","Gerilimi yükseltmek"]],["Kolon, linye ve sorti boyunca koruma iletkeninin sürekliliği, koruma düzeninin bir parçasıdır.","PE hattında hangi özellik önemlidir?",["Sürekliliğin korunması","Fazla birleştirilmesi","Normalde yük akımı taşıması"]],["Dağıtım panosunda koruma iletkenlerinin uygun bara ve koruma düzeniyle ilişkisi tasarımla doğrulanır.","Panodaki PE barasının görevi nedir?",["Koruma iletkenlerini uygun noktada toplamak","Fazları kısa devre etmek","Nötrü her koşulda rastgele birleştirmek"]],["Motorun metal gövdesi, uygun koruma tasarımında PE bağlantısına ihtiyaç duyabilir; bu bağlantı motorun çalışma akımı yolu değildir.","Motor gövdesi PE hattı neden bulunur?",["Dokunmaya karşı arıza korumasına katkı için","Motoru daha hızlı döndürmek için","Faz akımını normalde gövdeden geçirmek için"]],["Prizde koruma kontağının bulunması tek başına tesisatın güvenli olduğunu kanıtlamaz; ölçüm ve uygunluk kontrolü yetkin kişi işidir.","Prizde koruma kontağı görülmesi neyi kanıtlar?",["Tek başına güvenli tesisatı kanıtlamaz","Bütün testlerin geçtiğini","Topraklama direncinin sıfır olduğunu"]],["Topraklama direnci ölçümü uygun yöntem ve ölçüm cihazıyla yetkin kişilerce yapılır; tek sonuç tüm korumaların doğrulandığı anlamına gelmez.","Topraklama ölçümünün yorumunda ne önemlidir?",["Yöntem ve tesisat koşullarına göre değerlendirme","Her yerde aynı sınır değeri varsaymak","Bir ohmmetreyi rastgele prize takmak"]],["Yalıtım direnci ölçümünde devrenin enerjisiz bırakılması ve bağlı hassas ekipmanın korunması gerekir; yetkin personel uygular.","Yalıtım direnci ölçümünde ilk güvenlik ilkesi nedir?",["Uygun enerjisiz ve güvenli koşullar","Canlı uçları elle yoklamak","Tüm cihazlara ölçüm gerilimi uygulamak"]],["Yıldırımdan korunma sistemi ayrı tasarım ve düzenli kontrol gerektirir; koruma iletkenleri gelişi güzel birleştirilmez.","Paratoner iletkenleri için doğru yaklaşım nedir?",["Projeye ve standarda göre tasarım ve kontrol","Rastgele bir metal boruya bağlamak","Hiç denetlememek"]],["Kaçak akım koruma düzeni, uygun tesisat tasarımında hata akımına karşı ek koruma sağlar; PE sürekliliğinin yerini almaz.","Kaçak akım koruma düzeni PE'nin yerine geçer mi?",["Hayır, korumalar birbirini tamamlar","Evet, PE'yi kaldırır","Her kısa devrede kabloyu izole eder"]]];
for(let i=0;i<rows.length;i++){
 const id='installation-grounding-src-'+String(i+1).padStart(2,'0'),l=L.byId[id];
 if(!l||l.topicId!=='installation-grounding')throw Error('Grounding source lesson missing '+id);
 const [story,question,options]=rows[i];
 // SC102 has an authored, native-pinned five-step PE-tracing experiment.
 // Preserve it only for the exact vetted device identities and both PE wires;
 // a substituted product, changed terminal or absent wire must remain REVIEW.
 if(id==='installation-grounding-src-01'&&l.kind==='wiring'&&
    l.pedagogyReview?.noSubstitute===true&&l.pedagogyReview?.reviewed===true&&
    l.beginnerSteps?.length===5&&
    JSON.stringify(l.project?.components?.map(c=>[c.id,c.typeId]))===
      JSON.stringify([['g1','supply-1p'],['x1','terminal-pe'],['e1','ground']])&&
    JSON.stringify(l.project?.wires?.map(w=>[w.from?.c,w.from?.p,w.to?.c,w.to?.p,w.role]))===
      JSON.stringify([['g1','PE','x1','1','PE'],['x1','2','e1','PE','PE']])){
  l.quiz={question,options:[...options],answer:0,why:story};
  continue;
 }
 // SC103 has a separately authored five-step BPE tracing experiment. The
 // conceptual fallback remains mandatory for any unverified device, pin,
 // PE role, wire or stale guided step; this is not a safety certification.
 if(id==='installation-grounding-src-02'&&l.kind==='wiring'&&
    l.pedagogyReview?.noSubstitute===true&&l.pedagogyReview?.reviewed===true&&
    l.pedagogyReview?.semanticPilot==='MQ07_WIRED_FIRST10_20261014'&&
    l.beginnerSteps?.length===5&&
    JSON.stringify(l.project?.components?.map(c=>[c.id,c.typeId]))===
      JSON.stringify([['g1','supply-1p'],['b1','bar-pe'],['x1','terminal-pe'],['s1','socket-power'],['e1','ground']])&&
    l.materials?.length===5&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    JSON.stringify(l.project?.wires?.map(w=>[w.from?.c,w.from?.p,w.to?.c,w.to?.p,w.role]))===
      JSON.stringify([['g1','PE','b1','1','PE'],['b1','4','x1','1','PE'],
        ['x1','2','s1','PE','PE'],['b1','5','e1','PE','PE']])&&
    l.steps?.length===4&&l.project.wires.every((w,n)=>{
      const s=l.steps[n];return s?.from?.c===w.from.c&&s?.from?.p===w.from.p&&
        s?.to?.c===w.to.c&&s?.to?.p===w.to.p&&s?.role===w.role;
    })){
  l.quiz={question,options:[...options],answer:0,why:story};
  continue;
 }
 // SC104 is deliberately a no-wire reference lesson, not a solved PE path.
 // Keep its explicit continuity/measurement warnings and specific quiz only
 // while every authored reference and the REVIEW safety gate remain intact.
 if(id==='installation-grounding-src-03'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_PE_CONTINUITY'&&
    l.pedagogyReview?.peContinuityAcceptance===false&&
    l.pedagogyReview?.earthResistanceAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','bar-pe','BPE'],['pg1','terminal-pe','PE-K'],
        ['pg2','terminal-pe','PE-L'],['pg3','terminal-pe','PE-S'],['pg4','ground','ET']])&&
    l.materials?.length===5&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /kayıtlı terminal bağlantısı YOKTUR/.test(l.explanation||'')&&
    /hiçbir gerçek bağlantı kurulmadığını/.test(l.beginnerSteps[1])&&
    /gerçek PE hattı tamamlandı denemez/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC105 is a four-symbol, NO-WIRE PE/neutral distinction reference card.
 // Never imply a neutral bus or a verified protective-earth panel exists.
 // Preserve authored warnings only while the exact source and acceptance
 // boundaries are intact. Every mutated topology falls back to generic REVIEW.
 if(id==='installation-grounding-src-04'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId]))===
      JSON.stringify([['pg0','supply-3p'],['pg1','mcb-3p'],['pg2','bar-pe'],['pg3','ground']])&&
    l.materials?.length===4&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /PE barasının nötr barasıyla aynı görevde olduğu varsayılmaz/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    /normal çalışma akımını taşımak için değil/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC106 has ONLY cable and terminal reference symbols: no motor or PE path.
 // Preserve the authored distinction between motor winding current and body
 // protection, plus its missing-measurement warning, only for exact source.
 if(id==='installation-grounding-src-05'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','tutorial-conductor-cable','X1'],['pg1','terminal-2','X2']])&&
    l.materials?.length===2&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /Koruma iletkeninin varlığı tek başına izolasyon testinin/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /gerçek PE sürekliliği bu sahnede ölçülmüyor/.test(l.beginnerSteps[2])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    /normal çalışma akımını taşımak için değil/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC107 is a socket/PE/earth reference card with NO actual wiring or tested
 // installation. Keep its L/N/PE visual-identification cautions only for the
 // exact original three symbolic references and unpassed acceptance gates.
 if(id==='installation-grounding-src-06'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','socket-power','X1'],['pg1','terminal-pe','X2'],['pg2','ground','X3']])&&
    l.materials?.length===3&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /Sadece renk veya görünüşten süreklilik, kutuplama ve koruma başarısı doğrulanamaz/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /ölçüm kanıtının eksik olduğunu/.test(l.beginnerSteps[2])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    /normal çalışma akımını taşımak için değil/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC108 has a symbolic tester WITHOUT usable measurement terminals, not a
 // live earth-resistance solver. A fabricated Ω reading must never inherit
 // its original teaching text or safety acceptance.
 if(id==='installation-grounding-src-07'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','tutorial-earth-tester','X1'],['pg1','ground','X2']])&&
    l.materials?.length===2&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /bağlantı terminalleri ve çalışır toprak direnci ölçüm çözümü yoktur/.test(l.explanation||'')&&
    /bu kartta gerçek bir Ω değeri ölçülmez/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /Ω değeri üretme/.test(l.beginnerSteps[2])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    /normal çalışma akımını taşımak için değil/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC109 tester has illustrated L/E markings but NO wired test voltage or
 // measured MΩ solver. Preserve explicit source boundaries only for the exact
 // three reference items, zero wires, and unpassed safety acceptance gates.
 if(id==='installation-grounding-src-08'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','tutorial-insulation-tester','X1'],['pg1','terminal-2','X2'],['pg2','ground','X3']])&&
    l.materials?.length===3&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /bağlantı kabloları, gerçek test gerilimi ve doğrulanmış MΩ ölçüm modeli yoktur/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /MΩ sonucu uydurma/.test(l.beginnerSteps[2])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    /Öğretici artık konu dışı şablon kullanmaz/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC110 has merely a symbolic conductor and terminal: NO air terminal,
 // lightning down-conductor route, earth electrode or verified LPS design.
 // Preserve PE/lightning distinction only for the exact unaccepted source.
 if(id==='installation-grounding-src-09'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','tutorial-conductor-cable','X1'],['pg1','terminal-2','X2']])&&
    l.materials?.length===2&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /bina PE ağından bağımsız bir oyuncak devre değildir/.test(l.explanation||'')&&
    /Kesit ve iniş güzergâhı standarda göre tasarlanır/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /yakalama ucu, iniş iletkeni ve topraklayıcıyı kavramsal sırayla/.test(l.beginnerSteps[2])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    /Öğretici artık konu dışı şablon kullanmaz/.test(l.quiz?.why||'')&&
    l.quiz?.answer===0){
  continue;
 }
 // SC111 has an unconnected RCD, source, socket and PE reference; no trip
 // current/time experiment. Its inherited generic quiz falsely names an
 // ammeter and resistive load. Preserve the four authored cautions and replace
 // that quiz only for the exact reviewed symbolic source and unchanged gates.
 if(id==='installation-grounding-src-10'&&l.kind==='quiz'&&
    l.project?.referenceOnly===true&&l.project.wires?.length===0&&
    l.project.junctions?.length===0&&l.steps?.length===0&&
    l.pedagogyReview?.noSubstitute===true&&
    l.pedagogyReview?.titleTopologyStatus==='REVIEW'&&
    l.pedagogyReview?.titleTopologyIssue==='NO_WIRED_CIRCUIT'&&
    l.pedagogyReview?.physicalAcceptance===false&&
    l.pedagogyReview?.windowsVisualAcceptance===false&&
    l.pedagogyReview?.independentPedagogicalAcceptance===false&&
    l.beginnerSteps?.length===4&&
    JSON.stringify(l.project.components?.map(c=>[c.id,c.typeId,c.ref]))===
      JSON.stringify([['pg0','supply-1p','G1'],['pg1','rcd-2p','F1'],['pg2','socket-power','X1'],['pg3','ground','PE']])&&
    l.materials?.length===4&&l.project.components.every((c,n)=>
      l.materials[n]?.componentId===c.id&&l.materials[n]?.typeId===c.typeId)&&
    /aşırı akım korumasıyla aynı görevde değildir/.test(l.explanation||'')&&
    /Gerçek açma süresi ve kaçak akım sonucu ölçülmedikçe/.test(l.explanation||'')&&
    /kablolu bir laboratuvar ağı olmadığını/.test(l.beginnerSteps[1])&&
    /akım farkı ve aşırı akım arızası kavramlarını ayır/.test(l.beginnerSteps[2])&&
    /gerçek ölçüm sonucu henüz kabul edilmemiştir/.test(l.beginnerSteps[3])&&
    l.quiz?.question==='Bu derste ekrandaki malzemeler neden özellikle seçildi?'&&
    /Ampermetre, Dirençli yük/.test(l.quiz?.why||'')&&l.quiz?.answer===0){
  l.quiz={question:'Kaçak akım koruma düzeni hangi akım farkını algılar?',
    options:['Faz ve nötr akımları arasındaki farkı','Yalnız aşırı akım eşiğini','PE üzerinden normal yük akımını'],
    answer:0,why:'RCD faz ve nötr akımları arasındaki farkı değerlendirir; aşırı akım korumasının veya PE sürekliliğinin yerine geçmez. Bu dersin kaynak, RCD, priz ve toprak sembolleri kablosuz referanstır; gerçek açma akımı ve süresi ölçülmedi.'};
  continue;
 }
 l.explanation=story+' Bu anlatım bir kavram örneğidir; genel şema doğrulanmış gerçek saha bağlantısı değildir. Canlı elektrik tesisatlarında yalnız yetkin kişiler çalışmalıdır.';
 l.learningGoal=question;
 l.beginnerSteps=['Önce koruma amacını düşün: '+story,question,'Doğru yanıtın neden güvenli olduğunu kendi sözlerinle açıkla.'];
 l.quiz={question,options:[...options],answer:0,why:story};
 l.pedagogyReview={...l.pedagogyReview,version:'20261023-grounding-first10-specific1',codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:true};
}
L._groundingFirst10Specific=true;
})(typeof window==='undefined'?globalThis:window);
