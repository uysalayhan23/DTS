(function(root){'use strict';
const terminals=['PS+','PS−','TX+','TX−','AI+','AI−','DMM V','DMM mA','DMM COM','CAL+','CAL−'];
const key=(a,b)=>[a,b].sort().join('|'), eq=(a,b)=>key(...a)===key(...b), has=(w,a,b)=>w.some(p=>eq(p,[a,b]));
const base={tx:[['PS+','TX+'],['TX−','AI+'],['AI−','PS−']],source:[['CAL+','AI+'],['AI−','CAL−']],simulate:[['PS+','CAL+'],['CAL−','AI+'],['AI−','PS−']]};
const faults=['none','open','short','reverse','offset','frozen'];
function ready(mode='tx',meter='V'){if(!base[mode]||!['V','mA'].includes(meter))throw Error('mode');let w=base[mode].map(p=>p.slice());if(meter==='V')w.push(['AI+','DMM V'],['AI−','DMM COM']);else{const ret=w.pop();w.push([ret[0],'DMM mA'],['DMM COM',ret[1]])}return w;}
const defaults=()=>({mode:'tx',meter:'V',supply:24,load:250,cable:20,burden:10,minTX:10,level:50,pressure:4.903325,offset:10,frozen:30,cal:12,fault:'none',pumpHz:25,flow:10});
function evaluate(c,w){if(!base[c.mode]||!['V','mA'].includes(c.meter)||!faults.includes(c.fault)||!['supply','load','cable','burden','minTX','level','pressure','offset','frozen','cal','pumpHz','flow'].every(k=>Number.isFinite(c[k]))||c.supply<0||c.load<=0||c.cable<0||c.burden<0||c.minTX<0||c.level<0||c.level>100||c.frozen<0||c.frozen>100||c.cal<4||c.cal>20||c.pressure<0||c.pumpHz<0||c.pumpHz>50||c.flow<0)throw Error('Geçersiz parametre');
if(!Array.isArray(w)||w.some(p=>!Array.isArray(p)||p.length!==2||!terminals.includes(p[0])||!terminals.includes(p[1])||p[0]===p[1])||new Set(w.map(p=>key(...p))).size!==w.length)throw Error('Geçersiz kablo');
const dmm=p=>p.startsWith('DMM '), leads=w.filter(p=>p.some(dmm)), circuit=w.filter(p=>!p.some(dmm));const attached=jack=>leads.filter(p=>p.includes(jack)).map(p=>p.find(x=>x!==jack));const v=attached('DMM V'),m=attached('DMM mA'),com=attached('DMM COM');
const ret=base[c.mode].at(-1), normal=base[c.mode].slice(0,-1), matching=(actual,expected)=>actual.length===expected.length&&expected.every(p=>has(actual,...p));
let series=0,status='OK',voltage=null,reading=null,raw=null,actual=null,requested=null,margin=null,diagnostics=[];
if(has(w,'PS+','PS−')||has(w,'CAL+','CAL−')||(c.mode==='tx'&&c.fault==='short'))status='SHORT';
else if(leads.some(p=>p.every(dmm))||[v,m,com].some(x=>x.length>1)|| (c.meter==='V'&&m.length)||(c.meter==='mA'&&v.length))status='WRONG_JACK';
else if(c.meter==='mA'&&(m.length||com.length)){
 if(m.length===1&&com.length===1&&matching(circuit,normal)&&m[0]===ret[0]&&com[0]===ret[1])series=1;
 else if(m.length===1&&com.length===1&&matching(circuit,normal)&&m[0]===ret[1]&&com[0]===ret[0])series=-1;
 else status=matching(circuit,base[c.mode])?'PARALLEL_AMMETER':'OPEN_OR_WRONG';
}else if(!matching(circuit,base[c.mode]))status='OPEN_OR_WRONG';
if(c.mode==='tx'&&status==='OK'&&['open','reverse'].includes(c.fault))status=c.fault==='open'?'OPEN':'REVERSE';
if(status==='OK'){
 const level=c.fault==='frozen'?c.frozen:c.fault==='offset'?c.level+c.offset:c.level;
 requested=c.mode==='tx'?Math.max(0,Math.min(24,4+16*level/100)):c.cal;
 const supply=c.mode==='source'?24:c.supply,headroom=c.mode==='source'?0:c.minTX;
 margin=supply-headroom-requested*(c.load+c.cable+(series?c.burden:0))/1000;
 if(margin<0)status='COMPLIANCE';else{actual=requested;if(actual>=4&&actual<=20)raw=Math.round((actual-4)*1728);else status='RANGE';}
 if(actual!==null){const retV=series?actual*c.burden/1000:0;const potential={'PS+':c.supply,'PS−':0,'AI+':retV+actual*c.load/1000,'AI−':retV};if(c.mode==='source'){potential['CAL−']=0;potential['CAL+']=potential['AI+']+actual*c.cable/1000;delete potential['PS+'];delete potential['PS−'];}else if(c.mode==='tx'){potential['TX+']=c.supply-actual*c.cable/1000;potential['TX−']=potential['AI+'];}else{potential['CAL+']=c.supply-actual*c.cable/1000;potential['CAL−']=potential['AI+'];}if(c.meter==='V'&&v.length===1&&com.length===1&&Object.hasOwn(potential,v[0])&&Object.hasOwn(potential,com[0]))voltage=potential[v[0]]-potential[com[0]];if(series)reading=series*actual;}
}
if(['OPEN','OPEN_OR_WRONG'].includes(status)&&c.mode==='tx')diagnostics.push('Hat sürekliliğini kontrol et; tek başına kopukluk nedeni kesin değildir.');
if(status==='PARALLEL_AMMETER')diagnostics.push('mA girişini paralel bağlama; devreyi enerjisiz bırakıp seri bağla.');
if(status==='COMPLIANCE')diagnostics.push('Gerilim bütçesi yetersiz; akım ve ham değer garanti edilmez.');
if(raw!==null&&c.mode==='tx'&&Math.abs(raw/27648*100-c.pressure/.0980665)>5)diagnostics.push('LT/PT uyuşmazlığı: kalibrasyon, donmuş sinyal veya proses varsayımını incele.');
if(Math.abs(c.flow-c.pumpHz/50*20)>2)diagnostics.push('FT/komut uyuşmazlığı: pompa, vana veya ölçüm hatası olasılığı; kesin tanı değil.');
return {status,requested,actual,raw,voltage,reading,margin,series,diagnostics};}
function record(log,t,action,e){return [...log,{t,action,status:e.status,raw:e.raw,V:e.voltage,mA:e.reading,diagnostics:e.diagnostics.join('; ')}].slice(-120)}
const api={terminals,base,ready,defaults,evaluate,record,key,faults};if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN10=api;
})(globalThis);
