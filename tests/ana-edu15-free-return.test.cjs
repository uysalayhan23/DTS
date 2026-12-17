'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dist=path.join(__dirname,'../dist'),read=p=>fs.readFileSync(path.join(dist,p),'utf8');
const wrapper=read('lab-k4/education/index.html');
for(const name of ['wiring','threephase','vector-lesson','dynamic-motor','magnetics']){
 const file='tutorial-labs-'+name+'.html',html=read(file);
 const from='href="../../'+file+'" target="_blank" rel="noopener"';
 assert.equal(wrapper.split(from).length,2,'isolated free route '+file);
 assert.equal((html.match(/id="lab-edu15-back"/g)||[]).length,1);
 assert.ok(html.includes('href="lab-k4/education/index.html"'));
 if(name!=='vector-lesson')assert.ok(html.includes('id="lab-k4-back" href="lab-k4/index.html"'));
}
assert.ok(wrapper.includes('src="edu15-r12.html"'));
assert.equal((read('lab-k4/menu.html').match(/class="card"/g)||[]).length,5);
console.log('ANA EDU15 free experiment return navigation: OK');
