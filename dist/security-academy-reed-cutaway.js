/* SEC magnetic contact learning exhibit. Ideal bench continuity only; no alarm installation or bypass model. */
(function(root){'use strict';
const id='SEC-2-02';
const scenarios=Object.freeze(['Mıknatısın etkisi yok','Mıknatısın etkisi var','Ölçüm bilgisi okunamıyor']);
function observe(index){
 if(!Number.isInteger(index)||index<0||index>=scenarios.length)throw new RangeError('Geçersiz eğitim koşulu');
 const valid=index!==2,field=index===1,closed=valid?field:null;
 return {valid,field:valid?field:null,closed,continuity:closed===null?'Bilinmiyor':closed?'Süreklilik var':'Süreklilik yok'};
}
function drawing(index){
 const s=observe(index),endY=s.closed===true?164:145,contactColor=s.closed===null?'#94a3b8':s.closed?'#166534':'#64748b';
 const field=s.field===true?'<g fill="none" stroke="#9b6b46" stroke-width="2" stroke-dasharray="5 5"><path d="M392 130Q340 66 290 130"/><path d="M392 200Q340 255 290 200"/></g>':'';
 const reeds=s.valid?'<g stroke="#546877" stroke-width="7" stroke-linecap="round" fill="none"><path d="M110 164H172L230 '+endY+'"/><path d="M230 164H350"/></g><circle cx="230" cy="164" r="5" fill="'+contactColor+'"/>':'<rect x="125" y="136" width="218" height="56" rx="8" fill="#cbd5e1"/><text x="234" y="170" text-anchor="middle" fill="#334155" font-size="14">Gözlem okunamıyor</text>';
 return '<svg viewBox="0 0 560 345" class="sec-reed-svg" role="img" aria-label="Temsili reed anahtar kesiti, '+s.continuity+'"><defs><linearGradient id="secReedShell" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#91a4b3"/></linearGradient><linearGradient id="secReedGlass" x2="0" y2="1"><stop stop-color="#e8fbff" stop-opacity=".8"/><stop offset=".5" stop-color="#a5ceda" stop-opacity=".35"/><stop offset="1" stop-color="#a1c4d3" stop-opacity=".8"/></linearGradient><linearGradient id="secReedMetal" x2="0" y2="1"><stop stop-color="#e7edf0"/><stop offset=".55" stop-color="#687c8b"/><stop offset="1" stop-color="#bccad2"/></linearGradient></defs>'+
 '<rect width="560" height="345" rx="14" fill="#edf2f5"/><ellipse cx="278" cy="248" rx="236" ry="21" fill="#334155" opacity=".13"/>'+
 '<rect x="50" y="103" width="335" height="138" rx="22" fill="#8fa2b1"/><rect x="40" y="93" width="335" height="138" rx="22" fill="url(#secReedShell)" stroke="#879ca9" stroke-width="2"/><rect x="61" y="115" width="293" height="92" rx="18" fill="#334a56"/>'+
 '<path d="M65 164H110M350 164H365" stroke="url(#secReedMetal)" stroke-width="6"/><rect x="102" y="127" width="253" height="74" rx="37" fill="url(#secReedGlass)" stroke="#83aebd" stroke-width="2"/><path d="M128 138H324" stroke="#e6f9ff" opacity=".9" stroke-width="3"/>'+reeds+
 '<g><rect x="397" y="105" width="115" height="135" rx="16" fill="#859aaa"/><rect x="389" y="97" width="115" height="135" rx="16" fill="url(#secReedShell)" stroke="#879ca9"/><rect x="407" y="122" width="80" height="83" rx="6" fill="#a85f58"/><path d="M447 122V205" stroke="#ecd1ad" stroke-width="4"/></g>'+field+
 '<g font-family="system-ui,sans-serif" font-size="14" font-weight="650" fill="#183344"><text x="18" y="24">1 · Cam kapsül</text><path d="M170 127L130 37H18" stroke="#466575" fill="none"/><text x="542" y="24" text-anchor="end">2 · Mıknatıs</text><path d="M447 98V36H542" stroke="#466575" fill="none"/><text x="18" y="286">3 · Ferromanyetik yapraklar</text><path d="M201 161L155 269H18" stroke="#466575" fill="none"/><text x="542" y="286" text-anchor="end">4 · Elektriksel uçlar</text><path d="M365 164L390 269H542" stroke="#466575" fill="none"/></g>'+
 '<rect x="18" y="307" width="524" height="26" rx="8" fill="#dbe6eb"/><text x="280" y="325" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="650" fill="'+contactColor+'">'+s.continuity+'</text></svg>';
}
const answers=Object.freeze(['Süreklilik yok','Süreklilik var','Bilinmiyor']);
function assess(index,answer){
 const s=observe(index);
 if(!Number.isInteger(answer)||answer<0||answer>=answers.length)throw new RangeError('Geçersiz cevap');
 return {correct:answers[answer]===s.continuity,continuity:s.continuity,explanation:!s.valid?'Okunamayan bir ölçüm, açık veya kapalı kontak diye yorumlanamaz.':s.closed?'Bu ideal normalde açık reed örneğinde manyetik etki yaprakların temas etmesini sağlar.':'Manyetik etki yokken bu örneğin yaprakları ayrı kalır.'};
}
const api={id,scenarios,observe,drawing,answers,assess};if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
function init(){
 const d=root.document,host=d.getElementById('sec-reed-cutaway'),lessons=d.getElementById('lessons');if(!host||!lessons)return;
 let active=null,revision=0;
 const node=(tag,txt)=>{const e=d.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
 function selectedId(){const chosen=Array.from(lessons.children).filter(b=>b.getAttribute('aria-pressed')==='true');return chosen.length===1?chosen[0].textContent.split(' · ')[0]:null;}
 function sync(){
 const selected=selectedId()===id;
 if(active===selected)return;active=selected;const generation=++revision;host.replaceChildren();host.hidden=!active;if(!active)return;
 const valid=()=>generation===revision&&selectedId()===id;
 let index=0,practice=false,answer=null,submitted=false;
 const controls=node('div');controls.className='buttons';const art=node('div'),result=node('p'),question=node('p');result.setAttribute('role','status');
 const choices=scenarios.map((text,i)=>{const b=node('button',text);b.type='button';b.onclick=()=>{if(!valid())return;if(index!==i){index=i;answer=null;submitted=false;}paint();};controls.append(b);return b;});
 const modeControls=node('div');modeControls.className='buttons';
 const explore=node('button','Keşfet'),practiceButton=node('button','Önce tahmin et');explore.type=practiceButton.type='button';modeControls.append(explore,practiceButton);
 const predict=node('div');predict.className='buttons';const feedback=node('p');feedback.setAttribute('role','status');
 const submit=node('button','Yanıtı değerlendir'),retry=node('button','Yeniden dene');submit.type=retry.type='button';
 const answerButtons=answers.map((label,i)=>{const b=node('button',label);b.type='button';b.onclick=()=>{if(!valid())return;if(practice){if(submitted)return;answer=i;paint();}else{const r=assess(index,i);feedback.textContent=(r.correct?'Doğru. ':'Yeniden düşün. ')+r.continuity+'. '+r.explanation;}};predict.append(b);return b;});
 function changeMode(next){if(practice===next)return;practice=next;answer=null;submitted=false;paint();}
 explore.onclick=()=>{if(!valid())return;changeMode(false)};practiceButton.onclick=()=>{if(!valid())return;changeMode(true)};
 submit.onclick=()=>{if(!valid())return;if(!practice||submitted||answer===null)return;submitted=true;paint();if(typeof retry.focus==='function')retry.focus();};
 retry.onclick=()=>{if(!valid())return;if(!practice)return;answer=null;submitted=false;paint();if(typeof answerButtons[0].focus==='function')answerButtons[0].focus();};
 function paint(){
  const s=observe(index),concealed=practice&&!submitted;
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  explore.setAttribute('aria-pressed',String(!practice));practiceButton.setAttribute('aria-pressed',String(practice));
  art.hidden=concealed;art.innerHTML=concealed?'':drawing(index);
  result.textContent=concealed?'Sonuç, yanıt değerlendirilince gösterilecek.':s.continuity;
  question.textContent=practice?'Bu koşulda süreklilik bilgisini tahmin et ve yanıtını değerlendir.':'Bu koşulda süreklilik bilgisini nasıl yorumlarsın?';
  answerButtons.forEach((b,i)=>{b.disabled=practice&&submitted;b.setAttribute('aria-pressed',String(practice&&answer===i));});
  submit.hidden=retry.hidden=!practice;submit.disabled=answer===null||submitted;retry.disabled=!submitted;
  if(practice&&submitted){const r=assess(index,answer);feedback.textContent=(r.correct?'Doğru. ':'Yeniden düşün. ')+r.continuity+'. '+r.explanation;}
  else feedback.textContent=practice?(answer===null?'Bir tahmin seç.':'Seçimini değerlendir.'):'';
 }
 const terms=node('dl');for(const [a,b] of [['Cam kapsül','Duyarlı metal yaprakları kapalı bir ortamda tutar.'],['Ferromanyetik yapraklar','Manyetik etki altında kuvvet oluşabilir; temas elektriksel süreklilik sağlar.'],['Kuru kontak','Kendi başına gerilim üretmez; ölçüm için harici ölçüm devresi gerekir.'],['Gözlem sınırı','Fiziksel kontak durumu, kapının gerçek konumu ve güvenlik panelinin kararı farklı bilgilerdir.']]){const dt=node('dt',a);dt.style.fontWeight='700';terms.append(dt,node('dd',b));}
 host.append(node('h3','Reed anahtarın içine bakalım'),node('p','Bu örnek bir tezgâh üzerindeki ideal normalde açık reed anahtardır. Manyetik etkinin metal yaprakların elektriksel temasını nasıl değiştirdiğini incele.'),modeControls,controls,art,result,terms,question,predict,submit,retry,feedback,node('small','Temsili perspektif SVG. Manyetik alan çizgileri nitel gösterimdir; alan şiddeti, mesafe, cihaz montajı, alarm devresi ve gerçek ürün davranışı hesaplanmaz. Fotogerçekçi CGI değildir.'));
 paint();
 }
 new MutationObserver(sync).observe(lessons,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}
if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='object'?window:globalThis);
