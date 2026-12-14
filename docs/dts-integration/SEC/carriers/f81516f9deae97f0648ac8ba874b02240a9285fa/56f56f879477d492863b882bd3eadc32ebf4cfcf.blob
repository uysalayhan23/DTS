/* SEC Academy: schematic manual call point demonstration, no actual panel control. */
(function(root){'use strict';
const ids=Object.freeze(['SEC-3-04','SEC-4-05']);
const cases=Object.freeze([
 Object.freeze({title:'Normal gözlem',pressed:false,input:false,record:false,notice:null}),
 Object.freeze({title:'Manuel ihbar ve doğrulanmış giriş',pressed:true,input:true,record:true,notice:null}),
 Object.freeze({title:'Manuel ihbar, giriş gözlemi yok',pressed:true,input:null,record:null,notice:null}),
 Object.freeze({title:'İhbar ve bağımsız bildirim testi kaydı',pressed:true,input:true,record:true,notice:true})
]);
function observe(index){
 if(!Number.isInteger(index)||index<0||index>=cases.length)throw new RangeError('Geçersiz eğitim koşulu');
 return {...cases[index]};
}
const status=v=>v===null?'Bilinmiyor':v?'Kayıt var':'Kayıt yok';
function drawing(index){
 const s=observe(index),y=s.pressed?140:125;
 const contact=s.input===null?'<text x="326" y="196" text-anchor="middle" font-size="12" fill="#dce6ec">Gözlem yok</text>':'<path data-mcp-contact="1" d="M286 188H312L340 '+(s.input?188:174)+' M340 188H365" stroke="#e0e9ed" stroke-width="4" stroke-linecap="round" fill="none"/>';
 return '<svg viewBox="0 0 560 350" class="sec-mcp-svg" role="img" aria-label="Temsili manuel ihbar noktası kesiti"><defs><linearGradient id="secMcpRed" x2=".3" y2="1"><stop stop-color="#e05b50"/><stop offset="1" stop-color="#a62928"/></linearGradient><linearGradient id="secMcpFace" x2="0" y2="1"><stop stop-color="#f7fafc"/><stop offset="1" stop-color="#c5d1d9"/></linearGradient><linearGradient id="secMcpBoard" x2="0" y2="1"><stop stop-color="#4a8b70"/><stop offset="1" stop-color="#234b3b"/></linearGradient></defs>'+
 '<rect width="560" height="350" rx="14" fill="#edf2f5"/><ellipse cx="281" cy="282" rx="212" ry="19" fill="#334155" opacity=".12"/>'+
 '<rect x="60" y="55" width="407" height="221" rx="22" fill="#8b2828"/><rect x="48" y="43" width="407" height="221" rx="22" fill="url(#secMcpRed)" stroke="#9b2f30" stroke-width="2"/>'+
 '<rect x="64" y="61" width="180" height="185" rx="12" fill="#c93e38" stroke="#ed8b81"/><rect x="83" y="82" width="142" height="137" rx="6" fill="#742e2f"/><rect x="93" y="'+y+'" width="122" height="70" rx="5" fill="url(#secMcpFace)" stroke="#899eab"/>'+
 '<g font-family="system-ui,sans-serif" fill="#273746" font-size="13" font-weight="700"><text x="154" y="'+(y+28)+'" text-anchor="middle">MANUEL İHBAR</text><text x="154" y="'+(y+47)+'" text-anchor="middle">EĞİTİM MODELİ</text></g>'+
 '<rect x="260" y="63" width="177" height="182" rx="10" fill="#283d49" stroke="#718996"/><rect x="278" y="77" width="141" height="55" rx="7" fill="url(#secMcpBoard)" stroke="#9cbda9"/><rect x="322" y="91" width="42" height="24" rx="4" fill="#20323a"/><path d="M290 103H322M364 103H405M343 115V129" stroke="#b4cc9a" stroke-width="2"/>'+
 '<rect x="273" y="160" width="111" height="54" rx="7" fill="#516976" stroke="#91a4b0"/>'+contact+
 '<path d="M216 '+(y+35)+'H250L273 181" stroke="#c0cbd2" stroke-width="5" fill="none"/><path d="M384 188H407V132" stroke="#b5c5cf" stroke-width="3" fill="none"/>'+
 '<g font-family="system-ui,sans-serif" font-size="13" fill="#183344" font-weight="650"><text x="20" y="21">1 · İşletme yüzeyi</text><path d="M154 '+y+'L125 32H20" stroke="#466575" fill="none"/><text x="540" y="21" text-anchor="end">2 · Değerlendirme devresi</text><path d="M344 89V32H540" stroke="#466575" fill="none"/><text x="20" y="309">3 · Temsili mekanik aktarım</text><path d="M248 184L210 292H20" stroke="#466575" fill="none"/><text x="540" y="309" text-anchor="end">4 · Temsili giriş kontağı</text><path d="M341 209L383 292H540" stroke="#466575" fill="none"/></g>'+
 '<text x="280" y="333" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" fill="#183344">'+(s.pressed?'İşletilmiş yüzey':'Normal yüzey')+' · Giriş: '+status(s.input)+'</text></svg>';
}
function interpretation(index,id){
 const s=observe(index);if(!ids.includes(id))throw new RangeError('Geçersiz ders');
 const identity=id==='SEC-3-04'?'Örnek zone bilgisi':'Örnek cihaz kimliği';
 return {rows:[['İşletme yüzeyi',s.pressed?'İşletilmiş':'Normal'],[identity,status(s.input)],['Panel olay kaydı',status(s.record)],['Bağımsız bildirim testi',status(s.notice)]],
  explanation:s.input===null?'İşletilmiş yüzey, geçerli panel girişinin ulaştığını tek başına kanıtlamaz.':s.record===false?'Bu örnekte manuel olay kaydı yoktur; bu durum genel sistemin güvenli olduğunu kanıtlamaz.':s.notice===null?'Giriş ve olay kaydı mevcut; bildirim cihazının fiziksel çalışması ayrıca doğrulanmalıdır.':'Bu eğitim tutanağında giriş, olay ve ayrı bildirim testi kayıtları vardır. Gerçek saha kabulü değildir.'};
}
// Reasoning exercise: evidence is limited to the synthetic observation record.
const questions=Object.freeze([
 {prompt:'Normal yüzey ve olay kaydı yokken hangi sonuç çıkarılabilir?',choices:['Bütün sistem güvenlidir.','Bu örnekte manuel olay kaydı yoktur.','Bildirim cihazı kesinlikle çalışmaz.'],correct:1,explanation:'Olay kaydının yokluğu yalnız bu örneğe ilişkindir; sistem güvenliğini veya bağımsız bildirimi kanıtlamaz.'},
 {prompt:'Giriş ve olay kaydı varsa, bağımsız bildirim hakkında ne söylenebilir?',choices:['Henüz doğrulanmamıştır.','Kesinlikle gerçekleşmiştir.','Kesinlikle gerçekleşmemiştir.'],correct:0,explanation:'Giriş ve panel olayı, fiziksel bildirim gözleminden farklı kanıtlardır.'},
 {prompt:'İşletilmiş yüzey var, giriş gözlemi yok. Hangi yorum doğrudur?',choices:['Giriş kesinlikle ulaşmıştır.','Giriş kesinlikle ulaşmamıştır.','Girişin ulaşıp ulaşmadığı bilinmiyor.'],correct:2,explanation:'Mekanik hareket, geçerli giriş gözleminin yerine geçmez; bilinmeyen kayıt olumsuz kayıt değildir.'},
 {prompt:'Bağımsız bildirim testi de kaydedilmişse hangi sonuç geçerlidir?',choices:['Gerçek saha kabulü tamamlanmıştır.','Bu hayali örnekte ayrı gözlem kayıtları vardır.','Artık başka bir doğrulama gerekmez.'],correct:1,explanation:'Modelde ayrı kanıtlar bulunmaktadır; bu eğitim örneği gerçek tesisin kabulü değildir.'}
].map(q=>Object.freeze({...q,choices:Object.freeze(q.choices)})));
function question(index,id){
 interpretation(index,id);
 const q=questions[index];return {prompt:q.prompt,choices:[...q.choices]};
}
function assess(index,id,choice){
 question(index,id);
 if(!Number.isInteger(choice)||choice<0||choice>2)throw new RangeError('Geçersiz cevap');
 const q=questions[index];return {correct:choice===q.correct,explanation:q.explanation};
}
const api={ids,cases,observe,drawing,interpretation,question,assess};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-mcp-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let current=undefined,revision=0;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
  const id=selectedId();
  if(id===current)return;current=id;const generation=++revision;host.replaceChildren();host.hidden=!ids.includes(id);if(host.hidden)return;
  const valid=()=>generation===revision&&selectedId()===id;
  let index=0,answer=null,submitted=false;
  const controls=node('div');controls.className='buttons';const art=node('div'),table=node('table'),body=node('tbody'),result=node('p');result.setAttribute('role','status');table.append(body);
  const buttons=cases.map((c,i)=>{const b=node('button',c.title);b.type='button';b.onclick=()=>{if(!valid())return;if(index!==i){index=i;answer=null;submitted=false;}paint();};controls.append(b);return b;});
  const lessonNote=id==='SEC-3-04'?'Konvansiyonel modelde bölge bilgisi öne çıkar.':'Adresli modelde cihaz kimliği ve haberleşme bilgisi ayrıca değerlendirilir; sounder beacon ayrı bildirim işlevidir.';
  const exercise=node('section'),prompt=node('p'),choices=node('div'),feedback=node('p');
  feedback.setAttribute('role','status');choices.className='buttons';
  const submit=node('button','Yanıtı değerlendir'),retry=node('button','Yeniden dene');submit.type=retry.type='button';
  exercise.append(node('h4','Kanıtı yorumla'),prompt,choices,submit,retry,feedback);
  function paintExercise(){
   const q=question(index,id);prompt.textContent=q.prompt;choices.replaceChildren();
   q.choices.forEach((label,i)=>{const b=node('button',label);b.type='button';b.disabled=submitted;b.setAttribute('aria-pressed',String(answer===i));b.onclick=()=>{if(!valid())return;if(submitted)return;answer=i;paintExercise();const selected=choices.children[i];if(selected&&typeof selected.focus==='function')selected.focus();};choices.append(b);});
   submit.disabled=answer===null||submitted;retry.disabled=!submitted;
   if(!submitted){feedback.textContent=answer===null?'Bir yorum seç.':'Seçimini değerlendir.';return;}
   const r=assess(index,id,answer);feedback.textContent=(r.correct?'Doğru. ':'Tekrar düşün. ')+r.explanation;
  }
  submit.onclick=()=>{if(!valid())return;if(answer===null||submitted)return;submitted=true;paintExercise();if(typeof retry.focus==='function')retry.focus();};
  retry.onclick=()=>{if(!valid())return;answer=null;submitted=false;paintExercise();if(choices.children[0]&&typeof choices.children[0].focus==='function')choices.children[0].focus();};
  function paint(){const resultData=interpretation(index,id);art.innerHTML=drawing(index);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));body.replaceChildren();for(const [key,value] of resultData.rows){const tr=node('tr'),th=node('th',key);th.scope='row';tr.append(th,node('td',value));body.append(tr);}result.textContent=resultData.explanation;paintExercise();}
  host.append(node('h3','Manuel ihbar noktasının içine bakalım'),node('p','Bir insanın bildirdiği yangın olayı, panelin girişine taşınır. İşletme yüzeyi, temsili mekanik hareket, giriş kaydı ve bildirim gözlemini birbirinden ayır.'),controls,art,table,result,exercise,node('p',lessonNote),node('small','Temsili perspektifli SVG kesit ve hayali kayıtlar. Gerçek ürün terminalleri, mekanizma, bağlantı, devreye alma, alarm kontrolü veya fotogerçekçi CGI değildir. Gerçek bir yangında binanın güvenlik talimatlarına uyulur.'));
  paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
