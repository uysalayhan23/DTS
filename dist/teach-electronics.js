/* Energy33: read-only teaching layer. No solver or circuit mutation. */
(function(root){'use strict';
const topics=[
['diode','Diyot ve polarma','Akımın tercih ettiği yön, anot (A) ile katot (K) arasındaki gerilimle belirlenir.','İleri polarmada PN birleşiminin engeli azalır; ters polarmada küçük sızıntı dışında akım engellenir.','Shockley yaklaşımı I=Is(exp(Vd/(n·VT))−1); sıcaklık, seri direnç ve kırılma sınırları ideal anahtardan farklıdır.','Katot çizgisi yönü belirtir; ok, varsayılan akım yönünü gösterir, ölçüm değildir.','Kaynağın yönünü değiştir, seri direnç ve ölçü aletiyle yük davranışını karşılaştır.','Ters kutup koruması ve doğrultma.','0,7 V her akım ve sıcaklıkta sabit değildir.'],
['led','LED ve akım sınırlaması','LED, ileri yönde akım geçerken ışık yayabilir.','Elektron ve delik birleşmesi foton üretir; seri direnç akımı sınırlar. R≈(Vs−Vf)/I.','P=Vf·I, sıcaklık ve ışık verimi değişkendir. Dalga boyu bant aralığıyla ilişkilidir; model spektrumu çözmez.','LED sembolündeki dışa bakan oklar foton yayımını anlatır.','Sanal düşük gerilimde seri direnci değiştir, ölçü aletiyle akımı karşılaştır.','Durum göstergesi ve optik iletim.','Gerilim tek başına ışık şiddeti veya sağlamlık ölçümü değildir.'],
['rectifier','Köprü doğrultucu','Alternatif gerilimin iki yarım dalgası aynı çıkış polaritesine çevrilir.','İdeal köprü için vout=|vin|, iki diyot düşümü hesaba katılırsa genlik azalır.','Sinüzoidal ideal girişte ortalama Vdc=2Vm/π; dalgalanma 2f. Kondansatörlü yükte bu formül doğrudan geçerli değildir.','~ girişleri AC, + ve − çıkışları sabit polariteyi gösterir.','Sanal AC girişini kes, çıkış ölçümünü karşılaştır; teorik tam dalga grafiğini incele.','DC ara devre beslemesi.','Mevcut köprü kaynak modeli gerçek diyot komütasyonu veya ripple çözümü değildir.'],
['bjt-npn','NPN transistör','Baz-emetör ileri polarması kolektör yolunu kontrol eder.','B ile E arasındaki ileri gerilim ve baz akımı, C-E iletimini belirler. Model eşiği 0,62 V.','Aktif bölgede yaklaşık Ic=βIb, doyumda bu ilişki geçerli değildir; β, VCE ve sıcaklık önemlidir.','B kontrol, C kolektör, E emetördür; emetör oku dışarı yönelir.','Baz kontrolünü kapat/aç/kapat; yükü ayrıca ölç.','Sensör sinyali ile röle sürme.','Baz akımı olmadan gerçek BJT doyum garantisi yoktur.'],
['bjt-pnp','PNP transistör','Emetör, baza göre daha pozitif olduğunda kontrol yolu etkinleşebilir.','VEB=VE−VB; DTS 0,62 V model eşiğini kullanır.','Aktif bölgede |Ic|≈β|Ib|, polariteler NPN ile ters; termal ve doyum sınırları ayrıca incelenir.','Emetör oku baza doğru, kontrol polaritesi NPN tersidir.','Sanal devrede baz gerilimini emetöre göre değiştir ve yükü ölç.','Pozitif besleme tarafı anahtarlaması.','PNP, NPN yerine aynı polariteyle takılamaz.'],
['mosfet-n','N-kanal MOSFET','Gate ile source arasındaki gerilim kanalı kontrol eder.','VGS=VG−VS; DTS modelinde eşik 4 V. Gerçek eşik düşük akım koşulunda tanımlanır.','İletim kaybı yaklaşık Irms²·RDS(on); gate yükü Qg, Miller platosu ve dv/dt anahtarlamayı etkiler.','G kontrol, D drain, S source; yeşil gösterge yalnız model kanal komutudur.','Gate kontrolünü değiştir; yük gerilimini ve VGS ölçümünü karşılaştır.','DC motor ve anahtarlamalı güç kaynağı.','Eşik gerilimi tam iletim gerilimi değildir; body diyot ve kaçaklar model dışında olabilir.'],
['mosfet-p','P-kanal MOSFET','Source gate’e göre pozitif olduğunda kanal etkinleşebilir.','VSG=VS−VG; DTS model eşiği 4 V.','RDS(on), VSG ve sıcaklığa bağlıdır; P≈Irms²RDS(on). Gerçek sürücü VGS mutlak sınırını aşmamalıdır.','G ile S arasındaki polarite N-kanalın tersidir.','Sanal gate’i source seviyesine getir, sonra daha düşük seviyeye çek; yükü karşılaştır.','Üst kol DC anahtarlaması.','Gate toprağa çekildi diye her beslemede güvenli sürme sağlanmaz.'],
['jfet-n','N-kanal JFET','Normalde iletime açık kanal gate ters polarmasıyla daralabilir.','VGS daha negatif oldukça kanal kısılır; model kesim eşiği cihaz tanımından gelir.','İdeal doyum bölgesinde ID≈IDSS(1−VGS/VP)²; bu yaklaşık ifade sürekli kanal akımının çözüldüğü anlamına gelmez.','G kontrol, D ve S kanal uçlarıdır.','Gate ters polarmasını değiştir; model kanal durumunu karşılaştır.','Yüksek empedanslı giriş katı.','JFET ve enhancement MOSFET aynı şekilde sürülmez.'],
['igbt-n','IGBT','Gate gerilimi kolektör-emetör yolunu kontrol eder.','DTS VGE için 4 V eşik kullanır; gerçek güç sürücüsünde uygun gate gerilimi ve koruma gerekir.','İletim kaybı yaklaşık VCE(sat)·I, anahtarlama kaybı f·(Eon+Eoff). Model bunları termal olarak çözmez.','G kontrol, C ve E güç yoludur.','PWM veya anahtar komutunu değiştir; yük ile gate göstergesini karşılaştır.','Motor sürücüsü ve inverter.','Modelin açık/kapalı hali güvenli SOA veya kısa devre dayanımı kanıtı değildir.'],
['scr','SCR tristör','Gate tetiklemesi tek yönlü güç yolunu açabilir; akım yeterliyse tutabilir.','DTS tetik eşiği 0,7 V; tutma yalnız desteklenen modelde ve doğrulanan yük akımında gösterilir.','Anot akımı IL ile kilitlenme, IH ile tutma koşulunu belirler; komütasyonla akım IH altına düşer.','A anot, K katot, G gate. Tetik ve kilit durumu ayrı göstergelerdir.','Sanal tetik ver, kaldır ve beslemeyi kes; tutma göstergesini yalnız mevcutsa oku.','Kontrollü doğrultucu.','Gate’i kapatmak klasik SCR’yi mutlaka kapatmaz.'],
['triac','Triyak','İki yönde AC yük akımını kontrol edebilir.','MT1–MT2 güç yolu, G tetik ucu; genel DTS tetik modeli |VG−VMT1|≥0,7 V.','Dört tetikleme bölgesi, tutma akımı ve komütasyon dv/dt gerçek cihaz davranışını belirler.','MT1/MT2 çift yönlü yol, gate ayrı kontrol; açık kanal akım ölçümü değildir.','Sanal tetik ve yükü değiştir; akım sıfırı ile model durumunu karşılaştır.','AC lamba ve ısıtıcı kontrolü.','AC akım sıfırı her endüktif yükte gerilim sıfırıyla aynı anda oluşmaz.'],
['diac','Diyak','Her iki polaritede belirli gerilimden sonra iletime geçebilir.','DTS |VA1−VA2|≥30 V eşik anahtarıdır.','Gerçek kırılma gerilimi dağılımı, negatif diferansiyel direnç ve histerezis modelde ayrıntılı çözülmez.','A1/A2 iki yönlü eşik elemanıdır.','Sanal uç gerilimini eşiğin iki yanında karşılaştır.','Triyak faz kontrol tetiklemesi.','30 V bütün diyaklar için kesin bir değer değildir.'],
['phase','Faz açısı kontrolü','Yarım dalganın daha geç açılması yükteki enerjiyi azaltabilir.','Dirençli yükte iletim açısı π−α; simetrik tam dalga için Vrms=Vm√((π−α+sin(2α)/2)/(2π)).','SCR yarım dalga ile simetrik triyak formülleri farklıdır. Endüktif yükte akım sürekliliği ve komütasyon ayrıca çözülmelidir.','Grafikte yatay eksen elektriksel açı, düşey eksen gerilim; kesik bölüm ideal kapalı aralıktır.','Sanal α ayarını artır; varsa gerçek model RMS değeriyle teorik eğilimi karşılaştır.','Rezistif ısıtıcı güç ayarı.','RMS, ortalama değer değildir; ideal grafik gerçek harmonik ölçümü değildir.'],
['opto','Optokuplör ve izolasyon','Bir LED ışıkla diğer taraftaki elemanı kontrol eder.','Fototransistörde CTR=IC/IF; yük ve besleme akımı sınırlar.','CTR sıcaklık, IF, yaşlanma ve VCE ile değişir. İzolasyon gerilimi ve creepage güvenlik parametreleridir.','Işık okları optik aktarım; aradaki boşluk galvanik ayrımı temsil eder.','Sanal giriş anahtarını değiştir; varsa LED ve çıkış durumu ayrı oku.','PLC ile güç katı arası sinyal aktarımı.','Modelde ayrık düğümler fiziksel izolasyon sertifikası değildir.'],
['pwm','PWM görev oranı','Darbe süresini değiştirerek ortalama etki kontrol edilir.','D=ton/T, f=1/T; ideal tek kutuplu darbe için Vavg=D·V, Vrms=V√D.','Endüktif yük akımı, anahtarlama frekansı, serbest geçiş ve L/R zaman sabitine bağlıdır.','Yatay eksen zaman, düşey eksen kontrol gerilimi; geniş darbe daha uzun açık süredir.','Sanal görev oranını değiştir; gerçek model darbe durumu ve yük ölçümünü karşılaştır.','DC motor, LED dimmer.','Görev oranı anlık gerilim genliği veya her yükte hız yüzdesi değildir.'],
['ne555','NE555 zamanlayıcı','Kondansatörün dolup boşalması çıkışın zamanını belirler.','Klasik astable devrede f≈1,44/((RA+2RB)C), eşikler yaklaşık VCC/3 ve 2VCC/3.','Monostable t≈1,1RC; kontrol pini, kaçak ve çıkış sınırları gerçek davranışı değiştirir.','Çıkış yüksek/düşük; kondansatör şarjı ayrı fiziksel büyüklüktür.','Sanal zamanlama direnci veya C değişimini incele; varsa model frekansını oku.','Flaşör ve darbe üretimi.','Sadece çıkış yüksek diye kondansatör gerilimini biliyor olmayız.'],
['flyback','Serbest geçiş diyodu','Bobin akımı aniden kesilmek istemez; diyot akım için dönüş yolu sağlar.','vL=L·di/dt, E=LI²/2. Anahtar kapatılınca endüktans akımı sürdürür.','Diyot sınırlaması akımın yavaş azalmasına yol açabilir; TVS farklı gerilim ve bırakma süresi sağlar.','Diyot, DC bobinin normal besleme polaritesinde ters bağlıdır; ok teorik dönüş yolunu gösterir.','Sanal bobin anahtarlamasında yalnız mevcut model sonuçlarını gözle; geçici darbe yoksa ölçülmüş gibi gösterme.','Röle sürücüsü ve endüktif yük koruması.','İdeal devre sonucu gerçek tepe gerilimi veya elektromanyetik uyumluluk testi değildir.']
].map(([id,title,basic,technical,advanced,visual,experiment,industry,misconception])=>({id,title,basic,technical,advanced,visual,experiment,industry,misconception}));
const effects={
 diode:'Örnek (ideal DC): 5 V, Vf=0,7 V, R=1 kΩ → yaklaşık 4,3 mA. R ikiye katlanırsa akım yaklaşık yarıya iner. Gerçekte Vf değişebilir.',
 led:'5 V ve Vf=2 V için 330 Ω yaklaşık 9,1 mA; 680 Ω yaklaşık 4,4 mA verir. Bunlar varsayımsal DC hesaplarıdır.',
 rectifier:'12 Vrms sinüs için ideal Vm≈16,97 V; yüksüz değil, dirençli tam dalga yükünün ortalaması ≈10,8 V. Filtre ve iki diyot düşümü sonucu değiştirir.',
 'bjt-npn':'Örneğin Ib=0,1 mA, β=100 iken aktif bölgede Ic≈10 mA. Doyum ve yük direnci bu hesabı sınırlar; model yalnız eşik anahtarı olabilir.',
 'bjt-pnp':'VE=5 V, VB=5 V iken VEB=0 V; VB=4,3 V iken VEB=0,7 V. İleri polarmayı artıran, bazın emetöre göre aşağı çekilmesidir.',
 'mosfet-n':'RDS(on)=50 mΩ ve Irms=2 A varsayımıyla P≈0,2 W; akım 4 A olursa ≈0,8 W. DTS bu kaybı ölçmez.',
 'mosfet-p':'VS=12 V, VG=12 V iken VSG=0; VG=7 V iken VSG=5 V. Mutlak gate gerilimi yerine source farkı belirleyicidir.',
 'jfet-n':'VP=−3 V, IDSS=10 mA varsayımıyla VGS=−1,5 V için ideal ID≈2,5 mA. Bu sürekli eğri mevcut eşik modelinden farklıdır.',
 'igbt-n':'VCE(sat)=2 V ve I=5 A varsayımında iletim kaybı 10 W. Frekans artışı anahtarlama kaybını artırabilir; fiziksel kayıp modeli yoktur.',
 scr:'IH=30 mA varsayımında, tetik sonrası anot akımı bunun altına inerse tutma sona erebilir. Gerçek cihaz IL/IH ve sıcaklık bilgisi gerekir.',
 triac:'Aynı faz açısında endüktif yükün akım sıfırı rezistif yükten farklı olabilir. Bu yüzden gerilim kesiminden akım kesimi doğrudan çıkarılmaz.',
 diac:'Modelde |VA1−VA2|=29 V eşik altında, 31 V üstündedir. Gerçekte tolerans, tutma ve tetik darbesi biçimi önemlidir.',
 phase:'İdeal rezistif simetrik tam dalgada α=0° için Vrms/Vm=1/√2, α=90° için 0,5. Aşağıdaki teorik grafikte açıyı değiştir.',
 opto:'IF=5 mA ve CTR=%50 varsayımında IC≈2,5 mA, ancak kolektör direnci ve besleme akımı sınırlayabilir. Fiziksel izolasyon ayrıca test edilir.',
 pwm:'D=%25, V=12 V için ideal Vavg=3 V ve Vrms=6 V; D=%50 için 6 V ve ≈8,49 V. Bu değerler gerçek motor hızını vermez.',
 ne555:'RA=1 kΩ, RB=10 kΩ, C=100 µF için klasik ideal astable f≈0,686 Hz. C ikiye çıkarsa f yaklaşık yarıya iner.',
 flyback:'L=0,1 H ve I=0,2 A için depolanan enerji 0,002 J. Gerilim sınırı küçüldüğünde akımın sönmesi daha uzun sürebilir.'
};for(const t of topics)t.change=effects[t.id];
const switches={'bjt-npn':'_bjtOn','bjt-pnp':'_bjtOn','mosfet-n':'_mosfetOn','mosfet-p':'_mosfetOn','jfet-n':'_jfetOn','igbt-n':'_igbtOn',scr:'_thyristorOn',triac:'_thyristorOn',diac:'_diacOn'};
const extra={diode:'diode',led:'led',rectifier:'rectifier','arduino-optocoupler':'opto','opto-triac':'opto','pwm-generator':'pwm','opto-flasher-timer':'pwm','arduino-ne555':'ne555','ac-scr-trigger':'phase','ac-triac-trigger':'phase'};
const allowed=d=>!!d&&!d.visualOnly&&!d.diagramOnly&&!d.isPLC&&(Object.hasOwn(switches,d.kind)||Object.hasOwn(extra,d.kind));
const bool=v=>typeof v==='boolean'?v:null;
const number=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
const topicFor=d=>Object.hasOwn(switches,d?.kind)?d.kind:extra[d?.kind]||'diode';
// A numeric pass is guaranteed in the current native solver for these
// component kinds. Use a conservative DC-only subset for diode readings;
// unknown AC/drive/isolated topologies keep their theory-only treatment.
function dcNumericContext(frame,c){
 const project=frame?.project,by=frame?.byId;if(!project||!by)return false;
 const kinds=project.components.map(x=>by[x.typeId]?.kind);
 if(!kinds.some(k=>['resistor','meter-a','meter-v','multimeter','clamp-meter','capacitor','reactor'].includes(k)))return false;
 if(!kinds.some(k=>['supply-dc-plus','arduino-bench-supply'].includes(k)))return false;
 if(kinds.some(k=>!k||/^(supply|supply3|generator|ac-virtual-source|rectifier|arduino-signal-generator)$/.test(k)||/converter|drive|inverter|transformer/.test(k)))return false;
 const has=p=>(project.wires||[]).some(w=>!w.probeLead&&!w.mechanical&&!w.mechanicalLink&&w.role!=='MECHANICAL'&&w.domain!=='mechanical'&&[w.from,w.to].some(e=>e?.c===c.id&&e.p===p));
 return has('A')&&has('K');
}
function read(c,d,running,valid,frame){
 const ready=!!(c&&allowed(d)&&running&&valid===true&&!c._fault&&frame?.project?.components?.includes(c)&&Number.isFinite(frame.now)&&c._solveNow===frame.now);
 const k=d?.kind||'',fields=[];const add=(label,key,unit='')=>{const v=ready?(unit?number(c[key]):bool(c[key])):null;if(v!==null)fields.push({label,value:v,unit});};
 // The final native solve sets _active from the semiconductor's specific
 // flag, including false when an initially OFF flag was never allocated.
 if(Object.hasOwn(switches,k))add('Kanal model durumu',typeof c?.[switches[k]]==='boolean'?switches[k]:'_active');
 if(k==='mosfet-n'&&c?.mq07MosfetHealth===true)add('Model VGS','_mq07HealthGateV','V');
 if(k==='igbt-n'&&c?.mq07DcPwmDimmer===true)add('Model VGE','_sc12GateVoltage','V');
 if((k==='diode'||k==='led')&&ready&&dcNumericContext(frame,c)&&typeof c._diodeForward==='boolean'&&number(c._currentValue)!==null&&number(c._voltageValue)!==null){add('DC model ileri iletim','_diodeForward');add('Uç gerilimi büyüklüğü','_voltageValue','V');add('Akım büyüklüğü','_currentValue','A');}
 if(k==='scr'&&c?.mq07ScrHoldLesson===true){add('DC tutma','_scrLatched');add('Gate gerilimi','_scrGateVoltage','V');add('Yük akımı','_scrHoldingCurrentA','A');}
 if(k==='triac'&&c?.mq07DcTriacLesson===true){add('DC tutma','_triacLatched');add('Gate gerilimi','_triacGateVoltage','V');add('Yük akımı','_triacHoldingCurrentA','A');}
 if(k==='pwm-generator'){add('PWM besleme geçerli','_pwmSupplyValid');if(ready&&c._pwmSupplyValid===true)add('Anlık çıkış yüksek','_pwmHigh');}
 if(k==='arduino-ne555'){
 const ast=c?.mq07Standalone555Astable===true&&c.ne555Mode==='astable',pwm=c?.mq07Standalone555Pwm===true&&c.ne555Mode==='pwm';
 if(ast||pwm){const power=ast?'_mq07Ne555StandalonePowered':'_mq07Ne555PwmPowered';add('Zamanlama modeli beslemeli',power);if(ready&&c[power]===true){add('Çıkış yüksek','_ne555Out');add('Model frekansı','_ne555Frequency','Hz');add('Yüksek süre','_ne555HighMs','ms');add('Düşük süre','_ne555LowMs','ms');if(pwm)add('Görev oranı','_ne555DutyPercent','%');}}
 }
 // Rectifier and generic optocoupler activity do not prove physical current.
 return {status:!running?'stopped':ready&&fields.length?'live':'unknown',name:d?.name||'',kind:k,fields};
}
const value=(s,label)=>s.fields.find(f=>f.label===label)?.value;
function explain(s){
 if(s.status==='stopped')return 'STOP: eski model değerleri gösterilmez.';
 if(s.status!=='live')return 'Bu eleman için doğrulanmış canlı öğretim verisi yok. Teori ve gerçek ölçü aletleri ayrı değerlendirilir.';
 const text=s.fields.map(f=>f.label+': '+(typeof f.value==='boolean'?(f.value?'Etkin':'Pasif'):f.value.toPrecision(5)+' '+f.unit)).join(' · ')+'. ';
 const ch=value(s,'Kanal model durumu'),v=value(s,'Model VGS')??value(s,'Model VGE'),latch=value(s,'DC tutma'),g=value(s,'Gate gerilimi');
 let why='';
 if(typeof ch==='boolean')why=ch?'Çözücünün yarı iletken güç yolu etkin. ':'Çözücünün yarı iletken güç yolu kapalı. ';
 if(typeof ch==='boolean'){
 const explanations={
 'bjt-pnp':ch?'PNP: model güç yolu etkin; emetör-baz ileri polarması kontrol koşuludur.':'PNP: model güç yolu kapalı; emetör-baz farkını ve besleme bağlantısını incele.',
 'mosfet-p':ch?'P-MOSFET: model kanalı etkin; kontrol farkı VSG = VS − VG olarak değerlendirilir.':'P-MOSFET: model kanalı kapalı; gate ve source aynı seviyedeyse VSG sıfırdır.',
 'jfet-n':ch?'JFET: model kanalı iletimde; sıfır gate-source farkında iletim mümkün olabilir.':'JFET: model kanalı kesimde; negatif VGS veya geçersiz kontrol bağlantısını incele.',
 'diac':ch?'Diyak: model eşik anahtarı etkin; bu durum gerçek kırılma eğrisini kanıtlamaz.':'Diyak: model eşik anahtarı kapalı; iki uç arasındaki gerilim farkını ölç. Besleme gerilimi tek başına eşik kanıtı değildir.'};
 if(explanations[s.kind])why+=explanations[s.kind]+' ';
 }
 if(typeof v==='number'&&typeof ch==='boolean')why+='Bu örnekte kontrol gerilimi '+(v>=4?'4 V model eşiğinde veya üstünde':'4 V model eşiğinin altında')+(ch===(v>=4)?'; kanal sonucu bu eşikle uyumlu. ':'. Kanal ve eşik göstergesi farklı; tüm bağlantıları incele. ');
 if(latch===true&&typeof g==='number'&&Math.abs(g)<.7)why+='Gate tetiklemesi model eşiğinin altında olmasına rağmen DC tutma devam ediyor; tetik ve tutma farklıdır. ';
 if(value(s,'DC model ileri iletim')!==undefined)why+='Sayısal DC yaklaşımında '+(value(s,'DC model ileri iletim')?'ileri dal etkin. ':'ileri dal etkin değil. ')+'Gerilim büyüklüğü kutup işareti değildir; AC dalga biçimi ve fiziksel jonksiyon sıcaklığı hesaplanmış değildir. ';
 if(value(s,'PWM besleme geçerli')===false)why+='Geçerli besleme yok; darbe sonucu gösterilmez. ';
 if(value(s,'Anlık çıkış yüksek')!==undefined)why+='Bu yalnız çözüm anındaki yüksek/düşük seviyedir; görev oranını veya yükün ortalama hızını tek başına kanıtlamaz. ';
 if(value(s,'Zamanlama modeli beslemeli')===true)why+='Yüksek ve düşük sürelerin toplamı periyottur; f=1000/T(ms). ';
 return text+why+'Kanal durumu tek başına yük akımı veya fiziksel sağlamlık kanıtı değildir.';
}
function theoretical(id,param){
 const u=Math.max(0,Math.min(id==='phase'?180:100,param)),alpha=u*Math.PI/180,D=u/100;
 return id==='phase'?{text:`α=${u}° · ideal simetrik rezistif Vrms/Vm=${Math.sqrt(Math.max(0,(Math.PI-alpha+Math.sin(2*alpha)/2)/(2*Math.PI))).toFixed(3)}`,sample:x=>x%Math.PI>=alpha?Math.sin(x):0}:id==='pwm'?{text:`D=%${u} · ideal Vavg/V=${D.toFixed(3)} · Vrms/V=${Math.sqrt(D).toFixed(3)}`,sample:x=>(x/(2*Math.PI)%1)<D?1:0}:{text:'İdeal tam dalga · Vavg/Vm=2/π≈0,637',sample:x=>Math.abs(Math.sin(x))};
}
function mount(host){
 const doc=host.ownerDocument,make=(tag,txt,cls)=>{const e=doc.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e;};
 const sn=(tag,attrs={})=>{const e=doc.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e;};
 const st=(x,y,txt,size=11)=>{const e=sn('text',{x,y,fill:'#e0eaf3','font-size':size});e.textContent=txt;return e;};
 const sec=make('section',null,'dts-teach29 dts-teach33'),head=make('div',null,'dts-teach29-head'),close=make('button','Kapat');close.type='button';head.append(make('h2','Elektronik ve güç elektroniğini öğren'),close);sec.append(head,make('p','Önce öğret, sonra göster, sonra ispatla. Canlı model verileri ve teorik deney birbirinden ayrıdır. Gerçek saha çalışması talimatı değildir.'));
 const controls=make('div',null,'dts-teach29-controls'),topic=make('select'),depth=make('select');topic.setAttribute('aria-label','Elektronik öğrenme konusu');depth.setAttribute('aria-label','Elektronik anlatım seviyesi');
 for(const t of topics){const o=make('option',t.title);o.value=t.id;topic.append(o);}for(const [i,t] of ['Temel · 9. sınıf','Teknik','İleri mühendislik'].entries()){const o=make('option',t);o.value=i;depth.append(o);}for(const [t,e] of [['Konu',topic],['Seviye',depth]]){const l=make('label',t);l.append(e);controls.append(l);}sec.append(controls);
 const title=make('h3'),intro=make('p'),selected=make('p',null,'dts33-selected'),live=make('p',null,'dts33-live'),visual=make('div',null,'dts33-visual'),theory=make('div',null,'dts33-theory'),grid=make('div',null,'dts-teach29-grid'),fields={};
 sec.append(title,intro,make('h4','Seçili elemanın gerçek model durumu'),selected,live,visual,theory);
 for(const [k,t] of [['visual','Görsel ve semboller'],['change','Parametre etkisi · hesap örneği'],['experiment','Sanal deney: tahmin et → göster → ispatla'],['industry','Endüstriyel örnek'],['misconception','Model sınırı / kavram yanılgısı']]){const a=make('article'),p=make('p');a.append(make('h4',t),p);grid.append(a);fields[k]=p;}sec.append(grid);host.append(sec);
 let owner='',s=null,last='',lastTheory='',lastText='';
 function schematic(s){
 const v=value(s,'Kanal model durumu')??value(s,'DC model ileri iletim');if(typeof v!=='boolean')return;
 const pins={'bjt-npn':['C','E','B'],'bjt-pnp':['C','E','B'],'mosfet-n':['D','S','G'],'mosfet-p':['D','S','G'],'jfet-n':['D','S','G'],'igbt-n':['C','E','G'],scr:['A','K','G'],triac:['MT2','MT1','G'],diac:['A1','A2'],diode:['A','K'],led:['A','K']}[s.kind];if(!pins)return;
 const svg=sn('svg',{viewBox:'0 0 300 116',role:'img','aria-label':v?'Model güç yolu etkin':'Model güç yolu kapalı','data-state':v?'on':'off'});
 svg.append(sn('path',{d:'M38 48H106 M194 48H262',stroke:'#a9bfd1','stroke-width':3,fill:'none'}),st(14,52,pins[0],12),st(270,52,pins[1],12),sn('circle',{cx:106,cy:48,r:4,fill:'#b9cbd9'}),sn('circle',{cx:194,cy:48,r:4,fill:'#b9cbd9'}));
 svg.append(sn('path',{d:v?'M106 48H194':'M106 48L183 20',stroke:v?'#7ae1b3':'#f3c47d','stroke-width':4,'stroke-linecap':'round',fill:'none',class:'dts33-channel'}));
 if(pins[2])svg.append(sn('path',{d:'M150 91V67 M143 74L150 67L157 74',stroke:'#beacfb','stroke-width':2,fill:'none'}),st(162,87,pins[2],12));
 svg.append(st(19,108,'Şematik model kanalı; akım yönü/ölçümü değildir.',10));visual.append(svg);
 }
 function drawTheory(t){if(lastTheory===t.id)return;lastTheory=t.id;theory.replaceChildren();if(!['phase','pwm','rectifier'].includes(t.id))return;
 theory.append(make('h4','Teorik deney · gerçek devreden bağımsız'));
 const info=make('p'),svg=sn('svg',{viewBox:'0 0 320 132',role:'img','aria-label':'Teorik normalize dalga şekli, ölçüm değildir'}),path=sn('path',{stroke:'#f4cb78','stroke-width':2.2,fill:'none'});
 svg.append(sn('path',{d:'M30 10V112M30 60H307',stroke:'#91a4b5','stroke-width':1.2,fill:'none'}),st(4,17,t.id==='pwm'?'v/V':'v/Vm'),st(19,56,'0'),st(245,125,t.id==='pwm'?'t/T →':'açı →'),path);
 const param=make('input');param.type='range';param.min='0';param.max=t.id==='phase'?'180':'100';param.step='1';param.value=t.id==='phase'?'60':'50';
 const label=make('label',t.id==='phase'?'Teorik tetik açısı (°)':'Teorik görev oranı (%)');label.append(param);
 if(t.id!=='rectifier'){param.setAttribute('aria-label',t.id==='phase'?'Teorik faz açısı':'Teorik PWM görev oranı');theory.append(label);}
 function draw(){const g=theoretical(t.id,Number(param.value)),points=[];for(let i=0;i<=240;i++){const x=i/240*4*Math.PI,y=g.sample(x);points.push(`${i===0?'M':'L'}${30+i*1.15} ${60-y*40}`);}path.setAttribute('d',points.join(' '));info.textContent=g.text+' · ölçüm değildir.';}
 param.addEventListener('input',draw);theory.append(svg,info);draw();}
 function draw(){const t=topics.find(x=>x.id===topic.value)||topics[0],textKey=t.id+'|'+depth.value;if(textKey!==lastText){lastText=textKey;title.textContent=t.title;intro.textContent=t[['basic','technical','advanced'][Number(depth.value)]||'basic'];for(const k in fields)fields[k].textContent=t[k];}drawTheory(t);
 const key=JSON.stringify(s);if(key===last)return;last=key;selected.textContent=s?.name||'Eleman seçilmedi';live.textContent=s?explain(s):'Canlı sonuç yok.';visual.replaceChildren();sec.dataset.status=s?.status||'unknown';
 for(const f of s?.fields||[]){const e=make('span',f.label+': '+(typeof f.value==='boolean'?(f.value?'Etkin':'Pasif'):f.value.toPrecision(5)+' '+f.unit),'dts33-chip');e.dataset.state=typeof f.value==='boolean'?(f.value?'on':'off'):'numeric';visual.append(e);}if(s?.status==='live')schematic(s);}
 topic.addEventListener('change',draw);depth.addEventListener('change',draw);close.addEventListener('click',()=>{const box=host.parentElement;if(box?.tagName==='DETAILS'){box.open=false;box.querySelector('summary')?.focus();}});
 return {sync(c,d,running,valid,frame){const id=c.id+'|'+d.id;if(owner!==id){owner=id;topic.value=topicFor(d);last='';}s=read(c,d,running,valid,frame);sec.dataset.owner=c.id;draw();},clear(){owner='';s=null;last='';delete sec.dataset.owner;draw();}};
}
const api={topics,allowed,read,explain,topicFor,theoretical,mount};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSTeach33=api;
})(typeof window==='undefined'?globalThis:window);
