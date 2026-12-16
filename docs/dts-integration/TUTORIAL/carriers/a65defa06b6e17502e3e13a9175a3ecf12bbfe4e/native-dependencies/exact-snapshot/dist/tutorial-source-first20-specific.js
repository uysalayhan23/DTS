/* SC082-SC101: individual source-outline teaching; canonical topologies unchanged. */
(function(root){'use strict';
const L=root.DTSTutorialLessons;if(!L||L._sourceFirst20Specific)return;
const rows=[["DC akımının yönü sabittir; pil ve adaptörler günlük örneklerdir.","Doğru akımın temel özelliği nedir?",["Akım yönünün normalde sabit olması","Her yarım periyotta yön değiştirmesi","Kutup taşımaması"]],["DC kaynağını seçerken gerilim, polarite ve akım sınırını yük ile karşılaştırırız.","DC kaynağını bağlamadan önce neyi kontrol ederiz?",["Gerilim ve polarite","Yalnız kablo rengi","Anahtar şekli"]],["Özdeş piller uygun yönde seri bağlandığında gerilimleri toplanır.","İki adet 1,5 V pil ideal seri bağlandığında toplam gerilim kaç V olur?",["3 V","1,5 V","0 V"]],["Paralel pil gruplarında eşit gerilim ve uyumluluk önemlidir; farklı pilleri rastgele birleştirmeyiz.","Özdeş 1,5 V piller ideal paralel bağlandığında gerilim kaç V olur?",["1,5 V","3 V","6 V"]],["Seri bağlantı gerilimi, uyumlu paralel kolların birleştirilmesi ise kullanılabilir kapasiteyi etkiler.","Seri-paralel düzende hangi ifade doğrudur?",["Seri kol gerilimi etkiler","Paralel bağlantı gerilimi mutlaka iki katına çıkarır","Pil yönleri önemsizdir"]],["Ohm Kanununa göre U = I × R; direnç üzerinden geçen akımı gerilim ve dirençle buluruz.","12 V altında 6 Ω ideal dirençten kaç A geçer?",["2 A","72 A","0,5 A"]],["Seri devrede her elemandan aynı akım geçer; gerilim düşümleri toplamı kaynak gerilimini verir.","Seri dirençlerde hangi büyüklük ortaktır?",["Akım","Her dirençteki gerilim","Her dirençte harcanan güç"]],["Paralel kolların uç gerilimleri aynıdır; toplam akım kollara dağılır.","Paralel iki direnç için hangi büyüklük aynıdır?",["Uç gerilimi","Kol akımı","Direnç değeri"]],["Karışık devre çözümünde önce seri ve paralel alt grupları belirler, sonra eşdeğerleri hesaplarız.","Karışık devre çözümünde ilk adım hangisidir?",["Seri-paralel alt grupları ayırmak","Tüm dirençleri toplamak","Bütün kol akımlarını eşit saymak"]],["Kirchhoff düğüm kuralı, düğüme giren toplam akımın çıkan toplam akıma eşit olduğunu söyler.","Düğüme 2 A ve 1 A giriyorsa toplam çıkan akım kaç A olur?",["3 A","1 A","0 A"]],["Voltmetre ölçülen iki noktanın arasına paralel bağlanır; DC ölçümde polarite önemlidir.","Voltmetre bir yükün uçlarına nasıl bağlanır?",["Paralel","Seri","Tek uçla"]],["Ampermetre akım yoluna seri bağlanır; paralel bağlamak kısa devre riski doğurur.","Ampermetre devreye nasıl bağlanır?",["Seri","Paralel","Tek uçla"]],["Direnç ölçümünden önce enerjiyi keser, multimetrede ohm kademesini seçeriz.","Ohmmetreyle ölçümden önce ne yapılır?",["Enerji kesilir","Yüksek gerilim uygulanır","Akım girişi kısa devre edilir"]],["Pens ampermetre ile tek iletkenin çevresindeki manyetik alan ölçülür; gidiş ve dönüşü birlikte kavramayız.","Pens ampermetrenin çenesine ne alınmalıdır?",["Tek akım iletkeni","Gidiş ve dönüş beraber","Boş hava"]],["Frekansmetre periyodik sinyalin saniyedeki tekrar sayısını Hz olarak gösterir.","50 Hz sinyalin yaklaşık periyodu kaç saniyedir?",["0,02","2","50"]],["Wattmetre etkin gücü ölçmek için uygun gerilim ve akım ölçüm yollarını kullanır.","Wattmetre hangi büyüklüğü ölçer?",["Etkin güç","Yalnız direnç","Devir"]],["Kosinüsfimetre AC devrede gerilim ile akımın faz ilişkisine bağlı güç katsayısını gösterir.","Güç katsayısı ölçümü esas olarak hangi devre için kullanılır?",["AC devre","Sabit DC pil","Enerjisiz direnç"]],["Elektrik sayacı kullanılan enerjiyi zaman boyunca biriktirir ve genellikle kWh gösterir.","Elektrik sayacı hangi büyüklüğü kaydeder?",["Enerji","Direnç","Devir"]],["Takometre bir motor milinin dönme hızını ölçer; sonucu rpm ile gösterebilir.","Takometre hangi büyüklüğü ölçer?",["Devir/dakika","Gerilim","Enerji"]],["Sensör çıkışı ölçülürken sinyal türü, ortak referans ve uygun multimetre kademesi kontrol edilir.","DC sensör sinyali ölçümünde hangisi önemlidir?",["Ortak referans ve DC voltaj kademesi","Yalnız süreklilik sesi","Yalnız pens çenesi"]]];
const practice=["Elindeki küçük fenerdeki pilin akımı düşün: pilin artı ve eksi uçlarını doğru bağladığında yük aynı yönde beslenir.","Yeni bir adaptör seçtiğini düşün. Fişin uyduğu kadar çıkış gerilimi ve kutupların uyumu da önemlidir.","İki kalem pili art arda yerleştirdiğinde gerilimin nasıl değiştiğini gözünün önüne getir.","İki uyumlu pili paralel düşün: uçlardaki gerilim büyümez; koşullar uygun olduğunda kapasite artabilir.","Dört özdeş pili iki seri kol ve iki paralel grup olarak hayal et. Önce her seri kolun gerilimini hesapla.","12 voltluk kaynak ile 6 ohmluk direnci eşleştir. Akımın kaç amper olacağını birlikte bulalım.","İki direnci tek yol üzerinde düşün. Akımın neden ikisinden de aynı geçtiğini izle.","Bir kaynaktan ayrılan iki kolu düşün. Her kolun uçlarının aynı iki düğüme bağlı olduğuna dikkat et.","Karışık bir devre görünce hepsini bir kerede çözmek yerine küçük seri ve paralel grupları işaretle.","Bir düğüme iki farklı koldan akım geldiğini düşün. Akım kaybolmaz; çıkan kolların toplamına bak.","Bir lambanın gerilimini merak ettiğinde ölçü aletini lambanın iki ucuna getir; akım yolunu bölmen gerekmez.","Bir koldan geçen akımı ölçmek için aleti o kolun yoluna seri olarak yerleştir; paralel ölçüm güvenli değildir.","Direnç ölçmeden önce güç kaynağını kapat. Enerjili devrede ohm kademesini kullanma.","Pensin içine hem gidiş hem dönüş kablosunu birlikte alırsan alanlar birbirini dengeleyebilir; tek iletkeni seç.","Şebeke dalgasını düşün: saniyede 50 kez tekrarlanan bir işaretin tek çevrimi 0,02 saniyedir.","Bir yükün ne kadar etkin güç çektiğini anlamak için gerilimle akımı birlikte değerlendirmek gerekir.","AC motorda akım ile gerilimin aynı anda tepeye ulaşmaması güç katsayısını etkileyebilir.","Elektrik sayacının anlık güçten farklı olarak zaman içinde tüketilen enerjiyi biriktirdiğini düşün.","Bir motor milinin bir dakikada kaç tur döndüğünü saydığını düşün. Takometre bu hızı rpm olarak gösterir.","Bir sensörden gelen DC çıkışı ölçeceksen önce hangi ucun referans olduğunu bul, sonra uygun voltaj kademesini seç."];
const checkpoint=["Pil ve yük arasındaki akım yönünü tarif et.","Adaptör etiketinde çıkış gerilimini ve kutbu kontrol et.","İki adet 1,5 V pilin seri toplamını hesapla.","Paralel bağlı iki özdeş 1,5 V pilde uç gerilimini söyle.","İki seri pil kolunun paralel bağlandığında gerilimini karşılaştır.","U=I×R ile 12/6 hesabını yap.","Seri bağlı iki direncin akımını karşılaştır.","İki paralel kolun gerilimlerini karşılaştır.","Önce eşdeğer direnç hesabında hangi parçanın çözüleceğini belirle.","Düğüme 3 A girerse kaç A çıktığını açıkla.","Voltmeterin uçlarının nereye geleceğini seç.","Ampermetrenin akım yolundaki yerini seç.","Ohm kademesine geçmeden neyi kapatacağını söyle.","Pensin çenesinden geçecek tek iletkeni belirle.","50 Hz için bir periyodun süresini hesapla.","Wattmetrenin ölçtüğü büyüklüğü adlandır.","Güç katsayısının DC yerine AC ile ilişkisini söyle.","kWh ile W arasındaki farkı anlat.","Dönme hızı birimini söyle.","Sensörün sinyal ve referans uçlarını ayır."];
// Audited canonical component identities/types AND every conductor endpoint,
// captured before this final teaching overlay. Counts alone miss substituted devices.
const canonical={
 'dc-circuits-src-03':676679830,'dc-circuits-src-04':2097539911,
 'dc-circuits-src-05':1320921261,'dc-circuits-src-06':1338725543,
 'dc-circuits-src-07':1693517094,'dc-circuits-src-08':1701268420,
 'dc-circuits-src-09':3159883340,'dc-circuits-src-10':3699781849,
 'measurement-workshop-src-01':4206024484,'measurement-workshop-src-02':860031276,
 'measurement-workshop-src-03':722453807,'measurement-workshop-src-04':3096359494,
 'measurement-workshop-src-05':2788264252,'measurement-workshop-src-06':3983802489,
 'measurement-workshop-src-07':3983802489,'measurement-workshop-src-08':3983802489,
 'measurement-workshop-src-09':262003593,'measurement-workshop-src-10':2670390189
};
function topologyFingerprint(p){
 const data=JSON.stringify([p.components.map(c=>[c.id,c.typeId]),p.wires.map(w=>[w.from,w.to])]);
 let hash=2166136261;
 for(let i=0;i<data.length;i++)hash=Math.imul(hash^data.charCodeAt(i),16777619)>>>0;
 return hash;
}
for(let i=0;i<rows.length;i++){
 const topic=i<10?'dc-circuits':'measurement-workshop',id=topic+'-src-'+String(i%10+1).padStart(2,'0');
 const l=L.byId[id];if(!l||l.topicId!==topic)throw Error('Source lesson mismatch '+id);
 const [story,question,options]=rows[i];
 // SC082 already has a native-verified 24 V / 100 Ω free-probe experiment.
 // Keep its real measurement instructions; only retain this layer's unique quiz.
 if(id==='dc-circuits-src-01'&&l.dcUsageRich===true&&l.kind==='explore'&&
    l.project?.tutorialExplore?.type==='dc-usage'&&l.project.components.length===5&&l.project.wires.length===4){
  l.quiz={question,options:[...options],answer:0,why:story};
  continue;
 }
 // SC083 is likewise a solved 24 V / 1 kΩ wiring and movable-probe lesson.
 // Do not replace the verified instructions with an unverified concept card.
 if(id==='dc-circuits-src-02'&&l.dcSourceRich===true&&l.kind==='wiring'&&
    l.project?.tutorialExplore?.type==='dc-source-connections'&&l.project.components.length===5&&l.project.wires.length===4){
  l.quiz={question,options:[...options],answer:0,why:story};
  continue;
 }
 // SC084–SC101 already contain source-specific 4–8 step experiments. Retain
 // those authored instructions only if their complete verified topology holds.
 // A changed device type or a rewired terminal must fall back to REVIEW.
 if(canonical[id]===topologyFingerprint(l.project)&&
    l.beginnerSteps?.length>=4&&l.pedagogyReview?.reviewed===true){
  l.quiz={question,options:[...options],answer:0,why:story};
  continue;
 }
 
 l.learningGoal=checkpoint[i];
 l.explanation=practice[i]+' '+story+' Bu dersin mevcut genel örnek şeması konuya özel kablolu deney olarak doğrulanmış değildir.';
 l.beginnerSteps=['Örneği düşün: '+practice[i],checkpoint[i],'Doğru seçeneği neden seçtiğini kendi sözlerinle açıkla.'];
 l.quiz={question,options:[...options],answer:0,why:story};
 l.pedagogyReview={...l.pedagogyReview,version:'20261023-source-first20-specific1',codeImplemented:true,visualAcceptance:false,simulationAcceptance:false,preserveSourceCircuit:true,sourceOutlineConceptual:true};
}
L._sourceFirst20Specific=true;
})(typeof window==='undefined'?globalThis:window);
