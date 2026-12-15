
/* B97: SN74HC138N independent unknowns and joint active-low output evidence. */
(function repair(root,project,quiz,explanation,steps){
"use strict";
const l=root.DTSTutorialLessons?.byId?.["digital-logic-apps-src-10"];
if(!l||l.batch97Analytic||l.kind!=="quiz"||JSON.stringify(l.project)!==project||JSON.stringify(l.quiz)!==quiz||l.explanation!==explanation||JSON.stringify(l.beginnerSteps)!==steps)return;
const f=Object.freeze, valid=x=>x===0||x===1||x===null, keys=f(Array.from({length:8},(_,i)=>"Y"+i)), pins=f({A:1,B:2,C:3,G2A:4,G2B:5,G1:6,Y7:7,GND:8,Y6:9,Y5:10,Y4:11,Y3:12,Y2:13,Y1:14,Y0:15,VCC:16});
function observe(...levels){
 if(levels.length!==6||!levels.every(valid))throw new RangeError("G1,G2A,G2B,C,B,A: 0, 1 or null");
 const [g1,g2a,g2b,c,b,a]=levels, states=[];
 if(g1!==1||g2a!==0||g2b!==0)states.push(null);
 if(g1!==0&&g2a!==1&&g2b!==1)for(let i=0;i<8;i++)if([c,b,a].every((x,k)=>x===null||x===((i>>(2-k))&1)))states.push(i);
 const possibilities=f(states.map(selected=>f({selected,levels:f(keys.map((_,i)=>+(i!==selected)))})));
 const outputs=f(Object.fromEntries(keys.map((k,i)=>[k,possibilities.every(s=>s.levels[i]===possibilities[0].levels[i])?possibilities[0].levels[i]:null])));
 return f({outputs,possibilities,determinate:states.length===1});
}
function compare(observed,...levels){
 if(!Array.isArray(observed)||observed.length!==8||!Array.from(observed).every(valid))throw new RangeError("Y0–Y7 observations required");
 const r=observe(...levels), compatible=r.possibilities.some(s=>keys.every((_,i)=>observed[i]===null||observed[i]===s.levels[i]));
 return f({expected:r.outputs,status:!compatible?"MISMATCH":r.determinate&&observed.every(x=>x!==null)?"MATCH":"UNDETERMINED"});
}
l.explanation+=" B97: A en düşük, C en yüksek adres bitidir. G1=0 veya /G2A=1 veya /G2B=1 ise adres bilinmese de tüm Y çıkışları HIGH olur. Örneğin etkin devrede CBA=10? ise yalnız Y4 veya Y5 LOW olabilir; ikisi aynı anda LOW olamaz. null bağımsız bilinmeyen mantık seviyesidir, yüksek empedans (Z) değildir. TI SCLS107G Ekim 2021 s.3 ve Tablo 8-1 s.10. İdeal kararlı mantık hesabıdır; gerilim, geçiş anı, fiziksel devre veya Windows kabulü değildir.";
l.batch97Analytic=f({version:"B97",scope:"ideal steady-state independent unknowns; not Z",source:"https://www.ti.com/lit/ds/symlink/sn74hc138.pdf",pins,keys,observe,compare});
})(typeof window!=="undefined"?window:globalThis,"{\"version\":7,\"workspaceMode\":\"control\",\"projectId\":\"tutorial-session-source-digital-logic-apps-src-10\",\"name\":\"Öğretici · Decoder (kod çözücü)\",\"symbolNorm\":\"IEC\",\"preferredAppearance\":\"material\",\"components\":[{\"id\":\"pg0\",\"typeId\":\"sn74hc138n\",\"x\":100,\"y\":170,\"rotation\":0,\"ref\":\"X1\",\"label\":\"Kod çözücü / Decoder\",\"state\":false,\"address\":\"\",\"note\":\"\",\"realElectronicsReplacement\":true}],\"wires\":[],\"junctions\":[],\"colorRoles\":{\"#e53935\":\"L1\",\"#f97316\":\"L2\",\"#f4c430\":\"L3\",\"#1e88e5\":\"N\",\"#16a34a\":\"PE\",\"#8b5a2b\":\"+24V\",\"#111827\":\"0V\",\"#43a047\":\"SIGNAL\",\"#808080\":\"CONTROL\"},\"referenceOnly\":true,\"tutorialLesson\":{\"id\":\"digital-logic-apps-src-10\",\"topicId\":\"digital-logic-apps\",\"phase\":\"quiz\",\"step\":0,\"level\":10}}","{\"question\":\"CBA=111 ve entegre etkin iken hangi fiziksel çıkış LOW olur?\",\"options\":[\"Pin 8 (GND)\",\"Pin 7 (Y7)\",\"Pin 15 (Y0)\"],\"answer\":1,\"why\":\"Y7 pin 7; pin 8 GND'dir.\"}","Üç bitlik seçimle sekiz çıkıştan birini seçmek istediğini düşün. SN74HC138 etkinleştirilince seçili Y çıkışı aktif düşük olur. 3→8 kod çözücü; G1=1, /G2A=0 ve /G2B=0 iken seçilen tek Y hattı LOW olur. S2 S1 S0 adresi 000→Y0 LOW, 111→Y7 LOW; diğer Y hatları HIGH. Aktif-düşük çıkış ile lojik 1 seçili çıkışı karıştırma. Gerçek besleme, giriş, çıkış ve gösterge bağlantısı yapılmadığından bu bir elektriksel simülasyon sonucu değildir. SN74HC138: A=1, B=2, C=3 numaralı pinlerdir; G1 pin 6, /G2A pin 4 ve /G2B pin 5. Besleme 16 VCC, 8 GND. CBA adresi 000–111 için Y0–Y7 sırasıyla 15, 14, 13, 12, 11, 10, 9, 7 numaralı pinlerdir. G1=1, /G2A=/G2B=0 iken yalnız seçilen çıkış LOW; aksi halde sekiz çıkış HIGH. Pin 8 asla çıkış değildir.","[\"Günlük örnek: Üç bitlik seçimle sekiz çıkıştan birini seçmek istediğini düşün. SN74HC138 etkinleştirilince seçili Y çıkışı aktif düşük olur.\",\"SN74HC138: A=1, B=2, C=3 numaralı pinlerdir; G1 pin 6, /G2A pin 4 ve /G2B pin 5. Besleme 16 VCC, 8 GND.\",\"CBA adresi 000–111 için Y0–Y7 sırasıyla 15, 14, 13, 12, 11, 10, 9, 7 numaralı pinlerdir.\",\"G1=1, /G2A=/G2B=0 iken yalnız seçilen çıkış LOW; aksi halde sekiz çıkış HIGH. Pin 8 asla çıkış değildir.\",\"Bu kablosuz referans kartıdır; fiziksel bağlantı, çalışan deney ve Windows kabulü açık.\"]");
