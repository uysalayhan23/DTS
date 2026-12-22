(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.DTSTutorialLearningGuide=api;
})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 // Questions guide attention. Technical evidence comes from the authored lesson.
 const lenses={
  'Temel Kumanda':'İlk durumda hangi kontak açık veya kapalı? Komut değişince yükün akım yolu nasıl etkilenir?',
  'Tesisat':'Besleme ile yük arasındaki yolu izle. Hangi anahtar hangi yükü etkiliyor?',
  'Analog / Enstrümantasyon':'Besleme, sinyal ve ölçüm yolunu ayır. Ölçülen büyüklük hangi koşulda geçerli?',
  'Sensörler':'Algılanan büyüklük değişince hangi çıkışın değişmesi beklenir? Besleme ve çıkış uçlarını ayır.',
  'Motor Kumanda':'Motorun veya kumanda elemanının başlangıç durumunu belirle. Bu derste değişen koşul hangi sonucu etkiliyor?',
  'Güç / Referans':'Kaynakların dönüş yollarını izle. Hangi noktalar ortak, hangileri birbirinden bağımsız?',
  'Temel Elektrik':'Gerilim, akım ve dirençten hangisi değişiyor? Bağlantı biçimi sonucu nasıl etkiliyor?',
  'Elektronik':'Girişteki değişimin hangi eleman üzerinden çıkışa yansımasını bekliyorsun?',
  'Arduino':'Giriş, program ve çıkışın görevlerini ayır. Bu örnekte hangi bilginin kavram, hangisinin gözlem olduğunu düşün.',
  'PLC / Otomasyon':'Giriş, program koşulu ve çıkışın görevlerini ayır. Bir koşul değişince hangi aşamayı kontrol edersin?',
  'Pano / Güç':'Besleme, koruma ve yük görevlerini ayır. Şemadaki bağlantının hangi işlevi sağladığını düşün.',
  'Atölye Temelleri':'Konuya ait eleman veya işlemin görevini belirle. Verilen örnekte bu görevi hangi bilgiyle doğrulayabilirsin?'
 };
 const clean=x=>typeof x==='string'?x.trim():'';
 const unique=xs=>[...new Set(xs.map(clean).filter(Boolean))];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function build(l){
  if(!l?.quiz||!Array.isArray(l.quiz.options))return null;
  const q=l.quiz,guide=l.practiceGuide,method=guide?.method;
  const reference=method==='reference-only'||l.project?.referenceOnly===true||
   (l.kind==='quiz'&&!l.project?.wires?.length);
  const observations=unique(guide?.observations||[]);
  const stepReasons=unique((l.steps||[]).map(s=>s.why)).filter(s=>!/^Bu bağlantı dersin gerçek devre yolunu tamamlar\.$/.test(s));
  const materialReasons=unique((l.materials||[]).filter(m=>m.label&&m.why)
   .map(m=>m.label+' · '+m.why));
  const evidence=unique([...observations,...stepReasons,...materialReasons]).slice(0,2);
  const answer=clean(q.options[q.answer]);
  const alternative=clean(q.options.find((x,i)=>i!==q.answer&&clean(x)!==answer));
  return {
   question:clean(q.question),lens:lenses[l.group]||'Dersin örneğinde hangi bilgi sonucu destekliyor?',
   scope:reference?'Bu bölüm kavram ve ürün incelemesidir. Çalışan devre veya ölçüm sonucu varsayma.':
    method==='reference-with-wires'?'Bağlantı referansını incele. Çalışma ve ölçüm kabulünün kapsamını ders notlarından kontrol et.':
    'Sanal örnekte gördüğünü dersin açıklamasıyla karşılaştır. Gerçek donanım kabulü bu gözlemle doğrulanmaz.',
   evidence,answer,reason:clean(q.why)||clean(l.explanation),alternative
  };
 }
 function render(l,session={}){
  const g=build(l);if(!g||!g.question)return '';
  const reveal=session.phase!=='quiz'&&session.phase!=='rebuild';
  return '<section class="tutorial-learning-guide" aria-label="Öğrenme rehberi">'+
   '<h3>Öğrenme rehberi</h3><p><strong>Önce tahmin et</strong> · '+esc(g.question)+'</p>'+
   '<p>'+esc(g.lens)+'</p><p class="tutorial-learning-scope">'+esc(g.scope)+'</p>'+
   (g.evidence.length?'<details data-learning-detail="evidence"><summary>Örnekten kanıt bul</summary><ul>'+
    g.evidence.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details>':'')+
   (reveal?'<details data-learning-detail="reason"><summary>Gerekçeyi karşılaştır</summary>'+
    '<p><strong>Yanıt</strong> · '+esc(g.answer)+'</p><p>'+esc(g.reason)+'</p>'+
    (g.alternative?'<p><strong>Kendine sor</strong> · “'+esc(g.alternative)+'” seçeneğini hangi gerekçeyle elersin?</p>':'')+
    '</details>':'')+'</section>';
 }
 function attach(html,l,session){
  const guide=render(l,session);if(!guide)return html;
  const end=html.indexOf('</header>');
  return end<0?guide+html:html.slice(0,end+9)+guide+html.slice(end+9);
 }
 function mount(coach,html,l,session){
  const opened=coach.dataset?.learningLesson===l.id?
   Array.from(coach.querySelectorAll?.('[data-learning-detail][open]')||[],e=>e.dataset.learningDetail):[];
  coach.innerHTML=attach(html,l,session);
  if(coach.dataset)coach.dataset.learningLesson=l.id;
  for(const e of coach.querySelectorAll?.('[data-learning-detail]')||[])if(opened.includes(e.dataset.learningDetail))e.open=true;
 }
 return {build,render,attach,mount};
});
