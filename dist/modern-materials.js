(function(root){
 'use strict';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const Devices=typeof module==='object'&&module.exports?require('./device-behavior.js'):root.DTSDeviceBehavior;
 function laserMaterial(d,c,scope){
   const photo=d.b6Photo,preview=!c.id,rotation=Number(c.rotation)||0,quarter=rotation%180!==0;
   const {distance,position,on,reading,current,q}=Devices.laserReadout(c,d);
   const k=d.h/photo.height,x=d.w/2-photo.cx*k,y=-photo.top*k;
   const lensX=x+762*k,lensY=y+633*k,stop=d.w+128+position*d.laser.travel/100;
   const silhouette='M366 219Q366 166 416 159L655 119Q689 114 715 137L926 346Q938 357 937 373V760Q935 789 913 791L891 795Q900 799 899 814V948Q899 970 878 971L482 1006Q469 1007 458 999L399 958Q383 949 383 927V801Q383 790 376 775Q366 755 366 739Z';
   const display=preview?'':`<path d="M503 198L698 164L760 223L564 259Z" fill="${on?'#c4ecfb':'#556875'}"/><g transform="matrix(1 -.18 .94 .96 632 211) rotate(${-rotation})"><text data-b6-lcd="1" x="0" y="15" text-anchor="middle" style="font:700 ${quarter?13:42}px monospace;fill:#071c2a;stroke:none">${reading}</text></g>${c._closed&&on?'':'<path d="M546 154L618 142Q631 142 630 155L557 168Q542 168 546 154" fill="#443b2f"/>'}${on?'':'<path d="M690 434L888 394Q913 391 913 418V707Q913 740 888 744L684 777Q660 779 660 751V474Q660 444 690 434Z" fill="#180910" opacity=".59"/>'}`;
   const body=`<g transform="translate(${x} ${y}) scale(${k})"><defs><clipPath id="b6-shell-${scope}"><path d="${silhouette}"/></clipPath></defs><image data-b6-photo="approved" href="${photo.src}" width="1254" height="1254" clip-path="url(#b6-shell-${scope})"/>${display}</g>`;
   if(preview)return `<g class="material-layer b6-laser-distance" data-material="${d.id}">${body}</g>`;
   const status=on?'Qa '+current+' · Q '+q:c._sensorSupply==='reversed'?'Ters polarite':c._sensorSupply==='invalid'?'Geçersiz besleme':'Besleme yok';
   return `<g class="material-layer b6-laser-distance" data-material="${d.id}" data-output-current="${current}" data-output-npn="${q}" data-distance-mm="${on?Math.round(1000*distance):''}">${body}<g pointer-events="none" stroke="none"><g transform="translate(${d.w+66} ${lensY-(quarter?66:30)}) rotate(${-rotation})"><rect x="-57" y="-15" width="114" height="36" rx="6" fill="${on?'#103951':'#edf3f7'}" stroke="${on?'#1e6584':'#a9bbc7'}"/><text x="0" y="0" text-anchor="middle" style="font:bold 13px Arial;fill:${on?'white':'#435b70'}">${on?reading:'Ölçüm kapalı'}</text><text x="0" y="14" text-anchor="middle" style="font:600 10px Arial;fill:${on?'#9bf1e0':'#435b70'}">${status}</text></g></g></g>`;
 }
 function markup(d,c,sprite){
  const scope=Array.from(c.id||d.id).map(x=>x.codePointAt(0).toString(16)).join('-'),w=d.w,h=d.h,cx=w/2,cy=h/2;
  if(d.laser)return laserMaterial(d,c,scope);
  if(d.id==='sensor-linear-position'){
   const requested=Number(c.analogPosition??50),p=Number.isFinite(requested)?Math.max(0,Math.min(100,requested)):50,x=100+p*.7;
   return `<g class="material-layer linear-position" data-material="design-sensor-linear-position"><rect x="10" y="40" width="85" height="40" rx="4" fill="#cbd2d9" stroke="#526474"/><path d="M15 46H90M15 74H90" stroke="#f9fbfc" stroke-width="3"/><text transform="rotate(${-Number(c.rotation||0)} 52 64)" x="52" y="64" text-anchor="middle" font-size="9" fill="#243746">LINEER POT</text><g data-analog-handle="${esc(c.id||d.id)}" role="slider" tabindex="0" aria-label="Doğrusal konum" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><path d="M90 60H${x}" stroke="#677b8b" stroke-width="9"/><path d="M90 58H${x}" stroke="#f1f5f9" stroke-width="3"/><rect x="${x}" y="48" width="16" height="24" rx="3" fill="#81919d" stroke="#314253"/><rect x="${x-4}" y="42" width="24" height="36" fill="transparent"/></g></g>`;
  }
  if(d.selectorSteps||(d.rotaryIsolator&&d.id!=='packet-switch-3p')){
   const n=d.selectorSteps||1,pos=d.selectorSteps?Math.max(0,Math.min(n,c.position||0)):(c.state?1:0),step=n<=3?90:360/(n+1),angle=pos*step,r=Math.min(w,h)/2-24;
   let art=`<rect x="12" y="${cy-w/2+12}" width="${w-24}" height="${w-24}" rx="9" fill="#0c6d72" stroke="#124f51" stroke-width="4"/><rect x="20" y="${cy-w/2+20}" width="${w-40}" height="${w-40}" rx="4" fill="#f4efdc" stroke="#365e61"/>`;
   for(let i=0;i<=n;i++){const a=i*step*Math.PI/180;art+=`<text class="selector-number" x="${cx+Math.sin(a)*r}" y="${cy-Math.cos(a)*r+4}" text-anchor="middle" font-size="${n>8?10:13}" fill="${i===pos?'#00676c':'#17292b'}" font-weight="bold">${i}</text>`}
   const clip='rotor-'+scope,scale=Math.min(w,h)/1550;
   art+=`<defs><clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><path d="M530 327Q625 300 720 327L710 413A280 280 0 0 1 720 927L716 1165Q626 1190 535 1165L530 927A280 280 0 0 1 530 413Z"/></clipPath></defs><g class="selector-rotor" transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale}) translate(-625 -740)"><image href="assets/products/selector-front-v110.png" width="1254" height="1254" clip-path="url(#${clip})"/></g>`;
   return `<g class="material-layer" data-material="selector-front-v110" data-position="${pos}">${art}</g>`;
  }
  if(['push-maintained','power-switch','packet-switch-3p','packet-reversing-1p','packet-reversing-3p'].includes(d.id)){
   const tint=/^#[0-9a-f]{6}$/i.test(c.deviceColor||'')?c.deviceColor:null;
   const clip='lever-'+scope,mask='lever-body-'+scope,lever='M570 365Q625 346 683 369L718 414L736 932Q734 1020 677 1028H575Q518 1005 516 942L522 421Z',scale=Math.min((w-16)/718,(h-16)/930),x=(w-718*scale)/2,y=(h-930*scale)/2;
   return `<g class="material-layer" data-material="maintained-front-v110"><svg x="${x}" y="${y}" width="${718*scale}" height="${930*scale}" viewBox="268 98 718 930"><defs><clipPath id="${clip}"><path d="${lever}"/></clipPath><mask id="${mask}" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254"><rect width="1254" height="1254" fill="white"/><path d="${lever}" fill="black"/></mask></defs><ellipse cx="626" cy="650" rx="305" ry="350" fill="#15191b"/><image href="assets/products/maintained-front-v110.png" width="1254" height="1254" mask="url(#${mask})"/><g class="maintained-lever" transform="rotate(${d.positions?([0,45,-45][c.position||0]||0):c.state?45:0} 626 650)"><image href="assets/products/maintained-front-v110.png" width="1254" height="1254" clip-path="url(#${clip})"/>${tint?`<path d="${lever}" fill="${tint}" opacity=".65"/><path d="M626 382V776" stroke="#f7f7ee" stroke-width="44"/>`:""}</g></svg></g>`;
  }
  return '';
 }
 const api={markup};if(typeof module==='object'&&module.exports)module.exports=api;else root.DTSModernMaterials=api;
})(typeof window==='undefined'?globalThis:window);
