(function(root){
  'use strict';
  const valid=n=>Number.isSafeInteger(n)&&n>0&&n<1000000000;
  // Numbers belong to individual conductors. Electrical net IDs stay unchanged.
  function ensure(list,owner){
    if(!Array.isArray(list)||!owner||!list.length)return;
    let next=valid(owner.wireNumberSequence)?owner.wireNumberSequence:1;
    for(const w of list)if(valid(w.wireNumber))next=Math.max(next,w.wireNumber+1);
    const used=new Set();
    for(const w of list){
      if(valid(w.wireNumber)&&!used.has(w.wireNumber)){used.add(w.wireNumber);continue}
      while(used.has(next))next++;
      w.wireNumber=next++;used.add(w.wireNumber);
    }
    owner.wireNumberSequence=next;
  }
  function label(w,index=0){return 'W'+String(valid(w?.wireNumber)?w.wireNumber:index+1).padStart(3,'0')}
  function nearest(points,q,first=0,last=points.length-2){
    let hit=null;
    for(let i=first;i<=last;i++){
      const a=points[i],b=points[i+1];if(!a||!b)continue;
      const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;if(!len)continue;
      const t=Math.max(0,Math.min(1,((q.x-a.x)*dx+(q.y-a.y)*dy)/len));
      const point={x:a.x+t*dx,y:a.y+t*dy},distance=Math.hypot(q.x-point.x,q.y-point.y);
      if(!hit||distance<hit.distance)hit={segment:i,point,distance,vertical:Math.abs(dx)<1,horizontal:Math.abs(dy)<1};
    }
    return hit;
  }
  function shift(points,index,target){
    const a=points[index],b=points[index+1];if(!a||!b||!target)return null;
    const vertical=Math.abs(a.x-b.x)<1,horizontal=Math.abs(a.y-b.y)<1;
    if(vertical===horizontal)return null;
    const move=p=>vertical?{x:target.x,y:p.y}:{x:p.x,y:target.y};
    const out=points.map(p=>({...p})),aa=move(a),bb=move(b);
    // Move the adjoining corners along their perpendicular segments. Preserve
    // terminal leads and junction endpoints when a segment meets an anchor.
    const prev=points[index-1],next=points[index+2];
    const adjustA=!!prev&&(vertical?Math.abs(prev.y-a.y)<1:Math.abs(prev.x-a.x)<1);
    const adjustB=!!next&&(vertical?Math.abs(next.y-b.y)<1:Math.abs(next.x-b.x)<1);
    out.splice(index,2,...(adjustA?[aa]:[a,aa]),...(adjustB?[bb]:[bb,b]));
    return out.filter((p,i)=>!i||Math.abs(p.x-out[i-1].x)>1e-6||Math.abs(p.y-out[i-1].y)>1e-6);
  }
  function intersects(a,b,box){
    const l=box.left??box.l,r=box.right??box.r,t=box.top??box.t,d=box.bottom??box.b;
    if(Math.abs(a.x-b.x)<1e-6)return a.x>l&&a.x<r&&Math.max(a.y,b.y)>t&&Math.min(a.y,b.y)<d;
    if(Math.abs(a.y-b.y)<1e-6)return a.y>t&&a.y<d&&Math.max(a.x,b.x)>l&&Math.min(a.x,b.x)<r;
    return true;
  }
  const api={ensure,label,nearest,shift,intersects};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSWireLayout=api;
})(typeof window==='undefined'?globalThis:window);
