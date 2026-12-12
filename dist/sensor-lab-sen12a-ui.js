'use strict';(()=>{
 const $=id=>document.getElementById(id);const s=SEN12A.make(SEN11BNative,SEN11BGuard);let feedback=null;
 function render(){const v=s.view();$('progress').textContent=`Vaka ${v.number} / ${v.total}`;$('mode').textContent=v.run?'RUN · sanal':'STOP · sanal';$('mode').classList.toggle('run',v.run);$('run').setAttribute('aria-pressed',String(v.run));$('stop').setAttribute('aria-pressed',String(!v.run));$('run').disabled=$('stop').disabled=v.done;
  for(const b of $('measures').children)b.disabled=v.done||((b.dataset.run==='true')!==v.run);
  $('count').textContent=new Set(v.log.map(x=>x.id)).size+' farklı ölçüm';$('log').replaceChildren(...v.log.map(x=>{const li=document.createElement('li');li.textContent=x.label+' = '+x.value;return li}));$('choice').disabled=$('submit').disabled=v.done;$('feedback').hidden=!v.done;
  if(v.done&&feedback){$('score').textContent=`${feedback.points} / 100 puan`;$('answer').textContent=(feedback.correct?'Doğru: ':'Doğru teşhis: ')+feedback.answer;$('why').textContent=feedback.why;$('needed').textContent=(feedback.evidence?'Kanıt tamam: ':'Gerekli kanıt: ')+feedback.required.join(' + ');$('next').hidden=v.finished;$('export').hidden=!v.finished;$('result').textContent=v.finished?`Toplam ${s.report().score} / ${s.report().max} puan`:'';}
 }
 function action(f){try{$('error').textContent='';f();render()}catch(e){$('error').textContent=e.message;}}
 for(const m of SEN12A.MEASURES){const b=document.createElement('button');b.type='button';b.id='m-'+m.id;b.dataset.run=String(m.run);b.textContent=m.label;b.addEventListener('click',()=>action(()=>{$('meter').textContent=s.measure(m.id);$('meter-label').textContent=m.label}));$('measures').append(b)}
 for(const o of s.view().options){const opt=document.createElement('option');opt.value=o.id;opt.textContent=o.label;$('choice').append(opt)}
 $('run').onclick=()=>action(()=>{s.switchRun(true);$('meter').textContent='—';$('meter-label').textContent='RUN · ölçüm seçin'});$('stop').onclick=()=>action(()=>{s.switchRun(false);$('meter').textContent='—';$('meter-label').textContent='STOP · ölçüm seçin'});
 $('submit').onclick=()=>action(()=>{feedback=s.submit($('choice').value)});$('next').onclick=()=>action(()=>{s.next();feedback=null;$('choice').value='';$('meter').textContent='—';$('meter-label').textContent='Ölçüm bekleniyor';$('answer').textContent=$('why').textContent=$('needed').textContent=$('score').textContent=$('result').textContent=''});
 $('export').onclick=()=>action(()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(s.report(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='SEN12A-sonuc.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});render();
})();
