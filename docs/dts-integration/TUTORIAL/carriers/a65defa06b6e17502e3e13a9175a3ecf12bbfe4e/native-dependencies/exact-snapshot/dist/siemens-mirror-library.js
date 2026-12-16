(function(root){
 'use strict';
 // Keep the 703-item legacy base library unchanged. This is a separately
 // identified 3RH29 accessory, not an alias for the retired generic NC.
 const lib=root.COMPONENT_LIBRARY;
 if(!Array.isArray(lib)||lib.some(d=>d.id==='siemens-3rh2911-1ha01-nc'))return;
 lib.push({
  id:'siemens-3rh2911-1ha01-nc',
  category:'Kontaktör/Röle',catalogGroup:'auxiliary',
  name:'Siemens 3RH2911-1HA01 · NC yardımcı kontak (21–22)',
  model:'SIRIUS 3RH2911-1HA01 · 1NC',part:'3RH2911-1HA01',
  brand:'Siemens',series:'SIRIUS 3RH29',kind:'contact-nc',
  fixedContactMode:'NC',refPrefix:'K',w:94,h:70,
  pins:[{id:'21',label:'21',x:0,y:35,side:'left'},
   {id:'22',label:'22',x:94,y:35,side:'right'}],
  compatibleContactor:'3RT2016-1BB41',
  productSource:'https://support.industry.siemens.com/cs/attachments/109771995/SIRIUS_IC10_chap03_English_2025_202501240947246584.pdf',
  standard:'IEC 60947-4-1 · combined 3RT2 contactor and 3RH29 accessory mirror contact',
  searchTerms:'Siemens 3RH2911 1HA01 3RT2016 mirror yardımcı kontak NC 21 22',
  // The generic NC electrical switch is useful for teaching the terminal
  // truth table. It does NOT model welded power poles or mechanical delays.
  simulationMirrorMechanicsVerified:false,
  physicalSafetyAcceptance:false,
  visualInfo:{match:'representative',model:'3RH2911-1HA01 · NC 21–22',
   source:'Siemens IC10 2025 · terminaller doğrulanmış, görünüm temsili',
   note:'Şema sembolü; tam ürün fotoğrafı, bağımsız mirror mekanizma ve zamanlama kabulü yok.'}
 });
})(typeof window==='undefined'?globalThis:window);
