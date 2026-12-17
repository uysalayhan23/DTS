'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../dist/tutorial-labs.js'),'utf8');
const names=['motorTemplate','transformerTemplate','edu01Live','edu02Live','edu03PhaseFrame','edu03PhaseTable','edu03RotorFrame','edu04MotorExplain','edu05MotorExplain','edu06TransformerFrame','edu06TransformerSteady','edu07Update'];
const needle='return api;\n});';
assert.equal(source.split(needle).length,2);
const local={exports:{}};
new Function('module','exports',source.replace(needle,'Object.assign(api,{'+names.join(',')+'});'+needle))(local,local.exports);
const E=local.exports;
function panel(html){const nodes=new Map();function select(k){const key=k.match(/^\[([^=\]]+)(?:="([^"]+)")?\]$/);if(!key)return null;const token=key[2]?key[1]+'="'+key[2]+'"':key[1];if(!html.includes(token))return null;if(!nodes.has(k))nodes.set(k,{textContent:'',innerHTML:'',hidden:false,attrs:{},style:{},classList:{toggle(){},add(){},remove(){}},setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return this.attrs[k]??null},querySelector:select});return nodes.get(k)}return{nodes,querySelector:select}}
const mh=E.motorTemplate(),th=E.transformerTemplate();
test('main motor EDU01–05 teaching markers',()=>{for(const n of [1,2,3,4,5])assert.ok(mh.includes('data-edu0'+n))});
test('main transformer EDU01/06/07/08 teaching markers',()=>{for(const n of [1,6,7,8])assert.ok(th.includes('data-edu0'+n))});
for(const type of ['induction','synchronous','dc'])for(const voltage of [400,0])test('main read-only teaching helpers '+type+' '+voltage,()=>{const c={...E.defaults.motor,type,voltage},r=E.calcMotor(c),p=panel(mh);const before=JSON.stringify(r);E.edu01Live(p,r);E.edu02Live(p,r);E.edu03PhaseTable(p,r);const f=E.motorPhaseFrame(r,90);if(f)E.edu03PhaseFrame(p,r,f,90);E.edu03RotorFrame(p,{...c,last:r,angle:12,fieldAngle:18});E.edu04MotorExplain(p,r,c);E.edu05MotorExplain(p,r,c);assert.ok(p.nodes.size>=6);assert.equal(JSON.stringify(r),before)});
for(const opts of [{},{freq:25},{vin:0},{loadPct:150},{loadPct:0}])test('main transformer read-only teaching '+JSON.stringify(opts),()=>{const c={...E.defaults.transformer,...opts},r=E.calcTransformer(c),p=panel(th),before=JSON.stringify(r);E.edu01Live(p,r);E.edu06TransformerFrame(p,r,E.transformerFrame(r,Math.PI/2),Math.PI/2);E.edu06TransformerSteady(p,r);E.edu07Update(p,r,c);assert.ok(p.nodes.size>=9);assert.equal(JSON.stringify(r),before)});
