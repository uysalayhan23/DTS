
/* B96: TI SCLS109H pp.3,9; exact reference card correction and ideal priority encoding */
(function(root,project,quiz,old,fixed){"use strict";
const l=root.DTSTutorialLessons?.byId?.["digital-logic-apps-src-09"];
if(!l||l.batch96Analytic||l.kind!=="quiz"||JSON.stringify(l.project)!==project||JSON.stringify(l.quiz)!==quiz||typeof l.explanation!=="string"||!l.explanation.includes(old)||!Array.isArray(l.beginnerSteps)||!l.beginnerSteps.includes(old))return;
const f=Object.freeze, valid=x=>x===0||x===1||x===null, keys=f(["A2","A1","A0","GS","EO"]), pins=f({EI:5,A2:6,A1:7,A0:9,GS:14,EO:15,VCC:16,GND:8,I0:10,I1:11,I2:12,I3:13,I4:1,I5:2,I6:3,I7:4});
function observe(ei,...inputs){
 if(!valid(ei)||inputs.length!==8||!inputs.every(valid))throw new RangeError("EI and eight pin levels: 0, 1 or null");
 const states=[];
 if(ei!==0)states.push({selected:null,mode:"DISABLED",bits:[1,1,1,1,1]});
 if(ei!==1){for(let i=7;i>=0;i--){if(inputs[i]!==1&&inputs.slice(i+1).every(x=>x!==0)){const c=7-i;states.push({selected:i,mode:"ACTIVE",bits:[c>>2,(c>>1)&1,c&1,0,1]});}}
 if(inputs.every(x=>x!==0))states.push({selected:null,mode:"NO_INPUT",bits:[1,1,1,1,0]});}
 const possibilities=f(states.map(s=>f({selected:s.selected,mode:s.mode,A2:s.bits[0],A1:s.bits[1],A0:s.bits[2],GS:s.bits[3],EO:s.bits[4]})));
 const outputs=f(Object.fromEntries(keys.map(k=>[k,possibilities.every(s=>s[k]===possibilities[0][k])?possibilities[0][k]:null])));
 return f({outputs,possibilities,determinate:possibilities.length===1});
}
function compare(observed,ei,...inputs){if(!Array.isArray(observed)||observed.length!==5||!Array.from(observed).every(valid))throw new RangeError("A2,A1,A0,GS,EO observations required");const r=observe(ei,...inputs),compatible=r.possibilities.filter(s=>keys.every((k,i)=>observed[i]===null||observed[i]===s[k]));return f({expected:r.outputs,status:!compatible.length?"MISMATCH":r.determinate&&observed.every(x=>x!==null)?"MATCH":"UNDETERMINED"});}
l.explanation=l.explanation.replace(old,fixed)+" B96: EI=1 kodlayıcıyı kapatır; beş çıkış 1 olur. EI=0 ve tüm I girişleri 1 ise A2A1A0=111, GS=1, EO=0. I0 etkinse kod yine 111 fakat GS=0, EO=1. I7 en yüksek önceliklidir. Bir girişin seviyesi bilinmiyorsa (null), olası mantık sonuçları birlikte değerlendirilir; bu yüksek empedans değildir. TI SCLS109H, Mart 2022, s.3 ve Tablo 8-1 s.9. İdeal kararlı mantık hesabı; gerçek devre, gerilim, geçiş anı veya fiziksel deney değildir.";
l.beginnerSteps=l.beginnerSteps.map(s=>s===old?fixed:s);
l.quiz={...l.quiz,question:"EI=0, I3 ve I6 etkin, diğerleri pasifken kod A2A1A0 nedir?"};
l.batch96Analytic=f({version:"B96",scope:"ideal steady-state, independent unknown inputs; not Z or physical acceptance",source:"https://www.ti.com/lit/ds/symlink/sn74hc148.pdf",pins,keys,observe,compare});
})(typeof window!=="undefined"?window:globalThis,"{\"version\":7,\"workspaceMode\":\"control\",\"projectId\":\"tutorial-session-source-digital-logic-apps-src-09\",\"name\":\"Öğretici · Encoder (kodlayıcı)\",\"symbolNorm\":\"IEC\",\"preferredAppearance\":\"material\",\"components\":[{\"id\":\"pg0\",\"typeId\":\"sn74hc148n\",\"x\":100,\"y\":170,\"rotation\":0,\"ref\":\"X1\",\"label\":\"Kodlayıcı / Encoder\",\"state\":false,\"address\":\"\",\"note\":\"\",\"realElectronicsReplacement\":true}],\"wires\":[],\"junctions\":[],\"colorRoles\":{\"#e53935\":\"L1\",\"#f97316\":\"L2\",\"#f4c430\":\"L3\",\"#1e88e5\":\"N\",\"#16a34a\":\"PE\",\"#8b5a2b\":\"+24V\",\"#111827\":\"0V\",\"#43a047\":\"SIGNAL\",\"#808080\":\"CONTROL\"},\"referenceOnly\":true,\"tutorialLesson\":{\"id\":\"digital-logic-apps-src-09\",\"topicId\":\"digital-logic-apps\",\"phase\":\"quiz\",\"step\":0,\"level\":9}}","{\"question\":\"I3 ve I6 etkin, diğerleri pasifken kod A2A1A0 nedir?\",\"options\":[\"110\",\"011\",\"001\"],\"answer\":2,\"why\":\"EI=0 ve I3 ile I6 etkinse I6 seçilir; 110 kodunun aktif düşük karşılığı 001.\"}","SN74HC148N: 15 EI, 10 A0, 9 A1, 7 A2 kod uçlarını bul.","SN74HC148N (PDIP-16): EI=5, A0=9, A1=7, A2=6, GS=14, EO=15; VCC=16, GND=8. I0–I7 pinleri sırasıyla 10, 11, 12, 13, 1, 2, 3, 4.");
