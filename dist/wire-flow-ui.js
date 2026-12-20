(function(root){
 'use strict';
 // Read-only presentation of native signed-flow telemetry. Not a voltage or safety test.
 function describe(w,running){
  const base={potential:null,flow:null,currentA:null,mode:null};
  const out=(state,message,more={})=>({...base,state,message,...more});
  if(!w)return out('none','Akım bilgisini görmek için bir kablo seçin.');
  if(w.mechanical||w.role==='MECHANICAL')return out('mechanical','Mekanik mil bağlantısı · elektriksel akım ölçülmez.');
  if(!running)return out('stopped','Simülasyon kapalı · canlı akım verisi yok.');
  if(w._fault===true)return out('fault','Çözücü hatası / kısa devre · akım yönü gösterilmez.');
  if(w.probeLead)return out('probe','Ölçüm probu · değer için ölçüm cihazına bakın.');
  const potential=typeof w._active==='boolean'?w._active:null,mode=['dc','ac'].includes(w._flowMode)?w._flowMode:null;
  const fields={potential,mode};
  if(w._flowCertainty==='ambiguous')return out('ambiguous','Akım yolu veya kaynak paylaşımı belirsiz · tekil akım ve yön belirlenemiyor.',{...fields,flow:'ambiguous'});
  if(!mode||!['exact','directional'].includes(w._flowCertainty)||typeof w._flowActive!=='boolean')return out('unknown','Bu bağlantıda doğrulanmış akım verisi yok.',fields);
  if(!w._flowActive)return out('idle','Çözücü akım geçişi bildirmiyor; gerilimsizlik kanıtı değildir.',fields);
  if(![-1,1].includes(w._flowDirection))return out('unknown','Akım yönü doğrulanamadı.',fields);
  const flow=mode==='ac'?'ac':w._flowDirection===1?'forward':'reverse';
  if(w._flowCertainty==='directional')return out('directional','Akım yolu belirli · akım büyüklüğü hesaplanmadı.',{...fields,flow});
  if(!Number.isFinite(w._flowMagnitude)||w._flowMagnitude<=0)return out('unknown','Akım büyüklüğü doğrulanamadı.',fields);
  return out('exact','Sanal çözücü akım sonucu.',{...fields,flow,currentA:w._flowMagnitude});
 }
 function text(d){
  const direction={forward:'Başlangıç → bitiş (DC)',reverse:'Bitiş → başlangıç (DC)',ac:'Alternatif akım (AC)',ambiguous:'Yön belirsiz'}[d.flow];
  const amp=d.currentA===null?null:d.currentA<1?(d.currentA*1000).toLocaleString('tr-TR',{maximumSignificantDigits:4})+' mA':d.currentA.toLocaleString('tr-TR',{maximumSignificantDigits:4})+' A';
  return [d.message,direction,amp,d.potential===true?'Potansiyel işareti var':d.potential===false?'Potansiyel işareti yok (gerilimsizlik kanıtı değil)':null].filter(Boolean).join(' · ');
 }
 const api=Object.freeze({describe,text});
 if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSWireFlowUI=api;
})(typeof window==='undefined'?globalThis:window);
