(function(root){
'use strict';
const lib=root.COMPONENT_LIBRARY;if(!Array.isArray(lib)||root.DTSElectronicsICsV11920)return;root.DTSElectronicsICsV11920=true;
const P=(id,label,x,y,side,extra={})=>({id:String(id),label,x,y,side,...extra});
const add=d=>{if(!lib.some(x=>x.id===d.id))lib.push(d);return d};
function dipPins(count,labels,w=176){const half=count/2,pitch=26,h=48+(half-1)*pitch,pins=[];for(let n=1;n<=half;n++){const y=24+(n-1)*pitch;pins.push(P(n,n+' · '+(labels[n]||'NC'),0,y,'left',{physicalPin:n}))}for(let n=count;n>half;n--){const y=24+(count-n)*pitch;pins.push(P(n,n+' · '+(labels[n]||'NC'),w,y,'right',{physicalPin:n}))}return {pins,w,h}}
function dip(id,name,model,pinCount,labels,extra={}){const g=dipPins(pinCount,labels,extra.w||176);return add({id,name,model,brand:extra.brand||'Texas Instruments',category:'Yarı İletkenler',catalogGroup:'electronics-ics',kind:extra.kind||'digital-ic',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'U',w:g.w,h:g.h,pins:g.pins,realPackage:{type:'PDIP',pins:pinCount,marking:extra.marking||model,topView:true,orthographic:true,transparentBackground:true},digitalIc:extra.digitalIc||null,digitalFamily:extra.digitalFamily||'HC',supplyPins:extra.supplyPins||{positive:String(pinCount),negative:String(pinCount/2)},operatingVoltage:extra.operatingVoltage||[2,6],propagationDelayNs:extra.propagationDelayNs??15,datasheetUrl:extra.datasheetUrl||'',searchTerms:(extra.searchTerms||'')+' gerçek entegre PDIP Arduino breadboard',...extra})}
const D14=(id,name,model,digitalIc,labels,extra={})=>dip(id,name,model,14,labels,{digitalIc,marking:model,...extra});
const D16=(id,name,model,digitalIc,labels,extra={})=>dip(id,name,model,16,labels,{digitalIc,marking:model,...extra});
D14('sn74hc00n','SN74HC00N · 4× NAND','SN74HC00N','quad-nand',{1:'1A',2:'1B',3:'1Y',4:'2A',5:'2B',6:'2Y',7:'GND',8:'3Y',9:'3A',10:'3B',11:'4Y',12:'4A',13:'4B',14:'VCC'});
D14('sn74hc02n','SN74HC02N · 4× NOR','SN74HC02N','quad-nor',{1:'1Y',2:'1A',3:'1B',4:'2Y',5:'2A',6:'2B',7:'GND',8:'3A',9:'3B',10:'3Y',11:'4A',12:'4B',13:'4Y',14:'VCC'});
D14('sn74hc04n','SN74HC04N · 6× NOT','SN74HC04N','hex-inverter',{1:'1A',2:'1Y',3:'2A',4:'2Y',5:'3A',6:'3Y',7:'GND',8:'4Y',9:'4A',10:'5Y',11:'5A',12:'6Y',13:'6A',14:'VCC'});
D14('sn74hc08n','SN74HC08N · 4× AND','SN74HC08N','quad-and',{1:'1A',2:'1B',3:'1Y',4:'2A',5:'2B',6:'2Y',7:'GND',8:'3Y',9:'3A',10:'3B',11:'4Y',12:'4A',13:'4B',14:'VCC'});
D14('sn74hc32n','SN74HC32N · 4× OR','SN74HC32N','quad-or',{1:'1A',2:'1B',3:'1Y',4:'2A',5:'2B',6:'2Y',7:'GND',8:'3Y',9:'3A',10:'3B',11:'4Y',12:'4A',13:'4B',14:'VCC'});
D14('sn74hc86n','SN74HC86N · 4× XOR','SN74HC86N','quad-xor',{1:'1A',2:'1B',3:'1Y',4:'2A',5:'2B',6:'2Y',7:'GND',8:'3Y',9:'3A',10:'3B',11:'4Y',12:'4A',13:'4B',14:'VCC'});
D14('cd4077be','CD4077BE · 4× XNOR','CD4077BE','quad-xnor',{1:'1A',2:'1B',3:'1Y',4:'2Y',5:'2A',6:'2B',7:'VSS',8:'3A',9:'3B',10:'3Y',11:'4Y',12:'4A',13:'4B',14:'VDD'},{digitalFamily:'CD4000',supplyPins:{positive:'14',negative:'7'},operatingVoltage:[3,18]});
D14('sn74hc125n','SN74HC125N · 4× 3-State Buffer','SN74HC125N','quad-buffer',{1:'1OE',2:'1A',3:'1Y',4:'2OE',5:'2A',6:'2Y',7:'GND',8:'3Y',9:'3A',10:'3OE',11:'4Y',12:'4A',13:'4OE',14:'VCC'});
D14('sn74hc74n','SN74HC74N · Dual D Flip-Flop','SN74HC74N','dual-dff',{1:'1CLR',2:'1D',3:'1CLK',4:'1PRE',5:'1Q',6:'1/Q',7:'GND',8:'2/Q',9:'2Q',10:'2PRE',11:'2CLK',12:'2D',13:'2CLR',14:'VCC'},{sequential:true});
D16('cd4027be','CD4027BE · Dual JK Flip-Flop','CD4027BE','dual-jk',{1:'2Q',2:'2/Q',3:'2CLK',4:'2RESET',5:'2K',6:'2J',7:'2SET',8:'VSS',9:'1SET',10:'1J',11:'1K',12:'1RESET',13:'1CLK',14:'1/Q',15:'1Q',16:'VDD'},{digitalFamily:'CD4000',supplyPins:{positive:'16',negative:'8'},operatingVoltage:[3,18],sequential:true});
D14('sn74hc393n','SN74HC393N · Dual 4-bit Binary Counter','SN74HC393N','dual-counter',{1:'1CLK',2:'1CLR',3:'1QA',4:'1QB',5:'1QC',6:'1QD',7:'GND',8:'2QD',9:'2QC',10:'2QB',11:'2QA',12:'2CLR',13:'2CLK',14:'VCC'},{sequential:true});
D16('sn74hc595n','SN74HC595N · 8-bit Shift Register','SN74HC595N','shift595',{1:'QB',2:'QC',3:'QD',4:'QE',5:'QF',6:'QG',7:'QH',8:'GND',9:"QH'",10:'SRCLR',11:'SRCLK',12:'RCLK',13:'OE',14:'SER',15:'QA',16:'VCC'},{sequential:true});
D16('sn74hc151n','SN74HC151N · 8:1 Multiplexer','SN74HC151N','mux8',{1:'D3',2:'D2',3:'D1',4:'D0',5:'Y',6:'W',7:'G',8:'GND',9:'C',10:'B',11:'A',12:'D7',13:'D6',14:'D5',15:'D4',16:'VCC'});
D16('sn74hc138n','SN74HC138N · 3→8 Decoder/Demux','SN74HC138N','decoder138',{1:'A',2:'B',3:'C',4:'G2A',5:'G2B',6:'G1',7:'Y7',8:'GND',9:'Y6',10:'Y5',11:'Y4',12:'Y3',13:'Y2',14:'Y1',15:'Y0',16:'VCC'});
D16('sn74hc148n','SN74HC148N · 8→3 Priority Encoder','SN74HC148N','priority148',{1:'I4',2:'I5',3:'I6',4:'I7',5:'EI',6:'A2',7:'A1',8:'GND',9:'A0',10:'I0',11:'I1',12:'I2',13:'I3',14:'GS',15:'EO',16:'VCC'},{datasheetUrl:'https://www.ti.com/lit/ds/symlink/sn74hc148.pdf'});
D16('cd4511be','CD4511BE · BCD→7 Segment','CD4511BE','bcd4511',{1:'B',2:'C',3:'LT',4:'BI',5:'LE',6:'D',7:'A',8:'VSS',9:'e',10:'d',11:'c',12:'b',13:'a',14:'g',15:'f',16:'VDD'},{digitalFamily:'CD4000',supplyPins:{positive:'16',negative:'8'},operatingVoltage:[3,18]});
D16('cd74hc283e','CD74HC283E · 4-bit Full Adder','CD74HC283E','adder283',{1:'S2',2:'B2',3:'A2',4:'S1',5:'A1',6:'B1',7:'C0',8:'GND',9:'C4',10:'S4',11:'B4',12:'A4',13:'S3',14:'A3',15:'B3',16:'VCC'});
D16('cd74hc85e','CD74HC85E · 4-bit Comparator','CD74HC85E','comparator85',{1:'B3',2:'A<B IN',3:'A=B IN',4:'A>B IN',5:'A>B OUT',6:'A=B OUT',7:'A<B OUT',8:'GND',9:'B0',10:'A0',11:'B1',12:'A1',13:'A2',14:'B2',15:'A3',16:'VCC'});
dip('adc0804lcn','ADC0804LCN · 8-bit ADC','ADC0804LCN',20,{1:'CS',2:'RD',3:'WR',4:'CLK IN',5:'INTR',6:'VIN+',7:'VIN-',8:'AGND',9:'VREF/2',10:'DGND',11:'DB7',12:'DB6',13:'DB5',14:'DB4',15:'DB3',16:'DB2',17:'DB1',18:'DB0',19:'CLK R',20:'VCC'},{digitalIc:'adc0804',digitalFamily:'NMOS',supplyPins:{positive:'20',negative:'10'},operatingVoltage:[4.5,6.3],conversionTimeUs:100});
D16('dac0808lcn','DAC0808LCN · 8-bit Current-output DAC','DAC0808LCN','dac0808',{1:'NC',2:'GND',3:'VEE',4:'IOUT',5:'A1',6:'A2',7:'A3',8:'A4',9:'A5',10:'A6',11:'A7',12:'A8',13:'VCC',14:'VREF+',15:'VREF-',16:'COMP'},{digitalFamily:'bipolar',supplyPins:{positive:'13',negative:'2'},operatingVoltage:[4.5,18],referenceResistance:5000,settlingTimeNs:150});
dip('lm358p-dip8','LM358P · Dual Op-Amp · PDIP-8','LM358P',8,{1:'1OUT',2:'1IN-',3:'1IN+',4:'V-',5:'2IN+',6:'2IN-',7:'2OUT',8:'V+'},{kind:'dual-opamp',digitalIc:null,digitalFamily:null,supplyPins:{positive:'8',negative:'4'},operatingVoltage:[3,30],opampChannels:[{out:'1',minus:'2',plus:'3'},{out:'7',minus:'6',plus:'5'}],openLoopGain:100000,outputResistance:20});
function three(id,name,model,brand,kind,labels,extra={}){const w=150,h=190,keys=Object.keys(labels);return add({id,name,model,brand,category:'Yarı İletkenler',catalogGroup:'electronics-semiconductors',kind,liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'Q',w,h,pins:keys.map((id,i)=>P(id,(i+1)+' · '+labels[id],38+i*37,h,'bottom',{physicalPin:i+1})),realPackage:{type:extra.package||'TO-220',pins:3,marking:model,topView:true,orthographic:true,transparentBackground:true},...extra})}
three('irf540n-mosfet','IRF540N N-MOSFET','IRF540N','Infineon','mosfet-n',{G:'Gate',D:'Drain',S:'Source'},{package:'TO-220AB',gateThreshold:[2,4],rdsOn:0.044,maxVoltage:100,maxCurrent:33});
three('fga25n120antd-igbt','FGA25N120ANTD IGBT','FGA25N120ANTD','onsemi','igbt-n',{G:'Gate',C:'Collector',E:'Emitter'},{package:'TO-3P-3',gateThreshold:[4,7],vceSat:2,maxVoltage:1200,maxCurrent:25});
three('tyn612rg-scr','TYN612RG SCR','TYN612RG','STMicroelectronics','scr',{K:'Cathode',A:'Anode',G:'Gate'},{package:'TO-220AB',gateTriggerVoltage:0.7,gateTriggerCurrent:0.015,holdingCurrent:0.03,maxVoltage:600,maxCurrent:12,manufacturerPinoutSource:'https://www.st.com/resource/en/datasheet/tyn612.pdf',manufacturerPinOrder:'front-view K-A-G, tab A',manufacturerGeometryAccepted:false});
three('bta16-600b-triac','BTA16-600B Triac','BTA16-600B','STMicroelectronics','triac',{MT1:'MT1',MT2:'MT2',G:'Gate'},{package:'TO-220AB Insulated',gateTriggerVoltage:0.7,maxVoltage:600,maxCurrent:16,manufacturerPinoutSource:'https://www.st.com/resource/en/datasheet/bta16.pdf',manufacturerPinOrder:'front-view MT1-MT2-G',manufacturerGeometryAccepted:false});
add({id:'virtual-pwm-generator-v1',name:'PWM Sinyal Üreteci · Sanal',model:'Düşük gerilimli işlevsel PWM kaynağı',brand:'DTS Virtual Instruments',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',kind:'pwm-generator',liveMaterial:true,materialSymbol:false,arduinoShared:true,hideMaterialPinLabels:true,preservePinGeometry:true,refPrefix:'PWM',w:184,h:142,pins:[P('V+','V+ · Besleme',0,30,'left'),P('GND','GND · Referans',0,113,'left'),P('OUT','OUT · PWM',184,71,'right')],virtualInstrument:true,realPackage:null,manufacturerGeometryAccepted:false,defaultFrequencyHz:1000,defaultDutyPercent:50,searchTerms:'PWM jeneratör sinyal üreteci duty frekans MOSFET gate sanal',description:'Üretici fiziksel cihazı değil; besleme ve ortak referans gerektiren hesaplanan PWM sinyal kaynağı.'});
// Isolated, software-only AC SCR teaching instruments. No accessible mains terminals.
add({id:'virtual-isolated-ac-12v',name:'Yalıtılmış 12 V AC Kaynak · Sanal',model:'12 V RMS / 50 Hz isolated teaching sine',brand:'DTS Virtual Instruments',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',kind:'ac-virtual-source',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'AC',w:180,h:136,pins:[P('AC','AC · 12 V RMS',180,35,'right'),P('RET','RET · Yalıtılmış dönüş',180,105,'right')],realPackage:null,virtualInstrument:true,manufacturerGeometryAccepted:false,defaultRmsVoltage:12,defaultFrequencyHz:50,searchTerms:'sanal 12V AC yalıtılmış sinüs SCR tristör öğretici',description:'Şebekeye bağlanamayan yalnız yazılımsal düşük gerilimli 50 Hz sinüzoidal AC kaynak.'});
add({id:'virtual-ac-scr-trigger-v1',name:'SCR Faz Tetikleyici · Sanal',model:'AC referanslı SCR gate darbesi',brand:'DTS Virtual Instruments',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',kind:'ac-scr-trigger',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'TRG',w:180,h:142,pins:[P('AC','AC · Sıfır geçiş referansı',0,30,'left'),P('RET','RET · Ortak referans',0,112,'left'),P('OUT','OUT · Gate darbesi',180,70,'right')],realPackage:null,virtualInstrument:true,manufacturerGeometryAccepted:false,defaultTriggerAngleDeg:90,defaultPulseWidthDeg:25,searchTerms:'SCR gate tetikleyici faz açısı sıfır geçiş pulse trigger sanal',description:'Düşük gerilimli AC kaynağın fazını izleyip ayarlanabilir açıdan gate darbesi üreten sanal işlevsel modül.'});
// SC17 isolated AC TRIAC driver: bipolar gate pulses at each half-cycle.
add({id:'virtual-ac-triac-trigger-v1',name:'Triyak Faz Tetikleyici · Sanal',model:'Çift yarım periyot AC tetikleme',brand:'DTS Virtual Instruments',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',kind:'ac-triac-trigger',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'TRG',w:180,h:142,pins:[P('AC','AC · Yalıtılmış referans',0,30,'left'),P('RET','RET · Kaynak referansı',0,112,'left'),P('OUT','OUT · Bipolar gate',180,70,'right')],realPackage:null,virtualInstrument:true,manufacturerGeometryAccepted:false,defaultTriggerAngleDeg:90,defaultPulseWidthDeg:25,searchTerms:'triyak AC simetrik iki yarım periyot gate tetikleyici dimmer sanal',description:'Yalnız sanal düşük gerilimli kaynağın her AC yarım periyodunda simetrik gate darbesi. Şebeke donanımı değildir.'});
// SC19 software-only low-voltage optically coupled TRIAC teaching components.
// MOC3021 physical DIP-6 numbering is for identification; isolation/trigger curves are NOT calibrated.
add({id:'moc3021-opto-triac',name:'MOC3021 Opto-Triyak · DIP-6',model:'MOC3021',brand:'onsemi',category:'Yarı İletkenler',catalogGroup:'electronics-ics',kind:'opto-triac',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'U',w:190,h:166,pins:[P('1','1 · LED A',0,35,'left',{physicalPin:1}),P('2','2 · LED K',0,125,'left',{physicalPin:2}),P('4','4 · TRIAC T1',190,125,'right',{physicalPin:4}),P('6','6 · TRIAC T2',190,35,'right',{physicalPin:6})],realPackage:{type:'PDIP-6',pins:6,marking:'MOC3021',topView:true,orthographic:true,transparentBackground:true},manufacturerGeometryAccepted:false,virtualOpticalCoupling:true,searchTerms:'MOC3021 opto triac LED 1 2 output 4 6 optical isolation',description:'MOC3021 pin adları üretici ürünüyle eşleşir; optik tetikleme sanaldır, izolasyon dayanımı ve gate akımları kalibre edilmemiştir.'});
add({id:'virtual-opto-flasher-timer-v1',name:'Opto Triyak Flaşör Zamanlayıcı · Sanal',model:'Sanal düşük gerilimli darbe üreteci',brand:'DTS Virtual Instruments',category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',kind:'opto-flasher-timer',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'T',w:184,h:142,pins:[P('V+','V+ · 5 V DC',0,30,'left'),P('GND','GND · DC dönüş',0,113,'left'),P('OUT','OUT · LED flaş',184,71,'right')],realPackage:null,virtualInstrument:true,manufacturerGeometryAccepted:false,defaultFrequencyHz:2,defaultDutyPercent:50,searchTerms:'sanal zamanlayıcı LED optotriyak flaşör frekans duty',description:'Beslemeli 5 V sanal flaşör; gerçek entegre veya üretici sürücü devresi değildir.'});
function axial(id,name,model,kind,pkg,extra={}){return add({id,name,model,brand:extra.brand||'Vishay',category:'Yarı İletkenler',catalogGroup:'electronics-semiconductors',kind,liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'D',w:pkg==='DO-41'?170:150,h:pkg==='DO-41'?78:70,pins:[P('A','1 · A',0,pkg==='DO-41'?39:35,'left',{physicalPin:1}),P('K','2 · K',pkg==='DO-41'?170:150,pkg==='DO-41'?39:35,'right',{physicalPin:2})],realPackage:{type:pkg,pins:2,marking:model,topView:true,orthographic:true,transparentBackground:true},...extra})}
add({id:'db3-diac',name:'DB3 DIAC',model:'DB3 · 32 V',brand:'STMicroelectronics',category:'Yarı İletkenler',catalogGroup:'electronics-semiconductors',kind:'diac',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'D',w:150,h:70,pins:[P('A1','1 · A1',0,35,'left',{physicalPin:1}),P('A2','2 · A2',150,35,'right',{physicalPin:2})],realPackage:{type:'DO-35',pins:2,marking:'DB3',topView:true,orthographic:true,transparentBackground:true},breakoverVoltage:32,breakoverRange:[28,36]});
axial('1n4148-do35','1N4148 Hızlı Sinyal Diyodu','1N4148','diode','DO-35',{forwardDrop:0.7,maxVoltage:100,maxCurrent:0.3});
axial('1n4007-do41','1N4007 Doğrultucu Diyot','1N4007','diode','DO-41',{forwardDrop:0.9,maxVoltage:1000,maxCurrent:1});
add({id:'j113-jfet',name:'J113 N-Kanal JFET',model:'J113 · TO-92',brand:'onsemi',category:'Yarı İletkenler',catalogGroup:'electronics-semiconductors',kind:'jfet-n',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'Q',w:135,h:155,pins:[P('D','1 · D',35,155,'bottom',{physicalPin:1}),P('S','2 · S',67.5,155,'bottom',{physicalPin:2}),P('G','3 · G',100,155,'bottom',{physicalPin:3})],realPackage:{type:'TO-92',pins:3,marking:'J113',topView:true,orthographic:true,transparentBackground:true},gateCutoffVoltage:-3,gateCutoffRange:[-0.5,-6],idssTypicalA:0.02,maxVoltage:35});
add({id:'hc49-4mhz-crystal',name:'4.000 MHz Kuvars Kristal',model:'HC-49/U · 4.000 MHz',brand:'Generic HC-49',category:'Yarı İletkenler',catalogGroup:'electronics-ics',kind:'crystal',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'Y',w:150,h:88,pins:[P('1','1',0,44,'left',{physicalPin:1}),P('2','2',150,44,'right',{physicalPin:2})],realPackage:{type:'HC-49',pins:2,marking:'4.000 MHz',topView:true,orthographic:true,transparentBackground:true},crystalModel:{frequencyHz:4000000,seriesResistance:40,motionalCapacitance:0.02e-12,motionalInductance:0.079,shuntCapacitance:3e-12}});
add({id:'electret-9767-mic',name:'9.7 mm Elektret Mikrofon Kapsülü',model:'Electret condenser · 9.7 mm',brand:'Generic Electret',category:'Sensörler',catalogGroup:'electronics-semiconductors',kind:'electret-mic',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'MIC',w:126,h:110,pins:[P('+','+ OUT',45,110,'bottom',{physicalPin:1}),P('-','− GND',81,110,'bottom',{physicalPin:2})],realPackage:{type:'ELECTRET-9.7',pins:2,marking:'MIC',topView:true,orthographic:true,transparentBackground:true},sensitivityDbvPa:-44,defaultSoundDb:60,biasVoltage:[2,10]});
add({id:'speaker-8ohm-1w',name:'8 Ω / 1 W Mini Hoparlör',model:'40 mm · 8 Ω · 1 W',brand:'Generic Speaker',category:'Ses',catalogGroup:'electronics-semiconductors',kind:'speaker',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'SPK',w:150,h:130,pins:[P('+','+',48,130,'bottom',{physicalPin:1}),P('-','−',102,130,'bottom',{physicalPin:2})],realPackage:{type:'SPEAKER-40',pins:2,marking:'8Ω 1W',topView:true,orthographic:true,transparentBackground:true},impedanceOhm:8,ratedPowerW:1});
add({id:'bpw34-photodiode',name:'BPW34 PIN Foto Diyot',model:'BPW34 · PIN photodiode',brand:'Vishay',category:'Sensörler',catalogGroup:'electronics-semiconductors',kind:'photodiode',liveMaterial:true,materialSymbol:false,arduinoShared:true,refPrefix:'PD',w:120,h:120,pins:[P('A','1 · A',40,120,'bottom',{physicalPin:1}),P('K','2 · K',80,120,'bottom',{physicalPin:2})],realPackage:{type:'BPW34',pins:2,marking:'BPW34',topView:true,orthographic:true,transparentBackground:true},darkCurrentA:2e-9,responsivityAperW:0.62,defaultIlluminationLux:100});

// ST TDA2030, Pentawatt H, top-view pins and metal tab on V- (pin 3).
// Manufacturer geometry is an uncalibrated pin-outline proxy, NOT verified CAD.
add({id:'tda2030-pentawatt5',name:'TDA2030 · 14 W tipik güç amplifikatörü · Pentawatt H',
 model:'TDA2030H',brand:'STMicroelectronics',category:'Ses Güç Katları',
 catalogGroup:'electronics-ics',kind:'audio-power-amplifier',liveMaterial:true,
 materialSymbol:false,arduinoShared:true,refPrefix:'U',w:178,h:192,
 pins:[P('1','1 · IN+',178,154,'right',{physicalPin:1}),
       P('2','2 · IN−',178,124,'right',{physicalPin:2}),
       P('3','3 · −Vs / TAB',178,94,'right',{physicalPin:3}),
       P('4','4 · OUT',178,64,'right',{physicalPin:4}),
       P('5','5 · +Vs',178,34,'right',{physicalPin:5})],
 realPackage:{type:'PENTAWATT-H',pins:5,marking:'TDA2030',topView:true,
   orthographic:true,tabConnectedToPin:'3'},
 manufacturerGeometryAccepted:false,packageOutlineProxy:true,
 datasheetUrl:'https://www.st.com/resource/en/datasheet/tda2030.pdf',
 datasheetCondition:'28 V single supply, 4 ohm load, 12 W guaranteed / 14 W typical at 0.5% distortion, 25 C',
 maxSupplySpanV:36,minSupplySpanV:12,peakOutputCurrentA:3.5,
 typical4OhmPowerW:14,guaranteed4OhmPowerW:12,
 junctionCaseThermalResistanceCPerW:3,thermalShutdownC:145,
 idleSupplyCurrentA:0.04,outputResistance:0.15,openLoopGain:31622,
 description:'Obsolete ST sınıf-AB güç entegresi. Tek beslemede giriş/çıkış DC kuplajı, gerçek dirençli geri besleme, 4 Ω yük ve soğutucu gerekir. Watt yalnız bağlı yükteki hesaplanan RMS değeridir; fiziksel THD/ısıl doğrulama değildir.'});
// Equivalent passive 4 ohm / 25 W test load, NOT a manufactured speaker
// with invented dimensions or acoustic/temperature performance.
add({id:'virtual-audio-load-4ohm-25w',name:'4 Ω / 25 W ses test yükü · sanal direnç',
 model:'4 Ω passive load / 25 W nominal teaching rating',brand:'DTS Virtual Instruments',
 category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',
 kind:'speaker',liveMaterial:true,materialSymbol:false,arduinoShared:true,
 virtualInstrument:true,manufacturerGeometryAccepted:false,realPackage:null,
 refPrefix:'RL',w:164,h:116,
 pins:[P('+','+ · Yük giriş',36,116,'bottom'),P('-','− · Yük dönüş',128,116,'bottom')],
 impedanceOhm:4,ratedPowerW:25,resistiveEquivalent:true,
 description:'Sanal 4 Ω saf dirençli 25 W anma değerli test yükü. Gerçek hoparlör empedansı, akustik gücü, fiziksel ısınma veya ürün geometrisi değildir.'});
// ST TDA7293 manufacturer Multiwatt15V pins (top view), TAB to pin 8.
// Catalog reference only. Native dual-rail/BOOTSTRAP/MUTE/STBY/thermal
// simulation is NOT implemented; 100 W @ 10% THD is NOT a blanket rating.
add({id:'tda7293-multiwatt15v',name:'TDA7293 · 100 W (THD %10) · Multiwatt15V',
 model:'TDA7293V',brand:'STMicroelectronics',category:'Ses Güç Katları',
 catalogGroup:'electronics-ics',kind:'audio-power-amplifier',liveMaterial:true,
 materialSymbol:false,arduinoShared:true,refPrefix:'U',w:194,h:444,
 pins:[
  P('1','1 · STBY-GND',194,28,'right',{physicalPin:1}),
  P('2','2 · IN−',194,54,'right',{physicalPin:2}),
  P('3','3 · IN+',194,80,'right',{physicalPin:3}),
  P('4','4 · SIGNAL GND',194,106,'right',{physicalPin:4}),
  P('5','5 · CLIP DET',194,132,'right',{physicalPin:5}),
  P('6','6 · BOOTSTRAP',194,158,'right',{physicalPin:6}),
  P('7','7 · +Vs SIGNAL',194,184,'right',{physicalPin:7}),
  P('8','8 · −Vs SIGNAL / TAB',194,210,'right',{physicalPin:8}),
  P('9','9 · STANDBY',194,236,'right',{physicalPin:9}),
  P('10','10 · MUTE',194,262,'right',{physicalPin:10}),
  P('11','11 · BUFFER DRIVER',194,288,'right',{physicalPin:11}),
  P('12','12 · BOOT LOADER',194,314,'right',{physicalPin:12}),
  P('13','13 · +Vs POWER',194,340,'right',{physicalPin:13}),
  P('14','14 · OUT',194,366,'right',{physicalPin:14}),
  P('15','15 · −Vs POWER',194,392,'right',{physicalPin:15})],
 realPackage:{type:'MULTIWATT15V',pins:15,marking:'TDA7293',
   topView:true,orthographic:true,tabConnectedToPin:'8'},
 manufacturerGeometryAccepted:false,packageOutlineProxy:true,
 datasheetUrl:'https://www.st.com/resource/en/datasheet/tda7293.pdf',
 minimumSupplyPerRailV:12,maxSupplyPerRailV:50,
 typical8Ohm100WCondition:'±40 V, 8 Ω, THD 10%',
 continuous4Ohm80WCondition:'±29 V, 4 Ω, THD 1%',
 standbyPin:'9',mutePin:'10',bootstrapPin:'6',clipPin:'5',
 junctionCaseThermalResistanceMaxCPerW:1.5,
 nativePowerSupported:false,nativeLinearRmsTutorialSupported:true,
 bootstrapInternalModeled:false,thdModeled:false,thermalModeled:false,
 manufacturerOutputWVerifiedInApplication:false,
 searchTerms:'TDA7293 TDA7293V Multiwatt15 ST 100W DMOS ses güç entegresi',
 description:'Üreticinin 15 pinli paket kimliği ve 100 W / %10 distorsiyon test koşulu tanımlıdır. Yalnız SC082 sanal besleme, bağlı RC MUTE/STBY ve ideal 8 Ω için sınırlı lineer sinüs RMS hesaplanır. İç bootstrap sürücüsü, THD, termal/SOA ve üretici 100 W kabulü yoktur.'});
// Strictly virtual isolated bipolar rails for SC082 nodal computations:
// not a mains circuit, output connector, physical device, or safety approval.
add({id:'virtual-bipolar-audio-rail',name:'Sanal çift kutuplu sayısal besleme (+/0/−)',
  model:'VIRTUAL-NUMERIC-NO-HARDWARE',brand:'DTS Virtual',
  category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',
  kind:'virtual-bipolar-study-source',refPrefix:'VS',w:168,h:146,
  pins:[P('VP','+V sayısal',45,0,'top'),P('G','0 sayısal',84,146,'bottom'),
        P('VN','−V sayısal',126,146,'bottom')],
  arduinoShared:true,liveMaterial:false,materialSymbol:false,
  railMagnitudeV:40,softwareOnly:true,simulationScope:'SC082',
  physicalHardwareSupported:false,manufacturerGeometryAccepted:false,
  description:'Yalnız SC082 program içindeki ideal düğüm modelidir. Gerçek elektrik kaynağı, kablolama veya fiziksel 80 V çıkış değildir.'});
add({id:'virtual-audio-load-8ohm-150w',name:'8 Ω yazılımsal direnç yükü',
  model:'8-OHM-NUMERIC',brand:'DTS Virtual',
  category:'Elektronik Ölçüm ve Sinyal',catalogGroup:'electronics-ics',
  kind:'speaker',refPrefix:'RL',w:150,h:130,
  pins:[P('+','+ direnç',42,130,'bottom'),P('-','− direnç',112,130,'bottom')],
  impedanceOhm:8,ratedPowerW:150,resistiveEquivalent:true,
  arduinoShared:true,liveMaterial:false,materialSymbol:false,
  softwareOnly:true,physicalHardwareSupported:false,manufacturerGeometryAccepted:false,
  description:'Yalnız ideal 8Ω direnç denklemidir; gerçek hoparlör, ısıl kapasite veya watt garantisi değildir.'});
root.DTSElectronicsICsV11920={ids:lib.filter(x=>x.realPackage&&x.arduinoShared).map(x=>x.id)};
})(typeof window==='undefined'?globalThis:window);
