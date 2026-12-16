(function(root){
  'use strict';
  const pin=(id,x,y,side)=>({id,label:id,x,y,side});
  // ANA instruments are scoped simulation devices, not shared Arduino/physical ICs.
  function scopedAnaInstruments(){
    const lib=[];
    const P=(id,label,x,y,side,extra={})=>({id:String(id),label,x,y,side,...extra});
    const add=d=>{if(!lib.some(x=>x.id===d.id))lib.push(d);return d};
// ANA virtual instruments only; no physical CPU pin or manufacturer geometry changes.
for(const [id,name,model,kind,ref,pins] of [
 ['virtual-e37-ao-current','Sanal AO Akım Çıkışı','4–20 mA · sınırlı uç gerilimi','energy37r3-loop','AO',[P('OUT','OUT +',180,30,'right'),P('RET','RET −',180,90,'right')]],
 ['virtual-e37-current-transmitter','Sanal Aktif Akım Vericisi','4–20 mA · bağımsız sanal enerji','energy37r3-loop','TX',[P('OUT','OUT +',180,30,'right'),P('RET','RET −',180,90,'right')]],
 ['virtual-e37-ai-receiver','Sanal AI Akım Alıcısı','250 Ω · işaretli 1–5 V','energy37r3-loop','AI',[P('IN+','IN+',0,30,'left'),P('IN-','IN−',0,90,'left')]]
])add({id,name,model,kind,category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',brand:'DTS Virtual Instruments',w:180,h:120,pins,refPrefix:ref,virtualInstrument:true,softwareOnly:true,physicalHardwareSupported:false,manufacturerGeometryAccepted:false,preservePinGeometry:true,realPackage:null,materialSymbol:false,description:'Yalnız Energy37-R3 tanımlı eğitim döngüsünde çalışan bağımsız yazılımsal modül; fiziksel donanım değildir.'});
// Independent virtual two-wire instruments; no manufacturer CPU changes.
for(const [id,name,model,ref,right] of [
 ['virtual-e37r4-supply','Sanal Haricî DC Besleme','DC · döngü beslemesi','PS',true],
 ['virtual-e37r4-passive-tx','Sanal İki Telli Pasif Verici','4–20 mA · haricî enerji','TX',false],
 ['virtual-e37r4-passive-ao','Sanal Pasif AO Sink','4–20 mA · haricî enerji','AO',false],
 ['virtual-e37r4-passive-ai','Sanal Pasif AI','Ayarlanabilir iç şönt','AI',false],
 ['virtual-e37r4-active-ai','Sanal Aktif AI','Döngü beslemesi + iç şönt','AI',false],
 ['virtual-e37r4-active-ao','Sanal Aktif AO','Bağımsız aktüatör akımı','AO',true]
])add({id,name,model,kind:'energy37r4-loop',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',brand:'DTS Virtual Instruments',w:180,h:120,pins:[P('+','+',right?180:0,30,right?'right':'left'),P('-','−',right?180:0,90,right?'right':'left')],refPrefix:ref,virtualInstrument:true,softwareOnly:true,physicalHardwareSupported:false,manufacturerGeometryAccepted:false,preservePinGeometry:true,realPackage:null,materialSymbol:false,description:'Yalnız Energy37-R4 doğrulanmış sanal topolojisinde; fiziksel donanım değildir.'});
// Two independent virtual voltage instruments, no native PLC pins.
for(const [id,name,model,ref,right] of [
 ['virtual-e37r5-voltage-source','Sanal 0–10 V Çıkış','0–10 V · iç direnç','AO',true],
 ['virtual-e37r5-voltage-ai','Sanal 0–10 V Giriş','0–10 V · giriş direnci','AI',false]
])add({id,name,model,kind:'energy37r5-voltage',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',brand:'DTS Virtual Instruments',w:180,h:120,pins:[P('+','+',right?180:0,30,right?'right':'left'),P('-','−',right?180:0,90,right?'right':'left')],refPrefix:ref,virtualInstrument:true,softwareOnly:true,physicalHardwareSupported:false,manufacturerGeometryAccepted:false,preservePinGeometry:true,realPackage:null,materialSymbol:false,description:'Yalnız R5 sanal eğitim topolojisi; fiziksel PLC kanalı değildir.'});
    return lib;
  }
  function extend(lib){
    const extra=[],source={file:'EET2025TA1005(1).pdf',pages:'77–80, 142, 182–190',basis:'Tesisat işlevleri ve bağlantı düzeninden uyarlanmış eğitim çizimi'};
    const add=(id,name,kind,pins,props={})=>extra.push({id,name,kind,pins,w:100,h:120,orientation:'vertical',catalogGroup:'installation',buildingOnly:true,model:'Tesisat eğitim elemanı',designMaterial:true,symbolSource:source,...props});
    add('wall-switch','Adi Anahtar','switch-no',[pin('13',50,0,'top'),pin('14',50,120,'bottom')],{interactive:true,controlMode:'toggle',refPrefix:'S'});
    add('wall-vavien','Vaviyen Anahtar','switch-both',[pin('11',50,0,'top'),pin('12',30,120,'bottom'),pin('14',70,120,'bottom')],{interactive:true,controlMode:'toggle',refPrefix:'S'});
    add('wall-commutator','Komütatör Anahtar','switch-multi',[pin('1',30,0,'top'),pin('3',70,0,'top'),pin('2',30,120,'bottom'),pin('4',70,120,'bottom')],{interactive:true,controlMode:'toggle',contacts:[{id:'a',a:'1',b:'2',normal:'NO'},{id:'b',a:'3',b:'4',normal:'NO'}],refPrefix:'S'});
    add('wall-intermediate','Ara Vaviyen · Permütatör','switch-multi',[pin('1',30,0,'top'),pin('3',70,0,'top'),pin('2',30,120,'bottom'),pin('4',70,120,'bottom')],{interactive:true,controlMode:'toggle',contacts:[{id:'a',a:'1',b:'2',normal:'NC'},{id:'b',a:'3',b:'4',normal:'NC'},{id:'c',a:'1',b:'4',normal:'NO'},{id:'d',a:'3',b:'2',normal:'NO'}],refPrefix:'S'});
    add('lampholder-e27','E27 Duy','lamp',[pin('X1',50,0,'top'),pin('X2',50,120,'bottom')],{catalogGroup:'lamps',refPrefix:'H',color:'#f5c542',model:'Ampul takılı duy · mantıksal lamba'});
    add('ceiling-light','Tavan Armatürü','lamp',[pin('X1',50,0,'top'),pin('X2',50,120,'bottom')],{catalogGroup:'lamps',refPrefix:'H',color:'#f5c542'});
    add('led-luminaire','LED Lineer Armatür','lamp',[pin('X1',50,0,'top'),pin('X2',50,120,'bottom')],{catalogGroup:'lamps',refPrefix:'H',color:'#f5c542'});
    add('earth-electrode','Topraklama Çubuğu','ground',[pin('PE',50,0,'top')],{catalogGroup:'terminals',refPrefix:'PE',diagramOnly:true});
    add('panel-din-rail','DIN Rayı · 35 mm','diagram',[],{buildingOnly:false,panelOnly:true,catalogGroup:'panel-layout',refPrefix:'R',diagramOnly:true,model:'Pano içine ray ekleyin'});
    add('panel-gland','Kablo Giriş Rekoru','diagram',[],{buildingOnly:false,panelOnly:true,catalogGroup:'panel-layout',diagramOnly:true});
    add('panel-spiral','Kablo Spirali','diagram',[],{buildingOnly:false,panelOnly:true,catalogGroup:'panel-layout',diagramOnly:true});
    add('panel-duct','Kablo Kanalı','diagram',[],{buildingOnly:false,panelOnly:true,catalogGroup:'panel-layout',refPrefix:'D',diagramOnly:true});
    for(const poles of [1,2,3,4,5,6,7,8]){
      const w=(poles+1)*20,pins=Array.from({length:poles},(_,i)=>[pin(String(i*2+1),(i+1)*20,0,'top'),pin(String(i*2+2),(i+1)*20,120,'bottom')]).flat();
      add('door-isolator-'+poles+'p',poles+' Kutuplu Aç–Kapa Şalter','switch-multi',pins,{w,buildingOnly:false,catalogGroup:'switches',refPrefix:'Q',panelMount:'door',interactive:true,controlMode:'toggle',contacts:Array.from({length:poles},(_,i)=>({id:'pole'+i,a:String(i*2+1),b:String(i*2+2),normal:'NO'})),model:poles+'P · döner kumandalı şalter',symbolSource:{file:'EET2025KP1115-pano(1).pdf',pages:'62–63',basis:'Kapak kumandası ve pano yerleşiminden uyarlanmış işlevsel gösterim'}});
    }
    for(const d of extra)if(d.id.startsWith('door-isolator-'))Object.assign(d,{w:Math.max(180,20+d.pins.length*10),h:200,orientation:'front',pins:d.pins.map((p,i)=>({...p,x:20+Math.floor(i/2)*20,y:i%2?200:0})),liveMaterial:true,materialSymbol:false,designMaterial:false,materialAsset:'selector-front-v110',rotaryIsolator:true});
    return (typeof module==='object'&&module.exports?require('./installation-v118.js'):root.DTSInstallation).extend([...lib,...[...extra,...scopedAnaInstruments()].filter(d=>!lib.some(old=>old.id===d.id))]);
  }
  const api={extend};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSDesignLibrary=api;
})(typeof window==='undefined'?globalThis:window);
