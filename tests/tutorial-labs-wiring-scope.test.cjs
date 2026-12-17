'use strict';
function verify(W,V,S){
 let n=0;const check=(v,msg)=>{if(!v)throw Error(msg);n++;};
 const near=(a,b)=>Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b));
 const make=(kind,pairs)=>{const m=new W.Workbench(kind);for(const [a,b] of pairs)m.connect(a,b);return m;};
 const m=make('motor',[['L1','U1'],['L2','V1'],['L3','W1'],['U2','V2'],['V2','W2']]);
 check(!S.voltage(m,V,'L1','L2').ok,'off scope');
 check(m.start(),'start star');const snapshot=JSON.stringify(m.export());
 const a=S.voltage(m,V,'L1','L2'),b=S.voltage(m,V,'U1','U2'),c=S.voltage(m,V,'L2','L3');
 check(near(a.rms,400)&&near(b.rms,400/Math.sqrt(3)),'actual rms');
 check(near(S.phaseTime(a,b).degrees,-30)&&near(S.phaseTime(a,b).deltaMs,20/12),'30 deg lag');
 check(near(S.phaseTime(a,c).degrees,-120)&&near(S.phaseTime(a,c).deltaMs,20/3),'120 deg lag');
 check(near(S.phaseTime(b,a).deltaMs,-20/12),'lead sign');
 const reverse=S.voltage(m,V,'L2','L1'),half=S.phaseTime(a,reverse);
 check(half.ambiguous&&half.deltaMs===null&&near(half.magnitudeMs,10),'half-cycle ambiguity');
 const zero=S.voltage(m,V,'U2','W2');check(zero.ok&&zero.rms===0&&S.phaseTime(a,zero)===null,'zero undefined phase');
 for(let i=0;i<=100;i++){const t=i/100*.02;check(near(S.value(a,t+.02),S.value(a,t)),'periodicity');check(near(S.value(reverse,t),-S.value(a,t)),'reversal');check(near(S.value(b,t+20/12/1000),S.value(a,t)/Math.sqrt(3)),'phase time identity');}
 const frame=S.acquire([a,b],{msDiv:2,mode:'edge',source:0,level:0,slope:'rising'});
 check(frame.state==='triggered'&&near(S.value(a,frame.triggerTime),0),'trigger actual waveform');
 check(S.value(a,frame.triggerTime+.00001)>0,'rising direction');
 const cur=S.cursors(frame,[a,b],0,100);check(near(cur.deltaMs,20)&&near(cur.a[0],cur.b[0]),'cursor one period');
 check(JSON.stringify(m.export())===snapshot&&m.energized,'read only');
 m.stop();check(!S.voltage(m,V,'U1','U2').ok,'stop clears');
 const t=make('transformer',[['L','P1'],['N','P2'],['A','X1'],['X2','Y1'],['Y2','B']]);
 check(t.start(),'series');const p=S.voltage(t,V,'L','N'),q=S.voltage(t,V,'A','B');
 check(near(p.rms,230)&&near(q.rms,24)&&near(S.phaseTime(p,q).deltaMs,0),'series same phase');
 check(!S.voltage(t,V,'L','A').ok,'isolated');
 check(S.scales([p,q]).V>=p.peak/4,'shared V scale');
 const opposite=make('transformer',[['L','P1'],['N','P2'],['A','X1'],['X2','Y2'],['Y1','B']]);
 check(opposite.start(),'opposing series');const z=S.voltage(opposite,V,'A','B');check(z.ok&&z.rms===0&&S.phaseTime(p,z)===null,'zero distinct nodes');
 return n;
}
if(typeof module!=='undefined'&&module.exports){const p='../dist/tutorial-labs-';console.log('LAB wiring scope assertions: '+verify(require(p+'wiring-model.js'),require(p+'wiring-meter-model.js'),require(p+'scope-model.js')));}
