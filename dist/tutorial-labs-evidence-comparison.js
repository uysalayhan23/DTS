/* LAB VISUAL11: compare measured evidence against its own healthy model reference.
   Numerical agreement is not a real-device tolerance or a diagnosis. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.DTSLabEvidenceComparison=api;
})(typeof window==='object'?window:globalThis,function(){
  'use strict';
  const finite=Number.isFinite;
  function compare(reference,observed,kind='linear'){
    if(!['linear','angle','fraction','category'].includes(kind))throw Error('Bilinmeyen karşılaştırma türü');
    if(observed===null||observed===undefined)return {state:'missing'};
    if(reference===null||reference===undefined)return {state:'no-reference'};
    if(kind==='category'){
      if(typeof reference!==typeof observed||!['boolean','string'].includes(typeof reference))return {state:'invalid'};
      return {state:reference===observed?'same':'different',kind};
    }
    if(!finite(reference)||!finite(observed))return {state:'invalid'};
    if(kind==='angle'&&(Math.abs(reference)>360||Math.abs(observed)>360))return {state:'invalid'};
    if(kind==='fraction'&&(reference<0||observed<0))return {state:'invalid'};
    let delta=observed-reference;
    if(!finite(delta))return {state:'invalid'};
    if(kind==='angle'){
      const wrapped=((delta+180)%360+360)%360-180;
      delta=wrapped===-180?180:wrapped;
    }else if(kind==='fraction')delta*=100;
    if(!finite(delta))return {state:'invalid'};
    // Numerical equality only, not equipment tolerance. No relative percent for phase or THD.
    const tolerance=kind==='angle'?1e-9:1e-9*Math.max(1,Math.abs(reference),Math.abs(observed))*(kind==='fraction'?100:1);
    if(Math.abs(delta)<=tolerance)return {state:'same',kind,delta:0,relative:null};
    const relative=kind==='linear'&&reference!==0?100*(delta/Math.abs(reference)):null;
    return {state:'different',kind,delta,relative:finite(relative)?relative:null};
  }
  function describe(result,unit){
    if(result.state==='missing')return 'Kanıt henüz yok.';
    if(result.state==='no-reference')return 'Referans yok; fark hesaplanamaz.';
    if(result.state==='invalid')return 'Geçersiz değer; fark hesaplanamaz.';
    if(result.state==='same')return 'Model referansıyla aynı.';
    if(result.kind==='category')return 'Referanstan farklı.';
    const num=x=>{
      const a=Math.abs(x);
      const text=a>0&&(a<.001||a>=1e7)?a.toExponential(2):a.toLocaleString('tr-TR',{maximumFractionDigits:3});
      return (x<0?'−':'+')+text;
    };
    const suffix=result.kind==='fraction'?' yüzde puan':result.kind==='angle'?'°':unit?' '+unit:'';
    let msg='Fark: '+num(result.delta)+suffix;
    if(result.kind==='angle')return msg+(Math.abs(result.delta)===180?' (yarım periyot; yön tekil değil).':' (en kısa açısal fark).');
    if(result.relative!==null)msg+=' · '+num(result.relative)+'% (referansa göre)';
    return msg+'.';
  }
  function append(cell,reference,observed,unit,kind='linear'){
    const result=compare(reference,observed,kind),node=cell.ownerDocument.createElement('small');
    node.className='lab-evidence-difference';
    node.dataset.state=result.state;
    node.style.cssText='display:block;margin-top:5px;line-height:1.4;font-size:.95em;overflow-wrap:anywhere;color:#334155';
    node.textContent=describe(result,unit);
    cell.append(node);
    return result;
  }
  return Object.freeze({compare,describe,append});
});
