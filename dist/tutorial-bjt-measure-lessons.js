(function(root){
 'use strict';
 const L=root.DTSTutorialLessons;if(!L?.byId)throw Error('BJT ölçüm dersleri yüklenmedi');
 const copy=x=>JSON.parse(JSON.stringify(x));
 const lessons=[88,89,90].map(n=>L.byId['electronic-switching-outline-'+String(n).padStart(3,'0')]);
 if(lessons.some(l=>l?.kind!=='wiring'||l.project?.components?.find(c=>c.id==='q1')?.typeId!=='bd139-npn'||
  l.project.wires.length!==8)){L._bjtMeasureRepair=false;return;}
 const goals=[
  'NPN anahtarda yük yolunu ve baz sürmesini ayırt edebilmek.',
  'Baz ve kolektör akımlarını direnç gerilimlerinden bulup emetör akımıyla ilişkilendirebilmek.',
  'Aktif bölgedeki sanal DC akım kazancını ölçüm noktalarından hesaplayabilmek.'
 ];
 const explanations=[
  'S1 açıkken baz sürmesi yoktur ve yük akımı kesilir. V1, C–E gerilimini ölçer. S1 kapanınca baz direnci üzerinden akım gelir ve Q1 iletir. Sanal modelde yük direnci akımı sınırlar, Q1 doyuma yaklaşır ve V1 yaklaşık 0,2 V gösterir. Açıkken V1 yaklaşık kaynak gerilimini gösterir. Gerçek transistörün doyum gerilimi ve güç sınırı çalışma koşullarına bağlıdır.',
  'NPN’de baz ve kolektörden giren akımlar emetörden çıkar. V2, RB üzerindeki gerilimi, V3, RL üzerindeki gerilimi ölçer. Ohm yasasıyla IB=VRB/RB ve IC=VRL/RL bulunur. Akım büyüklükleri için IE=IB+IC olur. S1’i açıp kapat ve gerilim düşümlerini karşılaştır. Ölçüm probunu akım yoluna seri bağlama. Bu sanal modelde V1, C–E gerilimini gösterir.',
  'V2 ve V3 ile RB ve RL üzerindeki gerilim düşümlerini oku. IB=VRB/RB ve IC=VRL/RL hesapla. V1 ile VCE’yi kontrol et. Bu sanal örnekte RB=100 kΩ seçildiği için model aktif bölgede yaklaşık β=IC/IB=80 verir. S1 açıkken IB sıfırdır ve oran hesaplanmaz. Doyumda IC/IB oranı aktif bölge kazancını göstermez. Gerçek BD139 kazancı akım, gerilim ve sıcaklığa bağlıdır.'
 ];
 const quizzes=[
  {question:'S1 açıkken V1 neden yaklaşık 24 V gösterir?',options:['Yük akımı kesilince C ucu beslemeye yaklaşır','Baz akımı artar','Q1 kısa devre olur'],answer:0,why:'Yükte gerilim düşümü küçükken C ucu pozitif beslemeye yaklaşır.'},
  {question:'IB=5 mA ve IC=24 mA ise IE yaklaşık kaçtır?',options:['29 mA','19 mA','120 mA'],answer:0,why:'Emetörden çıkan akım, baz ve kolektörden giren akımların toplamıdır.'},
  {question:'IC=18,64 mA ve IB=0,233 mA ise aktif bölgedeki β yaklaşık kaçtır?',options:['80','0,0125','18,9'],answer:0,why:'Aynı birimdeki akımları böleriz. 18,64 / 0,233 = 80.'}
 ];
 const steps=[
  ['S1 açıkken V1’in ne göstereceğini tahmin et.','S1’i kapat ve V1’i tekrar oku.','VCE düşerken yük akımının neden arttığını açıkla.'],
  ['S1 açık ve kapalıyken V2 ile V3 okumalarını tahmin et.','S1’i kapat. Gerilimleri direnç değerlerine bölerek IB ve IC’yi bul.','IE’yi topla. Akımın neden emetörde birleştiğini kendi sözlerinle açıkla.'],
  ['S1’i kapatmadan önce VCE ve β için tahmin yap.','S1’i kapat. V2 ve V3’ten akımları hesapla, V1 ile VCE’yi kontrol et.','IC/IB oranını bul. S1 açıkken ve doyumda neden bu oranı kazanç sayamayacağını açıkla.']
 ];
 const C=(id,typeId,x,y,ref,label,extra={})=>({id,typeId,x,y,rotation:0,ref,label,state:false,...extra});
 lessons.forEach((l,i)=>{
  const p=copy(l.project);p.tutorialBjtDc='BJT-DC-V1';
  p.components.find(c=>c.id==='rb').label=i===2?'100 kΩ baz direnci':'4,7 kΩ baz direnci';
  if(i===2)p.components.find(c=>c.id==='rb').resistance=100000;
  p.components.find(c=>c.id==='v1').label='V1 · kolektör–emetör gerilimi';
  p.components.find(c=>c.id==='v1-black').probeTarget={c:'q1',p:'E'};
  if(i>0)for(const [m,x,target,other,label] of [
    ['v2',1300,'rb','rb','V2 · baz direnci gerilimi'],
    ['v3',1700,'rl','rl','V3 · yük direnci gerilimi']]){
   const n=m.slice(1),y=500;
   p.components.push(C(m,'unit-ut33d-plus',x,y,'V'+n,label,{meterPosition:4}),
    C(m+'-red','test-probe-red',x-100,670,'PRV'+n,'Kırmızı prob',{probeTarget:{c:target,p:'1'}}),
    C(m+'-black','test-probe-black',x+100,670,'PBV'+n,'Siyah prob',{probeTarget:{c:other,p:'2'}}));
   for(const [jack,lead,color] of [['V','-red','#dc2626'],['COM','-black','#111827']]){
    const why=jack==='V'?'Kırmızı prob VΩmA yuvasına bağlanır.':'Siyah prob COM yuvasına bağlanır.';
    p.wires.push({id:'bjt90-'+m+jack,from:{c:m,p:jack},to:{c:m+lead,p:'PLUG'},
     role:'MEASUREMENT',color,size:'1.5',points:[],tutorialHint:m+'/'+jack+' → '+m+lead+'/PLUG',tutorialWhy:why});
   }
  }
  l.project=p;l.summary=l.learningGoal=goals[i];l.explanation=explanations[i];l.quiz=quizzes[i];l.beginnerSteps=steps[i];
  l.steps=p.wires.map(w=>({from:copy(w.from),to:copy(w.to),hint:w.tutorialHint,why:w.tutorialWhy,color:w.color,role:w.role,size:w.size}));
  l.materials=p.components.map(c=>({componentId:c.id,typeId:c.typeId,label:c.label,why:c.label+' sanal devredeki görevini üstlenir.'}));
  l.practiceGuide={version:'bjt-dc-measure-v1',heading:'Sanal inceleme rehberi',method:'virtual-circuit-check',
   virtualOnly:true,canonicalGraphUnchanged:false,physicalTestAccepted:false,pedagogicalAcceptance:false,fullyRich:false,
   steps:copy(steps[i]),observations:[explanations[i],quizzes[i].why]};
  l.pedagogyReview={...l.pedagogyReview,componentIds:p.components.map(c=>c.typeId),titleTopologyStatus:'REVIEW',
   physicalAcceptance:false,windowsVisualAcceptance:false,independentPedagogicalAcceptance:false,bjtDcMeasure:'V1'};
 });
 L._bjtMeasureRepair=true;
})(typeof window==='undefined'?globalThis:window);
