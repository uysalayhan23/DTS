/* A23: repair stale learner-facing guides after all canonical topology layers.
 * This layer never edits a project, wire, acceptance review, or historical layer.
 * Fail closed on changed graph identity instead of inventing a new lesson. */
(function(root){'use strict';
const L=root.DTSTutorialLessons;if(!L||L._a23PracticeRepair)return;
const pinned={"motor-direct-power-src-08":{"components":[["g1","supply-3p"],["sw","packet-switch-3p"],["motor","motor-3p"]],"wires":[["g1","L1","sw","1","POWER"],["g1","L2","sw","3","POWER"],["g1","L3","sw","5","POWER"],["sw","2","motor","U","POWER"],["sw","4","motor","V","POWER"],["sw","6","motor","W","POWER"],["g1","PE","motor","PE","PE"]],"oldVersion":"practice-n1"},"motor-direct-power-src-09":{"components":[["g1","supply-3p"],["stop","push-nc"],["start","push-no"],["coil","coil-contactor"],["main","main-contact"],["motor","motor-3p"],["hold","contact-no"],["kt","coil-delay-on"],["runNO","contact-no"],["timeNC","contact-nc"],["coilM","coil-contactor"]],"wires":[["g1","L1","stop","21","L1"],["stop","22","start","13","L1"],["start","14","coil","A1","L1"],["coil","A2","g1","N","N"],["stop","22","hold","13","L1"],["hold","14","coil","A1","L1"],["g1","L1","main","1","L1"],["main","2","motor","U","L1"],["g1","L2","main","3","L2"],["main","4","motor","V","L2"],["g1","L3","main","5","L3"],["main","6","motor","W","L3"],["g1","PE","motor","PE","PE"],["coil","A1","kt","A1","L1"],["kt","A2","g1","N","N"],["g1","L1","runNO","13","L1"],["runNO","14","timeNC","21","L1"],["timeNC","22","coilM","A1","L1"],["coilM","A2","g1","N","N"]],"oldVersion":"practice-n1"},"motor-direct-power-outline-019":{"components":[["g","supply-dc-plus"],["stop","push-nc"],["start","push-no"],["hold","contact-no"],["coil","coil-relay"],["signalNO","contact-no"],["lamp","lamp-green"]],"wires":[["g","P","stop","21","CONTROL"],["stop","22","start","13","CONTROL"],["start","14","coil","A1","CONTROL"],["coil","A2","g","M","0V"],["stop","22","hold","13","CONTROL"],["hold","14","coil","A1","CONTROL"],["g","P","signalNO","13","CONTROL"],["signalNO","14","lamp","X1","CONTROL"],["lamp","X2","g","M","0V"]],"oldVersion":"practice-n1"},"motor-direct-power-outline-020":{"components":[["supply","supply-3p"],["selector","selector-3"],["coil1","coil-contactor"],["coil2","coil-contactor"],["forward","main-contact"],["reverse","main-contact"],["motor","motor-3p"],["lockF","contact-nc"],["lockR","contact-nc"]],"wires":[["supply","L1","selector","11","L1"],["coil1","A2","supply","N","N"],["coil2","A2","supply","N","N"],["supply","L1","forward","1","L1"],["supply","L1","reverse","1","L1"],["forward","2","motor","U","CONTROL"],["reverse","2","motor","W","CONTROL"],["supply","L2","forward","3","L2"],["supply","L2","reverse","3","L2"],["forward","4","motor","V","CONTROL"],["reverse","4","motor","V","CONTROL"],["supply","L3","forward","5","L3"],["supply","L3","reverse","5","L3"],["forward","6","motor","W","CONTROL"],["reverse","6","motor","U","CONTROL"],["supply","PE","motor","PE","PE"],["selector","13","lockR","21","L1"],["lockR","22","coil1","A1","L1"],["selector","14","lockF","21","L1"],["lockF","22","coil2","A1","L1"]],"oldVersion":"practice-n1"},"electronic-component-basics-outline-029":{"components":[["ps","arduino-bench-supply"],["board","arduino-uno"],["trigger","push-no"],["irres","arduino-resistor-220"],["tx","arduino-ir-tx-38khz"],["rx","arduino-ir-rx-38khz"],["ledres","arduino-resistor-220"],["led","arduino-led"]],"wires":[["ps","P","trigger","13","SIGNAL"],["trigger","14","irres","1","SIGNAL"],["irres","2","tx","A","SIGNAL"],["tx","K","ps","M","SIGNAL"],["ps","P","rx","VCC","SIGNAL"],["ps","M","rx","GND","SIGNAL"],["rx","OUT","board","D2","SIGNAL"],["ps","P","board","5V","SIGNAL"],["ps","M","board","GND","SIGNAL"],["board","D9","ledres","1","SIGNAL"],["ledres","2","led","A","SIGNAL"],["led","K","ps","M","SIGNAL"]],"oldVersion":"sc-ir-audio-native-v1"},"electronic-component-basics-outline-030":{"components":[["ps","arduino-bench-supply"],["board","arduino-uno"],["trigger","push-no"],["irres","arduino-resistor-220"],["tx","arduino-ir-tx-38khz"],["rx","arduino-ir-rx-38khz"],["relay","arduino-relay-1ch"],["lamp","lamp-green"]],"wires":[["ps","P","trigger","13","SIGNAL"],["trigger","14","irres","1","SIGNAL"],["irres","2","tx","A","SIGNAL"],["tx","K","ps","M","SIGNAL"],["ps","P","rx","VCC","SIGNAL"],["ps","M","rx","GND","SIGNAL"],["rx","OUT","board","D2","SIGNAL"],["ps","P","board","5V","SIGNAL"],["ps","M","board","GND","SIGNAL"],["board","D9","relay","SIG","SIGNAL"],["ps","P","relay","VCC","SIGNAL"],["ps","M","relay","GND","SIGNAL"],["ps","P","relay","COM","SIGNAL"],["relay","NO","lamp","X1","SIGNAL"],["lamp","X2","ps","M","SIGNAL"]],"oldVersion":"sc-ir-audio-native-v1"},"electronic-component-basics-outline-033":{"components":[["ps","arduino-bench-supply"],["board","arduino-uno"],["sound","arduino-sound-sensor"],["relay","arduino-relay-1ch"],["lamp","lamp-green"]],"wires":[["ps","P","sound","VCC","SIGNAL"],["ps","M","sound","GND","SIGNAL"],["sound","DO","board","D2","SIGNAL"],["ps","P","board","5V","SIGNAL"],["ps","M","board","GND","SIGNAL"],["board","D9","relay","SIG","SIGNAL"],["ps","P","relay","VCC","SIGNAL"],["ps","M","relay","GND","SIGNAL"],["ps","P","relay","COM","SIGNAL"],["relay","NO","lamp","X1","SIGNAL"],["lamp","X2","ps","M","SIGNAL"]],"oldVersion":"sc-ir-audio-native-v1"}};
const ids=Object.keys(pinned),plans=[];
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const label=(p,e)=>{const c=p.components.find(c=>c.id===e.c);return (c.label||c.ref||c.id)+' / '+e.p;};
for(const id of ids){
 const l=L.byId[id],p=l?.project,g=l?.practiceGuide,expected=pinned[id];
 if(!p||!g||g.version!==expected.oldVersion||l.kind!=='wiring'||g.method!=='virtual-circuit-check'||
 !same(p.components.map(c=>[c.id,c.typeId]),expected.components)||
 !same(p.wires.map(w=>[w.from.c,w.from.p,w.to.c,w.to.p,w.role]),expected.wires)||
 !same(l.steps.map(w=>[w.from.c,w.from.p,w.to.c,w.to.p,w.role]),expected.wires)||
 l.pedagogyReview?.physicalAcceptance!==false||g.physicalTestAccepted===true||g.pedagogicalAcceptance===true)
  throw Error('A23 practice source/review changed: '+id);
 const links=p.wires.map((w,i)=>'Kaynak bağlantısı '+(i+1)+': '+w.from.c+'/'+w.from.p+' → '+w.to.c+'/'+w.to.p+' ('+w.role+'). '+label(p,w.from)+' ile '+label(p,w.to)+' arasındaki kayıtlı sanal bağlantıyı incele.');
 const special=id==='motor-direct-power-src-08';
 const exercises=special?[
  'Sanal şalteri kapalı ve açık durumda karşılaştır; üç motor fazının durumunu izle.',
  'Düzenlenebilir sanal kopyada bir fazı ayır; motorun çalışmadığını doğrula ve kabloyu geri yükle.',
  'PE gövde bağlantısı ayrı bir koruma yoludur; bu sanal deney gerçek koruma kabulü değildir.'
 ]:g.version==='sc-ir-audio-native-v1'?[...g.steps]:[...l.beginnerSteps];
 const observations=special?['Aç-kapa şalteri 1–2, 3–4, 5–6 kontaklarıyla sanal motor U/V/W yolunu kontrol eder.','Sanal kapalı/açık ve eksik faz koşullarını karşılaştır. Fiziksel kabul açık.']:
 g.version==='sc-ir-audio-native-v1'?[...g.observations]:['Kayıtlı sanal bağlantıların uçlarını ve kumanda durumlarını karşılaştır.','Kablo kopması ve başlangıç durumlarını yalnız sanal kopyada incele; fiziksel ve bağımsız pedagojik kabul verilmemiştir.'];
 const guide={...g,virtualOnly:true,canonicalGraphUnchanged:true,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
  steps:[...links,...exercises],observations};
 plans.push({l,guide,special});
}
// Preflight every target before mutating a single guide.
for(const {l,guide,special} of plans){
 l.practiceGuide=guide;
 if(special){
  l.summary='Üç kutuplu aç-kapa paket şalter, sanal üç fazlı motorun güç yolunu 1–2, 3–4, 5–6 kontaklarıyla açar veya kapatır.';
  l.explanation='Sanal L1/L2/L3 fazları şalterin 1/3/5 girişlerine, 2/4/6 çıkışları motorun U/V/W uçlarına gider. Kapalı ve açık şalter durumlarını karşılaştır. PE motor gövdesinin ayrı koruma yoludur. Bu örnek gerçek şebeke, motor koruması veya fiziksel güvenlik kabulü değildir.';
  l.beginnerSteps=guide.steps.slice(l.project.wires.length);
  const purposes={g1:'Üç fazlı sanal besleme ve ayrı PE referansı.',sw:'Üç kutuplu aç-kapa güç yolunu kumanda eder.',motor:'Sanal üç fazlı motor yükü; U/V/W ve PE uçları ayrı görevler taşır.'};
  l.materials=l.project.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label||c.ref,why:purposes[c.id]}));
 }
}
L._a23PracticeRepair=true;
})(typeof window==='undefined'?globalThis:window);
