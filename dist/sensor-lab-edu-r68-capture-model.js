/* R68-R6: educational pulse conditioning, latch and event-count model. */
(function(root){const api=(function makeModel(){
'use strict';
const defaults=Object.freeze({duration:3,gap:9,count:6,filter:1,hold:15,period:10,jitter:2,phase:0});
function evaluate(input={}){
 const p={...defaults,...input}, {duration:D,gap:G,count:N,filter:F,hold:H,period:T,jitter:J,phase:P}=p;
 const bounds={duration:[1,30],gap:[1,30],count:[1,12],filter:[0,30],hold:[1,60],period:[2,30],jitter:[0,14],phase:[0,29]};
 for(const [k,[lo,hi]] of Object.entries(bounds))if(!Number.isInteger(p[k])||p[k]<lo||p[k]>hi)throw RangeError(k);
 if(2*J>=T||P>=T)throw RangeError('sampling');
 const raw=Array.from({length:N},(_,i)=>({id:i+1,start:20+i*(D+G),end:20+i*(D+G)+D}));
 const qualified=raw.filter(e=>D>F).map(e=>({id:e.id,start:e.start+F,end:e.end}));
 // Retriggerable one-shot: every qualified rising edge extends the current deadline.
 const stretch=[];
 for(const e of qualified){
  const end=Math.max(e.end,e.start+H),prev=stretch.at(-1);
  if(prev&&e.start<=prev.end){prev.end=Math.max(prev.end,end);prev.ids.push(e.id);}
  else stretch.push({start:e.start,end,ids:[e.id]});
 }
 const horizon=raw.at(-1).end+H+2*T+2*J;
 const samples=[];let qi=0,pending=[],lastRaw=false,lastStretch=false,rawRises=0,stretchRises=0,latchReads=0,coalesced=0,counter=0;
 for(let k=-1;P+k*T-J<=horizon;k++){
  const time=P+k*T+(k%2===0?J:-J);if(time<0||time>horizon)continue;
  while(qi<qualified.length&&qualified[qi].start<=time){pending.push(qualified[qi++].id);counter++;}
  const r=qualified.some(e=>e.start<=time&&time<e.end),s=stretch.some(e=>e.start<=time&&time<e.end),l=pending.length>0;
  if(r&&!lastRaw)rawRises++;if(s&&!lastStretch)stretchRises++;
  if(l){latchReads++;coalesced+=pending.length-1;}
  samples.push({time,raw:r,stretch:s,latch:l,pendingIds:pending.slice(),counter,rawRises,stretchRises,latchReads,coalesced});
  // Atomic read/clear; qualified edge at sample time is read before clearing.
  pending=[];lastRaw=r;lastStretch=s;
 }
 return {params:p,raw,qualified,stretch,samples,horizon,summary:{physical:N,qualified:qualified.length,rawRises,stretchRises,latchReads,coalesced,counter}};
}
return Object.freeze({defaults,evaluate});
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.SEN68Capture=api;})(globalThis);
