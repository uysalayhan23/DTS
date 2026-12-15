
/* B88: exact reference-only AND truth table; canonical graph unchanged. */
(function install(root,pinned){
 const l=root.DTSTutorialLessons?.byId?.["digital-logic-apps-src-01"];
 if(!l||l.batch88Analytic||l.kind!=="quiz"||JSON.stringify(l.project)!==pinned)return;
 const freeze=Object.freeze;
 function valid(x){if(x!==0&&x!==1&&x!==null)throw new RangeError("logic input must be 0, 1 or null");return x;}
 function evaluate(a,b){valid(a);valid(b);return a===0||b===0?0:a===1&&b===1?1:null;}
 function observe(a,b){const output=evaluate(a,b);return freeze({a,b,output,determinate:output!==null,reason:a===0||b===0?"CONTROLLING_ZERO":a===1&&b===1?"BOTH_ONE":"UNKNOWN_INPUT"});}
 const truthTable=freeze([0,1].flatMap(a=>[0,1].map(b=>observe(a,b))));
 function compare(a,b,observed){valid(observed);const expected=evaluate(a,b);return freeze({expected,observed,status:expected===null||observed===null?"UNDETERMINED":expected===observed?"MATCH":"MISMATCH"});}
 l.batch88Analytic=freeze({version:"B88",scope:"ideal combinational two-input Boolean AND reference only; null means unknown, not high impedance; no electrical thresholds, timing, physical safety or native simulation",evaluate,observe,compare,truthTable});
 l.explanation+=" B88: Bu karttaki SN74HC08N tek başına, kablosuz bir referanstır. İki girişin ideal mantık tablosunu 00, 01, 10 ve 11 sırasıyla incele: yalnız 11 durumunda Y=1. Bir giriş kesin 0 ise diğer giriş bilinmese de ideal VE sonucu 0 olur; bir giriş 1 ve diğeri bilinmiyorsa sonuç bilinmez. Bilinmeyen değer Z (yüksek empedans) ya da boşta bırakılmış fiziksel pin anlamına gelmez. Örnek olarak iki bağımsız izin koşulunu düşün; gerçek güvenlik devresi, güvenlik rölesi veya makine emniyeti tasarımı bu mantık kartıyla doğrulanamaz. Sanal mantık tablosu bir gerilim ölçümü değildir; besleme, eşik, çıkış akımı, gecikme ve fiziksel deney ayrı doğrulanmalıdır.";
})(typeof window!=='undefined'?window:globalThis,"{\"version\":7,\"workspaceMode\":\"control\",\"projectId\":\"tutorial-session-source-digital-logic-apps-src-01\",\"name\":\"Öğretici · AND (VE) kapısı\",\"symbolNorm\":\"IEC\",\"preferredAppearance\":\"material\",\"components\":[{\"id\":\"pg0\",\"typeId\":\"sn74hc08n\",\"x\":100,\"y\":170,\"rotation\":0,\"ref\":\"X1\",\"label\":\"AND (VE) kapısı\",\"state\":false,\"address\":\"\",\"note\":\"\",\"realElectronicsReplacement\":true}],\"wires\":[],\"junctions\":[],\"colorRoles\":{\"#e53935\":\"L1\",\"#f97316\":\"L2\",\"#f4c430\":\"L3\",\"#1e88e5\":\"N\",\"#16a34a\":\"PE\",\"#8b5a2b\":\"+24V\",\"#111827\":\"0V\",\"#43a047\":\"SIGNAL\",\"#808080\":\"CONTROL\"},\"referenceOnly\":true,\"tutorialLesson\":{\"id\":\"digital-logic-apps-src-01\",\"topicId\":\"digital-logic-apps\",\"phase\":\"quiz\",\"step\":0,\"level\":1}}");
