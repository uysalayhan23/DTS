
/* B90: exact reference-only NOT; canonical graph and quiz unchanged. */
(function(root,pinned,quiz){
 const l=root.DTSTutorialLessons?.byId?.["digital-logic-apps-src-03"];
 if(!l||l.batch90Analytic||l.kind!=="quiz"||JSON.stringify(l.project)!==pinned||JSON.stringify(l.quiz)!==quiz)return;
 const freeze=Object.freeze;
 function valid(x){if(x!==0&&x!==1&&x!==null)throw new RangeError("logic input must be 0, 1 or null");return x;}
 function evaluate(a){valid(a);return a===null?null:1-a;}
 function cascade(a,stages){valid(a);if(!Number.isSafeInteger(stages)||stages<0)throw new RangeError("stages must be a nonnegative safe integer");return a===null?null:stages%2?1-a:a;}
 function observe(a){const output=evaluate(a);return freeze({a,output,determinate:output!==null,reason:a===null?"UNKNOWN_INPUT":"INVERTED"});}
 function compare(a,stages,observed){valid(observed);const expected=cascade(a,stages);return freeze({expected,observed,status:expected===null||observed===null?"UNDETERMINED":expected===observed?"MATCH":"MISMATCH"});}
 const truthTable=freeze([0,1].map(observe));
 l.batch90Analytic=freeze({version:"B90",scope:"ideal NOT reference only; null is unknown logic, not Z or a floating pin; no voltage, timing, electrical or native simulation",evaluate,cascade,observe,compare,truthTable});
 l.explanation+=" B90: Bir eviricide 0 → 1 ve 1 → 0 olur. İkinci evirici ilk sonucu tekrar tersler; böylece başlangıçtaki değer geri gelir. Tek sayıda tersleme değeri değiştirir, çift sayıda tersleme korur; sıfır aşama da değeri korur. Giriş bilinmiyorsa kaç ideal evirici kullanılırsa kullanılsın sonuç bilinmez. Bu durum Z (yüksek empedans) veya boşta bırakılan fiziksel pin anlamına gelmez. Mantıksal tersleme negatif gerilim üretmek değildir. SN74HC04N referans kartında kablo ve besleme yoktur; gerçek giriş eşikleri, çıkış gerilimleri, geçiş gecikmesi ve fiziksel deney bu mantık modelinden çıkarılamaz.";
})(typeof window!=='undefined'?window:globalThis,"{\"version\":7,\"workspaceMode\":\"control\",\"projectId\":\"tutorial-session-source-digital-logic-apps-src-03\",\"name\":\"Öğretici · NOT (DEĞİL) kapısı\",\"symbolNorm\":\"IEC\",\"preferredAppearance\":\"material\",\"components\":[{\"id\":\"pg0\",\"typeId\":\"sn74hc04n\",\"x\":100,\"y\":170,\"rotation\":0,\"ref\":\"X1\",\"label\":\"NOT (DEĞİL) kapısı\",\"state\":false,\"address\":\"\",\"note\":\"\",\"realElectronicsReplacement\":true}],\"wires\":[],\"junctions\":[],\"colorRoles\":{\"#e53935\":\"L1\",\"#f97316\":\"L2\",\"#f4c430\":\"L3\",\"#1e88e5\":\"N\",\"#16a34a\":\"PE\",\"#8b5a2b\":\"+24V\",\"#111827\":\"0V\",\"#43a047\":\"SIGNAL\",\"#808080\":\"CONTROL\"},\"referenceOnly\":true,\"tutorialLesson\":{\"id\":\"digital-logic-apps-src-03\",\"topicId\":\"digital-logic-apps\",\"phase\":\"quiz\",\"step\":0,\"level\":3}}","{\"question\":\"A=0 iki NOT işleminden geçerse sonuç nedir?\",\"options\":[\"1\",\"Z\",\"0\"],\"answer\":2,\"why\":\"A=0 için Y=1; A=1 için Y=0.\"}");
