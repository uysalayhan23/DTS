(function(root,factory){'use strict';if(typeof module==='object'&&module.exports)module.exports=factory(require('./tutorial-labs-transformer-diagnostics-model.js'));else root.DTSLabTransformerExam=factory(root.DTSLabTransformerDiagnostics);})(typeof window==='object'?window:globalThis,function(D){'use strict';
const ids=['open','polarity','delta','frequency','clock','voltage'];
const prompts={
open:['Sağlıklı referansa göre kaç iletken eksik?','adet',0,'Sağlıklı iletken sayısı: 10.'],
polarity:['Ölçülen faz farkının mutlak değeri nedir?','°',0.1,'Osiloskop faz farkının işaretini dikkate almadan hesapla.'],
delta:['Primer hat RMS / sekonder hat RMS oranı nedir?','V/V',0.05,'Hat gerilimlerini kullan; sarım oranıyla karıştırma.'],
frequency:['Sanal beslemenin V/f oranı nedir?','V/Hz',0.05,'Enerjisiz ayar kaydındaki gerilim ve frekansı kullan.'],
clock:['Açık devre kaynakları arasındaki faz farkının mutlak değeri nedir?','°',0.1,'Bu ön kontrol bir canlı bara ölçümü değildir.'],
voltage:['B kaynağının A kaynağına göre mutlak gerilim farkı yüzde kaçtır?','%',0.1,'|UB-UA| / UA × 100; açık devre kaynak ön kontrolü.']};
const clone=x=>JSON.parse(JSON.stringify(x)),need=(x,m)=>{if(!x)throw Error(m)},full=e=>['inspect','test','measure'].every(k=>Object.hasOwn(e,k));
function number(x){need(typeof x==='number'||typeof x==='string','Geçersiz sayı');const t=String(x).trim();need(/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(t),'Ondalık sayı girin.');const n=Number(t.replace(',','.'));need(Number.isFinite(n),'Geçersiz sayı');return n;}
function expected(id,e,r){const i=e.inspect,m=e.measure;switch(id){case'open':return r.inspect.wires.length-i.wires.length;case'polarity':return Math.abs(m.phase);case'delta':return m.primary/m.secondary;case'frequency':return i.voltage/i.frequency;case'clock':return Math.abs(i.phaseDifference);case'voltage':return Math.abs(i.voltageB-i.voltageA)/i.voltageA*100;}}
class Exam{
#order;#at=0;#bench;#record=null;#done=[];#repaired=false;#verified=false;#variant;
constructor(variant=0){need(Number.isInteger(variant)&&variant>=0&&variant<6,'Geçersiz görev sırası');need(D&&D.Session&&D.cases.length===6&&ids.every(id=>D.cases.some(c=>c.id===id)),'VISUAL11-B modeli eksik');this.#variant=variant;this.#order=ids.slice(variant).concat(ids.slice(0,variant));this.#bench=new D.Session(this.#order[0]);}
#active(){need(this.#at<this.#order.length,'Sınav tamamlandı');}
#work(){this.#active();need(!this.#record||this.#repaired&&!this.#verified,'Bu görevde kanıt toplama kapalı');}
#off(){need(!this.#bench.status().on,'Önce sanal enerjiyi kesin.');}
inspect(){this.#work();return this.#bench.inspect();}
start(){this.#work();return this.#bench.start();}
measure(){this.#work();return this.#bench.measure();}
stop(){this.#active();this.#bench.stop();}
submit(diagnosis,answer){this.#active();need(!this.#record,'Cevap yalnız bir kez gönderilir.');this.#off();need(ids.includes(diagnosis),'Geçerli tanı seçin.');const e=this.#bench.status().evidence;need(full(e),'Üç kanıt zorunlu.');const n=number(answer),id=this.#order[this.#at],p=prompts[id],target=expected(id,e,this.#bench.reference());need(Number.isFinite(target),'Hesap kanıtı mevcut değil.');const correct=this.#bench.grade(diagnosis)==='correct',math=Math.abs(n-target)<=p[2]+1e-10;this.#record={diagnosis,answer:n,expected:target,unit:p[1],tolerance:p[2],evidence:clone(e),verification:null,score:{evidence:30,diagnosis:correct?30:0,math:math?20:0,verification:0,total:30+(correct?30:0)+(math?20:0)}};return clone(this.#record.score);}
repair(){this.#active();this.#off();need(this.#record&&this.#record.score.diagnosis===30&&!this.#repaired,'Doğru tanı ve ilk enerjisiz onarım zorunlu.');this.#bench.repair();this.#repaired=true;}
verify(){this.#active();this.#off();need(this.#repaired&&!this.#verified,'Önce tek sanal onarım yapın.');const e=this.#bench.status().evidence,r=this.#bench.reference();need(full(e)&&e.test.allowed===true,'Yeni üç kanıt ve başarılı enerji denemesi zorunlu.');need(JSON.stringify(e.inspect)===JSON.stringify(r.inspect)&&JSON.stringify(e.measure)===JSON.stringify(r.measure),'Sağlıklı referans eşleşmedi.');need(this.#bench.grade('healthy')==='correct','Sağlıklı doğrulama reddedildi.');this.#verified=true;this.#record.verification=clone(e);this.#record.score.verification=20;this.#record.score.total+=20;return clone(this.#record.score);}
advance(){this.#active();this.#off();need(this.#record,'Önce cevabı gönderin.');this.#done.push({...clone(this.#record),scenario:this.#order[this.#at]});this.#at++;this.#record=null;this.#repaired=false;this.#verified=false;if(this.#at<this.#order.length)this.#bench=new D.Session(this.#order[this.#at]);}
status(){if(this.#at===this.#order.length)return {finished:true,index:6,count:6,score:this.#done.reduce((s,t)=>s+t.score.total,0)};const p=prompts[this.#order[this.#at]],s=this.#bench.status();return clone({finished:false,index:this.#at+1,count:6,family:s.family,on:s.on,evidence:s.evidence,prompt:p[0],unit:p[1],tolerance:p[2],hint:p[3],submitted:!!this.#record,repaired:this.#repaired,verified:this.#verified,score:this.#record?this.#record.score:null,feedback:this.#record?{answer:this.#record.answer,expected:this.#record.expected}:null});}
report(){need(this.#at===this.#order.length,'Sınav tamamlanmadı.');return clone({schema:1,exam:'DTS-LAB-VISUAL12-B',purpose:'virtual-self-assessment',variant:this.#variant+1,maxScore:600,score:this.#done.reduce((s,t)=>s+t.score.total,0),tasks:this.#done});}
}
return Object.freeze({Exam});});
