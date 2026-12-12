const fs=require('node:fs'),path=require('node:path');const root={};for(const n of ["tutorial-lessons.js","tutorial-expanded-lessons.js","tutorial-source-outline.js","tutorial-pedagogy.js","library.js","arduino-library.js","tutorial-components.js","thermal.js","probe-leads.js","instruments.js","multimeter.js"])new Function('window','module',fs.readFileSync(path.join(__dirname,'../dist',n),'utf8'))(root,undefined);
const records=[{"id":"loop-420-1","title":"2 telli transmitter + ampermetre","fp":"dd397d6c","projectFp":"ed604199","kind":"hmt","burden":false,"goal":"Seri döngü akımını sıcaklık girişinin üç noktasıyla ilişkilendirmek.","last":"Sanal sıcaklığı 0, 50 ve 100 °C yap; sırasıyla 4, 12 ve 20 mA hedefle. Açık prob veya sensör hatasını normal 4 mA ile karıştırma."},{"id":"loop-420-2","title":"4–20 mA + 250 Ω yük","fp":"d9177473","projectFp":"7b8b49f2","kind":"hmt","burden":true,"goal":"250 Ω yükte akımdan gerilim hesaplamak ve yükün döngüye etkisini anlamak.","last":"4, 12, 20 mA için R1 üzerinde sırasıyla 1, 3, 5 V hesapla; bu hesap, ayrı voltmetre ölçümü değildir."},{"id":"loop-420-3","title":"Seri loop bağlantı tekrarı","fp":"d563c2d6","projectFp":"46d27efc","kind":"hmt","burden":false,"goal":"Serbest prob temasları ile sabit bağlantıları ayırt etmek.","last":"Kırmızı probu sanal temas noktasından uzaklaştırıp döngünün kesilmesini gözle; geri temas ettir. Ölçüm yuvasını yanlış seçme."},{"id":"loop-420-4","title":"4–20 mA → 1–5 V dönüşümü","fp":"49b38e3f","projectFp":"53ce021a","kind":"hmt","burden":true,"goal":"4, 12 ve 20 mA için 250 Ω yükteki gerilimleri hesaplamak.","last":"I×250 Ω ile 1, 3, 5 V hesapla; mevcut P1 seri akım kademesindedir, doğrudan gerilim okumaz."},{"id":"loop-powered-1","title":"İki telli loop-powered transmitter","fp":"05644dba","projectFp":"126e1e12","kind":"hmt","burden":false,"goal":"Aynı iki iletkenin besleme ve ölçüm akımını taşımasını açıklamak.","last":"0 ve 100 °C uçlarını karşılaştır; 4 mA canlı sıfırdır, besleme yokluğu değildir."},{"id":"loop-powered-2","title":"Loop-powered + 250 Ω burden","fp":"f38078d2","projectFp":"39747891","kind":"hmt","burden":true,"goal":"Yük direncinin transmitter için kalan gerilime etkisini incelemek.","last":"20 mA'de R1 düşümü 5 V, 24 V kaynaktan meter düşümü hariç kalan 19 V'tur; gerçek cihaz uygunluğu ayrıca kontrol edilir."},{"id":"loop-powered-3","title":"Loop besleme polaritesi","fp":"3026a5c8","projectFp":"674b9a9c","kind":"hmt","burden":false,"goal":"Döngü polaritesi ile sıcaklık sensörünün bağlantısını ayırmak.","last":"LOOP+ ve LOOP− işlevlerini ayır; sanal beslemeyi kapatıp sonucu karşılaştır. Fiziksel kutupları ters bağlama."},{"id":"loop-powered-4","title":"Loop-powered ölçüm zinciri","fp":"4afc178c","projectFp":"7cca9510","kind":"hmt","burden":true,"goal":"Sıcaklık, transmitter çıkışı ve yük gerilimi arasındaki ölçüm zincirini açıklamak.","last":"50 °C için ideal 12 mA ve 3 V yük düşümü hesapla; sıcaklık ile elektriksel ölçümün birimini karıştırma."},{"id":"active-passive-1","title":"Harici beslemeli pasif loop","fp":"c5410858","projectFp":"d5b9eb6b","kind":"hmt","burden":false,"goal":"Pasif loop cihazının harici besleme ihtiyacını açıklamak.","last":"Besleme yokken pasif döngünün akım üretmemesini bekle; aktif çıkış örneğinden farkını açıkla."},{"id":"active-passive-2","title":"Pasif alıcı + burden","fp":"1ed8b2b1","projectFp":"5325fa51","kind":"hmt","burden":true,"goal":"Pasif seri alıcı yükünün gerilim düşümünü hesaplamak.","last":"250 Ω yük için 4–20 mA aralığında 1–5 V hesapla; yükü besleme kaynağıyla karıştırma."},{"id":"active-passive-3","title":"Aktif WAZ çıkışı → pasif alıcı","fp":"0466165c","projectFp":"000cda38","kind":"waz","burden":false},{"id":"active-passive-4","title":"Aktif kaynak/aktif kaynak hatasını önleme","fp":"37d9fcba","projectFp":"6ce5e141","kind":"waz","burden":false},{"id":"open-collector-3","title":"Open collector + pull-up","fp":"ae81f5ae","projectFp":"b55ce56b","kind":"pull","burden":true}];
const fnv=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,"0")};
const run=function(root,records,fnv){
 const L=root.DTSTutorialLessons.byId,byId=Object.fromEntries(root.COMPONENT_LIBRARY.map(d=>[d.id,d])),I=root.DTSInstruments,Leads=root.DTSProbeLeads,M=root.DTSMultimeter;let n=0;const ck=(v,s)=>{if(!v)throw Error(s);n++},copy=v=>JSON.parse(JSON.stringify(v));
 // Targeted electrical net fixture: actual library pins, actual probe resolver and actual instrument state. Not the complete simulator.
 function state(p){
 const map=new Map(),k=(c,p)=>JSON.stringify([typeof c==="string"?c:c.id,p]);
 const find=x=>{if(!map.has(x))map.set(x,x);let y=map.get(x);if(y!==x){y=find(y);map.set(x,y)}return y},join=(a,b)=>map.set(find(a),find(b));
 const part=id=>p.components.find(c=>c.id===id);
 for(const w of p.wires)join(k(w.from.c,w.from.p),k(w.to.c,w.to.p));
 for(const c of p.components)if(c.probeTarget){const t=Leads.resolve(p,byId,c.probeTarget);if(t)join(k(c,"TIP"),k(t.c,t.p));}
 const tx=part("tx"),d=byId[tx.typeId];
 for(const [a,b] of I.links(tx,d,new Map()))join(k(tx,a),k(tx,b));
 const g=part("g1"),gp=find(k(g,"P")),gm=find(k(g,"M")),v=g.sourceEnabled===false?0:g.dcVoltage;
 const net={find,at:()=>[],dcVoltage:(c,a,b)=>{const x=find(k(c,a)),y=find(k(c,b));return x===y?0:x===gp&&y===gm?v:x===gm&&y===gp?-v:null}};
 return I.state(tx,d,p,byId,net);
 }
 for(const e of records){const l=L[e.id],p=l.project,part=id=>p.components.find(c=>c.id===id);ck(l.kind==="wiring"&&l.beginnerSteps.length===4,e.id+" guide");ck(l.pedagogyReview.physicalAcceptance===false&&l.pedagogyReview.windowsVisualAcceptance===false,e.id+" scope");
 for(const c of p.components)ck(!!byId[c.typeId],e.id+" catalog "+c.typeId);
 for(const w of p.wires)for(const ep of [w.from,w.to])ck(byId[part(ep.c).typeId].pins.some(q=>q.id===ep.p),e.id+" pin "+ep.p);
 if(e.kind==="hmt"){
 ck(part("pt")?.typeId==="sensor-pt100-2wire"&&part("tx").instrumentSettings.input==="PT100",e.id+" input");
 ck(p.wires.slice(-3).map(w=>[w.from.c,w.from.p,w.to.c,w.to.p].join(":")).join("|")==="pt:A:tx:4|pt:B1:tx:5|tx:5:tx:6",e.id+" topology");
 ck(l.steps.slice(-3).every((s,i)=>JSON.stringify([s.from,s.to])===JSON.stringify([p.wires.at(i-3).from,p.wires.at(i-3).to])),e.id+" step");
 ck(M.setting(part("m"),byId[part("m").typeId]).join(":")==="DCA:0.2",e.id+" meter range");
 for(const t of [0,50,100]){const q=copy(p);q.components.find(c=>c.id==="pt").temperature=t;const s=state(q);ck(s.on&&!s.error&&Math.abs(s.output.value-(4+.16*t))<1e-8,e.id+" output "+t);}
 for(const idx of [0,1,2]){const q=copy(p);q.wires.splice(q.wires.length-3+idx,1);const s=state(q);ck(!!s.error&&!s.output,e.id+" missing sensor lead "+idx);}
 for(const probe of ["m-red","m-black"]){const q=copy(p);delete q.components.find(c=>c.id===probe).probeTarget;const s=state(q);ck(!s.on&&!s.output,e.id+" open probe "+probe);}
 const q=copy(p);q.components.find(c=>c.id==="g1").sourceEnabled=false;ck(!state(q).on,e.id+" source off");
 }else if(e.kind==="waz"){
 ck(fnv(JSON.stringify([p,l.steps]))===e.projectFp,e.id+" preservation");
 for(const v of [0,5,10]){const q=copy(p);q.components.find(c=>c.id==="tx").instrumentSettings={source:"manual",inputValue:v};const s=state(q);ck(s.on&&!s.error&&Math.abs(s.output.value-(4+1.6*v))<1e-8,e.id+" output "+v);}
 }else{
 ck(fnv(JSON.stringify([p,l.steps]))===e.projectFp,e.id+" preservation");ck(l.title==="PNP çıkış + pull-down"&&l.concepts.includes("pull-down")&&!l.concepts.includes("pull-up"),e.id+" title");
 }
 }return n;
};
console.log(run(root,records,fnv)+' ANALOG-LOOP-08 checks PASS');
