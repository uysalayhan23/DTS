'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dist=path.join(__dirname,'../dist'),read=p=>fs.readFileSync(path.join(dist,p),'utf8');
const course=read('lab-k4/education/edu15-r12.html'),wrapper=read('lab-k4/education/index.html'),menu=read('lab-k4/menu.html');
const pages=JSON.parse(course.match(/<script type="application\/json" id="r11-workshop-pages">([\s\S]*?)<\/script>/)[1]);
const kinds=['wiring','threephase','vector','dynamic','magnetics'];
assert.deepEqual(Object.keys(pages),kinds);
for(const key of kinds){assert.match(pages[key],/<body[^>]*data-r11-portable/);assert.ok(pages[key].includes('<script>'));}
assert.match(course,/data-ana-edu15-shortcuts/);
assert.match(course,/openWorkshop\(doc,host,kind,btn\)/);
assert.match(course,/frame\.setAttribute\('sandbox','allow-scripts'\)/);
assert.match(course,/returnFocus\|\|host\.querySelector/);
assert.match(wrapper,/data-ana-edu15-free/);
for(const file of ['wiring','threephase','vector-lesson','dynamic-motor','magnetics']){assert.ok(wrapper.includes('../../tutorial-labs-'+file+'.html'));assert.ok(fs.existsSync(path.join(dist,'tutorial-labs-'+file+'.html')));}
assert.equal((menu.match(/class="card"/g)||[]).length,5);
assert.match(wrapper,/src="edu15-r12.html"/);
console.log('EDU15 original guides and free-workspace routes: OK');
