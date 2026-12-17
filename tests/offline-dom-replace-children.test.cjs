'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
// Test the actual private adapter class, not a substitute mock or altered product.
const source=fs.readFileSync(path.join(__dirname,'helpers/offline-dom.cjs'),'utf8');
const mod={exports:{}};
new Function('require','module','exports',source+'\nmodule.exports.__Node=Node;')(require,mod,mod.exports);
const Node=mod.exports.__Node;
test('offline DOM replaceChildren mirrors clear, text, movement, order and hierarchy guards',()=>{
 const doc={},p=new Node('div',doc),a=new Node('span',doc),b=new Node('em',doc),x=new Node('p',doc);
 p.appendChild(a);p.appendChild(b);p.replaceChildren();
 assert.equal(p.children.length,0);assert.equal(a.parentNode,null);assert.equal(b.parentNode,null);
 p.replaceChildren(a,'metin',b);assert.equal(p.children[0],a);assert.equal(p.children[2],b);assert.equal(p.children[1].tagName,'#TEXT');assert.equal(p.textContent,'metin');
 p.replaceChildren(b,a,b);assert.equal(p.children.length,2);assert.equal(p.children[0],a);assert.equal(p.children[1],b);
 x.replaceChildren(a);assert.equal(p.children.length,1);assert.equal(x.children[0],a);assert.equal(a.parentNode,x);
 assert.throws(()=>x.replaceChildren(x),{name:'HierarchyRequestError'});assert.equal(x.children[0],a);assert.throws(()=>a.replaceChildren(x),{name:'HierarchyRequestError'});assert.equal(a.parentNode,x);assert.equal(x.children[0],a);
});
