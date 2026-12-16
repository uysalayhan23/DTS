'use strict';
// Execute the original tutorial-mode closure rather than extracting two functions.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../../dist',f),'utf8');
function openingGate(){
 const source=read('tutorial-mode.js'),root={document:{readyState:'loading',addEventListener(){}}},ctx=vm.createContext({window:root});
 const order=['tutorial-lessons.js',...Array.from(source.matchAll(/await loadScript\('([^'?]+)\?[^']+'\)/g),m=>m[1])];
 assert.equal(new Set(order).size,order.length);
 for(const f of order)vm.runInContext(read(f),ctx,{filename:f});
 const token='const api={renderDashboard,open,openHub';assert.equal(source.split(token).length,2);
 vm.runInContext(source.replace(token,'root.__testOpeningGate=checkedLessonProject;\n'+token),ctx,{filename:'tutorial-mode.js'});
 assert.equal(typeof root.__testOpeningGate,'function');
 return {curriculum:root.DTSTutorialLessons,make:lesson=>root.__testOpeningGate(structuredClone(lesson))};
}
module.exports={openingGate};
