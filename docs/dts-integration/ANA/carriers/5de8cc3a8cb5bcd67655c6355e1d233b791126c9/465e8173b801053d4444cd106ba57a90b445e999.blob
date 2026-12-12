'use strict';
// Executes the actual parent navigation script and the original child suspend handler
// against a minimal simulated DOM. Not Chromium/Edge or a full UI acceptance.
function verify(read){
 let n=0;const check=(ok,msg)=>{if(!ok)throw Error(msg);n++;};
 const html=read('dist/lab-k4/index.html'),i=html.indexOf('const pages={'),j=html.indexOf(';const nav=',i),original=JSON.parse(html.slice(i+12,j));
 const scripts=s=>[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 const area={children:[],append(x){this.children.push(x);}},keys=['motor','trafo','zigzag'],buttons=keys.map(k=>({dataset:{page:k},attrs:{},setAttribute(a,b){this.attrs[a]=b;}})),de={},we={};
 const doc={hidden:false,getElementById:id=>id==='lab-area'?area:null,querySelectorAll:s=>s==='[data-page]'?buttons:[],addEventListener:(k,f)=>de[k]=f,createElement(tag){check(tag==='iframe','iframe only');const messages=[];return {messages,contentWindow:{postMessage:(...args)=>messages.push(args)}};}};
 const w={addEventListener:(k,f)=>we[k]=f};
 Function('window','document','module','with(window){'+scripts(html)[0]+'}')(w,doc,undefined);
 const selected=k=>buttons.every(b=>b.attrs['aria-pressed']===String(b.dataset.page===k));
 check(area.children.length===1&&selected('motor'),'initial motor');
 const first=area.children[0];
 buttons[0].onclick();check(area.children.length===1&&first.messages.length===0,'no duplicate current');
 buttons[1].onclick();check(area.children.length===2&&first.hidden&&selected('trafo'),'switch transformer');
 check(first.messages.length===1&&first.messages[0][0]==='DTS-LAB-SUSPEND','suspend motor');
 const second=area.children[1];buttons[2].onclick();check(area.children.length===3&&selected('zigzag')&&second.hidden,'switch zigzag');
 check(second.messages.length===1,'suspend transformer');
 const third=area.children[2];buttons[0].onclick();check(area.children.length===3&&area.children[0]===first&&!first.hidden&&second.hidden&&third.hidden,'reuse original iframe');
 check(third.messages.length===1&&first.messages.length===1,'no auto-resume message');
 doc.hidden=false;de.visibilitychange();check(first.messages.length===1,'visible no action');
 doc.hidden=true;de.visibilitychange();check(first.messages.length===2,'hide suspends active');
 we.pagehide();check(first.messages.length===3,'pagehide suspends active');
 for(const [index,k] of keys.entries()){
  const frame=area.children[index],s=frame.srcdoc,all=scripts(s),old=scripts(original[k]);
  check(all.length===old.length+1&&old.every((v,i)=>v===all[i]),'existing scripts preserved '+k);
  check(s.slice(0,original[k].length-14)===original[k].slice(0,-14),'original page prefix');
  Function(all.at(-1));check(all.at(-1).includes('k4WaveformGuide()'),'injected guide');
  // Execute actual embedded child suspend handler with running controls.
  const events={},eventsDoc={},clicks={motor:0,comparison:0,zigzag:0},parent={};
  const control=(key,text,pressed,disabled=false)=>({textContent:text,disabled,getAttribute:()=>String(pressed),click(){clicks[key]++;this.disabled=true;}});
  const els={'motor-play':control('motor','Durdur',true),'v15c-play':control('comparison','Durdur',true),'zig-stop':control('zigzag','Enerjiyi kes',false)};
  const child={parent,addEventListener:(k,f)=>events[k]=f},cd={hidden:false,getElementById:id=>els[id],addEventListener:(k,f)=>eventsDoc[k]=f};
  Function('window','document',old.at(-1))(child,cd);
  events.message({source:{},data:'DTS-LAB-SUSPEND'});events.message({source:parent,data:'unrelated'});check(Object.values(clicks).every(x=>x===0),'reject unrelated message');
  events.message({source:parent,data:'DTS-LAB-SUSPEND'});check(Object.values(clicks).every(x=>x===1),'stop all active controls');
  cd.hidden=true;eventsDoc.visibilitychange();events.pagehide();check(Object.values(clicks).every(x=>x===1),'disabled controls untouched');
 }
 for(const name of ["dynamic-motor","wiring","threephase","magnetics","advanced","diagnostics","transformer-diagnostics"]){
  const p='tutorial-labs-'+name+'.html',s=read('dist/'+p);
  check(html.includes('href="../'+p+'"'),'forward route '+name);
  check((s.match(/id="lab-k4-back"/g)||[]).length===1&&s.includes('href="lab-k4/index.html"'),'back route '+name);
 }
 check(html.includes('id="dts-k4-return" href="../index.html"'),'dashboard return');
 return n;
}
if(typeof module==='object'&&module.exports){
 const fs=require('node:fs'),path=require('node:path');
 console.log('K4 navigation / suspend synthetic DOM assertions: '+verify(p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8')));
}
