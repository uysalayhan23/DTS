const test=require('node:test'),assert=require('node:assert/strict'),M=require('../dist/sensor-lab-sen14r13-model.js');
const near=(x,y,t=1e-8)=>assert.ok(Math.abs(x-y)<=t,`${x} vs ${y}`),last=s=>s.rows.at(-1),at=(s,t)=>s.rows[Math.round(t/M.dt)];
const normal=M.simulate(),zero=M.simulate({start:25,end:25,ambient:25,exc:0});
test('equal boundary and no power preserves all node temperatures',()=>{for(const r of zero.rows)for(const k of ['pt','tc'])for(const n of ['sheath','element','head'])near(r[k][n],25);});
test('process step begins at 2 seconds',()=>{near(at(normal,1.95).process,25);near(at(normal,2).process,180);});
test('ramp starts and ends at declared times',()=>{const s=M.simulate({profile:'ramp'});near(at(s,2).process,25);near(at(s,12).process,102.5);near(at(s,22).process,180);});
test('backward Euler energy balance for both sensors',()=>{for(const r of normal.rows.slice(1))for(const k of ['pt','tc'])near(r[k].energyResidual,0,1e-9);});
test('deep immersion increases area and stem resistance',()=>{let a=M.geometry({...M.defaults,depth:5},'pt'),b=M.geometry({...M.defaults,depth:100},'pt');assert.ok(a.area<b.area&&a.stem<b.stem&&a.conv>b.conv);});
test('shallow immersion increases steady bias for high conductivity',()=>{let a=last(M.simulate({depth:5,k:50,h:100})),b=last(M.simulate({depth:35,k:50,h:100}));assert.ok(a.pt.error<b.pt.error&&a.tc.error<b.tc.error);});
test('poor thermal contact increases transient lag',()=>{let a=at(M.simulate({ptContact:140,tcContact:90}),8),b=at(normal,8);assert.ok(a.pt.element<b.pt.element&&a.tc.element<b.tc.element);});
test('higher excitation increases PT self heating only',()=>{let a=last(M.simulate({exc:0})),b=last(M.simulate({exc:5}));assert.ok(b.pt.element>a.pt.element);near(a.tc.element,b.tc.element);});
test('PT Kelvin resistance conversion and TC ideal CJC track element',()=>{for(const r of normal.rows.filter((_,i)=>i%50===0))for(const k of ['pt','tc'])near(r[k].read,r[k].element,1e-7);});
test('open PT clears measurement and removes heating, other channel unchanged',()=>{let s=M.simulate({openPt:true});for(let i=0;i<s.rows.length;i+=100){let r=s.rows[i];assert.equal(r.pt.read,null);assert.equal(r.pt.signal,null);near(r.pt.q.power,0);near(r.tc.read,normal.rows[i].tc.read);}});
test('open TC clears measurement, temperature persists, PT unaffected',()=>{let s=M.simulate({openTc:true});for(let i=0;i<s.rows.length;i+=100){let r=s.rows[i];assert.equal(r.tc.read,null);near(r.tc.element,normal.rows[i].tc.element);near(r.pt.read,normal.rows[i].pt.read);}});
test('cooling reverses process flux and reduces element temperature',()=>{let s=M.simulate({start:180,end:25});assert.ok(at(s,2).pt.q.process<0&&at(s,2).tc.q.process<0);assert.ok(last(s).pt.element<at(s,2).pt.element);});
test('unreached response threshold is null',()=>{let s=M.simulate({depth:5,h:20,k:60});assert.equal(M.stats(s,'pt').t90,null);assert.equal(M.stats(M.simulate({openPt:true}),'pt').finalError,null);});
test('invalid parameters rejected',()=>{for(const p of [{depth:0},{h:-1},{ptContact:0},{exc:-1},{end:301}])assert.throws(()=>M.simulate(p),RangeError);});

test('zero excitation means no PT measurement but thermal state persists',()=>{const s=M.simulate({exc:0});for(const r of s.rows.filter((_,i)=>i%100===0)){assert.equal(r.pt.read,null);assert.equal(r.pt.signal,null);near(r.pt.q.power,0);assert.ok(Number.isFinite(r.pt.element));assert.ok(Number.isFinite(r.tc.read));}});
